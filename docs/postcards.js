const postcardWidth = 1080;
const postcardSerif = '"Noto Serif SC", "Songti SC", "STSong", SimSun, Georgia, serif';
const postcardSans = 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';
const postcardInk = '#263b30';
const postcardRed = '#813b38';
const postcardPaper = '#fff8e9';
const postcardFooter = 'Merry Mixmas   ·   插画与部分文案由 AI 生成   ·   饮酒后请勿驾驶。未成年人请勿饮酒。';
const postcardFlavors = [
  [/蔓越莓|红莓/, '红莓', '清亮微酸的红莓香'],
  [/草莓/, '草莓', '柔软的草莓香'],
  [/石榴/, '石榴', '透亮的石榴果香'],
  [/西柚/, '西柚', '带一点清苦的西柚香'],
  [/橙汁|甜橙|橙皮|橙味|橙轮|橙片/, '甜橙', '轻盈的甜橙香'],
  [/青柠|柠檬/, '柑橘', '明快的柑橘清香'],
  [/葡萄汁/, '葡萄', '圆润的葡萄果甜'],
  [/菠萝/, '菠萝', '丰润的菠萝果香'],
  [/桃味|白桃/, '白桃', '温柔的白桃香'],
  [/梨汁|梨片/, '雪梨', '清甜的梨香'],
  [/苹果/, '苹果', '干净的苹果果香'],
  [/酸梅|梅子/, '酸梅', '悠悠的酸梅甜酸'],
  [/薄荷/, '薄荷', '清凉的薄荷香'],
  [/迷迭香/, '迷迭香', '像冬枝一样清新的迷迭香'],
  [/罗勒/, '罗勒', '清新的罗勒叶香'],
  [/百里香/, '百里香', '细细的百里香'],
  [/黄瓜/, '黄瓜', '刚切开的黄瓜清香'],
  [/茉莉/, '茉莉茶', '轻轻浮起的茉莉花茶香'],
  [/乌龙/, '乌龙', '悠长的乌龙茶香'],
  [/绿茶/, '绿茶', '清透的绿茶气息'],
  [/红茶|路易波士/, '茶香', '温和的茶香'],
  [/洋甘菊|接骨木花/, '花香', '轻盈的花香'],
  [/姜汁|姜茶|姜糖|姜汽水/, '生姜', '温热的姜香'],
  [/肉桂|香料茶|丁香|八角|肉豆蔻|芳香苦精/, '暖香料', '一缕温暖的香料气息'],
  [/咖啡|冷萃|拿铁/, '咖啡', '带烘焙气息的咖啡香'],
  [/可可|巧克力/, '可可', '圆润的可可香'],
  [/椰乳|椰奶|椰片/, '椰香', '轻柔的椰香'],
  [/牛奶|奶油|燕麦奶|拿铁/, '绵柔', '柔滑的奶感'],
  [/蜂蜜|蜜茶/, '蜂蜜', '温柔的蜜香'],
  [/红糖|枫糖|可乐/, '焦糖香', '盈盈的焦糖气息'],
  [/拉格|黑啤/, '麦芽', '温柔的麦芽香'],
  [/威士忌|波本|黑麦|陈年朗姆/, '醇香', '基酒的温润香气'],
  [/味美思|金酒|龙舌兰/, '草本', '清晰的草本香'],
  [/红葡萄酒|干红/, '红葡萄酒', '干红的层次感'],
  [/桃红起泡酒|干白/, '葡萄酒', '葡萄酒的清爽酸香'],
];

function postcardTasting(recipe) {
  const ingredients = recipe.ingredients.map(([name]) => name).join(' ');
  const labels = [ingredients, recipe.botanical, recipe.garnish, recipe.steep].filter(Boolean).join(' ');
  const matched = postcardFlavors.filter(([pattern]) => pattern.test(labels)).slice(0, 3);
  const bubbles = /苏打水|气泡水|汽水|啤酒|起泡酒|可乐|预调鸡尾酒/.test(ingredients);
  const warm = recipe.method === 'warm';
  const words = matched.map(([, label]) => label);
  if (bubbles && words.length < 3) words.push('细密气泡');
  if (warm && words.length < 3) words.push('温热');
  if (words.length < 2) words.push({ fruit: '果香', herb: '清爽', spice: '暖香', rich: '醇厚' }[recipe.flavor]);
  const [first, second, third] = matched.map(([, , description]) => description);
  const lead = first || '干净柔和的香气';
  const next = second ? `，随后是${second}` : '';
  const finish = third ? `余韵里留着${third}。` : bubbles
    ? '细密的气泡把余韵轻轻托起。'
    : warm ? '温热的一口，把香气慢慢舒展开。' : '香气从杯口落到舌尖，慢慢回转。';
  return { words: [...new Set(words)], description: `先闻到${lead}${next}。${finish}` };
}

