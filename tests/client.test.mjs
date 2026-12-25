import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import React, { act } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import TestRenderer from 'react-test-renderer'
import { RECIPES, DEFAULT_RECIPE_ID, getRecipe } from '../src/recipes.js'
import { STYLES } from '../src/styles.js'
import { MANUAL_TRIALS, MANUAL_SEED, evaluateManualState } from '../src/manual.js'

globalThis.IS_REACT_ACT_ENVIRONMENT = true

const require = createRequire(import.meta.url)
const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const bundleCode = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const STORAGE_KEY = `dsh.${packageJson.name}.flower-layout.v1`
const MANUAL_STORAGE_KEY = `dsh.${packageJson.name}.flower-layout.manual.v1`
const PANEL_ID = `${packageJson.name}:panel`

function createStorage(initial = {}) {
  const data = new Map(Object.entries(initial))
  return {
    data,
    getItem(key) {
      return data.has(key) ? data.get(key) : null
    },
    setItem(key, value) {
      data.set(key, String(value))
    },
    removeItem(key) {
      data.delete(key)
    },
  }
}

function loadClient(storage = createStorage()) {
  let captured = null
  const fakeWindow = {
    localStorage: storage,
    __ModuleLoader__: {
      load(entry) {
        captured = entry
      },
    },
  }
  // 打包产物只使用 window.__ModuleLoader__ 与 window.localStorage，可直接在 vm 外以函数作用域加载。
  const run = new Function('window', bundleCode)
  run(fakeWindow)
  assert.ok(captured, 'client.js 应向 window.__ModuleLoader__ 注册入口')
  const exports = captured.factory(require)
  return { id: captured.id, exports, storage }
}

function createContext() {
  const entries = []
  const otherEntry = {
    name: 'sidebar.panellist',
    options: { name: 'sidebar.panellist', id: 'other:panel' },
    removed: false,
  }
  entries.push(otherEntry)
  const registrations = []
  const activePanel = { id: null }
  const selectPanelCalls = []
  const localeState = { dicts: new Map(), unregisters: [] }
  const effects = []

  const ctx = {
    effect(fn, label) {
      const cleanup = fn()
      effects.push({ cleanup, label })
      return cleanup
    },
    locale: {
      register(ns, dict) {
        localeState.dicts.set(ns, dict)
        return () => {
          localeState.unregisters.push(ns)
          localeState.dicts.delete(ns)
        }
      },
      bind(ns) {
        return (key) => localeState.dicts.get(ns)?.zh?.[key] ?? key
      },
    },
    slots: {
      inject(name, callback) {
        const dispose = callback()
        registrations.push({ name, dispose })
        return dispose
      },
      register(options, component) {
        const entry = { name: options.name, options, component, removed: false }
        entries.push(entry)
        return () => {
          entry.removed = true
          const index = entries.indexOf(entry)
          if (index >= 0) entries.splice(index, 1)
        }
      },
    },
    layout: {
      panelInfo: {
        getSnapshot() {
          return { activePanelId: activePanel.id }
        },
      },
      selectPanel(id) {
        selectPanelCalls.push(id)
        activePanel.id = id
      },
    },
  }

  function disposeAll() {
    // Cordis 作用域释放是后注册先释放；这里按同样顺序验证清理不会干扰其他面板。
    for (let index = effects.length - 1; index >= 0; index--) {
      const item = effects[index]
      if (typeof item.cleanup === 'function') item.cleanup()
    }
    for (let index = registrations.length - 1; index >= 0; index--) {
      const item = registrations[index]
      if (typeof item.dispose === 'function') item.dispose()
    }
  }

  return { ctx, entries, otherEntry, activePanel, selectPanelCalls, localeState, effects, disposeAll }
}

function textOf(node) {
  if (node == null) return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (node.children) return node.children.map(textOf).join('')
  return ''
}

function findOneByClass(root, className) {
  const nodes = root.findAll(
    (node) => typeof node.type === 'string' && typeof node.props.className === 'string' && node.props.className.split(/\s+/).includes(className),
  )
  assert.ok(nodes.length >= 1, `找不到 .${className}`)
  return nodes[0]
}

function findFieldInput(root, labelFragment) {
  const labels = root.findAll(
    (node) => node.type === 'label' && typeof node.props.className === 'string' && node.props.className.includes('fl-field'),
  )
  const label = labels.find((node) => textOf(node).includes(labelFragment))
  assert.ok(label, `找不到字段：${labelFragment}`)
  return label.findByType('input')
}

test('入口 id、inject 声明与注册的两处 slot 均使用保留包名', () => {
  const { id, exports } = loadClient()
  assert.equal(id, packageJson.name)
  assert.deepEqual(exports.inject, ['slots', 'layout', 'locale'])
  assert.equal(typeof exports.apply, 'function')
})

test('侧栏入口与主面板使用同一 id；卸载只移除本插件并仅在拥有活动面板时离开', () => {
  const { exports, storage } = loadClient()
  const fixture = createContext()
  exports.apply(fixture.ctx)

  assert.equal(fixture.entries.length, 3, '一个预置的其他入口 + 本插件两个入口')
  const main = fixture.entries.find((entry) => entry.name === 'main')
  const side = fixture.entries.find((entry) => entry.name === 'sidebar.panellist' && entry !== fixture.otherEntry)
  assert.ok(main && side)
  assert.equal(main.options.name, 'main')
  assert.equal(main.options.key, PANEL_ID)
  assert.equal(side.options.id, PANEL_ID)
  assert.equal(side.options.order, 50)
  assert.equal(side.options.label(), '鲜花杂交排阵')
  assert.equal(typeof main.component, 'function')
  assert.equal(typeof side.component, 'function')
  assert.equal(main.options.locale, 'flower-layout')
  assert.equal(side.options.locale, 'flower-layout')
  assert.ok(fixture.localeState.dicts.has('flower-layout'))
  assert.equal(fixture.localeState.dicts.get('flower-layout').zh.panel, '鲜花杂交排阵')
  assert.deepEqual(fixture.selectPanelCalls, [], '仅注册不应改变当前面板')

  // 通过返回的 inject 工厂也能拿到 closePanel，且只关闭本面板。
  const injected = main.options.inject()
  assert.equal(typeof injected.closePanel, 'function')
  injected.closePanel()
  assert.deepEqual(fixture.selectPanelCalls, [null])
  fixture.activePanel.id = PANEL_ID
  fixture.selectPanelCalls.length = 0

  fixture.disposeAll()
  assert.equal(fixture.entries.length, 1)
  assert.equal(fixture.entries[0], fixture.otherEntry, '其他插件的入口必须原样保留')
  assert.equal(fixture.otherEntry.removed, false)
  assert.ok(main.removed && side.removed)
  assert.equal(fixture.activePanel.id, null, '当前是本插件面板时应离开')
  assert.deepEqual(fixture.selectPanelCalls, [null])
  assert.equal(fixture.localeState.dicts.size, 0, '字典注册应一并清理')
  assert.equal(storage.data.size, 0, '仅 apply 不应写本地存储')
})

