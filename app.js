'use strict';
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

const COLORS = ['#e53935', '#ff7043', '#ffb300', '#fdd835', '#8bc34a', '#2e7d32', '#26c6da', '#1e88e5',
  '#283593', '#8e24aa', '#ec407a', '#ffcc99', '#8d6e63', '#9e9e9e', '#212121', '#ffffff'];
const SIZES = [7, 18, 38];          // brush width (CSS px)
const STAMP_SIZES = [60, 100, 160];  // sticker size (CSS px)
const STICKERS = ['🕎', '🍩', '🕯️', '✡️', '🪙', '🎁', '⭐', '❤️', '🌈', '☀️', '🌙', '☁️', '🌸', '🌻', '🦋', '🐞', '🐶', '🐱',
  '🐰', '🐘', '🦁', '🐢', '🦒', '🐵', '🐷', '🦄', '🐠', '🦖', '🦕', '🍌', '🐘', '🚗', '🚌', '🚂', '✈️', '🚁', '🚢', '🚲', '🚀', '🍎', '🍦', '🎈', '👑', '👸', '🏰', '🦸', '🦸‍♀️', '⚡', '💪', '😀'];
const UNDO_LIMIT = 10;

const state = {
  tool: 'brush', color: COLORS[0], size: 1, sticker: '⭐',
  pageId: null, drawingId: null, dirty: false, hue: 0, busy: false,
};

const paint = $('#paint'), lines = $('#lines');
const pctx = paint.getContext('2d', { willReadFrequently: true });
const lctx = lines.getContext('2d', { willReadFrequently: true });
let scale = 1;
let undoStack = [];

/* ---------------- Sounds ---------------- */
let audio = null;
function tone(freq, dur = 0.08, type = 'sine', vol = 0.12, delay = 0) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + delay;
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + dur + 0.02);
  } catch (e) { /* no sound */ }
}
const sfx = {
  tap: () => tone(660, 0.07),
  pop: () => { tone(500, 0.06, 'triangle'); tone(900, 0.08, 'triangle', 0.1, 0.05); },
  fill: () => { tone(300, 0.15, 'sine', 0.1); tone(450, 0.15, 'sine', 0.1, 0.08); tone(600, 0.2, 'sine', 0.1, 0.16); },
  save: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, 'triangle', 0.12, i * 0.11)),
};

