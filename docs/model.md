# 模型、搜索与统计口径（v2）

本文对应插件内 `src/engine.js` 与 `src/optimizer.js` 的当前实现（`plan.version === 2`），便于核对结果。所有概率与规则均为**社区经验模型与启发式规划**，不代表官方数据、官方保底或全局最优证明。

## 1. 符号、常量与兼容字段

| 常量 | 值 | 含义 |
| --- | --- | --- |
| `g` | 0.0741 | 每次对合格邻花的试配出苗概率 |
| `q` | 0.2879 | 出苗后命中目标新色的条件概率 |
| `1 − q` | 0.7121 | 出苗后复制双亲之一的条件概率 |
| `g·q` | 0.02133339 | 每次试配直接命中目标新色的概率（约 2.1333%） |
| `g(1−q)` | 0.05276661 | 每次试配得到复制苗的概率 |
| 蓝 / 紫 / 金上限 | 10 / 8 / 6 | 每日每账号同品质目标新色合计上限（工作模型） |

- 田块 `rows × cols`，行列均 2–12；`cells[r*cols+c]` 为 `0` 空、`1` 亲本甲、`2` 亲本乙；自交只使用一种标记。
- 扩展网格四周各加一圈外围格，可和田内空位一样接落苗。
- **库存是各色株数，不是对数**。普通杂交只要有 `stockA ≥ 1` 且 `stockB ≥ 1`，就可以分别使用 `0…stockA`、`0…stockB` 株，两色数量不必相等；自交有 `stockA ≥ 2` 即可，几何上用同色棋盘或聚生团。
- **不限库存是自动页的求解输入**。`inputs.unlimitedA` / `inputs.unlimitedB` 可分别或同时开启（自交只有甲）；开启的一侧不设库存上限，计算时把该侧的有效容量取为田块面积 `area = rows × cols` 再交给原有搜索，因为任何排阵都不可能使用超过面积数量的亲本，这已覆盖全部可能株数。它**不强制种满**：另一侧仍严格受输入株数约束，搜索仍以 `meanNew` 最大为主目标，可自行少用不限的一色并留下空位。切换不限保留输入数字但不自动重算；旧存档缺省为 `false`。
- `availablePairs(recipe, stockA, stockB)` 仍保留旧语义：普通为 `min(stockA, stockB)`，自交为 `floor(stockA/2)`，只用于兼容判断、空方案和展示参考，**不再作为上田上限**。
- 返回对象的 `pairCount` 仅旧版兼容统计：普通为 `min(usedA, usedB)`，自交为 `floor(usedA/2)`；真正上田株数是 `usedA + usedB`，其上限是库存和田块面积，不是 `2 × pairCount`。
- `capacityPairs` 也仅为旧导出兼容，优化器不调用它。

## 2. 排阵编译与单日模拟

`compileLayout` 按行优先给亲本编号，预先计算每株的：`adj`（田内八邻域亲本编号）、`orth`（扩展网格四个正交邻格，含外围）、`diag`（扩展网格四个斜角邻格，含外围）、`baseOcc`（亲本初始占位）、`baseOrder`。

`simulateCompiled` 的每天流程：