test('卸载时若当前活动面板属于其他插件或已为空，绝不改动它', () => {
  for (const activeId of ['other:panel', null]) {
    const { exports } = loadClient()
    const fixture = createContext()
    exports.apply(fixture.ctx)
    fixture.activePanel.id = activeId
    fixture.disposeAll()
    assert.equal(fixture.activePanel.id, activeId)
    assert.deepEqual(fixture.selectPanelCalls, [], '不属于本插件时不应调用 selectPanel')
    assert.equal(fixture.entries.length, 1)
    assert.equal(fixture.entries[0], fixture.otherEntry)
  }
})

test('真实 React 服务端渲染：默认 6×6 方案包含公式、四项主指标、排布图、提示与非官方声明', () => {
  const { exports, storage } = loadClient()
  const fixture = createContext()
  exports.apply(fixture.ctx)
  const Main = fixture.entries.find((entry) => entry.name === 'main').component
  const html = renderToStaticMarkup(React.createElement(Main, { closePanel() {} }))
  assert.ok(html.includes('鲜花杂交排阵计算器'))
  assert.ok(html.includes('48 条社区配方'))
  assert.ok(html.includes('选目标花色与配方'))
  assert.ok(html.includes('社区配方（当前筛选 48 条）'))
  assert.ok(html.includes('库存与地块上限'))
  assert.ok(html.includes('高期望方案'))
  assert.ok(html.includes('上田亲本 · 实际株数'))
  assert.ok(html.includes('试配判定数 · 日均'))
  assert.ok(html.includes('目标新色日均产量'))
  assert.ok(html.includes('至少出一株目标新色 · 当日'))
  assert.ok(html.includes('田地格子的排布图'))
  assert.ok(html.includes('田内 6 行 × 6 列'))
  assert.ok(html.includes('--fl-cols:8'))
  assert.ok(html.includes('fl-cell-ring'))
  assert.ok(html.includes('落苗空位 · 抢洞 · 每日品质上限'))
  const defaultRecipe = getRecipe(DEFAULT_RECIPE_ID)
  assert.ok(html.includes(`每日${defaultRecipe.quality}品质新色上限为 ${defaultRecipe.cap} 株`))
  assert.ok(html.includes('蓝 10 / 紫 8 / 金 6'))
  assert.ok(html.includes('判定次数 ≠ 期望产量'))
  assert.ok(html.includes('不保证全局最优'))
  assert.ok(html.includes('不是官方保底'))
  assert.ok(html.includes('八邻域无空地'))
  assert.ok(html.includes('不出苗则双方保持可用'))
  assert.ok(html.includes('一株可被多株合格邻花共享'))
  assert.ok(html.includes('库存容量不是配对上限'))
  assert.ok(html.includes('自交'))
  assert.ok(html.includes('查看搜索过程与模拟口径'))
  assert.ok(html.includes('7.41%'))
  assert.ok(html.includes('28.79%'))
  assert.ok(html.includes('github.com/kazari-qwp/petit-planet-flower-breeding'))
  assert.equal(storage.data.size, 0, '服务端渲染不执行副作用，不写存储')
  fixture.disposeAll()
})

