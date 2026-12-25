import test from 'node:test'
import assert from 'node:assert/strict'
import { RECIPES, getRecipe, DEFAULT_RECIPE_ID, QUALITY_CAPS } from '../src/recipes.js'
import { availablePairs } from '../src/engine.js'
import { optimizeLayout } from '../src/optimizer.js'

const crossRecipe = getRecipe(DEFAULT_RECIPE_ID)
const selfRecipe = RECIPES.find((item) => item.selfing)

function countTokens(cells) {
  return cells.reduce(
    (acc, token) => {
      if (token === 1) acc.a++
      else if (token === 2) acc.b++
      else acc.empty++
      return acc
    },
    { a: 0, b: 0, empty: 0 },
  )
}

function assertMetricsShape(metrics, cap) {
  assert.equal(metrics.cap, cap)
  assert.ok(Number.isInteger(metrics.trials) && metrics.trials > 0)
  assert.ok(Number.isFinite(metrics.meanNew) && metrics.meanNew >= 0 && metrics.meanNew <= cap)
  assert.ok(Number.isFinite(metrics.meanChecks) && metrics.meanChecks >= 0)
  assert.ok(Number.isFinite(metrics.meanClones) && metrics.meanClones >= 0)
  assert.ok(Number.isFinite(metrics.meanSpaceBlocked) && metrics.meanSpaceBlocked >= 0)
  assert.ok(Number.isFinite(metrics.meanCapBlocked) && metrics.meanCapBlocked >= 0)
  assert.ok(Number.isFinite(metrics.meanNoRoom) && metrics.meanNoRoom >= 0)
  assert.ok(metrics.probAtLeastOne >= 0 && metrics.probAtLeastOne <= 1)
  assert.ok(metrics.capHitRate >= 0 && metrics.capHitRate <= 1)
  for (const key of ['checksCi95', 'newCi95', 'atLeastOneCi95']) {
    assert.ok(Array.isArray(metrics[key]) && metrics[key].length === 2)
    assert.ok(metrics[key][0] <= metrics[key][1])
  }
}

test('默认 6×6、甲乙各 20 株：输出合法排阵、可核对的统计量与完整诊断', () => {
  const plan = optimizeLayout({
    recipe: crossRecipe,
    rows: 6,
    cols: 6,
    stockA: 20,
    stockB: 20,
    finalTrials: 3000,
  })
  assert.equal(plan.version, 2)
  assert.equal(plan.recipeId, crossRecipe.id)
  assert.equal(plan.rows, 6)
  assert.equal(plan.cols, 6)
  assert.equal(plan.stockA, 20)
  assert.equal(plan.stockB, 20)
  assert.equal(plan.availablePairs, 20)
  assert.equal(plan.cells.length, 36)
  assert.ok(plan.cells.every((token) => token === 0 || token === 1 || token === 2))
  const counts = countTokens(plan.cells)
  assert.equal(counts.a, plan.usedA)
  assert.equal(counts.b, plan.usedB)
  assert.equal(plan.pairCount, Math.min(plan.usedA, plan.usedB), 'pairCount 仅保留为旧版兼容统计，不是上田株数')
  assert.equal(plan.metrics.parentCount, plan.usedA + plan.usedB)
  assert.ok(plan.usedA >= 1 && plan.usedB >= 1)
  assert.ok(plan.usedA <= 20 && plan.usedB <= 20)
  assert.ok(plan.usedA + plan.usedB <= 36)
  assert.ok(plan.usedA + plan.usedB < 36, '应留出落苗与起手空位，而不是把田块塞满')
  assertMetricsShape(plan.metrics, QUALITY_CAPS[crossRecipe.quality])
  assert.ok(plan.metrics.meanNew > 0.4, '修正后的共享邻花模型应明显高于旧版一对一估计')
  assert.ok(plan.metrics.meanChecks > 20)
  assert.equal(plan.metrics.trials, 3000)
  assert.ok(plan.diagnostics.hints.length >= 4)
  const hintText = plan.diagnostics.hints.map((hint) => hint.text).join('\n')
  assert.ok(hintText.includes('上限'))
  assert.ok(hintText.includes('判定次数 ≠ 期望产量'))
  assert.ok(/落苗|落点|空位/.test(hintText))
  assert.equal(plan.diagnostics.emptyInside, 36 - plan.metrics.parentCount)
  assert.equal(plan.diagnostics.outerRing, 2 * 6 + 2 * 6 + 4)
  assert.equal(plan.search.heuristic, true)
  assert.equal(plan.search.algorithm, '库存分配 + 围种构造 + 局部搜索 + 蒙特卡洛评估')
  assert.ok(plan.search.candidatesScreened > 20)
  assert.ok(plan.search.seedsOptimized >= 1 && plan.search.seedsOptimized <= 4)
  assert.ok(plan.search.iterations > 0)
  assert.ok(plan.search.localTrials > 0)
  assert.equal(plan.search.finalTrials, 3000)
  assert.ok(plan.search.finalistsEvaluated >= 1)
  assert.equal(typeof plan.search.source, 'string')
  assert.ok(plan.search.note.includes('不保证全局最优'))
  assert.ok(plan.search.note.includes('不是官方保底'))
})

