import test from 'node:test'
import assert from 'node:assert/strict'
import { RECIPES, DEFAULT_RECIPE_ID, getRecipe } from '../src/recipes.js'
import { evaluateMonteCarlo } from '../src/engine.js'
import {
  MANUAL_TRIALS,
  MANUAL_SEED,
  MAX_MANUAL_SCHEMES,
  normalizeManualState,
  createEmptyManualState,
  countManualCells,
  paintManualCell,
  clearManualCells,
  changeManualRecipe,
  resizeManualGrid,
  manualStateFromPlan,
  evaluateManualState,
  createManualWorkspace,
  normalizeManualWorkspace,
  updateActiveManualState,
  selectManualScheme,
  addBlankManualScheme,
  removeManualScheme,
} from '../src/manual.js'

test('手动状态：坏存档回退为合法空白田，配方、行列与格子均被钳制', () => {
  const fallback = normalizeManualState(null)
  assert.equal(fallback.recipeId, DEFAULT_RECIPE_ID)
  assert.equal(fallback.rows, 6)
  assert.equal(fallback.cols, 6)
  assert.deepEqual(fallback.cells, new Array(36).fill(0))
  assert.deepEqual(createEmptyManualState('ice-W-H-B', 3, 4), {
    recipeId: 'ice-W-H-B',
    rows: 3,
    cols: 4,
    cells: new Array(12).fill(0),
  })

  const bad = normalizeManualState({
    recipeId: '不存在',
    rows: 999,
    cols: -3,
    cells: 'not-array',
  })
  assert.equal(bad.recipeId, DEFAULT_RECIPE_ID)
  assert.deepEqual([bad.rows, bad.cols, bad.cells.length], [12, 2, 24])
  assert.ok(bad.cells.every((token) => token === 0))

  const dirtyTokens = normalizeManualState({
    recipeId: 'ice-W-H-B',
    rows: 2,
    cols: 3,
    cells: [1, 2, 99, '2', -1],
  })
  assert.deepEqual(dirtyTokens.cells, [1, 2, 0, 0, 0, 0])
})

test('手动状态：摆放只在令牌变化时产生新对象，计数与擦除一致', () => {
  let state = createEmptyManualState('ice-W-H-B', 2, 3)
  const untouched = paintManualCell(state, 2, 0)
  assert.equal(untouched, state, '在空格上再用橡皮擦不应触发重算')
  state = paintManualCell(state, 0, 1)
  state = paintManualCell(state, 1, 2)
  assert.equal(countManualCells(state).a, 1)
  assert.equal(countManualCells(state).b, 1)
  assert.equal(countManualCells(state).parents, 2)
  assert.equal(countManualCells(state).empty, 4)
  assert.equal(paintManualCell(state, 999, 1), state, '越界格号被忽略')
  assert.equal(paintManualCell(state, 2, 9), state, '非法画笔被忽略')
  const erased = paintManualCell(state, 1, 0)
  assert.equal(countManualCells(erased).b, 0)
  const cleared = clearManualCells(erased)
  assert.deepEqual(cleared.cells, new Array(6).fill(0))
  assert.equal(clearManualCells(cleared), cleared, '已经全空时保持引用')
})

test('手动状态：切换配方保留布局，自交把异色亲本合并为同色标记', () => {
  const selfRecipe = RECIPES.find((item) => item.selfing)
  let state = createEmptyManualState('ice-W-H-B', 2, 2)
  state = paintManualCell(paintManualCell(state, 0, 1), 3, 2)
  const same = changeManualRecipe(state, 'ice-W-H-B')
  assert.equal(same, state)
  const selfState = changeManualRecipe(state, selfRecipe.id)
  assert.equal(selfState.recipeId, selfRecipe.id)
  assert.deepEqual(selfState.cells, [1, 0, 0, 1])
  assert.equal(countManualCells(selfState).parents, 2)
  assert.equal(countManualCells(selfState).b, 0)
  const paintedSelf = paintManualCell(selfState, 1, 2)
  assert.deepEqual(paintedSelf.cells, [1, 1, 0, 1], '自交时亲本乙画笔也归一为唯一的同色亲本')
})

