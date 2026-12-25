/**
 * 手动摆放页的状态与测算。这里不依赖 React，也不直接读取 localStorage：
 * 所有函数都是纯函数，方便做单元测试，并让 UI 只为“摆法是否变化”负责。
 */

import { DEFAULT_RECIPE_ID, getRecipe } from './recipes.js'
import {
  MIN_DIMENSION,
  MAX_DIMENSION,
  diagnoseLayout,
  evaluateMonteCarlo,
} from './engine.js'

export const MANUAL_TRIALS = 3000
export const MANUAL_SEED = 20261225
export const MANUAL_STORAGE_VERSION = 2
export const MAX_MANUAL_SCHEMES = 12
export const MANUAL_STORAGE_KEY =
  'dsh.@dsh-local/view-a365234a-188e-4ae6-bcc0-cdd98804c114.flower-layout.manual.v1'

function clampInt(value, min, max, fallback) {
  const num = Number(value)
  if (!Number.isFinite(num)) return fallback
  return Math.max(min, Math.min(max, Math.floor(num)))
}

function normalizeToken(token, selfing) {
  if (selfing) return token === 1 || token === 2 ? 1 : 0
  return token === 1 || token === 2 ? token : 0
}

/** 把外部存档或残缺输入收敛成合法状态；坏数据只会被清空，不会抛出。 */
export function normalizeManualState(raw) {
  const recipe = getRecipe(raw && typeof raw === 'object' ? raw.recipeId : undefined)
  const rows = clampInt(raw?.rows, MIN_DIMENSION, MAX_DIMENSION, 6)
  const cols = clampInt(raw?.cols, MIN_DIMENSION, MAX_DIMENSION, 6)
  const size = rows * cols
  const sourceCells = Array.isArray(raw?.cells) ? raw.cells : []
  const cells = new Array(size).fill(0)
  for (let index = 0; index < size && index < sourceCells.length; index++) {
    cells[index] = normalizeToken(sourceCells[index], recipe.selfing)
  }
  return { recipeId: recipe.id, rows, cols, cells }
}

/** 默认的空白手动田块：6×6、默认社区配方，画笔由页面自己选。 */
export function createEmptyManualState(recipeId = DEFAULT_RECIPE_ID, rows = 6, cols = 6) {
  return normalizeManualState({ recipeId, rows, cols, cells: [] })
}

export function countManualCells(state) {
  const selfing = getRecipe(state.recipeId).selfing
  let a = 0
  let b = 0
  for (const token of state.cells) {
    if (token === 1) a++
    else if (token === 2) b++
  }
  const parents = selfing ? a + b : a + b
  return { a: selfing ? parents : a, b: selfing ? 0 : b, parents, empty: state.cells.length - parents, total: state.cells.length }
}

/** 只在令牌真的变化时返回新对象；点击同一格不会触发无谓重算。 */
export function paintManualCell(state, index, token) {
  if (!Number.isInteger(index) || index < 0 || index >= state.cells.length) return state
  const nextToken = normalizeToken(token, getRecipe(state.recipeId).selfing)
  if (state.cells[index] === nextToken) return state
  const cells = state.cells.slice()
  cells[index] = nextToken
  return { ...state, cells }
}

export function clearManualCells(state) {
  if (!state.cells.some((token) => token !== 0)) return state
  return { ...state, cells: new Array(state.cells.length).fill(0) }
}

/** 换配方保留布局；切到自交时把旧的异色亲本乙并入同色亲本。 */
export function changeManualRecipe(state, recipeId) {
  const recipe = getRecipe(recipeId)
  if (recipe.id === state.recipeId) return state
  const cells = recipe.selfing ? state.cells.map((token) => (token === 0 ? 0 : 1)) : state.cells.slice()
  return { ...state, recipeId: recipe.id, cells }
}

/**
 * 改行列时保留左上角重叠区域，新增区域为空地。
 * NaN（输入框临时清空）或越界值回退/夹紧到 2–12，不改变当前状态引用以外的其他内容。
 */
export function resizeManualGrid(state, rows, cols) {
  const nextRows = clampInt(rows, MIN_DIMENSION, MAX_DIMENSION, state.rows)
  const nextCols = clampInt(cols, MIN_DIMENSION, MAX_DIMENSION, state.cols)
  if (nextRows === state.rows && nextCols === state.cols) return state
  const selfing = getRecipe(state.recipeId).selfing
  const cells = new Array(nextRows * nextCols).fill(0)
  const copyRows = Math.min(nextRows, state.rows)
  const copyCols = Math.min(nextCols, state.cols)
  for (let r = 0; r < copyRows; r++) {
    for (let c = 0; c < copyCols; c++) {
      cells[r * nextCols + c] = normalizeToken(state.cells[r * state.cols + c], selfing)
    }
  }
  return { ...state, rows: nextRows, cols: nextCols, cells }
}

/**
 * 从自动页当前展示的方案复制出手动图纸。
 * 自动方案与手动状态版式完全兼容（相同的 recipeId / rows / cols / cells 编码）。
 */
export function manualStateFromPlan(plan) {
  if (!plan || typeof plan !== 'object') return createEmptyManualState()
  return normalizeManualState(plan)
}

/**
 * 用与自动页相同的单日批次蒙特卡洛与诊断器计算手动图纸。
 * 返回 result.recipe / rows / cols / cells / metrics / diagnostics，UI 可据此直接渲染。
 */
