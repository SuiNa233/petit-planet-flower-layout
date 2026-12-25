/**
 * 启发式排阵优化器：库存分配 → 围种构造 → 小样本筛选 → 局部搜索 → 正式复评。
 *
 * 关键口径：白/黄等两色亲本不是预先配成的一对一“种对”。一只奶黄可以同时挨着多株白并
 * 逐一试配，一株白也可以被多只奶黄尝试；只有真正出苗才锁定双方。因此模型允许同色亲本
 * 远多于另一色，并让多出来的同色花继续作为邻花上田。地里的空格也是资源：没有空格，
 * 亲本就无法起手或落苗。本优化器只搜索有限候选与配置，不保证全局最优。
 */

import {
  availablePairs,
  compileLayout,
  createRng,
  diagnoseLayout,
  evaluateMonteCarlo,
  hashSeed,
  quickEvaluate,
  shuffleInPlace,
} from './engine.js'

const DIRS8 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]

function emptyGrid(rows, cols) {
  return new Uint8Array(rows * cols)
}

function inGrid(r, c, rows, cols) {
  return r >= 0 && r < rows && c >= 0 && c < cols
}

function countTokens(grid) {
  let a = 0
  let b = 0
  for (let i = 0; i < grid.length; i++) {
    if (grid[i] === 1) a++
    else if (grid[i] === 2) b++
  }
  return { a, b }
}

function uniqueInts(values, min, max) {
  return [...new Set(values.map((v) => Math.floor(v)).filter((v) => v >= min && v <= max))].sort((a, b) => b - a)
}

/** 枚举要上田的两色株数。三种花型均可留库存不上田，不再用“对数”限制上田株数。 */
function buildCountPairs(rows, cols, stockA, stockB, selfing) {
  const area = rows * cols
  if (selfing) {
    const maxN = Math.min(stockA, area)
    if (maxN < 2) return []
    const values = uniqueInts(
      [
        maxN, maxN - 1, maxN - 2, maxN - 3,
        0.85 * maxN, 0.7 * maxN, 0.55 * maxN, 0.4 * maxN, 0.25 * maxN, 0.15 * maxN, 2,
      ],
      2,
      maxN,
    )
    return values.map((n) => ({ hubToken: 1, hubs: n, mates: 0, requestedMates: 0 }))
  }
  const availA = Math.min(stockA, area)
  const availB = Math.min(stockB, area)
  if (availA < 1 || availB < 1) return []
  // 以数量较少的一色做“围心”，另一色做周边；两色均可发起和互配，几何上是等价的。
  const hubToken = availA <= availB ? 1 : 2
  const hubStock = hubToken === 1 ? availA : availB
  const mateStock = hubToken === 1 ? availB : availA
  const maxH = Math.min(hubStock, area - 1)
  const hubValues = uniqueInts(
    [maxH, maxH - 1, maxH - 2, 0.85 * maxH, 0.65 * maxH, 0.45 * maxH, 0.25 * maxH, 1],
    1,
    maxH,
  )
  const pairs = []
  const seen = new Set()
  for (const hubs of hubValues) {
    const maxM = Math.min(mateStock, area - hubs)
    if (maxM < 1) continue
    const mateValues = uniqueInts(
      [maxM, maxM - 1, maxM - 2, Math.floor(maxM * 0.85), Math.floor(maxM * 0.65), Math.floor(maxM * 0.45), Math.floor(maxM * 0.25), 1],
      1,
      maxM,
    )
    for (const mates of mateValues) {
      if (hubs + mates > area) continue
      const key = `${hubs}:${mates}`
      if (seen.has(key)) continue
      seen.add(key)
      pairs.push({ hubToken, hubs, mates, requestedMates: mates })
    }
  }
  return pairs
}

function cellDegree(r, c, rows, cols) {
  let d = 0
  for (const [dr, dc] of DIRS8) if (inGrid(r + dr, c + dc, rows, cols)) d++
  return d
}

