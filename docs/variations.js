// Each scene keeps the base drink's technique. The entries split off a measured
// part of an existing ingredient, keeping total volume and dilution comparable.
// Order within each row is date, solo, party. Friends uses the original balance.
const accents = {
  'cranberry-fizz': [[2, 3, '新鲜青柠汁', '青柠'], [1, 15, '泡好并放凉的无糖红茶', '红茶'], [1, 15, '100% 橙汁', '甜橙']],
  'snow-cranberry': [[1, 20, '白葡萄汁', '白葡萄'], [1, 20, '泡好并放凉的无糖红茶', '红茶'], [1, 25, '100% 橙汁', '甜橙']],
  'pomegranate-ade': [[0, 20, '白葡萄汁', '白葡萄'], [0, 20, '泡好并放凉的无糖绿茶', '绿茶'], [0, 20, '100% 橙汁', '甜橙']],
  'ruby-vermouth': [[2, 2, '新鲜青柠汁', '青柠'], [1, 10, '泡好并放凉的无糖红茶', '红茶'], [1, 10, '100% 橙汁', '甜橙']],
  'cranberry-daiquiri': [[2, 5, '新鲜柠檬汁', '柠檬'], [1, 5, '泡好并放凉的浓无糖红茶', '红茶'], [1, 5, '100% 橙汁', '甜橙']],
  'ruby-cosmo': [[3, 4, '新鲜柠檬汁', '柠檬'], [2, 5, '100% 无糖石榴汁', '石榴'], [2, 5, '100% 橙汁', '甜橙']],
  'mint-soda': [[0, 8, '新鲜柠檬汁', '柠檬'], [2, 25, '泡好并放凉的无糖绿茶', '绿茶'], [2, 25, '澄清苹果汁', '苹果']],
  'forest-collins': [[1, 6, '新鲜青柠汁', '青柠'], [3, 20, '泡好并放凉的无糖绿茶', '绿茶'], [3, 20, '澄清苹果汁', '苹果']],
  'snow-mojito': [[1, 6, '新鲜柠檬汁', '柠檬'], [3, 18, '泡好并放凉的无糖绿茶', '绿茶'], [3, 18, '澄清苹果汁', '苹果']],
  'mint-southside': [[1, 8, '新鲜柠檬汁', '柠檬'], [1, 5, '泡好并放凉的浓无糖绿茶', '绿茶'], [1, 6, '100% 西柚汁', '西柚']],
  'pine-martini': [[0, 5, '干味美思', '柔和', 18], [1, 5, '伦敦干金酒', '干爽', 40], [0, 8, '伏特加', '轻杜松', 40]],
  'warm-apple': [[0, 20, '100% 橙汁', '甜橙'], [0, 25, '泡好的无糖乌龙茶', '乌龙'], [0, 15, '泡好的浓姜茶（无糖）', '姜茶']],
  'apple-vermouth': [[1, 18, '100% 橙汁', '甜橙'], [1, 20, '泡好的无糖乌龙茶', '乌龙'], [1, 15, '泡好的浓姜茶（无糖）', '姜茶']],
  'cider-ginger': [[1, 12, '100% 橙汁', '甜橙'], [1, 18, '泡好并放凉的无糖乌龙茶', '乌龙'], [1, 15, '白葡萄汁', '白葡萄']],
  'apple-toddy': [[2, 18, '100% 橙汁', '甜橙'], [2, 24, '泡好的无糖乌龙茶', '乌龙'], [2, 24, '泡好的浓姜茶（无糖）', '姜茶']],
  'ginger-sour': [[1, 7, '100% 橙汁', '甜橙'], [1, 5, '泡好并放凉的浓无糖红茶', '红茶'], [2, 5, '红糖糖浆（1∶1）', '红糖']],
  'maple-fashioned': [[1, 2, '蜂蜜糖浆（1∶1）', '蜂蜜'], [0, 12, '黑麦威士忌', '黑麦', 40], [1, 3, '红糖糖浆（1∶1）', '红糖']],
  'cocoa-latte': [[0, 35, '无糖燕麦奶', '燕麦'], [0, 25, '泡好的浓无糖红茶', '红茶'], [1, 10, '全脂牛奶', '牛乳']],
  'coffee-tonic': [[1, 8, '泡好并放凉的浓无糖红茶', '红茶'], [2, 20, '无糖苏打水', '轻苦'], [2, 15, '姜汁汽水（含糖）', '姜汽水']],
  'irish-cocoa': [[1, 35, '无糖燕麦奶', '燕麦'], [1, 25, '泡好的浓无糖红茶', '红茶'], [1, 20, '浓缩咖啡（可用低咖啡因）', '摩卡']],
  'cocoa-martini': [[2, 12, '全脂牛奶', '柔乳'], [2, 8, '放凉的浓缩咖啡', '摩卡'], [2, 10, '无糖燕麦奶', '燕麦']],
  'night-espresso': [[0, 12, '陈年朗姆', '朗姆', 40], [0, 10, '干邑白兰地', '白兰地', 40], [3, 3, '红糖糖浆（1∶1）', '红糖']],
};

