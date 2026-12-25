import test from 'node:test'
import assert from 'node:assert/strict'
import {
  MODEL,
  MIN_DIMENSION,
  MAX_DIMENSION,
  availablePairs,
  capacityPairs,
  compileLayout,
  createRng,
  diagnoseLayout,
  evaluateMonteCarlo,
  getDailyCap,
  hashSeed,
  simulateCompiled,
  simulateDay,
} from '../src/engine.js'

const CROSS = Object.freeze({ id: 'test-cross', quality: '蓝', selfing: false })
const GOLD = Object.freeze({ id: 'test-gold', quality: '金', selfing: false })
const CAPPED = Object.freeze({ id: 'test-cap', quality: '金', cap: 1, selfing: false })
const SELFING = Object.freeze({ id: 'test-self', quality: '紫', selfing: true })

function checkerboard(rows, cols) {
  return Array.from({ length: rows * cols }, (_, index) => {
    const r = Math.floor(index / cols)
    const c = index % cols
    return (r + c) % 2 === 0 ? 1 : 2
  })
}

test('社区模型常量与品质日上限', () => {
  assert.equal(MODEL.germination, 0.0741)
  assert.equal(MODEL.newGivenGermination, 0.2879)
  assert.ok(Math.abs(MODEL.newPerCheck - 0.02133339) < 1e-12)
  assert.ok(Math.abs(MODEL.cloneGivenGermination - 0.7121) < 1e-12)
  assert.equal(getDailyCap(CROSS), 10)
  assert.equal(getDailyCap(GOLD), 6)
  assert.equal(getDailyCap(SELFING), 8)
  assert.equal(getDailyCap(CAPPED), 1)
  assert.equal(MIN_DIMENSION, 2)
  assert.equal(MAX_DIMENSION, 12)
})

test('库存成对：普通配方取两色较小值，自交每对消耗两株同色', () => {
  assert.equal(availablePairs(CROSS, 7, 3), 3)
  assert.equal(availablePairs(CROSS, 0, 99), 0)
  assert.equal(availablePairs(SELFING, 5, 999), 2)
  assert.equal(availablePairs(SELFING, 1, 999), 0)
  assert.equal(capacityPairs(CROSS, 100, 100, 2, 2), 2)
  assert.equal(capacityPairs(SELFING, 7, 0, 2, 3), 3)
})

test('单对配方：失败不锁亲本，双方可轮流再试；出苗才锁并停止', () => {
  const cells = [0, 0, 0, 0, 1, 2, 0, 0, 0]
  const metrics = evaluateMonteCarlo(3, 3, cells, CROSS, 30_000, 12345)
  assert.equal(metrics.parentCount, 2)
  // 先手尝试 1 次；若失败（92.59%），后手仍可反过来再试 1 次。
  const expectedChecks = 1 + (1 - MODEL.germination)
  assert.ok(Math.abs(metrics.meanChecks - expectedChecks) < 0.02)
  assert.ok(metrics.meanChecks > 1.9 && metrics.meanChecks < 2, '两株之间最多双向各试一次，且不是固定 1 次')
  assert.ok(Math.abs(metrics.meanNew - MODEL.newPerCheck * expectedChecks) < 0.005)
  assert.ok(Math.abs(metrics.meanClones - MODEL.clonesPerCheck * expectedChecks) < 0.008)
  // “至少出一株”指至少出一株目标新色；单对首次成功后即锁，故当日新色最多 1 株。
  const expectedTargetAtLeastOne = 1 - (1 - MODEL.newPerCheck) ** 2
  assert.ok(Math.abs(metrics.probAtLeastOne - expectedTargetAtLeastOne) < 0.006)
  assert.ok(Math.abs(metrics.probAtLeastOne - metrics.meanNew) < 0.002)
  assert.ok(metrics.meanNew <= metrics.probAtLeastOne + 1e-12)
  assert.ok(metrics.meanNew <= metrics.probAtLeastOne + 1e-12)
  assert.ok(metrics.checksCi95[0] <= metrics.meanChecks && metrics.meanChecks <= metrics.checksCi95[1])
  assert.ok(metrics.atLeastOneCi95[0] <= metrics.probAtLeastOne)
  assert.ok(metrics.atLeastOneCi95[1] >= metrics.probAtLeastOne)
  const totalGerminationEvents =
    metrics.meanNew + metrics.meanClones + metrics.meanSpaceBlocked + metrics.meanCapBlocked
  assert.ok(Math.abs(totalGerminationEvents - MODEL.germination * expectedChecks) < 0.008)
  assert.equal(metrics.meanSpaceBlocked, 0, '有起手空位后成功必然有落点')
  assert.equal(metrics.meanNoRoom, 0)
  assert.equal(metrics.meanCapBlocked, 0)
})