test('真实交互：切换自交配方、改库存与行列、重新计算、保存到本机并重新打开恢复', async () => {
  const { exports, storage } = loadClient()
  const fixture = createContext()
  exports.apply(fixture.ctx)
  const Main = fixture.entries.find((entry) => entry.name === 'main').component
  let closed = 0
  let renderer
  await act(async () => {
    renderer = TestRenderer.create(React.createElement(Main, { closePanel: () => (closed += 1) }))
  })
  const root = renderer.root

  // 首次渲染后，副作用把默认输入和默认方案写入本机。
  const savedInitially = JSON.parse(storage.data.get(STORAGE_KEY))
  assert.equal(savedInitially.v, 1)
  assert.equal(savedInitially.inputs.recipeId, DEFAULT_RECIPE_ID)
  assert.equal(savedInitially.inputs.rows, 6)
  assert.equal(savedInitially.plan.recipeId, DEFAULT_RECIPE_ID)
  assert.equal(savedInitially.plan.cells.length, 36)
  // 当前没有脏输入，不应出现“尚未重新计算”提示；仅确认没有错误提示。
  assert.equal(root.findAll((node) => typeof node.props.className === 'string' && node.props.className.includes('fl-alert-warn')).length, 0)
  assert.equal(root.findAll((node) => typeof node.props.className === 'string' && node.props.className.includes('fl-alert-error')).length, 0)

  const selfRecipe = RECIPES.find((item) => item.selfing)
  assert.ok(selfRecipe)
  const recipeSelect = findOneByClass(root, 'fl-select')
  const selects = root.findAll((node) => node.type === 'select')
  assert.equal(selects.length, 3)
  const [familySelect, qualitySelect, recipeSelectNode] = selects
  await act(async () => {
    recipeSelectNode.props.onChange({ target: { value: selfRecipe.id } })
  })
  assert.equal(recipeSelect.props.value === selfRecipe.id || findOneByClass(root, 'fl-recipe-flower') !== undefined, true)
  assert.ok(textOf(findOneByClass(root, 'fl-recipe-flower')).includes(selfRecipe.flowerName))
  // 改成自交后，亲本乙输入应消失，只剩“亲本 甲 库存”“行数”“列数”三个数字输入。
  let numberInputs = root.findAll(
    (node) => node.type === 'input' && node.props.type === 'number',
  )
  assert.equal(numberInputs.length, 3)
  assert.ok(textOf(findOneByClass(root, 'fl-recipe-preview')).includes('自交配方需要两株同色亲本相邻'))

  await act(async () => {
    findFieldInput(root, '库存（株，自交）').props.onChange({ target: { value: '5' } })
  })
  await act(async () => {
    findFieldInput(root, '田块行数').props.onChange({ target: { value: '4' } })
  })
  await act(async () => {
    findFieldInput(root, '田块列数').props.onChange({ target: { value: '4' } })
  })

  const dirtyAlert = findOneByClass(root, 'fl-alert-warn')
  assert.ok(textOf(dirtyAlert).includes('输入已修改，尚未重新计算'))
  // 未重新计算前，结果区仍是上次的默认方案。
  assert.ok(textOf(findOneByClass(root, 'fl-result-recipe')).includes('6×6 田块'))
  const dirtySaved = JSON.parse(storage.data.get(STORAGE_KEY))
  assert.equal(dirtySaved.inputs.recipeId, selfRecipe.id)
  assert.equal(dirtySaved.inputs.stockA, 5)
  assert.equal(dirtySaved.inputs.rows, 4)
  assert.equal(dirtySaved.plan.recipeId, DEFAULT_RECIPE_ID, '只改输入不会伪造新方案')

  const computeButton = root.findAll(
    (node) => node.type === 'button' && node.props.className === 'fl-btn fl-btn-primary',
  )[0]
  assert.ok(textOf(computeButton).includes('重新计算高期望方案'))
  await act(async () => {
    computeButton.props.onClick()
  })

  const start = Date.now()
  while (!textOf(findOneByClass(root, 'fl-result-recipe')).includes('4×4 田块')) {
    assert.ok(Date.now() - start < 5000, '等待重新计算超时')
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 40))
    })
  }
  assert.equal(root.findAll((node) => typeof node.props.className === 'string' && node.props.className.includes('fl-alert-warn')).length, 0)
  const resultRecipe = textOf(findOneByClass(root, 'fl-result-recipe'))
  assert.ok(resultRecipe.includes(selfRecipe.flowerName))
  assert.ok(resultRecipe.includes(selfRecipe.target.color))

  const savedAfter = JSON.parse(storage.data.get(STORAGE_KEY))
  assert.equal(savedAfter.v, 1)
  assert.equal(savedAfter.plan.recipeId, selfRecipe.id)
  assert.equal(savedAfter.plan.rows, 4)
  assert.equal(savedAfter.plan.cols, 4)
  assert.equal(savedAfter.plan.stockA, 5)
  assert.equal(savedAfter.plan.stockB, 0)
  assert.equal(savedAfter.plan.version, 2)
  assert.ok(savedAfter.plan.usedA >= 2 && savedAfter.plan.usedA <= 5)
  assert.equal(savedAfter.plan.pairCount, Math.floor(savedAfter.plan.usedA / 2))
  assert.equal(savedAfter.plan.availablePairs, 2, '可配对数仍为 floor(5/2)=2，但多株同色可共享邻花逐步试配')
  assert.equal(savedAfter.plan.usedB, 0)
  assert.equal(savedAfter.plan.metrics.parentCount, savedAfter.plan.usedA)
  assert.equal(savedAfter.plan.cells.length, 16)
  assert.ok(savedAfter.plan.cells.every((token) => token === 0 || token === 1))

  const boardLabel = findOneByClass(root, 'fl-grid').props['aria-label']
  assert.ok(boardLabel.includes('4 行 4 列田块'))
  assert.ok(boardLabel.includes(`亲本 ${savedAfter.plan.metrics.parentCount} 株`))
  assert.ok(boardLabel.includes(`田内空位 ${16 - savedAfter.plan.metrics.parentCount} 格`))
  assert.ok(textOf(findOneByClass(root, 'fl-board-card')).includes('同色相邻即可试配'))
  assert.ok(!textOf(findOneByClass(root, 'fl-legend')).includes('亲本乙'))
  assert.ok(!textOf(findOneByClass(root, 'fl-stats')).includes('每对 2 株'))
  assert.ok(textOf(findOneByClass(root, 'fl-stats')).includes(`${savedAfter.plan.metrics.parentCount}株`))
  void recipeSelect
  void familySelect
  void qualitySelect
  void numberInputs

  // 重新打开：新加载同一份本机存储，应直接恢复最近方案，而不是重新算默认方案。
  const second = loadClient(storage)
  const secondFixture = createContext()
  second.exports.apply(secondFixture.ctx)
  const SecondMain = secondFixture.entries.find((entry) => entry.name === 'main').component
  const html = renderToStaticMarkup(React.createElement(SecondMain, { closePanel() {} }))
  assert.ok(html.includes('4 行 × 4 列'))
  assert.ok(html.includes(selfRecipe.flowerName))
  assert.ok(html.includes(`${savedAfter.plan.metrics.parentCount}`))
  assert.ok(!html.includes('输入已修改，尚未重新计算'))

  // 返回对话按钮调用注入的 closePanel。
  const ghost = root.findAll(
    (node) => node.type === 'button' && node.props.className === 'fl-btn fl-btn-ghost',
  )[0]
  await act(async () => {
    ghost.props.onClick()
  })
  assert.equal(closed, 1)

  await act(async () => {
    renderer.unmount()
  })
  secondFixture.disposeAll()
  fixture.disposeAll()
})

test('筛选花系/品质后自动收敛到可选配方，不出现空选项', async () => {
  const { exports } = loadClient()
  const fixture = createContext()
  exports.apply(fixture.ctx)
  const Main = fixture.entries.find((entry) => entry.name === 'main').component
  let renderer
  await act(async () => {
    renderer = TestRenderer.create(React.createElement(Main, { closePanel() {} }))
  })
  const root = renderer.root
  const selects = root.findAll((node) => node.type === 'select')
  await act(async () => {
    selects[0].props.onChange({ target: { value: 'rose' } })
  })
  let allSelects = root.findAll((node) => node.type === 'select')
  assert.equal(allSelects[1].props.value, '全部', '玫瑰没有金色配方时品质筛选回到全部')
  assert.ok(allSelects[2].props.value.startsWith('rose-'))
  assert.ok(textOf(findOneByClass(root, 'fl-recipe-flower')).includes('月季'))

  await act(async () => {
    allSelects[1].props.onChange({ target: { value: '金' } })
  })
  allSelects = root.findAll((node) => node.type === 'select')
  assert.equal(allSelects[0].props.value, '全部', '金品质在所选花系不存在时花系回到全部')
  assert.equal(getRecipe(allSelects[2].props.value).quality, '金')
  assert.ok(textOf(findOneByClass(root, 'fl-recipe-preview')).includes('品质 · 金'))

  await act(async () => {
    allSelects[1].props.onChange({ target: { value: '紫' } })
  })
  allSelects = root.findAll((node) => node.type === 'select')
  assert.equal(getRecipe(allSelects[2].props.value).quality, '紫')
  await act(async () => {
    renderer.unmount()
  })
  fixture.disposeAll()
})

test('损坏或越界的本机存档安全回退并重新钳制输入', () => {
  const badStorage = createStorage({ [STORAGE_KEY]: '{broken-json' })
  const { exports: ex1 } = loadClient(badStorage)
  const fx1 = createContext()
  ex1.apply(fx1.ctx)
  const Main1 = fx1.entries.find((entry) => entry.name === 'main').component
  const html1 = renderToStaticMarkup(React.createElement(Main1, { closePanel() {} }))
  assert.ok(html1.includes('田内 6 行 × 6 列'))
  fx1.disposeAll()

  const outOfRange = createStorage({
    [STORAGE_KEY]: JSON.stringify({
      v: 1,
      inputs: { recipeId: '不存在', stockA: -50, stockB: 99999, rows: 999, cols: -2 },
      plan: { version: 1, recipeId: '不存在', cells: [] },
    }),
  })
  const { exports: ex2 } = loadClient(outOfRange)
  const fx2 = createContext()
  ex2.apply(fx2.ctx)
  const Main2 = fx2.entries.find((entry) => entry.name === 'main').component
  const html2 = renderToStaticMarkup(React.createElement(Main2, { closePanel() {} }))
  assert.ok(html2.includes('田内 12 行 × 2 列'))
  assert.ok(html2.includes('社区配方（当前筛选 48 条）'))
  assert.ok(html2.includes(`value="${DEFAULT_RECIPE_ID}"`))
  fx2.disposeAll()
})