/* ---------------- Storage ---------------- */
// On the tablet: files in the app's private storage (through the Android bridge).
// In a normal browser: IndexedDB.
const Store = window.AndroidBridge ? {
  async list() { return JSON.parse(AndroidBridge.list()); },
  async get(id) { return JSON.parse(AndroidBridge.get(id)); },
  async put(rec) {
    const meta = { id: rec.id, date: rec.date, pageId: rec.pageId, thumb: rec.thumb };
    if (!AndroidBridge.put(rec.id, JSON.stringify(meta), JSON.stringify(rec))) throw new Error('save failed');
  },
  async del(id) { AndroidBridge.del(id); },
} : (() => {
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open('tziyur', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('drawings', { keyPath: 'id' });
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = async (mode, fn) => {
    const d = await db();
    return new Promise((res, rej) => {
      const t = d.transaction('drawings', mode); const req = fn(t.objectStore('drawings'));
      t.oncomplete = () => res(req && req.result); t.onerror = () => rej(t.error);
    });
  };
  return {
    async list() { return (await tx('readonly', (s) => s.getAll())).map(({ paint, ...m }) => m); },
    get: (id) => tx('readonly', (s) => s.get(id)),
    put: (rec) => tx('readwrite', (s) => s.put(rec)),
    del: (id) => tx('readwrite', (s) => s.delete(id)),
  };
})();

/* ---------------- Screens ---------------- */
function show(id) {
  $$('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
  if (id === 'gallery') renderGallery();
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  sfx.tap();
  const go = b.dataset.go;
  if (go === 'free') openEditor({});
  else show(go);
});

/* ---------------- Dialog & toast ---------------- */
let dialogResolve = null;
function ask(msg, buttons) {
  $('#dialogMsg').textContent = msg;
  const box = $('#dialogBtns'); box.innerHTML = '';
  return new Promise((res) => {
    dialogResolve = (v) => { $('#dialog').classList.add('hidden'); dialogResolve = null; res(v); };
    buttons.forEach(([val, icon, label, cls]) => {
      const b = document.createElement('button');
      b.className = 'dbtn ' + cls; b.innerHTML = `<b>${icon}</b>${label}`;
      b.onclick = () => { sfx.tap(); dialogResolve(val); };
      box.appendChild(b);
    });
    $('#dialog').classList.remove('hidden');
  });
}
$('#dialog').addEventListener('click', (e) => { if (e.target.id === 'dialog' && dialogResolve) dialogResolve(null); });

let toastTimer = null;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------------- Coloring-page list ---------------- */
let pageCat = localStorage.getItem('tziyur-cat') || 'all';
function renderPages() {
  const tabs = $('#catTabs');
  tabs.innerHTML = '';
  [{ id: 'all', name: 'הכל', icon: '🎨' }, ...CATEGORIES].forEach((c) => {
    const b = document.createElement('button');
    b.className = 'tab' + (c.id === pageCat ? ' sel' : '');
    b.innerHTML = `<span>${c.icon}</span>${c.name}`;
    b.onclick = () => {
      sfx.tap(); pageCat = c.id;
      try { localStorage.setItem('tziyur-cat', c.id); } catch (e) { /* ignore */ }
      renderPages();
    };
    tabs.appendChild(b);
  });
  const grid = $('#pageGrid');
  grid.innerHTML = '';
  grid.scrollTop = 0;
  const byId = Object.fromEntries(PAGES.map((p) => [p.id, p]));
  const listed = new Set(CATEGORIES.flatMap((c) => c.pages));
  const groups = CATEGORIES.map((c) => ({ ...c, items: c.pages.map((id) => byId[id]).filter(Boolean) }));
  const extra = PAGES.filter((p) => !listed.has(p.id)); // a page missing from CATEGORIES still shows under "עוד"
  if (extra.length) groups[groups.length - 1].items.push(...extra);
  const shown = pageCat === 'all' ? groups : groups.filter((g) => g.id === pageCat);
  shown.forEach((g) => {
    if (pageCat === 'all') {
      const h = document.createElement('h3');
      h.className = 'cat-title'; h.textContent = `${g.icon} ${g.name}`;
      grid.appendChild(h);
    }
    g.items.forEach((p) => {
      const c = document.createElement('button');
      c.className = 'card';
      c.innerHTML = pageSvg(p) + `<div>${p.name}</div>`;
      c.onclick = () => { sfx.tap(); openEditor({ pageId: p.id }); };
      grid.appendChild(c);
    });
  });
}

/* ---------------- Gallery ---------------- */
async function renderGallery() {
  const grid = $('#galleryGrid'); grid.innerHTML = '';
  let items = [];
  try { items = await Store.list(); } catch (e) { console.error(e); }
  items.sort((a, b) => b.date - a.date);
  $('#galleryEmpty').classList.toggle('show', items.length === 0);
  items.forEach((it) => {
    const c = document.createElement('div');
    c.className = 'card';
    const img = document.createElement('img'); img.src = it.thumb;
    img.onclick = async () => { sfx.tap(); openEditor({ record: await Store.get(it.id) }); };
    const acts = document.createElement('div'); acts.className = 'acts';
    const ex = document.createElement('button'); ex.className = 'mini'; ex.textContent = '📲';
    ex.onclick = () => exportToPhotos(it.id);
    acts.appendChild(ex);
    const del = document.createElement('button'); del.className = 'mini'; del.textContent = '🗑️';
    del.onclick = async () => {
      sfx.tap();
      const ok = await ask('למחוק את הציור?', [[true, '🗑️', 'מחק', 'no'], [false, '✋', 'לא', 'cancel']]);
      if (ok) { await Store.del(it.id); renderGallery(); }
    };
    acts.appendChild(del);
    c.append(img, acts);
    grid.appendChild(c);
  });
}

async function exportToPhotos(id) {
  sfx.tap();
  const rec = await Store.get(id);
  const url = await compositeOf(rec);
  if (!(window.AndroidBridge && AndroidBridge.exportImage)) { // web version: download the picture
    const a = document.createElement('a'); a.href = url; a.download = 'tziyur_' + rec.id + '.png';
    document.body.appendChild(a); a.click(); a.remove();
    sfx.save(); toast('הציור ירד לטאבלט 📷'); return;
  }
  const r = AndroidBridge.exportImage(url.split(',')[1]);
  if (r === 'ok') { sfx.save(); toast('נשמר בתמונות של הטאבלט 📷'); }
  else if (r === 'perm') toast('צריך לאשר הרשאה ולנסות שוב');
  else toast('לא הצלחנו לשמור 😕');
}

function loadImage(src) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
}