test('手动状态：改行列保留左上角重叠区域，新增区为空地', () => {
  let state = normalizeManualState({
    recipeId: 'ice-W-H-B',
    rows: 3,
    cols: 3,
    cells: [1, 2, 1, 2, 1, 2, 1, 2, 1],
  })
  const widened = resizeManualGrid(state, 2, 4)
  assert.deepEqual([widened.rows, widened.cols], [2, 4])
  assert.deepEqual(widened.cells, [1, 2, 1, 0, 2, 1, 2, 0])
  const same = resizeManualGrid(widened, 2, 4)
  assert.equal(same, widened)
  assert.equal(resizeManualGrid(widened, Number.NaN, undefined), widened, '输入框临时清空不破坏现有布局')
  const clamped = resizeManualGrid(widened, 999, -5)
  assert.deepEqual([clamped.rows, clamped.cols], [12, 2])
  // 左上角 2×2 仍为 [1,2;2,1]，其余为空。
  assert.deepEqual(clamped.cells.slice(0, 8), [1, 2, 2, 1, 0, 0, 0, 0])
  assert.equal(clamped.cells.length, 24)
})

test('手动测算：空田零出花并给出提示；等价于直接调用同一 v2 引擎', () => {
  const empty = evaluateManualState(createEmptyManualState('ice-W-H-B', 4, 4), { trials: 200 })
  assert.equal(empty.metrics.meanNew, 0)
  assert.equal(empty.metrics.meanFlowers, 0)
  assert.equal(empty.metrics.probAnyFlower, 0)
  assert.equal(empty.metrics.probAtLeastOne, 0)
  assert.ok(empty.diagnostics.hints.some((hint) => hint.kind === 'warn'))
  assert.ok(empty.diagnostics.hints.some((hint) => hint.text.includes('手动模式')))

  let state = createEmptyManualState('ice-W-H-B', 3, 3)
  for (const index of [0, 1, 2, 3, 5, 6, 7]) state = paintManualCell(state, index, 1)
  state = paintManualCell(state, 4, 2)
  const manual = evaluateManualState(state, { trials: MANUAL_TRIALS, seed: MANUAL_SEED })
  const recipe = getRecipe('ice-W-H-B')
  const direct = evaluateMonteCarlo(3, 3, state.cells, recipe, MANUAL_TRIALS, MANUAL_SEED)
  assert.equal(manual.metrics.meanNew, direct.meanNew)
  assert.equal(manual.metrics.probAnyFlower, direct.probAnyFlower)
  assert.equal(manual.metrics.anyFlowerCi95[0], direct.anyFlowerCi95[0])
  assert.equal(manual.metrics.meanFlowers, manual.metrics.meanNew + manual.metrics.meanClones)
  assert.ok(manual.metrics.meanFlowers > 0, '七白共享一株奶黄应能出花')
  assert.ok(manual.metrics.meanNew > 0)
  assert.ok(manual.metrics.probAnyFlower > manual.metrics.probAtLeastOne, '至少一株子代包含复制苗，应不低于目标新色概率')
  assert.ok(manual.metrics.probAnyFlower <= 1 && manual.metrics.probAnyFlower >= 0)
  // 8 邻域里的配对按“格子的合格邻花数”双向统计：7 株白各认中心奶黄一次，中心奶黄认 7 株白，共 14 条有向邻接。
  assert.equal(manual.diagnostics.pairedNeighbors, 14)
  assert.equal(manual.diagnostics.likelyPairParents, 8)
})