test('手动摆放页：切页、换配方、点格摆放、右键擦除、自动重算并本机保存', async () => {
  const { exports, storage } = loadClient()
  const fixture = createContext()
  exports.apply(fixture.ctx)
  const Main = fixture.entries.find((entry) => entry.name === 'main').component
  let renderer
  await act(async () => {
    renderer = TestRenderer.create(React.createElement(Main, { closePanel() {} }))
  })
  const root = renderer.root

  const tabs = root.findAll((node) => node.type === 'button' && String(node.props.className || '').includes('fl-view-tab'))
  assert.equal(tabs.length, 2)
  assert.ok(textOf(tabs[0]).includes('自动排阵'))
  assert.ok(textOf(tabs[1]).includes('手动摆放'))
  const manualTab = tabs.find((node) => textOf(node).includes('手动摆放'))
  await act(async () => {
    manualTab.props.onClick()
  })
  assert.equal(tabs.find((node) => textOf(node).includes('手动摆放')).props['aria-selected'], true)
  assert.ok(textOf(findOneByClass(root, 'fl-results')).includes('手动摆放 · 出花率测算'))
  assert.ok(textOf(findOneByClass(root, 'fl-results')).includes('当日出花率'))
  assert.ok(textOf(findOneByClass(root, 'fl-results')).includes('停手自动重算'))

  const selects = root.findAll((node) => node.type === 'select')
  assert.equal(selects.length, 3)
  await act(async () => {
    selects[2].props.onChange({ target: { value: 'ice-W-H-B' } })
  })
  const waitUntil = async (predicate, message, timeout = 6000) => {
    const start = Date.now()
    while (!predicate()) {
      assert.ok(Date.now() - start < timeout, message)
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 30))
      })
    }
  }
  await waitUntil(
    () => textOf(findOneByClass(root, 'fl-result-recipe')).includes('白 × 奶黄 → 浅蓝（紫）'),
    '等待手动页切换到白 × 奶黄 → 浅蓝',
  )
  const cellsOf = () =>
    root.findAll(
      (node) =>
        node.type === 'button' &&
        typeof node.props.className === 'string' &&
        node.props.className.split(/\s+/).includes('fl-manual-cell'),
    )
  assert.equal(cellsOf().length, 36, '默认手动田块应有 6×6 个可编辑格')
  const cellText = cellsOf().map((node) => textOf(node))
  assert.ok(cellText.every((text) => text === '+'), '初始图纸全为空地')
  // 3×3 方块中，中心 (2,2) 摆奶黄，周围 7 株白，右下留一个空位：验证“七围一”由手动点格即可画出。
  const whiteIndexes = [0, 1, 2, 3, 5, 6, 7]
  await act(async () => {
    for (const index of whiteIndexes) cellsOf()[index].props.onClick()
  })
  assert.equal(textOf(findOneByClass(root, 'fl-manual-counts')).includes('白（甲）7 株'), true)
  const yellowBrush = root.findAll(
    (node) =>
      node.type === 'button' &&
      typeof node.props.className === 'string' &&
      node.props.className.split(/\s+/).includes('fl-brush') &&
      textOf(node).includes('奶黄'),
  )[0]
  assert.ok(yellowBrush)
  await act(async () => {
    yellowBrush.props.onClick()
  })
  await act(async () => {
    cellsOf()[4].props.onClick()
  })
  assert.equal(
    root.findAll((node) => typeof node.props.className === 'string' && node.props.className.split(/\s+/).includes('fl-cell-a')).length,
    7,
  )
  assert.equal(
    root.findAll((node) => typeof node.props.className === 'string' && node.props.className.split(/\s+/).includes('fl-cell-b')).length,
    1,
  )

  // 防抖结束前显示正在重算；结束后出花率与目标新色产量均应为正。
  assert.equal(findOneByClass(root, 'fl-results').props['aria-busy'], true)
  await waitUntil(
    () => findOneByClass(root, 'fl-results').props['aria-busy'] === false,
    '等待手动摆放自动重算完成',
  )
  const statValues = root.findAll(
    (node) => typeof node.props.className === 'string' && node.props.className.split(/\s+/).includes('fl-stat-value'),
  )
  assert.equal(statValues.length, 4)
  assert.ok(parseFloat(textOf(statValues[0])) > 0, '七围一非空摆法当日至少出一株子代的概率应大于 0')
  assert.ok(parseFloat(textOf(statValues[2])) > 0, '七围一非空摆法的目标新色日均产量应大于 0')
  assert.ok(textOf(findOneByClass(root, 'fl-results')).includes('出花率”指模拟当天至少落下一株子代的概率'))

  const savedManual = JSON.parse(storage.data.get(MANUAL_STORAGE_KEY))
  assert.equal(savedManual.v, 2)
  assert.equal(savedManual.view, 'manual')
  assert.equal(savedManual.workspace.activeId, 1)
  assert.equal(savedManual.workspace.schemes.length, 1)
  assert.equal(savedManual.workspace.schemes[0].manual.recipeId, 'ice-W-H-B')
  assert.equal(savedManual.workspace.schemes[0].manual.rows, 6)
  assert.equal(savedManual.workspace.schemes[0].manual.cols, 6)
  assert.equal(savedManual.workspace.schemes[0].manual.cells.length, 36)
  assert.equal(savedManual.workspace.schemes[0].manual.cells.filter((token) => token === 1).length, 7)
  assert.equal(savedManual.workspace.schemes[0].manual.cells[4], 2)
  const customSnapshot = storage.data.get(MANUAL_STORAGE_KEY)

  // 右键擦掉左上角一株白，再用白画笔点回去，验证两种摆放入口都落到同一状态。
  await act(async () => {
    cellsOf()[0].props.onContextMenu({ preventDefault() {} })
  })
  assert.equal(JSON.parse(storage.data.get(MANUAL_STORAGE_KEY)).workspace.schemes[0].manual.cells[0], 0)
  const whiteBrush = root.findAll(
    (node) =>
      node.type === 'button' &&
      typeof node.props.className === 'string' &&
      node.props.className.split(/\s+/).includes('fl-brush') &&
      textOf(node).includes('亲本甲'),
  )[0]
  assert.ok(whiteBrush)
  await act(async () => {
    whiteBrush.props.onClick()
  })
  await act(async () => {
    cellsOf()[0].props.onClick()
  })
  assert.equal(JSON.parse(storage.data.get(MANUAL_STORAGE_KEY)).workspace.schemes[0].manual.cells[0], 1)

  // 手动页重开：直接恢复手动页签、配方、格子与测算结果，不回到自动页。
  const reopened = loadClient(createStorage({ [MANUAL_STORAGE_KEY]: customSnapshot }))
  const reopenedFixture = createContext()
  reopened.exports.apply(reopenedFixture.ctx)
  const ReopenedMain = reopenedFixture.entries.find((entry) => entry.name === 'main').component
  const html = renderToStaticMarkup(React.createElement(ReopenedMain, { closePanel() {} }))
  assert.ok(html.includes('手动摆放 · 出花率测算'))
  assert.ok(html.includes('白 × 奶黄 → 浅蓝（紫）'))
  assert.ok(html.includes('已摆 8 株亲本，田内空位 28 格'))
  assert.ok(html.includes('fl-manual-grid'))
  assert.ok(html.includes('fl-cell-a'))
  assert.ok(html.includes('fl-cell-b'))
  reopenedFixture.disposeAll()

  // “载入当前自动排阵”把当前自动方案完整复制到手动图纸，而不是清空或生成二格一组。
  const autoSavedBefore = JSON.parse(storage.data.get(STORAGE_KEY))
  const loadAutoButton = root.findAll((node) => node.type === 'button' && textOf(node).includes('载入当前自动排阵'))[0]
  assert.ok(loadAutoButton)
  await act(async () => {
    loadAutoButton.props.onClick()
  })
  const savedAfterLoad = JSON.parse(storage.data.get(MANUAL_STORAGE_KEY))
  assert.equal(savedAfterLoad.view, 'manual')
  assert.equal(savedAfterLoad.workspace.schemes.length, 1)
  assert.equal(savedAfterLoad.workspace.schemes[0].manual.recipeId, autoSavedBefore.plan.recipeId)
  assert.equal(savedAfterLoad.workspace.schemes[0].manual.rows, autoSavedBefore.plan.rows)
  assert.equal(savedAfterLoad.workspace.schemes[0].manual.cols, autoSavedBefore.plan.cols)
  assert.deepEqual(savedAfterLoad.workspace.schemes[0].manual.cells, autoSavedBefore.plan.cells)
  await waitUntil(
    () => textOf(findOneByClass(root, 'fl-result-recipe')).includes('寒霜'),
    '载入自动排阵后应自动切回自动方案的配方并重算',
  )

  await act(async () => {
    renderer.unmount()
  })
  fixture.disposeAll()
})

