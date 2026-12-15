const ICONS = {
  cocktail: '<path d="M3 6h18l-9 10L3 6Zm9 10v5m-4 0h8m-2.5-15 4-4"/>',
  sparkles: '<path d="M9 2 7.6 7.6 2 9l5.6 1.4L9 16l1.4-5.6L16 9l-5.6-1.4L9 2Zm9 9-.8 3.2-3.2.8 3.2.8.8 3.2.8-3.2 3.2-.8-3.2-.8L18 11Z"/>',
  sliders: '<path d="M4 6h6m4 0h6M4 12h10m4 0h2M4 18h2m4 0h10"/><circle cx="12" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12m0-12H7.5A2.5 2.5 0 1 1 10 5.5L12 8Zm0 0h4.5A2.5 2.5 0 1 0 14 5.5L12 8Z"/>',
  cherry: '<circle cx="6.3" cy="17.2" r="3.7"/><circle cx="17.4" cy="17.2" r="3.7"/><path d="M6.3 13.5c1.8-3.2 3.5-6.5 6.7-9.7m4.4 9.7c-.4-3.4-2-6.7-4.4-9.7m0 0c3.6-2.3 5.5-2.2 7.2-1.3-1.1 2.5-4.2 3.2-7.2 1.3Z"/>',
  leaf: '<path d="M20 4s-8-1-13 4c-3.7 3.7-3.3 7.3-.5 9.8S14 19 17 15c3-4 3-11 3-11ZM4 21l10-10"/>',
  flame: '<path d="M12 22c4.4 0 7-3.2 7-6.8 0-3.5-2.2-6.3-4.8-8.7.1 2.2-1.2 3.2-1.2 3.2S13.7 5 10.3 2C10.9 7.3 5 9 5 15.2 5 18.8 7.6 22 12 22Z"/><path d="M12 22c-2 0-3.5-1.6-3.5-3.4 0-2.2 2.6-3.5 3.5-5.1 1.2 1.5 3.5 3.3 3.5 5.1 0 1.8-1.5 3.4-3.5 3.4Z"/>',
  coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm12 1h1.5a2.5 2.5 0 0 1 0 5H16M3 22h16M8 3v3m4-3v3"/>',
  users: '<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-16a3 3 0 0 1 0 6m4 10v-2a4 4 0 0 0-3-3.9"/>',
  heart: '<path d="M20.8 8.6c0 4.6-8.8 9.9-8.8 9.9s-8.8-5.3-8.8-9.9a4.4 4.4 0 0 1 8.8-.6 4.4 4.4 0 0 1 8.8.6Z"/>',
  moon: '<path d="M20.9 13.1A9 9 0 0 1 10.9 3a9 9 0 1 0 10 10.1Z"/>',
  party: '<path d="m3 21 3.5-11.5 8 8L3 21ZM14 3v3m5 .5 1.5-1.5M18 11h4M8 6l1-3m5 9c2 .1 3.2-1 3.7-2.5"/>',
  shuffle: '<path d="M3 6h3c4 0 5 12 10 12h5m-4-4 4 4-4 4M3 18h3c1.5 0 2.6-1.8 3.6-4m3-6c1-1.2 2-2 3.4-2h5m-4-4 4 4-4 4"/>',
  check: '<path d="m4 12 5 5 11-11"/>',
  'arrow-down': '<path d="M12 4v15m-5-5 5 5 5-5"/>',
  'arrow-right': '<path d="M4 12h15m-5-5 5 5-5 5"/>',
  'arrow-up-right': '<path d="M6 18 18 6M8 6h10v10"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  book: '<path d="M12 6c-2.4-2-5.3-3-9-3v15c3.7 0 6.6 1 9 3 2.4-2 5.3-3 9-3V3c-3.7 0-6.6 1-9 3Zm0 0v15"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  share: '<path d="M12 15V3m-4 4 4-4 4 4M7 12H5v9h14v-9h-2"/>',
  postcard: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m5 16 4-5 3 4 2-2 4 4"/><circle cx="16" cy="9" r="1"/>',
  glass: '<path d="m6 3 1.5 18h9L18 3H6Zm.7 6h10.6"/>',
  snow: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3m-6 16 3-3 3 3M4 10l4-.9L7 5m13 9-4 .9 1 4.1M7 19l1-4.1L4 14m16-4-4-.9L17 5"/>',
};