export function pickHubCandidates(rows, cols, count, seed) {
  const area = rows * cols
  if (count < 1 || count > area) return []
  const variants = []
  const seen = new Set()
  const push = (name, hubs) => {
    if (!hubs || hubs.length !== count) return
    const key = hubs.slice().sort((a, b) => a - b).join(',')
    if (seen.has(key)) return
    seen.add(key)
    variants.push({ name, hubs })
  }
  const scoreSort = (pool, noise, s) => {
    const rng = createRng(s)
    return pool.slice().sort((i1, i2) => {
      const d1 = cellDegree(Math.floor(i1 / cols), i1 % cols, rows, cols)
      const d2 = cellDegree(Math.floor(i2 / cols), i2 % cols, rows, cols)
      return d2 - d1 + (rng() - rng()) * noise
    })
  }
  // 隔一格点阵：周围留出较多格位给另一色，且不同围心可共享邻花。
  for (const pr of [0, 1]) {
    for (const pc of [0, 1]) {
      const pool = []
      for (let r = pr; r < rows; r += 2) for (let c = pc; c < cols; c += 2) pool.push(r * cols + c)
      if (pool.length >= count) {
        push(`隔格点阵 ${pr}${pc}`, scoreSort(pool, 1.1, hashSeed(seed, 'lattice', pr, pc)).slice(0, count))
      }
    }
  }
  // 同一盘棋色：彼此不正交相邻，适合中等偏多亲本。
  for (const parity of [0, 1]) {
    const pool = []
    for (let i = 0; i < area; i++) {
      const r = Math.floor(i / cols)
      const c = i % cols
      if ((r + c) % 2 === parity) pool.push(i)
    }
    if (pool.length >= count) {
      push(`交错邻位 ${parity}`, scoreSort(pool, 1.3, hashSeed(seed, 'checker', parity)).slice(0, count))
    }
  }
  // 最远点散布：同色少、另一色库存多时，让每株围心拥有尽量不重叠的周边邻格。
  for (const variant of [0, 1]) {
    const rng = createRng(hashSeed(seed, 'far', variant))
    const hubs = []
    const used = new Uint8Array(area)
    const interior = []
    for (let i = 0; i < area; i++) {
      if (cellDegree(Math.floor(i / cols), i % cols, rows, cols) === 8) interior.push(i)
    }
    for (let k = 0; k < count; k++) {
      let best = -1
      let bestScore = -Infinity
      for (let i = 0; i < area; i++) {
        if (used[i]) continue
        const r = Math.floor(i / cols)
        const c = i % cols
        let minD = Infinity
        for (const h of hubs) {
          const hr = Math.floor(h / cols)
          const hc = h % cols
          const d = (hr - r) * (hr - r) + (hc - c) * (hc - c)
          if (d < minD) minD = d
        }
        if (hubs.length === 0) minD = variant === 0 ? (interior.includes(i) ? 20 : cellDegree(r, c, rows, cols)) : cellDegree(r, c, rows, cols)
        const score = minD * 10 + cellDegree(r, c, rows, cols) + rng() * (variant === 0 ? 8 : 24)
        if (score > bestScore) {
          bestScore = score
          best = i
        }
      }
      if (best < 0) return variants
      used[best] = 1
      hubs.push(best)
    }
    push(`最远散布 ${variant + 1}`, hubs)
  }
  return variants
}

