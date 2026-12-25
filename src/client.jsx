import {
  RECIPES,
  FLOWER_NAMES,
  COMMUNITY_SOURCE,
  DEFAULT_RECIPE_ID,
  getRecipe,
  flowerLabel,
} from './recipes.js'
import {
  MODEL,
  MIN_DIMENSION,
  MAX_DIMENSION,
} from './engine.js'
import { optimizeLayout } from './optimizer.js'
import { STYLES } from './styles.js'
import {
  MANUAL_STORAGE_KEY,
  MANUAL_STORAGE_VERSION,
  createManualWorkspace,
  normalizeManualWorkspace,
} from './manual.js'
import { createManualPage } from './manual-page.jsx'

const PACKAGE_NAME = '@dsh-local/view-a365234a-188e-4ae6-bcc0-cdd98804c114'
const NS = 'flower-layout'
const PANEL_ID = `${PACKAGE_NAME}:panel`
const STORAGE_KEY = `dsh.${PACKAGE_NAME}.flower-layout.v1`
const FINAL_TRIALS = 3000
const DEFAULT_INPUTS = Object.freeze({
  recipeId: DEFAULT_RECIPE_ID,
  stockA: 20,
  stockB: 20,
  rows: 6,
  cols: 6,
  unlimitedA: false,
  unlimitedB: false,
})

function clampInt(value, min, max, fallback) {
  const num = Number(value)
  if (!Number.isFinite(num)) return fallback
  return Math.max(min, Math.min(max, Math.floor(num)))
}

function normalizeInputs(raw) {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_INPUTS }
  const recipe = getRecipe(raw.recipeId)
  return {
    recipeId: recipe.id,
    stockA: clampInt(raw.stockA, 0, 999, 20),
    stockB: clampInt(raw.stockB, 0, 999, 20),
    rows: clampInt(raw.rows, MIN_DIMENSION, MAX_DIMENSION, 6),
    cols: clampInt(raw.cols, MIN_DIMENSION, MAX_DIMENSION, 6),
    unlimitedA: raw.unlimitedA === true,
    unlimitedB: raw.unlimitedB === true,
  }
}

function calculatePlan(inputs) {
  const recipe = getRecipe(inputs.recipeId)
  const rows = clampInt(inputs.rows, MIN_DIMENSION, MAX_DIMENSION, 6)
  const cols = clampInt(inputs.cols, MIN_DIMENSION, MAX_DIMENSION, 6)
  const area = rows * cols
  const unlimitedA = inputs.unlimitedA === true
  const unlimitedB = !recipe.selfing && inputs.unlimitedB === true
  // “不限”仍受田块容量约束：一色最多也只有 area 个格子可种；传 area 让现有优化器
  // 在同一套搜索里自行决定另一色实际取用多少，而不是强制把地块填满。
  const plan = optimizeLayout({
    recipe,
    rows,
    cols,
    stockA: unlimitedA ? area : clampInt(inputs.stockA, 0, 999, 0),
    stockB: recipe.selfing ? 0 : unlimitedB ? area : clampInt(inputs.stockB, 0, 999, 0),
    finalTrials: FINAL_TRIALS,
  })
  return { ...plan, unlimitedA, unlimitedB }
}

function isValidPlan(plan) {
  return Boolean(
    plan &&
      plan.version === 2 &&
      typeof plan.recipeId === 'string' &&
      RECIPES.some((item) => item.id === plan.recipeId) &&
      Number.isInteger(plan.rows) &&
      Number.isInteger(plan.cols) &&
      plan.rows >= MIN_DIMENSION &&
      plan.rows <= MAX_DIMENSION &&
      plan.cols >= MIN_DIMENSION &&
      plan.cols <= MAX_DIMENSION &&
      Array.isArray(plan.cells) &&
      plan.cells.length === plan.rows * plan.cols &&
      typeof plan.pairCount === 'number' &&
      plan.metrics &&
      typeof plan.metrics.meanNew === 'number' &&
      typeof plan.metrics.meanChecks === 'number' &&
      typeof plan.metrics.probAtLeastOne === 'number' &&
      (plan.unlimitedA === undefined || typeof plan.unlimitedA === 'boolean') &&
      (plan.unlimitedB === undefined || typeof plan.unlimitedB === 'boolean') &&
      plan.diagnostics &&
      Array.isArray(plan.diagnostics.hints) &&
      plan.search &&
      typeof plan.search === 'object',
  )
}

function loadInitialState() {
  let parsed = null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) parsed = JSON.parse(raw)
  } catch {
    parsed = null
  }
  const inputs = parsed && parsed.v === 1 && parsed.inputs ? normalizeInputs(parsed.inputs) : { ...DEFAULT_INPUTS }
  if (parsed && parsed.v === 1 && isValidPlan(parsed.plan)) {
    return { inputs, plan: parsed.plan }
  }
  return { inputs, plan: calculatePlan(inputs) }
}

function loadManualPageState() {
  let parsed = null
  try {
    const raw = window.localStorage.getItem(MANUAL_STORAGE_KEY)
    if (raw) parsed = JSON.parse(raw)
  } catch {
    parsed = null
  }
  const saved = parsed && (parsed.v === MANUAL_STORAGE_VERSION || parsed.v === 1) ? parsed : null
  const workspace =
    saved?.v === MANUAL_STORAGE_VERSION
      ? normalizeManualWorkspace(saved.workspace)
      : createManualWorkspace(saved?.v === 1 ? saved.manual : null)
  return {
    view: saved && saved.view === 'manual' ? 'manual' : 'auto',
    workspace,
  }
}