const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const groups = [
  { key: 'flavor', title: '你想喝什么口味？', choices: FLAVORS },
  { key: 'level', title: '今晚想喝到几度？', hint: '按杯中酒精浓度估算', choices: STRENGTHS },
  { key: 'scene', title: '今晚是什么场合？', choices: SCENES },
];

const defaults = { flavor: 'fruit', level: 'light', scene: 'friends' };
const versionLabels = { original: '原版', home: '家用替代版', store: '便利店版' };
const versionDescriptions = {
  original: '按原版用量调制，也可切换材料版本。',
  home: '用常见基酒和家用材料替代专业配料，按本版用量调制。',
  store: '按包装配料表挑选，杯中度数按下列瓶标估算。',
};
const workspace = document.querySelector('#mix');
const form = document.querySelector('#mix-form');
const inspirationNote = document.querySelector('#inspiration-note');
const recipeOutput = document.querySelector('#recipe-output');
const recipePanel = document.querySelector('#recipe-panel');
const result = document.querySelector('#recipe-result');
const note = document.querySelector('#result-note');
const announcement = document.querySelector('#result-announcement');
const savedDialog = document.querySelector('#saved');
const savedList = document.querySelector('#saved-list');
const savedCount = document.querySelector('#saved-count');
const toast = document.querySelector('#toast');
const storageKey = 'merry-mix-favorites-v1';
let display;
let toastTimer;
let favorites = readFavorites();

function readFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(stored)) return [];
    const restored = new Map();
    for (const entry of stored) {
      if (!entry || !SCENES.some(scene => scene.id === entry.scene)) continue;
      const legacy = BASE_RECIPES.find(recipe => recipe.id === entry.id);
      const recipe = legacy
        ? recipeById.get(`${legacy.id}--${entry.scene}`)
        : recipeById.get(entry.id);
      if (recipe && recipe.scene === entry.scene) restored.set(recipe.id, { id: recipe.id, scene: recipe.scene });
    }
    return [...restored.values()];
  } catch {
    return [];
  }
}

function isFavorite(id) {
  return favorites.some(entry => entry.id === id);
}

function toggleFavorite(id, scene) {
  const exists = isFavorite(id);
  favorites = exists ? favorites.filter(entry => entry.id !== id) : [{ id, scene }, ...favorites];
  let persisted = true;
  try {
    localStorage.setItem(storageKey, JSON.stringify(favorites));
  } catch {
    persisted = false;
  }
  updateFavorites();
  showToast(persisted ? (exists ? '已取消收藏' : '已加入收藏') : '收藏已更新，仅保留在当前页面');
}

function updateFavorites() {
  savedCount.textContent = favorites.length;
  savedCount.hidden = favorites.length === 0;
  if (savedDialog.open) renderFavorites();
  const button = display && result.querySelector('.favorite-button');
  if (button) {
    const saved = isFavorite(display.recipe.id);
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', saved ? '取消收藏这杯配方' : '收藏这杯配方');
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2300);
}

function renderChoices() {
  document.querySelector('#choice-groups').innerHTML = groups.map(({ key, title, hint, choices }) => `
    <fieldset class="choice-group" data-key="${key}">
      <legend><span class="legend-title">${title}</span>${hint ? `<span class="legend-hint">${hint}</span>` : ''}</legend>
      <div class="choice-grid">${choices.map(choice => `
        <label class="choice">
          <input type="radio" name="${key}" value="${choice.id}" ${defaults[key] === choice.id ? 'checked' : ''}>
          <span class="choice-face">
            <span class="choice-check">${icon('check')}</span>
            ${choice.icon ? `<span class="choice-icon">${icon(choice.icon)}</span>` : ''}
            <span class="choice-name">${choice.name}</span>
            ${choice.note ? `<span class="choice-note">${choice.note}</span>` : ''}
          </span>
        </label>
      `).join('')}</div>
    </fieldset>
  `).join('');
}