async function compositeOf(rec) {
  const img = await loadImage(rec.paint);
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const page = PAGES.find((p) => p.id === rec.pageId);
  if (page) x.drawImage(await loadImage(svgUrl(page, c.width, c.height)), 0, 0);
  return c.toDataURL('image/png');
}

/* ---------------- Editor ---------------- */
const svgUrl = (page, w, h) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(pageSvg(page, w, h));

async function openEditor({ pageId = null, record = null }) {
  show('editor');
  closeStickers();
  state.pageId = record ? record.pageId : pageId;
  state.drawingId = record ? record.id : null;
  state.dirty = false;
  undoStack = [];

  const r = $('#stage').getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  scale = Math.min(dpr, 2, Math.sqrt(3.2e6 / (r.width * r.height)));
  for (const c of [paint, lines]) { c.width = Math.round(r.width * scale); c.height = Math.round(r.height * scale); }
  pctx.fillStyle = '#fff'; pctx.fillRect(0, 0, paint.width, paint.height);
  lctx.clearRect(0, 0, lines.width, lines.height);

  state.busy = true;
  try {
    if (record && record.paint) {
      const img = await loadImage(record.paint);
      pctx.drawImage(img, 0, 0, paint.width, paint.height);
    }
    const page = PAGES.find((p) => p.id === state.pageId);
    if (page) {
      const img = await loadImage(svgUrl(page, lines.width, lines.height));
      lctx.drawImage(img, 0, 0);
      if (!record) setTool('bucket');
    } else if (!record) setTool('brush');
  } finally { state.busy = false; }
}

function setTool(t) {
  state.tool = t;
  $$('.tool[data-tool]').forEach((b) => b.classList.toggle('sel', b.dataset.tool === t));
}

function buildPalette() {
  const cbox = $('#colors');
  COLORS.forEach((col, i) => {
    const b = document.createElement('button');
    b.className = 'color' + (i === 0 ? ' sel' : ''); b.style.background = col;
    b.onclick = () => {
      sfx.tap(); state.color = col;
      $$('.color').forEach((x) => x.classList.toggle('sel', x === b));
      if (!['brush', 'bucket'].includes(state.tool)) setTool('brush');
      updateSizes();
    };
    cbox.appendChild(b);
  });
  const sbox = $('#sizes');
  [14, 22, 32].forEach((px, i) => {
    const b = document.createElement('button');
    b.className = 'size' + (i === state.size ? ' sel' : '');
    b.innerHTML = `<i style="width:${px}px;height:${px}px"></i>`;
    b.onclick = () => { sfx.tap(); state.size = i; $$('.size').forEach((x) => x.classList.toggle('sel', x === b)); };
    sbox.appendChild(b);
  });
  updateSizes();
  const sg = $('#stickerGrid');
  STICKERS.forEach((s) => {
    const b = document.createElement('button'); b.className = 'stk'; b.textContent = s;
    b.onclick = () => { sfx.pop(); state.sticker = s; $('#stickerIcon').textContent = s; setTool('sticker'); closeStickers(); };
    sg.appendChild(b);
  });
}
function updateSizes() {
  $$('.size i').forEach((i) => {
    i.style.background = state.color === '#ffffff' ? '#ddd' : state.color;
  });
}
const openStickers = () => $('#stickerPanel').classList.remove('hidden');
const closeStickers = () => $('#stickerPanel').classList.add('hidden');

$('#tools').addEventListener('click', async (e) => {
  const b = e.target.closest('.tool'); if (!b) return;
  sfx.tap();
  if (b.dataset.tool) {
    if (b.dataset.tool === 'sticker') {
      const open = $('#stickerPanel').classList.contains('hidden');
      setTool('sticker');
      open ? openStickers() : closeStickers();
    } else { setTool(b.dataset.tool); closeStickers(); }
    return;
  }
  closeStickers();
  const act = b.dataset.act;
  if (act === 'undo') undo();
  else if (act === 'clear') {
    const ok = await ask('לנקות את הדף?', [[true, '🧹', 'נקה', 'no'], [false, '✋', 'לא', 'cancel']]);
    if (ok) { pushUndo(); pctx.fillStyle = '#fff'; pctx.fillRect(0, 0, paint.width, paint.height); state.dirty = true; }
  } else if (act === 'save') save();
  else if (act === 'home') leaveEditor();
});

