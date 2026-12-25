/* 星布谷地鲜花杂交排阵计算器 · 客户端 bundle（由 scripts/build.mjs 从 src/client.jsx 生成） */
(() => {
  // src/recipes.js
  var COMMUNITY_SOURCE = {
    name: "kazari-qwp/petit-planet-flower-breeding",
    url: "https://github.com/kazari-qwp/petit-planet-flower-breeding",
    file: "references/rules.md",
    note: "\u793E\u533A\u5B9E\u6D4B\u4E0E\u8BA8\u8BBA\u6574\u7406 \xB7 \u975E\u5B98\u65B9"
  };
  var QUALITY_CAPS = Object.freeze({ \u84DD: 10, \u7D2B: 8, \u91D1: 6 });
  var FLOWER_NAMES = Object.freeze({
    ice: "\u51B0\u51CC\u82B1",
    ma: "\u5927\u82B1\u9A6C\u9F7F\u82CB",
    bell: "\u98CE\u94C3\u8349",
    rose: "\u6708\u5B63",
    daisy: "\u96CF\u83CA",
    lily: "\u767E\u5408",
    protea: "\u5E1D\u738B\u82B1",
    amaryllis: "\u6731\u9876\u7EA2",
    sunflower: "\u5411\u65E5\u8475",
    agapanthus: "\u767E\u5B50\u83B2",
    dahlia: "\u5C0F\u4E3D\u82B1",
    canna: "\u7F8E\u4EBA\u8549",
    violet: "\u7D2B\u7F57\u5170"
  });
  function recipe(flowerId, aCode, aColor, bCode, bColor, tCode, tColor, quality) {
    return {
      id: `${flowerId}-${aCode}-${bCode}-${tCode}`,
      flowerId,
      flowerName: FLOWER_NAMES[flowerId],
      parentA: { code: aCode, color: aColor },
      parentB: { code: bCode, color: bColor },
      target: { code: tCode, color: tColor },
      selfing: aCode === bCode && aColor === bColor,
      quality,
      cap: QUALITY_CAPS[quality]
    };
  }
  var RECIPES = Object.freeze([
    recipe("ice", "W", "\u767D", "O", "\u6A59", "H", "\u5976\u9EC4", "\u84DD"),
    recipe("ice", "W", "\u767D", "R", "\u7EA2", "T", "\u5976\u6843", "\u84DD"),
    recipe("ice", "W", "\u767D", "H", "\u5976\u9EC4", "B", "\u6D45\u84DD", "\u7D2B"),
    recipe("ice", "W", "\u767D", "B", "\u6D45\u84DD", "G", "\u5BD2\u971C", "\u91D1"),
    recipe("ma", "W", "\u767D", "P", "\u7D2B", "E", "\u5AE3\u7EA2", "\u84DD"),
    recipe("ma", "Y", "\u9EC4", "P", "\u7D2B", "A", "\u70BD\u6A59", "\u84DD"),
    recipe("ma", "W", "\u767D", "E", "\u5AE3\u7EA2", "T", "\u5976\u6843", "\u7D2B"),
    recipe("ma", "Y", "\u9EC4", "T", "\u5976\u6843", "G", "\u7EEE\u971E", "\u91D1"),
    recipe("ma", "T", "\u5976\u6843", "T", "\u5976\u6843", "F", "\u971E\u7C89", "\u91D1"),
    recipe("bell", "W", "\u767D", "W", "\u767D", "P", "\u6D45\u7C89", "\u84DD"),
    recipe("bell", "C", "\u9752", "Y", "\u9EC4", "B", "\u6D45\u84DD", "\u84DD"),
    recipe("bell", "Y", "\u9EC4", "P", "\u6D45\u7C89", "F", "\u7EEF\u7C89", "\u7D2B"),
    recipe("bell", "B", "\u6D45\u84DD", "F", "\u7EEF\u7C89", "G", "\u661F\u6F2B", "\u91D1"),
    recipe("rose", "P", "\u7C89", "B", "\u84DD", "C", "\u7D2B\u971E", "\u84DD"),
    recipe("rose", "T", "\u9752", "T", "\u9752", "H", "\u5976\u9EC4", "\u84DD"),
    recipe("rose", "C", "\u7D2B\u971E", "C", "\u7D2B\u971E", "K", "\u9ED1\u7ED2", "\u7D2B"),
    recipe("daisy", "Y", "\u9EC4", "W", "\u767D", "P", "\u6DE1\u7C89", "\u84DD"),
    recipe("daisy", "C", "\u9752", "C", "\u9752", "S", "\u9752\u590F", "\u84DD"),
    recipe("daisy", "S", "\u9752\u590F", "P", "\u6DE1\u7C89", "V", "\u5807\u7D2B", "\u7D2B"),
    recipe("lily", "W", "\u767D", "Y", "\u9EC4", "H", "\u707F\u9EC4", "\u84DD"),
    recipe("lily", "C", "\u9752", "C", "\u9752", "V", "\u7D2B\u971E", "\u84DD"),
    recipe("lily", "V", "\u7D2B\u971E", "V", "\u7D2B\u971E", "K", "\u9ED1\u7ED2", "\u7D2B"),
    recipe("protea", "P", "\u7D2B", "W", "\u767D", "T", "\u5976\u6843", "\u84DD"),
    recipe("protea", "R", "\u7EA2", "R", "\u7EA2", "M", "\u7470\u8336", "\u84DD"),
    recipe("protea", "M", "\u7470\u8336", "M", "\u7470\u8336", "S", "\u70BD\u590F", "\u7D2B"),
    recipe("amaryllis", "R", "\u7EA2", "W", "\u767D", "T", "\u5976\u6843", "\u84DD"),
    recipe("amaryllis", "O", "\u6A58", "O", "\u6A58", "Y", "\u96C0\u9EC4", "\u84DD"),
    recipe("amaryllis", "Y", "\u96C0\u9EC4", "Y", "\u96C0\u9EC4", "S", "\u9752\u590F", "\u7D2B"),
    recipe("sunflower", "R", "\u7EA2", "Y", "\u9EC4", "O", "\u70BD\u6A59", "\u84DD"),
    recipe("sunflower", "G", "\u7EFF", "G", "\u7EFF", "H", "\u5976\u9EC4", "\u84DD"),
    recipe("sunflower", "H", "\u5976\u9EC4", "O", "\u70BD\u6A59", "P", "\u6DE1\u7C89", "\u7D2B"),
    recipe("agapanthus", "W", "\u767D", "B", "\u84DD", "L", "\u84DD\u767D", "\u84DD"),
    recipe("agapanthus", "W", "\u767D", "P", "\u7D2B", "T", "\u5976\u6843", "\u84DD"),
    recipe("agapanthus", "T", "\u5976\u6843", "P", "\u7D2B", "K", "\u9ED1\u7ED2", "\u7D2B"),
    recipe("agapanthus", "W", "\u767D", "L", "\u84DD\u767D", "S", "\u6447\u7BEE", "\u7D2B"),
    recipe("dahlia", "O", "\u6A59", "Y", "\u9EC4", "P", "\u6DE1\u7C89", "\u84DD"),
    recipe("dahlia", "C", "\u9752", "Y", "\u9EC4", "H", "\u5976\u9EC4", "\u84DD"),
    recipe("dahlia", "P", "\u6DE1\u7C89", "P", "\u6DE1\u7C89", "V", "\u5AE3\u7D2B", "\u7D2B"),
    recipe("dahlia", "P", "\u6DE1\u7C89", "H", "\u5976\u9EC4", "T", "\u5976\u6843", "\u7D2B"),
    recipe("canna", "O", "\u6A59", "R", "\u7EA2", "T", "\u5976\u6843", "\u84DD"),
    recipe("canna", "Y", "\u9EC4", "Y", "\u9EC4", "F", "\u70BD\u91D1", "\u84DD"),
    recipe("canna", "F", "\u70BD\u91D1", "F", "\u70BD\u91D1", "J", "\u7389\u91D1", "\u7D2B"),
    recipe("canna", "T", "\u5976\u6843", "J", "\u7389\u91D1", "G", "\u9999\u69DF", "\u91D1"),
    recipe("violet", "P", "\u7C89", "V", "\u7D2B", "R", "\u5AE3\u7EA2", "\u84DD"),
    recipe("violet", "P", "\u7C89", "C", "\u9752", "Y", "\u9E45\u9EC4", "\u84DD"),
    recipe("violet", "R", "\u5AE3\u7EA2", "V", "\u7D2B", "N", "\u5AE3\u591C", "\u7D2B"),
    recipe("violet", "Y", "\u9E45\u9EC4", "N", "\u5AE3\u591C", "S", "\u661F\u4EC0", "\u91D1"),
    recipe("violet", "N", "\u5AE3\u591C", "N", "\u5AE3\u591C", "K", "\u96FE\u7ED2", "\u91D1")
  ]);
  var DEFAULT_RECIPE_ID = "ice-W-B-G";
  function getRecipe(id) {
    return RECIPES.find((item) => item.id === id) || RECIPES.find((item) => item.id === DEFAULT_RECIPE_ID);
  }
  function flowerLabel(part) {
    return `${part.color}${part.code}`;
  }

  // src/engine.js
  var MODEL = Object.freeze({
    germination: 0.0741,
    newGivenGermination: 0.2879,
    cloneGivenGermination: 1 - 0.2879,
    newPerCheck: 0.0741 * 0.2879,
    clonesPerCheck: 0.0741 * (1 - 0.2879),
    failurePerCheck: 1 - 0.0741,
    neighborLabel: "\u516B\u90BB\u57DF\uFF08\u6B63\u4EA4 + \u659C\u89D2\uFF09",
    landingLabel: "\u53D1\u8D77\u682A\u6B63\u4EA4\u4F18\u5148 \u2192 \u56DB\u89D2 \u2192 \u5916\u56F4\u4E00\u5708\u53EF\u843D\u82D7"
  });
  var MAX_DIMENSION = 12;
  var MIN_DIMENSION = 2;
  function createRng(seed = 1) {
    let state = Number(seed) >>> 0 || 2654435769;
    return function next() {
      state = state + 1831565813 >>> 0;
      let t = Math.imul(state ^ state >>> 15, 1 | state);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hashSeed(...parts) {
    const text = parts.map(String).join("|");
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function shuffleInPlace(items, rng) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = items[i];
      items[i] = items[j];
      items[j] = tmp;
    }
    return items;
  }
  function getDailyCap(recipe2) {
    return recipe2?.cap ?? QUALITY_CAPS[recipe2?.quality] ?? 10;
  }
  function availablePairs(recipe2, stockA, stockB) {
    const a = Math.max(0, Math.floor(Number(stockA) || 0));
    const b = Math.max(0, Math.floor(Number(stockB) || 0));
    return recipe2.selfing ? Math.floor(a / 2) : Math.min(a, b);
  }
  function compileLayout(rows, cols, cells, recipe2) {
    const W = cols + 2;
    const H = rows + 2;
    const parentAt = new Int16Array(W * H);
    parentAt.fill(-1);
    const parentR = [];
    const parentC = [];
    const parentTokens = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const token = cells[r * cols + c] | 0;
        if (token === 0) continue;
        const id = parentTokens.length;
        parentAt[(r + 1) * W + (c + 1)] = id;
        parentR.push(r);
        parentC.push(c);
        parentTokens.push(token);
      }
    }
    const n = parentTokens.length;
    const adj = new Array(n);
    const orth = new Array(n);
    const diag = new Array(n);
    const baseOcc = new Uint8Array(W * H);
    for (let i = 0; i < n; i++) {
      const r = parentR[i];
      const c = parentC[i];
      const er = r + 1;
      const ec = c + 1;
      baseOcc[er * W + ec] = 1;
      orth[i] = [
        (er - 1) * W + ec,
        (er + 1) * W + ec,
        er * W + (ec - 1),
        er * W + (ec + 1)
      ];
      diag[i] = [
        (er - 1) * W + (ec - 1),
        (er - 1) * W + (ec + 1),
        (er + 1) * W + (ec - 1),
        (er + 1) * W + (ec + 1)
      ];
      const neighbors = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const rr = r + dr;
          const cc = c + dc;
          if (rr < 0 || rr >= rows || cc < 0 || cc >= cols) continue;
          const id = parentAt[(rr + 1) * W + (cc + 1)];
          if (id >= 0) neighbors.push(id);
        }
      }
      adj[i] = Int16Array.from(neighbors);
    }
    const baseOrder = Array.from({ length: n }, (_, i) => i);
    return {
      rows,
      cols,
      W,
      H,
      n,
      selfing: Boolean(recipe2.selfing),
      cap: getDailyCap(recipe2),
      parentTokens: Uint8Array.from(parentTokens),
      adj,
      orth,
      diag,
      baseOcc,
      baseOrder
    };
  }
  function pickLanding(positions, occ, rng) {
    let count = 0;
    for (let i = 0; i < positions.length; i++) {
      if (occ[positions[i]] === 0) count++;
    }
    if (count === 0) return -1;
    let pick = Math.floor(rng() * count);
    for (let i = 0; i < positions.length; i++) {
      const pos = positions[i];
      if (occ[pos] !== 0) continue;
      if (pick === 0) return pos;
      pick--;
    }
    return -1;
  }
  function simulateCompiled(compiled, rng) {
    const n = compiled.n;
    const occ = compiled.baseOcc.slice();
    const active = new Uint8Array(n);
    active.fill(1);
    const order = compiled.baseOrder.slice();
    shuffleInPlace(order, rng);
    const tokens = compiled.parentTokens;
    const adj = compiled.adj;
    const orth = compiled.orth;
    const diag = compiled.diag;
    const selfing = compiled.selfing;
    const cap = compiled.cap;
    const candidates = new Int16Array(8);
    let checks = 0;
    let newCount = 0;
    let clones = 0;
    let spaceBlocked = 0;
    let capBlocked = 0;
    let germinations = 0;
    let noRoom = 0;
    for (let oi = 0; oi < n; oi++) {
      const me = order[oi];
      if (active[me] === 0) continue;
      const myToken = tokens[me];
      const otherToken = 3 - myToken;
      let count = 0;
      const around = adj[me];
      for (let j = 0; j < around.length; j++) {
        const nb = around[j];
        if (active[nb] === 0) continue;
        if (selfing) {
          if (nb === me) continue;
        } else if (tokens[nb] !== otherToken) continue;
        candidates[count++] = nb;
      }
      if (count === 0) continue;
      let hasRoom = false;
      for (let k = 0; k < orth[me].length; k++) {
        if (occ[orth[me][k]] === 0) {
          hasRoom = true;
          break;
        }
      }
      if (!hasRoom) {
        for (let k = 0; k < diag[me].length; k++) {
          if (occ[diag[me][k]] === 0) {
            hasRoom = true;
            break;
          }
        }
      }
      if (!hasRoom) {
        noRoom++;
        continue;
      }
      let remaining = count;
      while (remaining > 0) {
        const pick = Math.floor(rng() * remaining);
        const mate = candidates[pick];
        candidates[pick] = candidates[remaining - 1];
        remaining--;
        if (active[mate] === 0) continue;
        checks++;
        if (rng() >= MODEL.germination) continue;
        active[me] = 0;
        active[mate] = 0;
        const isNewColor = rng() < MODEL.newGivenGermination;
        if (isNewColor && newCount >= cap) {
          capBlocked++;
          break;
        }
        let spot = pickLanding(orth[me], occ, rng);
        if (spot < 0) spot = pickLanding(diag[me], occ, rng);
        if (spot < 0) {
          spaceBlocked++;
          break;
        }
        germinations++;
        occ[spot] = 1;
        if (isNewColor) newCount++;
        else clones++;
        break;
      }
    }
    return { checks, newCount, clones, germinations, spaceBlocked, capBlocked, noRoom };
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
      empty: 0
    };
  }
  function addTrial(acc, day) {
    acc.trials++;
    acc.sumChecks += day.checks;
    acc.sumChecksSq += day.checks * day.checks;
    acc.sumNew += day.newCount;
    acc.sumNewSq += day.newCount * day.newCount;
    acc.sumClones += day.clones;
    acc.sumClonesSq += day.clones * day.clones;
    acc.sumSpace += day.spaceBlocked;
    acc.sumCap += day.capBlocked;
    acc.sumNoRoom += day.noRoom;
    if (day.newCount > 0) acc.atLeastOne++;
    if (day.newCount + day.clones > 0) acc.anyFlower++;
    if (day.newCount >= acc.cap) acc.capHit++;
    if (day.newCount === 0) acc.empty++;
  }
  function quickEvaluate(compiled, trials, seed) {
    const rng = createRng(seed);
    const acc = emptyAccumulator();
    acc.cap = compiled.cap;
    for (let t = 0; t < trials; t++) addTrial(acc, simulateCompiled(compiled, rng));
    const n = acc.trials;
    return {
      trials: n,
      meanNew: acc.sumNew / n,
      meanChecks: acc.sumChecks / n,
      meanClones: acc.sumClones / n,
      meanSpace: acc.sumSpace / n,
      meanCap: acc.sumCap / n,
      meanNoRoom: acc.sumNoRoom / n,
      atLeastOne: acc.atLeastOne / n,
      capHitRate: acc.capHit / n
    };
  }
  function meanAndCi(sum, sumSq, n) {
    const mean = sum / n;
    const variance = n > 1 ? Math.max(0, (sumSq - sum * sum / n) / (n - 1)) : 0;
    const se = Math.sqrt(variance / Math.max(1, n));
    return { mean, sd: Math.sqrt(variance), se, low: mean - 1.96 * se, high: mean + 1.96 * se };
  }
  function proportionAndCi(count, n) {
    const p = count / n;
    const se = Math.sqrt(p * (1 - p) / Math.max(1, n));
    return { p, low: Math.max(0, p - 1.96 * se), high: Math.min(1, p + 1.96 * se) };
  }
  function evaluateMonteCarlo(rows, cols, cells, recipe2, trials = 3e3, seed = 20261225) {
    const compiled = compileLayout(rows, cols, cells, recipe2);
    const rng = createRng(seed);
    const acc = emptyAccumulator();
    acc.cap = compiled.cap;
    for (let t = 0; t < trials; t++) addTrial(acc, simulateCompiled(compiled, rng));
    const n = acc.trials;
    const checks = meanAndCi(acc.sumChecks, acc.sumChecksSq, n);
    const newColor = meanAndCi(acc.sumNew, acc.sumNewSq, n);
    const clones = meanAndCi(acc.sumClones, acc.sumClonesSq, n);
    const atLeastOne = proportionAndCi(acc.atLeastOne, n);
    const anyFlower = proportionAndCi(acc.anyFlower, n);
    const capHit = proportionAndCi(acc.capHit, n);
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
      spaceLossPerCheck: acc.sumSpace / Math.max(1, acc.sumChecks)
    };
  }
  function diagnoseLayout(rows, cols, cells, recipe2, metrics) {
    const compiled = compileLayout(rows, cols, cells, recipe2);
    const n = compiled.n;
    let pairedNeighbors = 0;
    let likelyPairParents = 0;
    for (let i = 0; i < n; i++) {
      const t = compiled.parentTokens[i];
      let has = false;
      for (const j of compiled.adj[i]) {
        if (compiled.selfing || compiled.parentTokens[j] === 3 - t) {
          pairedNeighbors++;
          has = true;
        }
      }
      if (has) likelyPairParents++;
    }
    const emptyInside = rows * cols - n;
    const outerRing = 2 * rows + 2 * cols + 4;
    const boundaryEmpty = outerRing;
    const totalPotentialLanding = emptyInside + boundaryEmpty;
    const hints = [];
    if (n === 0) {
      hints.push({ kind: "warn", text: "\u7530\u5730\u91CC\u8FD8\u6CA1\u6709\u53EF\u914D\u5BF9\u7684\u4EB2\u672C\u3002\u81EA\u52A8\u6A21\u5F0F\u8BF7\u68C0\u67E5\u5E93\u5B58\u5E76\u70B9\u51FB\u201C\u8BA1\u7B97\u9AD8\u671F\u671B\u65B9\u6848\u201D\uFF1B\u624B\u52A8\u6A21\u5F0F\u8BF7\u5148\u5728\u7530\u5185\u6446\u653E\u914D\u65B9\u9700\u8981\u7684\u4EB2\u672C\u3002" });
    } else if (pairedNeighbors === 0) {
      hints.push({
        kind: "warn",
        text: compiled.selfing ? "\u5F53\u524D\u7530\u91CC\u8FD8\u6CA1\u6709\u4E24\u682A\u516B\u90BB\u57DF\u76F8\u90BB\u7684\u540C\u8272\u4EB2\u672C\uFF1B\u81EA\u4EA4\u914D\u65B9\u81F3\u5C11\u9700\u8981\u4E24\u682A\u76F8\u90BB\u7684\u540C\u8272\u82B1\u624D\u80FD\u8BD5\u914D\u3002" : "\u5F53\u524D\u7530\u91CC\u8FD8\u6CA1\u6709\u516B\u90BB\u57DF\u76F8\u90BB\u7684\u5408\u683C\u5F02\u8272\u4EB2\u672C\uFF1B\u8BF7\u8BA9\u914D\u65B9\u9700\u8981\u7684\u4E24\u79CD\u989C\u8272\u9760\u8FD1\u6446\u653E\uFF08\u542B\u659C\u89D2\u76F8\u90BB\uFF09\u3002"
      });
    }
    if (n > 0 && metrics) {
      if (metrics.meanNoRoom > 0.05) {
        hints.push({
          kind: "warn",
          text: `\u8D77\u624B\u7A7A\u95F4\u504F\u7D27\uFF1A\u5E73\u5747\u6BCF\u5929\u6709 ${metrics.meanNoRoom.toFixed(2)} \u682A\u6B21\u56E0\u516B\u90BB\u57DF\u65E0\u7A7A\u5730\u800C\u6574\u5929\u4E0D\u80FD\u8D77\u624B\u3002\u8BF7\u7ED9\u4EB2\u672C\u4E4B\u95F4\u6216\u5916\u56F4\u591A\u7559\u53EF\u843D\u82D7\u7684\u7A7A\u683C\uFF0C\u4E0D\u8981\u53EA\u770B\u4E0A\u4E86\u591A\u5C11\u682A\u3002`
        });
      } else if (metrics.meanSpaceBlocked > 0.05) {
        hints.push({
          kind: "warn",
          text: `\u843D\u82D7\u7A7A\u4F4D\u504F\u7D27\uFF1A\u5E73\u5747\u6BCF\u5929\u7EA6\u6709 ${metrics.meanSpaceBlocked.toFixed(2)} \u6B21\u51FA\u82D7\u56E0\u53D1\u8D77\u682A\u5468\u56F4\uFF08\u542B\u5916\u56F4\uFF09\u65E0\u7A7A\u4F4D\u800C\u843D\u7A7A\u3002`
        });
      } else {
        hints.push({
          kind: "good",
          text: `\u843D\u82D7\u7A7A\u95F4\uFF1A\u7530\u5185\u7559\u7A7A ${emptyInside} \u683C\uFF0C\u5916\u56F4\u4E00\u5708 ${outerRing} \u683C\u53EF\u63A5\u82D7\uFF1B\u8D77\u624B\u68C0\u67E5\u540E\u5E73\u5747\u6BCF\u5929\u56E0\u516B\u90BB\u57DF\u65E0\u7A7A\u4F4D\u800C\u672A\u8D77\u624B ${metrics.meanNoRoom.toFixed(2)} \u682A\u6B21\uFF0C\u843D\u82D7\u635F\u8017 ${metrics.meanSpaceBlocked.toFixed(2)} \u682A/\u65E5\u3002`
        });
      }
      if (metrics.meanClones > 0.05) {
        hints.push({
          kind: "info",
          text: `\u62A2\u6D1E\uFF1A\u590D\u5236\u82D7\u4E0D\u5360\u65B0\u8272\u540D\u989D\uFF0C\u4F46\u5148\u5230\u5148\u5360\u843D\u70B9\u3002\u6A21\u62DF\u4E2D\u5E73\u5747\u6BCF\u5929\u843D\u4E0B ${metrics.meanClones.toFixed(2)} \u682A\u590D\u5236\u82D7\uFF0C\u4F1A\u51CF\u5C11\u540E\u7EED\u65B0\u8272\u53EF\u7528\u7684\u7A7A\u4F4D\u3002`
        });
      }
      if (metrics.capHitRate > 0.01 || metrics.meanCapBlocked > 0.01) {
        hints.push({
          kind: "warn",
          text: `\u6BCF\u65E5${recipe2.quality}\u54C1\u8D28\u65B0\u8272\u4E0A\u9650\u4E3A ${metrics.cap} \u682A\uFF08\u540C\u8D26\u53F7\u540C\u54C1\u8D28\u5408\u5E76\uFF0C\u5047\u8BBE\u540D\u989D\u5168\u7ED9\u672C\u76EE\u6807\uFF09\uFF1A\u89E6\u53CA\u4E0A\u9650\u7684\u5929\u6570\u5360 ${(metrics.capHitRate * 100).toFixed(1)}%\uFF0C\u5E73\u5747\u6BCF\u5929\u8FD8\u6709 ${metrics.meanCapBlocked.toFixed(2)} \u6B21\u547D\u4E2D\u65B0\u8272\u88AB\u4E0A\u9650\u622A\u65AD\uFF1B\u590D\u5236\u82D7\u4E0D\u53D7\u6B64\u4E0A\u9650\u9650\u5236\u3002`
        });
      } else {
        hints.push({
          kind: "info",
          text: `\u6BCF\u65E5${recipe2.quality}\u54C1\u8D28\u65B0\u8272\u4E0A\u9650\u4E3A ${metrics.cap} \u682A\uFF08\u540C\u8D26\u53F7\u540C\u54C1\u8D28\u5408\u5E76\uFF0C\u5047\u8BBE\u540D\u989D\u5168\u7ED9\u672C\u76EE\u6807\uFF09\uFF1B\u672C\u6392\u9635\u89E6\u9876\u7387\u7EA6 ${(metrics.capHitRate * 100).toFixed(1)}%\uFF0C\u5E73\u5747\u6BCF\u5929\u88AB\u4E0A\u9650\u622A\u65AD ${metrics.meanCapBlocked.toFixed(2)} \u6B21\u3002`
        });
      }
      if (metrics.meanChecks > 0) {
        const theoretical = metrics.meanChecks * MODEL.newPerCheck;
        if (theoretical > metrics.meanNew + 3e-3) {
          hints.push({
            kind: "info",
            text: `\u5224\u5B9A\u6B21\u6570 \u2260 \u671F\u671B\u4EA7\u91CF\uFF1A\u5E73\u5747 ${metrics.meanChecks.toFixed(2)} \u6B21\u8BD5\u914D\u82E5\u5F7C\u6B64\u72EC\u7ACB\uFF0C\u5355\u770B\u6982\u7387\u53EF\u671F\u5F85 ${theoretical.toFixed(2)} \u682A\u65B0\u8272\uFF1B\u5B9E\u9645\u4F1A\u56E0\u90BB\u82B1\u88AB\u9501\u5B9A\u3001\u51FA\u82D7\u5360\u683C\u4E0E\u65E5\u4E0A\u9650\u76F8\u4E92\u5F71\u54CD\uFF0C\u672C\u6392\u9635\u671F\u671B\u662F ${metrics.meanNew.toFixed(2)} \u682A/\u65E5\u3002`
          });
        } else {
          hints.push({
            kind: "info",
            text: `\u5224\u5B9A\u6B21\u6570 \u2260 \u671F\u671B\u4EA7\u91CF\uFF1A\u4E00\u6B21\u5224\u5B9A\u53EA\u662F\u5BF9\u4E00\u4E2A\u5408\u683C\u90BB\u82B1\u7684\u4E00\u6B21\u8BD5\u914D\uFF0C\u5E76\u4E0D\u7B49\u4E8E\u5B50\u4EE3\uFF1B\u6BCF\u6B21\u6709 7.41% \u51FA\u82D7\uFF0C\u51FA\u82D7\u540E 28.79% \u547D\u4E2D\u76EE\u6807\u65B0\u8272\uFF0C\u672A\u51FA\u82D7\u4E0D\u9501\u4EB2\u672C\uFF0C\u6210\u529F\u624D\u9501\u53CC\u65B9\u3002`
          });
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
      hints
    };
  }

  // src/optimizer.js
  var DIRS8 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  function emptyGrid(rows, cols) {
    return new Uint8Array(rows * cols);
  }
  function inGrid(r, c, rows, cols) {
    return r >= 0 && r < rows && c >= 0 && c < cols;
  }
  function countTokens(grid) {
    let a = 0;
    let b = 0;
    for (let i = 0; i < grid.length; i++) {
      if (grid[i] === 1) a++;
      else if (grid[i] === 2) b++;
    }
    return { a, b };
  }
  function uniqueInts(values, min, max) {
    return [...new Set(values.map((v) => Math.floor(v)).filter((v) => v >= min && v <= max))].sort((a, b) => b - a);
  }
  function buildCountPairs(rows, cols, stockA, stockB, selfing) {
    const area = rows * cols;
    if (selfing) {
      const maxN = Math.min(stockA, area);
      if (maxN < 2) return [];
      const values = uniqueInts(
        [
          maxN,
          maxN - 1,
          maxN - 2,
          maxN - 3,
          0.85 * maxN,
          0.7 * maxN,
          0.55 * maxN,
          0.4 * maxN,
          0.25 * maxN,
          0.15 * maxN,
          2
        ],
        2,
        maxN
      );
      return values.map((n) => ({ hubToken: 1, hubs: n, mates: 0, requestedMates: 0 }));
    }
    const availA = Math.min(stockA, area);
    const availB = Math.min(stockB, area);
    if (availA < 1 || availB < 1) return [];
    const hubToken = availA <= availB ? 1 : 2;
    const hubStock = hubToken === 1 ? availA : availB;
    const mateStock = hubToken === 1 ? availB : availA;
    const maxH = Math.min(hubStock, area - 1);
    const hubValues = uniqueInts(
      [maxH, maxH - 1, maxH - 2, 0.85 * maxH, 0.65 * maxH, 0.45 * maxH, 0.25 * maxH, 1],
      1,
      maxH
    );
    const pairs = [];
    const seen = /* @__PURE__ */ new Set();
    for (const hubs of hubValues) {
      const maxM = Math.min(mateStock, area - hubs);
      if (maxM < 1) continue;
      const mateValues = uniqueInts(
        [maxM, maxM - 1, maxM - 2, Math.floor(maxM * 0.85), Math.floor(maxM * 0.65), Math.floor(maxM * 0.45), Math.floor(maxM * 0.25), 1],
        1,
        maxM
      );
      for (const mates of mateValues) {
        if (hubs + mates > area) continue;
        const key = `${hubs}:${mates}`;
        if (seen.has(key)) continue;
        seen.add(key);
        pairs.push({ hubToken, hubs, mates, requestedMates: mates });
      }
    }
    return pairs;
  }
  function cellDegree(r, c, rows, cols) {
    let d = 0;
    for (const [dr, dc] of DIRS8) if (inGrid(r + dr, c + dc, rows, cols)) d++;
    return d;
  }
  function pickHubCandidates(rows, cols, count, seed) {
    const area = rows * cols;
    if (count < 1 || count > area) return [];
    const variants = [];
    const seen = /* @__PURE__ */ new Set();
    const push = (name, hubs) => {
      if (!hubs || hubs.length !== count) return;
      const key = hubs.slice().sort((a, b) => a - b).join(",");
      if (seen.has(key)) return;
      seen.add(key);
      variants.push({ name, hubs });
    };
    const scoreSort = (pool, noise, s) => {
      const rng = createRng(s);
      return pool.slice().sort((i1, i2) => {
        const d1 = cellDegree(Math.floor(i1 / cols), i1 % cols, rows, cols);
        const d2 = cellDegree(Math.floor(i2 / cols), i2 % cols, rows, cols);
        return d2 - d1 + (rng() - rng()) * noise;
      });
    };
    for (const pr of [0, 1]) {
      for (const pc of [0, 1]) {
        const pool = [];
        for (let r = pr; r < rows; r += 2) for (let c = pc; c < cols; c += 2) pool.push(r * cols + c);
        if (pool.length >= count) {
          push(`\u9694\u683C\u70B9\u9635 ${pr}${pc}`, scoreSort(pool, 1.1, hashSeed(seed, "lattice", pr, pc)).slice(0, count));
        }
      }
    }
    for (const parity of [0, 1]) {
      const pool = [];
      for (let i = 0; i < area; i++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        if ((r + c) % 2 === parity) pool.push(i);
      }
      if (pool.length >= count) {
        push(`\u4EA4\u9519\u90BB\u4F4D ${parity}`, scoreSort(pool, 1.3, hashSeed(seed, "checker", parity)).slice(0, count));
      }
    }
    for (const variant of [0, 1]) {
      const rng = createRng(hashSeed(seed, "far", variant));
      const hubs = [];
      const used = new Uint8Array(area);
      const interior = [];
      for (let i = 0; i < area; i++) {
        if (cellDegree(Math.floor(i / cols), i % cols, rows, cols) === 8) interior.push(i);
      }
      for (let k = 0; k < count; k++) {
        let best = -1;
        let bestScore = -Infinity;
        for (let i = 0; i < area; i++) {
          if (used[i]) continue;
          const r = Math.floor(i / cols);
          const c = i % cols;
          let minD = Infinity;
          for (const h of hubs) {
            const hr = Math.floor(h / cols);
            const hc = h % cols;
            const d = (hr - r) * (hr - r) + (hc - c) * (hc - c);
            if (d < minD) minD = d;
          }
          if (hubs.length === 0) minD = variant === 0 ? interior.includes(i) ? 20 : cellDegree(r, c, rows, cols) : cellDegree(r, c, rows, cols);
          const score = minD * 10 + cellDegree(r, c, rows, cols) + rng() * (variant === 0 ? 8 : 24);
          if (score > bestScore) {
            bestScore = score;
            best = i;
          }
        }
        if (best < 0) return variants;
        used[best] = 1;
        hubs.push(best);
      }
      push(`\u6700\u8FDC\u6563\u5E03 ${variant + 1}`, hubs);
    }
    return variants;
  }
  function fillAroundHubs(rows, cols, hubs, hubToken, mateToken, wantMates, noise, seed) {
    const grid = emptyGrid(rows, cols);
    for (const h of hubs) grid[h] = hubToken;
    const hubSet = /* @__PURE__ */ new Map();
    for (let k = 0; k < hubs.length; k++) hubSet.set(hubs[k], k);
    const emptyNbr = hubs.map((h) => {
      const r = Math.floor(h / cols);
      const c = h % cols;
      let n = 0;
      for (const [dr, dc] of DIRS8) if (inGrid(r + dr, c + dc, rows, cols) && grid[(r + dr) * cols + c + dc] === 0) n++;
      return n;
    });
    const rng = createRng(seed);
    let placed = 0;
    while (placed < wantMates) {
      let best = -1;
      let bestScore = -Infinity;
      for (let i = 0; i < grid.length; i++) {
        if (grid[i] !== 0) continue;
        const r2 = Math.floor(i / cols);
        const c2 = i % cols;
        let adjHubs = 0;
        let adjMates = 0;
        let legal = true;
        const touched = [];
        for (const [dr, dc] of DIRS8) {
          const rr = r2 + dr;
          const cc = c2 + dc;
          if (!inGrid(rr, cc, rows, cols)) continue;
          const j = rr * cols + cc;
          const hubIndex = hubSet.get(j);
          if (hubIndex !== void 0) {
            if (emptyNbr[hubIndex] <= 1) {
              legal = false;
              break;
            }
            adjHubs++;
            touched.push(hubIndex);
          } else if (grid[j] === mateToken) adjMates++;
        }
        if (!legal || adjHubs === 0) continue;
        const score = adjHubs * 1e3 + adjMates * 0.35 + rng() * noise;
        if (score > bestScore) {
          bestScore = score;
          best = i;
        }
      }
      if (best < 0) break;
      grid[best] = mateToken;
      placed++;
      const r = Math.floor(best / cols);
      const c = best % cols;
      for (const [dr, dc] of DIRS8) {
        const rr = r + dr;
        const cc = c + dc;
        if (!inGrid(rr, cc, rows, cols)) continue;
        const hi = hubSet.get(rr * cols + cc);
        if (hi !== void 0) emptyNbr[hi]--;
      }
    }
    return { grid, placed };
  }
  function pickSelfingPositions(rows, cols, count, seed) {
    const area = rows * cols;
    const output = [];
    const seen = /* @__PURE__ */ new Set();
    const push = (name, grid) => {
      if (!grid) return;
      const key = Array.from(grid).join("");
      if (seen.has(key)) return;
      seen.add(key);
      output.push({ name, grid });
    };
    const rng = createRng(seed);
    for (const parity of [0, 1]) {
      const pool = [];
      for (let i = 0; i < area; i++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        if ((r + c) % 2 === parity) pool.push(i);
      }
      if (pool.length >= count) {
        shuffleInPlace(pool, createRng(hashSeed(seed, "self-check", parity)));
        pool.sort((a, b) => cellDegree(Math.floor(b / cols), b % cols, rows, cols) - cellDegree(Math.floor(a / cols), a % cols, rows, cols));
        const grid = emptyGrid(rows, cols);
        for (let k = 0; k < count; k++) grid[pool[k]] = 1;
        push(`\u81EA\u4EA4 \xB7 \u68CB\u76D8\u90BB\u4F4D ${parity}`, grid);
      }
    }
    for (const noise of [0.2, 2.2]) {
      const grid = emptyGrid(rows, cols);
      const emptyNbr = new Int8Array(area);
      const r0 = Math.floor(rows / 2);
      const c0 = Math.floor(cols / 2);
      let seedCell = r0 * cols + c0;
      if (createRng(hashSeed(seed, "self-center"))() < 0.5) seedCell = (rows > 1 ? 1 : 0) * cols + (cols > 1 ? 1 : 0) + (rng() < 0.3 ? 1 : 0);
      let placed = 0;
      const canPlace = (i) => {
        if (grid[i] !== 0) return false;
        const r = Math.floor(i / cols);
        const c = i % cols;
        for (const [dr, dc] of DIRS8) {
          const rr = r + dr;
          const cc = c + dc;
          if (!inGrid(rr, cc, rows, cols)) continue;
          const j = rr * cols + cc;
          if (grid[j] === 1 && emptyNbr[j] <= 1) return false;
        }
        return true;
      };
      const place = (i) => {
        grid[i] = 1;
        placed++;
        const r = Math.floor(i / cols);
        const c = i % cols;
        let own = 0;
        for (const [dr, dc] of DIRS8) {
          const rr = r + dr;
          const cc = c + dc;
          if (!inGrid(rr, cc, rows, cols)) continue;
          const j = rr * cols + cc;
          if (grid[j] === 1) emptyNbr[j]--;
          else if (grid[j] === 0) own++;
        }
        emptyNbr[i] = own;
      };
      if (canPlace(seedCell)) place(seedCell);
      while (placed < count) {
        let best = -1;
        let bestScore = -Infinity;
        let fallback = -1;
        for (let i = 0; i < area; i++) {
          if (grid[i] !== 0) continue;
          const r = Math.floor(i / cols);
          const c = i % cols;
          let adj = 0;
          let hasEmpty = false;
          for (const [dr, dc] of DIRS8) {
            const rr = r + dr;
            const cc = c + dc;
            if (!inGrid(rr, cc, rows, cols)) continue;
            if (grid[rr * cols + cc] === 1) adj++;
            else if (grid[rr * cols + cc] === 0) hasEmpty = true;
          }
          const score = adj * 100 + (hasEmpty ? 12 : 0) + cellDegree(r, c, rows, cols) + rng() * noise;
          if (score > bestScore) {
            bestScore = score;
            best = i;
          }
          if (adj > 0 && fallback < 0) fallback = i;
        }
        const chosen = best >= 0 && canPlace(best) ? best : fallback;
        if (chosen < 0 || !canPlace(chosen)) break;
        place(chosen);
      }
      if (placed === count) push(`\u81EA\u4EA4 \xB7 \u805A\u751F\u56E2 ${noise}`, grid);
    }
    return output;
  }
  function candidateTemplates(rows, cols, pair, selfing, baseSeed) {
    const out = [];
    if (selfing) {
      for (const item of pickSelfingPositions(rows, cols, pair.hubs, hashSeed(baseSeed, "self", pair.hubs))) {
        out.push({ name: `${item.name} \xB7 ${pair.hubs}\u682A`, grid: item.grid, hubs: pair.hubs, matesPlaced: 0 });
      }
      return out;
    }
    const mateToken = 3 - pair.hubToken;
    const hubVariants = pickHubCandidates(rows, cols, pair.hubs, hashSeed(baseSeed, "hubs", pair.hubs));
    for (const hubVariant of hubVariants) {
      for (const noise of [0.3, 2.4]) {
        const placed = fillAroundHubs(rows, cols, hubVariant.hubs, pair.hubToken, mateToken, pair.mates, noise, hashSeed(baseSeed, "fill", pair.hubs, pair.mates, noise));
        if (placed.placed === 0) continue;
        out.push({
          name: `${hubVariant.name} \xB7 \u56F4\u5FC3${pair.hubs}+\u90BB\u82B1${placed.placed}`,
          grid: placed.grid,
          hubs: pair.hubs,
          matesPlaced: placed.placed
        });
      }
    }
    return out;
  }
  function compareEval(a, b, tolerance = 0) {
    if (a.meanNew > b.meanNew + tolerance) return 1;
    if (a.meanNew < b.meanNew - tolerance) return -1;
    if (a.atLeastOne > b.atLeastOne + 1e-4) return 1;
    if (a.atLeastOne < b.atLeastOne - 1e-4) return -1;
    if (a.meanChecks > b.meanChecks + 1e-4) return 1;
    if (a.meanChecks < b.meanChecks - 1e-4) return -1;
    return 0;
  }
  function mutateGrid(grid, rows, cols, rng) {
    const next = grid.slice();
    const n = next.length;
    for (let attempt = 0; attempt < 32; attempt++) {
      const i = Math.floor(rng() * n);
      let j = Math.floor(rng() * n);
      if (rng() < 0.72) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const d = DIRS8[Math.floor(rng() * DIRS8.length)];
        if (!inGrid(r + d[0], c + d[1], rows, cols)) continue;
        j = (r + d[0]) * cols + c + d[1];
      }
      if (i === j || next[i] === next[j]) continue;
      const tmp = next[i];
      next[i] = next[j];
      next[j] = tmp;
      return next;
    }
    return null;
  }
  function localSearch(startGrid, rows, cols, recipe2, seed, iterations, localTrials) {
    const rng = createRng(hashSeed(seed, "move"));
    let current = startGrid.slice();
    const evalSeed = hashSeed(seed, "eval");
    let currentEval = quickEvaluate(compileLayout(rows, cols, current, recipe2), localTrials, evalSeed);
    let best = current.slice();
    let bestEval = { ...currentEval };
    let improvements = 0;
    let accepted = 0;
    let stale = 0;
    for (let step = 0; step < iterations; step++) {
      const candidate = mutateGrid(current, rows, cols, rng);
      if (!candidate) continue;
      const candidateEval = quickEvaluate(compileLayout(rows, cols, candidate, recipe2), localTrials, evalSeed);
      const cmp = compareEval(candidateEval, currentEval);
      const temperature = 0.045 * (1 - step / Math.max(1, iterations)) + 4e-3;
      const accept = cmp >= 0 || rng() < Math.exp(-(currentEval.meanNew - candidateEval.meanNew) / temperature) * 0.35;
      if (accept) {
        current = candidate;
        currentEval = candidateEval;
        accepted++;
        if (compareEval(candidateEval, bestEval) > 0) {
          best = candidate.slice();
          bestEval = { ...candidateEval };
          improvements++;
          stale = 0;
        } else stale++;
      } else stale++;
      if (stale > 28) {
        current = best.slice();
        currentEval = { ...bestEval };
        stale = 0;
      }
    }
    return { grid: best, eval: bestEval, improvements, accepted };
  }
  function emptyPlan(recipe2, r, c, stockA, stockB, avail, finalTrials, baseSeed, note) {
    const cells = Array.from(emptyGrid(r, c));
    const metrics = evaluateMonteCarlo(r, c, cells, recipe2, finalTrials, hashSeed(baseSeed, "final"));
    return {
      version: 2,
      recipeId: recipe2.id,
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
      diagnostics: diagnoseLayout(r, c, cells, recipe2, metrics),
      search: {
        seed: baseSeed,
        algorithm: "\u5E93\u5B58\u5206\u914D + \u56F4\u79CD\u6784\u9020 + \u5C40\u90E8\u641C\u7D22 + \u8499\u7279\u5361\u6D1B\u8BC4\u4F30",
        screeningTrials: 0,
        localTrials: 0,
        iterations: 0,
        seedsOptimized: 0,
        candidatesScreened: 0,
        finalistsEvaluated: 1,
        improvements: 0,
        finalTrials,
        heuristic: true,
        note
      }
    };
  }
  function optimizeLayout({ recipe: recipe2, rows, cols, stockA, stockB, finalTrials = 3e3, seed }) {
    const r = Math.max(2, Math.min(12, Math.floor(Number(rows) || 2)));
    const c = Math.max(2, Math.min(12, Math.floor(Number(cols) || 2)));
    const area = r * c;
    const selfing = Boolean(recipe2.selfing);
    const sA = Math.max(0, Math.floor(Number(stockA) || 0));
    const sB = selfing ? 0 : Math.max(0, Math.floor(Number(stockB) || 0));
    const avail = availablePairs(recipe2, sA, sB);
    const baseSeed = seed ?? hashSeed(recipe2.id, r, c, sA, sB, "layout-v2");
    if (selfing && sA < 2 || !selfing && (sA < 1 || sB < 1)) {
      return emptyPlan(recipe2, r, c, sA, sB, avail, finalTrials, baseSeed, "\u5E93\u5B58\u4E0D\u8DB3\uFF1A\u666E\u901A\u914D\u65B9\u4E24\u8272\u5404\u81F3\u5C11\u9700\u8981 1 \u682A\uFF0C\u81EA\u4EA4\u9700\u8981\u81F3\u5C11 2 \u682A\u540C\u8272\u4EB2\u672C\uFF0C\u56E0\u6B64\u672A\u5E03\u7F6E\u3002");
    }
    const countPairs = buildCountPairs(r, c, sA, sB, selfing);
    const screeningTrials = area > 80 ? 50 : area > 40 ? 70 : 90;
    const candidates = [];
    const seenLayouts = /* @__PURE__ */ new Set();
    for (const pair of countPairs) {
      const templates = candidateTemplates(r, c, pair, selfing, baseSeed);
      for (const tpl of templates) {
        const key = Array.from(tpl.grid).join("");
        if (seenLayouts.has(key)) continue;
        seenLayouts.add(key);
        const ev = quickEvaluate(compileLayout(r, c, tpl.grid, recipe2), screeningTrials, hashSeed(baseSeed, "screen", candidates.length));
        candidates.push({ ...tpl, pair, eval: ev });
      }
    }
    if (candidates.length === 0) {
      return emptyPlan(recipe2, r, c, sA, sB, avail, finalTrials, baseSeed, "\u5F53\u524D\u5E93\u5B58\u6216\u5730\u5757\u65E0\u6CD5\u6784\u9020\u51FA\u53EF\u884C\u7684\u56F4\u79CD\u6392\u9635\uFF0C\u672A\u5F3A\u884C\u4E0A\u7530\u3002");
    }
    candidates.sort((a, b) => compareEval(b.eval, a.eval));
    const seedsToOptimize = [];
    const seenCounts = /* @__PURE__ */ new Set();
    for (const cand of candidates) {
      const used2 = countTokens(cand.grid);
      const key = `${used2.a}:${used2.b}`;
      if (seenCounts.has(key)) continue;
      seenCounts.add(key);
      seedsToOptimize.push(cand);
      if (seedsToOptimize.length >= 4) break;
    }
    const localTrials = area > 80 ? 70 : 100;
    const iterations = area > 80 ? 64 : 78;
    let totalImprovements = 0;
    const finalists = [{ ...candidates[0], improvements: 0, name: `${candidates[0].name}\uFF08\u521D\u7B5B\u7B2C\u4E00\uFF09` }];
    for (let s = 0; s < seedsToOptimize.length; s++) {
      const cand = seedsToOptimize[s];
      const result = localSearch(cand.grid, r, c, recipe2, hashSeed(baseSeed, "local", s), iterations, localTrials);
      totalImprovements += result.improvements;
      finalists.push({
        ...cand,
        grid: result.grid,
        improvements: result.improvements,
        name: `${cand.name}${result.improvements > 0 ? ` \u2192 \u5C40\u90E8\u641C\u7D22 +${result.improvements}` : ""}`
      });
    }
    const seenFinal = /* @__PURE__ */ new Set();
    let best = null;
    let finalEvaluated = 0;
    for (let i = 0; i < finalists.length; i++) {
      const item = finalists[i];
      const key = Array.from(item.grid).join("");
      if (seenFinal.has(key)) continue;
      seenFinal.add(key);
      finalEvaluated++;
      const metrics = evaluateMonteCarlo(r, c, item.grid, recipe2, finalTrials, hashSeed(baseSeed, "final-eval", i, key.length));
      if (!best || compareEval(metrics, best.metrics) > 0) best = { ...item, metrics };
    }
    if (!best) throw new Error("\u672A\u80FD\u6784\u9020\u51FA\u53EF\u884C\u7684\u4EB2\u672C\u6392\u9635\uFF0C\u8BF7\u68C0\u67E5\u5E93\u5B58\u4E0E\u5730\u5757\u5C3A\u5BF8");
    const cells = Array.from(best.grid);
    const used = countTokens(best.grid);
    return {
      version: 2,
      recipeId: recipe2.id,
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
      diagnostics: diagnoseLayout(r, c, cells, recipe2, best.metrics),
      search: {
        seed: baseSeed,
        algorithm: "\u5E93\u5B58\u5206\u914D + \u56F4\u79CD\u6784\u9020 + \u5C40\u90E8\u641C\u7D22 + \u8499\u7279\u5361\u6D1B\u8BC4\u4F30",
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
        note: "\u542F\u53D1\u5F0F\u641C\u7D22\u53EA\u8BC4\u4F30\u6709\u9650\u5E93\u5B58\u5206\u914D\u3001\u5019\u9009\u6392\u6CD5\u4E0E\u6A21\u62DF\u5929\u6570\uFF0C\u4E0D\u4FDD\u8BC1\u5168\u5C40\u6700\u4F18\uFF1B\u591A\u51FA\u7684\u540C\u8272\u4EB2\u672C\u53EF\u4E0E\u540C\u4E00\u682A\u5F02\u8272\u4EB2\u672C\u5171\u4EAB\u90BB\u63A5\uFF0C\u771F\u6B63\u51FA\u82D7\u624D\u9501\u5B9A\u53CC\u65B9\u3002\u6982\u7387\u4E0E\u4EA7\u91CF\u662F\u793E\u533A\u7ECF\u9A8C\u6A21\u578B\u4E0B\u7684\u4F30\u8BA1\uFF0C\u4E0D\u662F\u5B98\u65B9\u4FDD\u5E95\u3002"
      }
    };
  }

  // src/styles.js
  var STYLES = `
.flower-layout-root {
  --fl-bg: var(--dsw-alias-bg-base, #f6f7f9);
  --fl-surface: var(--dsw-alias-bg-layer-1, #ffffff);
  --fl-surface-2: var(--dsw-alias-bg-layer-2, #f1f3f6);
  --fl-border: var(--dsw-alias-border-l1, rgba(20, 32, 48, 0.1));
  --fl-border-strong: var(--dsw-alias-border-l2, rgba(20, 32, 48, 0.2));
  --fl-text: var(--dsw-alias-label-primary, #172130);
  --fl-muted: var(--dsw-alias-label-secondary, #657084);
  --fl-brand: var(--dsw-alias-brand-primary, #2b6be6);
  --fl-success: var(--dsw-alias-state-success-primary, #168a5b);
  --fl-warn: var(--dsw-alias-state-warn-primary, #c9770a);
  --fl-error: var(--dsw-alias-state-error-primary, #cf3f3f);
  --fl-idle: var(--dsw-alias-state-idle-primary, #8b97a8);
  --fl-shadow: 0 12px 34px color-mix(in srgb, var(--fl-text) 7%, transparent);
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  background: var(--fl-bg);
  color: var(--fl-text);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}
.flower-layout-root * {
  box-sizing: border-box;
}
.flower-layout-root button,
.flower-layout-root input,
.flower-layout-root select {
  font-family: inherit;
}
.flower-layout-root .fl-shell {
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px 28px 48px;
}
.flower-layout-root .fl-hero {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding: 26px 28px;
  border: 1px solid var(--fl-border);
  border-radius: 22px;
  background:
    radial-gradient(circle at 88% 10%, color-mix(in srgb, var(--fl-success) 15%, transparent), transparent 42%),
    linear-gradient(132deg, color-mix(in srgb, var(--fl-brand) 11%, var(--fl-surface)) 0%, var(--fl-surface) 54%, color-mix(in srgb, var(--fl-success) 9%, var(--fl-surface)) 100%);
  box-shadow: var(--fl-shadow);
}
.flower-layout-root .fl-hero::after {
  content: "";
  position: absolute;
  right: -54px;
  bottom: -92px;
  width: 250px;
  height: 250px;
  border-radius: 50%;
  border: 26px solid color-mix(in srgb, var(--fl-brand) 7%, transparent);
  pointer-events: none;
}
.flower-layout-root .fl-hero-main {
  position: relative;
  z-index: 1;
  min-width: 0;
}
.flower-layout-root .fl-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--fl-brand);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
}
.flower-layout-root .fl-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 14%, transparent);
}
.flower-layout-root .fl-hero h1 {
  margin: 9px 0 6px;
  color: var(--fl-text);
  font-size: clamp(24px, 2.8vw, 32px);
  line-height: 1.24;
  font-weight: 760;
  letter-spacing: -0.02em;
}
.flower-layout-root .fl-hero p {
  margin: 0;
  max-width: 680px;
  color: var(--fl-muted);
  font-size: 13.5px;
  line-height: 1.7;
}
.flower-layout-root .fl-hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
.flower-layout-root .fl-hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border: 1px solid var(--fl-border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--fl-surface) 76%, transparent);
  color: var(--fl-muted);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.6;
}
.flower-layout-root .fl-hero-badge.fl-badge-warn {
  border-color: color-mix(in srgb, var(--fl-warn) 34%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-warn) 9%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-hero-badge.fl-badge-good {
  border-color: color-mix(in srgb, var(--fl-success) 30%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-success) 8%, var(--fl-surface));
  color: var(--fl-success);
}
.flower-layout-root .fl-btn {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  color: var(--fl-text);
  font-size: 13.5px;
  font-weight: 650;
  line-height: 1.4;
  cursor: pointer;
  transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease, opacity 0.16s ease, filter 0.16s ease;
}
.flower-layout-root .fl-btn:focus-visible,
.flower-layout-root .fl-select:focus-visible,
.flower-layout-root .fl-input:focus-visible,
.flower-layout-root .fl-details summary:focus-visible {
  outline: 2px solid var(--fl-brand);
  outline-offset: 2px;
}
.flower-layout-root .fl-btn-ghost {
  flex: 0 0 auto;
  background: color-mix(in srgb, var(--fl-surface) 82%, transparent);
  border-color: var(--fl-border-strong);
  white-space: nowrap;
}
.flower-layout-root .fl-btn-ghost:hover {
  background: var(--fl-surface);
  border-color: color-mix(in srgb, var(--fl-brand) 42%, var(--fl-border-strong));
}
.flower-layout-root .fl-btn-primary {
  width: 100%;
  margin-top: 18px;
  padding: 12px 18px;
  background: var(--fl-brand);
  color: var(--fl-surface);
  box-shadow: 0 8px 20px color-mix(in srgb, var(--fl-brand) 24%, transparent);
}
.flower-layout-root .fl-btn-primary:hover:not(:disabled) {
  filter: brightness(1.06);
  transform: translateY(-1px);
}
.flower-layout-root .fl-btn-primary:active:not(:disabled) {
  transform: translateY(0);
}
.flower-layout-root .fl-btn:disabled {
  cursor: wait;
  opacity: 0.7;
  box-shadow: none;
}
.flower-layout-root .fl-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: fl-spin 0.8s linear infinite;
}
@keyframes fl-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .flower-layout-root .fl-spinner { animation-duration: 2s; }
  .flower-layout-root .fl-btn { transition: none; }
}
.flower-layout-root .fl-layout {
  display: grid;
  grid-template-columns: minmax(300px, 370px) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
  margin-top: 20px;
}
.flower-layout-root .fl-panel,
.flower-layout-root .fl-card {
  border: 1px solid var(--fl-border);
  border-radius: 18px;
  background: var(--fl-surface);
  box-shadow: 0 5px 18px color-mix(in srgb, var(--fl-text) 4%, transparent);
}
.flower-layout-root .fl-panel {
  padding: 20px;
}
.flower-layout-root .fl-form-section + .fl-form-section {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--fl-border);
}
.flower-layout-root .fl-step-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 13px;
}
.flower-layout-root .fl-step-no {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 27px;
  height: 27px;
  border: 1px solid color-mix(in srgb, var(--fl-brand) 30%, transparent);
  border-radius: 9px;
  background: color-mix(in srgb, var(--fl-brand) 10%, var(--fl-surface));
  color: var(--fl-brand);
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-step-title {
  margin: 0;
  color: var(--fl-text);
  font-size: 15.5px;
  font-weight: 720;
  line-height: 1.4;
}
.flower-layout-root .fl-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.flower-layout-root .fl-field {
  display: block;
  min-width: 0;
}
.flower-layout-root .fl-field + .fl-field {
  margin-top: 11px;
}
.flower-layout-root .fl-grid-2 .fl-field + .fl-field {
  margin-top: 0;
}
.flower-layout-root .fl-field-label {
  display: block;
  margin-bottom: 6px;
  color: var(--fl-muted);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.4;
}
.flower-layout-root .fl-select,
.flower-layout-root .fl-input {
  display: block;
  width: 100%;
  height: 38px;
  padding: 7px 10px;
  border: 1px solid var(--fl-border-strong);
  border-radius: 10px;
  background: var(--fl-bg);
  color: var(--fl-text);
  font-size: 13px;
  line-height: 1.4;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.flower-layout-root .fl-select {
  padding-right: 28px;
  cursor: pointer;
}
.flower-layout-root .fl-input {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
.flower-layout-root .fl-select:hover,
.flower-layout-root .fl-input:hover {
  border-color: color-mix(in srgb, var(--fl-brand) 38%, var(--fl-border-strong));
}
.flower-layout-root .fl-select:focus,
.flower-layout-root .fl-input:focus {
  outline: none;
  border-color: var(--fl-brand);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--fl-brand) 14%, transparent);
}
.flower-layout-root .fl-select:disabled,
.flower-layout-root .fl-input:disabled {
  cursor: wait;
  opacity: 0.62;
}
.flower-layout-root .fl-stock-control {
  position: relative;
  min-width: 0;
}
.flower-layout-root .fl-stock-control .fl-field-label {
  padding-right: 62px;
}
.flower-layout-root .fl-unlimited-toggle {
  position: absolute;
  top: -4px;
  right: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  height: 24px;
  padding: 0 9px;
  border: 1px solid color-mix(in srgb, var(--fl-brand) 28%, var(--fl-border-strong));
  border-radius: 999px;
  background: var(--fl-surface);
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}
.flower-layout-root .fl-unlimited-toggle:hover:not(:disabled) {
  border-color: var(--fl-brand);
  background: color-mix(in srgb, var(--fl-brand) 10%, var(--fl-surface));
  color: var(--fl-brand);
}
.flower-layout-root .fl-unlimited-toggle[aria-pressed="true"] {
  border-color: var(--fl-brand);
  background: color-mix(in srgb, var(--fl-brand) 14%, var(--fl-surface));
  color: var(--fl-brand);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fl-brand) 10%, transparent);
}
.flower-layout-root .fl-unlimited-toggle:focus-visible {
  outline: none;
  border-color: var(--fl-brand);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--fl-brand) 18%, transparent);
}
.flower-layout-root .fl-unlimited-toggle:disabled {
  cursor: wait;
  opacity: 0.62;
}
.flower-layout-root .fl-unlimited-value {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 7px 10px;
  border: 1px dashed var(--fl-brand);
  border-radius: 10px;
  background: color-mix(in srgb, var(--fl-brand) 7%, var(--fl-bg));
  color: var(--fl-brand);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
}
.flower-layout-root .fl-unlimited-value small {
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
}
.flower-layout-root .fl-recipe-preview {
  margin-top: 12px;
  padding: 13px 14px;
  border: 1px solid var(--fl-border);
  border-radius: 14px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-recipe-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 9px;
}
.flower-layout-root .fl-recipe-flower {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--fl-text);
  font-size: 13px;
  font-weight: 720;
}
.flower-layout-root .fl-recipe-flower small {
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 500;
}
.flower-layout-root .fl-quality-badge {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  padding: 2px 8px;
  border: 1px solid color-mix(in srgb, var(--fl-brand) 28%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--fl-brand) 9%, var(--fl-surface));
  color: var(--fl-brand);
  font-size: 11px;
  font-weight: 700;
  line-height: 1.6;
}
.flower-layout-root .fl-formula {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 7px;
}
.flower-layout-root .fl-token {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.6;
  white-space: nowrap;
}
.flower-layout-root .fl-token-a {
  border-color: color-mix(in srgb, var(--fl-brand) 34%, transparent);
  background: color-mix(in srgb, var(--fl-brand) 13%, var(--fl-surface));
  color: var(--fl-brand);
}
.flower-layout-root .fl-token-b {
  border-color: color-mix(in srgb, var(--fl-warn) 36%, transparent);
  background: color-mix(in srgb, var(--fl-warn) 12%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-token-target {
  border-color: color-mix(in srgb, var(--fl-success) 36%, transparent);
  background: color-mix(in srgb, var(--fl-success) 12%, var(--fl-surface));
  color: var(--fl-success);
}
.flower-layout-root .fl-formula-arrow {
  color: var(--fl-muted);
  font-size: 12px;
  font-weight: 600;
}
.flower-layout-root .fl-formula-note {
  margin: 7px 0 0;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.6;
}
.flower-layout-root .fl-availability {
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--fl-brand) 20%, var(--fl-border));
  border-radius: 12px;
  background: color-mix(in srgb, var(--fl-brand) 6%, var(--fl-surface));
  color: var(--fl-muted);
  font-size: 12px;
  line-height: 1.65;
}
.flower-layout-root .fl-availability strong {
  color: var(--fl-brand);
  font-weight: 720;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-availability.fl-insufficient {
  border-color: color-mix(in srgb, var(--fl-warn) 34%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-warn) 8%, var(--fl-surface));
}
.flower-layout-root .fl-availability.fl-insufficient strong {
  color: var(--fl-warn);
}
.flower-layout-root .fl-save-note {
  margin: 10px 0 0;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.6;
  text-align: center;
}
.flower-layout-root .fl-aside-note {
  margin-top: 14px;
  padding: 12px 14px;
  border: 1px solid var(--fl-border);
  border-radius: 14px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-aside-note strong {
  display: block;
  margin-bottom: 3px;
  color: var(--fl-text);
  font-size: 12.5px;
  font-weight: 720;
}
.flower-layout-root .fl-aside-note p {
  margin: 0;
  color: var(--fl-muted);
  font-size: 12px;
  line-height: 1.65;
}
.flower-layout-root .fl-results {
  min-width: 0;
}
.flower-layout-root .fl-alert {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 12px;
  padding: 10px 13px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  font-size: 12.5px;
  line-height: 1.6;
}
.flower-layout-root .fl-alert-warn {
  border-color: color-mix(in srgb, var(--fl-warn) 36%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-warn) 8%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-alert-error {
  border-color: color-mix(in srgb, var(--fl-error) 36%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-error) 8%, var(--fl-surface));
  color: var(--fl-error);
}
.flower-layout-root .fl-result-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 12px;
}
.flower-layout-root .fl-section-kicker {
  margin-bottom: 3px;
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
}
.flower-layout-root .fl-result-head h2 {
  margin: 0;
  color: var(--fl-text);
  font-size: 20px;
  font-weight: 760;
  line-height: 1.35;
  letter-spacing: -0.015em;
}
.flower-layout-root .fl-result-recipe {
  margin: 4px 0 0;
  color: var(--fl-muted);
  font-size: 12.5px;
  line-height: 1.55;
}
.flower-layout-root .fl-plan-pill {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  margin-top: 2px;
  padding: 3px 9px;
  border: 1px solid var(--fl-border);
  border-radius: 999px;
  background: var(--fl-surface-2);
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.6;
  white-space: nowrap;
}
/* \u624B\u52A8\u9875\u7684\u4E24\u79CD\u72B6\u6001\u6587\u6848\u53E0\u5728\u540C\u4E00\u683C\u53D6\u6700\u5927\u5BBD\u5EA6\uFF0C\u91CD\u7B97\u524D\u540E\u6807\u9898\u680F\u9AD8\u5EA6\u548C\u5BBD\u5EA6\u90FD\u4E0D\u53D8\u3002 */
.flower-layout-root .fl-manual-status-pill {
  display: inline-grid;
  align-items: center;
}
.flower-layout-root .fl-manual-status-copy {
  grid-area: 1 / 1;
  display: inline-flex;
  align-items: center;
  justify-self: end;
  gap: 6px;
}
.flower-layout-root .fl-manual-status-copy.is-hidden {
  visibility: hidden;
}
.flower-layout-root .fl-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 12px;
}
.flower-layout-root .fl-stat {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 122px;
  padding: 15px 16px 13px;
  overflow: hidden;
  border: 1px solid var(--fl-border);
  border-radius: 16px;
  background: var(--fl-surface);
  box-shadow: 0 5px 16px color-mix(in srgb, var(--fl-text) 4%, transparent);
}
.flower-layout-root .fl-stat-target {
  border-color: color-mix(in srgb, var(--fl-success) 34%, var(--fl-border));
  background: linear-gradient(145deg, color-mix(in srgb, var(--fl-success) 12%, var(--fl-surface)) 0%, var(--fl-surface) 78%);
}
.flower-layout-root .fl-stat-target::after {
  content: "";
  position: absolute;
  right: -22px;
  bottom: -26px;
  width: 94px;
  height: 94px;
  border-radius: 50%;
  border: 15px solid color-mix(in srgb, var(--fl-success) 10%, transparent);
  pointer-events: none;
}
.flower-layout-root .fl-stat-label {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--fl-muted);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.45;
}
.flower-layout-root .fl-stat-label-mark {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--fl-brand);
  flex: 0 0 auto;
}
.flower-layout-root .fl-stat-target .fl-stat-label-mark {
  background: var(--fl-success);
}
.flower-layout-root .fl-stat-value {
  position: relative;
  z-index: 1;
  margin-top: 7px;
  color: var(--fl-text);
  font-size: clamp(26px, 2.3vw, 33px);
  font-weight: 760;
  line-height: 1.15;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-stat-target .fl-stat-value {
  color: var(--fl-success);
}
.flower-layout-root .fl-stat-unit {
  margin-left: 4px;
  color: var(--fl-muted);
  font-size: 12.5px;
  font-weight: 550;
  letter-spacing: 0;
}
.flower-layout-root .fl-stat-sub {
  position: relative;
  z-index: 1;
  margin-top: auto;
  padding-top: 8px;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-substats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(124px, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.flower-layout-root .fl-mini {
  min-width: 0;
  padding: 9px 11px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-mini-label {
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.flower-layout-root .fl-mini-value {
  margin-top: 2px;
  color: var(--fl-text);
  font-size: 15px;
  font-weight: 720;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-mini-value small {
  margin-left: 2px;
  color: var(--fl-muted);
  font-size: 10.5px;
  font-weight: 500;
}
.flower-layout-root .fl-board-card,
.flower-layout-root .fl-hints-card {
  margin-bottom: 12px;
  padding: 17px 18px 16px;
}
.flower-layout-root .fl-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 12px;
}
.flower-layout-root .fl-card-title {
  margin: 0;
  color: var(--fl-text);
  font-size: 15px;
  font-weight: 730;
  line-height: 1.45;
}
.flower-layout-root .fl-card-note {
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.5;
}
.flower-layout-root .fl-board-shell {
  width: 100%;
  margin: 0 auto;
  overflow-x: auto;
  padding: 2px 0 4px;
}
.flower-layout-root .fl-grid {
  display: grid;
  grid-template-columns: repeat(var(--fl-cols), minmax(28px, 1fr));
  gap: 4px;
  width: 100%;
  padding: 10px;
  border: 1px solid var(--fl-border);
  border-radius: 16px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-cell {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1 / 1;
  min-width: 0;
  border-radius: 9px;
  font-size: 12.5px;
  font-weight: 720;
  line-height: 1;
  text-align: center;
  user-select: none;
}
.flower-layout-root .fl-cell-empty {
  border: 1px dashed var(--fl-border-strong);
  background: var(--fl-surface);
  color: var(--fl-idle);
  font-size: 15px;
  font-weight: 400;
  opacity: 0.78;
}
.flower-layout-root .fl-cell-ring {
  border: 1px dashed var(--fl-border);
  background: color-mix(in srgb, var(--fl-bg) 48%, transparent);
  color: var(--fl-idle);
  font-size: 14px;
  font-weight: 400;
  opacity: 0.62;
}
.flower-layout-root .fl-cell-a,
.flower-layout-root .fl-cell-b {
  border: 1px solid transparent;
  padding: 2px;
}
.flower-layout-root .fl-cell-a {
  border-color: color-mix(in srgb, var(--fl-brand) 50%, transparent);
  background: color-mix(in srgb, var(--fl-brand) 16%, var(--fl-surface));
  color: var(--fl-brand);
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--fl-brand) 8%, transparent);
}
.flower-layout-root .fl-cell-b {
  border-color: color-mix(in srgb, var(--fl-warn) 52%, transparent);
  background: color-mix(in srgb, var(--fl-warn) 15%, var(--fl-surface));
  color: var(--fl-warn);
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--fl-warn) 8%, transparent);
}
.flower-layout-root .fl-cell-a::after,
.flower-layout-root .fl-cell-b::after {
  content: "";
  position: absolute;
  top: 5px;
  right: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.6;
}
.flower-layout-root .fl-plant-label {
  position: relative;
  z-index: 1;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.flower-layout-root .fl-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 16px;
  margin-top: 11px;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.5;
}
.flower-layout-root .fl-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.flower-layout-root .fl-legend-swatch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 5px;
  border: 1px solid var(--fl-border-strong);
  background: var(--fl-surface);
  color: var(--fl-idle);
  font-size: 11px;
  line-height: 1;
}
.flower-layout-root .fl-legend-swatch.fl-legend-a {
  border-color: color-mix(in srgb, var(--fl-brand) 50%, transparent);
  background: color-mix(in srgb, var(--fl-brand) 22%, var(--fl-surface));
}
.flower-layout-root .fl-legend-swatch.fl-legend-b {
  border-color: color-mix(in srgb, var(--fl-warn) 52%, transparent);
  background: color-mix(in srgb, var(--fl-warn) 22%, var(--fl-surface));
}
.flower-layout-root .fl-legend-swatch.fl-legend-ring {
  border-style: dashed;
  border-color: var(--fl-border);
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-hints {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.flower-layout-root .fl-hint {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: var(--fl-surface-2);
  color: var(--fl-text);
  font-size: 12.5px;
  line-height: 1.7;
}
.flower-layout-root .fl-hint-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 20px;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--fl-brand) 13%, var(--fl-surface));
  color: var(--fl-brand);
  font-size: 11px;
  font-weight: 760;
  line-height: 1;
}
.flower-layout-root .fl-hint-warn {
  border-color: color-mix(in srgb, var(--fl-warn) 28%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-warn) 6%, var(--fl-surface));
}
.flower-layout-root .fl-hint-warn .fl-hint-icon {
  background: color-mix(in srgb, var(--fl-warn) 15%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-hint-good {
  border-color: color-mix(in srgb, var(--fl-success) 28%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-success) 6%, var(--fl-surface));
}
.flower-layout-root .fl-hint-good .fl-hint-icon {
  background: color-mix(in srgb, var(--fl-success) 14%, var(--fl-surface));
  color: var(--fl-success);
}
.flower-layout-root .fl-details {
  margin-bottom: 12px;
  overflow: hidden;
}
.flower-layout-root .fl-details summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  color: var(--fl-text);
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.5;
  cursor: pointer;
  list-style: none;
}
.flower-layout-root .fl-details summary::-webkit-details-marker {
  display: none;
}
.flower-layout-root .fl-details summary:hover {
  background: color-mix(in srgb, var(--fl-surface-2) 64%, transparent);
}
.flower-layout-root .fl-details-chevron {
  flex: 0 0 auto;
  width: 8px;
  height: 8px;
  margin-right: 3px;
  border-right: 1.7px solid var(--fl-muted);
  border-bottom: 1.7px solid var(--fl-muted);
  transform: rotate(45deg);
  transition: transform 0.16s ease;
}
.flower-layout-root .fl-details[open] .fl-details-chevron {
  transform: rotate(225deg);
}
.flower-layout-root .fl-details-body {
  padding: 0 18px 17px;
  border-top: 1px solid var(--fl-border);
}
.flower-layout-root .fl-method-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding-top: 14px;
}
.flower-layout-root .fl-method-block {
  padding: 11px 13px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-method-block h4 {
  margin: 0 0 4px;
  color: var(--fl-text);
  font-size: 12.3px;
  font-weight: 720;
  line-height: 1.5;
}
.flower-layout-root .fl-method-block p {
  margin: 0;
  color: var(--fl-muted);
  font-size: 11.8px;
  line-height: 1.7;
}
.flower-layout-root .fl-method-block strong {
  color: var(--fl-text);
  font-weight: 680;
}
.flower-layout-root .fl-source {
  margin: 4px 2px 0;
  padding-top: 13px;
  border-top: 1px solid var(--fl-border);
  color: var(--fl-muted);
  font-size: 11.3px;
  line-height: 1.7;
}
.flower-layout-root .fl-source strong {
  color: var(--fl-text);
  font-weight: 650;
}
.flower-layout-root .fl-source a {
  color: var(--fl-brand);
  text-decoration: none;
}
.flower-layout-root .fl-source a:hover {
  text-decoration: underline;
}
.flower-layout-root .fl-loading-note {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  color: var(--fl-brand);
  font-size: 12px;
  line-height: 1.5;
}

/* \u2500\u2500 \u529F\u80FD\u9875\u7B7E\uFF1A\u81EA\u52A8\u6392\u9635 / \u624B\u52A8\u6446\u653E \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.flower-layout-root .fl-view-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
  max-width: 100%;
  margin-top: 16px;
  padding: 5px;
  border: 1px solid var(--fl-border);
  border-radius: 16px;
  background: color-mix(in srgb, var(--fl-surface-2) 72%, var(--fl-surface));
}
.flower-layout-root .fl-view-tab {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 13px;
  border: 1px solid transparent;
  border-radius: 11px;
  background: transparent;
  color: var(--fl-muted);
  text-align: left;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}
.flower-layout-root .fl-view-tab:hover {
  background: color-mix(in srgb, var(--fl-surface) 68%, transparent);
  color: var(--fl-text);
}
.flower-layout-root .fl-view-tab:focus-visible {
  outline: 2px solid var(--fl-brand);
  outline-offset: 2px;
}
.flower-layout-root .fl-view-tab.fl-view-tab-active {
  border-color: color-mix(in srgb, var(--fl-brand) 28%, var(--fl-border));
  background: var(--fl-surface);
  color: var(--fl-brand);
  box-shadow: 0 3px 10px color-mix(in srgb, var(--fl-text) 7%, transparent);
}
.flower-layout-root .fl-view-tab-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 29px;
  height: 29px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--fl-brand) 9%, var(--fl-surface));
  font-size: 16px;
  line-height: 1;
}
.flower-layout-root .fl-view-tab-active .fl-view-tab-icon {
  background: color-mix(in srgb, var(--fl-brand) 13%, var(--fl-surface));
}
.flower-layout-root .fl-view-tab-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.flower-layout-root .fl-view-tab-text strong {
  color: inherit;
  font-size: 13px;
  font-weight: 720;
  line-height: 1.4;
  white-space: nowrap;
}
.flower-layout-root .fl-view-tab-text small {
  color: var(--fl-muted);
  font-size: 10.8px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
}

/* \u2500\u2500 \u624B\u52A8\u6446\u653E\u9875 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.flower-layout-root .fl-manual-workspace {
  min-width: 0;
  margin-top: 16px;
}
.flower-layout-root .fl-manual-workspace > .fl-layout {
  margin-top: 12px;
}
.flower-layout-root .fl-scheme-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 9px 16px;
  padding: 10px 12px;
  border: 1px solid var(--fl-border);
  border-radius: 16px;
  background:
    linear-gradient(115deg, color-mix(in srgb, var(--fl-brand) 5%, var(--fl-surface)), var(--fl-surface) 48%),
    var(--fl-surface);
  box-shadow: 0 3px 12px color-mix(in srgb, var(--fl-text) 4%, transparent);
}
.flower-layout-root .fl-scheme-tabs {
  display: flex;
  flex: 1 1 100%;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 8px;
  min-width: 0;
}
.flower-layout-root .fl-scheme-tab-shell {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: stretch;
  min-height: 76px;
  overflow: hidden;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: color-mix(in srgb, var(--fl-surface-2) 62%, var(--fl-surface));
  transition: border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
}
.flower-layout-root .fl-scheme-tab-shell:hover {
  border-color: color-mix(in srgb, var(--fl-brand) 28%, var(--fl-border-strong));
  background: var(--fl-surface);
}
.flower-layout-root .fl-scheme-tab-shell.fl-scheme-tab-active {
  border-color: color-mix(in srgb, var(--fl-brand) 40%, var(--fl-border));
  background: linear-gradient(135deg, color-mix(in srgb, var(--fl-brand) 9%, var(--fl-surface)), var(--fl-surface) 72%);
  box-shadow: 0 3px 10px color-mix(in srgb, var(--fl-brand) 14%, transparent);
}
.flower-layout-root .fl-scheme-tab {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 6px;
  width: min(304px, calc(100vw - 72px));
  padding: 9px 12px 10px 14px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--fl-muted);
  text-align: left;
  cursor: pointer;
}
.flower-layout-root .fl-scheme-tab:hover {
  color: var(--fl-text);
}
.flower-layout-root .fl-scheme-tab-shell.fl-scheme-tab-active .fl-scheme-tab {
  color: var(--fl-brand);
}
.flower-layout-root .fl-scheme-tab:focus-visible,
.flower-layout-root .fl-scheme-close:focus-visible,
.flower-layout-root .fl-scheme-add:focus-visible {
  outline: 2px solid var(--fl-brand);
  outline-offset: -2px;
}
.flower-layout-root .fl-scheme-tab-name {
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 650;
  line-height: 1.35;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.flower-layout-root .fl-scheme-tab-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  width: 100%;
}
.flower-layout-root .fl-scheme-metric {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  min-width: 0;
  padding-left: 8px;
  border-left: 1px solid color-mix(in srgb, var(--fl-border-strong) 72%, transparent);
}
.flower-layout-root .fl-scheme-metric:first-child {
  padding-left: 0;
  border-left: 0;
}
.flower-layout-root .fl-scheme-metric-label {
  color: var(--fl-muted);
  font-size: 10.5px;
  font-weight: 630;
  line-height: 14px;
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.flower-layout-root .fl-scheme-metric-value {
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  color: inherit;
  font-size: 15px;
  font-weight: 780;
  line-height: 20px;
  letter-spacing: -0.01em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-scheme-metric-value small {
  color: var(--fl-muted);
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
}
.flower-layout-root .fl-scheme-tab-loading {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  color: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.35;
  white-space: nowrap;
}
.flower-layout-root .fl-scheme-close {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 29px;
  padding: 0;
  border: 0;
  border-left: 1px solid var(--fl-border);
  border-radius: 0;
  background: transparent;
  color: var(--fl-muted);
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.flower-layout-root .fl-scheme-close:hover {
  background: color-mix(in srgb, var(--fl-error) 9%, var(--fl-surface));
  color: var(--fl-error);
}
.flower-layout-root .fl-scheme-add {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 54px;
  padding: 0 15px;
  border: 1px dashed color-mix(in srgb, var(--fl-brand) 45%, var(--fl-border-strong));
  border-radius: 12px;
  background: color-mix(in srgb, var(--fl-brand) 5%, transparent);
  color: var(--fl-brand);
  font-size: 12.5px;
  font-weight: 720;
  line-height: 1.4;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}
.flower-layout-root .fl-scheme-add > span:first-child {
  font-size: 17px;
  font-weight: 500;
  line-height: 1;
}
.flower-layout-root .fl-scheme-add:hover:not(:disabled) {
  border-color: var(--fl-brand);
  background: color-mix(in srgb, var(--fl-brand) 10%, var(--fl-surface));
  box-shadow: 0 2px 8px color-mix(in srgb, var(--fl-brand) 13%, transparent);
}
.flower-layout-root .fl-scheme-add:disabled {
  border-color: var(--fl-border);
  background: var(--fl-surface-2);
  color: var(--fl-muted);
  cursor: not-allowed;
  opacity: 0.72;
}
.flower-layout-root .fl-scheme-hint {
  flex: 1 1 100%;
  color: var(--fl-muted);
  font-size: 11px;
  line-height: 1.6;
  text-align: left;
}
.flower-layout-root .fl-btn-soft {
  padding: 8px 11px;
  border-color: var(--fl-border-strong);
  border-radius: 10px;
  background: var(--fl-surface);
  color: var(--fl-text);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.4;
}
.flower-layout-root .fl-btn-soft:hover {
  border-color: color-mix(in srgb, var(--fl-brand) 42%, var(--fl-border-strong));
  background: color-mix(in srgb, var(--fl-brand) 5%, var(--fl-surface));
  color: var(--fl-brand);
}
.flower-layout-root .fl-brush-row {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.flower-layout-root .fl-brush {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  border: 1px solid var(--fl-border-strong);
  border-radius: 10px;
  background: var(--fl-surface);
  color: var(--fl-text);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.4;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}
.flower-layout-root .fl-brush:hover {
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-brush:focus-visible,
.flower-layout-root .fl-manual-cell:focus-visible {
  outline: 2px solid var(--fl-brand);
  outline-offset: 2px;
}
.flower-layout-root .fl-brush.fl-brush-active {
  border-color: var(--fl-brand);
  background: color-mix(in srgb, var(--fl-brand) 8%, var(--fl-surface));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fl-brand) 14%, transparent);
}
.flower-layout-root .fl-brush-b.fl-brush-active {
  border-color: var(--fl-warn);
  background: color-mix(in srgb, var(--fl-warn) 8%, var(--fl-surface));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fl-warn) 15%, transparent);
}
.flower-layout-root .fl-brush-eraser.fl-brush-active {
  border-color: var(--fl-idle);
  background: var(--fl-surface-2);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fl-idle) 16%, transparent);
}
.flower-layout-root .fl-brush-swatch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 15px;
  height: 15px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
}
.flower-layout-root .fl-brush-swatch-a {
  background: color-mix(in srgb, var(--fl-brand) 34%, var(--fl-surface));
  color: var(--fl-brand);
}
.flower-layout-root .fl-brush-swatch-b {
  background: color-mix(in srgb, var(--fl-warn) 32%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-brush-swatch-eraser {
  border: 1px dashed var(--fl-idle);
  color: var(--fl-muted);
}
.flower-layout-root .fl-manual-usage {
  margin: 10px 0 0;
  color: var(--fl-muted);
  font-size: 11.8px;
  line-height: 1.65;
}
.flower-layout-root .fl-manual-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 11px;
}
.flower-layout-root .fl-manual-counts {
  display: flex;
  flex-wrap: wrap;
  gap: 5px 12px;
  margin-top: 12px;
  padding: 9px 11px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: var(--fl-surface-2);
  color: var(--fl-muted);
  font-size: 11.8px;
  line-height: 1.6;
}
.flower-layout-root .fl-manual-counts > span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
.flower-layout-root .fl-manual-counts strong {
  color: var(--fl-text);
  font-weight: 750;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-count-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 1px;
  border-radius: 50%;
}
.flower-layout-root .fl-count-a { background: var(--fl-brand); }
.flower-layout-root .fl-count-b { background: var(--fl-warn); }
/* \u7ED9\u6BCF\u5F20\u6307\u6807\u5361\u7684\u8BF4\u660E\u9884\u7559\u4E24\u884C\u9AD8\u5EA6\uFF0C\u6570\u5B57\u53D8\u5316\u65F6\u4E0D\u4F1A\u8BA9\u4E0B\u65B9\u7530\u5757\u4E0A\u4E0B\u8DF3\u52A8\u3002 */
.flower-layout-root .fl-manual-results .fl-stat-sub {
  min-height: 3em;
}
.flower-layout-root .fl-manual-results .fl-mini-value {
  white-space: nowrap;
}
.flower-layout-root .fl-manual-grid {
  gap: 5px;
  padding: 12px;
  border-color: color-mix(in srgb, var(--fl-brand) 24%, var(--fl-border));
  background:
    linear-gradient(color-mix(in srgb, var(--fl-brand) 4%, transparent), transparent),
    var(--fl-surface-2);
}
.flower-layout-root .fl-manual-cell {
  padding: 2px;
  appearance: none;
  font-family: inherit;
  cursor: pointer;
  touch-action: none;
  transition: transform 0.1s ease, filter 0.1s ease, box-shadow 0.1s ease;
}
.flower-layout-root .fl-manual-cell:hover {
  filter: brightness(0.97);
  box-shadow: 0 2px 7px color-mix(in srgb, var(--fl-text) 10%, transparent);
}
.flower-layout-root .fl-manual-cell:active {
  transform: scale(0.94);
}
.flower-layout-root .fl-manual-board-card .fl-board-shell {
  max-width: 760px;
}
.flower-layout-root .fl-manual-board-note {
  margin: 9px 0 0;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.65;
}
.flower-layout-root .fl-manual-results .fl-hints-card {
  margin-top: 0;
}
.flower-layout-root .fl-manual-usage strong {
  color: var(--fl-text);
  font-weight: 680;
}
@media (max-width: 980px) {
  .flower-layout-root .fl-shell {
    padding: 18px 16px 40px;
  }
  .flower-layout-root .fl-hero {
    flex-direction: column;
    gap: 14px;
    padding: 21px 20px;
  }
  .flower-layout-root .fl-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 700px) {
  .flower-layout-root .fl-view-tabs {
    display: flex;
    width: 100%;
  }
  .flower-layout-root .fl-view-tab {
    flex: 1 1 230px;
  }
  .flower-layout-root .fl-view-tab-text strong,
  .flower-layout-root .fl-view-tab-text small {
    white-space: normal;
  }
}
@media (max-width: 700px) {
  .flower-layout-root .fl-method-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .flower-layout-root .fl-scheme-tabs {
    flex-basis: 100%;
  }
  .flower-layout-root .fl-scheme-hint {
    flex-basis: 100%;
    max-width: none;
    text-align: left;
  }
}
@media (max-width: 480px) {
  .flower-layout-root .fl-shell {
    padding: 12px 11px 32px;
  }
  .flower-layout-root .fl-hero {
    padding: 18px 16px;
    border-radius: 18px;
  }
  .flower-layout-root .fl-panel {
    padding: 16px;
  }
  .flower-layout-root .fl-stats {
    grid-template-columns: minmax(0, 1fr);
  }
  .flower-layout-root .fl-stat {
    min-height: 108px;
  }
  .flower-layout-root .fl-result-head {
    flex-direction: column;
    gap: 7px;
  }
  .flower-layout-root .fl-plan-pill {
    margin-top: 0;
  }
  .flower-layout-root .fl-board-card,
  .flower-layout-root .fl-hints-card {
    padding: 14px 13px 13px;
  }
  .flower-layout-root .fl-details summary {
    padding: 13px 14px;
  }
  .flower-layout-root .fl-details-body {
    padding: 0 14px 14px;
  }
  .flower-layout-root .fl-scheme-bar {
    padding: 9px;
  }
  .flower-layout-root .fl-scheme-add {
    flex: 1 1 145px;
  }
  .flower-layout-root .fl-scheme-tab {
    padding: 9px 8px 10px 10px;
  }
  .flower-layout-root .fl-scheme-metric {
    padding-left: 5px;
  }
  .flower-layout-root .fl-scheme-metric-label {
    font-size: 10px;
  }
  .flower-layout-root .fl-scheme-metric-value {
    font-size: 14px;
  }
  .flower-layout-root .fl-scheme-metric-value small {
    font-size: 9px;
  }
}
`;

  // src/manual.js
  var MANUAL_TRIALS = 3e3;
  var MANUAL_SEED = 20261225;
  var MANUAL_STORAGE_VERSION = 2;
  var MAX_MANUAL_SCHEMES = 12;
  var MANUAL_STORAGE_KEY = "dsh.@dsh-local/view-a365234a-188e-4ae6-bcc0-cdd98804c114.flower-layout.manual.v1";
  function clampInt(value, min, max, fallback) {
    const num = Number(value);
    if (!Number.isFinite(num)) return fallback;
    return Math.max(min, Math.min(max, Math.floor(num)));
  }
  function normalizeToken(token, selfing) {
    if (selfing) return token === 1 || token === 2 ? 1 : 0;
    return token === 1 || token === 2 ? token : 0;
  }
  function normalizeManualState(raw) {
    const recipe2 = getRecipe(raw && typeof raw === "object" ? raw.recipeId : void 0);
    const rows = clampInt(raw?.rows, MIN_DIMENSION, MAX_DIMENSION, 6);
    const cols = clampInt(raw?.cols, MIN_DIMENSION, MAX_DIMENSION, 6);
    const size = rows * cols;
    const sourceCells = Array.isArray(raw?.cells) ? raw.cells : [];
    const cells = new Array(size).fill(0);
    for (let index = 0; index < size && index < sourceCells.length; index++) {
      cells[index] = normalizeToken(sourceCells[index], recipe2.selfing);
    }
    return { recipeId: recipe2.id, rows, cols, cells };
  }
  function createEmptyManualState(recipeId = DEFAULT_RECIPE_ID, rows = 6, cols = 6) {
    return normalizeManualState({ recipeId, rows, cols, cells: [] });
  }
  function countManualCells(state) {
    const selfing = getRecipe(state.recipeId).selfing;
    let a = 0;
    let b = 0;
    for (const token of state.cells) {
      if (token === 1) a++;
      else if (token === 2) b++;
    }
    const parents = selfing ? a + b : a + b;
    return { a: selfing ? parents : a, b: selfing ? 0 : b, parents, empty: state.cells.length - parents, total: state.cells.length };
  }
  function paintManualCell(state, index, token) {
    if (!Number.isInteger(index) || index < 0 || index >= state.cells.length) return state;
    const nextToken = normalizeToken(token, getRecipe(state.recipeId).selfing);
    if (state.cells[index] === nextToken) return state;
    const cells = state.cells.slice();
    cells[index] = nextToken;
    return { ...state, cells };
  }
  function clearManualCells(state) {
    if (!state.cells.some((token) => token !== 0)) return state;
    return { ...state, cells: new Array(state.cells.length).fill(0) };
  }
  function changeManualRecipe(state, recipeId) {
    const recipe2 = getRecipe(recipeId);
    if (recipe2.id === state.recipeId) return state;
    const cells = recipe2.selfing ? state.cells.map((token) => token === 0 ? 0 : 1) : state.cells.slice();
    return { ...state, recipeId: recipe2.id, cells };
  }
  function resizeManualGrid(state, rows, cols) {
    const nextRows = clampInt(rows, MIN_DIMENSION, MAX_DIMENSION, state.rows);
    const nextCols = clampInt(cols, MIN_DIMENSION, MAX_DIMENSION, state.cols);
    if (nextRows === state.rows && nextCols === state.cols) return state;
    const selfing = getRecipe(state.recipeId).selfing;
    const cells = new Array(nextRows * nextCols).fill(0);
    const copyRows = Math.min(nextRows, state.rows);
    const copyCols = Math.min(nextCols, state.cols);
    for (let r = 0; r < copyRows; r++) {
      for (let c = 0; c < copyCols; c++) {
        cells[r * nextCols + c] = normalizeToken(state.cells[r * state.cols + c], selfing);
      }
    }
    return { ...state, rows: nextRows, cols: nextCols, cells };
  }
  function manualStateFromPlan(plan) {
    if (!plan || typeof plan !== "object") return createEmptyManualState();
    return normalizeManualState(plan);
  }
  function evaluateManualState(state, options = {}) {
    const normalized = normalizeManualState(state);
    const recipe2 = getRecipe(normalized.recipeId);
    const trials = clampInt(options.trials ?? MANUAL_TRIALS, 1, 1e5, MANUAL_TRIALS);
    const seed = Number.isFinite(Number(options.seed)) ? Math.floor(Number(options.seed)) : MANUAL_SEED;
    const metrics = evaluateMonteCarlo(
      normalized.rows,
      normalized.cols,
      normalized.cells,
      recipe2,
      trials,
      seed
    );
    const diagnostics = diagnoseLayout(
      normalized.rows,
      normalized.cols,
      normalized.cells,
      recipe2,
      metrics
    );
    return { ...normalized, recipe: recipe2, metrics, diagnostics };
  }
  function createManualWorkspace(initialManual = null) {
    return {
      activeId: 1,
      nextId: 2,
      schemes: [{ id: 1, manual: normalizeManualState(initialManual) }]
    };
  }
  function normalizeManualWorkspace(raw) {
    const source = Array.isArray(raw?.schemes) ? raw.schemes.slice(0, MAX_MANUAL_SCHEMES) : [];
    if (source.length === 0) return createManualWorkspace();
    const used = /* @__PURE__ */ new Set();
    const pending = [];
    for (const item of source) {
      const id = Number(item?.id);
      const validId = Number.isSafeInteger(id) && id > 0 && id <= 1e6 && !used.has(id);
      if (validId) used.add(id);
      pending.push({
        id: validId ? id : null,
        manual: normalizeManualState(item?.manual ?? item?.state ?? null)
      });
    }
    let candidate = 1;
    const schemes = pending.map((item) => {
      if (item.id !== null) return { id: item.id, manual: item.manual };
      while (used.has(candidate)) candidate++;
      const id = candidate;
      used.add(id);
      candidate++;
      return { id, manual: item.manual };
    });
    const maxId = Math.max(...schemes.map((item) => item.id));
    const rawNext = Number(raw?.nextId);
    const nextId = Number.isSafeInteger(rawNext) && rawNext > maxId && rawNext <= 1e6 ? rawNext : maxId + 1;
    const requestedActive = Number(raw?.activeId);
    const activeId = schemes.some((item) => item.id === requestedActive) ? requestedActive : schemes[0].id;
    return { activeId, nextId, schemes };
  }
  function updateActiveManualState(workspace, updater) {
    const index = workspace?.schemes?.findIndex((item) => item.id === workspace.activeId) ?? -1;
    if (index < 0) return workspace;
    const current = workspace.schemes[index].manual;
    const next = typeof updater === "function" ? updater(current) : updater;
    if (next === current) return workspace;
    const schemes = workspace.schemes.slice();
    schemes[index] = { ...schemes[index], manual: next };
    return { ...workspace, schemes };
  }
  function selectManualScheme(workspace, id) {
    if (!workspace?.schemes?.some((item) => item.id === id)) return workspace;
    if (workspace.activeId === id) return workspace;
    return { ...workspace, activeId: id };
  }
  function addBlankManualScheme(workspace, overrides = {}) {
    if (!workspace || !Array.isArray(workspace.schemes) || workspace.schemes.length === 0) {
      return createManualWorkspace();
    }
    if (workspace.schemes.length >= MAX_MANUAL_SCHEMES) return workspace;
    const active = workspace.schemes.find((item) => item.id === workspace.activeId) ?? workspace.schemes[0];
    const maxId = Math.max(...workspace.schemes.map((item) => Number(item.id) || 0));
    const id = Number.isSafeInteger(workspace.nextId) && workspace.nextId > maxId ? workspace.nextId : maxId + 1;
    const manual = createEmptyManualState(
      overrides.recipeId ?? active.manual.recipeId,
      overrides.rows ?? active.manual.rows,
      overrides.cols ?? active.manual.cols
    );
    return {
      ...workspace,
      activeId: id,
      nextId: id + 1,
      schemes: [...workspace.schemes, { id, manual }]
    };
  }
  function removeManualScheme(workspace, id) {
    if (!workspace || !Array.isArray(workspace.schemes) || workspace.schemes.length <= 1) return workspace;
    const index = workspace.schemes.findIndex((item) => item.id === id);
    if (index < 0) return workspace;
    const schemes = workspace.schemes.filter((item) => item.id !== id);
    const activeId = workspace.activeId === id ? schemes[Math.min(index, schemes.length - 1)].id : workspace.activeId;
    return { ...workspace, schemes, activeId };
  }

  // src/manual-page.jsx
  var DRAG_THRESHOLD_PX = 4;
  function computeSchemeResult(scheme, previous = null) {
    try {
      return {
        source: scheme.manual,
        result: evaluateManualState(scheme.manual, { trials: MANUAL_TRIALS, seed: MANUAL_SEED }),
        error: ""
      };
    } catch (reason) {
      return {
        source: scheme.manual,
        result: previous?.result ?? null,
        error: reason instanceof Error ? reason.message : String(reason)
      };
    }
  }
  function createManualPage(React, { fmt: fmt2, ciText: ciText2, filterRecipes: filterRecipes2 }) {
    const { useEffect, useMemo, useRef, useState } = React;
    function ManualPlacementPage({ workspace, setWorkspace, autoPlan }) {
      const activeScheme = workspace.schemes.find((item) => item.id === workspace.activeId) ?? workspace.schemes[0];
      const manual = activeScheme.manual;
      const activeId = activeScheme.id;
      const recipe2 = getRecipe(manual.recipeId);
      const [family, setFamily] = useState("\u5168\u90E8");
      const [quality, setQuality] = useState("\u5168\u90E8");
      const [brush, setBrush] = useState(1);
      const paintRef = useRef(null);
      const [results, setResults] = useState(() => {
        const initial = {};
        for (const scheme of workspace.schemes) {
          initial[scheme.id] = computeSchemeResult(scheme);
        }
        return initial;
      });
      const workspaceRef = useRef(workspace);
      workspaceRef.current = workspace;
      const activeEntry = results[activeId];
      const result = activeEntry?.result ?? null;
      const fresh = activeEntry?.source === manual && result !== null;
      const busy = !fresh;
      const error = activeEntry?.error ?? "";
      const filtered = useMemo(() => filterRecipes2(family, quality), [family, quality]);
      const recipeGroups = useMemo(
        () => Object.entries(FLOWER_NAMES).map(([flowerId, flowerName]) => ({
          flowerId,
          flowerName,
          items: filtered.filter((item) => item.flowerId === flowerId)
        })).filter((group) => group.items.length > 0),
        [filtered]
      );
      const counts = countManualCells(manual);
      const activeBrush = recipe2.selfing ? brush === 0 ? 0 : 1 : brush === 2 ? 2 : brush === 0 ? 0 : 1;
      useEffect(() => {
        const stale = workspace.schemes.filter((item) => results[item.id]?.source !== item.manual);
        if (stale.length === 0) return void 0;
        const immediate = stale.filter((item) => item.id !== activeId);
        if (immediate.length > 0) {
          setResults((previous) => {
            let changed = false;
            const next = { ...previous };
            for (const scheme of immediate) {
              if (previous[scheme.id]?.source === scheme.manual) continue;
              next[scheme.id] = computeSchemeResult(scheme, previous[scheme.id]);
              changed = true;
            }
            return changed ? next : previous;
          });
        }
        const pending = stale.find((item) => item.id === activeId);
        if (!pending) return void 0;
        const timer = setTimeout(
          () => setResults(
            (previous) => previous[pending.id]?.source === pending.manual ? previous : { ...previous, [pending.id]: computeSchemeResult(pending, previous[pending.id]) }
          ),
          120
        );
        return () => clearTimeout(timer);
      }, [workspace, results, activeId]);
      useEffect(() => {
        const stopPainting = () => {
          paintRef.current = null;
        };
        if (typeof window === "undefined" || typeof window.addEventListener !== "function") return void 0;
        window.addEventListener("pointerup", stopPainting);
        window.addEventListener("pointercancel", stopPainting);
        window.addEventListener("blur", stopPainting);
        return () => {
          window.removeEventListener("pointerup", stopPainting);
          window.removeEventListener("pointercancel", stopPainting);
          window.removeEventListener("blur", stopPainting);
        };
      }, []);
      function updateManual(updater) {
        setWorkspace((previous) => updateActiveManualState(previous, updater));
      }
      function paintCell(index, token) {
        updateManual((previous) => paintManualCell(previous, index, token));
      }
      function beginPaint(event, index) {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        paintRef.current = {
          token: activeBrush,
          pointerId: event.pointerId,
          x: Number.isFinite(event.clientX) ? event.clientX : 0,
          y: Number.isFinite(event.clientY) ? event.clientY : 0
        };
        paintCell(index, activeBrush);
      }
      function continuePaint(event, index) {
        const paint = paintRef.current;
        if (!paint) return;
        if (paint.pointerId !== void 0 && event.pointerId !== void 0 && paint.pointerId !== event.pointerId) return;
        const x = Number.isFinite(event.clientX) ? event.clientX : paint.x;
        const y = Number.isFinite(event.clientY) ? event.clientY : paint.y;
        if (Math.hypot(x - paint.x, y - paint.y) < DRAG_THRESHOLD_PX) return;
        paint.x = x;
        paint.y = y;
        paintCell(index, paint.token);
      }
      function activateCell(event, index) {
        if (event && event.detail > 0) return;
        paintCell(index, activeBrush);
      }
      function changeFamily(nextFamily) {
        let nextQuality = quality;
        if (nextFamily !== "\u5168\u90E8" && nextQuality !== "\u5168\u90E8" && !RECIPES.some((item) => item.flowerId === nextFamily && item.quality === nextQuality)) {
          nextQuality = "\u5168\u90E8";
        }
        const nextList = filterRecipes2(nextFamily, nextQuality);
        setFamily(nextFamily);
        setQuality(nextQuality);
        if (nextList.length > 0 && !nextList.some((item) => item.id === manual.recipeId)) {
          applyRecipe(nextList[0].id);
        }
      }
      function changeQuality(nextQuality) {
        let nextFamily = family;
        if (nextFamily !== "\u5168\u90E8" && nextQuality !== "\u5168\u90E8" && !RECIPES.some((item) => item.flowerId === nextFamily && item.quality === nextQuality)) {
          nextFamily = "\u5168\u90E8";
        }
        const nextList = filterRecipes2(nextFamily, nextQuality);
        setFamily(nextFamily);
        setQuality(nextQuality);
        if (nextList.length > 0 && !nextList.some((item) => item.id === manual.recipeId)) {
          applyRecipe(nextList[0].id);
        }
      }
      function applyRecipe(nextRecipeId) {
        updateManual((previous) => changeManualRecipe(previous, nextRecipeId));
        if (getRecipe(nextRecipeId).selfing) setBrush((previous) => previous === 2 ? 1 : previous);
      }
      function resize(rows, cols) {
        const nextRows = rows === void 0 ? manual.rows : rows;
        const nextCols = cols === void 0 ? manual.cols : cols;
        updateManual((previous) => resizeManualGrid(previous, nextRows, nextCols));
      }
      function loadAutoPlan() {
        setFamily("\u5168\u90E8");
        setQuality("\u5168\u90E8");
        setBrush(1);
        updateManual(() => manualStateFromPlan(autoPlan));
      }
      function syncViewTo(targetManual) {
        paintRef.current = null;
        if (!filterRecipes2(family, quality).some((item) => item.id === targetManual.recipeId)) {
          setFamily("\u5168\u90E8");
          setQuality("\u5168\u90E8");
        }
        if (getRecipe(targetManual.recipeId).selfing) setBrush((previous) => previous === 2 ? 1 : previous);
      }
      function switchScheme(id) {
        if (id === activeId) return;
        const target = workspace.schemes.find((item) => item.id === id);
        if (!target) return;
        paintRef.current = null;
        syncViewTo(target.manual);
        setWorkspace((previous) => selectManualScheme(previous, id));
      }
      function addScheme() {
        paintRef.current = null;
        const nextWorkspace = addBlankManualScheme(workspaceRef.current);
        if (nextWorkspace === workspaceRef.current) return;
        workspaceRef.current = nextWorkspace;
        const added = nextWorkspace.schemes[nextWorkspace.schemes.length - 1];
        setResults((previous) => ({ ...previous, [added.id]: computeSchemeResult(added) }));
        setWorkspace(nextWorkspace);
      }
      function closeScheme(id) {
        const nextWorkspace = removeManualScheme(workspace, id);
        if (nextWorkspace === workspace) return;
        paintRef.current = null;
        const nextActive = nextWorkspace.schemes.find((item) => item.id === nextWorkspace.activeId) ?? nextWorkspace.schemes[0];
        if (id === activeId) syncViewTo(nextActive.manual);
        setWorkspace(() => nextWorkspace);
        setResults((previous) => {
          if (!(id in previous)) return previous;
          const next = { ...previous };
          delete next[id];
          return next;
        });
      }
      if (!result) {
        return /* @__PURE__ */ React.createElement("div", { className: "fl-manual-workspace" }, /* @__PURE__ */ React.createElement("div", { className: "fl-layout fl-manual-layout" }, /* @__PURE__ */ React.createElement("aside", { className: "fl-panel", "aria-label": "\u624B\u52A8\u6446\u653E\u7684\u914D\u65B9\u3001\u7530\u5757\u4E0E\u753B\u7B14\u8BBE\u7F6E" }, /* @__PURE__ */ React.createElement("p", { className: "fl-save-note" }, "\u7530\u5757\u72B6\u6001\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5\u3002")), /* @__PURE__ */ React.createElement("main", { className: "fl-results fl-manual-results" }, /* @__PURE__ */ React.createElement("div", { className: "fl-alert fl-alert-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "!"), /* @__PURE__ */ React.createElement("span", null, "\u624B\u52A8\u6D4B\u7B97\u5931\u8D25\uFF1A", error || "\u6CA1\u6709\u53EF\u7528\u7684\u6D4B\u7B97\u7ED3\u679C")))));
      }
      const resultRecipe = result.recipe;
      const activeIndex = Math.max(0, workspace.schemes.findIndex((item) => item.id === activeId));
      const metrics = result.metrics;
      const targetCap = metrics.cap ?? resultRecipe.cap;
      const gridCols = manual.cols + 2;
      const boardMaxWidth = Math.min(760, Math.max(300, gridCols * 56));
      const nodes = [];
      for (let r = -1; r <= manual.rows; r++) {
        for (let c = -1; c <= manual.cols; c++) {
          const key = `${r}:${c}`;
          const outside = r < 0 || r >= manual.rows || c < 0 || c >= manual.cols;
          if (outside) {
            nodes.push(
              /* @__PURE__ */ React.createElement("div", { key, className: "fl-cell fl-cell-ring", "aria-hidden": "true" }, "\xB7")
            );
            continue;
          }
          const index = r * manual.cols + c;
          const token = manual.cells[index] | 0;
          const isB = token === 2 && !recipe2.selfing;
          const parent = isB ? recipe2.parentB : recipe2.parentA;
          const tokenClass = token === 0 ? "fl-cell-empty" : isB ? "fl-cell-b" : "fl-cell-a";
          const cellText = token === 0 ? "+" : recipe2.selfing ? `${recipe2.parentA.color}\uFF08\u540C\u8272\uFF09` : `${parent.color}\uFF08\u4EB2\u672C${isB ? "\u4E59" : "\u7532"}\uFF0C${parent.code}\uFF09`;
          nodes.push(
            /* @__PURE__ */ React.createElement(
              "button",
              {
                key,
                type: "button",
                className: `fl-cell ${tokenClass} fl-manual-cell`,
                "aria-label": `\u7B2C ${r + 1} \u884C\u7B2C ${c + 1} \u5217\uFF1A${token === 0 ? "\u7A7A\u5730" : cellText}`,
                title: token === 0 ? "\u7A7A\u5730\uFF1A\u70B9\u51FB\u6446\u653E\u5F53\u524D\u753B\u7B14\uFF1B\u53F3\u952E\u64E6\u9664" : `${cellText}\uFF1A\u70B9\u51FB\u6539\u653E\u5F53\u524D\u753B\u7B14\uFF1B\u53F3\u952E\u64E6\u9664`,
                onClick: (event) => activateCell(event, index),
                onPointerDown: (event) => beginPaint(event, index),
                onPointerEnter: (event) => continuePaint(event, index),
                onPointerMove: (event) => continuePaint(event, index),
                onContextMenu: (event) => {
                  event.preventDefault();
                  paintRef.current = null;
                  paintCell(index, 0);
                }
              },
              token === 0 ? "+" : recipe2.selfing ? /* @__PURE__ */ React.createElement("span", { className: "fl-plant-label" }, "\u540C\u8272") : /* @__PURE__ */ React.createElement("span", { className: "fl-plant-label" }, parent.color)
            )
          );
        }
      }
      const brushOptions = recipe2.selfing ? [{ token: 1, label: `${recipe2.parentA.color}\u4EB2\u672C \xB7 \u540C\u8272`, tone: "a" }] : [
        { token: 1, label: `${recipe2.parentA.color} \xB7 \u4EB2\u672C\u7532`, tone: "a" },
        { token: 2, label: `${recipe2.parentB.color} \xB7 \u4EB2\u672C\u4E59`, tone: "b" }
      ];
      return /* @__PURE__ */ React.createElement("div", { className: "fl-manual-workspace" }, /* @__PURE__ */ React.createElement("section", { className: "fl-scheme-bar", "aria-label": "\u624B\u52A8\u6446\u653E\u65B9\u6848\u9875\u7B7E" }, /* @__PURE__ */ React.createElement("div", { className: "fl-scheme-tabs", role: "tablist", "aria-label": "\u65B9\u6848\u5BF9\u6BD4\u9875\u7B7E" }, workspace.schemes.map((scheme, index) => {
        const selected = scheme.id === activeId;
        const entry = results[scheme.id];
        const ready = entry?.source === scheme.manual && entry?.result;
        const metrics2 = ready ? entry.result.metrics : null;
        const rate = metrics2 ? `${(metrics2.probAnyFlower * 100).toFixed(1)}%` : "\u8BA1\u7B97\u4E2D\u2026";
        const totalFlowers = metrics2 ? `${metrics2.parentCount}\u682A` : "\u2014";
        const targetRate = metrics2 ? `${(metrics2.probAtLeastOne * 100).toFixed(1)}%` : "\u2014";
        const utilizationValue = metrics2 && metrics2.parentCount > 0 ? (metrics2.probAnyFlower * 100 / metrics2.parentCount).toFixed(2) : "\u2014";
        const utilization = metrics2 && metrics2.parentCount > 0 ? `${utilizationValue}%/\u682A` : "\u2014";
        const schemeRecipe = getRecipe(scheme.manual.recipeId);
        const tabSummary = metrics2 ? `\u51FA\u82B1\u7387 ${rate}\uFF08\u5F53\u65E5\u81F3\u5C11\u843D 1 \u682A\u5B50\u4EE3\uFF0C\u76EE\u6807\u65B0\u8272\u6216\u590D\u5236\u82D7\uFF09\uFF1B\u82B1\u6735\u603B\u6570 ${totalFlowers}\uFF08\u7530\u5185\u4EB2\u672C\u603B\u682A\u6570\uFF0C\u7A7A\u4F4D\u4E0E\u5B50\u4EE3\u4E0D\u8BA1\uFF09\uFF1B\u76EE\u6807\u82B1\u7387 ${targetRate}\uFF08\u5F53\u65E5\u81F3\u5C11\u51FA 1 \u682A\u76EE\u6807\u65B0\u8272\uFF09\uFF1B\u5229\u7528\u7387 ${utilization}\uFF08\u51FA\u82B1\u7387\xF7\u82B1\u6735\u603B\u6570${metrics2.parentCount > 0 ? "\uFF0C\u6BCF\u682A\u4EB2\u672C\u5E73\u5747\u5BF9\u5E94\u7684\u51FA\u82B1\u7387\u767E\u5206\u70B9\uFF0C\u8D8A\u9AD8\u8D8A\u7701\u82B1" : "\uFF1B\u7A7A\u7530\u4E0D\u8BA1\u7B97"}\uFF09` : "\u65B9\u6848\u6307\u6807\u8BA1\u7B97\u4E2D";
        return /* @__PURE__ */ React.createElement(
          "div",
          {
            key: scheme.id,
            className: `fl-scheme-tab-shell${selected ? " fl-scheme-tab-active" : ""}`
          },
          /* @__PURE__ */ React.createElement(
            "button",
            {
              type: "button",
              role: "tab",
              id: `fl-scheme-tab-${scheme.id}`,
              className: "fl-scheme-tab",
              "aria-selected": selected,
              "aria-controls": "fl-scheme-panel",
              title: `\u65B9\u6848 ${index + 1}\uFF1A${schemeRecipe.flowerName} ${schemeRecipe.parentA.color}\xD7${schemeRecipe.parentB.color}\u2192${schemeRecipe.target.color}\uFF0C${scheme.manual.rows}\xD7${scheme.manual.cols}\uFF1B${tabSummary}`,
              onClick: () => switchScheme(scheme.id)
            },
            /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-tab-name" }, "\u65B9\u6848 ", index + 1),
            metrics2 ? /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-tab-metrics" }, /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-metric" }, /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-metric-label" }, "\u51FA\u82B1\u7387"), /* @__PURE__ */ React.createElement("strong", { className: "fl-scheme-metric-value" }, rate)), /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-metric" }, /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-metric-label" }, "\u82B1\u6735\u603B\u6570"), /* @__PURE__ */ React.createElement("strong", { className: "fl-scheme-metric-value" }, metrics2 ? metrics2.parentCount : "\u2014", metrics2 ? /* @__PURE__ */ React.createElement("small", null, "\u682A") : null)), /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-metric" }, /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-metric-label" }, "\u76EE\u6807\u82B1\u7387"), /* @__PURE__ */ React.createElement("strong", { className: "fl-scheme-metric-value" }, targetRate)), /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-metric" }, /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-metric-label" }, "\u5229\u7528\u7387"), /* @__PURE__ */ React.createElement("strong", { className: "fl-scheme-metric-value" }, utilizationValue, metrics2 && metrics2.parentCount > 0 ? /* @__PURE__ */ React.createElement("small", null, "%/\u682A") : null))) : /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-tab-loading" }, "\u8BA1\u7B97\u4E2D\u2026")
          ),
          workspace.schemes.length > 1 ? /* @__PURE__ */ React.createElement(
            "button",
            {
              type: "button",
              className: "fl-scheme-close",
              "aria-label": `\u5173\u95ED\u65B9\u6848 ${index + 1}`,
              title: `\u5173\u95ED\u65B9\u6848 ${index + 1}`,
              onClick: () => closeScheme(scheme.id)
            },
            "\xD7"
          ) : null
        );
      }), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "fl-scheme-add",
          disabled: workspace.schemes.length >= MAX_MANUAL_SCHEMES,
          title: workspace.schemes.length >= MAX_MANUAL_SCHEMES ? `\u6700\u591A\u540C\u65F6\u4FDD\u5B58 ${MAX_MANUAL_SCHEMES} \u4E2A\u65B9\u6848` : "\u4FDD\u7559\u5F53\u524D\u914D\u65B9\u4E0E\u7530\u5757\u884C\u5217\uFF0C\u65B0\u589E\u4E00\u5F20\u5168\u7A7A\u7684\u65B9\u6848\u9875\u7B7E",
          onClick: addScheme
        },
        /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\uFF0B"),
        /* @__PURE__ */ React.createElement("span", null, "\u65B0\u589E\u7A7A\u767D\u65B9\u6848")
      )), /* @__PURE__ */ React.createElement("span", { className: "fl-scheme-hint" }, "\u51FA\u82B1\u7387\uFF1D\u81F3\u5C11\u843D 1 \u682A\u5B50\u4EE3 \xB7 \u82B1\u6735\u603B\u6570\uFF1D\u7530\u5185\u4EB2\u672C\u603B\u682A\u6570 \xB7 \u76EE\u6807\u82B1\u7387\uFF1D\u81F3\u5C11\u51FA 1 \u682A\u76EE\u6807\u65B0\u8272 \xB7 \u5229\u7528\u7387\uFF1D\u51FA\u82B1\u7387\xF7\u82B1\u6735\u603B\u6570\uFF08\u8D8A\u9AD8\u8D8A\u7701\u82B1\uFF09 \xB7 \u6700\u591A", " ", MAX_MANUAL_SCHEMES, " \u4E2A\u65B9\u6848\uFF0C\u56FE\u7EB8\u4EC5\u5B58\u672C\u673A")), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "fl-layout fl-manual-layout",
          id: "fl-scheme-panel",
          role: "tabpanel",
          "aria-labelledby": `fl-scheme-tab-${activeId}`
        },
        /* @__PURE__ */ React.createElement("aside", { className: "fl-panel", "aria-label": "\u624B\u52A8\u6446\u653E\u7684\u914D\u65B9\u3001\u7530\u5757\u4E0E\u753B\u7B14\u8BBE\u7F6E" }, /* @__PURE__ */ React.createElement("section", { className: "fl-form-section" }, /* @__PURE__ */ React.createElement("div", { className: "fl-step-head" }, /* @__PURE__ */ React.createElement("span", { className: "fl-step-no" }, "01"), /* @__PURE__ */ React.createElement("h2", { className: "fl-step-title" }, "\u9009\u914D\u65B9\u4E0E\u76EE\u6807\u65B0\u82B1")), /* @__PURE__ */ React.createElement("div", { className: "fl-grid-2" }, /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u82B1\u7CFB\u7B5B\u9009"), /* @__PURE__ */ React.createElement(
          "select",
          {
            className: "fl-select",
            value: family,
            onChange: (event) => changeFamily(event.target.value),
            "aria-label": "\u624B\u52A8\u9875\u82B1\u7CFB\u7B5B\u9009"
          },
          /* @__PURE__ */ React.createElement("option", { value: "\u5168\u90E8" }, "\u5168\u90E8\u82B1\u7CFB\uFF0813\uFF09"),
          Object.entries(FLOWER_NAMES).map(([id, name]) => /* @__PURE__ */ React.createElement("option", { key: id, value: id }, name))
        )), /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u76EE\u6807\u54C1\u8D28"), /* @__PURE__ */ React.createElement(
          "select",
          {
            className: "fl-select",
            value: quality,
            onChange: (event) => changeQuality(event.target.value),
            "aria-label": "\u624B\u52A8\u9875\u76EE\u6807\u54C1\u8D28"
          },
          /* @__PURE__ */ React.createElement("option", { value: "\u5168\u90E8" }, "\u5168\u90E8\u54C1\u8D28"),
          /* @__PURE__ */ React.createElement("option", { value: "\u84DD" }, "\u84DD \xB7 \u65E5\u4E0A\u9650 10"),
          /* @__PURE__ */ React.createElement("option", { value: "\u7D2B" }, "\u7D2B \xB7 \u65E5\u4E0A\u9650 8"),
          /* @__PURE__ */ React.createElement("option", { value: "\u91D1" }, "\u91D1 \xB7 \u65E5\u4E0A\u9650 6")
        ))), /* @__PURE__ */ React.createElement("label", { className: "fl-field", style: { marginTop: "11px" } }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u793E\u533A\u914D\u65B9\uFF08\u5F53\u524D\u7B5B\u9009 ", filtered.length, " \u6761\uFF09"), /* @__PURE__ */ React.createElement(
          "select",
          {
            className: "fl-select",
            value: manual.recipeId,
            onChange: (event) => applyRecipe(event.target.value),
            "aria-label": "\u624B\u52A8\u9875\u793E\u533A\u914D\u65B9"
          },
          recipeGroups.map((group) => /* @__PURE__ */ React.createElement("optgroup", { key: group.flowerId, label: group.flowerName }, group.items.map((item) => /* @__PURE__ */ React.createElement("option", { key: item.id, value: item.id }, item.parentA.color, " \xD7 ", item.parentB.color, " \u2192 ", item.target.color, "\uFF08", item.quality, "\uFF09", item.selfing ? " \xB7 \u81EA\u4EA4" : ""))))
        )), /* @__PURE__ */ React.createElement("div", { className: "fl-recipe-preview" }, /* @__PURE__ */ React.createElement("div", { className: "fl-recipe-top" }, /* @__PURE__ */ React.createElement("span", { className: "fl-recipe-flower" }, recipe2.flowerName, /* @__PURE__ */ React.createElement("small", null, "\xB7 \u76EE\u6807\u65B0\u82B1")), /* @__PURE__ */ React.createElement("span", { className: "fl-quality-badge" }, "\u54C1\u8D28 \xB7 ", recipe2.quality, " \xB7 \u65E5\u4E0A\u9650 ", recipe2.cap)), /* @__PURE__ */ React.createElement("div", { className: "fl-formula", "aria-label": "\u914D\u65B9\u516C\u5F0F" }, /* @__PURE__ */ React.createElement("span", { className: "fl-token fl-token-a" }, recipe2.parentA.color, " ", recipe2.parentA.code), /* @__PURE__ */ React.createElement("span", { className: "fl-formula-arrow" }, "\xD7"), /* @__PURE__ */ React.createElement("span", { className: "fl-token fl-token-b" }, recipe2.parentB.color, " ", recipe2.parentB.code), /* @__PURE__ */ React.createElement("span", { className: "fl-formula-arrow" }, "\u2192"), /* @__PURE__ */ React.createElement("span", { className: "fl-token fl-token-target" }, recipe2.target.color, " ", recipe2.target.code)), /* @__PURE__ */ React.createElement("p", { className: "fl-formula-note" }, recipe2.selfing ? "\u81EA\u4EA4\u914D\u65B9\u9700\u8981\u4E24\u682A\u540C\u8272\u4EB2\u672C\u516B\u90BB\u57DF\u76F8\u90BB\uFF1B\u4E24\u682A\u90FD\u53EF\u88AB\u591A\u682A\u540C\u8272\u90BB\u82B1\u9010\u4E00\u8BD5\u914D\u3002" : "\u628A\u914D\u65B9\u9700\u8981\u7684\u4E24\u8272\u6309\u516B\u90BB\u57DF\uFF08\u542B\u659C\u89D2\uFF09\u76F8\u90BB\u6446\u653E\uFF0C\u5E76\u7559\u51FA\u53EF\u843D\u82D7\u7684\u7A7A\u4F4D\uFF1B\u540C\u8272\u4EB2\u672C\u53EF\u5171\u4EAB\u3002", "\u51FA\u82D7\u7387 7.41%\uFF0C\u51FA\u82D7\u540E 28.79% \u547D\u4E2D ", flowerLabel(recipe2.target), "\u3002"))), /* @__PURE__ */ React.createElement("section", { className: "fl-form-section" }, /* @__PURE__ */ React.createElement("div", { className: "fl-step-head" }, /* @__PURE__ */ React.createElement("span", { className: "fl-step-no" }, "02"), /* @__PURE__ */ React.createElement("h2", { className: "fl-step-title" }, "\u7530\u5757\u4E0E\u6446\u653E\u753B\u7B14")), /* @__PURE__ */ React.createElement("div", { className: "fl-grid-2" }, /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u7530\u5757\u884C\u6570\uFF08", MIN_DIMENSION, "\u2013", MAX_DIMENSION, "\uFF09"), /* @__PURE__ */ React.createElement(
          "input",
          {
            className: "fl-input",
            type: "number",
            inputMode: "numeric",
            min: MIN_DIMENSION,
            max: MAX_DIMENSION,
            step: "1",
            value: manual.rows,
            onChange: (event) => resize(Number(event.target.value), void 0)
          }
        )), /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u7530\u5757\u5217\u6570\uFF08", MIN_DIMENSION, "\u2013", MAX_DIMENSION, "\uFF09"), /* @__PURE__ */ React.createElement(
          "input",
          {
            className: "fl-input",
            type: "number",
            inputMode: "numeric",
            min: MIN_DIMENSION,
            max: MAX_DIMENSION,
            step: "1",
            value: manual.cols,
            onChange: (event) => resize(void 0, Number(event.target.value))
          }
        ))), /* @__PURE__ */ React.createElement("div", { className: "fl-field", style: { marginTop: "13px" } }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u5F53\u524D\u753B\u7B14\uFF08\u70B9\u51FB\u683C\u5B50\u6446\u653E\uFF0C\u6309\u4F4F\u62D6\u52A8\u53EF\u8FDE\u79CD\uFF09"), /* @__PURE__ */ React.createElement("div", { className: "fl-brush-row", role: "group", "aria-label": "\u6446\u653E\u753B\u7B14" }, brushOptions.map((option) => /* @__PURE__ */ React.createElement(
          "button",
          {
            key: option.token,
            type: "button",
            className: `fl-brush fl-brush-${option.tone}${activeBrush === option.token ? " fl-brush-active" : ""}`,
            "aria-pressed": activeBrush === option.token,
            onClick: () => setBrush(option.token)
          },
          /* @__PURE__ */ React.createElement("span", { className: `fl-brush-swatch fl-brush-swatch-${option.tone}` }),
          option.label
        )), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: `fl-brush fl-brush-eraser${activeBrush === 0 ? " fl-brush-active" : ""}`,
            "aria-pressed": activeBrush === 0,
            onClick: () => setBrush(0)
          },
          /* @__PURE__ */ React.createElement("span", { className: "fl-brush-swatch fl-brush-swatch-eraser" }, "\xD7"),
          "\u6A61\u76AE\u64E6"
        ))), /* @__PURE__ */ React.createElement("p", { className: "fl-manual-usage" }, "\u5DE6\u952E/\u8F7B\u70B9\uFF1A\u7528\u5F53\u524D\u753B\u7B14\u8986\u76D6\u8BE5\u683C\uFF1B\u6309\u4F4F\u62D6\u52A8\u53EF\u8FDE\u7EED\u6446\u653E\u3002\u53F3\u952E\uFF08\u6216\u9009\u6A61\u76AE\u64E6\uFF09\u6E05\u6389\u4E00\u683C\u3002\u6539\u884C\u5217\u4F1A\u4FDD\u7559\u5DE6\u4E0A\u89D2\u91CD\u53E0\u90E8\u5206\u3002"), /* @__PURE__ */ React.createElement("div", { className: "fl-manual-actions" }, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "fl-btn fl-btn-soft",
            onClick: () => updateManual((previous) => clearManualCells(previous))
          },
          "\u6E05\u7A7A\u7530\u5757"
        ), /* @__PURE__ */ React.createElement("button", { type: "button", className: "fl-btn fl-btn-soft", onClick: loadAutoPlan }, "\u8F7D\u5165\u5F53\u524D\u81EA\u52A8\u6392\u9635")), /* @__PURE__ */ React.createElement("div", { className: "fl-manual-counts", "aria-label": "\u624B\u52A8\u7530\u5757\u7EDF\u8BA1" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("i", { className: "fl-count-dot fl-count-a" }), recipe2.selfing ? /* @__PURE__ */ React.createElement(React.Fragment, null, "\u540C\u8272\u4EB2\u672C ", /* @__PURE__ */ React.createElement("strong", null, counts.parents), " \u682A") : /* @__PURE__ */ React.createElement(React.Fragment, null, recipe2.parentA.color, "\uFF08\u7532\uFF09", /* @__PURE__ */ React.createElement("strong", null, counts.a), " \u682A")), recipe2.selfing ? null : /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("i", { className: "fl-count-dot fl-count-b" }), recipe2.parentB.color, "\uFF08\u4E59\uFF09", /* @__PURE__ */ React.createElement("strong", null, counts.b), " \u682A"), /* @__PURE__ */ React.createElement("span", null, "\u7530\u5185\u7A7A\u4F4D ", /* @__PURE__ */ React.createElement("strong", null, counts.empty), " \u683C")), /* @__PURE__ */ React.createElement("p", { className: "fl-save-note" }, "\u624B\u52A8\u56FE\u7EB8\u4E0E\u5F53\u524D\u9875\u9762\u81EA\u52A8\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\uFF1B\u4E0D\u8054\u7F51\u3001\u4E0D\u4E0A\u4F20\u3002"))),
        /* @__PURE__ */ React.createElement("main", { className: "fl-results fl-manual-results", "aria-live": "polite", "aria-busy": busy }, error ? /* @__PURE__ */ React.createElement("div", { className: "fl-alert fl-alert-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "!"), /* @__PURE__ */ React.createElement("span", null, "\u624B\u52A8\u6D4B\u7B97\u5931\u8D25\uFF1A", error)) : null, /* @__PURE__ */ React.createElement("div", { className: "fl-result-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "fl-section-kicker" }, "MANUAL PLACEMENT \xB7 AUTO YIELD"), /* @__PURE__ */ React.createElement("h2", null, "\u624B\u52A8\u6446\u653E \xB7 \u51FA\u82B1\u7387\u6D4B\u7B97"), /* @__PURE__ */ React.createElement("p", { className: "fl-result-recipe" }, resultRecipe.flowerName, " \xB7 ", resultRecipe.parentA.color, " \xD7 ", resultRecipe.parentB.color, " \u2192", " ", resultRecipe.target.color, "\uFF08", resultRecipe.quality, "\uFF09 \xB7 \u65B9\u6848 ", activeIndex + 1, " \xB7 ", manual.rows, "\xD7", manual.cols, " \u624B\u52A8\u7530\u5757")), /* @__PURE__ */ React.createElement("span", { className: "fl-plan-pill fl-manual-status-pill", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React.createElement("span", { className: busy ? "fl-manual-status-copy is-hidden" : "fl-manual-status-copy" }, "\u505C\u624B\u81EA\u52A8\u91CD\u7B97 \xB7 \u975E\u5B98\u65B9\u4FDD\u5E95"), /* @__PURE__ */ React.createElement(
          "span",
          {
            className: busy ? "fl-manual-status-copy" : "fl-manual-status-copy is-hidden",
            "aria-hidden": !busy
          },
          /* @__PURE__ */ React.createElement("span", { className: "fl-spinner", "aria-hidden": "true" }),
          "\u6446\u653E\u5DF2\u53D8\u5316 \xB7 \u6B63\u5728\u91CD\u7B97\u2026"
        ))), /* @__PURE__ */ React.createElement("div", { className: "fl-stats" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat fl-stat-target" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat-label" }, /* @__PURE__ */ React.createElement("span", { className: "fl-stat-label-mark" }), "\u5F53\u65E5\u51FA\u82B1\u7387 \xB7 \u81F3\u5C11\u843D 1 \u682A\u5B50\u4EE3"), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-value" }, (metrics.probAnyFlower * 100).toFixed(1), /* @__PURE__ */ React.createElement("span", { className: "fl-stat-unit" }, "%")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-sub" }, "\u76EE\u6807\u65B0\u82B1\u6216\u590D\u5236\u82D7\u843D\u5730\u5747\u8BA1 \xB7 95% CI ", ciText2(metrics.anyFlowerCi95, 1, true), " \xB7 \u6A21\u62DF", " ", metrics.trials.toLocaleString("zh-CN"), " \u5929")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat-label" }, /* @__PURE__ */ React.createElement("span", { className: "fl-stat-label-mark" }), "\u81F3\u5C11\u51FA 1 \u682A\u76EE\u6807\u65B0\u82B1 \xB7\u300C", resultRecipe.target.color, "\u300D"), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-value" }, (metrics.probAtLeastOne * 100).toFixed(1), /* @__PURE__ */ React.createElement("span", { className: "fl-stat-unit" }, "%")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-sub" }, "\u53EA\u7B97\u547D\u4E2D\u76EE\u6807\u65B0\u8272\uFF0C\u4E0D\u628A\u590D\u5236\u4EB2\u672C\u7B97\u5165 \xB7 95% CI", " ", ciText2(metrics.atLeastOneCi95, 1, true))), /* @__PURE__ */ React.createElement("div", { className: "fl-stat" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat-label" }, /* @__PURE__ */ React.createElement("span", { className: "fl-stat-label-mark" }), "\u76EE\u6807\u65B0\u8272\u65E5\u5747\u4EA7\u91CF \xB7\u300C", resultRecipe.target.color, "\u300D"), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-value" }, fmt2(metrics.meanNew, 3), /* @__PURE__ */ React.createElement("span", { className: "fl-stat-unit" }, "\u682A/\u65E5")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-sub" }, "95% CI ", ciText2(metrics.newCi95, 3), " \xB7 ", resultRecipe.quality, "\u54C1\u8D28\u65E5\u4E0A\u9650 ", targetCap, " \u682A")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat-label" }, /* @__PURE__ */ React.createElement("span", { className: "fl-stat-label-mark" }), "\u65E5\u5747\u51FA\u82B1\u603B\u6570 \xB7 \u65B0\u8272 + \u590D\u5236\u82D7"), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-value" }, fmt2(metrics.meanFlowers, 2), /* @__PURE__ */ React.createElement("span", { className: "fl-stat-unit" }, "\u682A/\u65E5")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-sub" }, "\u76EE\u6807\u65B0\u8272 ", fmt2(metrics.meanNew, 2), " + \u590D\u5236\u82D7 ", fmt2(metrics.meanClones, 2), "\uFF1B\u89E6\u9876\u622A\u65AD\u4E0E\u65E0\u843D\u70B9\u4E0D\u8BA1"))), /* @__PURE__ */ React.createElement("div", { className: "fl-substats", "aria-label": "\u624B\u52A8\u6D4B\u7B97\u7EC6\u8282" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u6709\u6548\u8BD5\u914D\u5224\u5B9A \xB7 \u65E5\u5747"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, fmt2(metrics.meanChecks, 2), /* @__PURE__ */ React.createElement("small", null, "\u6B21/\u65E5"))), /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u590D\u5236\u82D7\u5747\u503C \xB7 \u4E0D\u5360\u65B0\u8272\u540D\u989D"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, fmt2(metrics.meanClones, 2), /* @__PURE__ */ React.createElement("small", null, "\u682A/\u65E5"))), /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u516B\u90BB\u57DF\u65E0\u7A7A\u5730 \xB7 \u672A\u80FD\u8D77\u624B"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, fmt2(metrics.meanNoRoom, 2), /* @__PURE__ */ React.createElement("small", null, "\u682A\u6B21/\u65E5"))), /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u65E0\u843D\u70B9\u635F\u5931 / \u89E6\u9876\u622A\u65AD"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, fmt2(metrics.meanSpaceBlocked, 2), /* @__PURE__ */ React.createElement("small", null, "/"), fmt2(metrics.meanCapBlocked, 2))), /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u89E6\u9876\u6982\u7387 \xB7 ", resultRecipe.quality, " ", targetCap, " \u682A"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, (metrics.capHitRate * 100).toFixed(1), /* @__PURE__ */ React.createElement("small", null, "%")))), /* @__PURE__ */ React.createElement("section", { className: "fl-card fl-board-card fl-manual-board-card", "aria-label": "\u624B\u52A8\u6446\u653E\u7530\u5757" }, /* @__PURE__ */ React.createElement("div", { className: "fl-card-head" }, /* @__PURE__ */ React.createElement("h3", { className: "fl-card-title" }, "\u70B9\u683C\u6446\u653E \xB7 \u4F60\u7684\u7530\u5730"), /* @__PURE__ */ React.createElement("span", { className: "fl-card-note" }, "\u5F53\u524D\u753B\u7B14\uFF1A", activeBrush === 0 ? "\u6A61\u76AE\u64E6" : activeBrush === 2 ? `${recipe2.parentB.color}\uFF08\u4EB2\u672C\u4E59\uFF09` : recipe2.selfing ? `${recipe2.parentA.color}\u4EB2\u672C\uFF08\u540C\u8272\uFF09` : `${recipe2.parentA.color}\uFF08\u4EB2\u672C\u7532\uFF09`, " ", "\xB7 \u7530\u5185 ", manual.rows, " \u884C \xD7 ", manual.cols, " \u5217 \xB7 \u5916\u5708\u4EC5\u793A\u610F\u843D\u82D7\u8303\u56F4")), /* @__PURE__ */ React.createElement("div", { className: "fl-board-shell", style: { maxWidth: `${boardMaxWidth}px` } }, /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "fl-grid fl-manual-grid",
            style: { "--fl-cols": gridCols },
            role: "group",
            "aria-label": `\u53EF\u7F16\u8F91\u624B\u52A8\u7530\u5757\uFF0C${manual.rows} \u884C ${manual.cols} \u5217\u3002\u5DF2\u6446 ${counts.parents} \u682A\u4EB2\u672C\uFF0C\u7530\u5185\u7A7A\u4F4D ${counts.empty} \u683C\u3002`
          },
          nodes
        )), /* @__PURE__ */ React.createElement("div", { className: "fl-legend" }, recipe2.selfing ? /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch fl-legend-a" }), recipe2.parentA.color, "\u4EB2\u672C\uFF08\u540C\u8272\u76F8\u90BB\u53EF\u8BD5\u914D\uFF09") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch fl-legend-a" }), "\u4EB2\u672C\u7532 ", recipe2.parentA.color, "\uFF08", recipe2.parentA.code, "\uFF09"), /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch fl-legend-b" }), "\u4EB2\u672C\u4E59 ", recipe2.parentB.color, "\uFF08", recipe2.parentB.code, "\uFF09")), /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch" }, "+"), "\u7A7A\u4F4D\uFF08\u53EF\u79CD\uFF0C\u4E5F\u53EF\u843D\u82D7\uFF09"), /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch fl-legend-ring" }, "\xB7"), "\u5916\u56F4\u843D\u82D7\u533A\uFF08\u65E0\u9700\u6446\u653E\uFF09")), /* @__PURE__ */ React.createElement("p", { className: "fl-manual-board-note" }, "\u201C\u51FA\u82B1\u7387\u201D\u6307\u6A21\u62DF\u5F53\u5929\u81F3\u5C11\u843D\u4E0B\u4E00\u682A\u5B50\u4EE3\u7684\u6982\u7387\uFF1B\u590D\u5236\u82D7\u4E5F\u7B97\u51FA\u82B1\uFF0C\u4F46\u53EA\u6709 28.79% \u7684\u51FA\u82D7\u547D\u4E2D\u76EE\u6807\u65B0\u8272\u3002 \u53EA\u6446\u4E00\u682A\u6216\u4E24\u8272\u4E0D\u76F8\u90BB\u65F6\u51FA\u82B1\u7387\u4E3A 0%\uFF1B\u56F4\u5F97\u592A\u6EE1\u4F1A\u8BA9\u4EB2\u672C\u516B\u90BB\u57DF\u6CA1\u6709\u7A7A\u5730\u800C\u65E0\u6CD5\u8D77\u624B\u3002")), /* @__PURE__ */ React.createElement("section", { className: "fl-card fl-hints-card", "aria-label": "\u624B\u52A8\u6446\u6CD5\u8BCA\u65AD" }, /* @__PURE__ */ React.createElement("div", { className: "fl-card-head" }, /* @__PURE__ */ React.createElement("h3", { className: "fl-card-title" }, "\u5F53\u524D\u6446\u6CD5\u7684\u81EA\u52A8\u8BCA\u65AD"), /* @__PURE__ */ React.createElement("span", { className: "fl-card-note" }, "\u4FEE\u6539\u540E\u7EA6 0.1 \u79D2\u81EA\u52A8\u91CD\u7B97\uFF0C\u65E0\u9700\u518D\u70B9\u201C\u8BA1\u7B97\u201D")), /* @__PURE__ */ React.createElement("ul", { className: "fl-hints" }, result.diagnostics.hints.map((hint, index) => /* @__PURE__ */ React.createElement("li", { key: index, className: `fl-hint fl-hint-${hint.kind}` }, /* @__PURE__ */ React.createElement("span", { className: "fl-hint-icon", "aria-hidden": "true" }, hint.kind === "warn" ? "!" : hint.kind === "good" ? "\u2713" : "i"), /* @__PURE__ */ React.createElement("span", null, hint.text))))), /* @__PURE__ */ React.createElement("details", { className: "fl-card fl-details" }, /* @__PURE__ */ React.createElement("summary", null, /* @__PURE__ */ React.createElement("span", null, "\u67E5\u770B\u624B\u52A8\u6D4B\u7B97\u53E3\u5F84"), /* @__PURE__ */ React.createElement("span", { className: "fl-details-chevron", "aria-hidden": "true" })), /* @__PURE__ */ React.createElement("div", { className: "fl-details-body" }, /* @__PURE__ */ React.createElement("div", { className: "fl-method-grid" }, /* @__PURE__ */ React.createElement("div", { className: "fl-method-block" }, /* @__PURE__ */ React.createElement("h4", null, "\u540C\u4E00\u5957 v2 \u89C4\u5219 \xB7 \u4E0D\u662F\u628A\u683C\u5B50\u4E24\u4E24\u914D\u5BF9"), /* @__PURE__ */ React.createElement("p", null, "\u6BCF\u682A\u4EB2\u672C\u968F\u673A\u53D1\u8D77\uFF0C\u516B\u90BB\u57DF\uFF08\u542B\u659C\u89D2\uFF09\u91CC\u6240\u6709\u4ECD\u53EF\u7528\u7684\u5408\u683C\u90BB\u82B1\u9010\u4E00\u65E0\u653E\u56DE\u8BD5\u914D\uFF1B\u5931\u8D25\u4E0D\u9501\u53CC\u65B9\uFF0C\u9996\u6B21\u51FA\u82D7\u624D\u540C\u65F6\u9501\u5B9A\u3002 \u56E0\u6B64\u4E00\u682A\u53EF\u4EE5\u88AB\u591A\u682A\u5F02\u8272\u90BB\u82B1\u5171\u4EAB\uFF0C\u4E03\u56F4\u4E00\u53EF\u4EE5\u5DE5\u4F5C\u3002\u6BCF\u682A\u53D1\u8D77\u65F6\u516B\u90BB\u57DF\u5FC5\u987B\u6709\u7A7A\u5730\uFF1B\u51FA\u82D7\u53EA\u770B\u53D1\u8D77\u682A\u5468\u56F4\uFF0C\u5148\u56DB\u4E2A\u6B63\u4EA4\u7A7A\u4F4D\uFF0C\u518D\u56DB\u89D2\u3002")), /* @__PURE__ */ React.createElement("div", { className: "fl-method-block" }, /* @__PURE__ */ React.createElement("h4", null, "\u51FA\u82B1\u7387\u4E0E\u76EE\u6807\u6982\u7387\u5206\u5F00\u770B"), /* @__PURE__ */ React.createElement("p", null, "\u6BCF\u6B21\u5BF9\u5408\u683C\u90BB\u82B1\u7684\u8BD5\u914D\u56FA\u5B9A\u51FA\u82D7\u7387 ", /* @__PURE__ */ React.createElement("strong", null, (MODEL.germination * 100).toFixed(2), "%"), "\uFF0C \u51FA\u82D7\u540E ", /* @__PURE__ */ React.createElement("strong", null, (MODEL.newGivenGermination * 100).toFixed(2), "%"), " \u547D\u4E2D\u76EE\u6807\u65B0\u8272\uFF0C\u5176\u4F59\u590D\u5236\u4EFB\u4E00\u4EB2\u672C\u3002 \u201C\u5F53\u65E5\u51FA\u82B1\u7387\u201D\u7EDF\u8BA1\u81F3\u5C11\u843D\u4E0B\u4E00\u682A\u65B0\u82B1\u6216\u590D\u5236\u82D7\uFF1B\u201C\u81F3\u5C11\u51FA\u76EE\u6807\u65B0\u82B1\u201D\u53EA\u7EDF\u8BA1\u547D\u4E2D\u76EE\u6807\u989C\u8272\uFF0C\u4E8C\u8005\u4E0D\u53EF\u6DF7\u4E3A\u4E00\u8C08\u3002")), /* @__PURE__ */ React.createElement("div", { className: "fl-method-block" }, /* @__PURE__ */ React.createElement("h4", null, "\u6A21\u62DF\u53E3\u5F84\u4E0E\u5C40\u9650"), /* @__PURE__ */ React.createElement("p", null, "\u6BCF\u6B21\u6539\u52A8\u540E\u4EE5\u56FA\u5B9A\u79CD\u5B50\u8FD0\u884C ", /* @__PURE__ */ React.createElement("strong", null, MANUAL_TRIALS.toLocaleString("zh-CN")), " \u5929\u5355\u65E5\u6279\u6B21\u8499\u7279\u5361\u6D1B\uFF08\u79CD\u5B50 ", MANUAL_SEED, "\uFF09\uFF0C \u5F53\u65E5\u5B50\u4EE3\u4E0D\u53C2\u52A0\u5F53\u65E5\u5224\u5B9A\uFF0C\u4E5F\u4E0D\u6EDA\u5165\u6B21\u65E5\u3002\u590D\u5236\u82D7\u5360\u683C\u4F46\u4E0D\u5360\u65B0\u8272\u65E5\u4E0A\u9650\uFF1B\u89E6\u9876\u4E0E\u65E0\u843D\u70B9\u4E0D\u8BA1\u4E3A\u51FA\u82B1\u3002 \u5916\u56F4\u89C6\u4E3A\u53EF\u843D\u82D7\u7684\u4E00\u5708\uFF1B\u672A\u8BA1\u5165\u5176\u4ED6\u7530\u5757\u5360\u7528\u7684\u8D26\u53F7\u54C1\u8D28\u540D\u989D\u3001\u4EB2\u672C\u9000\u5316\u4E0E\u957F\u671F\u6269\u7E41\u3002\u7ED3\u679C\u4E0D\u662F\u5B98\u65B9\u4FDD\u5E95\u3002"))))), /* @__PURE__ */ React.createElement("p", { className: "fl-source" }, /* @__PURE__ */ React.createElement("strong", null, "\u624B\u52A8\u9875\u8BF4\u660E\uFF1A"), "\u6BCF\u4E2A\u65B9\u6848\u9875\u7B7E\u5404\u81EA\u4FDD\u5B58\u914D\u65B9\u3001\u7530\u5757\u4E0E\u6446\u6CD5\uFF0C\u9875\u7B7E\u4E0A\u7684\u51FA\u82B1\u7387\u3001\u82B1\u6735\u603B\u6570\u3001\u76EE\u6807\u82B1\u7387\u4E0E\u5229\u7528\u7387\u968F\u6446\u6CD5\u66F4\u65B0\uFF0C\u65B9\u4FBF\u6BD4\u8F83\u4E0D\u540C\u65B9\u6848\u7684\u6548\u679C\u4E0E\u7701\u82B1\u7A0B\u5EA6\u3002 \u70B9\u201C\u65B0\u589E\u7A7A\u767D\u65B9\u6848\u201D\u4F1A\u590D\u5236\u5F53\u524D\u914D\u65B9\u548C\u884C\u5217\u5E76\u6E05\u7A7A\u5168\u90E8\u683C\u5B50\uFF1B\u5173\u95ED\u9875\u7B7E\u4F1A\u540C\u65F6\u79FB\u9664\u8BE5\u65B9\u6848\uFF0C\u9700\u8981\u4FDD\u7559\u7684\u6446\u6CD5\u8BF7\u4FDD\u6301\u9875\u7B7E\u5F00\u542F\u3002 \u60F3\u5FEB\u901F\u8D77\u6B65\uFF0C\u53EF\u70B9\u5DE6\u4FA7\u201C\u8F7D\u5165\u5F53\u524D\u81EA\u52A8\u6392\u9635\u201D\uFF0C\u518D\u62D6\u52A8\u6216\u70B9\u683C\u5FAE\u8C03\uFF0C\u53F3\u4FA7\u4F1A\u7ACB\u5373\u7ED9\u51FA\u65B0\u7684\u51FA\u82B1\u7387\u3002"))
      ));
    }
    return ManualPlacementPage;
  }

  // src/client.jsx
  var PACKAGE_NAME = "@dsh-local/view-a365234a-188e-4ae6-bcc0-cdd98804c114";
  var NS = "flower-layout";
  var PANEL_ID = `${PACKAGE_NAME}:panel`;
  var STORAGE_KEY = `dsh.${PACKAGE_NAME}.flower-layout.v1`;
  var FINAL_TRIALS = 3e3;
  var DEFAULT_INPUTS = Object.freeze({
    recipeId: DEFAULT_RECIPE_ID,
    stockA: 20,
    stockB: 20,
    rows: 6,
    cols: 6,
    unlimitedA: false,
    unlimitedB: false
  });
  function clampInt2(value, min, max, fallback) {
    const num = Number(value);
    if (!Number.isFinite(num)) return fallback;
    return Math.max(min, Math.min(max, Math.floor(num)));
  }
  function normalizeInputs(raw) {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_INPUTS };
    const recipe2 = getRecipe(raw.recipeId);
    return {
      recipeId: recipe2.id,
      stockA: clampInt2(raw.stockA, 0, 999, 20),
      stockB: clampInt2(raw.stockB, 0, 999, 20),
      rows: clampInt2(raw.rows, MIN_DIMENSION, MAX_DIMENSION, 6),
      cols: clampInt2(raw.cols, MIN_DIMENSION, MAX_DIMENSION, 6),
      unlimitedA: raw.unlimitedA === true,
      unlimitedB: raw.unlimitedB === true
    };
  }
  function calculatePlan(inputs) {
    const recipe2 = getRecipe(inputs.recipeId);
    const rows = clampInt2(inputs.rows, MIN_DIMENSION, MAX_DIMENSION, 6);
    const cols = clampInt2(inputs.cols, MIN_DIMENSION, MAX_DIMENSION, 6);
    const area = rows * cols;
    const unlimitedA = inputs.unlimitedA === true;
    const unlimitedB = !recipe2.selfing && inputs.unlimitedB === true;
    const plan = optimizeLayout({
      recipe: recipe2,
      rows,
      cols,
      stockA: unlimitedA ? area : clampInt2(inputs.stockA, 0, 999, 0),
      stockB: recipe2.selfing ? 0 : unlimitedB ? area : clampInt2(inputs.stockB, 0, 999, 0),
      finalTrials: FINAL_TRIALS
    });
    return { ...plan, unlimitedA, unlimitedB };
  }
  function isValidPlan(plan) {
    return Boolean(
      plan && plan.version === 2 && typeof plan.recipeId === "string" && RECIPES.some((item) => item.id === plan.recipeId) && Number.isInteger(plan.rows) && Number.isInteger(plan.cols) && plan.rows >= MIN_DIMENSION && plan.rows <= MAX_DIMENSION && plan.cols >= MIN_DIMENSION && plan.cols <= MAX_DIMENSION && Array.isArray(plan.cells) && plan.cells.length === plan.rows * plan.cols && typeof plan.pairCount === "number" && plan.metrics && typeof plan.metrics.meanNew === "number" && typeof plan.metrics.meanChecks === "number" && typeof plan.metrics.probAtLeastOne === "number" && (plan.unlimitedA === void 0 || typeof plan.unlimitedA === "boolean") && (plan.unlimitedB === void 0 || typeof plan.unlimitedB === "boolean") && plan.diagnostics && Array.isArray(plan.diagnostics.hints) && plan.search && typeof plan.search === "object"
    );
  }
  function loadInitialState() {
    let parsed = null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) parsed = JSON.parse(raw);
    } catch {
      parsed = null;
    }
    const inputs = parsed && parsed.v === 1 && parsed.inputs ? normalizeInputs(parsed.inputs) : { ...DEFAULT_INPUTS };
    if (parsed && parsed.v === 1 && isValidPlan(parsed.plan)) {
      return { inputs, plan: parsed.plan };
    }
    return { inputs, plan: calculatePlan(inputs) };
  }
  function loadManualPageState() {
    let parsed = null;
    try {
      const raw = window.localStorage.getItem(MANUAL_STORAGE_KEY);
      if (raw) parsed = JSON.parse(raw);
    } catch {
      parsed = null;
    }
    const saved = parsed && (parsed.v === MANUAL_STORAGE_VERSION || parsed.v === 1) ? parsed : null;
    const workspace = saved?.v === MANUAL_STORAGE_VERSION ? normalizeManualWorkspace(saved.workspace) : createManualWorkspace(saved?.v === 1 ? saved.manual : null);
    return {
      view: saved && saved.view === "manual" ? "manual" : "auto",
      workspace
    };
  }
  function sameInputsAsPlan(plan, inputs, recipe2) {
    const area = plan.rows * plan.cols;
    const unlimitedA = inputs.unlimitedA === true;
    const unlimitedB = !recipe2.selfing && inputs.unlimitedB === true;
    return plan.recipeId === inputs.recipeId && plan.rows === inputs.rows && plan.cols === inputs.cols && plan.stockA === (unlimitedA ? area : inputs.stockA) && plan.stockB === (recipe2.selfing ? 0 : unlimitedB ? area : inputs.stockB) && Boolean(plan.unlimitedA) === unlimitedA && Boolean(plan.unlimitedB) === unlimitedB;
  }
  function filterRecipes(family, quality) {
    return RECIPES.filter(
      (item) => (family === "\u5168\u90E8" || item.flowerId === family) && (quality === "\u5168\u90E8" || item.quality === quality)
    );
  }
  function describePlanInputs(plan, recipe2) {
    const stock = recipe2.selfing ? `\u4EB2\u672C ${plan.unlimitedA ? "\u4E0D\u9650" : `${plan.stockA} \u682A`}` : `\u7532 ${plan.unlimitedA ? "\u4E0D\u9650" : `${plan.stockA} \u682A`} / \u4E59 ${plan.unlimitedB ? "\u4E0D\u9650" : `${plan.stockB} \u682A`}`;
    return `${recipe2.flowerName} \xB7 ${recipe2.parentA.color} \xD7 ${recipe2.parentB.color} \u2192 ${recipe2.target.color}\uFF08${recipe2.quality}\uFF09 \xB7 ${plan.rows}\xD7${plan.cols} \xB7 ${stock}`;
  }
  function fmt(value, digits = 2) {
    const num = Number(value) || 0;
    return num.toFixed(digits);
  }
  function ciText(ci, digits = 2, asPercent = false) {
    if (!Array.isArray(ci) || ci.length < 2) return "\u2014";
    const low = Math.max(0, Number(ci[0]) || 0);
    const high = Math.max(low, Number(ci[1]) || 0);
    if (asPercent) return `${(low * 100).toFixed(digits)}%\u2013${(high * 100).toFixed(digits)}%`;
    return `${low.toFixed(digits)}\u2013${high.toFixed(digits)}`;
  }
  function createRuntime(React) {
    const { useEffect, useMemo, useRef, useState } = React;
    const ManualPlacementPage = createManualPage(React, { fmt, ciText, filterRecipes });
    function FlowerPanelIcon({ size = 20 }) {
      return /* @__PURE__ */ React.createElement(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 36 36",
          fill: "none",
          "aria-hidden": "true",
          style: { display: "block", overflow: "visible" }
        },
        /* @__PURE__ */ React.createElement("g", { fill: "currentColor" }, /* @__PURE__ */ React.createElement("ellipse", { cx: "18", cy: "8.2", rx: "4.4", ry: "6.1", opacity: ".92" }), /* @__PURE__ */ React.createElement("ellipse", { cx: "18", cy: "27.8", rx: "4.4", ry: "6.1", opacity: ".92" }), /* @__PURE__ */ React.createElement("ellipse", { cx: "8.2", cy: "18", rx: "6.1", ry: "4.4", opacity: ".92" }), /* @__PURE__ */ React.createElement("ellipse", { cx: "27.8", cy: "18", rx: "6.1", ry: "4.4", opacity: ".92" }), /* @__PURE__ */ React.createElement("ellipse", { cx: "11.1", cy: "11.1", rx: "4.6", ry: "3.7", transform: "rotate(45 11.1 11.1)", opacity: ".72" }), /* @__PURE__ */ React.createElement("ellipse", { cx: "24.9", cy: "11.1", rx: "4.6", ry: "3.7", transform: "rotate(-45 24.9 11.1)", opacity: ".72" }), /* @__PURE__ */ React.createElement("ellipse", { cx: "11.1", cy: "24.9", rx: "4.6", ry: "3.7", transform: "rotate(-45 11.1 24.9)", opacity: ".72" }), /* @__PURE__ */ React.createElement("ellipse", { cx: "24.9", cy: "24.9", rx: "4.6", ry: "3.7", transform: "rotate(45 24.9 24.9)", opacity: ".72" })),
        /* @__PURE__ */ React.createElement("circle", { cx: "18", cy: "18", r: "5.2", fill: "currentColor", opacity: ".52" }),
        /* @__PURE__ */ React.createElement("circle", { cx: "18", cy: "18", r: "2.5", fill: "currentColor" })
      );
    }
    function BotanyBoard({ plan, recipe: recipe2 }) {
      const { rows, cols, cells, metrics } = plan;
      const gridCols = cols + 2;
      const maxWidth = Math.min(620, Math.max(252, gridCols * 56));
      const nodes = [];
      for (let r = -1; r <= rows; r++) {
        for (let c = -1; c <= cols; c++) {
          const key = `${r}:${c}`;
          const outside = r < 0 || r >= rows || c < 0 || c >= cols;
          if (outside) {
            nodes.push(
              /* @__PURE__ */ React.createElement("div", { key, className: "fl-cell fl-cell-ring", title: "\u5916\u56F4\u843D\u82D7\u683C\uFF08\u4E0D\u5360\u7530\u5185\u884C\u5217\uFF09" }, "\xB7")
            );
            continue;
          }
          const token = cells[r * cols + c];
          if (!token) {
            nodes.push(
              /* @__PURE__ */ React.createElement("div", { key, className: "fl-cell fl-cell-empty", title: "\u7530\u5185\u7A7A\u4F4D\uFF0C\u53EF\u843D\u82D7" }, "+")
            );
            continue;
          }
          const isB = token === 2 && !recipe2.selfing;
          const parent = isB ? recipe2.parentB : recipe2.parentA;
          const who = recipe2.selfing ? "\u4EB2\u672C\uFF08\u81EA\u4EA4\uFF09" : isB ? "\u4EB2\u672C\u4E59" : "\u4EB2\u672C\u7532";
          nodes.push(
            /* @__PURE__ */ React.createElement(
              "div",
              {
                key,
                className: `fl-cell ${isB ? "fl-cell-b" : "fl-cell-a"}`,
                title: `${who} \xB7 ${parent.color}\uFF08${parent.code}\uFF09`
              },
              /* @__PURE__ */ React.createElement("span", { className: "fl-plant-label" }, parent.color)
            )
          );
        }
      }
      const emptyInside = rows * cols - metrics.parentCount;
      const parentPart = recipe2.selfing ? `${recipe2.parentA.color}\u4EB2\u672C ${plan.usedA} \u682A` : `${recipe2.parentA.color}\u4EB2\u672C\u7532 ${plan.usedA} \u682A\u3001${recipe2.parentB.color}\u4EB2\u672C\u4E59 ${plan.usedB} \u682A`;
      return /* @__PURE__ */ React.createElement("section", { className: "fl-card fl-board-card", "aria-label": "\u7530\u5730\u6392\u5E03\u56FE" }, /* @__PURE__ */ React.createElement("div", { className: "fl-card-head" }, /* @__PURE__ */ React.createElement("h3", { className: "fl-card-title" }, "\u7530\u5730\u683C\u5B50\u7684\u6392\u5E03\u56FE"), /* @__PURE__ */ React.createElement("span", { className: "fl-card-note" }, "\u7530\u5185 ", rows, " \u884C \xD7 ", cols, " \u5217 \xB7 \u5916\u5708\u865A\u7EBF\u4E3A\u53EF\u843D\u82D7\u7684\u5916\u56F4")), /* @__PURE__ */ React.createElement("div", { className: "fl-board-shell", style: { maxWidth: `${maxWidth}px` } }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "fl-grid",
          style: { "--fl-cols": gridCols },
          role: "img",
          "aria-label": `${rows} \u884C ${cols} \u5217\u7530\u5757\uFF0C\u5916\u52A0\u4E00\u5708\u5916\u56F4\u843D\u82D7\u683C\u3002${parentPart}\u3002\u7530\u5185\u7A7A\u4F4D ${emptyInside} \u683C\uFF0C\u5916\u56F4 ${2 * rows + 2 * cols + 4} \u683C\u3002`
        },
        nodes
      )), /* @__PURE__ */ React.createElement("div", { className: "fl-legend" }, recipe2.selfing ? /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch fl-legend-a" }), "\u4EB2\u672C ", recipe2.parentA.color, "\uFF08\u540C\u8272\u76F8\u90BB\u5373\u53EF\u8BD5\u914D\uFF09") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch fl-legend-a" }), "\u4EB2\u672C\u7532 ", recipe2.parentA.color, "\uFF08", recipe2.parentA.code, "\uFF09"), /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch fl-legend-b" }), "\u4EB2\u672C\u4E59 ", recipe2.parentB.color, "\uFF08", recipe2.parentB.code, "\uFF09")), /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch" }, "+"), "\u7530\u5185\u7A7A\u4F4D"), /* @__PURE__ */ React.createElement("span", { className: "fl-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: "fl-legend-swatch fl-legend-ring" }, "\xB7"), "\u5916\u56F4\u843D\u82D7\u683C")));
    }
    function FlowerLayoutPage({ closePanel }) {
      const initialRef = useRef(null);
      if (initialRef.current === null) initialRef.current = loadInitialState();
      const manualPageRef = useRef(null);
      if (manualPageRef.current === null) manualPageRef.current = loadManualPageState();
      const [inputs, setInputs] = useState(initialRef.current.inputs);
      const [plan, setPlan] = useState(initialRef.current.plan);
      const [view, setView] = useState(manualPageRef.current.view);
      const [workspace, setWorkspace] = useState(manualPageRef.current.workspace);
      const [family, setFamily] = useState("\u5168\u90E8");
      const [quality, setQuality] = useState("\u5168\u90E8");
      const [busy, setBusy] = useState(false);
      const [error, setError] = useState("");
      const timerRef = useRef(null);
      useEffect(() => {
        return () => {
          if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
          }
        };
      }, []);
      useEffect(() => {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, inputs, plan }));
        } catch {
        }
      }, [inputs, plan]);
      useEffect(() => {
        try {
          window.localStorage.setItem(MANUAL_STORAGE_KEY, JSON.stringify({ v: MANUAL_STORAGE_VERSION, view, workspace }));
        } catch {
        }
      }, [view, workspace]);
      const recipe2 = getRecipe(inputs.recipeId);
      const planRecipe = getRecipe(plan.recipeId);
      const dirty = !sameInputsAsPlan(plan, inputs, recipe2);
      const fieldArea = inputs.rows * inputs.cols;
      const unlimitedA = inputs.unlimitedA === true;
      const unlimitedB = !recipe2.selfing && inputs.unlimitedB === true;
      const usableA = unlimitedA ? fieldArea : Math.min(inputs.stockA, fieldArea);
      const usableB = recipe2.selfing ? 0 : unlimitedB ? fieldArea : Math.min(inputs.stockB, fieldArea);
      const stockEnough = recipe2.selfing ? usableA >= 2 : usableA >= 1 && usableB >= 1;
      const filtered = useMemo(() => filterRecipes(family, quality), [family, quality]);
      const recipeGroups = useMemo(() => {
        return Object.entries(FLOWER_NAMES).map(([flowerId, flowerName]) => ({
          flowerId,
          flowerName,
          items: filtered.filter((item) => item.flowerId === flowerId)
        })).filter((group) => group.items.length > 0);
      }, [filtered]);
      function changeFamily(nextFamily) {
        let nextQuality = quality;
        if (nextFamily !== "\u5168\u90E8" && nextQuality !== "\u5168\u90E8" && !RECIPES.some((item) => item.flowerId === nextFamily && item.quality === nextQuality)) {
          nextQuality = "\u5168\u90E8";
        }
        const nextList = filterRecipes(nextFamily, nextQuality);
        setFamily(nextFamily);
        setQuality(nextQuality);
        if (nextList.length > 0 && !nextList.some((item) => item.id === inputs.recipeId)) {
          setInputs((prev) => ({ ...prev, recipeId: nextList[0].id }));
        }
      }
      function changeQuality(nextQuality) {
        let nextFamily = family;
        if (nextFamily !== "\u5168\u90E8" && nextQuality !== "\u5168\u90E8" && !RECIPES.some((item) => item.flowerId === nextFamily && item.quality === nextQuality)) {
          nextFamily = "\u5168\u90E8";
        }
        const nextList = filterRecipes(nextFamily, nextQuality);
        setFamily(nextFamily);
        setQuality(nextQuality);
        if (nextList.length > 0 && !nextList.some((item) => item.id === inputs.recipeId)) {
          setInputs((prev) => ({ ...prev, recipeId: nextList[0].id }));
        }
      }
      function changeNumber(key, min, max) {
        return (event) => {
          const raw = event.target.value;
          const nextValue = raw === "" ? min : clampInt2(raw, min, max, min);
          setInputs((prev) => ({ ...prev, [key]: nextValue }));
        };
      }
      function handleCompute() {
        if (busy) return;
        setBusy(true);
        setError("");
        const snapshot = {
          recipeId: recipe2.id,
          stockA: clampInt2(inputs.stockA, 0, 999, 0),
          stockB: recipe2.selfing ? 0 : clampInt2(inputs.stockB, 0, 999, 0),
          rows: clampInt2(inputs.rows, MIN_DIMENSION, MAX_DIMENSION, 6),
          cols: clampInt2(inputs.cols, MIN_DIMENSION, MAX_DIMENSION, 6),
          unlimitedA: inputs.unlimitedA === true,
          unlimitedB: !recipe2.selfing && inputs.unlimitedB === true
        };
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          timerRef.current = null;
          try {
            const nextPlan = calculatePlan(snapshot);
            setPlan(nextPlan);
          } catch (reason) {
            setError(reason instanceof Error ? reason.message : String(reason));
          } finally {
            setBusy(false);
          }
        }, 40);
      }
      const metrics = plan.metrics;
      const diagnostics = plan.diagnostics;
      const search = plan.search;
      const targetCap = metrics.cap ?? planRecipe.cap;
      const planUnlimitedA = plan.unlimitedA === true;
      const planUnlimitedB = !planRecipe.selfing && plan.unlimitedB === true;
      const reserveA = planUnlimitedA ? 0 : Math.max(0, plan.stockA - plan.usedA);
      const reserveB = planRecipe.selfing || planUnlimitedB ? 0 : Math.max(0, plan.stockB - plan.usedB);
      const parentUsedText = planRecipe.selfing ? `\u4EB2\u672C ${plan.usedA} \u682A${planUnlimitedA ? " \xB7 \u5E93\u5B58\u4E0D\u9650" : ""}` : `\u7532 ${plan.usedA} \u682A${planUnlimitedA ? "\uFF08\u4E0D\u9650\uFF09" : ""} \xB7 \u4E59 ${plan.usedB} \u682A${planUnlimitedB ? "\uFF08\u4E0D\u9650\uFF09" : ""}`;
      const reserveParts = [];
      if (!planUnlimitedA && reserveA > 0) reserveParts.push(`\u7532 ${reserveA} \u682A`);
      if (!planRecipe.selfing && !planUnlimitedB && reserveB > 0) reserveParts.push(`\u4E59 ${reserveB} \u682A`);
      const parentReserveText = planUnlimitedA || planUnlimitedB ? `${reserveParts.length > 0 ? `\u9650\u91CF\u5E93\u5B58\u7559\u7530\u5916 ${reserveParts.join(" \xB7 ")}\uFF1B` : ""}\u4E0D\u9650\u53D6\u7528\uFF0C\u4E0D\u5F3A\u5236\u628A\u5E93\u5B58\u6216\u5730\u5757\u79CD\u6EE1` : reserveParts.length > 0 ? planRecipe.selfing ? `\u5E93\u5B58\u7559\u7530\u5916 ${reserveA} \u682A\uFF08\u6CA1\u6709\u5408\u683C\u90BB\u63A5\u7684\u5E93\u5B58\u4E0D\u786C\u585E\uFF09` : `\u5E93\u5B58\u7559\u7530\u5916 ${reserveA + reserveB} \u682A\uFF08\u7532 ${reserveA} \xB7 \u4E59 ${reserveB}\uFF1B\u6CA1\u6709\u5408\u683C\u90BB\u63A5\u7684\u5E93\u5B58\u4E0D\u786C\u585E\uFF09` : "\u53EF\u7528\u5E93\u5B58\u5747\u5DF2\u4E0A\u7530";
      const finalTrialsLabel = (search.finalTrials || metrics.trials || FINAL_TRIALS).toLocaleString("zh-CN");
      const finalistsEvaluated = search.finalistsEvaluated;
      return /* @__PURE__ */ React.createElement("div", { className: "flower-layout-root", "aria-busy": busy }, /* @__PURE__ */ React.createElement("style", null, STYLES), /* @__PURE__ */ React.createElement("div", { className: "fl-shell" }, /* @__PURE__ */ React.createElement("header", { className: "fl-hero" }, /* @__PURE__ */ React.createElement("div", { className: "fl-hero-main" }, /* @__PURE__ */ React.createElement("div", { className: "fl-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "fl-eyebrow-dot" }), "\u661F\u5E03\u8C37\u5730 \xB7 \u793E\u533A\u7814\u7A76\u5DE5\u5177"), /* @__PURE__ */ React.createElement("h1", null, "\u9C9C\u82B1\u6742\u4EA4\u6392\u9635\u8BA1\u7B97\u5668"), /* @__PURE__ */ React.createElement("p", null, "\u9009\u76EE\u6807\u82B1\u8272\u4E0E\u914D\u65B9\uFF0C\u586B\u73B0\u6709\u4EB2\u672C\u6570\u91CF\u548C\u5730\u5757\u884C\u5217\uFF0C\u7528\u793E\u533A\u7ECF\u9A8C\u6A21\u578B\u627E\u4E00\u6761\u66F4\u7701\u843D\u70B9\u3001\u66F4\u9AD8\u671F\u671B\u4EA7\u91CF\u7684\u6392\u6CD5\uFF1B\u4E5F\u53EF\u4EE5\u5207\u5230\u300C\u624B\u52A8\u6446\u653E\u300D\uFF0C\u81EA\u5DF1\u753B\u7530\u5757\u5E76\u5373\u65F6\u6D4B\u7B97\u51FA\u82B1\u7387\u3002\u7ED3\u679C\u5728\u672C\u673A\u8BA1\u7B97\u4E0E\u4FDD\u5B58\u3002"), /* @__PURE__ */ React.createElement("div", { className: "fl-hero-badges" }, /* @__PURE__ */ React.createElement("span", { className: "fl-hero-badge" }, "48 \u6761\u793E\u533A\u914D\u65B9"), /* @__PURE__ */ React.createElement("span", { className: "fl-hero-badge" }, "\u5C40\u90E8\u641C\u7D22 + \u8499\u7279\u5361\u6D1B"), /* @__PURE__ */ React.createElement("span", { className: "fl-hero-badge" }, "\u624B\u52A8\u6446\u653E \xB7 \u5373\u65F6\u6D4B\u7B97"), /* @__PURE__ */ React.createElement("span", { className: "fl-hero-badge fl-badge-warn" }, "\u542F\u53D1\u5F0F \xB7 \u975E\u5B98\u65B9\u4FDD\u5E95"))), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "fl-btn fl-btn-ghost",
          onClick: () => {
            if (typeof closePanel === "function") closePanel();
          }
        },
        "\u2190 \u8FD4\u56DE\u5BF9\u8BDD"
      )), /* @__PURE__ */ React.createElement("nav", { className: "fl-view-tabs", role: "tablist", "aria-label": "\u8BA1\u7B97\u5668\u529F\u80FD\u9875\u9762" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": view === "auto",
          className: `fl-view-tab${view === "auto" ? " fl-view-tab-active" : ""}`,
          onClick: () => setView("auto")
        },
        /* @__PURE__ */ React.createElement("span", { className: "fl-view-tab-icon", "aria-hidden": "true" }, "\u25A6"),
        /* @__PURE__ */ React.createElement("span", { className: "fl-view-tab-text" }, /* @__PURE__ */ React.createElement("strong", null, "\u81EA\u52A8\u6392\u9635"), /* @__PURE__ */ React.createElement("small", null, "\u6309\u5E93\u5B58\u641C\u7D22\u9AD8\u671F\u671B\u65B9\u6848"))
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": view === "manual",
          className: `fl-view-tab${view === "manual" ? " fl-view-tab-active" : ""}`,
          onClick: () => setView("manual")
        },
        /* @__PURE__ */ React.createElement("span", { className: "fl-view-tab-icon", "aria-hidden": "true" }, "\u270E"),
        /* @__PURE__ */ React.createElement("span", { className: "fl-view-tab-text" }, /* @__PURE__ */ React.createElement("strong", null, "\u624B\u52A8\u6446\u653E \xB7 \u51FA\u82B1\u7387\u6D4B\u7B97"), /* @__PURE__ */ React.createElement("small", null, "\u70B9\u683C\u6216\u62D6\u52A8\u6446\u653E\uFF0C\u505C\u624B\u81EA\u52A8\u91CD\u7B97"))
      )), view === "auto" ? /* @__PURE__ */ React.createElement("div", { className: "fl-layout" }, /* @__PURE__ */ React.createElement("aside", { className: "fl-panel", "aria-label": "\u914D\u65B9\u3001\u5E93\u5B58\u4E0E\u5730\u5757\u8F93\u5165" }, /* @__PURE__ */ React.createElement("section", { className: "fl-form-section" }, /* @__PURE__ */ React.createElement("div", { className: "fl-step-head" }, /* @__PURE__ */ React.createElement("span", { className: "fl-step-no" }, "01"), /* @__PURE__ */ React.createElement("h2", { className: "fl-step-title" }, "\u9009\u76EE\u6807\u82B1\u8272\u4E0E\u914D\u65B9")), /* @__PURE__ */ React.createElement("div", { className: "fl-grid-2" }, /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u82B1\u7CFB\u7B5B\u9009"), /* @__PURE__ */ React.createElement(
        "select",
        {
          className: "fl-select",
          value: family,
          onChange: (event) => changeFamily(event.target.value),
          disabled: busy
        },
        /* @__PURE__ */ React.createElement("option", { value: "\u5168\u90E8" }, "\u5168\u90E8\u82B1\u7CFB\uFF0813\uFF09"),
        Object.entries(FLOWER_NAMES).map(([id, name]) => /* @__PURE__ */ React.createElement("option", { key: id, value: id }, name))
      )), /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u76EE\u6807\u54C1\u8D28"), /* @__PURE__ */ React.createElement(
        "select",
        {
          className: "fl-select",
          value: quality,
          onChange: (event) => changeQuality(event.target.value),
          disabled: busy
        },
        /* @__PURE__ */ React.createElement("option", { value: "\u5168\u90E8" }, "\u5168\u90E8\u54C1\u8D28"),
        /* @__PURE__ */ React.createElement("option", { value: "\u84DD" }, "\u84DD \xB7 \u65E5\u4E0A\u9650 10"),
        /* @__PURE__ */ React.createElement("option", { value: "\u7D2B" }, "\u7D2B \xB7 \u65E5\u4E0A\u9650 8"),
        /* @__PURE__ */ React.createElement("option", { value: "\u91D1" }, "\u91D1 \xB7 \u65E5\u4E0A\u9650 6")
      ))), /* @__PURE__ */ React.createElement("label", { className: "fl-field", style: { marginTop: "11px" } }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u793E\u533A\u914D\u65B9\uFF08\u5F53\u524D\u7B5B\u9009 ", filtered.length, " \u6761\uFF09"), /* @__PURE__ */ React.createElement(
        "select",
        {
          className: "fl-select",
          value: inputs.recipeId,
          onChange: (event) => setInputs((prev) => ({ ...prev, recipeId: event.target.value })),
          disabled: busy
        },
        recipeGroups.map((group) => /* @__PURE__ */ React.createElement("optgroup", { key: group.flowerId, label: group.flowerName }, group.items.map((item) => /* @__PURE__ */ React.createElement("option", { key: item.id, value: item.id }, item.parentA.color, " \xD7 ", item.parentB.color, " \u2192 ", item.target.color, "\uFF08", item.quality, "\uFF09", item.selfing ? " \xB7 \u81EA\u4EA4" : ""))))
      )), /* @__PURE__ */ React.createElement("div", { className: "fl-recipe-preview" }, /* @__PURE__ */ React.createElement("div", { className: "fl-recipe-top" }, /* @__PURE__ */ React.createElement("span", { className: "fl-recipe-flower" }, recipe2.flowerName, /* @__PURE__ */ React.createElement("small", null, "\xB7 \u76EE\u6807\u65B0\u82B1")), /* @__PURE__ */ React.createElement("span", { className: "fl-quality-badge" }, "\u54C1\u8D28 \xB7 ", recipe2.quality, " \xB7 \u65E5\u4E0A\u9650 ", recipe2.cap)), /* @__PURE__ */ React.createElement("div", { className: "fl-formula", "aria-label": "\u914D\u65B9\u516C\u5F0F" }, /* @__PURE__ */ React.createElement("span", { className: "fl-token fl-token-a" }, recipe2.parentA.color, " ", recipe2.parentA.code), /* @__PURE__ */ React.createElement("span", { className: "fl-formula-arrow" }, "\xD7"), /* @__PURE__ */ React.createElement("span", { className: "fl-token fl-token-b" }, recipe2.parentB.color, " ", recipe2.parentB.code), /* @__PURE__ */ React.createElement("span", { className: "fl-formula-arrow" }, "\u2192"), /* @__PURE__ */ React.createElement("span", { className: "fl-token fl-token-target" }, recipe2.target.color, " ", recipe2.target.code)), /* @__PURE__ */ React.createElement("p", { className: "fl-formula-note" }, recipe2.selfing ? "\u81EA\u4EA4\u914D\u65B9\u9700\u8981\u4E24\u682A\u540C\u8272\u4EB2\u672C\u76F8\u90BB\uFF0C\u5355\u682A\u4E0D\u80FD\u72EC\u81EA\u8D77\u624B\u3002" : "\u4E24\u79CD\u4EB2\u672C\u76F8\u90BB\u5373\u53EF\uFF1B\u4E00\u682A\u53EF\u88AB\u591A\u682A\u5408\u683C\u90BB\u82B1\u5171\u4EAB\uFF08\u5982\u4E03\u56F4\u4E00\uFF09\uFF0C\u4E0D\u662F\u53EA\u80FD\u4E00\u5BF9\u4E00\u3002", "\u6BCF\u6B21\u5BF9\u5408\u683C\u90BB\u82B1\u7684\u8BD5\u914D\u51FA\u82D7\u7387 7.41%\uFF0C\u51FA\u82D7\u540E 28.79% \u547D\u4E2D ", flowerLabel(recipe2.target), "\uFF08\u5408\u8BA1", " ", (MODEL.newPerCheck * 100).toFixed(4), "%\uFF09\u3002"))), /* @__PURE__ */ React.createElement("section", { className: "fl-form-section" }, /* @__PURE__ */ React.createElement("div", { className: "fl-step-head" }, /* @__PURE__ */ React.createElement("span", { className: "fl-step-no" }, "02"), /* @__PURE__ */ React.createElement("h2", { className: "fl-step-title" }, "\u5E93\u5B58\u4E0E\u5730\u5757\u4E0A\u9650")), recipe2.selfing ? /* @__PURE__ */ React.createElement("div", { className: "fl-stock-control", "data-stock": "A" }, /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u4EB2\u672C ", recipe2.parentA.color, " ", recipe2.parentA.code, " \u5E93\u5B58\uFF08\u682A\uFF0C\u81EA\u4EA4\uFF09"), unlimitedA ? /* @__PURE__ */ React.createElement("span", { className: "fl-unlimited-value" }, "\u4E0D\u9650", /* @__PURE__ */ React.createElement("small", null, "\u6700\u591A\u6309 ", fieldArea, " \u682A\u641C\u7D22")) : /* @__PURE__ */ React.createElement(
        "input",
        {
          className: "fl-input",
          type: "number",
          inputMode: "numeric",
          min: "0",
          max: "999",
          step: "1",
          value: inputs.stockA,
          onChange: changeNumber("stockA", 0, 999),
          disabled: busy
        }
      )), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "fl-unlimited-toggle",
          "aria-pressed": unlimitedA,
          "aria-label": `\u4EB2\u672C ${recipe2.parentA.color} \u5E93\u5B58\uFF1A${unlimitedA ? "\u6539\u56DE\u9650\u91CF" : "\u8BBE\u4E3A\u4E0D\u9650"}`,
          title: unlimitedA ? "\u5F53\u524D\u4E0D\u9650\u91CF\uFF0C\u70B9\u51FB\u6062\u590D\u4E3A\u6309\u682A\u6570\u9650\u91CF" : "\u4E0D\u9650\u5E93\u5B58\uFF1A\u7531\u6C42\u89E3\u5668\u6309\u76EE\u6807\u671F\u671B\u81EA\u884C\u51B3\u5B9A\u53D6\u7528\u591A\u5C11\u682A",
          onClick: () => setInputs((prev) => ({ ...prev, unlimitedA: !prev.unlimitedA })),
          disabled: busy
        },
        unlimitedA ? "\u2713 \u4E0D\u9650" : "\u4E0D\u9650"
      )) : /* @__PURE__ */ React.createElement("div", { className: "fl-grid-2" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stock-control", "data-stock": "A" }, /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u4EB2\u672C\u7532 ", recipe2.parentA.color, " ", recipe2.parentA.code, "\uFF08\u682A\uFF09"), unlimitedA ? /* @__PURE__ */ React.createElement("span", { className: "fl-unlimited-value" }, "\u4E0D\u9650", /* @__PURE__ */ React.createElement("small", null, "\u6700\u591A\u6309 ", fieldArea, " \u682A\u641C\u7D22")) : /* @__PURE__ */ React.createElement(
        "input",
        {
          className: "fl-input",
          type: "number",
          inputMode: "numeric",
          min: "0",
          max: "999",
          step: "1",
          value: inputs.stockA,
          onChange: changeNumber("stockA", 0, 999),
          disabled: busy
        }
      )), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "fl-unlimited-toggle",
          "aria-pressed": unlimitedA,
          "aria-label": `\u4EB2\u672C\u7532 ${recipe2.parentA.color} \u5E93\u5B58\uFF1A${unlimitedA ? "\u6539\u56DE\u9650\u91CF" : "\u8BBE\u4E3A\u4E0D\u9650"}`,
          title: unlimitedA ? "\u5F53\u524D\u4E0D\u9650\u91CF\uFF0C\u70B9\u51FB\u6062\u590D\u4E3A\u6309\u682A\u6570\u9650\u91CF" : "\u4E0D\u9650\u5E93\u5B58\uFF1A\u7531\u6C42\u89E3\u5668\u6309\u76EE\u6807\u671F\u671B\u81EA\u884C\u51B3\u5B9A\u53D6\u7528\u591A\u5C11\u682A",
          onClick: () => setInputs((prev) => ({ ...prev, unlimitedA: !prev.unlimitedA })),
          disabled: busy
        },
        unlimitedA ? "\u2713 \u4E0D\u9650" : "\u4E0D\u9650"
      )), /* @__PURE__ */ React.createElement("div", { className: "fl-stock-control", "data-stock": "B" }, /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u4EB2\u672C\u4E59 ", recipe2.parentB.color, " ", recipe2.parentB.code, "\uFF08\u682A\uFF09"), unlimitedB ? /* @__PURE__ */ React.createElement("span", { className: "fl-unlimited-value" }, "\u4E0D\u9650", /* @__PURE__ */ React.createElement("small", null, "\u6700\u591A\u6309 ", fieldArea, " \u682A\u641C\u7D22")) : /* @__PURE__ */ React.createElement(
        "input",
        {
          className: "fl-input",
          type: "number",
          inputMode: "numeric",
          min: "0",
          max: "999",
          step: "1",
          value: inputs.stockB,
          onChange: changeNumber("stockB", 0, 999),
          disabled: busy
        }
      )), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "fl-unlimited-toggle",
          "aria-pressed": unlimitedB,
          "aria-label": `\u4EB2\u672C\u4E59 ${recipe2.parentB.color} \u5E93\u5B58\uFF1A${unlimitedB ? "\u6539\u56DE\u9650\u91CF" : "\u8BBE\u4E3A\u4E0D\u9650"}`,
          title: unlimitedB ? "\u5F53\u524D\u4E0D\u9650\u91CF\uFF0C\u70B9\u51FB\u6062\u590D\u4E3A\u6309\u682A\u6570\u9650\u91CF" : "\u4E0D\u9650\u5E93\u5B58\uFF1A\u7531\u6C42\u89E3\u5668\u6309\u76EE\u6807\u671F\u671B\u81EA\u884C\u51B3\u5B9A\u53D6\u7528\u591A\u5C11\u682A",
          onClick: () => setInputs((prev) => ({ ...prev, unlimitedB: !prev.unlimitedB })),
          disabled: busy
        },
        unlimitedB ? "\u2713 \u4E0D\u9650" : "\u4E0D\u9650"
      ))), /* @__PURE__ */ React.createElement("div", { className: "fl-grid-2", style: { marginTop: "11px" } }, /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u7530\u5757\u884C\u6570\uFF08", MIN_DIMENSION, "\u2013", MAX_DIMENSION, "\uFF09"), /* @__PURE__ */ React.createElement(
        "input",
        {
          className: "fl-input",
          type: "number",
          inputMode: "numeric",
          min: MIN_DIMENSION,
          max: MAX_DIMENSION,
          step: "1",
          value: inputs.rows,
          onChange: changeNumber("rows", MIN_DIMENSION, MAX_DIMENSION),
          disabled: busy
        }
      )), /* @__PURE__ */ React.createElement("label", { className: "fl-field" }, /* @__PURE__ */ React.createElement("span", { className: "fl-field-label" }, "\u7530\u5757\u5217\u6570\uFF08", MIN_DIMENSION, "\u2013", MAX_DIMENSION, "\uFF09"), /* @__PURE__ */ React.createElement(
        "input",
        {
          className: "fl-input",
          type: "number",
          inputMode: "numeric",
          min: MIN_DIMENSION,
          max: MAX_DIMENSION,
          step: "1",
          value: inputs.cols,
          onChange: changeNumber("cols", MIN_DIMENSION, MAX_DIMENSION),
          disabled: busy
        }
      ))), /* @__PURE__ */ React.createElement("div", { className: `fl-availability${stockEnough ? "" : " fl-insufficient"}` }, stockEnough ? unlimitedA || unlimitedB ? /* @__PURE__ */ React.createElement(React.Fragment, null, "\u7530\u5757\u5171 ", /* @__PURE__ */ React.createElement("strong", null, fieldArea), " \u683C \xB7 \u53EF\u7528\u4E0A\u9650\uFF1A", recipe2.selfing ? /* @__PURE__ */ React.createElement(React.Fragment, null, " ", "\u4EB2\u672C ", /* @__PURE__ */ React.createElement("strong", null, "\u4E0D\u9650"), "\uFF08\u6700\u591A\u6309 ", fieldArea, " \u682A\u641C\u7D22\uFF09") : /* @__PURE__ */ React.createElement(React.Fragment, null, " ", "\u7532 ", recipe2.parentA.color, " ", unlimitedA ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("strong", null, "\u4E0D\u9650"), "\uFF08\u6700\u591A ", fieldArea, " \u682A\uFF09") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("strong", null, usableA), " \u682A"), " ", "\xB7 \u4E59 ", recipe2.parentB.color, " ", unlimitedB ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("strong", null, "\u4E0D\u9650"), "\uFF08\u6700\u591A ", fieldArea, " \u682A\uFF09") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("strong", null, usableB), " \u682A")), "\u3002", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", null, "\u300C\u4E0D\u9650\u300D\u4E0D\u662F\u5FC5\u987B\u79CD\u6EE1\uFF1A\u4E0D\u9650\u7684\u4E00\u8272\u6700\u591A\u6309\u5730\u5757\u5BB9\u91CF\u53C2\u4E0E\u641C\u7D22\uFF0C\u6C42\u89E3\u5668\u4F1A\u4EE5\u76EE\u6807\u65B0\u82B1\u7684\u671F\u671B\u4EA7\u91CF\u4E3A\u51C6\uFF0C\u81EA\u884C\u51B3\u5B9A\u7528\u591A\u5C11\u682A\u3001\u7559\u54EA\u4E9B\u7A7A\u4F4D\u3002\u6709\u9650\u5E93\u5B58\u4ECD\u6309\u4F60\u586B\u7684\u682A\u6570\u8BBE\u4E0A\u9650\u3002")) : /* @__PURE__ */ React.createElement(React.Fragment, null, "\u7530\u5757\u5171 ", /* @__PURE__ */ React.createElement("strong", null, fieldArea), " \u683C \xB7 \u5E93\u5B58\u53EF\u4E0A\u7530\u4E0A\u9650\uFF1A", recipe2.selfing ? /* @__PURE__ */ React.createElement(React.Fragment, null, " ", "\u4EB2\u672C ", /* @__PURE__ */ React.createElement("strong", null, usableA), " \u682A") : /* @__PURE__ */ React.createElement(React.Fragment, null, " ", "\u7532 ", recipe2.parentA.color, " ", /* @__PURE__ */ React.createElement("strong", null, usableA), " \u682A \xB7 \u4E59 ", recipe2.parentB.color, " ", /* @__PURE__ */ React.createElement("strong", null, usableB), " \u682A"), "\u3002", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", null, "\u5E93\u5B58\u5BB9\u91CF\u4E0D\u662F\u914D\u5BF9\u4E0A\u9650\uFF1A\u4E24\u8272\u4E0D\u5FC5\u4E00\u4E00\u6210\u5BF9\uFF0C\u800C\u662F\u8BA9\u5C11\u91CF\u4E00\u8272\u4EB2\u672C\u88AB\u591A\u682A\u53E6\u4E00\u8272\u4EB2\u672C\u56F4\u4F4F\u5171\u4EAB\uFF08\u5982\u4E03\u56F4\u4E00\u3001\u591A\u767D\u56F4\u5C11\u91CF\u5976\u9EC4\uFF09\u3002 \u641C\u7D22\u4F1A\u6309\u76EE\u6807\u65B0\u8272\u7684\u671F\u671B\u4EA7\u91CF\u51B3\u5B9A\u5B9E\u9645\u4E0A\u7530\u682A\u6570\u548C\u7A7A\u4F4D\uFF0C\u672A\u5FC5\u628A\u5E93\u5B58\u5168\u79CD\u4E0B\u3002")) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("strong", null, recipe2.selfing ? "\u5F53\u524D\u540C\u8272\u4EB2\u672C\u4E0D\u8DB3 2 \u682A\u3002" : unlimitedA ? `\u5F53\u524D\u5E93\u5B58\u4E0D\u8DB3\uFF1A\u4EB2\u672C\u4E59 ${recipe2.parentB.color} \u4ECD\u81F3\u5C11\u9700\u8981 1 \u682A\u3002` : unlimitedB ? `\u5F53\u524D\u5E93\u5B58\u4E0D\u8DB3\uFF1A\u4EB2\u672C\u7532 ${recipe2.parentA.color} \u4ECD\u81F3\u5C11\u9700\u8981 1 \u682A\u3002` : "\u5F53\u524D\u5E93\u5B58\u4E0D\u8DB3\uFF1A\u4E24\u79CD\u4EB2\u672C\u5404\u81F3\u5C11\u9700\u8981 1 \u682A\u3002"), /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", null, recipe2.selfing ? "\u81EA\u4EA4\u540C\u6837\u9700\u8981\u4E24\u682A\u540C\u8272\u4EB2\u672C\u76F8\u90BB\uFF0C\u5355\u682A\u4E0D\u80FD\u72EC\u81EA\u8D77\u624B\u3002" : "\u53EA\u8981\u76F8\u90BB\u4E14\u914D\u65B9\u5408\u683C\uFF0C\u591A\u682A\u540C\u8272\u4EB2\u672C\u53EF\u4EE5\u5206\u522B\u4E0E\u540C\u4E00\u682A\u5F02\u8272\u4EB2\u672C\u8BD5\u914D\uFF0C\u5E76\u4E0D\u662F\u4E00\u682A\u53EA\u80FD\u914D\u4E00\u682A\uFF1B\u201C\u4E0D\u9650\u201D\u4E5F\u81F3\u5C11\u9700\u8981\u53E6\u4E00\u8272\u6709 1 \u682A\u5B9E\u9645\u5E93\u5B58\u3002"))), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "fl-btn fl-btn-primary",
          onClick: handleCompute,
          disabled: busy
        },
        busy ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "fl-spinner", "aria-hidden": "true" }), "\u6B63\u5728\u6392\u9635\u4E0E\u6A21\u62DF\u2026") : dirty ? "\u91CD\u65B0\u8BA1\u7B97\u9AD8\u671F\u671B\u65B9\u6848" : "\u8BA1\u7B97\u9AD8\u671F\u671B\u65B9\u6848"
      ), busy ? /* @__PURE__ */ React.createElement("div", { className: "fl-loading-note", role: "status" }, "\u6784\u9020\u5019\u9009\u5E76\u505A\u5C40\u90E8\u641C\u7D22\u3001\u6B63\u5F0F\u8499\u7279\u5361\u6D1B\u590D\u8BC4\uFF0C\u901A\u5E38\u4E0D\u5230 1 \u79D2\u3002") : null, /* @__PURE__ */ React.createElement("p", { className: "fl-save-note" }, "\u5E93\u5B58\u4E0E\u6700\u8FD1\u65B9\u6848\u81EA\u52A8\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\uFF1B\u4E0D\u8054\u7F51\u3001\u4E0D\u4E0A\u4F20\u3002"), /* @__PURE__ */ React.createElement("div", { className: "fl-aside-note" }, /* @__PURE__ */ React.createElement("strong", null, "\u5224\u5B9A\u6B21\u6570 \u2260 \u671F\u671B\u4EA7\u91CF"), /* @__PURE__ */ React.createElement("p", null, "\u4E00\u6B21\u6709\u6548\u5224\u5B9A\u662F\u5BF9\u4E00\u682A\u5408\u683C\u90BB\u82B1\u7684\u4E00\u6B21\u8BD5\u914D\u3002\u5931\u8D25\u4E0D\u6D88\u8017\u4EB2\u672C\uFF0C\u4E4B\u540E\u8FD8\u80FD\u7EE7\u7EED\u548C\u522B\u7684\u90BB\u82B1\u8BD5\u914D\uFF1B\u9996\u6B21\u51FA\u82D7\u624D\u9501\u5B9A\u53CC\u65B9\uFF0C\u4E14\u4E0D\u7B49\u4E8E\u547D\u4E2D\u76EE\u6807\u65B0\u8272\u3002\u51FA\u82D7\u8FD8\u53D7\u7A7A\u4F4D\u3001\u590D\u5236\u82D7\u62A2\u6D1E\u548C\u6BCF\u65E5\u54C1\u8D28\u4E0A\u9650\u7EA6\u675F\u3002\u641C\u7D22\u7684\u4E3B\u76EE\u6807\u662F\u201C\u76EE\u6807\u65B0\u8272\u65E5\u5747\u4EA7\u91CF\u201D\uFF0C\u4E0D\u662F\u628A\u5224\u5B9A\u6570\u5806\u5230\u6700\u5927\u3002")))), /* @__PURE__ */ React.createElement("main", { className: "fl-results", "aria-live": "polite" }, dirty ? /* @__PURE__ */ React.createElement("div", { className: "fl-alert fl-alert-warn", role: "status" }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u25CF"), /* @__PURE__ */ React.createElement("span", null, "\u8F93\u5165\u5DF2\u4FEE\u6539\uFF0C\u5C1A\u672A\u91CD\u65B0\u8BA1\u7B97\u3002\u4E0B\u65B9\u4ECD\u662F\u4E0A\u4E00\u6B21\u65B9\u6848\uFF1A", describePlanInputs(plan, planRecipe), "\u3002\u70B9\u51FB\u5DE6\u4FA7\u300C\u91CD\u65B0\u8BA1\u7B97\u9AD8\u671F\u671B\u65B9\u6848\u300D\u66F4\u65B0\u3002")) : null, error ? /* @__PURE__ */ React.createElement("div", { className: "fl-alert fl-alert-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "!"), /* @__PURE__ */ React.createElement("span", null, "\u8BA1\u7B97\u5931\u8D25\uFF1A", error)) : null, /* @__PURE__ */ React.createElement("div", { className: "fl-result-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "fl-section-kicker" }, "HIGH-EXPECTED-YIELD LAYOUT"), /* @__PURE__ */ React.createElement("h2", null, "\u9AD8\u671F\u671B\u65B9\u6848"), /* @__PURE__ */ React.createElement("p", { className: "fl-result-recipe" }, planRecipe.flowerName, " \xB7 ", planRecipe.parentA.color, " \xD7 ", planRecipe.parentB.color, " \u2192", " ", planRecipe.target.color, "\uFF08", planRecipe.quality, "\uFF09 \xB7 ", plan.rows, "\xD7", plan.cols, " \u7530\u5757")), /* @__PURE__ */ React.createElement("span", { className: "fl-plan-pill" }, "\u542F\u53D1\u5F0F\u7ED3\u679C \xB7 \u975E\u5168\u5C40\u6700\u4F18\u8BC1\u660E")), /* @__PURE__ */ React.createElement("div", { className: "fl-stats" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat-label" }, /* @__PURE__ */ React.createElement("span", { className: "fl-stat-label-mark" }), "\u4E0A\u7530\u4EB2\u672C \xB7 \u5B9E\u9645\u682A\u6570"), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-value" }, metrics.parentCount, /* @__PURE__ */ React.createElement("span", { className: "fl-stat-unit" }, "\u682A")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-sub" }, parentUsedText, " \xB7 ", parentReserveText)), /* @__PURE__ */ React.createElement("div", { className: "fl-stat" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat-label" }, /* @__PURE__ */ React.createElement("span", { className: "fl-stat-label-mark" }), "\u8BD5\u914D\u5224\u5B9A\u6570 \xB7 \u65E5\u5747"), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-value" }, fmt(metrics.meanChecks, 2), /* @__PURE__ */ React.createElement("span", { className: "fl-stat-unit" }, "\u6B21/\u65E5")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-sub" }, "95% CI ", ciText(metrics.checksCi95, 2), " \xB7 \u6BCF\u6B21\u5BF9\u5408\u683C\u90BB\u82B1\u7684\u8BD5\u914D\u8BA1 1 \u6B21\uFF0C\u4E0D\u4FDD\u8BC1\u51FA\u82D7")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat fl-stat-target" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat-label" }, /* @__PURE__ */ React.createElement("span", { className: "fl-stat-label-mark" }), "\u76EE\u6807\u65B0\u8272\u65E5\u5747\u4EA7\u91CF \xB7\u300C", planRecipe.target.color, "\u300D"), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-value" }, fmt(metrics.meanNew, 3), /* @__PURE__ */ React.createElement("span", { className: "fl-stat-unit" }, "\u682A/\u65E5")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-sub" }, "95% CI ", ciText(metrics.newCi95, 3), " \xB7 ", planRecipe.quality, "\u54C1\u8D28\u65E5\u4E0A\u9650 ", targetCap, " \u682A")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat" }, /* @__PURE__ */ React.createElement("div", { className: "fl-stat-label" }, /* @__PURE__ */ React.createElement("span", { className: "fl-stat-label-mark" }), "\u81F3\u5C11\u51FA\u4E00\u682A\u76EE\u6807\u65B0\u8272 \xB7 \u5F53\u65E5"), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-value" }, (metrics.probAtLeastOne * 100).toFixed(1), /* @__PURE__ */ React.createElement("span", { className: "fl-stat-unit" }, "%")), /* @__PURE__ */ React.createElement("div", { className: "fl-stat-sub" }, "95% CI ", ciText(metrics.atLeastOneCi95, 1, true), " \xB7 \u6A21\u62DF ", metrics.trials.toLocaleString("zh-CN"), " \u5929"))), /* @__PURE__ */ React.createElement("div", { className: "fl-substats", "aria-label": "\u6A21\u62DF\u7EC6\u8282" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u590D\u5236\u82D7\u5747\u503C \xB7 \u5360\u4F4D\u4E0D\u5360\u540D\u989D"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, fmt(metrics.meanClones, 2), /* @__PURE__ */ React.createElement("small", null, "\u682A/\u65E5"))), /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u516B\u90BB\u57DF\u65E0\u7A7A\u5730 \xB7 \u672A\u80FD\u8D77\u624B"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, fmt(metrics.meanNoRoom, 2), /* @__PURE__ */ React.createElement("small", null, "\u682A\u6B21/\u65E5"))), /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u51FA\u82D7\u4F46\u65E0\u843D\u70B9 \xB7 \u843D\u82D7\u635F\u8017"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, fmt(metrics.meanSpaceBlocked, 2), /* @__PURE__ */ React.createElement("small", null, "\u682A\u6B21/\u65E5"))), /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u547D\u4E2D\u65B0\u8272\u4F46\u89E6\u9876 \xB7 \u4E0A\u9650\u622A\u65AD"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, fmt(metrics.meanCapBlocked, 2), /* @__PURE__ */ React.createElement("small", null, "\u682A\u6B21/\u65E5"))), /* @__PURE__ */ React.createElement("div", { className: "fl-mini" }, /* @__PURE__ */ React.createElement("div", { className: "fl-mini-label" }, "\u89E6\u9876\u6982\u7387 \xB7 ", planRecipe.quality, " ", targetCap, " \u682A\u4E0A\u9650"), /* @__PURE__ */ React.createElement("div", { className: "fl-mini-value" }, (metrics.capHitRate * 100).toFixed(1), /* @__PURE__ */ React.createElement("small", null, "%")))), /* @__PURE__ */ React.createElement(BotanyBoard, { plan, recipe: planRecipe }), /* @__PURE__ */ React.createElement("section", { className: "fl-card fl-hints-card", "aria-label": "\u843D\u82D7\u7A7A\u4F4D\u3001\u62A2\u6D1E\u548C\u6BCF\u65E5\u54C1\u8D28\u4E0A\u9650\u63D0\u793A" }, /* @__PURE__ */ React.createElement("div", { className: "fl-card-head" }, /* @__PURE__ */ React.createElement("h3", { className: "fl-card-title" }, "\u843D\u82D7\u7A7A\u4F4D \xB7 \u62A2\u6D1E \xB7 \u6BCF\u65E5\u54C1\u8D28\u4E0A\u9650"), /* @__PURE__ */ React.createElement("span", { className: "fl-card-note" }, planRecipe.quality, "\u54C1\u8D28\u4E0A\u9650 ", targetCap, " \u682A/\u65E5 \xB7 \u8D26\u53F7\u540C\u54C1\u8D28\u5408\u5E76")), /* @__PURE__ */ React.createElement("ul", { className: "fl-hints" }, diagnostics.hints.map((hint, index) => /* @__PURE__ */ React.createElement("li", { key: index, className: `fl-hint fl-hint-${hint.kind}` }, /* @__PURE__ */ React.createElement("span", { className: "fl-hint-icon", "aria-hidden": "true" }, hint.kind === "warn" ? "!" : hint.kind === "good" ? "\u2713" : "i"), /* @__PURE__ */ React.createElement("span", null, hint.text))))), /* @__PURE__ */ React.createElement("details", { className: "fl-card fl-details" }, /* @__PURE__ */ React.createElement("summary", null, /* @__PURE__ */ React.createElement("span", null, "\u67E5\u770B\u641C\u7D22\u8FC7\u7A0B\u4E0E\u6A21\u62DF\u53E3\u5F84"), /* @__PURE__ */ React.createElement("span", { className: "fl-details-chevron", "aria-hidden": "true" })), /* @__PURE__ */ React.createElement("div", { className: "fl-details-body" }, /* @__PURE__ */ React.createElement("div", { className: "fl-method-grid" }, /* @__PURE__ */ React.createElement("div", { className: "fl-method-block" }, /* @__PURE__ */ React.createElement("h4", null, "\u641C\u7D22\u8FC7\u7A0B \xB7 \u5E93\u5B58\u5206\u914D \u2192 \u56F4\u79CD\u6784\u9020 \u2192 \u5C40\u90E8\u641C\u7D22 \u2192 \u8499\u7279\u5361\u6D1B"), /* @__PURE__ */ React.createElement("p", null, "\u521D\u7B5B\u6784\u9020 ", /* @__PURE__ */ React.createElement("strong", null, search.candidatesScreened), " \u4E2A\u5019\u9009\uFF08\u6BCF\u4E2A", " ", search.screeningTrials || "\u2014", " \u5929\u5C0F\u6837\u672C\uFF09\uFF0C\u9009\u53D6", " ", /* @__PURE__ */ React.createElement("strong", null, search.seedsOptimized), " \u4E2A\u4E0D\u540C\u4E0A\u7530\u682A\u6570\u914D\u7F6E\u7684\u8D77\u70B9\u505A\u5C40\u90E8\u641C\u7D22\uFF08\u6BCF\u6B21\u81F3\u591A", " ", search.iterations || "\u2014", " \u6B65\uFF0C\u5171\u8BB0\u5F55 ", /* @__PURE__ */ React.createElement("strong", null, search.improvements || 0), " ", "\u6B21\u6539\u8FDB\uFF09\uFF0C\u518D\u5BF9 ", /* @__PURE__ */ React.createElement("strong", null, finalistsEvaluated ?? "\u82E5\u5E72"), " \u4E2A\u5165\u56F4\u65B9\u6848\u5404\u505A", " ", /* @__PURE__ */ React.createElement("strong", null, finalTrialsLabel), " \u5929\u6B63\u5F0F\u8499\u7279\u5361\u6D1B\u590D\u8BC4\u3002", search.source ? ` \u6700\u7EC8\u65B9\u6848\u6765\u81EA\uFF1A${search.source}\u3002` : "")), /* @__PURE__ */ React.createElement("div", { className: "fl-method-block" }, /* @__PURE__ */ React.createElement("h4", null, "\u793E\u533A\u7ECF\u9A8C\u6A21\u578B \xB7 \u6BCF\u6B21\u5BF9\u5408\u683C\u90BB\u82B1\u7684\u8BD5\u914D"), /* @__PURE__ */ React.createElement("p", null, "\u516B\u90BB\u57DF\uFF08\u542B\u659C\u89D2\uFF09\u91CC\uFF0C\u4E00\u682A\u4EB2\u672C\u53EF\u4EE5\u88AB\u591A\u682A\u5F02\u8272\u5408\u683C\u90BB\u82B1\u5171\u4EAB\uFF1B\u53D1\u8D77\u987A\u5E8F\u968F\u673A\uFF0C\u62E5\u6709\u53EF\u843D\u82D7\u7A7A\u5730\u7684\u672A\u9501\u5B9A\u4EB2\u672C\u8F6E\u6D41\u53D1\u8D77\u3002 \u5BF9\u6BCF\u4E2A\u4ECD\u53EF\u7528\u7684\u5408\u683C\u90BB\u82B1\u9010\u4E00\u65E0\u653E\u56DE\u8BD5\u914D\u5E76\u8BB0 ", /* @__PURE__ */ React.createElement("strong", null, "1 \u6B21\u5224\u5B9A"), "\uFF1B\u6BCF\u6B21\u8BD5\u914D\u51FA\u82D7\u7387", " ", /* @__PURE__ */ React.createElement("strong", null, "7.41%"), "\uFF0C\u4E0D\u51FA\u82D7\u5219\u53CC\u65B9\u4FDD\u6301\u53EF\u7528\uFF0C\u5176\u4ED6\u90BB\u82B1\u4ECD\u53EF\u7EE7\u7EED\u8BD5\u914D\uFF1B\u9996\u6B21\u51FA\u82D7\u624D\u540C\u65F6\u9501\u5B9A\u53CC\u65B9\uFF0C\u5F53\u5929\u4E0D\u518D\u5C1D\u8BD5\u3002 \u51FA\u82D7\u540E ", /* @__PURE__ */ React.createElement("strong", null, "28.79%"), " \u547D\u4E2D\u76EE\u6807\u65B0\u8272\uFF0C\u5176\u4F59\u7B49\u6982\u7387\u590D\u5236\u4EFB\u4E00\u4EB2\u672C\uFF08\u5408\u8BA1", " ", /* @__PURE__ */ React.createElement("strong", null, "2.1333% / \u5224\u5B9A"), " \u547D\u4E2D\u65B0\u8272\uFF09\u3002")), /* @__PURE__ */ React.createElement("div", { className: "fl-method-block" }, /* @__PURE__ */ React.createElement("h4", null, "\u843D\u70B9\u4E0E\u62A2\u6D1E \xB7 \u5148\u5230\u5148\u5360"), /* @__PURE__ */ React.createElement("p", null, "\u53D1\u8D77\u682A\u7684\u516B\u90BB\u57DF\u81F3\u5C11\u8981\u6709\u4E00\u683C\u7A7A\u5730\uFF0C\u5426\u5219\u5F53\u5929\u65E0\u6CD5\u8D77\u624B\u3002\u51FA\u82D7\u540E\u5148\u786E\u5B9A\u65B0\u8272\u6216\u590D\u5236\uFF1B\u547D\u4E2D\u65B0\u8272\u4F46\u5DF2\u8FBE\u5F53\u65E5\u4E0A\u9650\u65F6\u76F4\u63A5\u622A\u65AD\u3001\u4E0D\u5360\u683C\u3002 \u9700\u8981\u843D\u70B9\u7684\u5B50\u4EE3\u53EA\u770B\u53D1\u8D77\u682A\u5468\u56F4\uFF1A\u4F18\u5148\u56DB\u4E2A\u6B63\u4EA4\u7A7A\u95F2\u683C\uFF0C\u6CA1\u6709\u6B63\u4EA4\u7A7A\u4F4D\u624D\u770B\u56DB\u89D2\uFF1B\u540C\u7EC4\u5747\u5300\u968F\u673A\u3001\u5148\u5230\u5148\u5360\uFF1B\u5916\u56F4\u7559\u4E00\u5708\u7A7A\u4F4D\u53EF\u843D\u82D7\u3002 \u65E0\u8BBA\u65B0\u8272\u8FD8\u662F\u590D\u5236\u90FD\u5360\u683C\uFF0C", /* @__PURE__ */ React.createElement("strong", null, "\u590D\u5236\u82D7\u4E0D\u5360\u65B0\u8272\u65E5\u4E0A\u9650"), "\uFF0C\u89E6\u9876\u540E\u590D\u5236\u4ECD\u53EF\u843D\u82D7\u5E76\u7EE7\u7EED\u62A2\u6D1E\u3002")), /* @__PURE__ */ React.createElement("div", { className: "fl-method-block" }, /* @__PURE__ */ React.createElement("h4", null, "\u65E5\u5747\u53E3\u5F84\u4E0E\u5C40\u9650 \xB7 \u975E\u5B98\u65B9\u4FDD\u5E95"), /* @__PURE__ */ React.createElement("p", null, "\u6309", /* @__PURE__ */ React.createElement("strong", null, "\u5355\u65E5\u6279\u6B21"), "\u6A21\u62DF\uFF1A\u6BCF\u5929\u4ECE\u56FE\u4E2D\u4EB2\u672C\u6392\u9635\u91CD\u65B0\u51FA\u53D1\uFF0C\u5F53\u65E5\u5B50\u4EE3\u53EA\u843D\u4F4D\u8BA1\u6570\u3001\u4E0D\u53C2\u52A0\u5F53\u65E5\u5224\u5B9A\uFF0C\u4E5F\u4E0D\u6EDA\u5165\u4E0B\u4E00\u5929\uFF0C\u56E0\u6B64\u201C\u65E5\u5747\u201D\u4E0D\u542B\u591A\u65E5\u6269\u7E41\u6EDA\u52A8\u3002\u6BCF\u65E5\u65B0\u8272\u4E0A\u9650\u6309\u8D26\u53F7\u4E0E\u54C1\u8D28\u5408\u5E76\uFF1A\u84DD 10 / \u7D2B 8 / \u91D1 6\uFF1B\u8FD9\u91CC\u5047\u8BBE\u540D\u989D\u5168\u7ED9\u672C\u76EE\u6807\uFF0C\u672A\u6263\u5176\u5B83\u7530\u5757\u5360\u7528\u3002\u914D\u65B9\u4E0E\u53C2\u6570\u4E3A\u793E\u533A\u7ECF\u9A8C\u6570\u636E\uFF0C\u7ED3\u679C\u7531\u6709\u9650\u5019\u9009\u3001\u6709\u9650\u6A21\u62DF\u5929\u6570\u5F97\u51FA\uFF0C", /* @__PURE__ */ React.createElement("strong", null, "\u4E0D\u662F\u5B98\u65B9\u4FDD\u5E95\uFF0C\u4E5F\u4E0D\u4FDD\u8BC1\u5168\u5C40\u6700\u4F18"), "\u3002"))))), /* @__PURE__ */ React.createElement("p", { className: "fl-source" }, /* @__PURE__ */ React.createElement("strong", null, "\u6570\u636E\u4E0E\u79BB\u7EBF\u8BF4\u660E\uFF1A"), "\u5185\u7F6E 48 \u6761\u914D\u65B9\u4E0E 13 \u82B1\u7CFB\u540D\u79F0\u6574\u7406\u81EA\u793E\u533A\u7814\u7A76\u9879\u76EE", " ", /* @__PURE__ */ React.createElement("a", { href: COMMUNITY_SOURCE.url, target: "_blank", rel: "noreferrer" }, COMMUNITY_SOURCE.name), " ", "\u7684 ", COMMUNITY_SOURCE.file, "\uFF08", COMMUNITY_SOURCE.note, "\uFF09\u3002\u9875\u9762\u4E0D\u8BF7\u6C42\u7F51\u7EDC\uFF0C\u65E0\u6CD5\u8054\u7F51\u6216\u79BB\u7EBF\u65F6\u4ECD\u4EE5\u4F60\u5F53\u524D\u624B\u52A8\u9009\u62E9\u7684\u914D\u65B9\u4E3A\u51C6\uFF1B\u5B9E\u9645\u6E38\u620F\u89C4\u5219\u4E0E\u6982\u7387\u53EF\u80FD\u968F\u7248\u672C\u548C\u7814\u7A76\u66F4\u65B0\u53D8\u5316\uFF0C\u8BF7\u4EE5\u6E38\u620F\u5185\u7ED3\u7B97\u4E3A\u51C6\u3002"))) : /* @__PURE__ */ React.createElement(ManualPlacementPage, { workspace, setWorkspace, autoPlan: plan })));
    }
    return { FlowerPanelIcon, FlowerLayoutPage };
  }
  window.__ModuleLoader__.load({
    id: PACKAGE_NAME,
    factory(require2) {
      const runtime = createRuntime(require2("react"));
      function apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, {
            zh: { panel: "\u9C9C\u82B1\u6742\u4EA4\u6392\u9635" },
            en: { panel: "\u9C9C\u82B1\u6742\u4EA4\u6392\u9635" }
          }),
          "flower-layout: dictionaries"
        );
        const t = ctx.locale.bind(NS);
        ctx.slots.inject(
          "main",
          () => ctx.slots.register(
            {
              name: "main",
              key: PANEL_ID,
              locale: NS,
              inject: () => ({
                closePanel: () => {
                  ctx.layout.selectPanel(null);
                }
              })
            },
            runtime.FlowerLayoutPage
          )
        );
        ctx.slots.inject(
          "sidebar.panellist",
          () => ctx.slots.register(
            {
              name: "sidebar.panellist",
              id: PANEL_ID,
              order: 50,
              label: () => t("panel"),
              locale: NS
            },
            runtime.FlowerPanelIcon
          )
        );
        ctx.effect(
          () => () => {
            try {
              if (ctx.layout.panelInfo?.getSnapshot?.().activePanelId === PANEL_ID) {
                ctx.layout.selectPanel(null);
              }
            } catch {
            }
          },
          "flower-layout: leave owned panel on unload"
        );
      }
      return {
        inject: ["slots", "layout", "locale"],
        apply
      };
    }
  });
})();
