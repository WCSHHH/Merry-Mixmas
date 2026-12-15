// Each column is a complete drink, in the order of the four scene selectors.
// A recipe's technique and main ingredients are authored together.
const pantry = {
  gin: ['金酒', 40], rum: ['白朗姆', 40], aged: ['陈年朗姆', 40],
  bourbon: ['波本威士忌', 40], rye: ['黑麦威士忌', 40], brandy: ['干邑白兰地', 40],
  vodka: ['伏特加', 40], tequila: ['龙舌兰酒', 40],
  sweet: ['红甜味美思', 16], dry: ['干味美思', 18], redBitter: ['意式红苦酒', 25],
  rose: ['干型桃红起泡酒', 12], whiteWine: ['干白葡萄酒', 12], redWine: ['干红葡萄酒', 13],
  orangeLiqueur: ['橙味利口酒', 40], coffeeLiqueur: ['咖啡利口酒', 20],
  cacaoLiqueur: ['深色可可利口酒', 24], bitters: ['芳香苦精（约 2 dash）', 44.7],
  grapefruit: ['100% 西柚汁'], pineapple: ['菠萝汁（无额外加糖）'], orange: ['100% 橙汁'],
  apple: ['澄清苹果汁'], pear: ['梨汁（无额外加糖）'], grape: ['白葡萄汁'],
  strawberry: ['无糖草莓果泥'], lemon: ['新鲜柠檬汁'], lime: ['新鲜青柠汁'],
  syrup: ['原味糖浆（1∶1）'], honey: ['蜂蜜糖浆（1∶1）'], brown: ['红糖糖浆（1∶1）'],
  maple: ['纯枫糖浆'], rosemary: ['迷迭香糖浆（1∶1）'], cinnamon: ['肉桂糖浆（1∶1）'],
  ginger: ['新鲜姜汁'], gingerSyrup: ['姜糖浆（1∶1）'], elderflower: ['接骨木花糖浆（无酒精）'],
  soda: ['无糖苏打水'], tonic: ['原味汤力水（含糖）'],
  rooibos: ['温热无糖路易波士茶'], camomile: ['温热无糖洋甘菊茶'],
  chai: ['泡好的无糖印度香料茶'], tea: ['泡好的无糖红茶'],
  coffee: ['无糖冷萃咖啡'], hotCoffee: ['热浓黑咖啡（无糖）'],
  milk: ['全脂牛奶'], oat: ['无糖燕麦奶'], coconut: ['无糖椰奶饮料'],
  cream: ['淡奶油'], cocoa: ['可可糖浆（无酒精）'],
};

const servingStyles = {
  fizz: ['build', '高球杯', 12],
  sour: ['shake', '冰镇鸡尾酒杯', 23],
  iced: ['shake', '加冰古典杯', 21],
  up: ['stir', '冰镇鸡尾酒杯', 22],
  rocks: ['stir', '古典杯', 20],
  hot: ['warm', '预热的耐热杯', 0],
  julep: ['stir', '银杯或厚底古典杯', 24],
};

function drink(id, title, base, style, artId, liquids, garnish, homeIngredients, balance, options = {}) {
  const [name, english] = title.split('|');
  const [method, glass, ice] = servingStyles[style];
  return {
    id, name, english, base, method, glass, ice, artId, garnish, balance,
    ingredients: Object.entries(liquids).map(([key, volume]) => [pantry[key][0], volume, pantry[key][1]]),
    homeIngredients: homeIngredients.map(key => pantry[key][0]),
    ...options,
  };
}