test('手动测算：可从自动方案复制图纸，结果确定且复制苗/目标概率口径齐全', () => {
  const plan = {
    recipeId: 'ice-W-H-B',
    rows: 2,
    cols: 3,
    cells: [1, 2, 1, 1, 0, 1],
  }
  const copied = manualStateFromPlan(plan)
  assert.deepEqual(copied, {
    recipeId: 'ice-W-H-B',
    rows: 2,
    cols: 3,
    cells: [1, 2, 1, 1, 0, 1],
  })
  const first = evaluateManualState(copied, { trials: 500, seed: 123 })
  const second = evaluateManualState(copied, { trials: 500, seed: 123 })
  assert.equal(first.metrics.meanChecks, second.metrics.meanChecks)
  assert.equal(first.metrics.probAnyFlower, second.metrics.probAnyFlower)
  for (const key of ['meanChecks', 'meanNew', 'meanClones', 'meanFlowers', 'probAtLeastOne', 'probAnyFlower']) {
    assert.equal(typeof first.metrics[key], 'number', `缺少指标 ${key}`)
    assert.ok(Number.isFinite(first.metrics[key]))
  }
  assert.ok(Array.isArray(first.metrics.anyFlowerCi95) && first.metrics.anyFlowerCi95.length === 2)
  assert.equal(evaluateManualState(null, { trials: 50 }).recipe.id, DEFAULT_RECIPE_ID)
})

test('手动方案工作区：默认单方案，坏存档修复重复 id 并至少保留一张可用页签', () => {
  const fresh = createManualWorkspace()
  assert.deepEqual(fresh, {
    activeId: 1,
    nextId: 2,
    schemes: [{ id: 1, manual: normalizeManualState(null) }],
  })
  assert.deepEqual(normalizeManualWorkspace(null), fresh)
  assert.deepEqual(normalizeManualWorkspace({ schemes: [] }), fresh)

  const migrated = createManualWorkspace({
    recipeId: 'ice-W-H-B',
    rows: 2,
    cols: 3,
    cells: [1, 2, 1, 0, 0, 0],
  })
  assert.equal(migrated.schemes.length, 1)
  assert.equal(migrated.schemes[0].manual.recipeId, 'ice-W-H-B')
  assert.deepEqual(migrated.schemes[0].manual.cells, [1, 2, 1, 0, 0, 0])

  const repaired = normalizeManualWorkspace({
    activeId: 999,
    nextId: -5,
    schemes: [
      { id: 3, manual: { recipeId: 'ice-W-H-B', rows: 2, cols: 2, cells: [1, 0, 0, 0] } },
      { id: 3, manual: { recipeId: '不存在', rows: 1, cols: 1, cells: '坏数据' } },
      { id: -1, manual: { recipeId: 'ice-W-H-B', rows: 2, cols: 3, cells: [2, 0, 0, 0, 0, 0] } },
      null,
    ],
  })
  assert.deepEqual(repaired.schemes.map((item) => item.id), [3, 1, 2, 4])
  assert.equal(repaired.activeId, 3)
  assert.equal(repaired.nextId, 5)
  assert.equal(repaired.schemes[1].manual.recipeId, DEFAULT_RECIPE_ID)
  // 坏配方回退为默认配方；有效但偏小的行列由手动状态自己钳制到最小 2×2，不复用 6×6 默认尺寸。
  assert.deepEqual([repaired.schemes[1].manual.rows, repaired.schemes[1].manual.cols], [2, 2])
  assert.equal(repaired.schemes[2].manual.cols, 3)
  assert.equal(repaired.schemes[3].manual.recipeId, DEFAULT_RECIPE_ID)

  const many = normalizeManualWorkspace({
    schemes: Array.from({ length: 20 }, (_, index) => ({
      id: index + 1,
      manual: { recipeId: 'ice-W-H-B', rows: 2, cols: 2, cells: [1, 0, 0, 0] },
    })),
  })
  assert.equal(many.schemes.length, MAX_MANUAL_SCHEMES)
  assert.equal(many.nextId, 13)
})