function postcardFont(size, weight = 500, face = postcardSans) {
  return `${weight} ${size}px ${face}`;
}

function wrapPostcardText(ctx, value, font, width) {
  ctx.font = font;
  const paragraphs = value.replace(/\r\n?/g, '\n').split('\n');
  return paragraphs.flatMap(paragraph => {
    const chars = typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter('zh-CN', { granularity: 'grapheme' }).segment(paragraph), item => item.segment)
      : Array.from(paragraph);
    const lines = [];
    let line = '';
    for (const char of chars) {
      if (line && ctx.measureText(line + char).width > width) {
        lines.push(line.trimEnd());
        line = char.trimStart();
      } else {
        line += char;
      }
    }
    lines.push(line.trimEnd());
    return lines;
  });
}

function postcardBox(ctx, x, y, width, height, radius, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function postcardText(ctx, value, x, y, font, color, align = 'left') {
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'top';
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}

function postcardLines(ctx, lines, x, y, font, color, lineHeight, align) {
  lines.forEach((line, index) => postcardText(ctx, line, x, y + lineHeight * index, font, color, align));
}

function postcardIllustration(ctx, artwork, x, y, width, height) {
  ctx.save();
  postcardBox(ctx, x, y, width, height, 32);
  ctx.clip();
  const scale = Math.max(width / artwork.width, height / artwork.height);
  const imageWidth = artwork.width * scale;
  const imageHeight = artwork.height * scale;
  ctx.drawImage(artwork, x + (width - imageWidth) / 2, y + (height - imageHeight) / 2, imageWidth, imageHeight);
  ctx.restore();
}

function postcardRule(ctx, y, color, x = 82) {
  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(postcardWidth - x, y);
  ctx.stroke();
}

function postcardFrame(ctx, height, background, paper) {
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, postcardWidth, height);
  ctx.lineWidth = 2;
  postcardBox(ctx, 23, 23, postcardWidth - 46, height - 46, 10, paper, '#bb9458');
  postcardBox(ctx, 37, 37, postcardWidth - 74, height - 74, 5, null, '#c9a36d');
  for (const x of [57, postcardWidth - 57]) {
    for (const y of [43, height - 77]) {
      postcardText(ctx, '✦', x, y, postcardFont(27), '#c9a36d', 'center');
    }
  }
}