test('手动页防跳动：重算状态不挤动田块，静止指针被布局重排到邻格也不会多摆一格', async () => {
  const { exports, storage } = loadClient()
  const fixture = createContext()
  exports.apply(fixture.ctx)
  const Main = fixture.entries.find((entry) => entry.name === 'main').component
  let renderer
  await act(async () => {
    renderer = TestRenderer.create(React.createElement(Main, { closePanel() {} }))
  })
  const root = renderer.root
  const manualTab = root
    .findAll((node) => node.type === 'button' && String(node.props.className || '').includes('fl-view-tab'))
    .find((node) => textOf(node).includes('手动摆放'))
  await act(async () => {
    manualTab.props.onClick()
  })
  const cellsOf = () =>
    root.findAll(
      (node) =>
        node.type === 'button' &&
        typeof node.props.className === 'string' &&
        node.props.className.split(' ').includes('fl-manual-cell'),
    )
  const savedCells = () =>
    JSON.parse(storage.data.get(MANUAL_STORAGE_KEY)).workspace.schemes.find(
      (scheme) =>
        scheme.id === JSON.parse(storage.data.get(MANUAL_STORAGE_KEY)).workspace.activeId,
    ).manual.cells

  assert.equal(
    root.findAll(
      (node) =>
        typeof node.props.className === 'string' &&
        node.props.className.split(' ').includes('fl-loading-note'),
    ).length,
    0,
  )
  assert.match(STYLES, /\.fl-manual-status-pill\s*\{[^}]*display:\s*inline-grid/)
  assert.match(STYLES, /\.fl-manual-status-copy\s*\{[^}]*grid-area:\s*1\s*\/\s*1/)
  assert.match(STYLES, /\.fl-manual-results \.fl-stat-sub\s*\{[^}]*min-height:/)

  // 按下第一格后立即进入忙碌态；提示只在标题胶囊内部叠放，不向田块上方插入新行。
  await act(async () => {
    cellsOf()[0].props.onPointerDown({ pointerType: 'mouse', button: 0, pointerId: 7, clientX: 40, clientY: 40 })
  })
  assert.equal(findOneByClass(root, 'fl-results').props['aria-busy'], true)
  assert.ok(textOf(findOneByClass(root, 'fl-manual-counts')).includes('白（甲）1 株'))
  assert.ok(textOf(findOneByClass(root, 'fl-manual-counts')).includes('田内空位 35 格'))
  assert.equal(savedCells()[0], 1)
  assert.equal(savedCells()[1], 0)
  assert.ok(textOf(cellsOf()[0]).includes('白'))
  assert.equal(textOf(cellsOf()[1]), '+')

  // 模拟“忙碌提示导致重排”：指针物理坐标未动，却收到了下一格的 pointerenter，必须忽略。
  await act(async () => {
    cellsOf()[1].props.onPointerEnter({ pointerId: 7, clientX: 40, clientY: 40 })
  })
  assert.equal(textOf(cellsOf()[1]), '+', '静止指针不应因布局重排而误涂相邻格')
  assert.equal(savedCells()[1], 0)

  // 真正拖动时坐标发生变化，仍应跨格连续摆放。
  await act(async () => {
    cellsOf()[1].props.onPointerEnter({ pointerId: 7, clientX: 92, clientY: 92 })
  })
  assert.ok(textOf(cellsOf()[1]).includes('白'))
  assert.equal(savedCells()[1], 1)

  // 浏览器在 pointerdown 之后补发的 click(detail > 0) 不再重复落笔；键盘 click(detail = 0) 仍可用。
  await act(async () => {
    cellsOf()[2].props.onClick({ detail: 1 })
  })
  assert.equal(textOf(cellsOf()[2]), '+', '同一次鼠标/触摸操作不能因 click 再次落格')
  assert.equal(savedCells()[2], 0)
  await act(async () => {
    cellsOf()[2].props.onClick({ detail: 0 })
  })
  assert.ok(textOf(cellsOf()[2]).includes('白'), '键盘触发的点击仍可摆放')
  assert.equal(savedCells()[2], 1)

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 220))
  })
  await act(async () => {
    renderer.unmount()
  })
  fixture.disposeAll()
})

test('手动页坏存档不会影响自动页，且会安全回退为默认手动图纸', async () => {
  const badManual = createStorage({ [MANUAL_STORAGE_KEY]: '{broken-manual' })
  const { exports } = loadClient(badManual)
  const fixture = createContext()
  exports.apply(fixture.ctx)
  const Main = fixture.entries.find((entry) => entry.name === 'main').component
  let renderer
  await act(async () => {
    renderer = TestRenderer.create(React.createElement(Main, { closePanel() {} }))
  })
  const root = renderer.root
  assert.ok(textOf(findOneByClass(root, 'fl-results')).includes('高期望方案'), '坏手动存档不应改变默认自动页')
  const tab = root
    .findAll((node) => node.type === 'button' && String(node.props.className || '').includes('fl-view-tab'))
    .find((node) => textOf(node).includes('手动摆放'))
  await act(async () => {
    tab.props.onClick()
  })
  assert.ok(textOf(findOneByClass(root, 'fl-result-recipe')).includes('寒霜'))
  assert.ok(textOf(findOneByClass(root, 'fl-manual-counts')).includes('田内空位 36 格'))
  const saved = JSON.parse(badManual.data.get(MANUAL_STORAGE_KEY))
  assert.equal(saved.view, 'manual')
  assert.equal(saved.v, 2)
  assert.equal(saved.workspace.schemes.length, 1)
  assert.equal(saved.workspace.schemes[0].manual.recipeId, DEFAULT_RECIPE_ID)
  assert.ok(saved.workspace.schemes[0].manual.cells.every((token) => token === 0))
  await act(async () => {
    renderer.unmount()
  })
  fixture.disposeAll()
})