async function leaveEditor() {
  if (state.dirty) {
    const v = await ask('לשמור את הציור?', [['yes', '💾', 'כן', 'yes'], ['no', '🗑️', 'לא', 'no'], [null, '✏️', 'להמשיך', 'cancel']]);
    if (v === null) return;
    if (v === 'yes' && !(await save())) return;
  }
  show('home');
}

async function save() {
  if (state.busy) return false;
  state.busy = true;
  try {
    const id = state.drawingId || String(Date.now());
    const tw = 400, th = Math.round(tw * paint.height / paint.width);
    const t = document.createElement('canvas'); t.width = tw; t.height = th;
    const tx = t.getContext('2d');
    tx.drawImage(paint, 0, 0, tw, th); tx.drawImage(lines, 0, 0, tw, th);
    const rec = { id, date: Date.now(), pageId: state.pageId, paint: paint.toDataURL('image/png'), thumb: t.toDataURL('image/jpeg', 0.85) };
    await Store.put(rec);
    state.drawingId = id; state.dirty = false;
    sfx.save(); toast('נשמר! ⭐');
    return true;
  } catch (e) {
    console.error(e); toast('לא הצלחנו לשמור 😕'); return false;
  } finally { state.busy = false; }
}

/* ---------------- Undo ---------------- */
function pushUndo() {
  undoStack.push(pctx.getImageData(0, 0, paint.width, paint.height));
  if (undoStack.length > UNDO_LIMIT) undoStack.shift();
}
function undo() {
  const img = undoStack.pop();
  if (img) { pctx.putImageData(img, 0, 0); state.dirty = true; }
}

/* ---------------- Drawing ---------------- */
let active = null; // { id, x, y }
function pos(e) {
  const r = paint.getBoundingClientRect();
  return { x: (e.clientX - r.left) * paint.width / r.width, y: (e.clientY - r.top) * paint.height / r.height };
}
function strokeStyleNow() {
  if (state.tool === 'eraser') return '#ffffff';
  if (state.tool === 'rainbow') { state.hue = (state.hue + 3) % 360; return `hsl(${state.hue},90%,55%)`; }
  return state.color;
}
function segment(a, b) {
  pctx.strokeStyle = strokeStyleNow();
  pctx.lineWidth = SIZES[state.size] * scale * (state.tool === 'eraser' ? 1.6 : 1);
  pctx.lineCap = 'round'; pctx.lineJoin = 'round';
  pctx.beginPath(); pctx.moveTo(a.x, a.y); pctx.lineTo(b.x, b.y); pctx.stroke();
}

paint.addEventListener('pointerdown', (e) => {
  if (active || state.busy) return;
  closeStickers();
  const p = pos(e);
  if (state.tool === 'bucket') {
    pushUndo();
    if (floodFill(p.x, p.y, hexToRgb(state.color))) { sfx.fill(); state.dirty = true; } else undoStack.pop();
    return;
  }
  if (state.tool === 'sticker') {
    pushUndo();
    const size = STAMP_SIZES[state.size] * scale;
    pctx.font = `${size}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`;
    pctx.textAlign = 'center'; pctx.textBaseline = 'middle';
    pctx.fillText(state.sticker, p.x, p.y);
    sfx.pop(); state.dirty = true;
    return;
  }
  pushUndo();
  active = { id: e.pointerId, ...p };
  paint.setPointerCapture(e.pointerId);
  segment(p, { x: p.x + 0.01, y: p.y });
  state.dirty = true;
});
paint.addEventListener('pointermove', (e) => {
  if (!active || e.pointerId !== active.id) return;
  const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
  for (const ev of (evs.length ? evs : [e])) {
    const p = pos(ev); segment(active, p); active.x = p.x; active.y = p.y;
  }
});
const endStroke = (e) => { if (active && e.pointerId === active.id) active = null; };
paint.addEventListener('pointerup', endStroke);
paint.addEventListener('pointercancel', endStroke);
document.addEventListener('contextmenu', (e) => e.preventDefault());

function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }

