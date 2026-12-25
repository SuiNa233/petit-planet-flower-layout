/**
 * 手动摆放页：点选或拖动格子摆放亲本，停手后自动按同一套 v2 模型重算“出花率”。
 * 本工厂与 client.jsx 一样在加载时接收 React，确保所有 JSX 都留在拥有 React 的闭包内。
 */

import {
  RECIPES,
  FLOWER_NAMES,
  getRecipe,
  flowerLabel,
} from './recipes.js'
import { MODEL, MIN_DIMENSION, MAX_DIMENSION } from './engine.js'
import {
  MANUAL_TRIALS,
  MANUAL_SEED,
  MAX_MANUAL_SCHEMES,
  addBlankManualScheme,
  clearManualCells,
  changeManualRecipe,
  countManualCells,
  evaluateManualState,
  manualStateFromPlan,
  paintManualCell,
  removeManualScheme,
  resizeManualGrid,
  selectManualScheme,
  updateActiveManualState,
} from './manual.js'

const DRAG_THRESHOLD_PX = 4

/** 为一张方案页签同步测算，并记录结果对应的不可变 manual 状态，供页签出花率与主面板共用。 */
function computeSchemeResult(scheme, previous = null) {
  try {
    return {
      source: scheme.manual,
      result: evaluateManualState(scheme.manual, { trials: MANUAL_TRIALS, seed: MANUAL_SEED }),
      error: '',
    }
  } catch (reason) {
    return {
      source: scheme.manual,
      result: previous?.result ?? null,
      error: reason instanceof Error ? reason.message : String(reason),
    }
  }
}