test('一株可以被多株合格邻花共享：中心 A 可先后试配四个 B，失败继续、成功才锁定', () => {
  const star = [0, 2, 0, 2, 1, 2, 0, 2, 0]
  let maxChecksObserved = 0
  for (let seed = 1; seed <= 120; seed++) {
    const day = simulateDay(3, 3, star, CROSS, createRng(seed))
    maxChecksObserved = Math.max(maxChecksObserved, day.checks)
    assert.ok(day.checks >= 1 && day.checks <= 8, '中心最多试 4 个 B，四个 B 也各自最多试中心一次')
    assert.ok(day.newCount + day.clones <= 1, '中心 A 首次成功后即锁定，至多产生一株子代')
    assert.ok(day.germinations <= 1)
    assert.equal(day.spaceBlocked, 0)
  }
  assert.ok(maxChecksObserved >= 3, '同一天内应能观察到同一株/同一批邻花被多次试配，而不是只判一次')
  const metrics = evaluateMonteCarlo(3, 3, star, CROSS, 12_000, 321)
  assert.ok(metrics.meanChecks > 2.5, '共享邻花带来多于“每对一次”的期望试配次数')
  assert.ok(metrics.meanNew > 0.04, '更多试配机会也提高新色期望，而不是把中心 B 一一配对')
  assert.equal(metrics.meanSpaceBlocked, 0)
})

test('相距较远的 AB 各对独立：失败不锁，自交同色也逐个邻花试验', () => {
  const crossCells = [1, 2, 0, 1, 2, 0, 0, 0, 0, 0]
  const selfCells = [1, 1, 0, 1, 1, 0, 0, 0, 0, 0]
  for (let seed = 1; seed <= 30; seed++) {
    for (const [cells, recipe] of [
      [crossCells, CROSS],
      [selfCells, SELFING],
      [crossCells, SELFING],
    ]) {
      const day = simulateDay(2, 5, cells, recipe, createRng(seed))
      assert.ok(day.checks >= 2 && day.checks <= 4, '每对最多先手试一次、失败后后手再试一次，故两对共 2–4 次')
      assert.ok(day.newCount + day.clones <= 2, '每对至多出一株子代')
    }
  }
  const metrics = evaluateMonteCarlo(
    2,
    5,
    [1, 1, 0, 1, 1, 0, 0, 0, 0, 0],
    SELFING,
    2000,
    42,
  )
  const expectedChecks = 2 * (1 + (1 - MODEL.germination))
  assert.ok(Math.abs(metrics.meanChecks - expectedChecks) < 0.08)
  assert.equal(metrics.parentCount, 4)
  assert.ok(metrics.meanNew > 0.04)
})

test('落点：正交被占时仍能落到斜角，四边外围可接苗且不会误报空位损失', () => {
  // 中心 A，四正交被 B 围住，四角为空：无论谁发起，出苗都有落点（A 发起只能落斜角）。
  const ring = [0, 2, 0, 2, 1, 2, 0, 2, 0]
  const metrics = evaluateMonteCarlo(3, 3, ring, CROSS, 6000, 44)
  assert.ok(metrics.meanChecks > 2 && metrics.meanChecks <= 8)
  assert.equal(metrics.meanSpaceBlocked, 0)
  assert.ok(metrics.meanNew > 0.02)
  assert.ok(metrics.meanClones > 0.05)
  const compiled = compileLayout(3, 3, ring, CROSS)
  // orth 按“第几个亲本”索引：本图亲本按行优先为 B、B、A、B、B，中心 A 是第 3 个亲本（下标 2）。
  // 扩展网格 5 列，A 的四个正交空位（上、下、左、右）依次为 7、17、11、13。
  assert.deepEqual(Array.from(compiled.parentTokens), [2, 2, 1, 2, 2])
  assert.deepEqual(Array.from(compiled.orth[2]), [
    1 * 5 + 2, // 上
    3 * 5 + 2, // 下
    2 * 5 + 1, // 左
    2 * 5 + 3, // 右
  ])
  const diagnose = diagnoseLayout(3, 3, ring, CROSS, metrics)
  assert.equal(diagnose.pairedNeighbors, 8)
  assert.equal(diagnose.likelyPairParents, 5)
  assert.equal(diagnose.emptyInside, 4)
  assert.equal(diagnose.outerRing, 16)
  assert.equal(diagnose.totalPotentialLanding, 20)
})