test('自交配方：只使用一种亲本标记，同色相邻逐个试配，不以二格一组为上限', () => {
  assert.ok(selfRecipe && selfRecipe.selfing)
  const plan = optimizeLayout({
    recipe: selfRecipe,
    rows: 6,
    cols: 6,
    stockA: 31,
    stockB: 0,
    finalTrials: 1200,
  })
  assert.equal(plan.availablePairs, 15)
  assert.equal(plan.pairCount, Math.floor(plan.usedA / 2), 'pairCount 仅保留旧版成对统计')
  assert.ok(plan.usedA >= 2 && plan.usedA <= 31)
  assert.equal(plan.usedB, 0)
  const counts = countTokens(plan.cells)
  assert.equal(counts.b, 0)
  assert.equal(counts.a, plan.usedA)
  assert.equal(plan.metrics.parentCount, plan.usedA)
  assertMetricsShape(plan.metrics, QUALITY_CAPS[selfRecipe.quality])
  assert.ok(plan.metrics.meanChecks > 5)
  assert.ok(plan.metrics.meanNew > 0.05)
  assert.ok(plan.diagnostics.hints.some((hint) => hint.text.includes(`每日${selfRecipe.quality}品质新色上限`)))
  assert.ok(plan.search.candidatesScreened > 10)
})

test('无可用亲本对：返回空田、零产量与库存不足提示，不伪造方案', () => {
  const plan = optimizeLayout({
    recipe: crossRecipe,
    rows: 4,
    cols: 4,
    stockA: 0,
    stockB: 20,
    finalTrials: 400,
  })
  assert.equal(plan.availablePairs, 0)
  assert.equal(plan.pairCount, 0)
  assert.equal(plan.version, 2)
  assert.equal(plan.usedA, 0)
  assert.equal(plan.usedB, 0)
  assert.deepEqual(plan.cells, Array(16).fill(0))
  assert.equal(plan.metrics.parentCount, 0)
  assert.equal(plan.metrics.meanNew, 0)
  assert.equal(plan.metrics.meanChecks, 0)
  assert.equal(plan.metrics.probAtLeastOne, 0)
  assert.equal(plan.search.candidatesScreened, 0)
  assert.ok(plan.search.note.includes('库存不足'))
  assert.equal(plan.diagnostics.hints.length, 1)
  assert.equal(plan.diagnostics.hints[0].kind, 'warn')
  assert.ok(plan.diagnostics.hints[0].text.includes('还没有可配对'))
  assertMetricsShape(plan.metrics, QUALITY_CAPS[crossRecipe.quality])
})

test('确定性：相同输入与种子返回相同排阵与指标', () => {
  const args = {
    recipe: crossRecipe,
    rows: 4,
    cols: 4,
    stockA: 8,
    stockB: 8,
    finalTrials: 500,
    seed: 20261225,
  }
  const a = optimizeLayout(args)
  const b = optimizeLayout(args)
  assert.deepEqual(a.cells, b.cells)
  assert.deepEqual(a.metrics, b.metrics)
  assert.deepEqual(a.search, b.search)
  assert.equal(a.pairCount, b.pairCount)
  const counts = countTokens(a.cells)
  assert.ok(counts.a >= 1 && counts.a <= 8 && counts.b >= 1 && counts.b <= 8)
  assert.ok(counts.a + counts.b <= 16)
  assert.equal(a.usedA, counts.a)
  assert.equal(a.usedB, counts.b)
})