test('手动方案工作区：编辑只替换活动方案，切换/新增/关闭保持其余方案和空白图纸', () => {
  let workspace = createManualWorkspace(createEmptyManualState('ice-W-H-B', 2, 3))
  const originalManual = workspace.schemes[0].manual
  const untouched = updateActiveManualState(workspace, (state) => state)
  assert.equal(untouched, workspace, '无变化时保持引用')
  workspace = updateActiveManualState(workspace, (state) => paintManualCell(state, 0, 1))
  assert.deepEqual(workspace.schemes[0].manual.cells, [1, 0, 0, 0, 0, 0])
  assert.equal(workspace.nextId, 2)
  assert.equal(selectManualScheme(workspace, 1), workspace)
  assert.equal(selectManualScheme(workspace, 99), workspace)

  const filled = workspace
  workspace = addBlankManualScheme(workspace)
  assert.equal(workspace.activeId, 2)
  assert.equal(workspace.nextId, 3)
  assert.equal(workspace.schemes.length, 2)
  assert.equal(workspace.schemes[0], filled.schemes[0], '旧方案对象引用不变')
  assert.deepEqual(workspace.schemes[1].manual, createEmptyManualState('ice-W-H-B', 2, 3))
  assert.notEqual(filled.schemes[0].manual, originalManual)

  const blankTwo = workspace.schemes[1].manual
  workspace = updateActiveManualState(workspace, (state) => paintManualCell(paintManualCell(state, 0, 2), 4, 2))
  assert.equal(workspace.schemes[0], filled.schemes[0], '编辑新方案不影响旧方案引用')
  assert.deepEqual(workspace.schemes[1].manual.cells, [2, 0, 0, 0, 2, 0])
  assert.deepEqual(blankTwo.cells, new Array(6).fill(0), '原空白图纸不可变')

  const viewed = selectManualScheme(workspace, 1)
  assert.equal(viewed.activeId, 1)
  assert.equal(viewed.schemes[0], workspace.schemes[0])
  workspace = viewed
  workspace = addBlankManualScheme(workspace)
  assert.deepEqual([workspace.activeId, workspace.nextId, workspace.schemes.length], [3, 4, 3])
  assert.deepEqual(workspace.schemes[2].manual.cells, new Array(6).fill(0))
  assert.equal(workspace.schemes[2].manual.recipeId, 'ice-W-H-B')

  const switched = selectManualScheme(workspace, 2)
  const closedActive = removeManualScheme(switched, 2)
  assert.deepEqual(closedActive.schemes.map((item) => item.id), [1, 3])
  assert.equal(closedActive.activeId, 3, '关闭活动页签后选原位置下一张（或前一张）')
  // switched 为 [1, 2, 3]；删掉活动页 2 后，原位置由 id=3 顶上，因此新下标 1 应复用原 schemes[2]。
  assert.equal(closedActive.schemes[1], switched.schemes[2], '未删除方案保持引用')
  const closedInactive = removeManualScheme(workspace, 1)
  assert.equal(closedInactive.activeId, 3)
  assert.deepEqual(closedInactive.schemes.map((item) => item.id), [2, 3])
  assert.equal(removeManualScheme(createManualWorkspace(), 1).schemes.length, 1, '最后一张页签不可删除')
  assert.equal(removeManualScheme(workspace, 999), workspace)

  const override = addBlankManualScheme(filled, { recipeId: 'ice-W-H-B', rows: 3, cols: 4 })
  assert.deepEqual([override.schemes[1].manual.rows, override.schemes[1].manual.cols], [3, 4])
  assert.equal(override.schemes[1].manual.recipeId, 'ice-W-H-B')
  assert.ok(override.schemes[1].manual.cells.every((token) => token === 0))

  let capped = createManualWorkspace()
  for (let index = 1; index < MAX_MANUAL_SCHEMES; index++) capped = addBlankManualScheme(capped)
  assert.equal(capped.schemes.length, MAX_MANUAL_SCHEMES)
  assert.equal(addBlankManualScheme(capped), capped, '达到上限后不新增且不改变引用')
})