// Each substitution specifies the complete replacement for the given amount.
// The last value on alcoholic ingredients is the bottle ABV used in estimates.
const substitutions = {
  '金酒': [['原味干金酒', 1, 40]],
  '伦敦干金酒': [['原味伏特加', 1, 40]],
  '白朗姆': [['普通清淡型白朗姆', 1, 40]],
  '陈年朗姆': [['普通深色朗姆', 1, 40]],
  '波本威士忌': [['普通美式威士忌', 1, 40]],
  '黑麦威士忌': [['波本威士忌', 1, 40]],
  '柑橘风味伏特加': [['原味伏特加', 1, 40]],
  '干邑白兰地': [['普通葡萄白兰地', 1, 40]],
  '伏特加': [['原味伏特加', 1, 40]],
  '红甜味美思': [['干红葡萄酒', .76, 13], ['原味伏特加', .15, 40], ['橘皮香料红茶（浓，无糖）', .05], ['红糖糖浆（1∶1）', .04]],
  '干味美思': [['干白葡萄酒', .75, 12], ['原味伏特加', .22, 40], ['浓无糖绿茶（放凉）', .03]],
  '意式红苦酒': [['干红葡萄酒', .42, 13], ['原味伏特加', .46, 40], ['橘皮香料红茶（浓，无糖）', .08], ['红糖糖浆（1∶1）', .04]],
  '橙味利口酒': [['原味伏特加', .85, 40], ['原味糖浆（1∶1）', .15]],
  '爱尔兰奶油利口酒': [['普通美式威士忌', .43, 40], ['淡奶油', .35], ['红糖糖浆（1∶1）', .22]],
  '深色可可利口酒': [['原味伏特加', .6, 40], ['自制可可糖浆', .4]],
  '咖啡利口酒': [['原味伏特加', .5, 40], ['浓黑咖啡（放凉）', .3], ['红糖糖浆（1∶1）', .2]],
  '芳香苦精（约 2 dash）': [['橘皮香料红茶（浓，无糖）', 1]],
  '原味糖浆（1∶1）': [['冰糖糖浆（1∶1）', 1]],
  '迷迭香糖浆（1∶1）': [['白糖糖浆（1∶1，浸一小枝迷迭香）', 1]],
  '蜂蜜糖浆（1∶1）': [['家用蜂蜜与水等重调和', 1]],
  '纯枫糖浆': [['红糖糖浆（1∶1）', 1.15]],
  '100% 无糖蔓越莓汁': [['以蔓越莓为主的 100% 混合莓果汁', .94], ['新鲜柠檬汁', .06]],
  '100% 无糖石榴汁': [['以石榴为主的 100% 混合莓果汁', .94], ['新鲜柠檬汁', .06]],
  '原味汤力水（含糖）': [['瓶装有糖汤力汽水', 1]],
  '姜汁汽水（含糖）': [['无糖苏打水', .89], ['原味糖浆（1∶1）', .09], ['新鲜姜汁', .02]],
  '泡好的无糖红茶': [['泡好的无糖乌龙茶', 1]],
  '现萃后放凉的浓缩咖啡': [['浓黑咖啡（放凉）', 1]],
  '放凉的浓缩咖啡': [['浓黑咖啡（放凉）', 1]],
  '浓缩咖啡（可用低咖啡因）': [['浓黑咖啡', 1]],
  '可可糖浆（无酒精）': [['自制可可糖浆', 1]],
  '淡奶油': [['盒装原味淡奶油', 1]],
  '龙舌兰酒': [['白朗姆', 1, 40]],
  '干型桃红起泡酒': [['干白葡萄酒', .75, 12], ['无糖苏打水', .25]],
  '干白葡萄酒': [['家用清爽型干白葡萄酒', 1, 12]],
  '干红葡萄酒': [['干红葡萄酒（不同品种）', 1, 12]],
  '菠萝汁（无额外加糖）': [['瓶装 100% 菠萝汁', 1]],
  '100% 西柚汁': [['瓶装 100% 西柚汁', 1]],
  '白葡萄汁': [['澄清苹果汁', 1]],
  '梨汁（无额外加糖）': [['澄清苹果汁', 1]],
  '温热无糖路易波士茶': [['泡好的无糖红茶', 1]],
  '温热无糖洋甘菊茶': [['洋甘菊茶包冲泡（无糖）', 1]],
  '泡好的无糖印度香料茶': [['红茶包冲泡，加少量肉桂和姜', 1]],
  '无糖燕麦奶': [['全脂牛奶', 1]],
  '无糖椰奶饮料': [['盒装原味无糖椰乳', 1]],
  '无糖冷萃咖啡': [['浓黑咖啡（放凉）', 1]],
  '红糖糖浆（1∶1）': [['冰糖糖浆（1∶1）', 1]],
  '姜糖浆（1∶1）': [['原味糖浆（1∶1）', .9], ['新鲜姜汁', .1]],
  '肉桂糖浆（1∶1）': [['红糖糖浆（1∶1，加一小撮肉桂粉）', 1]],
  '接骨木花糖浆（无酒精）': [['原味糖浆（1∶1）', .8], ['浓无糖茉莉茶', .2]],
};