export function createManualPage(React, { fmt, ciText, filterRecipes }) {
  const { useEffect, useMemo, useRef, useState } = React

  function ManualPlacementPage({ workspace, setWorkspace, autoPlan }) {
    const activeScheme = workspace.schemes.find((item) => item.id === workspace.activeId) ?? workspace.schemes[0]
    const manual = activeScheme.manual
    const activeId = activeScheme.id
    const recipe = getRecipe(manual.recipeId)
    const [family, setFamily] = useState('全部')
    const [quality, setQuality] = useState('全部')
    const [brush, setBrush] = useState(1)
    const paintRef = useRef(null)
    // 每张方案页签各自缓存一份测算结果。source 指向生成该结果的不可变 manual 状态，
    // 只有引用一致才算新鲜；其他方案被编辑后即使当时没打开，也会立即补算页签出花率。
    const [results, setResults] = useState(() => {
      const initial = {}
      for (const scheme of workspace.schemes) {
        initial[scheme.id] = computeSchemeResult(scheme)
      }
      return initial
    })
    // 连续快速新增时，后一次点击也要基于前一次已生成但尚未重渲染的工作区，避免重复页签。
    const workspaceRef = useRef(workspace)
    workspaceRef.current = workspace
    const activeEntry = results[activeId]
    const result = activeEntry?.result ?? null
    const fresh = activeEntry?.source === manual && result !== null
    const busy = !fresh
    const error = activeEntry?.error ?? ''
    const filtered = useMemo(() => filterRecipes(family, quality), [family, quality])
    const recipeGroups = useMemo(
      () =>
        Object.entries(FLOWER_NAMES)
          .map(([flowerId, flowerName]) => ({
            flowerId,
            flowerName,
            items: filtered.filter((item) => item.flowerId === flowerId),
          }))
          .filter((group) => group.items.length > 0),
      [filtered],
    )
    const counts = countManualCells(manual)
    const activeBrush = recipe.selfing ? (brush === 0 ? 0 : 1) : brush === 2 ? 2 : brush === 0 ? 0 : 1

    // 当前页签停手约 0.1 秒后再启动 3000 天单日批次模拟；非当前页签若结果过期则立即补算，
    // 这样切页签时不用等，所有页签上展示的出花率也都对应当前各自的最新摆法。
    useEffect(() => {
      const stale = workspace.schemes.filter((item) => results[item.id]?.source !== item.manual)
      if (stale.length === 0) return undefined
      const immediate = stale.filter((item) => item.id !== activeId)
      if (immediate.length > 0) {
        setResults((previous) => {
          let changed = false
          const next = { ...previous }
          for (const scheme of immediate) {
            if (previous[scheme.id]?.source === scheme.manual) continue
            next[scheme.id] = computeSchemeResult(scheme, previous[scheme.id])
            changed = true
          }
          return changed ? next : previous
        })
      }
      const pending = stale.find((item) => item.id === activeId)
      if (!pending) return undefined
      const timer = setTimeout(
        () =>
          setResults((previous) =>
            previous[pending.id]?.source === pending.manual
              ? previous
              : { ...previous, [pending.id]: computeSchemeResult(pending, previous[pending.id]) },
          ),
        120,
      )
      return () => clearTimeout(timer)
    }, [workspace, results, activeId])

    // 按住拖动画笔时，在窗口任意位置松开都要停止，避免鼠标离开格子后仍继续“涂”。
    useEffect(() => {
      const stopPainting = () => {
        paintRef.current = null
      }
      if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return undefined
      window.addEventListener('pointerup', stopPainting)
      window.addEventListener('pointercancel', stopPainting)
      window.addEventListener('blur', stopPainting)
      return () => {
        window.removeEventListener('pointerup', stopPainting)
        window.removeEventListener('pointercancel', stopPainting)
        window.removeEventListener('blur', stopPainting)
      }
    }, [])

    function updateManual(updater) {
      setWorkspace((previous) => updateActiveManualState(previous, updater))
    }

    function paintCell(index, token) {
      updateManual((previous) => paintManualCell(previous, index, token))
    }

    function beginPaint(event, index) {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      paintRef.current = {
        token: activeBrush,
        pointerId: event.pointerId,
        x: Number.isFinite(event.clientX) ? event.clientX : 0,
        y: Number.isFinite(event.clientY) ? event.clientY : 0,
      }
      paintCell(index, activeBrush)
    }

    // 只有指针真的移动了，进入相邻格才算拖动。页面重算或布局微调时浏览器会为静止
    // 指针补发 pointerenter，若不加位移门槛，会把一次点击误画到上下相邻的格子里。
    function continuePaint(event, index) {
      const paint = paintRef.current
      if (!paint) return
      if (paint.pointerId !== undefined && event.pointerId !== undefined && paint.pointerId !== event.pointerId) return
      const x = Number.isFinite(event.clientX) ? event.clientX : paint.x
      const y = Number.isFinite(event.clientY) ? event.clientY : paint.y
      if (Math.hypot(x - paint.x, y - paint.y) < DRAG_THRESHOLD_PX) return
      paint.x = x
      paint.y = y
      paintCell(index, paint.token)
    }

    function activateCell(event, index) {
      // 鼠标和触摸的 click 是 pointerdown 之后补发的同一动作，已经落过笔；只保留
      // 键盘触发的 click（detail 为 0）作为无障碍入口，避免一次操作落两格。
      if (event && event.detail > 0) return
      paintCell(index, activeBrush)
    }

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
      if (nextList.length > 0 && !nextList.some((item) => item.id === manual.recipeId)) {
        applyRecipe(nextList[0].id)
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
      if (nextList.length > 0 && !nextList.some((item) => item.id === manual.recipeId)) {
        applyRecipe(nextList[0].id)
      }
    }

    function applyRecipe(nextRecipeId) {
      updateManual((previous) => changeManualRecipe(previous, nextRecipeId))
      if (getRecipe(nextRecipeId).selfing) setBrush((previous) => (previous === 2 ? 1 : previous))
    }

    function resize(rows, cols) {
      const nextRows = rows === undefined ? manual.rows : rows
      const nextCols = cols === undefined ? manual.cols : cols
      updateManual((previous) => resizeManualGrid(previous, nextRows, nextCols))
    }

    function loadAutoPlan() {
      setFamily('全部')
      setQuality('全部')
      setBrush(1)
      updateManual(() => manualStateFromPlan(autoPlan))
    }

    function syncViewTo(targetManual) {
      paintRef.current = null
      if (!filterRecipes(family, quality).some((item) => item.id === targetManual.recipeId)) {
        setFamily('全部')
        setQuality('全部')
      }
      if (getRecipe(targetManual.recipeId).selfing) setBrush((previous) => (previous === 2 ? 1 : previous))
    }

    function switchScheme(id) {
      if (id === activeId) return
      const target = workspace.schemes.find((item) => item.id === id)
      if (!target) return
      paintRef.current = null
      syncViewTo(target.manual)
      setWorkspace((previous) => selectManualScheme(previous, id))
    }

    function addScheme() {
      paintRef.current = null
      const nextWorkspace = addBlankManualScheme(workspaceRef.current)
      if (nextWorkspace === workspaceRef.current) return
      workspaceRef.current = nextWorkspace
      const added = nextWorkspace.schemes[nextWorkspace.schemes.length - 1]
      // 新页签一定是空田，立即给它一份结果，避免切过去的首帧只有“计算中”或错误壳。
      setResults((previous) => ({ ...previous, [added.id]: computeSchemeResult(added) }))
      setWorkspace(nextWorkspace)
    }

    function closeScheme(id) {
      const nextWorkspace = removeManualScheme(workspace, id)
      if (nextWorkspace === workspace) return
      paintRef.current = null
      const nextActive =
        nextWorkspace.schemes.find((item) => item.id === nextWorkspace.activeId) ?? nextWorkspace.schemes[0]
      if (id === activeId) syncViewTo(nextActive.manual)
      setWorkspace(() => nextWorkspace)
      setResults((previous) => {
        if (!(id in previous)) return previous
        const next = { ...previous }
        delete next[id]
        return next
      })
    }

    if (!result) {
      return (
        <div className="fl-manual-workspace">
          <div className="fl-layout fl-manual-layout">
            <aside className="fl-panel" aria-label="手动摆放的配方、田块与画笔设置">
              <p className="fl-save-note">田块状态不可用，请刷新页面重试。</p>
            </aside>
            <main className="fl-results fl-manual-results">
              <div className="fl-alert fl-alert-error" role="alert">
                <span aria-hidden="true">!</span>
                <span>手动测算失败：{error || '没有可用的测算结果'}</span>
              </div>
            </main>
          </div>
        </div>
      )
    }
    const resultRecipe = result.recipe
    const activeIndex = Math.max(0, workspace.schemes.findIndex((item) => item.id === activeId))
    const metrics = result.metrics
    const targetCap = metrics.cap ?? resultRecipe.cap
    const gridCols = manual.cols + 2
    const boardMaxWidth = Math.min(760, Math.max(300, gridCols * 56))
    const nodes = []
    for (let r = -1; r <= manual.rows; r++) {
      for (let c = -1; c <= manual.cols; c++) {
        const key = `${r}:${c}`
        const outside = r < 0 || r >= manual.rows || c < 0 || c >= manual.cols
        if (outside) {
          nodes.push(
            <div key={key} className="fl-cell fl-cell-ring" aria-hidden="true">
              ·
            </div>,
          )
          continue
        }
        const index = r * manual.cols + c
        const token = manual.cells[index] | 0
        const isB = token === 2 && !recipe.selfing
        const parent = isB ? recipe.parentB : recipe.parentA
        const tokenClass = token === 0 ? 'fl-cell-empty' : isB ? 'fl-cell-b' : 'fl-cell-a'
        const cellText =
          token === 0
            ? '+'
            : recipe.selfing
              ? `${recipe.parentA.color}（同色）`
              : `${parent.color}（亲本${isB ? '乙' : '甲'}，${parent.code}）`
        nodes.push(
          <button
            key={key}
            type="button"
            className={`fl-cell ${tokenClass} fl-manual-cell`}
            aria-label={`第 ${r + 1} 行第 ${c + 1} 列：${token === 0 ? '空地' : cellText}`}
            title={token === 0 ? '空地：点击摆放当前画笔；右键擦除' : `${cellText}：点击改放当前画笔；右键擦除`}
            onClick={(event) => activateCell(event, index)}
            onPointerDown={(event) => beginPaint(event, index)}
            onPointerEnter={(event) => continuePaint(event, index)}
            onPointerMove={(event) => continuePaint(event, index)}
            onContextMenu={(event) => {
              event.preventDefault()
              paintRef.current = null
              paintCell(index, 0)
            }}
          >
            {token === 0 ? (
              '+'
            ) : recipe.selfing ? (
              <span className="fl-plant-label">同色</span>
            ) : (
              <span className="fl-plant-label">{parent.color}</span>
            )}
          </button>,
        )
      }
    }

    const brushOptions = recipe.selfing
      ? [{ token: 1, label: `${recipe.parentA.color}亲本 · 同色`, tone: 'a' }]
      : [
          { token: 1, label: `${recipe.parentA.color} · 亲本甲`, tone: 'a' },
          { token: 2, label: `${recipe.parentB.color} · 亲本乙`, tone: 'b' },
        ]

    return (
      <div className="fl-manual-workspace">
        <section className="fl-scheme-bar" aria-label="手动摆放方案页签">
          <div className="fl-scheme-tabs" role="tablist" aria-label="方案对比页签">
            {workspace.schemes.map((scheme, index) => {
              const selected = scheme.id === activeId
              const entry = results[scheme.id]
              const ready = entry?.source === scheme.manual && entry?.result
              const metrics = ready ? entry.result.metrics : null
              const rate = metrics ? `${(metrics.probAnyFlower * 100).toFixed(1)}%` : '计算中…'
              const totalFlowers = metrics ? `${metrics.parentCount}株` : '—'
              const targetRate = metrics ? `${(metrics.probAtLeastOne * 100).toFixed(1)}%` : '—'
              const utilizationValue =
                metrics && metrics.parentCount > 0 ? ((metrics.probAnyFlower * 100) / metrics.parentCount).toFixed(2) : '—'
              const utilization = metrics && metrics.parentCount > 0 ? `${utilizationValue}%/株` : '—'
              const schemeRecipe = getRecipe(scheme.manual.recipeId)
              const tabSummary = metrics
                ? `出花率 ${rate}（当日至少落 1 株子代，目标新色或复制苗）；花朵总数 ${totalFlowers}（田内亲本总株数，空位与子代不计）；目标花率 ${targetRate}（当日至少出 1 株目标新色）；利用率 ${utilization}（出花率÷花朵总数${metrics.parentCount > 0 ? '，每株亲本平均对应的出花率百分点，越高越省花' : '；空田不计算'}）`
                : '方案指标计算中'
              return (
                <div
                  key={scheme.id}
                  className={`fl-scheme-tab-shell${selected ? ' fl-scheme-tab-active' : ''}`}
                >
                  <button
                    type="button"
                    role="tab"
                    id={`fl-scheme-tab-${scheme.id}`}
                    className="fl-scheme-tab"
                    aria-selected={selected}
                    aria-controls="fl-scheme-panel"
                    title={`方案 ${index + 1}：${schemeRecipe.flowerName} ${schemeRecipe.parentA.color}×${schemeRecipe.parentB.color}→${schemeRecipe.target.color}，${scheme.manual.rows}×${scheme.manual.cols}；${tabSummary}`}
                    onClick={() => switchScheme(scheme.id)}
                  >
                    <span className="fl-scheme-tab-name">方案 {index + 1}</span>
                    {metrics ? (
                      <span className="fl-scheme-tab-metrics">
                        <span className="fl-scheme-metric">
                          <span className="fl-scheme-metric-label">出花率</span>
                          <strong className="fl-scheme-metric-value">{rate}</strong>
                        </span>
                        <span className="fl-scheme-metric">
                          <span className="fl-scheme-metric-label">花朵总数</span>
                          <strong className="fl-scheme-metric-value">
                            {metrics ? metrics.parentCount : '—'}
                            {metrics ? <small>株</small> : null}
                          </strong>
                        </span>
                        <span className="fl-scheme-metric">
                          <span className="fl-scheme-metric-label">目标花率</span>
                          <strong className="fl-scheme-metric-value">{targetRate}</strong>
                        </span>
                        <span className="fl-scheme-metric">
                          <span className="fl-scheme-metric-label">利用率</span>
                          <strong className="fl-scheme-metric-value">
                            {utilizationValue}
                            {metrics && metrics.parentCount > 0 ? <small>%/株</small> : null}
                          </strong>
                        </span>
                      </span>
                    ) : (
                      <span className="fl-scheme-tab-loading">计算中…</span>
                    )}
                  </button>
                  {workspace.schemes.length > 1 ? (
                    <button
                      type="button"
                      className="fl-scheme-close"
                      aria-label={`关闭方案 ${index + 1}`}
                      title={`关闭方案 ${index + 1}`}
                      onClick={() => closeScheme(scheme.id)}
                    >
                      ×
                    </button>
                  ) : null}
                </div>
              )
            })}
            <button
              type="button"
              className="fl-scheme-add"
              disabled={workspace.schemes.length >= MAX_MANUAL_SCHEMES}
              title={
                workspace.schemes.length >= MAX_MANUAL_SCHEMES
                  ? `最多同时保存 ${MAX_MANUAL_SCHEMES} 个方案`
                  : '保留当前配方与田块行列，新增一张全空的方案页签'
              }
              onClick={addScheme}
            >
              <span aria-hidden="true">＋</span>
              <span>新增空白方案</span>
            </button>
          </div>
          <span className="fl-scheme-hint">
            出花率＝至少落 1 株子代 · 花朵总数＝田内亲本总株数 · 目标花率＝至少出 1 株目标新色 · 利用率＝出花率÷花朵总数（越高越省花） · 最多{' '}
            {MAX_MANUAL_SCHEMES} 个方案，图纸仅存本机
          </span>
        </section>
        <div
          className="fl-layout fl-manual-layout"
          id="fl-scheme-panel"
          role="tabpanel"
          aria-labelledby={`fl-scheme-tab-${activeId}`}
        >
        <aside className="fl-panel" aria-label="手动摆放的配方、田块与画笔设置">
          <section className="fl-form-section">
            <div className="fl-step-head">
              <span className="fl-step-no">01</span>
              <h2 className="fl-step-title">选配方与目标新花</h2>
            </div>
            <div className="fl-grid-2">
              <label className="fl-field">
                <span className="fl-field-label">花系筛选</span>
                <select
                  className="fl-select"
                  value={family}
                  onChange={(event) => changeFamily(event.target.value)}
                  aria-label="手动页花系筛选"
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
                  aria-label="手动页目标品质"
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
                value={manual.recipeId}
                onChange={(event) => applyRecipe(event.target.value)}
                aria-label="手动页社区配方"
              >
                {recipeGroups.map((group) => (
                  <optgroup key={group.flowerId} label={group.flowerName}>
                    {group.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.parentA.color} × {item.parentB.color} → {item.target.color}（
                        {item.quality}）{item.selfing ? ' · 自交' : ''}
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
                  ? '自交配方需要两株同色亲本八邻域相邻；两株都可被多株同色邻花逐一试配。'
                  : '把配方需要的两色按八邻域（含斜角）相邻摆放，并留出可落苗的空位；同色亲本可共享。'}
                出苗率 7.41%，出苗后 28.79% 命中 {flowerLabel(recipe.target)}。
              </p>
            </div>
          </section>

          <section className="fl-form-section">
            <div className="fl-step-head">
              <span className="fl-step-no">02</span>
              <h2 className="fl-step-title">田块与摆放画笔</h2>
            </div>
            <div className="fl-grid-2">
              <label className="fl-field">
                <span className="fl-field-label">田块行数（{MIN_DIMENSION}–{MAX_DIMENSION}）</span>
                <input
                  className="fl-input"
                  type="number"
                  inputMode="numeric"
                  min={MIN_DIMENSION}
                  max={MAX_DIMENSION}
                  step="1"
                  value={manual.rows}
                  onChange={(event) => resize(Number(event.target.value), undefined)}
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
                  value={manual.cols}
                  onChange={(event) => resize(undefined, Number(event.target.value))}
                />
              </label>
            </div>
            <div className="fl-field" style={{ marginTop: '13px' }}>
              <span className="fl-field-label">当前画笔（点击格子摆放，按住拖动可连种）</span>
              <div className="fl-brush-row" role="group" aria-label="摆放画笔">
                {brushOptions.map((option) => (
                  <button
                    key={option.token}
                    type="button"
                    className={`fl-brush fl-brush-${option.tone}${activeBrush === option.token ? ' fl-brush-active' : ''}`}
                    aria-pressed={activeBrush === option.token}
                    onClick={() => setBrush(option.token)}
                  >
                    <span className={`fl-brush-swatch fl-brush-swatch-${option.tone}`} />
                    {option.label}
                  </button>
                ))}
                <button
                  type="button"
                  className={`fl-brush fl-brush-eraser${activeBrush === 0 ? ' fl-brush-active' : ''}`}
                  aria-pressed={activeBrush === 0}
                  onClick={() => setBrush(0)}
                >
                  <span className="fl-brush-swatch fl-brush-swatch-eraser">×</span>
                  橡皮擦
                </button>
              </div>
            </div>
            <p className="fl-manual-usage">
              左键/轻点：用当前画笔覆盖该格；按住拖动可连续摆放。右键（或选橡皮擦）清掉一格。改行列会保留左上角重叠部分。
            </p>
            <div className="fl-manual-actions">
              <button
                type="button"
                className="fl-btn fl-btn-soft"
                onClick={() => updateManual((previous) => clearManualCells(previous))}
              >
                清空田块
              </button>
              <button type="button" className="fl-btn fl-btn-soft" onClick={loadAutoPlan}>
                载入当前自动排阵
              </button>
            </div>
            <div className="fl-manual-counts" aria-label="手动田块统计">
              <span>
                <i className="fl-count-dot fl-count-a" />
                {recipe.selfing ? (
                  <>
                    同色亲本 <strong>{counts.parents}</strong> 株
                  </>
                ) : (
                  <>
                    {recipe.parentA.color}（甲）<strong>{counts.a}</strong> 株
                  </>
                )}
              </span>
              {recipe.selfing ? null : (
                <span>
                  <i className="fl-count-dot fl-count-b" />
                  {recipe.parentB.color}（乙）<strong>{counts.b}</strong> 株
                </span>
              )}
              <span>
                田内空位 <strong>{counts.empty}</strong> 格
              </span>
            </div>
            <p className="fl-save-note">手动图纸与当前页面自动保存在本机浏览器；不联网、不上传。</p>
          </section>
        </aside>

        <main className="fl-results fl-manual-results" aria-live="polite" aria-busy={busy}>
          {error ? (
            <div className="fl-alert fl-alert-error" role="alert">
              <span aria-hidden="true">!</span>
              <span>手动测算失败：{error}</span>
            </div>
          ) : null}
          <div className="fl-result-head">
            <div>
              <div className="fl-section-kicker">MANUAL PLACEMENT · AUTO YIELD</div>
              <h2>手动摆放 · 出花率测算</h2>
              <p className="fl-result-recipe">
                {resultRecipe.flowerName} · {resultRecipe.parentA.color} × {resultRecipe.parentB.color} →{' '}
                {resultRecipe.target.color}（{resultRecipe.quality}） · 方案 {activeIndex + 1} · {manual.rows}×
                {manual.cols} 手动田块
              </p>
            </div>
            <span className="fl-plan-pill fl-manual-status-pill" role="status" aria-live="polite">
              <span className={busy ? 'fl-manual-status-copy is-hidden' : 'fl-manual-status-copy'}>
                停手自动重算 · 非官方保底
              </span>
              <span
                className={busy ? 'fl-manual-status-copy' : 'fl-manual-status-copy is-hidden'}
                aria-hidden={!busy}
              >
                <span className="fl-spinner" aria-hidden="true" />
                摆放已变化 · 正在重算…
              </span>
            </span>
          </div>

          <div className="fl-stats">
            <div className="fl-stat fl-stat-target">
              <div className="fl-stat-label">
                <span className="fl-stat-label-mark" />
                当日出花率 · 至少落 1 株子代
              </div>
              <div className="fl-stat-value">
                {(metrics.probAnyFlower * 100).toFixed(1)}
                <span className="fl-stat-unit">%</span>
              </div>
              <div className="fl-stat-sub">
                目标新花或复制苗落地均计 · 95% CI {ciText(metrics.anyFlowerCi95, 1, true)} · 模拟{' '}
                {metrics.trials.toLocaleString('zh-CN')} 天
              </div>
            </div>
            <div className="fl-stat">
              <div className="fl-stat-label">
                <span className="fl-stat-label-mark" />
                至少出 1 株目标新花 ·「{resultRecipe.target.color}」
              </div>
              <div className="fl-stat-value">
                {(metrics.probAtLeastOne * 100).toFixed(1)}
                <span className="fl-stat-unit">%</span>
              </div>
              <div className="fl-stat-sub">
                只算命中目标新色，不把复制亲本算入 · 95% CI{' '}
                {ciText(metrics.atLeastOneCi95, 1, true)}
              </div>
            </div>
            <div className="fl-stat">
              <div className="fl-stat-label">
                <span className="fl-stat-label-mark" />
                目标新色日均产量 ·「{resultRecipe.target.color}」
              </div>
              <div className="fl-stat-value">
                {fmt(metrics.meanNew, 3)}
                <span className="fl-stat-unit">株/日</span>
              </div>
              <div className="fl-stat-sub">
                95% CI {ciText(metrics.newCi95, 3)} · {resultRecipe.quality}品质日上限 {targetCap} 株
              </div>
            </div>
            <div className="fl-stat">
              <div className="fl-stat-label">
                <span className="fl-stat-label-mark" />
                日均出花总数 · 新色 + 复制苗
              </div>
              <div className="fl-stat-value">
                {fmt(metrics.meanFlowers, 2)}
                <span className="fl-stat-unit">株/日</span>
              </div>
              <div className="fl-stat-sub">
                目标新色 {fmt(metrics.meanNew, 2)} + 复制苗 {fmt(metrics.meanClones, 2)}；触顶截断与无落点不计
              </div>
            </div>
          </div>

          <div className="fl-substats" aria-label="手动测算细节">
            <div className="fl-mini">
              <div className="fl-mini-label">有效试配判定 · 日均</div>
              <div className="fl-mini-value">
                {fmt(metrics.meanChecks, 2)}
                <small>次/日</small>
              </div>
            </div>
            <div className="fl-mini">
              <div className="fl-mini-label">复制苗均值 · 不占新色名额</div>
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
              <div className="fl-mini-label">无落点损失 / 触顶截断</div>
              <div className="fl-mini-value">
                {fmt(metrics.meanSpaceBlocked, 2)}
                <small>/</small>
                {fmt(metrics.meanCapBlocked, 2)}
              </div>
            </div>
            <div className="fl-mini">
              <div className="fl-mini-label">触顶概率 · {resultRecipe.quality} {targetCap} 株</div>
              <div className="fl-mini-value">
                {(metrics.capHitRate * 100).toFixed(1)}
                <small>%</small>
              </div>
            </div>
          </div>

          <section className="fl-card fl-board-card fl-manual-board-card" aria-label="手动摆放田块">
            <div className="fl-card-head">
              <h3 className="fl-card-title">点格摆放 · 你的田地</h3>
              <span className="fl-card-note">
                当前画笔：
                {activeBrush === 0
                  ? '橡皮擦'
                  : activeBrush === 2
                    ? `${recipe.parentB.color}（亲本乙）`
                    : recipe.selfing
                      ? `${recipe.parentA.color}亲本（同色）`
                      : `${recipe.parentA.color}（亲本甲）`}
                {' '}· 田内 {manual.rows} 行 × {manual.cols} 列 · 外圈仅示意落苗范围
              </span>
            </div>
            <div className="fl-board-shell" style={{ maxWidth: `${boardMaxWidth}px` }}>
              <div
                className="fl-grid fl-manual-grid"
                style={{ '--fl-cols': gridCols }}
                role="group"
                aria-label={`可编辑手动田块，${manual.rows} 行 ${manual.cols} 列。已摆 ${counts.parents} 株亲本，田内空位 ${counts.empty} 格。`}
              >
                {nodes}
              </div>
            </div>
            <div className="fl-legend">
              {recipe.selfing ? (
                <span className="fl-legend-item">
                  <span className="fl-legend-swatch fl-legend-a" />
                  {recipe.parentA.color}亲本（同色相邻可试配）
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
                空位（可种，也可落苗）
              </span>
              <span className="fl-legend-item">
                <span className="fl-legend-swatch fl-legend-ring">·</span>
                外围落苗区（无需摆放）
              </span>
            </div>
            <p className="fl-manual-board-note">
              “出花率”指模拟当天至少落下一株子代的概率；复制苗也算出花，但只有 28.79% 的出苗命中目标新色。
              只摆一株或两色不相邻时出花率为 0%；围得太满会让亲本八邻域没有空地而无法起手。
            </p>
          </section>

          <section className="fl-card fl-hints-card" aria-label="手动摆法诊断">
            <div className="fl-card-head">
              <h3 className="fl-card-title">当前摆法的自动诊断</h3>
              <span className="fl-card-note">修改后约 0.1 秒自动重算，无需再点“计算”</span>
            </div>
            <ul className="fl-hints">
              {result.diagnostics.hints.map((hint, index) => (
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
              <span>查看手动测算口径</span>
              <span className="fl-details-chevron" aria-hidden="true" />
            </summary>
            <div className="fl-details-body">
              <div className="fl-method-grid">
                <div className="fl-method-block">
                  <h4>同一套 v2 规则 · 不是把格子两两配对</h4>
                  <p>
                    每株亲本随机发起，八邻域（含斜角）里所有仍可用的合格邻花逐一无放回试配；失败不锁双方，首次出苗才同时锁定。
                    因此一株可以被多株异色邻花共享，七围一可以工作。每株发起时八邻域必须有空地；出苗只看发起株周围，先四个正交空位，再四角。
                  </p>
                </div>
                <div className="fl-method-block">
                  <h4>出花率与目标概率分开看</h4>
                  <p>
                    每次对合格邻花的试配固定出苗率 <strong>{(MODEL.germination * 100).toFixed(2)}%</strong>，
                    出苗后 <strong>{(MODEL.newGivenGermination * 100).toFixed(2)}%</strong> 命中目标新色，其余复制任一亲本。
                    “当日出花率”统计至少落下一株新花或复制苗；“至少出目标新花”只统计命中目标颜色，二者不可混为一谈。
                  </p>
                </div>
                <div className="fl-method-block">
                  <h4>模拟口径与局限</h4>
                  <p>
                    每次改动后以固定种子运行 <strong>{MANUAL_TRIALS.toLocaleString('zh-CN')}</strong> 天单日批次蒙特卡洛（种子 {MANUAL_SEED}），
                    当日子代不参加当日判定，也不滚入次日。复制苗占格但不占新色日上限；触顶与无落点不计为出花。
                    外围视为可落苗的一圈；未计入其他田块占用的账号品质名额、亲本退化与长期扩繁。结果不是官方保底。
                  </p>
                </div>
              </div>
            </div>
          </details>

          <p className="fl-source">
            <strong>手动页说明：</strong>每个方案页签各自保存配方、田块与摆法，页签上的出花率、花朵总数、目标花率与利用率随摆法更新，方便比较不同方案的效果与省花程度。
            点“新增空白方案”会复制当前配方和行列并清空全部格子；关闭页签会同时移除该方案，需要保留的摆法请保持页签开启。
            想快速起步，可点左侧“载入当前自动排阵”，再拖动或点格微调，右侧会立即给出新的出花率。
          </p>
        </main>
        </div>
      </div>
    )
  }

  return ManualPlacementPage
}