/** 围心固定后逐株填另一色：优先填被最多围心共享的邻格，且不填掉围心最后一格空地。 */
export function fillAroundHubs(rows, cols, hubs, hubToken, mateToken, wantMates, noise, seed) {
  const grid = emptyGrid(rows, cols)
  for (const h of hubs) grid[h] = hubToken
  const hubSet = new Map()
  for (let k = 0; k < hubs.length; k++) hubSet.set(hubs[k], k)
  const emptyNbr = hubs.map((h) => {
    const r = Math.floor(h / cols)
    const c = h % cols
    let n = 0
    for (const [dr, dc] of DIRS8) if (inGrid(r + dr, c + dc, rows, cols) && grid[(r + dr) * cols + c + dc] === 0) n++
    return n
  })
  const rng = createRng(seed)
  let placed = 0
  while (placed < wantMates) {
    let best = -1
    let bestScore = -Infinity
    for (let i = 0; i < grid.length; i++) {
      if (grid[i] !== 0) continue
      const r = Math.floor(i / cols)
      const c = i % cols
      let adjHubs = 0
      let adjMates = 0
      let legal = true
      const touched = []
      for (const [dr, dc] of DIRS8) {
        const rr = r + dr
        const cc = c + dc
        if (!inGrid(rr, cc, rows, cols)) continue
        const j = rr * cols + cc
        const hubIndex = hubSet.get(j)
        if (hubIndex !== undefined) {
          if (emptyNbr[hubIndex] <= 1) {
            legal = false
            break
          }
          adjHubs++
          touched.push(hubIndex)
        } else if (grid[j] === mateToken) adjMates++
      }
      // 完全不挨着围心的同色花不提供新的配方邻边，不硬塞上田占用落点。
      if (!legal || adjHubs === 0) continue
      const score = adjHubs * 1000 + adjMates * 0.35 + rng() * noise
      if (score > bestScore) {
        bestScore = score
        best = i
      }
    }
    if (best < 0) break
    grid[best] = mateToken
    placed++
    const r = Math.floor(best / cols)
    const c = best % cols
    for (const [dr, dc] of DIRS8) {
      const rr = r + dr
      const cc = c + dc
      if (!inGrid(rr, cc, rows, cols)) continue
      const hi = hubSet.get(rr * cols + cc)
      if (hi !== undefined) emptyNbr[hi]--
    }
  }
  return { grid, placed }
}

function pickSelfingPositions(rows, cols, count, seed) {
  const area = rows * cols
  const output = []
  const seen = new Set()
  const push = (name, grid) => {
    if (!grid) return
    const key = Array.from(grid).join('')
    if (seen.has(key)) return
    seen.add(key)
    output.push({ name, grid })
  }
  const rng = createRng(seed)
  // 交错棋盘格：每株正交方向留空，先起手更容易；四角同时可配对。
  for (const parity of [0, 1]) {
    const pool = []
    for (let i = 0; i < area; i++) {
      const r = Math.floor(i / cols)
      const c = i % cols
      if ((r + c) % 2 === parity) pool.push(i)
    }
    if (pool.length >= count) {
      shuffleInPlace(pool, createRng(hashSeed(seed, 'self-check', parity)))
      pool.sort((a, b) => cellDegree(Math.floor(b / cols), b % cols, rows, cols) - cellDegree(Math.floor(a / cols), a % cols, rows, cols))
      const grid = emptyGrid(rows, cols)
      for (let k = 0; k < count; k++) grid[pool[k]] = 1
      push(`自交 · 棋盘邻位 ${parity}`, grid)
    }
  }
  // 密生小团：优先填在已有亲本旁，同时给每株留至少一个可落苗邻格。
  for (const noise of [0.2, 2.2]) {
    const grid = emptyGrid(rows, cols)
    const emptyNbr = new Int8Array(area)
    const r0 = Math.floor(rows / 2)
    const c0 = Math.floor(cols / 2)
    let seedCell = r0 * cols + c0
    if (createRng(hashSeed(seed, 'self-center'))() < 0.5) seedCell = (rows > 1 ? 1 : 0) * cols + (cols > 1 ? 1 : 0) + (rng() < 0.3 ? 1 : 0)
    let placed = 0
    const canPlace = (i) => {
      if (grid[i] !== 0) return false
      const r = Math.floor(i / cols)
      const c = i % cols
      for (const [dr, dc] of DIRS8) {
        const rr = r + dr
        const cc = c + dc
        if (!inGrid(rr, cc, rows, cols)) continue
        const j = rr * cols + cc
        if (grid[j] === 1 && emptyNbr[j] <= 1) return false
      }
      return true
    }
    const place = (i) => {
      grid[i] = 1
      placed++
      const r = Math.floor(i / cols)
      const c = i % cols
      let own = 0
      for (const [dr, dc] of DIRS8) {
        const rr = r + dr
        const cc = c + dc
        if (!inGrid(rr, cc, rows, cols)) continue
        const j = rr * cols + cc
        if (grid[j] === 1) emptyNbr[j]--
        else if (grid[j] === 0) own++
      }
      emptyNbr[i] = own
    }
    if (canPlace(seedCell)) place(seedCell)
    while (placed < count) {
      let best = -1
      let bestScore = -Infinity
      let fallback = -1
      for (let i = 0; i < area; i++) {
        if (grid[i] !== 0) continue
        const r = Math.floor(i / cols)
        const c = i % cols
        let adj = 0
        let hasEmpty = false
        for (const [dr, dc] of DIRS8) {
          const rr = r + dr
          const cc = c + dc
          if (!inGrid(rr, cc, rows, cols)) continue
          if (grid[rr * cols + cc] === 1) adj++
          else if (grid[rr * cols + cc] === 0) hasEmpty = true
        }
        const score = adj * 100 + (hasEmpty ? 12 : 0) + cellDegree(r, c, rows, cols) + rng() * noise
        if (score > bestScore) {
          bestScore = score
          best = i
        }
        if (adj > 0 && fallback < 0) fallback = i
      }
      const chosen = best >= 0 && canPlace(best) ? best : fallback
      if (chosen < 0 || !canPlace(chosen)) break
      place(chosen)
    }
    if (placed === count) push(`自交 · 聚生团 ${noise}`, grid)
  }
  return output
}