const homeSpecialtyIngredients = new Set([
  '伦敦干金酒', '黑麦威士忌', '干邑白兰地', '柑橘风味伏特加', '龙舌兰酒',
  '红甜味美思', '干味美思', '意式红苦酒', '芳香苦精（约 2 dash）',
  '橙味利口酒', '爱尔兰奶油利口酒', '深色可可利口酒', '咖啡利口酒',
  '接骨木花糖浆（无酒精）', '迷迭香糖浆（1∶1）', '肉桂糖浆（1∶1）',
  '姜糖浆（1∶1）', '可可糖浆（无酒精）', '纯枫糖浆',
]);

const homeBaseFallbacks = {
  'cranberry-fizz': '金酒',
  'grapefruit-negroni': '金酒',
  'rosemary-vesper': '金酒',
  'mint-julep': '波本威士忌',
  'spiced-rum-coffee-short': '陈年朗姆',
};

const homeUseBaseSpirit = new Set([
  '红甜味美思', '干味美思', '意式红苦酒', '橙味利口酒', '深色可可利口酒', '咖啡利口酒',
]);

const homeSubstitutions = {
  'cranberry-fizz': ['金酒', '100% 无糖蔓越莓汁'],
  'snow-cranberry': ['100% 无糖蔓越莓汁', '原味糖浆（1∶1）'],
  'pomegranate-ade': ['100% 无糖石榴汁', '原味糖浆（1∶1）'],
  'ruby-vermouth': ['红甜味美思', '原味汤力水（含糖）'],
  'cranberry-daiquiri': ['白朗姆', '100% 无糖蔓越莓汁'],
  'ruby-cosmo': ['柑橘风味伏特加', '橙味利口酒'],
  'mint-soda': ['原味糖浆（1∶1）'],
  'forest-collins': ['金酒', '迷迭香糖浆（1∶1）'],
  'snow-mojito': ['白朗姆', '原味糖浆（1∶1）'],
  'mint-southside': ['金酒', '原味糖浆（1∶1）'],
  'pine-martini': ['伦敦干金酒', '干味美思'],
  'warm-apple': ['泡好的无糖红茶'],
  'apple-vermouth': ['红甜味美思'],
  'cider-ginger': ['波本威士忌', '姜汁汽水（含糖）'],
  'apple-toddy': ['波本威士忌', '蜂蜜糖浆（1∶1）'],
  'ginger-sour': ['波本威士忌', '蜂蜜糖浆（1∶1）'],
  'maple-fashioned': ['波本威士忌', '纯枫糖浆', '芳香苦精（约 2 dash）'],
  'cocoa-latte': ['浓缩咖啡（可用低咖啡因）', '可可糖浆（无酒精）'],
  'coffee-tonic': ['陈年朗姆', '放凉的浓缩咖啡', '原味汤力水（含糖）'],
  'irish-cocoa': ['爱尔兰奶油利口酒', '可可糖浆（无酒精）'],
  'cocoa-martini': ['深色可可利口酒', '干邑白兰地', '淡奶油'],
  'night-espresso': ['咖啡利口酒', '现萃后放凉的浓缩咖啡'],
};

const sceneAccentIndex = { date: 0, solo: 1, party: 2 };
const mintInMix = { 'mint-soda': 8, 'snow-mojito': 8, 'mint-southside': 6 };
const roundMl = value => Math.round(value * 10) / 10;

function combineIngredients(ingredients) {
  const combined = new Map();
  for (const [name, volume, abv = 0] of ingredients) {
    const key = JSON.stringify([name, abv]);
    const total = (combined.get(key)?.[1] || 0) + volume;
    combined.set(key, [name, roundMl(total), abv]);
  }
  return [...combined.values()];
}