export function evaluateManualState(state, options = {}) {
  const normalized = normalizeManualState(state)
  const recipe = getRecipe(normalized.recipeId)
  const trials = clampInt(options.trials ?? MANUAL_TRIALS, 1, 100000, MANUAL_TRIALS)
  const seed = Number.isFinite(Number(options.seed)) ? Math.floor(Number(options.seed)) : MANUAL_SEED
  const metrics = evaluateMonteCarlo(
    normalized.rows,
    normalized.cols,
    normalized.cells,
    recipe,
    trials,
    seed,
  )
  const diagnostics = diagnoseLayout(
    normalized.rows,
    normalized.cols,
    normalized.cells,
    recipe,
    metrics,
  )
  return { ...normalized, recipe, metrics, diagnostics }
}

/**
 * 手动页的多方案工作区。每张页签各自保存一份完整的 manual 状态（配方、行列、格子），
 * 切换、增删和编辑都保留其他方案的对象引用，避免未改动的方案被误判为需要重算。
 */
export function createManualWorkspace(initialManual = null) {
  return {
    activeId: 1,
    nextId: 2,
    schemes: [{ id: 1, manual: normalizeManualState(initialManual) }],
  }
}

/** 收敛外部存档：修复非法/重复 id、丢弃坏方案，至少保留一张可用的空白页签。 */
export function normalizeManualWorkspace(raw) {
  const source = Array.isArray(raw?.schemes) ? raw.schemes.slice(0, MAX_MANUAL_SCHEMES) : []
  if (source.length === 0) return createManualWorkspace()
  const used = new Set()
  const pending = []
  for (const item of source) {
    const id = Number(item?.id)
    const validId = Number.isSafeInteger(id) && id > 0 && id <= 1000000 && !used.has(id)
    if (validId) used.add(id)
    pending.push({
      id: validId ? id : null,
      manual: normalizeManualState(item?.manual ?? item?.state ?? null),
    })
  }
  let candidate = 1
  const schemes = pending.map((item) => {
    if (item.id !== null) return { id: item.id, manual: item.manual }
    while (used.has(candidate)) candidate++
    const id = candidate
    used.add(id)
    candidate++
    return { id, manual: item.manual }
  })
  const maxId = Math.max(...schemes.map((item) => item.id))
  const rawNext = Number(raw?.nextId)
  const nextId = Number.isSafeInteger(rawNext) && rawNext > maxId && rawNext <= 1000000 ? rawNext : maxId + 1
  const requestedActive = Number(raw?.activeId)
  const activeId = schemes.some((item) => item.id === requestedActive) ? requestedActive : schemes[0].id
  return { activeId, nextId, schemes }
}

/** 只改动当前方案；摆法没有变化时保持整个工作区的引用不变。 */
export function updateActiveManualState(workspace, updater) {
  const index = workspace?.schemes?.findIndex((item) => item.id === workspace.activeId) ?? -1
  if (index < 0) return workspace
  const current = workspace.schemes[index].manual
  const next = typeof updater === 'function' ? updater(current) : updater
  if (next === current) return workspace
  const schemes = workspace.schemes.slice()
  schemes[index] = { ...schemes[index], manual: next }
  return { ...workspace, schemes }
}

export function selectManualScheme(workspace, id) {
  if (!workspace?.schemes?.some((item) => item.id === id)) return workspace
  if (workspace.activeId === id) return workspace
  return { ...workspace, activeId: id }
}

/**
 * 新增空白方案页签：继承当前方案的配方与田块行列，但所有格子都为空。
 * 配方允许通过 overrides 覆盖；达到上限时不新增并保持原引用。
 */
export function addBlankManualScheme(workspace, overrides = {}) {
  if (!workspace || !Array.isArray(workspace.schemes) || workspace.schemes.length === 0) {
    return createManualWorkspace()
  }
  if (workspace.schemes.length >= MAX_MANUAL_SCHEMES) return workspace
  const active = workspace.schemes.find((item) => item.id === workspace.activeId) ?? workspace.schemes[0]
  const maxId = Math.max(...workspace.schemes.map((item) => Number(item.id) || 0))
  const id = Number.isSafeInteger(workspace.nextId) && workspace.nextId > maxId ? workspace.nextId : maxId + 1
  const manual = createEmptyManualState(
    overrides.recipeId ?? active.manual.recipeId,
    overrides.rows ?? active.manual.rows,
    overrides.cols ?? active.manual.cols,
  )
  return {
    ...workspace,
    activeId: id,
    nextId: id + 1,
    schemes: [...workspace.schemes, { id, manual }],
  }
}

/** 关闭一张页签；只剩最后一张时不删除，删掉当前页签则选中原位置的下一张（越界取前一张）。 */
export function removeManualScheme(workspace, id) {
  if (!workspace || !Array.isArray(workspace.schemes) || workspace.schemes.length <= 1) return workspace
  const index = workspace.schemes.findIndex((item) => item.id === id)
  if (index < 0) return workspace
  const schemes = workspace.schemes.filter((item) => item.id !== id)
  const activeId =
    workspace.activeId === id
      ? schemes[Math.min(index, schemes.length - 1)].id
      : workspace.activeId
  return { ...workspace, schemes, activeId }
}