function candidateTemplates(rows, cols, pair, selfing, baseSeed) {
  const out = []
  if (selfing) {
    for (const item of pickSelfingPositions(rows, cols, pair.hubs, hashSeed(baseSeed, 'self', pair.hubs))) {
      out.push({ name: `${item.name} · ${pair.hubs}株`, grid: item.grid, hubs: pair.hubs, matesPlaced: 0 })
    }
    return out
  }
  const mateToken = 3 - pair.hubToken
  const hubVariants = pickHubCandidates(rows, cols, pair.hubs, hashSeed(baseSeed, 'hubs', pair.hubs))
  for (const hubVariant of hubVariants) {
    for (const noise of [0.3, 2.4]) {
      const placed = fillAroundHubs(rows, cols, hubVariant.hubs, pair.hubToken, mateToken, pair.mates, noise, hashSeed(baseSeed, 'fill', pair.hubs, pair.mates, noise))
      if (placed.placed === 0) continue
      out.push({
        name: `${hubVariant.name} · 围心${pair.hubs}+邻花${placed.placed}`,
        grid: placed.grid,
        hubs: pair.hubs,
        matesPlaced: placed.placed,
      })
    }
  }
  return out
}

function compareEval(a, b, tolerance = 0) {
  if (a.meanNew > b.meanNew + tolerance) return 1
  if (a.meanNew < b.meanNew - tolerance) return -1
  if (a.atLeastOne > b.atLeastOne + 0.0001) return 1
  if (a.atLeastOne < b.atLeastOne - 0.0001) return -1
  if (a.meanChecks > b.meanChecks + 0.0001) return 1
  if (a.meanChecks < b.meanChecks - 0.0001) return -1
  return 0
}

function mutateGrid(grid, rows, cols, rng) {
  const next = grid.slice()
  const n = next.length
  for (let attempt = 0; attempt < 32; attempt++) {
    const i = Math.floor(rng() * n)
    let j = Math.floor(rng() * n)
    if (rng() < 0.72) {
      const r = Math.floor(i / cols)
      const c = i % cols
      const d = DIRS8[Math.floor(rng() * DIRS8.length)]
      if (!inGrid(r + d[0], c + d[1], rows, cols)) continue
      j = (r + d[0]) * cols + c + d[1]
    }
    if (i === j || next[i] === next[j]) continue
    const tmp = next[i]
    next[i] = next[j]
    next[j] = tmp
    return next
  }
  return null
}