function readPreferences() {
  return Object.fromEntries(new FormData(form));
}

function setPreferences(preferences) {
  for (const { key } of groups) form.elements[key].value = preferences[key];
}

function sharedSelection() {
  const query = new URLSearchParams(location.search);
  const preferences = Object.fromEntries(groups.map(({ key, choices }) => {
    const value = query.get(key);
    return [key, choices.some(choice => choice.id === value) ? value : defaults[key]];
  }));
  const shared = groups.every(({ key }) => query.get(key) === preferences[key]);
  const requestedVersion = query.get('version');
  const version = shared && Object.hasOwn(versionLabels, requestedVersion) ? requestedVersion : 'original';
  const savedRecipe = recipeById.get(query.get('recipe'));
  const isSavedLink = savedRecipe?.version === version
    && groups.every(({ key }) => savedRecipe[key] === preferences[key]);
  return { preferences, recipe: isSavedLink ? savedRecipe : matchRecipe(preferences, version), shared };
}

function formatAbv(abv) {
  return abv === 0 ? '0%' : `${abv.toFixed(1)}%`;
}

function servingTip(recipe, scene) {
  if (recipe.version === 'store' && recipe.service === 'beer') {
    return '提前冷藏杯子和饮料。按人数备好无气泡部分，等出杯时再慢倒啤酒和汽水。';
  }
  if (recipe.method === 'warm') {
    const tip = {
      friends: '先备好预热的杯子。可以合煮无酒精底料，再按每杯用量分装。',
      date: '提前预热两只耐热杯，再各倒一份，香气能留得更久。',
      solo: '用预热的耐热杯盛一人份。先稍微放凉，再尝第一口。',
      party: '可按人数提前备好热底料。出杯时量取，清楚标记含酒精与无酒精选项。',
    };
    return tip[scene.id];
  }
  if (recipe.method === 'shake' || recipe.method === 'stir') {
    const tip = {
      friends: '提前冰镇酒杯、备好量杯。按杯摇或搅，第一杯与最后一杯的稀释更接近。',
      party: '先按人数备料并冰镇杯子，出杯时逐份加冰摇或搅。',
    };
    return tip[scene.id] || scene.tip;
  }
  return scene.tip;
}