/* Bucket fill. On a coloring page the black lines are walls; on a free drawing, colour edges are walls. */
function floodFill(fx, fy, rgb) {
  const w = paint.width, h = paint.height;
  let px = Math.floor(fx), py = Math.floor(fy);
  if (px < 0 || py < 0 || px >= w || py >= h) return false;
  const img = pctx.getImageData(0, 0, w, h), d = img.data;
  const bar = state.pageId ? lctx.getImageData(0, 0, w, h).data : null;
  const isWall = (i) => bar && bar[i * 4 + 3] > 90;
  let start = py * w + px;
  if (isWall(start)) { // tapped right on a line: use the nearest open pixel
    start = -1;
    const R = Math.ceil(8 * scale);
    for (let r = 1; r <= R && start < 0; r++) {
      for (let dy = -r; dy <= r && start < 0; dy++) for (let dx = -r; dx <= r; dx++) {
        const x = px + dx, y = py + dy;
        if (x >= 0 && y >= 0 && x < w && y < h && !isWall(y * w + x)) { start = y * w + x; break; }
      }
    }
    if (start < 0) return false;
  }
  const s4 = start * 4, sr = d[s4], sg = d[s4 + 1], sb = d[s4 + 2];
  if (Math.abs(sr - rgb[0]) + Math.abs(sg - rgb[1]) + Math.abs(sb - rgb[2]) < 8) return false;
  const tol = 100;
  let mask = new Uint8Array(w * h);
  const ok = (i) => {
    if (mask[i]) return false;
    const j = i * 4;
    if (bar && bar[j + 3] > 90) return false;
    return Math.abs(d[j] - sr) + Math.abs(d[j + 1] - sg) + Math.abs(d[j + 2] - sb) <= tol;
  };
  let minX = w, maxX = 0, minY = h, maxY = 0;
  const stack = [start];
  while (stack.length) {
    const i0 = stack.pop();
    if (!ok(i0)) continue;
    const y = (i0 / w) | 0, row = y * w, rowEnd = row + w - 1;
    let l = i0; while (l > row && ok(l - 1)) l--;
    let r = i0; while (r < rowEnd && ok(r + 1)) r++;
    let up = false, dn = false;
    for (let i = l; i <= r; i++) mask[i] = 1;
    for (let i = l; i <= r; i++) {
      if (y > 0) { if (ok(i - w)) { if (!up) { stack.push(i - w); up = true; } } else up = false; }
      if (y < h - 1) { if (ok(i + w)) { if (!dn) { stack.push(i + w); dn = true; } } else dn = false; }
    }
    if (l - row < minX) minX = l - row; if (r - row > maxX) maxX = r - row;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  // Grow the area a little so no white halo is left along the edges (under the lines on a coloring page).
  const grow = bar ? Math.max(2, Math.round(3 * scale)) : 1;
  for (let g = 0; g < grow; g++) {
    minX = Math.max(0, minX - 1); maxX = Math.min(w - 1, maxX + 1);
    minY = Math.max(0, minY - 1); maxY = Math.min(h - 1, maxY + 1);
    const m2 = mask.slice();
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX, i = y * w + minX; x <= maxX; x++, i++) {
        if (mask[i]) continue;
        if ((x > 0 && mask[i - 1]) || (x < w - 1 && mask[i + 1]) || (y > 0 && mask[i - w]) || (y < h - 1 && mask[i + w])) m2[i] = 1;
      }
    }
    mask = m2;
  }
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX, i = y * w + minX; x <= maxX; x++, i++) {
      if (!mask[i]) continue;
      const j = i * 4; d[j] = rgb[0]; d[j + 1] = rgb[1]; d[j + 2] = rgb[2]; d[j + 3] = 255;
    }
  }
  pctx.putImageData(img, 0, 0, minX, minY, maxX - minX + 1, maxY - minY + 1);
  return true;
}

/* ---------------- Android back button ---------------- */
window.onAndroidBack = function () {
  if (dialogResolve) { dialogResolve(null); return true; }
  if (!$('#stickerPanel').classList.contains('hidden')) { closeStickers(); return true; }
  const cur = $('.screen.active').id;
  if (cur === 'editor') { leaveEditor(); return true; }
  if (cur !== 'home') { show('home'); return true; }
  return false;
};

renderPages();
buildPalette();
const APP_VERSION = 8;
$('#version').textContent = 'גרסה ' + APP_VERSION;
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const hadController = !!navigator.serviceWorker.controller;
  let pendingReload = false;
  const reloadIfIdle = () => {
    const cur = $('.screen.active').id;
    if (cur !== 'editor' && !dialogResolve) location.reload();
    else pendingReload = true; // never reload in the middle of a drawing
  };
  // A new version took over: show it right away instead of on the next launch.
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) reloadIfIdle(); });
  document.addEventListener('click', (e) => { if (pendingReload && e.target.closest('[data-go="home"], [data-act="home"]')) setTimeout(reloadIfIdle, 600); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
    // Check for a new version each time the app comes back to the front.
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update(); });
  });
}
// Ask the browser to keep saved drawings even when storage runs low.
if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