test('手动方案页签：旧存档迁移、新增空白方案、独立编辑、页签实时显示出花率/花朵总数/目标花率/利用率并可切换关闭', async () => {
  const legacyManual = {
    recipeId: 'ice-W-H-B',
    rows: 3,
    cols: 3,
    cells: [1, 1, 1, 1, 2, 1, 1, 1, 0],
  }
  const expectedTab = (manual) => {
    const metrics = evaluateManualState(manual, { trials: MANUAL_TRIALS, seed: MANUAL_SEED }).metrics
    return {
      rate: `${(metrics.probAnyFlower * 100).toFixed(1)}%`,
      total: `${metrics.parentCount}株`,
      target: `${(metrics.probAtLeastOne * 100).toFixed(1)}%`,
      utilization:
        metrics.parentCount > 0 ? `${((metrics.probAnyFlower * 100) / metrics.parentCount).toFixed(2)}%/株` : '—',
    }
  }
  const assertTabMetrics = (node, expected, message = '') => {
    const text = textOf(node)
    const compact = text.replace(/\s+/g, '')
    assert.ok(compact.includes(`出花率${expected.rate}`), `${message}出花率应为 ${expected.rate}：${text}`)
    assert.ok(compact.includes(`花朵总数${expected.total}`), `${message}花朵总数应为 ${expected.total}：${text}`)
    assert.ok(compact.includes(`目标花率${expected.target}`), `${message}目标花率应为 ${expected.target}：${text}`)
    assert.ok(compact.includes(`利用率${expected.utilization}`), `${message}利用率应为 ${expected.utilization}：${text}`)
    const title = String(node.props.title)
    assert.ok(
      title.includes('花朵总数') &&
        title.includes('出花率÷花朵总数') &&
        title.includes('至少出 1 株目标新色') &&
        title.includes('田内亲本总株数'),
      `${message}页签悬停说明应解释四项指标及利用率口径：${title}`,
    )
  }
  const first = expectedTab(legacyManual)
  assert.notEqual(first.rate, '0.0%', '旧存档样例必须是真实的七围一出花布局')
  assert.notEqual(first.target, '0.0%', '旧存档样例应有目标新色概率')
  assert.equal(first.total, '8株', '花朵总数应是田内实际摆放的 8 株亲本，不是日均子代产量')
  assert.notEqual(first.utilization, '—', '有亲本的布局应计算出花朵利用率')
  assert.notEqual(first.rate, first.target, '出花率与目标花率必须分开计算')
  const storage = createStorage({
    [MANUAL_STORAGE_KEY]: JSON.stringify({ v: 1, view: 'manual', manual: legacyManual }),
  })
  const { exports } = loadClient(storage)
  const fixture = createContext()
  exports.apply(fixture.ctx)
  const Main = fixture.entries.find((entry) => entry.name === 'main').component
  let renderer
  await act(async () => {
    renderer = TestRenderer.create(React.createElement(Main, { closePanel() {} }))
  })
  const root = renderer.root
  const savedWorkspace = () => JSON.parse(storage.data.get(MANUAL_STORAGE_KEY)).workspace
  const schemeTabs = () =>
    root.findAll((node) => node.type === 'button' && node.props.role === 'tab' && String(node.props.id || '').startsWith('fl-scheme-tab-'))
  const waitUntil = async (predicate, message, timeout = 7000) => {
    const start = Date.now()
    while (!predicate()) {
      assert.ok(Date.now() - start < timeout, message)
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 30))
      })
    }
  }

  // v1 单图纸无损迁移为 v2 单方案；第一张页签同时带出当前四项指标。
  assert.equal(schemeTabs().length, 1)
  assert.ok(textOf(schemeTabs()[0]).includes('方案 1'))
  assertTabMetrics(schemeTabs()[0], first, '初始方案：')
  assert.equal(schemeTabs()[0].props['aria-selected'], true)
  assert.deepEqual(savedWorkspace(), {
    activeId: 1,
    nextId: 2,
    schemes: [{ id: 1, manual: legacyManual }],
  })
  assert.equal(root.findAll((node) => node.props['aria-label'] === '关闭方案 1').length, 0, '仅一张页签时不可关闭')

  // 新增空白页签：自动切换过去，继承配方和行列，但格子全空；四项指标立即展示空田结果。
  const empty = { rate: '0.0%', total: '0株', target: '0.0%', utilization: '—' }
  await act(async () => {
    findOneByClass(root, 'fl-scheme-add').props.onClick()
  })
  assert.equal(schemeTabs().length, 2)
  assert.ok(textOf(schemeTabs()[0]).includes('方案 1'))
  assertTabMetrics(schemeTabs()[0], first, '新增后第一张：')
  assert.equal(schemeTabs()[0].props['aria-selected'], false)
  assert.equal(schemeTabs()[1].props['aria-selected'], true)
  assert.ok(textOf(schemeTabs()[1]).includes('方案 2'))
  assertTabMetrics(schemeTabs()[1], empty, '新增空白方案：')
  const afterAdd = savedWorkspace()
  assert.deepEqual([afterAdd.activeId, afterAdd.nextId, afterAdd.schemes.length], [2, 3, 2])
  assert.deepEqual(afterAdd.schemes[0].manual, legacyManual)
  assert.equal(afterAdd.schemes[1].id, 2)
  assert.deepEqual(afterAdd.schemes[1].manual, {
    recipeId: 'ice-W-H-B',
    rows: 3,
    cols: 3,
    cells: new Array(9).fill(0),
  })
  await waitUntil(() => textOf(schemeTabs()[1]).includes('0.0%'), '新增空白方案应计算并显示 0.0% 出花率')
  assert.ok(!textOf(schemeTabs()[1]).includes('计算中'))
  assert.equal(findOneByClass(root, 'fl-results').props['aria-busy'], false)
  assert.ok(textOf(findOneByClass(root, 'fl-manual-counts')).includes('田内空位 9 格'))

  // 只编辑第二张：摆 6 白 + 1 奶黄（少一个邻花），页签 2 的四项指标实时更新且与页签 1 不同。
  const cellsOf = () =>
    root.findAll(
      (node) =>
        node.type === 'button' &&
        typeof node.props.className === 'string' &&
        node.props.className.split(' ').includes('fl-manual-cell'),
    )
  await act(async () => {
    for (const index of [0, 1, 2, 3, 5, 6]) cellsOf()[index].props.onClick()
  })
  const yellowBrush = root
    .findAll(
      (node) =>
        node.type === 'button' &&
        typeof node.props.className === 'string' &&
        node.props.className.split(' ').includes('fl-brush') &&
        textOf(node).includes('奶黄'),
    )[0]
  await act(async () => {
    yellowBrush.props.onClick()
  })
  await act(async () => {
    cellsOf()[4].props.onClick()
  })
  const secondManual = {
    recipeId: 'ice-W-H-B',
    rows: 3,
    cols: 3,
    cells: [1, 1, 1, 1, 2, 1, 1, 0, 0],
  }
  const second = expectedTab(secondManual)
  assert.notEqual(second.rate, first.rate, '两个不同布局的出花率应可区分')
  assert.equal(second.total, '7株', '第二张实际消耗 7 株亲本')
  assert.notEqual(second.total, first.total, '两个不同布局消耗的花朵总数应可区分')
  assert.notEqual(second.utilization, first.utilization, '花朵总数不同时利用率应能区分省花程度')
  assert.notEqual(second.target, first.target, '两个不同布局的目标花率应可区分')
  await waitUntil(
    () => {
      const compact = textOf(schemeTabs()[1]).replace(/\s+/g, '')
      return (
        compact.includes(`出花率${second.rate}`) &&
        compact.includes(`花朵总数${second.total}`) &&
        compact.includes(`目标花率${second.target}`) &&
        compact.includes(`利用率${second.utilization}`) &&
        findOneByClass(root, 'fl-results').props['aria-busy'] === false
      )
    },
    '第二张页签应重算并显示新布局的四项指标',
  )
  assertTabMetrics(schemeTabs()[1], second, '编辑后第二张：')
  const afterEdit = savedWorkspace()
  assert.deepEqual(afterEdit.schemes[1].manual, secondManual)
  assert.deepEqual(afterEdit.schemes[0].manual, legacyManual, '编辑当前方案不能改动其他方案图纸')
  assertTabMetrics(schemeTabs()[0], first, '切走编辑时旧页签：')
  assert.ok(textOf(findOneByClass(root, 'fl-result-recipe')).includes('方案 2'))

  // 切换到方案 1：图纸、结果和页签选中态都回到第一张，方案 2 的编辑不丢。
  await act(async () => {
    schemeTabs()[0].props.onClick()
  })
  assert.equal(savedWorkspace().activeId, 1)
  assert.equal(schemeTabs()[0].props['aria-selected'], true)
  assert.equal(schemeTabs()[1].props['aria-selected'], false)
  assert.equal(findOneByClass(root, 'fl-results').props['aria-busy'], false)
  assert.ok(textOf(findOneByClass(root, 'fl-result-recipe')).includes('方案 1'))
  assert.deepEqual(
    cellsOf().map((node) => textOf(node)).slice(0, 5),
    ['白', '白', '白', '白', '奶黄'],
  )
  assertTabMetrics(schemeTabs()[1], second, '切回方案 1 后第二张：')
  assert.deepEqual(savedWorkspace().schemes[1].manual, secondManual)

  // 再新增第三张（沿用第二张的当前刷子不影响数据），随后关闭活动页签：自动激活相邻方案，结果缓存被清理。
  await act(async () => {
    findOneByClass(root, 'fl-scheme-add').props.onClick()
  })
  assert.equal(schemeTabs().length, 3)
  assert.deepEqual([savedWorkspace().activeId, savedWorkspace().nextId], [3, 4])
  assert.ok(textOf(schemeTabs()[2]).includes('方案 3'))
  assertTabMetrics(schemeTabs()[2], empty, '第三张空白方案：')
  await waitUntil(() => textOf(schemeTabs()[2]).includes('0.0%'), '第三张空白方案应计算为 0.0%')
  await act(async () => {
    root.findAll((node) => node.props['aria-label'] === '关闭方案 3')[0].props.onClick()
  })
  assert.equal(schemeTabs().length, 2)
  assert.equal(savedWorkspace().activeId, 2, '关闭活动页签后激活原位置相邻页签')
  assert.deepEqual(savedWorkspace().schemes.map((item) => item.id), [1, 2])
  assert.equal(schemeTabs()[1].props['aria-selected'], true)
  await waitUntil(() => findOneByClass(root, 'fl-results').props['aria-busy'] === false, '关闭页签后应展示相邻方案结果')
  assert.ok(textOf(findOneByClass(root, 'fl-result-recipe')).includes('方案 2'))
  assertTabMetrics(schemeTabs()[1], second, '关闭第三张后：')

  // 关闭非活动方案 1：活动方案 2 保持选中；只剩一张时关闭按钮消失。
  await act(async () => {
    root.findAll((node) => node.props['aria-label'] === '关闭方案 1')[0].props.onClick()
  })
  assert.equal(schemeTabs().length, 1)
  assert.equal(savedWorkspace().activeId, 2)
  assert.deepEqual(savedWorkspace().schemes.map((item) => item.id), [2])
  assert.equal(root.findAll((node) => String(node.props['aria-label'] || '').startsWith('关闭方案 ')).length, 0)
  assert.ok(textOf(schemeTabs()[0]).includes('方案 1'), '页签编号按当前顺序显示')
  assertTabMetrics(schemeTabs()[0], second, '只剩方案 2 时：')

  // 刷新重开：非连续 id 的 v2 工作区也能恢复，布局、四项指标与选中方案不丢。
  const snapshot = storage.data.get(MANUAL_STORAGE_KEY)
  await act(async () => {
    renderer.unmount()
  })
  fixture.disposeAll()
  const reopenedStorage = createStorage({ [MANUAL_STORAGE_KEY]: snapshot })
  const reopened = loadClient(reopenedStorage)
  const reopenedFixture = createContext()
  reopened.exports.apply(reopenedFixture.ctx)
  const ReopenedMain = reopenedFixture.entries.find((entry) => entry.name === 'main').component
  let reopenedRenderer
  await act(async () => {
    reopenedRenderer = TestRenderer.create(React.createElement(ReopenedMain, { closePanel() {} }))
  })
  const reopenedRoot = reopenedRenderer.root
  const reopenedTabs = reopenedRoot.findAll(
    (node) =>
      node.type === 'button' &&
      node.props.role === 'tab' &&
      String(node.props.id || '').startsWith('fl-scheme-tab-'),
  )
  assert.equal(reopenedTabs.length, 1)
  assert.ok(textOf(reopenedTabs[0]).includes('方案 1'))
  assertTabMetrics(reopenedTabs[0], second, '刷新重开后：')
  assert.ok(textOf(findOneByClass(reopenedRoot, 'fl-result-recipe')).includes('方案 1'))
  assert.equal(JSON.parse(reopenedStorage.data.get(MANUAL_STORAGE_KEY)).workspace.schemes[0].manual.cells[6], 1)
  await act(async () => {
    reopenedRenderer.unmount()
  })
  reopenedFixture.disposeAll()
})