1. 复制初始占用 `baseOcc`；全部亲本 `active = 1`（未锁定）；`occ` 不包含田内空位与外圈。
2. 对 `baseOrder` 做 Fisher–Yates 随机打乱。
3. 依次取发起株 `me`；若已锁定则跳过。每个未锁定亲本一天只发起一次。从 `adj[me]` 收集仍活跃且配方合格的邻花：普通杂交要求 `tokens[nb] === 3 − tokens[me]`（异色），自交配方面对任何其他活跃亲本。若无候选直接跳过，不计 `noRoom`。
4. 若存在候选，再查 `orth[me]` 与 `diag[me]`（含外围）是否至少一个 `occ === 0`；完全无空地则该株当天不能起手，`noRoom += 1` 后跳过，不锁定也不试配任何邻花。已在别处落下的子代占用格子，会让后续发起株起手失败。
5. 有起手空间时，把候选填入临时 `candidates`；`remaining = count`，循环每次随机 `pick ∈ [0, remaining)`，取出后用末尾项填洞并 `remaining--`，此即**无放回随机顺序**。
6. 对抽到的 `mate`：若已被前面某次成功锁定则跳过，不计判定；否则 `checks += 1`，并抽一次 `rng() < g`。
   - 不出苗：继续下一个候选。发起株与 `mate` 都保持未锁定；之后对方（或其他株）仍可发起并把它当邻花尝试。若某个后来的发起者锁定该 `mate`，后续尝试会按第 6 步跳过。
   - 出苗：立即锁定 `active[me] = 0`、`active[mate] = 0`，不再试其他候选。随后抽 `rng() < q` 决定目标新色或复制。
   - 目标新色且 `newCount ≥ cap`：`capBlocked += 1`，不占格，结束该发起者。
   - 否则先 `pickLanding(orth[me], occ, rng)`；若没有正交空位才 `pickLanding(diag[me], occ, rng)`。同组空格均匀随机。若都没有：`spaceBlocked += 1` 并结束；正常流程在起手时已确认八邻域有空格，且落子只会减少空位，不会凭空腾格，因此 `spaceBlocked` 恒为 0。
   - 找到落点：`occ[spot] = 1`，`germinations += 1`；目标新色则 `newCount += 1`，复制则 `clones += 1`；结束该发起者。
7. 当天结束。子代只计数与占格，不参加当天配对，也不带到次日；次日重新复制原始 `baseOcc`。

关键点：一次判定只是“对一株仍可用合格邻花的一次试配”，不是绑定一对亲本的一次机会。中心一株可被周围多株异色邻花分别尝试，也可在别人发起时多次当配偶；只有真正出苗那次才锁定双方。最优布局因此会像“多白围少量奶黄”的共享邻接，而不是整齐的 AB 二格一组。

### 不变量与指标解释

- 每次判定出苗事件按结果分为：目标新色落格、复制落格、出苗但无落点、命中新色但触顶。期望满足
  ```
  E[newCount] + E[clones] + E[spaceBlocked] + E[capBlocked] = E[checks] · g
  ```
  若将随机判定次数视为停止时间，由 Wald 等式得到该期望关系；模拟中以样本均值核对。
- `meanChecks`：日均试配判定数；`checksCi95` 为正态近似区间。
- `meanNew`：日均目标新色株数；主目标。`meanClones`：复制苗均值。`meanCapBlocked`：命中新色但触顶的次数均值。`meanSpaceBlocked` 正常为 0，仅作模型完整性检查。
- `meanNoRoom`：日均因候选存在但八邻域无空地而未能起手的**株次**；它不占 `checks`，也不被算作失败判定。它反映亲本太密、没有留起手空间。
- `probAtLeastOne` / `probAtLeastOneCi95`：当天**至少出一株目标新色**的样本比例与正态近似区间，不是“至少出一株任何子代/复制苗”。`capHitRate`：`newCount ≥ cap` 的天数比例。`zeroRate`：没有目标新色的天数比例。
- `parentCount`：初始排阵中田内实际摆下的亲本总株数（甲、乙合计，空格不计，自交每格 1 株）；它描述投入成本，不随当天出苗或复制而改变，也不是日均子代产量 `meanFlowers`。
- 手动方案页签另展示 `probAnyFlower`（当天至少落地 1 株任意子代，目标新色或复制苗，`anyFlower / trials`；不要与 `zeroRate` 混淆，后者只表示没有出目标新色），并用它计算派生利用率 `probAnyFlower × 100 / parentCount`（显示为 `%/株`，保留两位小数）；`parentCount = 0` 时显示 `—`。该利用率是便于在相近出花率之间比较省花程度的界面派生比值，不是额外模拟结果或游戏机制参数。
- 页面「起手空间偏紧」等诊断直接读取这些模拟结果，不假设游戏的隐藏遍历顺序。

## 3. 目标函数、库存分配与布局搜索

### 目标与比较

候选先由 `compareEval(a,b,tolerance=0)` 比较，正式复评默认容差 0：`meanNew` 高者优先；差不超过 1e-4 时比较 `atLeastOne`；再不超过 1e-4 时比较 `meanChecks`。因此判定数仅末级平手，不是搜主目标；判定更多可能更早锁定亲本或抢洞。

### 库存容量枚举 `buildCountPairs`

