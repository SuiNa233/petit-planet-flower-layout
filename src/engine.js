/**
 * 社区经验模型的单日批次模拟器。
 *
 * 口径：
 * - 每天从当前亲本排阵出发，随机打乱亲本发起顺序；每株每天只发起一次。
 * - 发起时八邻域（含斜角）必须有空地可落苗；否则整天不能起手，也不会去尝试邻花。
 * - 有落点时，把八邻域里仍可用且配方合格的邻花逐一随机试配；相邻的一株同色花可以
 *   被多株异色花分别尝试，不是预先绑定的“一对一”亲本对。
 * - 每次试配记 1 次判定（尝试）：出苗 7.41%，不出苗 92.59%。失败不锁亲本，
 *   发起者继续无放回试配其它仍可用邻花，之后别的亲本仍可把这次失败的双方当配偶尝试。
 * - 首次成功后锁定双方，发起者立即停止当天的其它尝试；出苗后命中目标新色 28.79%，
 *   否则复制任一亲本。新色达到当日上限时直接截断、不占格，复制不受日上限限制。
 * - 需要落点的子代只看出苗发起株周围：先正交空闲格，无正交才看四角；同组均匀随机，先到先占。
 * - 地块外沿的一圈格子视为可落苗的外围；当日的子代不参加当日判定。
 * - 目标新色达到该品质的每日上限后，后续命中新色的判定被截断且不占格；复制苗仍占格。
 */

import { QUALITY_CAPS } from './recipes.js'

export const MODEL = Object.freeze({
  germination: 0.0741,
  newGivenGermination: 0.2879,
  cloneGivenGermination: 1 - 0.2879,
  newPerCheck: 0.0741 * 0.2879,
  clonesPerCheck: 0.0741 * (1 - 0.2879),
  failurePerCheck: 1 - 0.0741,
  neighborLabel: '八邻域（正交 + 斜角）',
  landingLabel: '发起株正交优先 → 四角 → 外围一圈可落苗',
})

export const MAX_DIMENSION = 12
export const MIN_DIMENSION = 2

/** 32-bit 确定性 PRNG；只用于可复现的模拟，不用于密码学。 */
export function createRng(seed = 1) {
  let state = (Number(seed) >>> 0) || 0x9e3779b9
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hashSeed(...parts) {
  const text = parts.map(String).join('|')
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function shuffleInPlace(items, rng) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const tmp = items[i]
    items[i] = items[j]
    items[j] = tmp
  }
  return items
}

export function getDailyCap(recipe) {
  return recipe?.cap ?? QUALITY_CAPS[recipe?.quality] ?? 10
}

/** 库存最多能组成多少对；自交每次消耗两株同色花。 */
export function availablePairs(recipe, stockA, stockB) {
  const a = Math.max(0, Math.floor(Number(stockA) || 0))
  const b = Math.max(0, Math.floor(Number(stockB) || 0))
  return recipe.selfing ? Math.floor(a / 2) : Math.min(a, b)
}

/** 给定库存与地块最多可上田的对数（每对占两格）。 */
export function capacityPairs(recipe, stockA, stockB, rows, cols) {
  return Math.min(availablePairs(recipe, stockA, stockB), Math.floor((rows * cols) / 2))
}