function practicalPostcard(canvas, recipe, artwork) {
  const ctx = canvas.getContext('2d');
  const margin = 82;
  const accent = recipe.scene === 'solo' ? '#324e69' : postcardRed;
  const titleFont = postcardFont(54, 760, postcardSerif);
  const bodyFont = postcardFont(29);
  const nameFont = postcardFont(25, 570);
  const garnishFont = postcardFont(25);
  const title = wrapPostcardText(ctx, recipe.name, titleFont, 916);
  const rows = recipe.ingredients.map(([name, ml, abv]) => ({
    lines: wrapPostcardText(ctx, abv ? `${name}（${abv}% vol）` : name, nameFont, 251),
    amount: `${ml} ml`,
  }));
  const steps = recipe.steps.map(step => wrapPostcardText(ctx, step, bodyFont, 455));
  const prep = (recipe.prep || []).flatMap(note => wrapPostcardText(ctx, note, garnishFont, 890));
  const garnish = recipe.garnish
    ? wrapPostcardText(ctx, recipe.garnish, garnishFont, 330) : [];
  const illustrationTop = 121 + 67 * title.length;
  const illustrationHeight = Math.round(916 * artwork.height / artwork.width);
  const materialHeight = rows.reduce((total, row) => total + row.lines.length * 36 + 10, 0);
  const stepsHeight = steps.reduce((total, step) => total + step.length * 39 + 22, 0);
  const headingsY = illustrationTop + illustrationHeight + 86;
  const contentEnd = headingsY + 94 + Math.max(materialHeight + (garnish.length ? 62 + garnish.length * 35 : 0), stepsHeight);
  const footerY = contentEnd + (prep.length ? 52 + prep.length * 36 : 0);
  canvas.width = postcardWidth;
  canvas.height = footerY + 90;
  postcardFrame(ctx, canvas.height, postcardSceneColors[recipe.scene], postcardPaper);
  postcardText(ctx, '配方纪念卡 · ' + versionLabels[recipe.version], 540, 59, postcardFont(25, 650), accent, 'center');
  postcardLines(ctx, title, 540, 105, titleFont, accent, 67, 'center');
  const { abv } = alcoholMetrics(recipe);
  postcardIllustration(ctx, artwork, margin, illustrationTop, 916, illustrationHeight);
  postcardText(ctx, `${recipe.glass} · ${methods[recipe.method]}`, margin, headingsY - 63, postcardFont(25), '#6c5547');
  postcardText(ctx, abv ? `约 ${formatAbv(abv)} vol` : '0% · 无酒精', 998, headingsY - 64, postcardFont(30, 720, postcardSerif), accent, 'right');
  postcardRule(ctx, headingsY - 19, '#d8bea0');
  const heading = postcardFont(36, 750, postcardSerif);
  postcardText(ctx, '材料 · 1 杯', margin, headingsY, heading, accent);
  postcardText(ctx, '调制步骤', 470, headingsY, heading, accent);
  let y = headingsY + 56;
  for (const row of rows) {
    postcardLines(ctx, row.lines, margin, y, nameFont, postcardInk, 36);
    postcardText(ctx, row.amount, 430, y, nameFont, postcardInk, 'right');
    y += row.lines.length * 36;
    ctx.fillStyle = '#e1cfb3';
    ctx.fillRect(margin, y, 348, 1);
    y += 10;
  }
  if (garnish.length) {
    postcardBox(ctx, margin, y + 9, 350, 48 + garnish.length * 35, 7, '#f4e6ca');
    postcardText(ctx, '香气与装饰', margin + 10, y + 17, postcardFont(22, 700), accent);
    postcardLines(ctx, garnish, margin + 10, y + 48, garnishFont, '#6c5547', 35);
  }
  ctx.fillStyle = '#dfc9a3';
  ctx.fillRect(450, headingsY, 1, contentEnd - headingsY - 16);
  y = headingsY + 56;
  for (const [index, lines] of steps.entries()) {
    postcardText(ctx, (index + 1).toString().padStart(2, '0'), 470, y + 2, postcardFont(23, 750, postcardSerif), accent);
    postcardLines(ctx, lines, 520, y, bodyFont, postcardInk, 39);
    y += lines.length * 39 + 22;
  }
  if (prep.length) {
    postcardRule(ctx, contentEnd - 11, '#d8bea0');
    postcardText(ctx, '家用备料', margin, contentEnd, postcardFont(27, 720, postcardSerif), accent);
    postcardLines(ctx, prep, margin, contentEnd + 39, garnishFont, postcardInk, 36);
  }
  postcardRule(ctx, footerY, '#d8bea0');
  postcardText(ctx, postcardFooter, postcardWidth / 2, footerY + 21, postcardFont(23), '#685748', 'center');
}

const postcardSceneColors = {
  friends: '#325244', date: '#481f30', solo: '#22374c', party: '#233d33',
};

function socialPostcard(canvas, recipe, artwork, message) {
  const ctx = canvas.getContext('2d');
  const background = postcardSceneColors[recipe.scene];
  const titleFont = postcardFont(65, 750, postcardSerif);
  const bodyFont = postcardFont(35, 500, postcardSerif);
  const messageFont = postcardFont(36, 560, postcardSerif);
  const title = wrapPostcardText(ctx, recipe.name, titleFont, 900);
  const { words, description } = postcardTasting(recipe);
  const descriptionLines = wrapPostcardText(ctx, description, bodyFont, 816);
  const messageLines = message ? wrapPostcardText(ctx, message, messageFont, 782) : [];
  const titleY = 99;
  const illustrationY = 115 + title.length * 79;
  const illustrationHeight = Math.round(940 * artwork.height / artwork.width);
  const introY = illustrationY + illustrationHeight + 69;
  const tagsY = introY + descriptionLines.length * 55 + 23;
  const messageY = tagsY + 89;
  const messageHeight = messageLines.length ? 98 + messageLines.length * 57 : 0;
  const footerY = messageY + messageHeight + 68;
  canvas.width = postcardWidth;
  canvas.height = footerY + 85;
  postcardFrame(ctx, canvas.height, background);
  postcardText(ctx, '祝福明信片 · ' + SCENES.find(scene => scene.id === recipe.scene).name, 540, 61, postcardFont(25, 650), '#efd3a1', 'center');
  postcardIllustration(ctx, artwork, 70, illustrationY, 940, illustrationHeight);
  postcardLines(ctx, title, postcardWidth / 2, titleY, titleFont, '#fff3dc', 79, 'center');
  postcardText(ctx, '✦', 540, introY - 48, postcardFont(34), '#eaca91', 'center');
  postcardLines(ctx, descriptionLines, postcardWidth / 2, introY, bodyFont, '#fff5e0', 55, 'center');
  const keywordFont = postcardFont(28, 680);
  ctx.font = keywordFont;
  const tagWidths = words.map(word => ctx.measureText(word).width + 52);
  let x = (postcardWidth - tagWidths.reduce((sum, width) => sum + width, 0) - (words.length - 1) * 16) / 2;
  words.forEach((word, index) => {
    const width = tagWidths[index];
    postcardBox(ctx, x, tagsY, width, 56, 28, '#ffefd8');
    postcardText(ctx, word, x + width / 2, tagsY + 13, keywordFont, background, 'center');
    x += width + 16;
  });
  if (messageLines.length) {
    postcardBox(ctx, 105, messageY, 870, messageHeight, 8, '#fff4de');
    postcardBox(ctx, 118, messageY + 13, 844, messageHeight - 26, 5, null, '#cfb18a');
    postcardText(ctx, '写给你', 540, messageY + 30, postcardFont(24, 690, postcardSerif), postcardRed, 'center');
    postcardLines(ctx, messageLines, 540, messageY + 70, messageFont, postcardInk, 57, 'center');
  }
  const { abv } = alcoholMetrics(recipe);
  postcardText(ctx, abv ? `约 ${formatAbv(abv)} ABV` : '无酒精', postcardWidth / 2, footerY - 43, postcardFont(23), '#f1ddbb', 'center');
  postcardText(ctx, postcardFooter, postcardWidth / 2, footerY, postcardFont(22), '#f4e0bf', 'center');
}

