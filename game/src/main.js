// Emberfall Isles — a complete open-world lantern-keeper adventure.
// Roam one island freely on foot, horseback or rowboat; gather the eight
// Ember Shards, open the shrine gate, and light the five great lanterns.

import {
  WORLD_W, WORLD_H, PLACES, HOUSES, NPCS, SHARDS, LANTERNS, GATE,
  HORSE_HOME, BOAT_HOME, TREES, paintTerrain, inSea, inRiver, onBridge, riverCenterY,
} from './world.js';
import {
  drawTree, drawHouse, drawLighthouse, drawMill, drawShrine, drawGate,
  drawRuins, drawStones, drawLanternPost, drawShard, drawPerson,
  drawHorse, drawBoat, label,
} from './art.js';
import { startAudio, chime, fanfare, blip, gateSound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const minimap = document.getElementById('minimap');
const mctx = minimap.getContext('2d');
const terrain = paintTerrain();

const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

const state = {
  started: false,
  x: 850, y: 1500, face: 1, moving: false,
  mode: 'foot', // foot | horse | boat
  horse: { ...HORSE_HOME, face: -1 },
  boat: { ...BOAT_HOME, face: 1 },
  shards: new Set(), lit: new Set(), talked: new Set(),
  gateOpen: false, won: false, score: 0,
  hour: 9.2, time: 0, weather: 0, showMap: false,
  dialog: null, toastUntil: 0,
};

function save() {
  try {
    localStorage.setItem('emberfall-save', JSON.stringify({
      x: state.x, y: state.y, shards: [...state.shards], lit: [...state.lit],
      talked: [...state.talked], gateOpen: state.gateOpen, won: state.won, score: state.score,
    }));
  } catch { /* private mode */ }
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem('emberfall-save') || 'null');
    if (!s) return;
    state.x = s.x; state.y = s.y;
    state.shards = new Set(s.shards); state.lit = new Set(s.lit);
    state.talked = new Set(s.talked);
    state.gateOpen = s.gateOpen; state.won = s.won; state.score = s.score;
  } catch { /* fresh start */ }
}
if (!SHOT) load();

// Screenshot staging: real game state, posed for the cover and dossier shots.
if (SHOT === '1') Object.assign(state, { started: true, x: 760, y: 1520, hour: 10.4 });
if (SHOT === '2') {
  Object.assign(state, { started: true, x: 1680, y: 1620, mode: 'horse', hour: 16.8, score: 340 });
  state.horse = { x: 1680, y: 1620, face: 1 };
  [0, 1, 4].forEach((i) => state.shards.add(i));
  state.lit.add(0);
}
if (SHOT === '3') {
  Object.assign(state, { started: true, x: 2300, y: 780, hour: 19.6, score: 620 });
  [0, 1, 2, 3, 4, 5].forEach((i) => state.shards.add(i));
  [0, 1, 2].forEach((i) => state.lit.add(i));
}
if (SHOT === '4') {
  Object.assign(state, { started: true, x: 2580, y: 560, hour: 20.8, gateOpen: true, score: 980 });
  SHARDS.forEach((s) => state.shards.add(s.id));
  LANTERNS.forEach((l) => state.lit.add(l.id));
}

const keys = new Set();
addEventListener('keydown', (e) => {
  keys.add(e.key.toLowerCase());
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(e.key.toLowerCase())) e.preventDefault();
  if (!state.started && (e.key === 'Enter' || e.key === ' ')) begin();
  if (e.key.toLowerCase() === 'e') interact();
  if (e.key.toLowerCase() === 'f') toggleRide();
  if (e.key.toLowerCase() === 'm') state.showMap = !state.showMap;
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

// Touch joystick + action button
const joy = { x: 0, y: 0, active: false };
const stick = document.getElementById('stick');
const knob = document.getElementById('knob');
function stickMove(e) {
  const r = stick.getBoundingClientRect();
  const t = e.touches ? e.touches[0] : e;
  let dx = t.clientX - (r.left + r.width / 2);
  let dy = t.clientY - (r.top + r.height / 2);
  const d = Math.hypot(dx, dy);
  if (d > 42) { dx = (dx / d) * 42; dy = (dy / d) * 42; }
  joy.x = dx / 42; joy.y = dy / 42;
  knob.style.left = `${39 + dx}px`;
  knob.style.top = `${39 + dy}px`;
}
stick.addEventListener('touchstart', (e) => { joy.active = true; stickMove(e); e.preventDefault(); }, { passive: false });
stick.addEventListener('touchmove', (e) => { stickMove(e); e.preventDefault(); }, { passive: false });
stick.addEventListener('touchend', () => {
  joy.active = false; joy.x = 0; joy.y = 0;
  knob.style.left = '39px'; knob.style.top = '39px';
});
document.getElementById('actbtn').addEventListener('touchstart', (e) => { e.preventDefault(); interact(); }, { passive: false });
canvas.addEventListener('pointerdown', () => { if (state.dialog) closeDialog(); });

function begin() {
  if (state.started) return;
  state.started = true;
  document.getElementById('title').style.display = 'none';
  startAudio();
  toast('✦ Gather the 8 Ember Shards — follow the golden markers!');
  updateHud();
}
document.getElementById('startBtn').addEventListener('click', begin);
if (SHOT) document.getElementById('title').style.display = 'none';

function toast(msg, secs = 3.4) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.display = 'block';
  state.toastUntil = state.time + secs;
}