/** 把田地压缩成带缓存结构的可模拟对象。cells: 0 空 / 1 亲本 A / 2 亲本 B。 */
export function compileLayout(rows, cols, cells, recipe) {
  const W = cols + 2
  const H = rows + 2
  const parentAt = new Int16Array(W * H)
  parentAt.fill(-1)
  const parentR = []
  const parentC = []
  const parentTokens = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const token = cells[r * cols + c] | 0
      if (token === 0) continue
      const id = parentTokens.length
      parentAt[(r + 1) * W + (c + 1)] = id
      parentR.push(r)
      parentC.push(c)
      parentTokens.push(token)
    }
  }
  const n = parentTokens.length
  const adj = new Array(n)
  const orth = new Array(n)
  const diag = new Array(n)
  const baseOcc = new Uint8Array(W * H)
  for (let i = 0; i < n; i++) {
    const r = parentR[i]
    const c = parentC[i]
    const er = r + 1
    const ec = c + 1
    baseOcc[er * W + ec] = 1
    orth[i] = [
      (er - 1) * W + ec,
      (er + 1) * W + ec,
      er * W + (ec - 1),
      er * W + (ec + 1),
    ]
    diag[i] = [
      (er - 1) * W + (ec - 1),
      (er - 1) * W + (ec + 1),
      (er + 1) * W + (ec - 1),
      (er + 1) * W + (ec + 1),
    ]
    const neighbors = []
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue
        const rr = r + dr
        const cc = c + dc
        if (rr < 0 || rr >= rows || cc < 0 || cc >= cols) continue
        const id = parentAt[(rr + 1) * W + (cc + 1)]
        if (id >= 0) neighbors.push(id)
      }
    }
    adj[i] = Int16Array.from(neighbors)
  }
  const baseOrder = Array.from({ length: n }, (_, i) => i)
  return {
    rows,
    cols,
    W,
    H,
    n,
    selfing: Boolean(recipe.selfing),
    cap: getDailyCap(recipe),
    parentTokens: Uint8Array.from(parentTokens),
    adj,
    orth,
    diag,
    baseOcc,
    baseOrder,
  }
}

function countLanding(positions, occ) {
  let count = 0
  for (let i = 0; i < positions.length; i++) {
    if (occ[positions[i]] === 0) count++
  }
  return count
}

function pickLanding(positions, occ, rng) {
  let count = 0
  for (let i = 0; i < positions.length; i++) {
    if (occ[positions[i]] === 0) count++
  }
  if (count === 0) return -1
  let pick = Math.floor(rng() * count)
  for (let i = 0; i < positions.length; i++) {
    const pos = positions[i]
    if (occ[pos] !== 0) continue
    if (pick === 0) return pos
    pick--
  }
  return -1
}

/**
 * 在已编译排阵上模拟一天。返回计数对象；不修改输入。
 * checks 是逐个合格邻花的试配次数（含未出苗的尝试）；germinations 是成功出苗并找到
 * 落点的次数（含复制）；spaceBlocked 为出苗但无落点（正常因起手检查而不发生），
 * capBlocked 为命中目标新色但达到当日上限，noRoom 为因八邻域无空地而整天未起手的株次。
 * newCount、clones、spaceBlocked、capBlocked 互斥且覆盖全部成功的配方命中。
 */