- 自交：可取上田数 `maxN = min(stockA, area)`；在 `[maxN, maxN−1, maxN−2, maxN−3, 0.85,0.7,0.55,0.4,0.25,0.15 × maxN, 2]` 取整去重，要求 `≥ 2`，每项表示同色株数。
- 普通杂交：`availA = min(stockA, area)`、`availB = min(stockB, area)`；取数量较少（相等时取甲）的一色为几何“围心”`hubToken`，另一色为 `mateToken`。`maxH = min(hubStock, area−1)`，在 `[maxH, maxH−1, maxH−2, 0.85,0.65,0.45,0.25 × maxH, 1]` 取整去重得围心数。对每个围心数，`maxM = min(mateStock, area−hubs)`，在 `[maxM, maxM−1, maxM−2, floor(0.85,0.65,0.45,0.25 × maxM), 1]` 去重得邻花数，保留 `1 ≤ mates ≤ maxM`。返回 `{hubToken, hubs, mates, requestedMates}`。
- 这允许某种颜色大量上田而另一色只上少量作围心；上田总数不超过田块面积，实际还受填种时“给每株围心留至少一格空地”等规则限制。

### 围心位置 `pickHubCandidates(rows, cols, count, seed)`

用确定性种子生成去重候选，返回 `{name, hubs}`：

- **隔格点阵**：对奇偶起点 `(pr,pc) ∈ {0,1}²`，取行列同为该奇偶的点（间距 2）。池够大时按格点八邻域度数（内部优先）加 `(rng()−rng())×1.1` 噪声排序取前 `count` 个。
- **交错邻位**：`(r+c) % 2 === parity` 的棋盘同色位；噪声 1.3，按度数优先取前 `count`。
- **最远散布 1/2**：两种扰动种子；首点优先内部格或度数高格，之后逐点选“到已选围心最小平方距离 × 10 + 自身度数 + 随机扰动（8 或 24）”最大的格，共取 `count` 个。用于另一色库存多、围心少的场景，让邻花尽量不重叠。

### 填邻花 `fillAroundHubs(rows, cols, hubs, hubToken, mateToken, wantMates, noise, seed)`

先把 hubs 预定为围心。对每个围心记录当前田内空邻格数。每步在空格中寻找同时满足：至少挨着一株围心；且不会让任何相邻围心失掉最后一格空邻位（`emptyNbr[hub] > 1`）。评分 `adjHubs×1000 + adjMates×0.35 + rng()×noise`，选最高分填 `mateToken`，更新相邻围心空邻数，直到填满 `wantMates` 或无合法格。完全不挨围心的同色格不会被硬塞，因为它不增加配方邻边却会占落点。两个噪声档 `0.3` 与 `2.4` 生成不同密度候选。

### 自交位置 `pickSelfingPositions`

返回单色格布局：棋盘同色格取度数高的前 `count` 个（两种奇偶）；以及两档（noise `0.2`、`2.2`）从中心或近角种子生长的“聚生团”，优先填已有亲本旁且自身有空邻格的格，并永不使已有亲本失掉最后一格空邻位；若无法放满该数量则丢弃该候选。保留棋盘邻位与聚生两类，防止把自交也误当二格一组。

### 初筛、局部搜索与复评

1. 对每个库存分配生成至多 2×4+2 个（不同 hub 变体×噪声）自交/普通模板；用 `Array.from(grid).join('')` 去重，每个布局只评估一次。
2. 初筛 `screeningTrials = area > 80 ? 50 : area > 40 ? 70 : 90` 天，独立派生种子 `hashSeed(baseSeed, 'screen', index)`；记录 `quickEvaluate` 的 `meanNew/meanChecks/meanClones/meanSpace/meanCap/meanNoRoom/atLeastOne/capHitRate`。
3. 候选按 `compareEval` 降序。依次取“上田甲乙实际株数 `a:b` 不同”的前至多 4 个起点；不受“几个对数”限制。
4. 每个起点 `localSearch`：迭代步数 `area > 80 ? 64 : 78`，局部评估天数 `area > 80 ? 70 : 100`，使用同一起点的固定 `evalSeed` 比较减少噪声。`mutateGrid` 随机选两个取值不同格交换，72% 偏向选八邻域相邻格；可交换甲乙标记改变上田结构，也可把亲本移到空格，交换后总株数与各色库存不变。
5. 接受：`candidate >= current`（按主目标及平手）直接接受；否则以 `exp(-(current.meanNew − candidate.meanNew)/temperature) × 0.35` 概率接受退步。`temperature = 0.045 × (1 − step/iterations) + 0.004`。只有严格优于历史最优才记 `improvements`；连续 `stale > 28` 步从历史最优重启。始终返回历史最优。
6. 入围：初筛第一名（保留原布局）+ 至多 4 个局部搜索历史最优，按布局字符串去重后各用 `finalTrials`（界面 3000）天独立种子正式评估；选 `compareEval` 最高者为最终方案。返回 `finalistsEvaluated`、`improvements`（各起点之和）等。
7. `baseSeed = hashSeed(recipe.id, rows, cols, stockA, stockB, 'layout-v2')`（若显式传 `seed` 则用之）。相同输入、相同代码返回相同 `cells`、指标与搜索摘要；不是安全随机。

