/**
 * 社区配方数据：整理自 kazari-qwp/petit-planet-flower-breeding 的 references/rules.md
 * （2026-12-25 可取得的社区记录，13 花系 48 条配方）。属于玩家研究资料，不是官方数据。
 * 同系用字母代码表示花色；自交配方同样需要两株不同亲本。
 */

export const COMMUNITY_SOURCE = {
  name: 'kazari-qwp/petit-planet-flower-breeding',
  url: 'https://github.com/kazari-qwp/petit-planet-flower-breeding',
  file: 'references/rules.md',
  note: '社区实测与讨论整理 · 非官方',
}

export const QUALITY_CAPS = Object.freeze({ 蓝: 10, 紫: 8, 金: 6 })

export const FLOWER_NAMES = Object.freeze({
  ice: '冰凌花',
  ma: '大花马齿苋',
  bell: '风铃草',
  rose: '月季',
  daisy: '雏菊',
  lily: '百合',
  protea: '帝王花',
  amaryllis: '朱顶红',
  sunflower: '向日葵',
  agapanthus: '百子莲',
  dahlia: '小丽花',
  canna: '美人蕉',
  violet: '紫罗兰',
})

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
    cap: QUALITY_CAPS[quality],
  }
}

export const RECIPES = Object.freeze([
  recipe('ice', 'W', '白', 'O', '橙', 'H', '奶黄', '蓝'),
  recipe('ice', 'W', '白', 'R', '红', 'T', '奶桃', '蓝'),
  recipe('ice', 'W', '白', 'H', '奶黄', 'B', '浅蓝', '紫'),
  recipe('ice', 'W', '白', 'B', '浅蓝', 'G', '寒霜', '金'),
  recipe('ma', 'W', '白', 'P', '紫', 'E', '嫣红', '蓝'),
  recipe('ma', 'Y', '黄', 'P', '紫', 'A', '炽橙', '蓝'),
  recipe('ma', 'W', '白', 'E', '嫣红', 'T', '奶桃', '紫'),
  recipe('ma', 'Y', '黄', 'T', '奶桃', 'G', '绮霞', '金'),
  recipe('ma', 'T', '奶桃', 'T', '奶桃', 'F', '霞粉', '金'),
  recipe('bell', 'W', '白', 'W', '白', 'P', '浅粉', '蓝'),
  recipe('bell', 'C', '青', 'Y', '黄', 'B', '浅蓝', '蓝'),
  recipe('bell', 'Y', '黄', 'P', '浅粉', 'F', '绯粉', '紫'),
  recipe('bell', 'B', '浅蓝', 'F', '绯粉', 'G', '星漫', '金'),
  recipe('rose', 'P', '粉', 'B', '蓝', 'C', '紫霞', '蓝'),
  recipe('rose', 'T', '青', 'T', '青', 'H', '奶黄', '蓝'),
  recipe('rose', 'C', '紫霞', 'C', '紫霞', 'K', '黑绒', '紫'),
  recipe('daisy', 'Y', '黄', 'W', '白', 'P', '淡粉', '蓝'),
  recipe('daisy', 'C', '青', 'C', '青', 'S', '青夏', '蓝'),
  recipe('daisy', 'S', '青夏', 'P', '淡粉', 'V', '堇紫', '紫'),
  recipe('lily', 'W', '白', 'Y', '黄', 'H', '灿黄', '蓝'),
  recipe('lily', 'C', '青', 'C', '青', 'V', '紫霞', '蓝'),
  recipe('lily', 'V', '紫霞', 'V', '紫霞', 'K', '黑绒', '紫'),
  recipe('protea', 'P', '紫', 'W', '白', 'T', '奶桃', '蓝'),
  recipe('protea', 'R', '红', 'R', '红', 'M', '瑰茶', '蓝'),
  recipe('protea', 'M', '瑰茶', 'M', '瑰茶', 'S', '炽夏', '紫'),
  recipe('amaryllis', 'R', '红', 'W', '白', 'T', '奶桃', '蓝'),
  recipe('amaryllis', 'O', '橘', 'O', '橘', 'Y', '雀黄', '蓝'),
  recipe('amaryllis', 'Y', '雀黄', 'Y', '雀黄', 'S', '青夏', '紫'),
  recipe('sunflower', 'R', '红', 'Y', '黄', 'O', '炽橙', '蓝'),
  recipe('sunflower', 'G', '绿', 'G', '绿', 'H', '奶黄', '蓝'),
  recipe('sunflower', 'H', '奶黄', 'O', '炽橙', 'P', '淡粉', '紫'),
  recipe('agapanthus', 'W', '白', 'B', '蓝', 'L', '蓝白', '蓝'),
  recipe('agapanthus', 'W', '白', 'P', '紫', 'T', '奶桃', '蓝'),
  recipe('agapanthus', 'T', '奶桃', 'P', '紫', 'K', '黑绒', '紫'),
  recipe('agapanthus', 'W', '白', 'L', '蓝白', 'S', '摇篮', '紫'),
  recipe('dahlia', 'O', '橙', 'Y', '黄', 'P', '淡粉', '蓝'),
  recipe('dahlia', 'C', '青', 'Y', '黄', 'H', '奶黄', '蓝'),
  recipe('dahlia', 'P', '淡粉', 'P', '淡粉', 'V', '嫣紫', '紫'),
  recipe('dahlia', 'P', '淡粉', 'H', '奶黄', 'T', '奶桃', '紫'),
  recipe('canna', 'O', '橙', 'R', '红', 'T', '奶桃', '蓝'),
  recipe('canna', 'Y', '黄', 'Y', '黄', 'F', '炽金', '蓝'),
  recipe('canna', 'F', '炽金', 'F', '炽金', 'J', '玉金', '紫'),
  recipe('canna', 'T', '奶桃', 'J', '玉金', 'G', '香槟', '金'),
  recipe('violet', 'P', '粉', 'V', '紫', 'R', '嫣红', '蓝'),
  recipe('violet', 'P', '粉', 'C', '青', 'Y', '鹅黄', '蓝'),
  recipe('violet', 'R', '嫣红', 'V', '紫', 'N', '嫣夜', '紫'),
  recipe('violet', 'Y', '鹅黄', 'N', '嫣夜', 'S', '星什', '金'),
  recipe('violet', 'N', '嫣夜', 'N', '嫣夜', 'K', '雾绒', '金'),
])

export const DEFAULT_RECIPE_ID = 'ice-W-B-G'

export function getRecipe(id) {
  return RECIPES.find((item) => item.id === id) || RECIPES.find((item) => item.id === DEFAULT_RECIPE_ID)
}

export function flowerLabel(part) {
  return `${part.color}${part.code}`
}

export function recipeTitle(recipe) {
  return `${recipe.flowerName} · ${flowerLabel(recipe.parentA)} × ${flowerLabel(recipe.parentB)} → ${flowerLabel(recipe.target)}`
}