function mixSteps(recipe) {
  const mint = mintInMix[recipe.baseId];
  const finish = `装饰用料按上面的「香气与装饰」准备。`;
  const botanical = recipe.botanical || (mint ? `${mint} 片薄荷叶` : '');
  const prepare = botanical ? `把${botanical}放入摇壶，用勺背轻压一次。` : '';
  if (recipe.service === 'coffee-float') {
    return ['预热耐热杯，倒入热咖啡和糖浆搅匀。', '离火加入基酒。将冷淡奶油稍微打稠，沿勺背轻轻倒在液面。', '让咖啡穿过奶油层入口。'];
  }
  if (recipe.service === 'julep') {
    return [`把${botanical}与糖浆放入杯中，轻压一次，再加入基酒。`, '填满碎冰，搅至杯壁起霜，再补一点碎冰。', finish];
  }
  switch (recipe.method) {
    case 'build':
      if (recipe.baseId === 'coffee-tonic' || recipe.service === 'coffee-tonic') {
        return ['将材料表里的基酒或糖浆先倒进杯子，然后加满冰。', '倒入冰镇气泡材料，最后将放凉的咖啡或咖啡茶底慢慢倒在冰上。', `饮前轻搅。${finish}`];
      }
      return [`${botanical ? `把${botanical}放入杯中，用勺背轻压一次。` : ''}先倒入材料表中所有无气泡液体，轻搅均匀。`, '加冰，再沿杯壁倒入冰镇气泡材料，从杯底轻提一次。', finish];
    case 'shake':
      return [`${prepare}倒入材料表中的液体${recipe.mixIn ? `，加${recipe.mixIn}` : ''}，加满冰，用力摇约 12 秒。`, `双重过滤入冰镇杯。${recipe.glass === '加冰古典杯' ? '杯中预先放入新冰。' : ''}`, finish];
    case 'stir':
      return ['量取材料表中的液体，加冰搅拌约 20–25 秒。', '过滤到对应杯中。用古典杯时可预先放入一块大冰。', finish];
    case 'warm': {
      const appleInfusion = ['warm-apple', 'apple-vermouth'].includes(recipe.baseId);
      return [
        appleInfusion ? '把苹果汁、果汁或茶底与肉桂棒小火加热至冒热气，关火浸约 3 分钟后取出肉桂棒。' : `将无酒精底料加温到冒热气，避免沸腾。${recipe.steep ? `关火后放入${recipe.steep}，浸约 2 分钟取出。` : ''}柠檬汁留到关火后加入。`,
        '离火后加入剩余材料，含酒精材料也在这一步加入。搅匀，倒入预热的耐热杯。',
        finish,
      ];
    }
  }
}