function sameInputsAsPlan(plan, inputs, recipe) {
  const area = plan.rows * plan.cols
  const unlimitedA = inputs.unlimitedA === true
  const unlimitedB = !recipe.selfing && inputs.unlimitedB === true
  return (
    plan.recipeId === inputs.recipeId &&
    plan.rows === inputs.rows &&
    plan.cols === inputs.cols &&
    plan.stockA === (unlimitedA ? area : inputs.stockA) &&
    plan.stockB === (recipe.selfing ? 0 : unlimitedB ? area : inputs.stockB) &&
    Boolean(plan.unlimitedA) === unlimitedA &&
    Boolean(plan.unlimitedB) === unlimitedB
  )
}

function filterRecipes(family, quality) {
  return RECIPES.filter(
    (item) =>
      (family === '全部' || item.flowerId === family) &&
      (quality === '全部' || item.quality === quality),
  )
}

function describePlanInputs(plan, recipe) {
  const stock = recipe.selfing
    ? `亲本 ${plan.unlimitedA ? '不限' : `${plan.stockA} 株`}`
    : `甲 ${plan.unlimitedA ? '不限' : `${plan.stockA} 株`} / 乙 ${plan.unlimitedB ? '不限' : `${plan.stockB} 株`}`
  return `${recipe.flowerName} · ${recipe.parentA.color} × ${recipe.parentB.color} → ${recipe.target.color}（${recipe.quality}） · ${plan.rows}×${plan.cols} · ${stock}`
}

function fmt(value, digits = 2) {
  const num = Number(value) || 0
  return num.toFixed(digits)
}

function ciText(ci, digits = 2, asPercent = false) {
  if (!Array.isArray(ci) || ci.length < 2) return '—'
  const low = Math.max(0, Number(ci[0]) || 0)
  const high = Math.max(low, Number(ci[1]) || 0)
  if (asPercent) return `${(low * 100).toFixed(digits)}%–${(high * 100).toFixed(digits)}%`
  return `${low.toFixed(digits)}–${high.toFixed(digits)}`
}

// React 与 Hooks 只在 factory 被模块加载器调用时注入，因此所有用到它们的组件都留在同一闭包里。
function createRuntime(React) {
  const { useEffect, useMemo, useRef, useState } = React
  const ManualPlacementPage = createManualPage(React, { fmt, ciText, filterRecipes })

function FlowerPanelIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <g fill="currentColor">
        <ellipse cx="18" cy="8.2" rx="4.4" ry="6.1" opacity=".92" />
        <ellipse cx="18" cy="27.8" rx="4.4" ry="6.1" opacity=".92" />
        <ellipse cx="8.2" cy="18" rx="6.1" ry="4.4" opacity=".92" />
        <ellipse cx="27.8" cy="18" rx="6.1" ry="4.4" opacity=".92" />
        <ellipse cx="11.1" cy="11.1" rx="4.6" ry="3.7" transform="rotate(45 11.1 11.1)" opacity=".72" />
        <ellipse cx="24.9" cy="11.1" rx="4.6" ry="3.7" transform="rotate(-45 24.9 11.1)" opacity=".72" />
        <ellipse cx="11.1" cy="24.9" rx="4.6" ry="3.7" transform="rotate(-45 11.1 24.9)" opacity=".72" />
        <ellipse cx="24.9" cy="24.9" rx="4.6" ry="3.7" transform="rotate(45 24.9 24.9)" opacity=".72" />
      </g>
      <circle cx="18" cy="18" r="5.2" fill="currentColor" opacity=".52" />
      <circle cx="18" cy="18" r="2.5" fill="currentColor" />
    </svg>
  )
}

function BotanyBoard({ plan, recipe }) {
  const { rows, cols, cells, metrics } = plan
  const gridCols = cols + 2
  const maxWidth = Math.min(620, Math.max(252, gridCols * 56))
  const nodes = []
  for (let r = -1; r <= rows; r++) {
    for (let c = -1; c <= cols; c++) {
      const key = `${r}:${c}`
      const outside = r < 0 || r >= rows || c < 0 || c >= cols
      if (outside) {
        nodes.push(
          <div key={key} className="fl-cell fl-cell-ring" title="外围落苗格（不占田内行列）">
            ·
          </div>,
        )
        continue
      }
      const token = cells[r * cols + c]
      if (!token) {
        nodes.push(
          <div key={key} className="fl-cell fl-cell-empty" title="田内空位，可落苗">
            +
          </div>,
        )
        continue
      }
      const isB = token === 2 && !recipe.selfing
      const parent = isB ? recipe.parentB : recipe.parentA
      const who = recipe.selfing ? '亲本（自交）' : isB ? '亲本乙' : '亲本甲'
      nodes.push(
        <div
          key={key}
          className={`fl-cell ${isB ? 'fl-cell-b' : 'fl-cell-a'}`}
          title={`${who} · ${parent.color}（${parent.code}）`}
        >
          <span className="fl-plant-label">{parent.color}</span>
        </div>,
      )
    }
  }
  const emptyInside = rows * cols - metrics.parentCount
  const parentPart = recipe.selfing
    ? `${recipe.parentA.color}亲本 ${plan.usedA} 株`
    : `${recipe.parentA.color}亲本甲 ${plan.usedA} 株、${recipe.parentB.color}亲本乙 ${plan.usedB} 株`
  return (
    <section className="fl-card fl-board-card" aria-label="田地排布图">
      <div className="fl-card-head">
        <h3 className="fl-card-title">田地格子的排布图</h3>
        <span className="fl-card-note">
          田内 {rows} 行 × {cols} 列 · 外圈虚线为可落苗的外围
        </span>
      </div>
      <div className="fl-board-shell" style={{ maxWidth: `${maxWidth}px` }}>
        <div
          className="fl-grid"
          style={{ '--fl-cols': gridCols }}
          role="img"
          aria-label={`${rows} 行 ${cols} 列田块，外加一圈外围落苗格。${parentPart}。田内空位 ${emptyInside} 格，外围 ${2 * rows + 2 * cols + 4} 格。`}
        >
          {nodes}
        </div>
      </div>
      <div className="fl-legend">
        {recipe.selfing ? (
          <span className="fl-legend-item">
            <span className="fl-legend-swatch fl-legend-a" />
            亲本 {recipe.parentA.color}（同色相邻即可试配）
          </span>
        ) : (
          <>
            <span className="fl-legend-item">
              <span className="fl-legend-swatch fl-legend-a" />
              亲本甲 {recipe.parentA.color}（{recipe.parentA.code}）
            </span>
            <span className="fl-legend-item">
              <span className="fl-legend-swatch fl-legend-b" />
              亲本乙 {recipe.parentB.color}（{recipe.parentB.code}）
            </span>
          </>
        )}
        <span className="fl-legend-item">
          <span className="fl-legend-swatch">+</span>
          田内空位
        </span>
        <span className="fl-legend-item">
          <span className="fl-legend-swatch fl-legend-ring">·</span>
          外围落苗格
        </span>
      </div>
    </section>
  )
}

