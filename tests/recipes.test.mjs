import test from 'node:test'
import assert from 'node:assert/strict'
import {
  RECIPES,
  FLOWER_NAMES,
  QUALITY_CAPS,
  COMMUNITY_SOURCE,
  DEFAULT_RECIPE_ID,
  getRecipe,
  flowerLabel,
  recipeTitle,
} from '../src/recipes.js'

test('内置社区配方：48 条、13 个花系，字段与上限自洽', () => {
  assert.equal(RECIPES.length, 48)
  assert.equal(Object.keys(FLOWER_NAMES).length, 13)
  assert.deepEqual(QUALITY_CAPS, { 蓝: 10, 紫: 8, 金: 6 })

  const ids = new Set()
  for (const recipe of RECIPES) {
    assert.ok(!ids.has(recipe.id), `duplicate id: ${recipe.id}`)
    ids.add(recipe.id)
    assert.equal(FLOWER_NAMES[recipe.flowerId], recipe.flowerName)
    assert.equal(recipe.cap, QUALITY_CAPS[recipe.quality])
    assert.equal(typeof recipe.selfing, 'boolean')
    for (const part of [recipe.parentA, recipe.parentB, recipe.target]) {
      assert.ok(part.color && typeof part.color === 'string')
      assert.ok(part.code && typeof part.code === 'string')
    }
    assert.equal(
      recipe.id,
      `${recipe.flowerId}-${recipe.parentA.code}-${recipe.parentB.code}-${recipe.target.code}`,
    )
  }
  assert.equal(ids.size, 48)
  assert.ok(RECIPES.some((item) => item.selfing), '应包含自交配方')
  assert.ok(RECIPES.some((item) => !item.selfing), '应包含非自交配方')
  for (const familyId of Object.keys(FLOWER_NAMES)) {
    assert.ok(RECIPES.some((item) => item.flowerId === familyId), `花系 ${familyId} 应至少有一条配方`)
  }
})

test('配方查找、默认值与展示辅助函数', () => {
  const fallback = getRecipe('不存在的配方')
  assert.equal(fallback.id, DEFAULT_RECIPE_ID)
  assert.ok(RECIPES.some((item) => item.id === DEFAULT_RECIPE_ID))
  const first = RECIPES[0]
  assert.equal(getRecipe(first.id), first)
  assert.equal(flowerLabel({ color: '白', code: 'W' }), '白W')
  const title = recipeTitle(first)
  assert.ok(title.includes(first.flowerName))
  assert.ok(title.includes(first.target.color))
  assert.ok(title.includes('→'))
  assert.equal(COMMUNITY_SOURCE.url, 'https://github.com/kazari-qwp/petit-planet-flower-breeding')
  assert.equal(COMMUNITY_SOURCE.file, 'references/rules.md')
})
