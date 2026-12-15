// Amounts follow the original drink. Substitutions preserve the role of each
// ingredient, using plain drinks for dilution and small doses for seasoning.
const retailSubstitutions = {
  '100% 无糖蔓越莓汁': [['100% 混合莓果汁（优先含蔓越莓）', 1]],
  '100% 无糖石榴汁': [['100% 混合莓果汁（优先含石榴）', .75], ['100% 红葡萄汁', .25]],
  '澄清苹果汁': [['瓶装 100% 苹果汁', 1]],
  '100% 橙汁': [['瓶装 100% 橙汁', 1]],
  '100% 西柚汁': [['瓶装 100% 西柚汁', 1]],
  '菠萝汁（无额外加糖）': [['瓶装纯菠萝汁（无额外加糖）', 1]],
  '梨汁（无额外加糖）': [['瓶装梨汁（无额外加糖）', 1]],
  '白葡萄汁': [['瓶装 100% 白葡萄汁', 1]],
  '无糖草莓果泥': [['草莓果汁饮料', .8], ['原味无糖苏打水', .2]],
  '新鲜柠檬汁': [['小瓶纯柠檬汁（无糖）', 1]],
  '新鲜青柠汁': [['小瓶纯柠檬汁（无糖）', 1]],
  '无糖苏打水': [['原味无糖苏打水', 1]],
  '原味汤力水（含糖）': [['原味汤力汽水（有糖）', 1]],
  '姜汁汽水（含糖）': [['罐装姜汁汽水（有糖）', 1]],
  '原味糖浆（1∶1）': [['白砂糖包调的糖浆（糖与水等重）', 1]],
  '蜂蜜糖浆（1∶1）': [['蜂蜜包加水（蜂蜜与水等重）', 1]],
  '红糖糖浆（1∶1）': [['红糖加水（糖与水等重）', 1]],
  '纯枫糖浆': [['红糖加水（糖与水等重）', 1]],
  '迷迭香糖浆（1∶1）': [['白砂糖包调的糖浆（糖与水等重）', 1]],
  '肉桂糖浆（1∶1）': [['红糖加水（糖与水等重）', 1]],
  '新鲜姜汁': [['浓姜茶（即饮无糖姜汁，或姜茶包少水冲泡）', 1]],
  '姜糖浆（1∶1）': [['红糖加水（糖与水等重）', .85], ['浓姜茶（即饮无糖姜汁，或姜茶包少水冲泡）', .15]],
  '接骨木花糖浆（无酒精）': [['白砂糖包调的糖浆（糖与水等重）', .75], ['浓无糖茉莉茶', .25]],
  '温热无糖路易波士茶': [['瓶装无糖红茶（借它的茶感）', 1]],
  '温热无糖洋甘菊茶': [['瓶装无糖茉莉茶（借它的花香）', 1]],
  '泡好的无糖印度香料茶': [['瓶装无糖红茶（加入少许肉桂和姜）', 1]],
  '泡好的无糖红茶': [['瓶装无糖红茶', 1]],
  '无糖冷萃咖啡': [['无糖瓶装黑咖啡（冷萃优先）', 1]],
  '热浓黑咖啡（无糖）': [['现售热美式（无糖，少水）', 1]],
  '现萃后放凉的浓缩咖啡': [['现售双份浓缩咖啡（放凉）', 1]],
  '放凉的浓缩咖啡': [['现售浓黑咖啡（无糖、放凉）', 1]],
  '浓缩咖啡（可用低咖啡因）': [['现售浓黑咖啡（无糖）', 1]],
  '可可糖浆（无酒精）': [['即溶可可粉用少量热水调成浓浆', 1]],
  '全脂牛奶': [['盒装全脂纯牛奶', 1]],
  '无糖燕麦奶': [['盒装无糖燕麦奶', 1]],
  '无糖椰奶饮料': [['盒装椰乳（优先无糖）', 1]],
  '淡奶油': [['原味淡奶油（小盒，保持冷藏）', 1]],
  '伦敦干金酒': [['原味干金酒（小瓶装）', 1, 40]],
  '金酒': [['原味干金酒（小瓶装）', 1, 40]],
  '白朗姆': [['白朗姆（小瓶装）', 1, 40]],
  '陈年朗姆': [['深色朗姆（小瓶装）', 1, 40]],
  '波本威士忌': [['美式威士忌（小瓶装，波本优先）', 1, 40]],
  '黑麦威士忌': [['美式威士忌（小瓶装，波本优先）', 1, 40]],
  '干邑白兰地': [['普通葡萄白兰地（小瓶装）', 1, 40]],
  '龙舌兰酒': [['银色龙舌兰（小瓶装）', 1, 40]],
  '伏特加': [['原味伏特加（小瓶装）', 1, 40]],
  '柑橘风味伏特加': [['原味伏特加（小瓶装）', 1, 40]],
  '干型桃红起泡酒': [['小瓶干型桃红起泡酒', 1, 12]],
  '干白葡萄酒': [['小瓶干白葡萄酒', 1, 12]],
  '干红葡萄酒': [['小瓶干红葡萄酒', 1, 13]],
  '干味美思': [['小瓶清爽型干白葡萄酒', 1, 12]],
  '红甜味美思': [['小瓶干红葡萄酒', .82, 13], ['瓶装无糖红茶', .10], ['白砂糖包调的糖浆（糖与水等重）', .08]],
  '橙味利口酒': [['原味伏特加（小瓶装）', .8, 40], ['瓶装 100% 橙汁', .12], ['白砂糖包调的糖浆（糖与水等重）', .08]],
  '芳香苦精（约 2 dash）': [['浓无糖红茶（冷却）', 1]],
  '意式红苦酒': [['原味伏特加（小瓶装）', .45, 40], ['小瓶干红葡萄酒', .32, 13], ['原味汤力汽水（有糖，提前搅至无气泡）', .23]],
  '爱尔兰奶油利口酒': [['美式威士忌（小瓶装，波本优先）', .42, 40], ['原味淡奶油（小盒，保持冷藏）', .4], ['盒装巧克力牛奶', .18]],
  '深色可可利口酒': [['原配方基酒', .58, 40], ['即溶可可粉用少量热水调成浓浆', .42]],
  '咖啡利口酒': [['原配方基酒', .5, 40], ['无糖瓶装黑咖啡（冷萃优先）', .30], ['红糖加水（糖与水等重）', .20]],
};