function localSearch(startGrid, rows, cols, recipe, seed, iterations, localTrials) {
  const rng = createRng(hashSeed(seed, 'move'))
  let current = startGrid.slice()
  const evalSeed = hashSeed(seed, 'eval')
  let currentEval = quickEvaluate(compileLayout(rows, cols, current, recipe), localTrials, evalSeed)
  let best = current.slice()
  let bestEval = { ...currentEval }
  let improvements = 0
  let accepted = 0
  let stale = 0
  for (let step = 0; step < iterations; step++) {
    const candidate = mutateGrid(current, rows, cols, rng)
    if (!candidate) continue
    const candidateEval = quickEvaluate(compileLayout(rows, cols, candidate, recipe), localTrials, evalSeed)
    const cmp = compareEval(candidateEval, currentEval)
    const temperature = 0.045 * (1 - step / Math.max(1, iterations)) + 0.004
    const accept = cmp >= 0 || rng() < Math.exp(-(currentEval.meanNew - candidateEval.meanNew) / temperature) * 0.35
    if (accept) {
      current = candidate
      currentEval = candidateEval
      accepted++
      if (compareEval(candidateEval, bestEval) > 0) {
        best = candidate.slice()
        bestEval = { ...candidateEval }
        improvements++
        stale = 0
      } else stale++
    } else stale++
    if (stale > 28) {
      current = best.slice()
      currentEval = { ...bestEval }
      stale = 0
    }
  }
  return { grid: best, eval: bestEval, improvements, accepted }
}

function emptyPlan(recipe, r, c, stockA, stockB, avail, finalTrials, baseSeed, note) {
  const cells = Array.from(emptyGrid(r, c))
  const metrics = evaluateMonteCarlo(r, c, cells, recipe, finalTrials, hashSeed(baseSeed, 'final'))
  return {
    version: 2,
    recipeId: recipe.id,
    rows: r,
    cols: c,
    stockA,
    stockB,
    availablePairs: avail,
    pairCount: 0,
    usedA: 0,
    usedB: 0,
    cells,
    metrics,
    diagnostics: diagnoseLayout(r, c, cells, recipe, metrics),
    search: {
      seed: baseSeed,
      algorithm: '库存分配 + 围种构造 + 局部搜索 + 蒙特卡洛评估',
      screeningTrials: 0,
      localTrials: 0,
      iterations: 0,
      seedsOptimized: 0,
      candidatesScreened: 0,
      finalistsEvaluated: 1,
      improvements: 0,
      finalTrials,
      heuristic: true,
      note,
    },
  }
}

/**
 * 主入口：返回排阵、正式蒙特卡洛指标、诊断与搜索记录。
 */