function renderRecipe(recipe, preferences, message) {
  display = { recipe, preferences };
  const scene = SCENES.find(value => value.id === preferences.scene);
  const { abv, grams, volume } = alcoholMetrics(recipe);
  const saved = isFavorite(recipe.id);
  const abvText = formatAbv(abv);
  const home = recipe.version === 'home';
  const store = recipe.version === 'store';
  result.innerHTML = `
    <figure class="recipe-figure ${recipe.flavor}">
      <img class="recipe-art" src="${recipeArtwork(recipe)}" alt="${recipe.version === 'original' ? recipe.baseName + '的饮品插画' : '该配方的原版饮品插画'}" width="362" height="272">
      <span class="recipe-mark">${recipe.base}</span>
      <button class="icon-button favorite-button" type="button" aria-pressed="${saved}" aria-label="${saved ? '取消收藏这杯配方' : '收藏这杯配方'}">${icon('heart')}</button>
    </figure>
    <div class="recipe-info">
      <div class="recipe-title-row">
        <div>
          <h3 id="recipe-title" tabindex="-1">${recipe.baseName}${recipe.accentLabel ? ` <span class="recipe-accent-label">· ${recipe.accentLabel}</span>` : ''}</h3>
          ${recipe.english ? `<p class="recipe-english" lang="en">${recipe.english}</p>` : ''}
        </div>
        <div class="abv-badge"><strong>${abvText}</strong><small>${abv ? '估算度数' : '无酒精'}</small></div>
      </div>
      ${home || !recipe.intro ? '' : `<p class="recipe-intro">${recipe.intro}</p>`}
      <div class="recipe-tags">
        <span class="recipe-tag">${icon(scene.icon)} ${scene.name}</span>
        <span class="recipe-tag">${icon('glass')} ${recipe.glass}</span>
        <span class="recipe-tag">${icon(recipe.method === 'warm' ? 'flame' : 'snow')} ${methods[recipe.method]}</span>
      </div>
    </div>
    <div class="recipe-version">
      <div class="version-options" role="group" aria-label="配方版本">
        ${Object.entries(versionLabels).map(([version, label]) =>
          `<button type="button" data-version="${version}" aria-pressed="${recipe.version === version}">${label}</button>`).join('')}
      </div>
      <p>${versionDescriptions[recipe.version]}</p>
    </div>
    <div class="recipe-details">
      ${store ? `<div class="swap-note"><h4>便利店怎么挑</h4><p>${storeShoppingTip(recipe)}</p><details><summary>查看原料替换</summary><ul>${recipe.changes.map(change => `<li>${change}</li>`).join('')}</ul></details></div>` : ''}
      ${recipe.sceneAccent && !home ? `<p class="scene-accent"><b>${scene.name}风味</b>　${recipe.sceneAccent}</p>` : ''}
      ${home ? `<div class="swap-note"><h4>怎么替换</h4><ul>${recipe.changes.map(change => `<li>${change}</li>`).join('')}</ul><p>糖浆中的 1∶1 指糖和水的重量比。${recipe.flavor === 'spice' || recipe.flavor === 'rich' ? '冰糖和红糖可按重量互换，红糖会增添烘烤和焦糖香。' : ''}</p>${recipe.prep.map(note => `<p>${note}</p>`).join('')}</div>` : ''}
      <div class="ingredients-heading">
        <h4>材料 · 1 杯</h4>
        <div class="recipe-tools">
          <button class="copy-button" type="button">${icon('copy')} 复制</button>
          <button class="copy-button share-button" type="button">${icon('share')} 分享</button>
        </div>
      </div>
      <ul class="ingredients">
        ${recipe.ingredients.map(([name, ml, strength]) => `<li><span>${name}${strength ? ` <small>(${strength}%)</small>` : ''}</span><span class="amount">${ml} ml</span></li>`).join('')}
      </ul>
      ${recipe.garnish ? `<p><b>香气与装饰</b>　${recipe.garnish}</p>` : ''}
      <h4 style="margin-top:11px">调制步骤</h4>
      <ol class="steps">${recipe.steps.map(step => `<li>${step}</li>`).join('')}</ol>
      <p class="balance-note"><b>风味平衡</b>　${recipe.balance}</p>
      <p class="scene-note"><b>${scene.name}小贴士</b>　${servingTip(recipe, scene)}</p>
      <details class="abv-note">
        <summary>查看度数、容量与估算依据</summary>
        <p>每杯约 ${volume.toFixed(volume % 1 ? 1 : 0)} ml，按 ${recipe.ice} ml 融冰计入。共约 ${grams.toFixed(1)} 克纯酒精。含酒精原料按材料表中的度数计算，实际值随瓶标和融冰量而变。</p>
      </details>
    </div>
  `;
  note.textContent = message;
  inspirationNote.hidden = true;
  recipeOutput.hidden = false;
  workspace.classList.remove('is-awaiting-recipe');
}

function recipeArtwork(recipe, occasion = 'recipes') {
  return typeof embeddedArtwork === 'undefined'
    ? `assets/${occasion}/${recipe.baseId}.jpg`
    : embeddedArtwork[occasion][recipe.baseId];
}