function questText() {
  if (state.won) return '✦ <b>Festival night!</b> Every lantern burns. Roam the isle you saved, keeper.';
  if (state.shards.size < 8) {
    const next = SHARDS.find((s) => !state.shards.has(s.id));
    return `✦ Recover the <b>Ember Shards (${state.shards.size}/8)</b> — one glitters <b>${next.where}</b>. Talk to islanders (E) for clues.`;
  }
  if (!state.gateOpen) return '✦ All shards recovered! Carry them to the <b>Sealed Gate</b> below the Shrine of First Light.';
  if (state.lit.size < 5) {
    const next = LANTERNS.find((l) => !state.lit.has(l.id));
    return `✦ Light the five great lanterns <b>(${state.lit.size}/5)</b> — next: the <b>${next.name}</b>. Press E beside it.`;
  }
  return '✦ The isle is lit!';
}

function updateHud() {
  document.getElementById('taskText').innerHTML = questText();
  document.getElementById('shards').textContent = `${state.shards.size}/8`;
  document.getElementById('lit').textContent = `${state.lit.size}/5`;
  document.getElementById('score').textContent = state.score;
  const hh = Math.floor(state.hour);
  const mm = Math.floor((state.hour - hh) * 60);
  document.getElementById('clock').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function nearest(list, maxDist, filter = () => true) {
  let best = null;
  let bd = maxDist;
  for (const item of list) {
    if (!filter(item)) continue;
    const d = Math.hypot(item.x - state.x, item.y - state.y);
    if (d < bd) { bd = d; best = item; }
  }
  return best;
}

function showDialog(who, line) {
  state.dialog = { who, line };
  document.getElementById('dialogWho').textContent = who;
  document.getElementById('dialogLine').textContent = line;
  document.getElementById('dialog').style.display = 'block';
}
function closeDialog() {
  state.dialog = null;
  document.getElementById('dialog').style.display = 'none';
}

function interact() {
  if (!state.started) return;
  if (state.dialog) { closeDialog(); return; }
  const shard = nearest(SHARDS, 92, (s) => !state.shards.has(s.id));
  if (shard && state.mode !== 'boat') {
    state.shards.add(shard.id);
    state.score += 100;
    chime();
    toast(`✦ Ember Shard recovered! (${state.shards.size}/8)`);
    if (state.shards.size === 8) toast('✦ All 8 shards! The Sealed Gate awaits below the shrine.', 5);
    updateHud(); save();
    return;
  }
  const lantern = nearest(LANTERNS, 110, (l) => !state.lit.has(l.id));
  if (lantern) {
    if (state.shards.size < 8) {
      showDialog(lantern.name, 'Cold and dark. Only the eight Ember Shards together can wake the great lanterns.');
      blip();
      return;
    }
    if (!state.gateOpen) {
      showDialog(lantern.name, 'The shrine gate is still sealed. Open it first, keeper, then light us all.');
      blip();
      return;
    }
    state.lit.add(lantern.id);
    state.score += 150;
    fanfare();
    toast(`✦ The ${lantern.name} blazes to life! (${state.lit.size}/5)`);
    if (state.lit.size === 5 && !state.won) {
      state.won = true;
      state.score += 500;
      toast('✦ FESTIVAL NIGHT! Emberfall Isles glows again — you did it, Wren!', 7);
    }
    updateHud(); save();
    return;
  }
  const npc = nearest(NPCS, 96);
  if (npc) {
    const first = !state.talked.has(npc.id);
    state.talked.add(npc.id);
    if (first) state.score += 25;
    const line = npc.lines[state.talked.size % npc.lines.length] || npc.lines[0];
    showDialog(npc.name, first ? npc.lines[0] : line);
    blip();
    updateHud(); save();
    return;
  }
  if (Math.hypot(GATE.x - state.x, GATE.y - state.y) < 150 && !state.gateOpen) {
    if (state.shards.size === 8) {
      state.gateOpen = true;
      state.score += 200;
      gateSound();
      toast('✦ The eight shards sing — the Sealed Gate swings open!', 5);
    } else {
      showDialog('The Sealed Gate', `Eight sockets, ${8 - state.shards.size} still empty. Bring every Ember Shard, keeper.`);
    }
    updateHud(); save();
  }
}

function toggleRide() {
  if (!state.started) return;
  if (state.mode === 'horse') {
    state.mode = 'foot';
    state.horse = { x: state.x + 30, y: state.y + 10, face: state.face };
    toast('You dismount. The mare grazes nearby.');
    return;
  }
  if (state.mode === 'boat') {
    if (inRiver(state.x, state.y) && !onBridge(state.x, state.y)) {
      toast('Too deep here — row to the bank or the bridge to step off.');
      return;
    }
    state.mode = 'foot';
    state.boat = { x: state.x, y: state.y + 26, face: state.face };
    toast('You step ashore.');
    return;
  }
  if (Math.hypot(state.horse.x - state.x, state.horse.y - state.y) < 110) {
    state.mode = 'horse';
    toast('✦ Riding the chestnut mare — she is swift on every path!');
    blip();
    return;
  }
  if (Math.hypot(state.boat.x - state.x, state.boat.y - state.y) < 120) {
    state.mode = 'boat';
    state.x = state.boat.x;
    state.y = state.boat.y;
    toast('✦ Aboard the rowboat — cross the river anywhere!');
    blip();
  }
}

function blocked(x, y) {
  if (x < 90 || y < 90 || x > WORLD_W - 90 || y > WORLD_H - 90) return true;
  if (state.mode === 'boat') return !inRiver(x, y) && !onBridge(x, y) && inSea(x, y) === false && Math.abs(y - riverCenterY(x)) > 120;
  if (inSea(x, y)) return true;
  if (inRiver(x, y) && !onBridge(x, y)) return true;
  for (const h of HOUSES) {
    if (Math.abs(x - h.x) < h.w / 2 + 14 && Math.abs(y - (h.y + 8)) < h.h / 2 + 6) return true;
  }
  if (!state.gateOpen && Math.abs(x - GATE.x) < GATE.w / 2 + 16 && Math.abs(y - GATE.y) < 42) return true;
  if (Math.hypot(x - 300, y - 500) < 74) return true; // lighthouse rock
  return false;
}

const birds = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 467) % WORLD_W, y: 200 + ((i * 311) % 900), v: 26 + (i % 5) * 7, ph: i * 1.7,
}));
const fireflies = Array.from({ length: 90 }, (_, i) => ({
  x: 1500 + ((i * 389) % 1500), y: 500 + ((i * 271) % 1600), ph: i * 2.3,
}));

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time += dt;
  if (state.started && !SHOT) state.hour = (state.hour + dt / 55) % 24; // a day in ~22 minutes
  if (state.time > state.toastUntil) document.getElementById('toast').style.display = 'none';

  // Movement
  let dx = 0;
  let dy = 0;
  if (state.started && !state.dialog) {
    if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
    if (keys.has('d') || keys.has('arrowright')) dx += 1;
    if (keys.has('w') || keys.has('arrowup')) dy -= 1;
    if (keys.has('s') || keys.has('arrowdown')) dy += 1;
    if (joy.active) { dx += joy.x; dy += joy.y; }
  }
  const mag = Math.hypot(dx, dy);
  state.moving = mag > 0.12;
  if (state.moving) {
    const run = keys.has('shift') ? 1.55 : 1;
    const speed = (state.mode === 'horse' ? 430 : state.mode === 'boat' ? 300 : 252) * run;
    const vx = (dx / mag) * speed * dt;
    const vy = (dy / mag) * speed * dt;
    if (!blocked(state.x + vx, state.y)) state.x += vx;
    if (!blocked(state.x, state.y + vy)) state.y += vy;
    if (dx !== 0) state.face = dx > 0 ? 1 : -1;
    if (state.mode === 'horse') state.horse = { x: state.x, y: state.y, face: state.face };
    if (state.mode === 'boat') state.boat = { x: state.x, y: state.y, face: state.face };
    if (state.dialog) closeDialog();
  }

  // Gate auto-prompt glow when carrying all shards
  if (state.shards.size === 8 && !state.gateOpen &&
      Math.hypot(GATE.x - state.x, GATE.y - state.y) < 170) {
    interactGateHint();
  }

  for (const b of birds) {
    b.x += b.v * dt;
    if (b.x > WORLD_W + 80) { b.x = -80; b.y = 160 + Math.random() * 900; }
  }
  // Light weather: passing showers in the afternoon
  state.weather = Math.max(0, Math.sin(state.time / 47) - 0.72) * 2.4;

  draw();
  drawMinimap();
  if ((frame.n = (frame.n || 0) + 1) % 20 === 0) updateHud();
}
let gateHintAt = 0;
function interactGateHint() {
  if (state.time - gateHintAt > 6) {
    gateHintAt = state.time;
    toast('✦ Press E — the shards answer the gate!', 3);
  }
}