test('最小地块也能在行列上限内找到可行排法', () => {
  const plan = optimizeLayout({
    recipe: crossRecipe,
    rows: 2,
    cols: 2,
    stockA: 100,
    stockB: 100,
    finalTrials: 300,
  })
  assert.equal(plan.rows, 2)
  assert.equal(plan.cols, 2)
  assert.ok(plan.pairCount >= 1 && plan.pairCount <= 2)
  assert.equal(plan.cells.length, 4)
  const counts = countTokens(plan.cells)
  assert.equal(counts.a, plan.usedA)
  assert.equal(counts.b, plan.usedB)
  assert.ok(counts.a >= 1 && counts.b >= 1 && counts.a + counts.b <= 4)
  assert.ok(plan.metrics.meanNew > 0)
  assert.ok(plan.search.candidatesScreened > 0)
})

test('回归：31 株白 + 5 株奶黄、8×8 不再被压成 5 对 10 株，而是多白共享少量奶黄', () => {
  const plan = optimizeLayout({
    recipe: crossRecipe,
    rows: 8,
    cols: 8,
    stockA: 31,
    stockB: 5,
    finalTrials: 3000,
  })
  assert.equal(plan.version, 2)
  assert.equal(plan.usedB, 5, '奶黄库存全部可以作为围心')
  assert.ok(plan.usedA > plan.usedB * 2, '上田白花株数应明显多于奶黄的 5 株，不再是 1:1 成对')
  assert.ok(plan.usedA <= 31 && plan.usedA + plan.usedB < 64)
  assert.equal(plan.pairCount, plan.usedB, '旧版 pairCount 只是兼容字段，不能拿来限制上田株数')
  assert.equal(plan.metrics.parentCount, plan.usedA + plan.usedB)
  assert.ok(plan.metrics.meanNew > 0.5, '共享邻花后的目标新色期望需显著高于旧版的 0.111 株/日')
  assert.ok(plan.metrics.meanChecks > 25)
  const counts = countTokens(plan.cells)
  assert.equal(counts.a, plan.usedA)
  assert.equal(counts.b, plan.usedB)
})

test('目标寒霜（金）：5 株浅蓝限量、白花不限，两种不限方向都由搜索自行决定另一色用多少株', () => {
  const goldRecipe = getRecipe('ice-W-B-G')
  assert.equal(goldRecipe.parentA.color, '白')
  assert.equal(goldRecipe.parentB.color, '浅蓝')
  assert.equal(goldRecipe.target.color, '寒霜')
  assert.equal(goldRecipe.quality, '金')

  // 白花不限（按 6×6 地块容量传 36 株上限），浅蓝只准用 5 株。
  const whiteUnlimited = optimizeLayout({
    recipe: goldRecipe,
    rows: 6,
    cols: 6,
    stockA: 36,
    stockB: 5,
    finalTrials: 3000,
  })
  assert.equal(whiteUnlimited.usedB, 5, '5 株浅蓝应全部作为目标亲本上田')
  assert.ok(whiteUnlimited.usedA > whiteUnlimited.usedB * 2, '不限的白花应由搜索取用多株来共享 5 株浅蓝')
  assert.ok(whiteUnlimited.usedA <= 36 && whiteUnlimited.usedB <= 5)
  assert.ok(whiteUnlimited.usedA + whiteUnlimited.usedB < 36, '仍应留出落苗与起手空位')
  assert.ok(whiteUnlimited.metrics.meanNew > 0.6, '目标寒霜的日均期望应明显高于成对估算')
  assertMetricsShape(whiteUnlimited.metrics, QUALITY_CAPS[goldRecipe.quality])
  const whiteCounts = countTokens(whiteUnlimited.cells)
  assert.deepEqual(whiteCounts, {
    a: whiteUnlimited.usedA,
    b: whiteUnlimited.usedB,
    empty: 36 - whiteUnlimited.usedA - whiteUnlimited.usedB,
  })

  // 对称口径：白花只准用 5 株，浅蓝不限；优化器同样能自动分配另一色。
  const skyUnlimited = optimizeLayout({
    recipe: goldRecipe,
    rows: 6,
    cols: 6,
    stockA: 5,
    stockB: 36,
    finalTrials: 3000,
  })
  assert.equal(skyUnlimited.usedA, 5, '5 株白花应全部上田')
  assert.ok(skyUnlimited.usedB > skyUnlimited.usedA * 2, '不限的浅蓝应由搜索取用多株')
  assert.ok(skyUnlimited.usedB <= 36 && skyUnlimited.usedA <= 5)
  assert.ok(skyUnlimited.metrics.meanNew > 0.6)
  assertMetricsShape(skyUnlimited.metrics, QUALITY_CAPS[goldRecipe.quality])
})