function showGenerated(recipe, preferences, message, moveFocus = false) {
  const firstReveal = recipeOutput.hidden;
  const dialog = document.querySelector('#preferences');
  if (dialog.open) { dialog.close(); moveFocus = true; }
  renderRecipe(recipe, preferences, message);
  announcement.textContent = `已更新配方，${recipe.name}，${formatAbv(alcoholMetrics(recipe).abv)}。`;
  if (firstReveal || moveFocus || window.matchMedia('(max-width: 760px)').matches) {
    document.querySelector('#recipe-title').focus({ preventScroll: true });
    recipePanel.scrollIntoView({ block: 'start' });
  }
}

function renderFavorites() {
  if (!favorites.length) {
    savedList.innerHTML = '<p class="saved-empty">收藏还是空的。点配方卡上的爱心，就能把它留在这里。</p>';
    return;
  }
  savedList.innerHTML = favorites.map(({ id, scene }) => {
    const recipe = recipeById.get(id);
    const sceneLabel = SCENES.find(entry => entry.id === scene).name;
    return `<div class="saved-item">
      <button type="button" data-recipe="${id}"><strong>${recipe.name}</strong><small>${formatAbv(alcoholMetrics(recipe).abv)} · ${sceneLabel}${recipe.version === 'original' ? '' : ' · ' + versionLabels[recipe.version]}</small></button>
      <button class="icon-button" type="button" data-remove="${id}" aria-label="移除${recipe.name}">${icon('close')}</button>
    </div>`;
  }).join('');
}

function recipeText(recipe, preferences) {
  const { abv, grams, volume } = alcoholMetrics(recipe);
  const scene = SCENES.find(entry => entry.id === preferences.scene);
  return [
    `${recipe.name}${recipe.english ? ' · ' + recipe.english : ''}${recipe.version === 'original' ? '' : `（${versionLabels[recipe.version]}）`}`,
    `1 杯｜${recipe.base}｜${recipe.glass}｜${methods[recipe.method]}`,
    `估算 ${formatAbv(abv)}，约 ${volume} ml，约 ${grams.toFixed(1)} 克纯酒精（计入 ${recipe.ice} ml 融冰）`,
    '',
    '材料',
    ...recipe.ingredients.map(([name, volume, strength]) => `・${name} ${volume} ml${strength ? ` (${strength}%)` : ''}`),
    ...(recipe.version === 'store' ? ['', `便利店怎么挑：${storeShoppingTip(recipe)}`] : [`・香气与装饰：${recipe.garnish}`]),
    ...(recipe.changes ? ['', '材料替换', ...recipe.changes] : []),
    ...(recipe.prep?.length ? ['', '备料', ...recipe.prep] : []),
    '',
    '调制步骤',
    ...recipe.steps.map((step, index) => `${index + 1}. ${step}`),
    '',
    `风味平衡：${recipe.balance}`,
    `${scene.name}：${servingTip(recipe, scene)}`,
  ].join('\n');
}

async function copyText(content, confirmation) {
  try {
    await navigator.clipboard.writeText(content);
  } catch {
    const field = document.createElement('textarea');
    field.style.cssText = 'position:fixed;inset:0 auto auto 0;opacity:0';
    field.value = content;
    const before = document.activeElement;
    document.body.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {
      copied = false;
    } finally {
      field.remove();
      before?.focus({ preventScroll: true });
    }
    if (!copied) {
      showToast('无法访问剪贴板，请直接选择配方文字复制');
      return;
    }
  }
  showToast(confirmation);
}