export function optimizeLayout({ recipe, rows, cols, stockA, stockB, finalTrials = 3000, seed }) {
  const r = Math.max(2, Math.min(12, Math.floor(Number(rows) || 2)))
  const c = Math.max(2, Math.min(12, Math.floor(Number(cols) || 2)))
  const area = r * c
  const selfing = Boolean(recipe.selfing)
  const sA = Math.max(0, Math.floor(Number(stockA) || 0))
  const sB = selfing ? 0 : Math.max(0, Math.floor(Number(stockB) || 0))
  const avail = availablePairs(recipe, sA, sB)
  const baseSeed = seed ?? hashSeed(recipe.id, r, c, sA, sB, 'layout-v2')
  if ((selfing && sA < 2) || (!selfing && (sA < 1 || sB < 1))) {
    return emptyPlan(recipe, r, c, sA, sB, avail, finalTrials, baseSeed, '库存不足：普通配方两色各至少需要 1 株，自交需要至少 2 株同色亲本，因此未布置。')
  }

  const countPairs = buildCountPairs(r, c, sA, sB, selfing)
  const screeningTrials = area > 80 ? 50 : area > 40 ? 70 : 90
  const candidates = []
  const seenLayouts = new Set()
  for (const pair of countPairs) {
    const templates = candidateTemplates(r, c, pair, selfing, baseSeed)
    for (const tpl of templates) {
      const key = Array.from(tpl.grid).join('')
      if (seenLayouts.has(key)) continue
      seenLayouts.add(key)
      const ev = quickEvaluate(compileLayout(r, c, tpl.grid, recipe), screeningTrials, hashSeed(baseSeed, 'screen', candidates.length))
      candidates.push({ ...tpl, pair, eval: ev })
    }
  }
  if (candidates.length === 0) {
    return emptyPlan(recipe, r, c, sA, sB, avail, finalTrials, baseSeed, '当前库存或地块无法构造出可行的围种排阵，未强行上田。')
  }
  candidates.sort((a, b) => compareEval(b.eval, a.eval))

  // 取“上田株数配置”不同的前四个起点做局部搜索，避免只优化同一种密度的排法。
  const seedsToOptimize = []
  const seenCounts = new Set()
  for (const cand of candidates) {
    const used = countTokens(cand.grid)
    const key = `${used.a}:${used.b}`
    if (seenCounts.has(key)) continue
    seenCounts.add(key)
    seedsToOptimize.push(cand)
    if (seedsToOptimize.length >= 4) break
  }
  const localTrials = area > 80 ? 70 : 100
  const iterations = area > 80 ? 64 : 78
  let totalImprovements = 0
  const finalists = [{ ...candidates[0], improvements: 0, name: `${candidates[0].name}（初筛第一）` }]
  for (let s = 0; s < seedsToOptimize.length; s++) {
    const cand = seedsToOptimize[s]
    const result = localSearch(cand.grid, r, c, recipe, hashSeed(baseSeed, 'local', s), iterations, localTrials)
    totalImprovements += result.improvements
    finalists.push({
      ...cand,
      grid: result.grid,
      improvements: result.improvements,
      name: `${cand.name}${result.improvements > 0 ? ` → 局部搜索 +${result.improvements}` : ''}`,
    })
  }

  const seenFinal = new Set()
  let best = null
  let finalEvaluated = 0
  for (let i = 0; i < finalists.length; i++) {
    const item = finalists[i]
    const key = Array.from(item.grid).join('')
    if (seenFinal.has(key)) continue
    seenFinal.add(key)
    finalEvaluated++
    const metrics = evaluateMonteCarlo(r, c, item.grid, recipe, finalTrials, hashSeed(baseSeed, 'final-eval', i, key.length))
    if (!best || compareEval(metrics, best.metrics) > 0) best = { ...item, metrics }
  }
  if (!best) throw new Error('未能构造出可行的亲本排阵，请检查库存与地块尺寸')

  const cells = Array.from(best.grid)
  const used = countTokens(best.grid)
  return {
    version: 2,
    recipeId: recipe.id,
    rows: r,
    cols: c,
    stockA: sA,
    stockB: sB,
    availablePairs: avail,
    pairCount: selfing ? Math.floor(used.a / 2) : Math.min(used.a, used.b),
    usedA: used.a,
    usedB: used.b,
    cells,
    metrics: best.metrics,
    diagnostics: diagnoseLayout(r, c, cells, recipe, best.metrics),
    search: {
      seed: baseSeed,
      algorithm: '库存分配 + 围种构造 + 局部搜索 + 蒙特卡洛评估',
      screeningTrials,
      localTrials,
      iterations,
      seedsOptimized: seedsToOptimize.length,
      candidatesScreened: candidates.length,
      finalistsEvaluated: finalEvaluated,
      improvements: totalImprovements,
      finalTrials,
      heuristic: true,
      source: best.name,
      countPairsScreened: countPairs.length,
      note: '启发式搜索只评估有限库存分配、候选排法与模拟天数，不保证全局最优；多出的同色亲本可与同一株异色亲本共享邻接，真正出苗才锁定双方。概率与产量是社区经验模型下的估计，不是官方保底。',
    },
  }
}