const extraRetailNotes = {
  'cranberry-fizz': '莓果汁负责酸香和颜色，金酒保留杜松子风味；迷迭香用于补松枝香。',
  'ruby-cosmo': '用原味伏特加和橙汁做底，沿杯口挤橙皮油，补回原版的柑橘香。',
  'grapefruit-negroni': '干红提供颜色和单宁，无气汤力水补苦味，西柚皮补香。苦味会比红苦酒更轻。',
  'cocoa-martini': '保留淡奶油和白兰地，用浓可可浆补巧克力香，出杯仍是奶油质地。',
};

function makeConvenienceRecipe(original) {
  const changes = [];
  const mainSpirit = original.ingredients.find(([, , abv]) => abv >= 35 && abv <= 43);
  const retailSpirit = mainSpirit && retailSubstitutions[mainSpirit[0]]?.[0][0];
  const ingredients = original.ingredients.flatMap(([name, ml, abv]) => {
    const replacements = retailSubstitutions[name];
    if (!replacements) return [[name, ml, abv]];
    const packaged = replacements.map(([product, fraction, strength]) => [
      product === '原配方基酒' ? retailSpirit || '原味伏特加（小瓶装）' : product,
      roundMl(ml * fraction),
      strength,
    ]);
    changes.push(`${name} → ${packaged.map(([product, volume]) => `${product} ${volume} ml`).join(' ＋ ')}`);
    return packaged;
  });
  const spice = original.ingredients.some(([name]) => /肉桂糖浆|印度香料茶/.test(name));
  const rosemary = original.ingredients.some(([name]) => /迷迭香糖浆/.test(name));
  const garnish = [
    original.garnish,
    spice && '调入一小撮肉桂粉，补原版的香料香',
    rosemary && '拍一小枝迷迭香放入底料中浸约 2 分钟，再取出',
  ].filter(Boolean).join('。');
  const store = {
    ...original,
    id: `${original.id}--store`,
    version: 'store',
    home: undefined,
    english: '',
    intro: '',
    ingredients: combineIngredients(ingredients),
    changes,
    garnish,
    balance: extraRetailNotes[original.baseId] || `${original.balance} 包装饮料按标签选择无糖、有糖或纯果汁款，相同名称的不同产品甜度仍可能略有不同。`,
  };
  store.steps = mixSteps(store);
  return store;
}

function findRecipeVersion(recipe, version) {
  const originalId = recipe.id.replace(/--(?:home|store)$/, '');
  const original = recipeById.get(originalId);
  if (version === 'store') return recipeById.get(`${originalId}--store`);
  return version === 'home' ? original.home : original;
}

function storeShoppingTip(recipe) {
  const alcohol = recipe.ingredients.find(([, , abv]) => abv);
  const basic = '优先找盒装果汁、无糖茶、气泡饮和小包装乳品，品项随门店而异。糖浆可先用糖包按表中比例冲开，放凉后量取。';
  if (!alcohol) return `${basic} 无酒精版请选标示无酒精的原料。`;
  if (alcohol[2] >= 35) return `${basic} 若缺所需的小瓶基酒，可换同类、同度数的常规装，或选择低度档试另一款。`;
  return `${basic} 酒饮按材料表核对瓶标酒精度和甜度。`;
}

for (const recipe of [...LEGACY_RECIPES, ...RECIPES]) {
  const storeRecipe = makeConvenienceRecipe(recipe);
  recipeById.set(storeRecipe.id, storeRecipe);
}