test('每日品质上限：触顶后新色命中被截断，但不阻止复制苗继续落位', () => {
  const cells = checkerboard(5, 5)
  const metrics = evaluateMonteCarlo(5, 5, cells, CAPPED, 5000, 7)
  assert.equal(metrics.cap, 1)
  assert.ok(metrics.meanChecks > 8)
  assert.ok(metrics.meanNew > 0.1)
  assert.ok(metrics.meanNew <= 1)
  assert.ok(metrics.capHitRate > 0.08, '上限为 1 时应有可见的触顶比例')
  assert.ok(metrics.meanCapBlocked > 0.005)
  assert.ok(metrics.meanClones > 0.25, '复制苗仍应大量出现')
  assert.equal(metrics.meanSpaceBlocked, 0, '成功出苗时发起株必有起手空位，落点必然存在')
  assert.ok(metrics.meanNoRoom > 0, '内部亲本八邻域全被亲本占满时不能起手')
  const total =
    metrics.meanNew + metrics.meanClones + metrics.meanSpaceBlocked + metrics.meanCapBlocked
  const expected = metrics.meanChecks * MODEL.germination
  // 每天有 meanChecks 次出苗机会；均值总出苗次数的标准误要乘上 meanChecks。
  const tolerance = 5 * Math.sqrt((expected * (1 - MODEL.germination)) / 5000)
  assert.ok(Math.abs(total - expected) < tolerance)

  const gold = evaluateMonteCarlo(12, 12, checkerboard(12, 12), GOLD, 1500, 9)
  assert.equal(gold.cap, 6)
  assert.ok(gold.meanNew <= 6)
  assert.ok(gold.meanChecks > 40)
  const hints = diagnoseLayout(12, 12, checkerboard(12, 12), GOLD, gold).hints
  assert.ok(hints.some((hint) => hint.text.includes('每日金品质新色上限为 6 株')))
  assert.ok(hints.some((hint) => hint.text.includes('起手空间偏紧')))
})

test('模拟可复现：相同种子结果完全一致，不同种子产生不同样本', () => {
  const cells = checkerboard(4, 4)
  const a = evaluateMonteCarlo(4, 4, cells, CROSS, 800, 2026)
  const b = evaluateMonteCarlo(4, 4, cells, CROSS, 800, 2026)
  assert.deepEqual(a, b)
  const c = evaluateMonteCarlo(4, 4, cells, CROSS, 800, 2027)
  assert.notDeepEqual(a, c)
  const dayA = simulateDay(4, 4, cells, CROSS, createRng(99))
  const dayB = simulateDay(4, 4, cells, CROSS, createRng(99))
  assert.deepEqual(dayA, dayB)
  const compiled = compileLayout(4, 4, cells, CROSS)
  const dayC = simulateCompiled(compiled, createRng(99))
  assert.deepEqual(dayA, dayC)
  assert.equal(typeof hashSeed('a', 'b'), 'number')
  assert.notEqual(hashSeed('a', 'b'), hashSeed('b', 'a'))
})

test('诊断提示覆盖起手空位、抢洞、日上限与“判定次数不等于产量”', () => {
  const cells = [0, 0, 0, 0, 1, 2, 0, 0, 0]
  const metrics = evaluateMonteCarlo(3, 3, cells, CROSS, 2000, 5)
  const diagnosis = diagnoseLayout(3, 3, cells, CROSS, metrics)
  const text = diagnosis.hints.map((hint) => hint.text).join('\n')
  assert.ok(text.includes('落苗空间') || text.includes('起手空间'))
  assert.ok(text.includes('抢洞'))
  assert.ok(text.includes('每日蓝品质新色上限为 10 株'))
  assert.ok(text.includes('判定次数 ≠ 期望产量'))
  assert.ok(diagnosis.hints.every((hint) => ['info', 'good', 'warn'].includes(hint.kind)))

  const empty = evaluateMonteCarlo(3, 3, Array(9).fill(0), CROSS, 100, 5)
  const emptyHints = diagnoseLayout(3, 3, Array(9).fill(0), CROSS, empty).hints
  assert.equal(emptyHints.length, 1)
  assert.equal(emptyHints[0].kind, 'warn')
  assert.ok(emptyHints[0].text.includes('还没有可配对'))
  assert.equal(empty.meanChecks, 0)
  assert.equal(empty.meanNew, 0)
  assert.equal(empty.probAtLeastOne, 0)
})