返回字段：`version: 2, recipeId, rows, cols, stockA, stockB, availablePairs, pairCount（兼容）, usedA, usedB, cells, metrics, diagnostics, search`。自动页计算后在保存的方案上另附 `unlimitedA, unlimitedB` 两个布尔旗标（旧方案缺省按 `false`）；其中 `stockA` / `stockB` 是**本次求解实际使用的库存上限**，不限的一侧已替换为田块面积，所以不能把不限方案的 `plan.stockB === 36` 理解成库存真有 36 株。`search` 含 `seed, algorithm='库存分配 + 围种构造 + 局部搜索 + 蒙特卡洛评估', screeningTrials, localTrials, iterations, seedsOptimized, candidatesScreened, finalistsEvaluated, improvements, finalTrials, heuristic, source, countPairsScreened, note`。

## 4. 统计量

对 `N = finalTrials`（默认 3000）个独立单日样本：

- 均值与区间：`meanAndCi(sum, sumSq, n)` 用无偏样本方差 `(Σx² − (Σx)²/n)/(n−1)`，`SE = s/√n`，95% 区间 `x̄ ± 1.96 SE`。用于 `meanChecks`、`meanNew`、`meanClones`。只反映有限模拟抽样误差；偏态分布下正态近似可能欠准。
- 比例与区间：`proportionAndCi(count,n)` 用 `p̂ ± 1.96√(p̂(1−p̂)/n)` 并截断到 `[0,1]`。用于 `probAtLeastOne`、`capHitRate`；接近 0/1 时近似偏窄，仅供参照。
- 均值指标 `meanSpaceBlocked = sumSpace/n`、`meanCapBlocked = sumCap/n`、`meanNoRoom = sumNoRoom/n`；`zeroRate` 为目标新色为 0 的天数比例；`spaceLossPerCheck = sumSpace/max(1,sumChecks)`（正常 0）。
- 工具只输出统计估计，不保证任何单日结果，也不覆盖社区模型误差。

## 5. 已知边界与复现

- 普通配方任一色为 0，或自交库存 `< 2`，或归一化后没有可用分配，返回空田、明确提示与零产量指标，不伪造方案。
- 2×2 等极小地块可能只能放很少亲本；是否留空、放多少株由初筛与局部搜索决定。大田块更容易因填充或局部交换后出现 `meanNoRoom > 0`，诊断会明确警告。
- 搜索只在有限库存档位、有限点阵/散布模板与有限交换步数内优化，可能错过更优排布；页面、`search.note` 都标明启发式。不限库存只是把一侧库存上界提高到田块容量，并不扩大候选模板或交换步数，也不会把启发式结果变成全局最优证明。页面示例中白花不限、浅蓝限 5 株（6×6）取 18 白 + 5 浅蓝，是当前版本搜索与模拟的启发式结果，会随算法版本或模型参数变化。
- 构建与测试：`npm test` 先 `npm run build` 生成 `client.js`，再用 Node 内置测试运行器执行 `tests/*.test.mjs`；当前 38 项全部通过。实际 DSH 页面需重新加载 bundle 才会显示修正版。
- 若未来修改 `MODEL` 参数、搜索预算、模板或源码，旧结果与已保存方案可能变化：`plan.version` 变化会让旧缓存重算；本次从 v1→v2 正是利用这一点淘汰旧配对方案。