async function shareRecipe() {
  const { recipe, preferences } = display;
  const isOnline = ['https:', 'http:'].includes(location.protocol);
  const url = isOnline ? new URL(location.pathname, location.origin) : null;
  if (url) {
    url.search = new URLSearchParams({ ...preferences, version: recipe.version });
    if (recipe.id !== matchRecipe(preferences, recipe.version).id) url.searchParams.set('recipe', recipe.id);
    url.hash = 'recipe-panel';
  }
  const text = recipeText(recipe, preferences);
  if (navigator.share) {
    const data = url ? { title: recipe.name, url: url.href } : { title: recipe.name, text };
    try {
      await navigator.share(data);
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  await copyText(url ? url.href : text, url ? '配方链接已复制' : '完整配方已复制');
}

document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.open);
    if (dialog === savedDialog) renderFavorites();
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const preferences = readPreferences();
  const version = display?.recipe.version === 'store' ? 'store' : 'original';
  showGenerated(matchRecipe(preferences, version), preferences, '已按你的口味、度数和场景挑选。');
});
form.addEventListener('change', () => {
  inspirationNote.hidden = true;
  if (!display || document.querySelector('#preferences').open) return;
  const pending = readPreferences();
  const changed = groups.some(({ key }) => pending[key] !== display.preferences[key]);
  note.textContent = changed ? '偏好已修改，点击生成以更新配方。' : '当前配方符合已选偏好。';
});
document.querySelector('#shuffle').addEventListener('click', () => {
  const pending = readPreferences();
  const currentFlavor = display?.preferences.flavor ?? pending.flavor;
  const candidates = FLAVORS.filter(({ id }) => id !== currentFlavor);
  const flavor = candidates[Math.floor(Math.random() * candidates.length)].id;
  const preferences = { ...pending, flavor };
  setPreferences(preferences);
  if (!display || document.querySelector('#preferences').open) {
    inspirationNote.hidden = false;
    announcement.textContent = inspirationNote.textContent;
    return;
  }
  const version = display.recipe.version === 'store' ? 'store' : 'original';
  showGenerated(matchRecipe(preferences, version), preferences, '为你换了款口味，保留原度数与场景。');
});
document.querySelector('.postcard-button').addEventListener('click', () => openPostcard(display.recipe));
result.addEventListener('click', event => {
  if (event.target.closest('.favorite-button')) toggleFavorite(display.recipe.id, display.preferences.scene);
  if (event.target.closest('.share-button')) shareRecipe();
  else if (event.target.closest('.copy-button')) copyText(recipeText(display.recipe, display.preferences), '完整配方已复制');
  const toggle = event.target.closest('[data-version]');
  if (toggle && toggle.dataset.version !== display.recipe.version) {
    const { version } = toggle.dataset;
    const { recipe, preferences } = display;
    renderRecipe(findRecipeVersion(recipe, version), preferences, `已切换至${versionLabels[version]}。`);
    result.querySelector(`[data-version="${version}"]`).focus({ preventScroll: true });
    announcement.textContent = `${versionLabels[version]}，${formatAbv(alcoholMetrics(display.recipe).abv)}。`;
  }
});
savedList.addEventListener('click', event => {
  const remove = event.target.closest('[data-remove]');
  if (remove) {
    toggleFavorite(remove.dataset.remove);
    (savedList.querySelector('[data-remove]') || savedDialog.querySelector('.icon-button')).focus();
    return;
  }
  const open = event.target.closest('[data-recipe]');
  if (open) {
    const saved = favorites.find(item => item.id === open.dataset.recipe);
    const recipe = recipeById.get(saved.id);
    const preferences = { level: recipe.level, flavor: recipe.flavor, scene: saved.scene };
    setPreferences(preferences);
    savedDialog.close();
    showGenerated(recipe, preferences, '从我的收藏打开。', true);
  }
});

document.querySelector('.dismiss').addEventListener('click', () => document.querySelector('#preferences').close());
renderChoices();
const initial = sharedSelection();
setPreferences(initial.preferences);
if (initial.shared) {
  renderRecipe(initial.recipe, initial.preferences, '来自分享的配方。');
  if (location.hash === '#recipe-panel') recipePanel.scrollIntoView({ block: 'start' });
}
updateFavorites();