export function simulateCompiled(compiled, rng) {
  const n = compiled.n
  const occ = compiled.baseOcc.slice()
  const active = new Uint8Array(n)
  active.fill(1)
  const order = compiled.baseOrder.slice()
  shuffleInPlace(order, rng)
  const tokens = compiled.parentTokens
  const adj = compiled.adj
  const orth = compiled.orth
  const diag = compiled.diag
  const selfing = compiled.selfing
  const cap = compiled.cap
  const candidates = new Int16Array(8)
  let checks = 0
  let newCount = 0
  let clones = 0
  let spaceBlocked = 0
  let capBlocked = 0
  let germinations = 0
  let noRoom = 0

  for (let oi = 0; oi < n; oi++) {
    const me = order[oi]
    if (active[me] === 0) continue
    const myToken = tokens[me]
    const otherToken = 3 - myToken
    let count = 0
    const around = adj[me]
    for (let j = 0; j < around.length; j++) {
      const nb = around[j]
      if (active[nb] === 0) continue
      if (selfing) {
        // 自交配方：任何另一个同色、仍可配对的邻株都可以逐一尝试。
        if (nb === me) continue
      } else if (tokens[nb] !== otherToken) continue
      candidates[count++] = nb
    }
    if (count === 0) continue
    // 八邻域没有任何空地：当天不能起手，邻花本身的存在也算被占用的格子。
    let hasRoom = false
    for (let k = 0; k < orth[me].length; k++) {
      if (occ[orth[me][k]] === 0) {
        hasRoom = true
        break
      }
    }
    if (!hasRoom) {
      for (let k = 0; k < diag[me].length; k++) {
        if (occ[diag[me][k]] === 0) {
          hasRoom = true
          break
        }
      }
    }
    if (!hasRoom) {
      noRoom++
      continue
    }
    // 逐个随机抽取尚未试过的邻花；失败只消耗这次尝试，不锁定任何一株。
    let remaining = count
    while (remaining > 0) {
      const pick = Math.floor(rng() * remaining)
      const mate = candidates[pick]
      candidates[pick] = candidates[remaining - 1]
      remaining--
      if (active[mate] === 0) continue
      checks++
      if (rng() >= MODEL.germination) continue

      // 成功：双方锁定，发起者不再尝试其它邻花。
      active[me] = 0
      active[mate] = 0
      const isNewColor = rng() < MODEL.newGivenGermination

      // 出苗后先判断命中目标新色或复制；触发新色日上限时不占落点，也不占用后续落点。
      if (isNewColor && newCount >= cap) {
        capBlocked++
        break
      }

      // 先看发起株的四个正交邻格，没有空闲正交格才看四角。
      let spot = pickLanding(orth[me], occ, rng)
      if (spot < 0) spot = pickLanding(diag[me], occ, rng)
      if (spot < 0) {
        spaceBlocked++
        break
      }
      germinations++
      occ[spot] = 1
      if (isNewColor) newCount++
      else clones++
      break
    }
  }

  return { checks, newCount, clones, germinations, spaceBlocked, capBlocked, noRoom }
}

/** 单次模拟（便于测试与确定性复现）。 */
export function simulateDay(rows, cols, cells, recipe, rng) {
  return simulateCompiled(compileLayout(rows, cols, cells, recipe), rng)
}

function emptyAccumulator() {
  return {
    trials: 0,
    sumChecks: 0,
    sumChecksSq: 0,
    sumNew: 0,
    sumNewSq: 0,
    sumClones: 0,
    sumClonesSq: 0,
    sumSpace: 0,
    sumCap: 0,
    sumNoRoom: 0,
    atLeastOne: 0,
    anyFlower: 0,
    capHit: 0,
    empty: 0,
  }
}

function addTrial(acc, day) {
  acc.trials++
  acc.sumChecks += day.checks
  acc.sumChecksSq += day.checks * day.checks
  acc.sumNew += day.newCount
  acc.sumNewSq += day.newCount * day.newCount
  acc.sumClones += day.clones
  acc.sumClonesSq += day.clones * day.clones
  acc.sumSpace += day.spaceBlocked
  acc.sumCap += day.capBlocked
  acc.sumNoRoom += day.noRoom
  if (day.newCount > 0) acc.atLeastOne++
  // “出花”按最终落地的子代计：目标新色 + 任意亲本复制苗；触顶截断与落点失败不算。
  if (day.newCount + day.clones > 0) acc.anyFlower++
  if (day.newCount >= acc.cap) acc.capHit++
  if (day.newCount === 0) acc.empty++
}

/** 小样本快速评估；用于搜索阶段排序候选。 */
export function quickEvaluate(compiled, trials, seed) {
  const rng = createRng(seed)
  const acc = emptyAccumulator()
  acc.cap = compiled.cap
  for (let t = 0; t < trials; t++) addTrial(acc, simulateCompiled(compiled, rng))
  const n = acc.trials
  return {
    trials: n,
    meanNew: acc.sumNew / n,
    meanChecks: acc.sumChecks / n,
    meanClones: acc.sumClones / n,
    meanSpace: acc.sumSpace / n,
    meanCap: acc.sumCap / n,
    meanNoRoom: acc.sumNoRoom / n,
    atLeastOne: acc.atLeastOne / n,
    capHitRate: acc.capHit / n,
  }
}