const menu = {
  fruit: {
    zero: [
      'snow-cranberry',
      'pomegranate-ade',
      drink('grapefruit-tonic', '粉雪西柚汤力|Pink Snow Grapefruit Tonic', '果汁汤力', 'fizz', 'grapefruit-tonic',
        { grapefruit: 60, lime: 6, tonic: 95 }, '西柚片 1 片', ['grapefruit'],
        '西柚的果酸接上汤力水的微苦，少量青柠让收口干净。'),
      drink('pineapple-orange-soda', '菠萝橙光气泡|Pineapple Orange Sparkler', '热带果汁苏打', 'fizz', 'rose-orange',
        { pineapple: 55, orange: 40, lemon: 10, soda: 85 }, '橙片 1 片', ['pineapple'],
        '菠萝给酒体，甜橙让果香更圆，柠檬补酸，苏打留住清爽感。'),
    ],
    light: [
      'cranberry-fizz',
      drink('rose-orange-spritz', '橙花桃红小气泡|Rosé Orange Spritz', 'Spritz 变奏', 'fizz', 'rose-orange',
        { rose: 75, orange: 24, lemon: 5, soda: 45 }, '橙皮 1 片', ['rose'],
        '干型桃红起泡酒带来淡莓香，橙汁提供果甜，苏打拉长杯中气泡。'),
      'ruby-vermouth',
      drink('pineapple-rum-cooler', '菠萝朗姆雪花杯|Pineapple Rum Cooler', 'Rum Cooler 变奏', 'fizz', 'pear-fizz',
        { rum: 30, pineapple: 55, lime: 15, syrup: 8, soda: 70 }, '青柠轮 1 片', ['rum', 'pineapple'],
        '朗姆和菠萝提供圆润香气，酸甜由青柠和糖浆支撑，苏打降低酒感。'),
    ],
    medium: [
      drink('pineapple-bourbon-sour', '金菠萝波本酸酒|Pineapple Bourbon Sour', 'Whiskey Sour 变奏', 'sour', 'pineapple-sour',
        { bourbon: 45, pineapple: 25, lemon: 18, honey: 12 }, '菠萝小角 1 块', ['bourbon', 'honey'],
        '波本的橡木香配菠萝，蜂蜜糖浆收拢果酸，摇和带出薄泡。'),
      'cranberry-daiquiri',
      drink('apple-brandy-sour', '苹果白兰地雪杯|Apple Brandy Sour', 'Brandy Sour 变奏', 'sour', 'pineapple-sour',
        { brandy: 48, apple: 25, lemon: 18, maple: 9 }, '苹果薄片 1 片', ['brandy', 'maple'],
        '白兰地的果干香托住苹果汁，柠檬用来平衡苹果和枫糖的甜。'),
      drink('orange-agave-sour', '甜橙龙舌兰酸酒|Orange Agave Sour', 'Tequila Sour 变奏', 'sour', 'pineapple-sour',
        { tequila: 45, orange: 25, lime: 18, syrup: 10 }, '橙皮 1 片', ['tequila', 'syrup'],
        '龙舌兰的草本底味与甜橙相衬，青柠保住干净的酸感。'),
    ],
    strong: [
      drink('snow-sidecar', '雪橙边车|Snow Orange Sidecar', 'Sidecar 变奏', 'sour', 'orange-sidecar',
        { brandy: 50, orangeLiqueur: 20, lemon: 22 }, '橙皮 1 片', ['brandy', 'orangeLiqueur'],
        '白兰地提供酒体，橙味利口酒带甜和香，柠檬让酒体收束。'),
      drink('strawberry-margarita', '草莓丝带玛格丽特|Strawberry Ribbon Margarita', 'Margarita 变奏', 'sour', 'ruby-cosmo',
        { tequila: 50, orangeLiqueur: 15, strawberry: 22, lime: 17, syrup: 5 }, '青柠皮 1 片，杯沿可蘸薄盐', ['tequila', 'orangeLiqueur'],
        '草莓果泥增加酒体和果香，青柠和薄盐让甜味更清楚。'),
      drink('grapefruit-negroni', '西柚红灯尼格罗尼|Grapefruit Negroni', 'Negroni 变奏', 'rocks', 'grapefruit-negroni',
        { gin: 30, redBitter: 30, sweet: 30 }, '西柚皮 1 片，向杯口挤皮油', ['gin', 'sweet'],
        '西柚皮油提亮红苦酒的苦香，甜味美思托住酒体，低温搅拌保持澄清。'),
      'ruby-cosmo',
    ],
  },
  herb: {
    zero: [
      'mint-soda',
      drink('cucumber-basil-soda', '小黄瓜罗勒汽水|Cucumber Basil Soda', '草本柠檬汽水', 'fizz', 'cucumber-basil',
        { lemon: 16, syrup: 13, soda: 115 }, '黄瓜带 1 条，罗勒叶 1 片', ['syrup'],
        '黄瓜的青草香托住罗勒，柠檬、糖浆和苏打做成清爽酸甜底。', { botanical: '3 片黄瓜和 4 片罗勒叶' }),
      drink('camomile-lime-tea', '晚雪洋甘菊青柠茶|Camomile Lime Tea', '温热花草茶', 'hot', 'camomile-tea',
        { camomile: 145, lime: 7, honey: 12 }, '青柠轮 1 片', ['camomile', 'honey'],
        '温热洋甘菊有淡淡苹果香，蜂蜜托住短短的青柠酸。'),
      drink('rosemary-grape-soda', '白葡萄松枝气泡|Rosemary White Grape Fizz', '草本葡萄苏打', 'fizz', 'forest-collins',
        { grape: 75, lemon: 14, rosemary: 8, soda: 75 }, '轻拍的迷迭香 1 小枝', ['grape', 'rosemary'],
        '白葡萄提供果甜，迷迭香给出松木般的香气，柠檬和苏打让杯尾轻快。'),
    ],
    light: [
      'forest-collins',
      'snow-mojito',
      drink('thyme-vermouth-tonic', '百里香干味美思汤力|Thyme Vermouth Tonic', 'Vermouth & Tonic 变奏', 'fizz', 'forest-collins',
        { dry: 55, tonic: 85, lemon: 6 }, '百里香 2 小枝，柠檬皮 1 片', ['dry', 'tonic'],
        '干味美思与百里香都有干爽草本香，汤力水补足轻甜与微苦。', { botanical: '1 小枝百里香' }),
      drink('basil-wine-spritz', '罗勒白葡萄酒泡杯|Basil White Wine Spritz', 'Wine Spritzer 变奏', 'fizz', 'cucumber-basil',
        { whiteWine: 80, lemon: 8, syrup: 8, soda: 70 }, '罗勒叶 1 片', ['whiteWine', 'syrup'],
        '白葡萄酒有清脆酸度，轻压的罗勒加一层草本香，苏打降低酒感。', { botanical: '4 片罗勒叶' }),
    ],
    medium: [
      'mint-southside',
      drink('basil-vodka-smash', '青翠罗勒伏特加酸酒|Basil Vodka Smash', 'Basil Smash 变奏', 'iced', 'basil-smash',
        { vodka: 45, lemon: 22, syrup: 17 }, '罗勒叶 1 片，黄瓜薄片 1 片', ['vodka', 'syrup'],
        '伏特加让罗勒和黄瓜的清香清晰，柠檬和糖浆平衡绿叶的轻涩。', { botanical: '3 片黄瓜和 5 片罗勒叶' }),
      drink('rosemary-brandy-sour', '松枝苹果白兰地酸酒|Rosemary Apple Brandy Sour', '草本 Brandy Sour', 'sour', 'mint-southside',
        { brandy: 42, apple: 27, lemon: 17, rosemary: 12 }, '迷迭香 1 小枝', ['brandy', 'rosemary'],
        '苹果把白兰地的果干香拉长，迷迭香糖浆在杯尾留下草本木香。'),
      drink('thyme-paloma', '百里香西柚帕洛玛|Thyme Paloma', 'Paloma 变奏', 'fizz', 'snow-mojito',
        { tequila: 45, grapefruit: 30, lime: 10, syrup: 9, soda: 35 }, '百里香 1 小枝，杯沿可蘸薄盐', ['tequila', 'grapefruit'],
        '百里香衔接龙舌兰的青香和西柚的苦酸，苏打让香气向上。', { botanical: '1 小枝百里香' }),
    ],
    strong: [
      drink('basil-gimlet', '罗勒花香吉姆雷|Basil Elderflower Gimlet', 'Gimlet 变奏', 'sour', 'pine-martini',
        { gin: 55, lime: 18, elderflower: 13 }, '罗勒叶 1 片', ['gin', 'elderflower'],
        '金酒和青柠构成短饮骨架，接骨木花带来花香，罗勒托住杜松香。', { botanical: '3 片罗勒叶' }),
      drink('rosemary-vesper', '迷迭香维斯珀|Rosemary Vesper', 'Vesper 风格干型短饮', 'up', 'pine-martini',
        { gin: 38, vodka: 19, dry: 13 }, '拍过的迷迭香 1 小枝，柠檬皮 1 片', ['gin', 'dry'],
        '两种基酒加干味美思形成干型酒体，迷迭香只在杯口释放香气。'),
      'pine-martini',
      drink('mint-julep', '雪堆薄荷朱利普|Snowdrift Mint Julep', 'Mint Julep 变奏', 'julep', 'mint-julep',
        { bourbon: 55, syrup: 9 }, '轻拍的薄荷 1 大枝，插在碎冰里', ['bourbon', 'syrup'],
        '薄荷香裹住波本的橡木甜香，碎冰让强酒体渐渐变得柔和。', { botanical: '7 片薄荷叶', service: 'julep' }),
    ],
  },
  spice: {
    zero: [
      drink('ginger-lemon-fizz', '柠檬姜雪汽水|Ginger Lemon Fizz', 'Ginger Fizz 风格', 'fizz', 'cider-ginger',
        { ginger: 5, lemon: 19, honey: 18, soda: 115 }, '柠檬轮 1 片', ['honey'],
        '鲜姜的热辣由蜂蜜糖浆和苏打拉开，柠檬给收口一点清亮。'),
      drink('rooibos-orange', '暖橙香料红灌木茶|Orange Rooibos', '温热香料茶', 'hot', 'warm-apple',
        { rooibos: 130, orange: 35, cinnamon: 10 }, '橙皮 1 片', ['rooibos', 'cinnamon'],
        '路易波士的木质甜香配橙汁和肉桂，保留暖香和一点果酸。'),
      'warm-apple',
      drink('pear-clove-punch', '丁香暖梨潘趣|Clove Pear Punch', '热梨汁潘趣', 'hot', 'apple-toddy',
        { pear: 125, tea: 36, lemon: 7, brown: 7 }, '丁香 1 粒，加热后捞出；梨片 1 片', ['pear', 'brown'],
        '梨汁和红糖圆润，丁香在短时间浸泡时带来适量暖香。', { steep: '丁香 1 粒' }),
    ],
    light: [
      'apple-vermouth',
      drink('pear-vodka-fizz', '雪梨姜香伏特加气泡|Pear Ginger Vodka Fizz', 'Pear Fizz 变奏', 'fizz', 'pear-fizz',
        { vodka: 25, pear: 65, lemon: 11, ginger: 4, soda: 65 }, '梨片 1 片', ['vodka', 'pear'],
        '雪梨的柔甜衬托鲜姜，柠檬压住果甜，苏打铺开香气。'),
      'cider-ginger',
      drink('orange-mulled-wine', '炉火橙香热红酒|Orange Mulled Wine', 'Glühwein 变奏', 'hot', 'mulled-wine',
        { redWine: 95, apple: 65, orange: 30, cinnamon: 8 }, '橙轮 1 片；可用八角 1 颗浸 2 分钟后捞出', ['redWine', 'cinnamon'],
        '苹果汁和橙汁拉低酒感，肉桂把红酒和柑橘连在一起。'),
    ],
    medium: [
      'ginger-sour',
      'apple-toddy',
      drink('brandy-chai-toddy', '壁炉白兰地香料茶|Brandy Chai Toddy', 'Chai Toddy 变奏', 'hot', 'apple-toddy',
        { brandy: 46, chai: 79, honey: 10, lemon: 7 }, '橙皮 1 片', ['brandy', 'chai'],
        '无糖香料茶的暖香配白兰地果香，少量蜂蜜柔化柠檬。'),
      drink('spiced-rum-punch', '圣诞姜香朗姆潘趣|Ginger Rum Punch', 'Rum Punch 变奏', 'iced', 'ginger-sour',
        { aged: 45, pineapple: 30, lime: 16, gingerSyrup: 13 }, '肉桂棒半根，青柠皮 1 片', ['aged', 'gingerSyrup'],
        '陈年朗姆配成熟果香，姜糖浆的甜辣由青柠和冰稀释收束。'),
    ],
    strong: [
      drink('ginger-rum-fashioned', '姜糖朗姆古典|Ginger Rum Old Fashioned', 'Rum Old Fashioned 变奏', 'rocks', 'maple-fashioned',
        { aged: 55, gingerSyrup: 7, bitters: 1.5 }, '橙皮 1 片', ['aged', 'gingerSyrup'],
        '陈年朗姆的焦糖香配姜味，苦精与橙皮让短饮更干爽。'),
      drink('cinnamon-manhattan', '肉桂雪夜曼哈顿|Cinnamon Manhattan', 'Manhattan 变奏', 'up', 'orange-sidecar',
        { rye: 52, sweet: 20, cinnamon: 4, bitters: 1.5 }, '橙皮 1 片', ['rye', 'cinnamon'],
        '黑麦的辛香接着肉桂，甜味美思提供草本甜香，搅拌使酒体澄清。'),
      'maple-fashioned',
      drink('spiced-rum-coffee-short', '黑糖香料朗姆短饮|Spiced Rum Coffee Short', 'Rum & Coffee Liqueur 短饮', 'rocks', 'maple-fashioned',
        { aged: 50, coffeeLiqueur: 16, cinnamon: 5 }, '肉桂棒半根，橙皮 1 片', ['aged', 'cinnamon'],
        '肉桂和橙皮先到，咖啡利口酒补苦甜，陈年朗姆留下温热尾韵。'),
    ],
  },
  rich: {
    zero: [
      drink('orange-coffee-tonic', '雪橙冷萃汤力|Orange Cold Brew Tonic', 'Coffee Tonic', 'fizz', 'orange-coffee-tonic',
        { coffee: 65, tonic: 105, syrup: 4 }, '橙皮 1 片，向杯口挤香气', ['coffee', 'tonic'],
        '冷萃的烘焙香与汤力的微苦叠在一起，橙皮油拉开两层香气。', { service: 'coffee-tonic' }),
      drink('rooibos-cocoa-oat', '雪绒路易波士可可|Rooibos Oat Cocoa', '草本可可燕麦奶', 'hot', 'oat-cocoa',
        { oat: 112, rooibos: 55, cocoa: 16 }, '无糖可可粉少许', ['oat', 'cocoa'],
        '路易波士的木质香与可可相接，燕麦奶让暖饮更圆滑。'),
      'cocoa-latte',
      drink('coconut-mocha', '椰雪冰摩卡|Coconut Iced Mocha', '椰香摩卡', 'iced', 'coconut-cocoa',
        { coconut: 90, coffee: 52, cocoa: 18 }, '烤椰片少许', ['coconut', 'cocoa'],
        '咖啡拉出可可的苦香，无糖椰奶用细腻口感衬出可可甜味。'),
    ],
    light: [
      'coffee-tonic',
      'irish-cocoa',
      drink('vermouth-cold-brew', '橙皮冷萃味美思|Vermouth Cold Brew Tonic', 'Coffee Vermouth Tonic', 'fizz', 'coffee-tonic',
        { sweet: 42, coffee: 66, tonic: 57 }, '橙皮 1 片', ['sweet', 'coffee'],
        '甜味美思的香料气息与冷萃相遇，汤力带来微苦和清爽尾巴。', { service: 'coffee-tonic' }),
      drink('salted-coconut-rum', '海盐椰可可朗姆|Salted Coconut Cocoa Rum', 'Cocoa Rum 变奏', 'iced', 'cocoa-martini',
        { aged: 25, coconut: 88, milk: 38, cocoa: 16 }, '细盐一小撮加入摇壶，烤椰片少许', ['aged', 'coconut'],
        '椰奶与牛奶把酒体拉长，少量盐衬出可可和朗姆的烘烤香。', { mixIn: '一小撮细盐' }),
    ],
    medium: [
      drink('christmas-irish-coffee', '圣诞奶油浮层咖啡|Christmas Irish Coffee', 'Irish Coffee 变奏', 'hot', 'irish-coffee',
        { bourbon: 40, hotCoffee: 74, brown: 9, cream: 17 }, '奶油表面可筛少许肉桂粉', ['bourbon', 'brown'],
        '喝时让热黑咖啡穿过凉奶油，焦糖香和温差都更明显。', { service: 'coffee-float' }),
      'cocoa-martini',
      drink('coffee-rum-cream', '夜炉朗姆咖啡奶霜|Coffee Rum Cream', 'Cream Coffee Cocktail', 'sour', 'cocoa-martini',
        { aged: 45, coffee: 32, cream: 22, syrup: 10 }, '无糖可可粉少许', ['aged', 'coffee'],
        '冷萃保留咖啡苦香，淡奶油和陈年朗姆让口感柔滑。'),
      drink('coconut-vodka-cacao', '椰绒可可伏特加|Coconut Vodka Cacao', 'Cacao Cream Cocktail', 'iced', 'iced-cacao',
        { vodka: 42, coconut: 40, cacaoLiqueur: 16, cocoa: 6 }, '烤椰片少许', ['vodka', 'cacaoLiqueur'],
        '可可利口酒带来浓巧克力香，无糖椰奶铺开酒体并控制甜度。'),
    ],
    strong: [
      drink('coffee-black-russian', '黑森林黑俄罗斯|Black Forest Black Russian', 'Black Russian 变奏', 'rocks', 'night-espresso',
        { vodka: 50, coffeeLiqueur: 26 }, '橙皮 1 片', ['vodka', 'coffeeLiqueur'],
        '咖啡利口酒是这个短饮的主味，橙皮加一点明亮香气。'),
      drink('cacao-rum-manhattan', '深夜可可朗姆曼哈顿|Cacao Rum Manhattan', 'Rum Manhattan 变奏', 'up', 'night-espresso',
        { aged: 54, sweet: 19, cacaoLiqueur: 10 }, '朝杯口挤橙皮油', ['aged', 'cacaoLiqueur'],
        '深色可可、陈年朗姆和甜味美思有各自的果干、木香与巧克力尾韵。'),
      drink('brandy-coffee-fashioned', '枫糖咖啡白兰地古典|Brandy Coffee Old Fashioned', 'Coffee Old Fashioned 变奏', 'rocks', 'night-espresso',
        { brandy: 50, coffeeLiqueur: 18, maple: 4, bitters: 1.5 }, '橙皮 1 片', ['brandy', 'maple'],
        '咖啡的苦甜与白兰地的果香叠加，枫糖只够柔化苦精。'),
      'night-espresso',
    ],
  },
};

function addToMenu(entry, flavor, level, scene) {
  const base = typeof entry === 'string' ? BASE_RECIPES.find(drink => drink.id === entry) : entry;
  const recipe = {
    ...base,
    id: `menu-${base.id}`,
    baseId: base.id,
    baseName: base.name,
    artId: base.artId || base.id,
    flavor,
    level,
    scene,
    version: 'original',
  };
  recipe.steps ||= mixSteps(recipe);
  recipe.home = makeHomeRecipe(recipe);
  return recipe;
}

const RECIPES = FLAVORS.flatMap(({ id: flavor }) => STRENGTHS.flatMap(({ id: level }) =>
  SCENES.map(({ id: scene }, index) => addToMenu(menu[flavor][level][index], flavor, level, scene))));
const recipeById = new Map([...LEGACY_RECIPES, ...RECIPES].flatMap(recipe =>
  [[recipe.id, recipe], [recipe.home.id, recipe.home]]));

function matchRecipe({ flavor, level, scene }, version = 'original') {
  const recipe = RECIPES.find(entry => entry.flavor === flavor && entry.level === level && entry.scene === scene);
  return recipe && findRecipeVersion(recipe, version);
}