function FlowerLayoutPage({ closePanel }) {
  const initialRef = useRef(null)
  if (initialRef.current === null) initialRef.current = loadInitialState()
  const manualPageRef = useRef(null)
  if (manualPageRef.current === null) manualPageRef.current = loadManualPageState()
  const [inputs, setInputs] = useState(initialRef.current.inputs)
  const [plan, setPlan] = useState(initialRef.current.plan)
  const [view, setView] = useState(manualPageRef.current.view)
  const [workspace, setWorkspace] = useState(manualPageRef.current.workspace)
  const [family, setFamily] = useState('全部')
  const [quality, setQuality] = useState('全部')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, inputs, plan }))
    } catch {
      // 私密模式、配额已满或存储被禁用时仍允许本次使用，只是不持久化。
    }
  }, [inputs, plan])

  useEffect(() => {
    try {
      window.localStorage.setItem(MANUAL_STORAGE_KEY, JSON.stringify({ v: MANUAL_STORAGE_VERSION, view, workspace }))
    } catch {
      // 手动图纸存档失败时仍可当前会话使用；不影响自动排阵存储。
    }
  }, [view, workspace])

  const recipe = getRecipe(inputs.recipeId)
  const planRecipe = getRecipe(plan.recipeId)
  const dirty = !sameInputsAsPlan(plan, inputs, recipe)
  const fieldArea = inputs.rows * inputs.cols
  const unlimitedA = inputs.unlimitedA === true
  const unlimitedB = !recipe.selfing && inputs.unlimitedB === true
  const usableA = unlimitedA ? fieldArea : Math.min(inputs.stockA, fieldArea)
  const usableB = recipe.selfing ? 0 : unlimitedB ? fieldArea : Math.min(inputs.stockB, fieldArea)
  const stockEnough = recipe.selfing ? usableA >= 2 : usableA >= 1 && usableB >= 1
  const filtered = useMemo(() => filterRecipes(family, quality), [family, quality])

  const recipeGroups = useMemo(() => {
    return Object.entries(FLOWER_NAMES)
      .map(([flowerId, flowerName]) => ({
        flowerId,
        flowerName,
        items: filtered.filter((item) => item.flowerId === flowerId),
      }))
      .filter((group) => group.items.length > 0)
  }, [filtered])

  function changeFamily(nextFamily) {
    let nextQuality = quality
    if (
      nextFamily !== '全部' &&
      nextQuality !== '全部' &&
      !RECIPES.some((item) => item.flowerId === nextFamily && item.quality === nextQuality)
    ) {
      nextQuality = '全部'
    }
    const nextList = filterRecipes(nextFamily, nextQuality)
    setFamily(nextFamily)
    setQuality(nextQuality)
    if (nextList.length > 0 && !nextList.some((item) => item.id === inputs.recipeId)) {
      setInputs((prev) => ({ ...prev, recipeId: nextList[0].id }))
    }
  }

  function changeQuality(nextQuality) {
    let nextFamily = family
    if (
      nextFamily !== '全部' &&
      nextQuality !== '全部' &&
      !RECIPES.some((item) => item.flowerId === nextFamily && item.quality === nextQuality)
    ) {
      nextFamily = '全部'
    }
    const nextList = filterRecipes(nextFamily, nextQuality)
    setFamily(nextFamily)
    setQuality(nextQuality)
    if (nextList.length > 0 && !nextList.some((item) => item.id === inputs.recipeId)) {
      setInputs((prev) => ({ ...prev, recipeId: nextList[0].id }))
    }
  }

  function changeNumber(key, min, max) {
    return (event) => {
      const raw = event.target.value
      const nextValue = raw === '' ? min : clampInt(raw, min, max, min)
      setInputs((prev) => ({ ...prev, [key]: nextValue }))
    }
  }

  function handleCompute() {
    if (busy) return
    setBusy(true)
    setError('')
    const snapshot = {
      recipeId: recipe.id,
      stockA: clampInt(inputs.stockA, 0, 999, 0),
      stockB: recipe.selfing ? 0 : clampInt(inputs.stockB, 0, 999, 0),
      rows: clampInt(inputs.rows, MIN_DIMENSION, MAX_DIMENSION, 6),
      cols: clampInt(inputs.cols, MIN_DIMENSION, MAX_DIMENSION, 6),
      unlimitedA: inputs.unlimitedA === true,
      unlimitedB: !recipe.selfing && inputs.unlimitedB === true,
    }
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      try {
        const nextPlan = calculatePlan(snapshot)
        setPlan(nextPlan)
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : String(reason))
      } finally {
        setBusy(false)
      }
    }, 40)
  }

  const metrics = plan.metrics
  const diagnostics = plan.diagnostics
  const search = plan.search
  const targetCap = metrics.cap ?? planRecipe.cap
  const planUnlimitedA = plan.unlimitedA === true
  const planUnlimitedB = !planRecipe.selfing && plan.unlimitedB === true
  const reserveA = planUnlimitedA ? 0 : Math.max(0, plan.stockA - plan.usedA)
  const reserveB = planRecipe.selfing || planUnlimitedB ? 0 : Math.max(0, plan.stockB - plan.usedB)
  const parentUsedText = planRecipe.selfing
    ? `亲本 ${plan.usedA} 株${planUnlimitedA ? ' · 库存不限' : ''}`
    : `甲 ${plan.usedA} 株${planUnlimitedA ? '（不限）' : ''} · 乙 ${plan.usedB} 株${planUnlimitedB ? '（不限）' : ''}`
  const reserveParts = []
  if (!planUnlimitedA && reserveA > 0) reserveParts.push(`甲 ${reserveA} 株`)
  if (!planRecipe.selfing && !planUnlimitedB && reserveB > 0) reserveParts.push(`乙 ${reserveB} 株`)
  const parentReserveText =
    planUnlimitedA || planUnlimitedB
      ? `${reserveParts.length > 0 ? `限量库存留田外 ${reserveParts.join(' · ')}；` : ''}不限取用，不强制把库存或地块种满`
      : reserveParts.length > 0
        ? planRecipe.selfing
          ? `库存留田外 ${reserveA} 株（没有合格邻接的库存不硬塞）`
          : `库存留田外 ${reserveA + reserveB} 株（甲 ${reserveA} · 乙 ${reserveB}；没有合格邻接的库存不硬塞）`
        : '可用库存均已上田'
  const finalTrialsLabel = (search.finalTrials || metrics.trials || FINAL_TRIALS).toLocaleString('zh-CN')
  const finalistsEvaluated = search.finalistsEvaluated

  return (
    <div className="flower-layout-root" aria-busy={busy}>
      <style>{STYLES}</style>
      <div className="fl-shell">
        <header className="fl-hero">
          <div className="fl-hero-main">
            <div className="fl-eyebrow">
              <span className="fl-eyebrow-dot" />
              星布谷地 · 社区研究工具
            </div>
            <h1>鲜花杂交排阵计算器</h1>
            <p>
              选目标花色与配方，填现有亲本数量和地块行列，用社区经验模型找一条更省落点、更高期望产量的排法；也可以切到「手动摆放」，自己画田块并即时测算出花率。结果在本机计算与保存。
            </p>
            <div className="fl-hero-badges">
              <span className="fl-hero-badge">48 条社区配方</span>
              <span className="fl-hero-badge">局部搜索 + 蒙特卡洛</span>
              <span className="fl-hero-badge">手动摆放 · 即时测算</span>
              <span className="fl-hero-badge fl-badge-warn">启发式 · 非官方保底</span>
            </div>
          </div>
          <button
            type="button"
            className="fl-btn fl-btn-ghost"
            onClick={() => {
              if (typeof closePanel === 'function') closePanel()
            }}
          >
            ← 返回对话
          </button>
        </header>

        <nav className="fl-view-tabs" role="tablist" aria-label="计算器功能页面">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'auto'}
            className={`fl-view-tab${view === 'auto' ? ' fl-view-tab-active' : ''}`}
            onClick={() => setView('auto')}
          >
            <span className="fl-view-tab-icon" aria-hidden="true">▦</span>
            <span className="fl-view-tab-text">
              <strong>自动排阵</strong>
              <small>按库存搜索高期望方案</small>
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'manual'}
            className={`fl-view-tab${view === 'manual' ? ' fl-view-tab-active' : ''}`}
            onClick={() => setView('manual')}
          >
            <span className="fl-view-tab-icon" aria-hidden="true">✎</span>
            <span className="fl-view-tab-text">
              <strong>手动摆放 · 出花率测算</strong>
              <small>点格或拖动摆放，停手自动重算</small>
            </span>
          </button>
        </nav>

        {view === 'auto' ? (
        <div className="fl-layout">
          <aside className="fl-panel" aria-label="配方、库存与地块输入">
            <section className="fl-form-section">
              <div className="fl-step-head">
                <span className="fl-step-no">01</span>
                <h2 className="fl-step-title">选目标花色与配方</h2>
              </div>
              <div className="fl-grid-2">
                <label className="fl-field">
                  <span className="fl-field-label">花系筛选</span>
                  <select
                    className="fl-select"
                    value={family}
                    onChange={(event) => changeFamily(event.target.value)}
                    disabled={busy}
                  >
                    <option value="全部">全部花系（13）</option>
                    {Object.entries(FLOWER_NAMES).map(([id, name]) => (
                      <option key={id} value={id}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="fl-field">
                  <span className="fl-field-label">目标品质</span>
                  <select
                    className="fl-select"
                    value={quality}
                    onChange={(event) => changeQuality(event.target.value)}
                    disabled={busy}
                  >
                    <option value="全部">全部品质</option>
                    <option value="蓝">蓝 · 日上限 10</option>
                    <option value="紫">紫 · 日上限 8</option>
                    <option value="金">金 · 日上限 6</option>
                  </select>
                </label>
              </div>

              <label className="fl-field" style={{ marginTop: '11px' }}>
                <span className="fl-field-label">社区配方（当前筛选 {filtered.length} 条）</span>
                <select
                  className="fl-select"
                  value={inputs.recipeId}
                  onChange={(event) => setInputs((prev) => ({ ...prev, recipeId: event.target.value }))}
                  disabled={busy}
                >
                  {recipeGroups.map((group) => (
                    <optgroup key={group.flowerId} label={group.flowerName}>
                      {group.items.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.parentA.color} × {item.parentB.color} → {item.target.color}（
                          {item.quality}）
                          {item.selfing ? ' · 自交' : ''}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>

              <div className="fl-recipe-preview">
                <div className="fl-recipe-top">
                  <span className="fl-recipe-flower">
                    {recipe.flowerName}
                    <small>· 目标新花</small>
                  </span>
                  <span className="fl-quality-badge">
                    品质 · {recipe.quality} · 日上限 {recipe.cap}
                  </span>
                </div>
                <div className="fl-formula" aria-label="配方公式">
                  <span className="fl-token fl-token-a">
                    {recipe.parentA.color} {recipe.parentA.code}
                  </span>
                  <span className="fl-formula-arrow">×</span>
                  <span className="fl-token fl-token-b">
                    {recipe.parentB.color} {recipe.parentB.code}
                  </span>
                  <span className="fl-formula-arrow">→</span>
                  <span className="fl-token fl-token-target">
                    {recipe.target.color} {recipe.target.code}
                  </span>
                </div>
                <p className="fl-formula-note">
                  {recipe.selfing
                    ? '自交配方需要两株同色亲本相邻，单株不能独自起手。'
                    : '两种亲本相邻即可；一株可被多株合格邻花共享（如七围一），不是只能一对一。'}
                  每次对合格邻花的试配出苗率 7.41%，出苗后 28.79% 命中 {flowerLabel(recipe.target)}（合计{' '}
                  {(MODEL.newPerCheck * 100).toFixed(4)}%）。
                </p>
              </div>
            </section>

            <section className="fl-form-section">
              <div className="fl-step-head">
                <span className="fl-step-no">02</span>
                <h2 className="fl-step-title">库存与地块上限</h2>
              </div>

              {recipe.selfing ? (
                <div className="fl-stock-control" data-stock="A">
                  <label className="fl-field">
                    <span className="fl-field-label">
                      亲本 {recipe.parentA.color} {recipe.parentA.code} 库存（株，自交）
                    </span>
                    {unlimitedA ? (
                      <span className="fl-unlimited-value">
                        不限<small>最多按 {fieldArea} 株搜索</small>
                      </span>
                    ) : (
                      <input
                        className="fl-input"
                        type="number"
                        inputMode="numeric"
                        min="0"
                        max="999"
                        step="1"
                        value={inputs.stockA}
                        onChange={changeNumber('stockA', 0, 999)}
                        disabled={busy}
                      />
                    )}
                  </label>
                  <button
                    type="button"
                    className="fl-unlimited-toggle"
                    aria-pressed={unlimitedA}
                    aria-label={`亲本 ${recipe.parentA.color} 库存：${unlimitedA ? '改回限量' : '设为不限'}`}
                    title={unlimitedA ? '当前不限量，点击恢复为按株数限量' : '不限库存：由求解器按目标期望自行决定取用多少株'}
                    onClick={() => setInputs((prev) => ({ ...prev, unlimitedA: !prev.unlimitedA }))}
                    disabled={busy}
                  >
                    {unlimitedA ? '✓ 不限' : '不限'}
                  </button>
                </div>
              ) : (
                <div className="fl-grid-2">
                  <div className="fl-stock-control" data-stock="A">
                    <label className="fl-field">
                      <span className="fl-field-label">
                        亲本甲 {recipe.parentA.color} {recipe.parentA.code}（株）
                      </span>
                      {unlimitedA ? (
                        <span className="fl-unlimited-value">
                          不限<small>最多按 {fieldArea} 株搜索</small>
                        </span>
                      ) : (
                        <input
                          className="fl-input"
                          type="number"
                          inputMode="numeric"
                          min="0"
                          max="999"
                          step="1"
                          value={inputs.stockA}
                          onChange={changeNumber('stockA', 0, 999)}
                          disabled={busy}
                        />
                      )}
                    </label>
                    <button
                      type="button"
                      className="fl-unlimited-toggle"
                      aria-pressed={unlimitedA}
                      aria-label={`亲本甲 ${recipe.parentA.color} 库存：${unlimitedA ? '改回限量' : '设为不限'}`}
                      title={unlimitedA ? '当前不限量，点击恢复为按株数限量' : '不限库存：由求解器按目标期望自行决定取用多少株'}
                      onClick={() => setInputs((prev) => ({ ...prev, unlimitedA: !prev.unlimitedA }))}
                      disabled={busy}
                    >
                      {unlimitedA ? '✓ 不限' : '不限'}
                    </button>
                  </div>
                  <div className="fl-stock-control" data-stock="B">
                    <label className="fl-field">
                      <span className="fl-field-label">
                        亲本乙 {recipe.parentB.color} {recipe.parentB.code}（株）
                      </span>
                      {unlimitedB ? (
                        <span className="fl-unlimited-value">
                          不限<small>最多按 {fieldArea} 株搜索</small>
                        </span>
                      ) : (
                        <input
                          className="fl-input"
                          type="number"
                          inputMode="numeric"
                          min="0"
                          max="999"
                          step="1"
                          value={inputs.stockB}
                          onChange={changeNumber('stockB', 0, 999)}
                          disabled={busy}
                        />
                      )}
                    </label>
                    <button
                      type="button"
                      className="fl-unlimited-toggle"
                      aria-pressed={unlimitedB}
                      aria-label={`亲本乙 ${recipe.parentB.color} 库存：${unlimitedB ? '改回限量' : '设为不限'}`}
                      title={unlimitedB ? '当前不限量，点击恢复为按株数限量' : '不限库存：由求解器按目标期望自行决定取用多少株'}
                      onClick={() => setInputs((prev) => ({ ...prev, unlimitedB: !prev.unlimitedB }))}
                      disabled={busy}
                    >
                      {unlimitedB ? '✓ 不限' : '不限'}
                    </button>
                  </div>
                </div>
              )}

              <div className="fl-grid-2" style={{ marginTop: '11px' }}>
                <label className="fl-field">
                  <span className="fl-field-label">田块行数（{MIN_DIMENSION}–{MAX_DIMENSION}）</span>
                  <input
                    className="fl-input"
                    type="number"
                    inputMode="numeric"
                    min={MIN_DIMENSION}
                    max={MAX_DIMENSION}
                    step="1"
                    value={inputs.rows}
                    onChange={changeNumber('rows', MIN_DIMENSION, MAX_DIMENSION)}
                    disabled={busy}
                  />
                </label>
                <label className="fl-field">
                  <span className="fl-field-label">田块列数（{MIN_DIMENSION}–{MAX_DIMENSION}）</span>
                  <input
                    className="fl-input"
                    type="number"
                    inputMode="numeric"
                    min={MIN_DIMENSION}
                    max={MAX_DIMENSION}
                    step="1"
                    value={inputs.cols}
                    onChange={changeNumber('cols', MIN_DIMENSION, MAX_DIMENSION)}
                    disabled={busy}
                  />
                </label>
              </div>

              <div className={`fl-availability${stockEnough ? '' : ' fl-insufficient'}`}>
                {stockEnough ? (
                  unlimitedA || unlimitedB ? (
                    <>
                      田块共 <strong>{fieldArea}</strong> 格 · 可用上限：
                      {recipe.selfing ? (
                        <>
                          {' '}亲本 <strong>不限</strong>（最多按 {fieldArea} 株搜索）
                        </>
                      ) : (
                        <>
                          {' '}甲 {recipe.parentA.color}{' '}
                          {unlimitedA ? (
                            <>
                              <strong>不限</strong>（最多 {fieldArea} 株）
                            </>
                          ) : (
                            <>
                              <strong>{usableA}</strong> 株
                            </>
                          )}{' '}
                          · 乙 {recipe.parentB.color}{' '}
                          {unlimitedB ? (
                            <>
                              <strong>不限</strong>（最多 {fieldArea} 株）
                            </>
                          ) : (
                            <>
                              <strong>{usableB}</strong> 株
                            </>
                          )}
                        </>
                      )}
                      。
                      <br />
                      <span>
                        「不限」不是必须种满：不限的一色最多按地块容量参与搜索，求解器会以目标新花的期望产量为准，自行决定用多少株、留哪些空位。有限库存仍按你填的株数设上限。
                      </span>
                    </>
                  ) : (
                    <>
                      田块共 <strong>{fieldArea}</strong> 格 · 库存可上田上限：
                      {recipe.selfing ? (
                        <>
                          {' '}亲本 <strong>{usableA}</strong> 株
                        </>
                      ) : (
                        <>
                          {' '}甲 {recipe.parentA.color} <strong>{usableA}</strong> 株 · 乙 {recipe.parentB.color}{' '}
                          <strong>{usableB}</strong> 株
                        </>
                      )}
                      。
                      <br />
                      <span>
                        库存容量不是配对上限：两色不必一一成对，而是让少量一色亲本被多株另一色亲本围住共享（如七围一、多白围少量奶黄）。
                        搜索会按目标新色的期望产量决定实际上田株数和空位，未必把库存全种下。
                      </span>
                    </>
                  )
                ) : (
                  <>
                    <strong>
                      {recipe.selfing
                        ? '当前同色亲本不足 2 株。'
                        : unlimitedA
                          ? `当前库存不足：亲本乙 ${recipe.parentB.color} 仍至少需要 1 株。`
                          : unlimitedB
                            ? `当前库存不足：亲本甲 ${recipe.parentA.color} 仍至少需要 1 株。`
                            : '当前库存不足：两种亲本各至少需要 1 株。'}
                    </strong>
                    <br />
                    <span>
                      {recipe.selfing
                        ? '自交同样需要两株同色亲本相邻，单株不能独自起手。'
                        : '只要相邻且配方合格，多株同色亲本可以分别与同一株异色亲本试配，并不是一株只能配一株；“不限”也至少需要另一色有 1 株实际库存。'}
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                className="fl-btn fl-btn-primary"
                onClick={handleCompute}
                disabled={busy}
              >
                {busy ? (
                  <>
                    <span className="fl-spinner" aria-hidden="true" />
                    正在排阵与模拟…
                  </>
                ) : (
                  dirty ? '重新计算高期望方案' : '计算高期望方案'
                )}
              </button>
              {busy ? (
                <div className="fl-loading-note" role="status">
                  构造候选并做局部搜索、正式蒙特卡洛复评，通常不到 1 秒。
                </div>
              ) : null}
              <p className="fl-save-note">库存与最近方案自动保存在本机浏览器；不联网、不上传。</p>

              <div className="fl-aside-note">
                <strong>判定次数 ≠ 期望产量</strong>
                <p>
                  一次有效判定是对一株合格邻花的一次试配。失败不消耗亲本，之后还能继续和别的邻花试配；首次出苗才锁定双方，且不等于命中目标新色。出苗还受空位、复制苗抢洞和每日品质上限约束。搜索的主目标是“目标新色日均产量”，不是把判定数堆到最大。
                </p>
              </div>
            </section>
          </aside>

          <main className="fl-results" aria-live="polite">
            {dirty ? (
              <div className="fl-alert fl-alert-warn" role="status">
                <span aria-hidden="true">●</span>
                <span>
                  输入已修改，尚未重新计算。下方仍是上一次方案：{describePlanInputs(plan, planRecipe)}。点击左侧「重新计算高期望方案」更新。
                </span>
              </div>
            ) : null}
            {error ? (
              <div className="fl-alert fl-alert-error" role="alert">
                <span aria-hidden="true">!</span>
                <span>计算失败：{error}</span>
              </div>
            ) : null}

            <div className="fl-result-head">
              <div>
                <div className="fl-section-kicker">HIGH-EXPECTED-YIELD LAYOUT</div>
                <h2>高期望方案</h2>
                <p className="fl-result-recipe">
                  {planRecipe.flowerName} · {planRecipe.parentA.color} × {planRecipe.parentB.color} →{' '}
                  {planRecipe.target.color}（{planRecipe.quality}） · {plan.rows}×{plan.cols} 田块
                </p>
              </div>
              <span className="fl-plan-pill">启发式结果 · 非全局最优证明</span>
            </div>

            <div className="fl-stats">
              <div className="fl-stat">
                <div className="fl-stat-label">
                  <span className="fl-stat-label-mark" />
                  上田亲本 · 实际株数
                </div>
                <div className="fl-stat-value">
                  {metrics.parentCount}
                  <span className="fl-stat-unit">株</span>
                </div>
                <div className="fl-stat-sub">
                  {parentUsedText} · {parentReserveText}
                </div>
              </div>

              <div className="fl-stat">
                <div className="fl-stat-label">
                  <span className="fl-stat-label-mark" />
                  试配判定数 · 日均
                </div>
                <div className="fl-stat-value">
                  {fmt(metrics.meanChecks, 2)}
                  <span className="fl-stat-unit">次/日</span>
                </div>
                <div className="fl-stat-sub">
                  95% CI {ciText(metrics.checksCi95, 2)} · 每次对合格邻花的试配计 1 次，不保证出苗
                </div>
              </div>

              <div className="fl-stat fl-stat-target">
                <div className="fl-stat-label">
                  <span className="fl-stat-label-mark" />
                  目标新色日均产量 ·「{planRecipe.target.color}」
                </div>
                <div className="fl-stat-value">
                  {fmt(metrics.meanNew, 3)}
                  <span className="fl-stat-unit">株/日</span>
                </div>
                <div className="fl-stat-sub">
                  95% CI {ciText(metrics.newCi95, 3)} · {planRecipe.quality}品质日上限 {targetCap} 株
                </div>
              </div>

              <div className="fl-stat">
                <div className="fl-stat-label">
                  <span className="fl-stat-label-mark" />
                  至少出一株目标新色 · 当日
                </div>
                <div className="fl-stat-value">
                  {(metrics.probAtLeastOne * 100).toFixed(1)}
                  <span className="fl-stat-unit">%</span>
                </div>
                <div className="fl-stat-sub">
                  95% CI {ciText(metrics.atLeastOneCi95, 1, true)} · 模拟 {metrics.trials.toLocaleString('zh-CN')} 天
                </div>
              </div>
            </div>

            <div className="fl-substats" aria-label="模拟细节">
              <div className="fl-mini">
                <div className="fl-mini-label">复制苗均值 · 占位不占名额</div>
                <div className="fl-mini-value">
                  {fmt(metrics.meanClones, 2)}
                  <small>株/日</small>
                </div>
              </div>
              <div className="fl-mini">
                <div className="fl-mini-label">八邻域无空地 · 未能起手</div>
                <div className="fl-mini-value">
                  {fmt(metrics.meanNoRoom, 2)}
                  <small>株次/日</small>
                </div>
              </div>
              <div className="fl-mini">
                <div className="fl-mini-label">出苗但无落点 · 落苗损耗</div>
                <div className="fl-mini-value">
                  {fmt(metrics.meanSpaceBlocked, 2)}
                  <small>株次/日</small>
                </div>
              </div>
              <div className="fl-mini">
                <div className="fl-mini-label">命中新色但触顶 · 上限截断</div>
                <div className="fl-mini-value">
                  {fmt(metrics.meanCapBlocked, 2)}
                  <small>株次/日</small>
                </div>
              </div>
              <div className="fl-mini">
                <div className="fl-mini-label">触顶概率 · {planRecipe.quality} {targetCap} 株上限</div>
                <div className="fl-mini-value">
                  {(metrics.capHitRate * 100).toFixed(1)}
                  <small>%</small>
                </div>
              </div>
            </div>

            <BotanyBoard plan={plan} recipe={planRecipe} />

            <section className="fl-card fl-hints-card" aria-label="落苗空位、抢洞和每日品质上限提示">
              <div className="fl-card-head">
                <h3 className="fl-card-title">落苗空位 · 抢洞 · 每日品质上限</h3>
                <span className="fl-card-note">
                  {planRecipe.quality}品质上限 {targetCap} 株/日 · 账号同品质合并
                </span>
              </div>
              <ul className="fl-hints">
                {diagnostics.hints.map((hint, index) => (
                  <li key={index} className={`fl-hint fl-hint-${hint.kind}`}>
                    <span className="fl-hint-icon" aria-hidden="true">
                      {hint.kind === 'warn' ? '!' : hint.kind === 'good' ? '✓' : 'i'}
                    </span>
                    <span>{hint.text}</span>
                  </li>
                ))}
              </ul>
            </section>

            <details className="fl-card fl-details">
              <summary>
                <span>查看搜索过程与模拟口径</span>
                <span className="fl-details-chevron" aria-hidden="true" />
              </summary>
              <div className="fl-details-body">
                <div className="fl-method-grid">
                  <div className="fl-method-block">
                    <h4>搜索过程 · 库存分配 → 围种构造 → 局部搜索 → 蒙特卡洛</h4>
                    <p>
                      初筛构造 <strong>{search.candidatesScreened}</strong> 个候选（每个{' '}
                      {search.screeningTrials || '—'} 天小样本），选取{' '}
                      <strong>{search.seedsOptimized}</strong> 个不同上田株数配置的起点做局部搜索（每次至多{' '}
                      {search.iterations || '—'} 步，共记录 <strong>{search.improvements || 0}</strong>{' '}
                      次改进），再对 <strong>{finalistsEvaluated ?? '若干'}</strong> 个入围方案各做{' '}
                      <strong>{finalTrialsLabel}</strong> 天正式蒙特卡洛复评。
                      {search.source ? ` 最终方案来自：${search.source}。` : ''}
                    </p>
                  </div>
                  <div className="fl-method-block">
                    <h4>社区经验模型 · 每次对合格邻花的试配</h4>
                    <p>
                      八邻域（含斜角）里，一株亲本可以被多株异色合格邻花共享；发起顺序随机，拥有可落苗空地的未锁定亲本轮流发起。
                      对每个仍可用的合格邻花逐一无放回试配并记 <strong>1 次判定</strong>；每次试配出苗率{' '}
                      <strong>7.41%</strong>，不出苗则双方保持可用，其他邻花仍可继续试配；首次出苗才同时锁定双方，当天不再尝试。
                      出苗后 <strong>28.79%</strong> 命中目标新色，其余等概率复制任一亲本（合计{' '}
                      <strong>2.1333% / 判定</strong> 命中新色）。
                    </p>
                  </div>
                  <div className="fl-method-block">
                    <h4>落点与抢洞 · 先到先占</h4>
                    <p>
                      发起株的八邻域至少要有一格空地，否则当天无法起手。出苗后先确定新色或复制；命中新色但已达当日上限时直接截断、不占格。
                      需要落点的子代只看发起株周围：优先四个正交空闲格，没有正交空位才看四角；同组均匀随机、先到先占；外围留一圈空位可落苗。
                      无论新色还是复制都占格，<strong>复制苗不占新色日上限</strong>，触顶后复制仍可落苗并继续抢洞。
                    </p>
                  </div>
                  <div className="fl-method-block">
                    <h4>日均口径与局限 · 非官方保底</h4>
                    <p>
                      按<strong>单日批次</strong>模拟：每天从图中亲本排阵重新出发，当日子代只落位计数、不参加当日判定，也不滚入下一天，因此“日均”不含多日扩繁滚动。每日新色上限按账号与品质合并：蓝 10 / 紫 8 / 金 6；这里假设名额全给本目标，未扣其它田块占用。配方与参数为社区经验数据，结果由有限候选、有限模拟天数得出，<strong>不是官方保底，也不保证全局最优</strong>。
                    </p>
                  </div>
                </div>
              </div>
            </details>

            <p className="fl-source">
              <strong>数据与离线说明：</strong>内置 48 条配方与 13 花系名称整理自社区研究项目{' '}
              <a href={COMMUNITY_SOURCE.url} target="_blank" rel="noreferrer">
                {COMMUNITY_SOURCE.name}
              </a>{' '}
              的 {COMMUNITY_SOURCE.file}（{COMMUNITY_SOURCE.note}）。页面不请求网络，无法联网或离线时仍以你当前手动选择的配方为准；实际游戏规则与概率可能随版本和研究更新变化，请以游戏内结算为准。
            </p>
          </main>
        </div>
        ) : (
          <ManualPlacementPage workspace={workspace} setWorkspace={setWorkspace} autoPlan={plan} />
        )}
      </div>
    </div>
  )
}

  return { FlowerPanelIcon, FlowerLayoutPage }
}

window.__ModuleLoader__.load({
  id: PACKAGE_NAME,
  factory(require) {
    const runtime = createRuntime(require('react'))

    function apply(ctx) {
      ctx.effect(
        () =>
          ctx.locale.register(NS, {
            zh: { panel: '鲜花杂交排阵' },
            en: { panel: '鲜花杂交排阵' },
          }),
        'flower-layout: dictionaries',
      )
      const t = ctx.locale.bind(NS)

      ctx.slots.inject('main', () =>
        ctx.slots.register(
          {
            name: 'main',
            key: PANEL_ID,
            locale: NS,
            inject: () => ({
              closePanel: () => {
                ctx.layout.selectPanel(null)
              },
            }),
          },
          runtime.FlowerLayoutPage,
        ),
      )

      ctx.slots.inject('sidebar.panellist', () =>
        ctx.slots.register(
          {
            name: 'sidebar.panellist',
            id: PANEL_ID,
            order: 50,
            label: () => t('panel'),
            locale: NS,
          },
          runtime.FlowerPanelIcon,
        ),
      )

      // 只有当前主面板仍属于本插件时才离开；绝不重置其他插件或内建页面。
      ctx.effect(
        () => () => {
          try {
            if (ctx.layout.panelInfo?.getSnapshot?.().activePanelId === PANEL_ID) {
              ctx.layout.selectPanel(null)
            }
          } catch {
            // 布局服务已先一步销毁时无需处理。
          }
        },
        'flower-layout: leave owned panel on unload',
      )
    }

    return {
      inject: ['slots', 'layout', 'locale'],
      apply,
    }
  },
})