function meanAndCi(sum, sumSq, n) {
  const mean = sum / n
  const variance = n > 1 ? Math.max(0, (sumSq - (sum * sum) / n) / (n - 1)) : 0
  const se = Math.sqrt(variance / Math.max(1, n))
  return { mean, sd: Math.sqrt(variance), se, low: mean - 1.96 * se, high: mean + 1.96 * se }
}

function proportionAndCi(count, n) {
  const p = count / n
  const se = Math.sqrt((p * (1 - p)) / Math.max(1, n))
  return { p, low: Math.max(0, p - 1.96 * se), high: Math.min(1, p + 1.96 * se) }
}

/** 正式蒙特卡洛评估：输出均值、95% 置信区间、触顶率、空位损耗等。 */
export function evaluateMonteCarlo(rows, cols, cells, recipe, trials = 3000, seed = 20261225) {
  const compiled = compileLayout(rows, cols, cells, recipe)
  const rng = createRng(seed)
  const acc = emptyAccumulator()
  acc.cap = compiled.cap
  for (let t = 0; t < trials; t++) addTrial(acc, simulateCompiled(compiled, rng))
  const n = acc.trials
  const checks = meanAndCi(acc.sumChecks, acc.sumChecksSq, n)
  const newColor = meanAndCi(acc.sumNew, acc.sumNewSq, n)
  const clones = meanAndCi(acc.sumClones, acc.sumClonesSq, n)
  const atLeastOne = proportionAndCi(acc.atLeastOne, n)
  const anyFlower = proportionAndCi(acc.anyFlower, n)
  const capHit = proportionAndCi(acc.capHit, n)
  return {
    trials: n,
    seed,
    cap: compiled.cap,
    parentCount: compiled.n,
    meanChecks: checks.mean,
    checksCi95: [checks.low, checks.high],
    checksSd: checks.sd,
    meanNew: newColor.mean,
    newCi95: [newColor.low, newColor.high],
    newSd: newColor.sd,
    // 出花率：一个模拟日中至少落下一株子代（目标新色或复制苗）的频率。
    probAnyFlower: anyFlower.p,
    anyFlowerCi95: [anyFlower.low, anyFlower.high],
    meanFlowers: (acc.sumNew + acc.sumClones) / n,
    probAtLeastOne: atLeastOne.p,
    atLeastOneCi95: [atLeastOne.low, atLeastOne.high],
    meanClones: clones.mean,
    clonesCi95: [clones.low, clones.high],
    meanSpaceBlocked: acc.sumSpace / n,
    meanCapBlocked: acc.sumCap / n,
    meanNoRoom: acc.sumNoRoom / n,
    capHitRate: capHit.p,
    zeroRate: acc.empty / n,
    // 出苗但未落地的比例，用来提示抢洞损耗。
    spaceLossPerCheck: acc.sumSpace / Math.max(1, acc.sumChecks),
  }
}

/**
 * 基于单日批次结果给出排阵诊断：
 * - 无落点风险的配方邻接、确定性/一般性提示（空位、抢洞、上限）。
 * - 空间提示按几何统计，不臆测游戏真实顺序。
 */