const postcardDialog = document.querySelector('#postcard');
const postcardMessage = document.querySelector('#postcard-message');
const postcardMessageField = document.querySelector('#postcard-message-field');
const postcardCount = document.querySelector('#postcard-count');
const postcardImage = document.querySelector('#postcard-image');
const postcardStatus = document.querySelector('#postcard-status');
const postcardSave = document.querySelector('#postcard-save');
let currentPostcard;

function loadPostcardImage(source) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = source;
  });
}

function clearPostcardPreview() {
  if (currentPostcard?.previewUrl) URL.revokeObjectURL(currentPostcard.previewUrl);
  postcardImage.removeAttribute('src');
  postcardImage.hidden = true;
  postcardSave.disabled = true;
}

function openPostcard(recipe) {
  clearPostcardPreview();
  postcardDialog.querySelector('[value="recipe"]').checked = true;
  postcardMessage.value = '';
  postcardCount.textContent = '0 / 120';
  currentPostcard = {
    recipe,
    image: loadPostcardImage(recipeArtwork(recipe, 'postcards')),
    update: 0,
  };
  postcardDialog.showModal();
  refreshPostcard();
}

async function refreshPostcard() {
  const card = currentPostcard;
  if (!card) return;
  const revision = ++card.update;
  const isCurrent = () => currentPostcard === card && revision === card.update;
  const style = postcardDialog.querySelector('[name="postcard-style"]:checked').value;
  const social = style === 'social';
  postcardMessageField.hidden = !social;
  postcardSave.disabled = true;
  if (postcardImage.hidden) postcardStatus.textContent = '正在生成明信片…';
  try {
    const artwork = await card.image;
    if (!isCurrent()) return;
    const canvas = document.createElement('canvas');
    if (social) {
      const message = postcardMessage.value.trim().replace(/\n{3,}/g, '\n\n');
      socialPostcard(canvas, card.recipe, artwork, message);
    } else {
      practicalPostcard(canvas, card.recipe, artwork);
    }
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!isCurrent()) return;
    if (!blob) throw new Error('PNG export failed');
    if (card.previewUrl) URL.revokeObjectURL(card.previewUrl);
    card.previewUrl = URL.createObjectURL(blob);
    card.blob = blob;
    card.style = style;
    postcardImage.src = card.previewUrl;
    postcardImage.alt = card.recipe.name + (social ? '社交明信片预览' : '配方纪念卡预览');
    postcardImage.hidden = false;
    postcardStatus.textContent = '';
    postcardSave.disabled = false;
  } catch {
    if (!isCurrent()) return;
    clearPostcardPreview();
    postcardStatus.textContent = '明信片加载失败，请关闭后重试。';
  }
}

postcardDialog.addEventListener('change', event => {
  if (event.target.name === 'postcard-style') refreshPostcard();
});
postcardMessage.addEventListener('input', () => {
  postcardCount.textContent = `${postcardMessage.value.length} / 120`;
  refreshPostcard();
});
postcardDialog.addEventListener('close', () => {
  if (postcardDialog.open) return;
  clearPostcardPreview();
  currentPostcard = undefined;
});
postcardSave.addEventListener('click', () => {
  const card = currentPostcard;
  if (!card?.blob || postcardSave.disabled) return;
  const url = URL.createObjectURL(card.blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${card.recipe.name} · ${card.style === 'social' ? '社交明信片' : '配方纪念卡'}.png`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
  postcardStatus.textContent = '已开始保存图片。';
});