function nightAmount() {
  const h = state.hour;
  if (h >= 7 && h <= 17.5) return 0;
  if (h > 17.5 && h < 20) return (h - 17.5) / 2.5;
  if (h >= 20 || h < 5) return 1;
  return 1 - (h - 5) / 2;
}

function resize() {
  const dpr = Math.min(2, devicePixelRatio || 1);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resize);
resize();

function draw() {
  const W = innerWidth;
  const H = innerHeight;
  const zoom = Math.max(0.5, Math.min(0.85, W / 1950));
  const camX = Math.max(0, Math.min(WORLD_W - W / zoom, state.x - W / zoom / 2));
  const camY = Math.max(0, Math.min(WORLD_H - H / zoom, state.y - H / zoom / 2));
  const night = nightAmount();
  const t = state.time;

  ctx.fillStyle = '#123f63';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.scale(zoom, zoom);
  ctx.translate(-camX, -camY);
  ctx.drawImage(terrain, 0, 0);

  const view = { x0: camX - 260, y0: camY - 320, x1: camX + W / zoom + 260, y1: camY + H / zoom + 260 };
  const inView = (x, y) => x > view.x0 && x < view.x1 && y > view.y0 && y < view.y1;

  // Golden quest markers bobbing over the next objectives
  const objectives = [];
  for (const s of SHARDS) if (!state.shards.has(s.id)) objectives.push({ x: s.x, y: s.y - 96, icon: '✦' });
  if (state.shards.size === 8 && !state.gateOpen) objectives.push({ x: GATE.x, y: GATE.y - 150, icon: '✦' });
  if (state.gateOpen) for (const l of LANTERNS) if (!state.lit.has(l.id)) objectives.push({ x: l.x, y: l.y - 140, icon: '✦' });

  // Sorted painter's pass for everything standing on the ground
  const drawables = [];
  for (const tree of TREES) if (inView(tree.x, tree.y)) drawables.push({ y: tree.y, fn: () => drawTree(ctx, tree, t) });
  for (const h of HOUSES) if (inView(h.x, h.y)) drawables.push({ y: h.y + h.h / 2, fn: () => drawHouse(ctx, h, night) });
  if (inView(300, 420)) drawables.push({ y: 540, fn: () => drawLighthouse(ctx, 300, 420, t, night) });
  if (inView(1520, 1050)) drawables.push({ y: 1120, fn: () => drawMill(ctx, 1520, 990, t, night) });
  if (inView(2580, 420)) drawables.push({ y: 540, fn: () => drawShrine(ctx, 2580, 420, t, state.lit.has(4)) });
  if (inView(GATE.x, GATE.y)) drawables.push({ y: GATE.y + 20, fn: () => drawGate(ctx, GATE, state.gateOpen) });
  if (inView(2620, 1880)) drawables.push({ y: 2020, fn: () => drawRuins(ctx, 2620, 1900) });
  if (inView(2300, 620)) drawables.push({ y: 700, fn: () => drawStones(ctx, 2300, 620, t) });
  for (const l of LANTERNS) if (inView(l.x, l.y)) drawables.push({ y: l.y, fn: () => drawLanternPost(ctx, l, state.lit.has(l.id), t, night) });
  for (const s of SHARDS) if (!state.shards.has(s.id) && inView(s.x, s.y)) drawables.push({ y: s.y, fn: () => drawShard(ctx, s, t) });
  for (const npc of NPCS) {
    if (!inView(npc.x, npc.y)) continue;
    const wander = Math.sin(t * 0.24 + npc.x) * 26;
    drawables.push({ y: npc.y, fn: () => drawPerson(ctx, npc.x + wander, npc.y, npc.color, npc.hat, t, Math.abs(Math.cos(t * 0.24 + npc.x)) > 0.7, Math.cos(t * 0.24 + npc.x) > 0 ? 1 : -1, npc.name, false) });
  }
  if (state.mode !== 'horse' && inView(state.horse.x, state.horse.y)) {
    drawables.push({ y: state.horse.y + 10, fn: () => drawHorse(ctx, state.horse.x, state.horse.y, t, false, state.horse.face, false) });
  }
  if (state.mode !== 'boat' && inView(state.boat.x, state.boat.y)) {
    drawables.push({ y: state.boat.y + 10, fn: () => drawBoat(ctx, state.boat.x, state.boat.y, t, state.boat.face, false) });
  }
  drawables.push({
    y: state.y + 12,
    fn: () => {
      if (state.mode === 'horse') drawHorse(ctx, state.x, state.y, t, state.moving, state.face, true);
      else if (state.mode === 'boat') drawBoat(ctx, state.x, state.y, t, state.face, true);
      else drawPerson(ctx, state.x, state.y, '#2e7f86', '#b85c1e', t, state.moving, state.face, 'Wren — Lantern Keeper', true);
    },
  });
  drawables.sort((a, b) => a.y - b.y);
  for (const d of drawables) d.fn();

  // Place name plates
  // Place names live on the compass, minimap and full map.

  // Objective markers
  for (const o of objectives) {
    if (!inView(o.x, o.y)) continue;
    const bob = Math.sin(t * 3 + o.x * 0.01) * 8;
    ctx.fillStyle = 'rgba(255,183,71,0.95)';
    ctx.beginPath();
    ctx.arc(o.x, o.y + bob, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff3d6';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#5d3208';
    ctx.font = 'bold 21px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(o.icon, o.x, o.y + bob + 7);
    ctx.fillStyle = 'rgba(255,183,71,0.95)';
    ctx.beginPath();
    ctx.moveTo(o.x - 9, o.y + bob + 18);
    ctx.lineTo(o.x + 9, o.y + bob + 18);
    ctx.lineTo(o.x, o.y + bob + 34);
    ctx.closePath();
    ctx.fill();
  }

  // Birds by day, fireflies by night
  if (night < 0.7) {
    ctx.strokeStyle = 'rgba(30,45,60,0.8)';
    ctx.lineWidth = 3;
    for (const b of birds) {
      if (!inView(b.x, b.y)) continue;
      const flap = Math.sin(t * 9 + b.ph) * 6;
      ctx.beginPath();
      ctx.moveTo(b.x - 13, b.y - flap);
      ctx.quadraticCurveTo(b.x - 4, b.y + 3, b.x, b.y);
      ctx.quadraticCurveTo(b.x + 4, b.y + 3, b.x + 13, b.y - flap);
      ctx.stroke();
    }
  }
  if (night > 0.25) {
    for (const f of fireflies) {
      const fx = f.x + Math.sin(t * 0.7 + f.ph) * 34;
      const fy = f.y + Math.cos(t * 0.9 + f.ph * 1.3) * 22;
      if (!inView(fx, fy)) continue;
      const glow = (Math.sin(t * 2.4 + f.ph * 3) + 1) / 2;
      ctx.fillStyle = `rgba(255,240,150,${0.25 + glow * 0.65 * night})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Day / dusk / night wash and warm vignette
  if (night > 0) {
    ctx.fillStyle = `rgba(14,22,58,${night * 0.33})`;
    ctx.fillRect(0, 0, W, H);
    const px = (state.x - camX) * zoom;
    const py = (state.y - camY) * zoom;
    const g = ctx.createRadialGradient(px, py, 60, px, py, 460);
    g.addColorStop(0, `rgba(255,196,96,${night * 0.20})`);
    g.addColorStop(1, 'rgba(255,196,96,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  const sunset = Math.max(0, 1 - Math.abs(state.hour - 18.6) / 1.4);
  if (sunset > 0) {
    ctx.fillStyle = `rgba(255,130,60,${sunset * 0.16})`;
    ctx.fillRect(0, 0, W, H);
  }
  // Passing rain shower
  if (state.weather > 0.05) {
    ctx.strokeStyle = `rgba(190,220,255,${Math.min(0.55, state.weather)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 130; i++) {
      const rx = ((i * 173 + t * 620) % (W + 60)) - 30;
      const ry = (i * 291 + t * 980) % (H + 40);
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 7, ry + 22);
    }
    ctx.stroke();
  }
  const vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.42, W / 2, H / 2, Math.max(W, H) * 0.78);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(8,14,28,0.34)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  if (state.showMap) drawFullMap(W, H);
  drawCompass(W);
}

function drawCompass(W) {
  const cx = W / 2;
  ctx.fillStyle = 'rgba(16,24,40,0.72)';
  ctx.beginPath();
  ctx.roundRect(cx - 150, 14, 300, 34, 17);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,201,110,0.6)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  const nearestPlace = PLACES.reduce((a, p) =>
    Math.hypot(p.x - state.x, p.y - state.y) < Math.hypot(a.x - state.x, a.y - state.y) ? p : a);
  ctx.fillStyle = '#ffe9b8';
  ctx.fillText(`✧ ${nearestPlace.name}`, cx, 37);
}