export function diagnoseLayout(rows, cols, cells, recipe, metrics) {
  const compiled = compileLayout(rows, cols, cells, recipe)
  const n = compiled.n
  let pairedNeighbors = 0
  let likelyPairParents = 0
  for (let i = 0; i < n; i++) {
    const t = compiled.parentTokens[i]
    let has = false
    for (const j of compiled.adj[i]) {
      if (compiled.selfing || compiled.parentTokens[j] === 3 - t) {
        pairedNeighbors++
        has = true
      }
    }
    if (has) likelyPairParents++
  }
  const emptyInside = rows * cols - n
  const outerRing = 2 * rows + 2 * cols + 4
  const boundaryEmpty = outerRing
  const totalPotentialLanding = emptyInside + boundaryEmpty
  const hints = []
  if (n === 0) {
    hints.push({ kind: 'warn', text: '田地里还没有可配对的亲本。自动模式请检查库存并点击“计算高期望方案”；手动模式请先在田内摆放配方需要的亲本。' })
  } else if (pairedNeighbors === 0) {
    hints.push({
      kind: 'warn',
      text: compiled.selfing
        ? '当前田里还没有两株八邻域相邻的同色亲本；自交配方至少需要两株相邻的同色花才能试配。'
        : '当前田里还没有八邻域相邻的合格异色亲本；请让配方需要的两种颜色靠近摆放（含斜角相邻）。',
    })
  }
  if (n > 0 && metrics) {
    if (metrics.meanNoRoom > 0.05) {
      hints.push({
        kind: 'warn',
        text: `起手空间偏紧：平均每天有 ${metrics.meanNoRoom.toFixed(2)} 株次因八邻域无空地而整天不能起手。请给亲本之间或外围多留可落苗的空格，不要只看上了多少株。`,
      })
    } else if (metrics.meanSpaceBlocked > 0.05) {
      hints.push({
        kind: 'warn',
        text: `落苗空位偏紧：平均每天约有 ${metrics.meanSpaceBlocked.toFixed(2)} 次出苗因发起株周围（含外围）无空位而落空。`,
      })
    } else {
      hints.push({
        kind: 'good',
        text: `落苗空间：田内留空 ${emptyInside} 格，外围一圈 ${outerRing} 格可接苗；起手检查后平均每天因八邻域无空位而未起手 ${metrics.meanNoRoom.toFixed(2)} 株次，落苗损耗 ${metrics.meanSpaceBlocked.toFixed(2)} 株/日。`,
      })
    }
    if (metrics.meanClones > 0.05) {
      hints.push({
        kind: 'info',
        text: `抢洞：复制苗不占新色名额，但先到先占落点。模拟中平均每天落下 ${metrics.meanClones.toFixed(2)} 株复制苗，会减少后续新色可用的空位。`,
      })
    }
    if (metrics.capHitRate > 0.01 || metrics.meanCapBlocked > 0.01) {
      hints.push({
        kind: 'warn',
        text: `每日${recipe.quality}品质新色上限为 ${metrics.cap} 株（同账号同品质合并，假设名额全给本目标）：触及上限的天数占 ${(metrics.capHitRate * 100).toFixed(1)}%，平均每天还有 ${metrics.meanCapBlocked.toFixed(2)} 次命中新色被上限截断；复制苗不受此上限限制。`,
      })
    } else {
      hints.push({
        kind: 'info',
        text: `每日${recipe.quality}品质新色上限为 ${metrics.cap} 株（同账号同品质合并，假设名额全给本目标）；本排阵触顶率约 ${(metrics.capHitRate * 100).toFixed(1)}%，平均每天被上限截断 ${metrics.meanCapBlocked.toFixed(2)} 次。`,
      })
    }
    if (metrics.meanChecks > 0) {
      const theoretical = metrics.meanChecks * MODEL.newPerCheck
      if (theoretical > metrics.meanNew + 0.003) {
        hints.push({
          kind: 'info',
          text: `判定次数 ≠ 期望产量：平均 ${metrics.meanChecks.toFixed(2)} 次试配若彼此独立，单看概率可期待 ${theoretical.toFixed(2)} 株新色；实际会因邻花被锁定、出苗占格与日上限相互影响，本排阵期望是 ${metrics.meanNew.toFixed(2)} 株/日。`,
        })
      } else {
        hints.push({
          kind: 'info',
          text: `判定次数 ≠ 期望产量：一次判定只是对一个合格邻花的一次试配，并不等于子代；每次有 7.41% 出苗，出苗后 28.79% 命中目标新色，未出苗不锁亲本，成功才锁双方。`,
        })
      }
    }
  }
  return {
    pairedNeighbors,
    likelyPairParents,
    emptyInside,
    outerRing,
    totalPotentialLanding,
    boundaryEmpty,
    hints,
  }
}