function makeHomeRecipe(recipe) {
  const options = recipe.homeIngredients || homeSubstitutions[recipe.baseId] || [];
  const matching = options.filter(name => recipe.ingredients.some(([ingredient]) => ingredient === name));
  const everyday = matching.find(name => /糖浆|咖啡|茶|利口酒/.test(name)) || matching[0];
  const replacing = new Set(recipe.ingredients.map(([name]) => name).filter(name => homeSpecialtyIngredients.has(name)));
  const baseFallback = homeBaseFallbacks[recipe.baseId];
  if (baseFallback && recipe.ingredients.some(([name]) => name === baseFallback)) replacing.add(baseFallback);
  if (!replacing.size && everyday) replacing.add(everyday);
  const base = recipe.ingredients.find(([name, , abv]) => abv >= 35 && !homeUseBaseSpirit.has(name) && !/苦精/.test(name));
  const baseName = base && (base[0] === '金酒' && baseFallback === '金酒'
    ? '原味伏特加'
    : replacing.has(base[0]) ? substitutions[base[0]][0][0] : base[0]);
  const changes = [];
  const ingredients = recipe.ingredients.flatMap(ingredient => {
    const [name, volume] = ingredient;
    if (!replacing.has(name)) return [ingredient];
    let formula = substitutions[name];
    if (name === '金酒' && baseFallback === name) formula = [['原味伏特加', 1, 40]];
    if (recipe.level === 'light' && name === '红甜味美思') {
      formula = [['干红葡萄酒', .9, 13], ['橘皮香料红茶（浓，无糖）', .06], ['红糖糖浆（1∶1）', .04]];
    }
    if (recipe.level === 'light' && name === '干味美思') {
      formula = [['干白葡萄酒', .95, 12], ['浓无糖绿茶（放凉）', .05]];
    }
    const targetVolume = Math.round(volume * formula.reduce((total, [, fraction]) => total + fraction, 0) * 2) / 2;
    let remaining = targetVolume;
    const replacement = formula.map(([newName, fraction, abv], index) => {
      const ml = index === formula.length - 1 ? remaining : Math.round(volume * fraction * 2) / 2;
      remaining -= ml;
      return [baseName && newName === '原味伏特加' && homeUseBaseSpirit.has(name) ? baseName : newName, ml, abv];
    });
    const measured = replacement.filter(([, ml]) => ml > 0);
    changes.push(`${name} ${volume} ml → ${measured.map(([n, ml]) => `${n} ${ml} ml`).join(' + ')}`);
    return measured;
  });
  const usesTea = ingredients.some(([name]) => name === '橘皮香料红茶（浓，无糖）');
  const usesGreenTea = ingredients.some(([name]) => name === '浓无糖绿茶（放凉）') && replacing.has('干味美思');
  const usesCocoa = ingredients.some(([name]) => name === '自制可可糖浆');
  const ginSwap = replacing.has('伦敦干金酒') || (baseFallback === '金酒' && replacing.has(baseFallback));
  const citrus = ['橙味利口酒', '柑橘风味伏特加'].some(name => replacing.has(name));
  const prep = [
    usesTea && '橘皮香料红茶用 1 袋红茶、40 ml 热水、1 片洗净的薄橘皮和少许肉桂冲泡 4 分钟，滤清放凉后按表量取。',
    usesGreenTea && '绿茶用少量热水泡浓，放凉后按表量取。出杯时在杯口挤一小片柠檬皮补香。',
    usesCocoa && '可可糖浆用 10 克无糖可可粉、30 克白糖和 30 克热水搅匀，放凉后量取。',
    replacing.has('迷迭香糖浆（1∶1）') && '白糖糖浆中放入一小枝拍过的迷迭香，浸 3 分钟后取出，放凉后量取。',
    ginSwap && '把薄柠檬皮和一小枝迷迭香放入量好的伏特加，浸 5 分钟后取出，给伏特加补一点柑橘和松枝香。',
    citrus && '用洗净的薄橙皮在杯口挤出皮油，补回橙酒的香气。',
    replacing.has('龙舌兰酒') && '用白朗姆保留清爽酒体，沿杯口挤一片青柠皮补香。尾韵会少一些龙舌兰的草本气息。',
  ].filter(Boolean);
  const flavorNotes = [
    replacing.has('红甜味美思') && '干红提供葡萄和单宁，少量红糖与香料茶补甜香。',
    replacing.has('干味美思') && '干白保留清爽的酒体，绿茶带一点干涩，柠檬皮提香。',
    replacing.has('意式红苦酒') && '浓茶和橘皮补苦香，苦度会比意式红苦酒轻。',
    replacing.has('芳香苦精（约 2 dash）') && '只用表中少量香料茶，补苦精的苦香并控制稀释。',
  ].filter(Boolean);
  const home = {
    ...recipe,
    id: `${recipe.id}--home`,
    version: 'home',
    ingredients: combineIngredients(ingredients),
    changes,
    prep,
    balance: flavorNotes.join('') || '保留原版的调法和主要风味，用家里常备的材料补足香气、甜度或质地。杯中度数按本版重新估算。',
  };
  home.steps = mixSteps(home);
  return home;
}

function makeLegacyRecipe(base, scene) {
  const accent = accents[base.id][sceneAccentIndex[scene]];
  const recipe = {
    ...base,
    id: `${base.id}--${scene}`,
    baseId: base.id,
    baseName: base.name,
    scene,
    version: 'original',
  };
  if (accent) {
    const [index, volume, name, label, abv] = accent;
    const [baseName, baseVolume, baseAbv] = base.ingredients[index];
    const ingredients = base.ingredients.map((ingredient, i) => i === index
      ? [baseName, baseVolume - volume, baseAbv] : ingredient);
    recipe.name = `${base.name} · ${label}`;
    recipe.accentLabel = label;
    recipe.ingredients = combineIngredients([...ingredients, [name, volume, abv]]);
    recipe.sceneAccent = `用 ${volume} ml ${name}替换等量${baseName}。`;
    recipe.steps = mixSteps(recipe);
  }
  recipe.home = makeHomeRecipe(recipe);
  return recipe;
}

const LEGACY_RECIPES = FLAVORS.flatMap(({ id: flavor }) => STRENGTHS.flatMap(({ id: level }) =>
  SCENES.map(({ id: scene }) => makeLegacyRecipe(pickBase({ flavor, level, scene }), scene))));