function drawMinimap() {
  const w = minimap.width;
  const h = minimap.height;
  mctx.clearRect(0, 0, w, h);
  mctx.drawImage(terrain, 0, 0, WORLD_W, WORLD_H, 0, 0, w, h);
  const sx = w / WORLD_W;
  const sy = h / WORLD_H;
  for (const s of SHARDS) {
    if (state.shards.has(s.id)) continue;
    mctx.fillStyle = '#ffb347';
    mctx.beginPath();
    mctx.arc(s.x * sx, s.y * sy, 3.4, 0, Math.PI * 2);
    mctx.fill();
  }
  for (const l of LANTERNS) {
    mctx.fillStyle = state.lit.has(l.id) ? '#ffd98a' : '#8a93a3';
    mctx.fillRect(l.x * sx - 2.5, l.y * sy - 2.5, 5, 5);
  }
  mctx.fillStyle = '#fff';
  mctx.strokeStyle = '#b85c1e';
  mctx.lineWidth = 2.4;
  mctx.beginPath();
  mctx.arc(state.x * sx, state.y * sy, 5, 0, Math.PI * 2);
  mctx.fill();
  mctx.stroke();
}

function drawFullMap(W, H) {
  ctx.fillStyle = 'rgba(10,16,30,0.82)';
  ctx.fillRect(0, 0, W, H);
  const mw = Math.min(W * 0.86, (H * 0.82) * (WORLD_W / WORLD_H));
  const mh = mw * (WORLD_H / WORLD_W);
  const mx = (W - mw) / 2;
  const my = (H - mh) / 2;
  ctx.drawImage(terrain, mx, my, mw, mh);
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 4;
  ctx.strokeRect(mx, my, mw, mh);
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  for (const p of PLACES) {
    const px = mx + (p.x / WORLD_W) * mw;
    const py = my + (p.y / WORLD_H) * mh;
    ctx.fillStyle = '#fff3d6';
    ctx.strokeStyle = 'rgba(10,16,30,0.9)';
    ctx.lineWidth = 4;
    ctx.strokeText(p.name, px, py);
    ctx.fillText(p.name, px, py);
  }
  for (const s of SHARDS) {
    if (state.shards.has(s.id)) continue;
    ctx.fillStyle = '#ffb347';
    ctx.beginPath();
    ctx.arc(mx + (s.x / WORLD_W) * mw, my + (s.y / WORLD_H) * mh, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#b85c1e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(mx + (state.x / WORLD_W) * mw, my + (state.y / WORLD_H) * mh, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('✧ Emberfall Isle — M to close', W / 2, my - 18);
}

updateHud();
requestAnimationFrame(frame);