test('自动排阵不限库存：浅蓝限 5 株、白花不限时由搜索决定白花株数，并在重开后恢复', async () => {
  const { exports, storage } = loadClient()
  const fixture = createContext()
  exports.apply(fixture.ctx)
  const Main = fixture.entries.find((entry) => entry.name === 'main').component
  let renderer
  await act(async () => {
    renderer = TestRenderer.create(React.createElement(Main, { closePanel() {} }))
  })
  const root = renderer.root
  const initialSaved = JSON.parse(storage.data.get(STORAGE_KEY))
  assert.equal(initialSaved.inputs.unlimitedA, false, '旧口径默认仍是有限库存')
  assert.equal(initialSaved.inputs.unlimitedB, false)

  // 选「白 × 浅蓝 → 寒霜（金）」，只限制浅蓝库存 5 株。
  const selects = root.findAll((node) => node.type === 'select')
  await act(async () => {
    selects[2].props.onChange({ target: { value: 'ice-W-B-G' } })
  })
  assert.ok(textOf(findOneByClass(root, 'fl-recipe-preview')).includes('寒霜'))
  assert.ok(textOf(findOneByClass(root, 'fl-recipe-preview')).includes('品质 · 金'))
  await act(async () => {
    findFieldInput(root, '亲本乙 浅蓝').props.onChange({ target: { value: '5' } })
  })
  assert.equal(findFieldInput(root, '亲本乙 浅蓝').props.value, 5)
  const planBeforeToggle = JSON.stringify(JSON.parse(storage.data.get(STORAGE_KEY)).plan)

  const stockControl = (side) =>
    root.findAll(
      (node) => node.type === 'div' && node.props['data-stock'] === side,
    )[0]
  const unlimitedToggle = (side) =>
    stockControl(side).findAll(
      (node) => node.type === 'button' && node.props.className === 'fl-unlimited-toggle',
    )[0]
  assert.equal(unlimitedToggle('A').props['aria-pressed'], false)
  assert.equal(unlimitedToggle('B').props['aria-pressed'], false)
  await act(async () => {
    unlimitedToggle('A').props.onClick()
  })
  assert.equal(unlimitedToggle('A').props['aria-pressed'], true)
  assert.ok(textOf(unlimitedToggle('A')).includes('不限'))
  assert.ok(
    textOf(findOneByClass(root, 'fl-unlimited-value')).includes('最多按 36 株搜索'),
    '不限数量仍以 6×6 地块容量为物理上限',
  )
  assert.equal(stockControl('A').findAll((node) => node.type === 'input').length, 0)
  assert.equal(findFieldInput(root, '亲本乙 浅蓝').props.value, 5, '另一色有限库存保持原数字')
  const availabilityText = textOf(findOneByClass(root, 'fl-availability'))
  assert.ok(availabilityText.includes('不限'))
  assert.ok(availabilityText.includes('不是必须种满'))
  assert.ok(textOf(findOneByClass(root, 'fl-alert-warn')).includes('输入已修改，尚未重新计算'))

  const beforeCompute = JSON.parse(storage.data.get(STORAGE_KEY))
  assert.equal(beforeCompute.inputs.unlimitedA, true)
  assert.equal(JSON.stringify(beforeCompute.plan), planBeforeToggle, '只切换不限开关不会伪造新方案')
  assert.equal(beforeCompute.plan.unlimitedA, false)

  const computeButton = () =>
    root.findAll(
      (node) => node.type === 'button' && node.props.className === 'fl-btn fl-btn-primary',
    )[0]
  await act(async () => {
    computeButton().props.onClick()
  })
  assert.equal(findOneByClass(root, 'flower-layout-root').props['aria-busy'], true)
  const waitUntil = async (predicate, message, timeout = 8000) => {
    const start = Date.now()
    while (!predicate()) {
      assert.ok(Date.now() - start < timeout, message)
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 40))
      })
    }
  }
  await waitUntil(() => {
    const saved = JSON.parse(storage.data.get(STORAGE_KEY) || '{}')
    return (
      saved.plan?.unlimitedA === true &&
      findOneByClass(root, 'flower-layout-root').props['aria-busy'] === false
    )
  }, '等待不限库存的寒霜方案计算完成')

  const saved = JSON.parse(storage.data.get(STORAGE_KEY))
  assert.equal(saved.inputs.recipeId, 'ice-W-B-G')
  assert.equal(saved.inputs.stockB, 5)
  assert.equal(saved.inputs.unlimitedA, true)
  assert.equal(saved.inputs.unlimitedB, false)
  assert.equal(saved.plan.version, 2)
  assert.equal(saved.plan.recipeId, 'ice-W-B-G')
  assert.equal(saved.plan.unlimitedA, true)
  assert.equal(saved.plan.unlimitedB, false)
  assert.equal(saved.plan.stockA, 36, '不限的白花按地块容量参与搜索')
  assert.equal(saved.plan.stockB, 5)
  assert.equal(saved.plan.usedB, 5, '5 株浅蓝应全部上田')
  assert.ok(saved.plan.usedA > saved.plan.usedB * 2, '搜索应自行取用多株白花共享浅蓝')
  assert.ok(saved.plan.metrics.meanNew > 0.6, '寒霜日均期望应明显高于旧版一对一估算')
  const statsText = textOf(findOneByClass(root, 'fl-stats'))
  assert.ok(statsText.includes('（不限）'))
  assert.ok(statsText.includes('不限取用，不强制把库存或地块种满'))
  assert.equal(
    root.findAll(
      (node) =>
        typeof node.props.className === 'string' && node.props.className.includes('fl-alert-warn'),
    ).length,
    0,
    '计算完成后不应再提示输入未重算',
  )
  assert.equal(findFieldInput(root, '亲本乙 浅蓝').props.value, 5)

  // 刷新重开：旧档兼容无旗标；新档带不限旗标与对应方案，应直接恢复且不被误判为脏输入。
  const snapshot = storage.data.get(STORAGE_KEY)
  await act(async () => {
    renderer.unmount()
  })
  fixture.disposeAll()
  const reopened = loadClient(createStorage({ [STORAGE_KEY]: snapshot }))
  const reopenedFixture = createContext()
  reopened.exports.apply(reopenedFixture.ctx)
  const ReopenedMain = reopenedFixture.entries.find((entry) => entry.name === 'main').component
  const html = renderToStaticMarkup(React.createElement(ReopenedMain, { closePanel() {} }))
  assert.ok(html.includes('白 × 浅蓝 → 寒霜'))
  assert.ok(html.includes('aria-pressed="true"'))
  assert.ok(html.includes('最多按 36 株搜索'))
  assert.ok(html.includes('不限取用，不强制把库存或地块种满'))
  assert.ok(!html.includes('输入已修改，尚未重新计算'))
  reopenedFixture.disposeAll()
})
