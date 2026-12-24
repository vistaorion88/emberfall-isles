// Emberfall Isle: one hand-placed open world, 3200x2400, drawn once to an
// offscreen canvas and then explored freely. All art is original canvas work.

export const WORLD_W = 3200;
export const WORLD_H = 2400;

export function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const PLACES = [
  { id: 'village', name: 'Lantern Village', x: 820, y: 1420 },
  { id: 'harbor', name: 'Saltwind Harbor', x: 420, y: 1830 },
  { id: 'pinewood', name: 'Whisper Pinewood', x: 2150, y: 760 },
  { id: 'shrine', name: 'Shrine of First Light', x: 2580, y: 420 },
  { id: 'lighthouse', name: 'Ember Lighthouse', x: 300, y: 420 },
  { id: 'mill', name: 'Old Water Mill', x: 1520, y: 1180 },
  { id: 'meadow', name: 'Firefly Meadow', x: 1750, y: 1750 },
  { id: 'ruins', name: 'Sunken Ruins', x: 2620, y: 1880 },
];

export const HOUSES = [
  { x: 640, y: 1280, w: 190, h: 150, roof: '#a03d2a', wall: '#f2dfba', label: 'Bakery' },
  { x: 900, y: 1240, w: 210, h: 165, roof: '#7a4a8c', wall: '#efe3cc', label: 'Inn of the Amber Cup' },
  { x: 700, y: 1540, w: 180, h: 145, roof: '#2e6f6a', wall: '#f6ead0', label: "Wren's Cottage" },
  { x: 980, y: 1520, w: 195, h: 155, roof: '#b85c1e', wall: '#f2dfba', label: 'Smithy' },
  { x: 820, y: 1080, w: 170, h: 140, roof: '#38618c', wall: '#efe3cc', label: 'Map Maker' },
  { x: 360, y: 1680, w: 200, h: 150, roof: '#8c5a2e', wall: '#e8d5b0', label: 'Fish Market' },
  { x: 560, y: 1760, w: 165, h: 135, roof: '#a03d2a', wall: '#f6ead0', label: 'Boatwright' },
  { x: 1980, y: 980, w: 175, h: 145, roof: '#4a6b35', wall: '#e5d3ac', label: 'Ranger Hut' },
];

export const NPCS = [
  { id: 'mira', name: 'Mira the Baker', x: 760, y: 1470, color: '#e26d8d', hat: '#fff3d6',
    lines: ['Wren! The storm took our festival light. Eight Ember Shards, scattered like crumbs.',
            'One shard glitters behind my bakery. The rest? Ask around — everyone saw one fall.'] },
  { id: 'tomas', name: 'Old Tomas, Fisher', x: 470, y: 1900, color: '#38618c', hat: '#d9b26a',
    lines: ['A shard splashed down by the harbor steps, keeper. Mind the gulls, they guard it.',
            'Take my rowboat when the river runs too wide. F to climb aboard, same to step off.'] },
  { id: 'syl', name: 'Syl the Ranger', x: 2080, y: 1080, color: '#4a6b35', hat: '#2e4a22',
    lines: ['The pinewood holds two shards — one by the standing stones, one deep where fireflies rise.',
            'Ride the chestnut mare by the mill. She knows every path on this isle.'] },
  { id: 'ana', name: 'Ana the Map Maker', x: 880, y: 1260, color: '#7a4a8c', hat: '#ffd98a',
    lines: ['I inked every landmark on your map, Wren. Press M and the whole isle is yours.',
            'The shrine gate opens only for a keeper carrying all eight shards. No shortcuts, love.'] },
  { id: 'pio', name: 'Pio the Smith', x: 1060, y: 1610, color: '#8c4a2e', hat: '#3a3a3a',
    lines: ['Light the five great lanterns once the shards are home: village, harbor, mill, meadow, shrine.',
            'Do that before festival night and this isle will glow like a coal in the dark sea.'] },
];

export const SHARDS = [
  { id: 0, x: 640, y: 1200, where: 'behind the bakery' },
  { id: 1, x: 300, y: 1960, where: 'by the harbor steps' },
  { id: 2, x: 2300, y: 620, where: 'at the standing stones' },
  { id: 3, x: 1920, y: 860, where: 'deep in the pinewood' },
  { id: 4, x: 1620, y: 1060, where: 'on the mill bridge' },
  { id: 5, x: 1780, y: 1820, where: 'in Firefly Meadow' },
  { id: 6, x: 2660, y: 1960, where: 'among the Sunken Ruins' },
  { id: 7, x: 420, y: 560, where: 'below the lighthouse' },
];

export const LANTERNS = [
  { id: 0, name: 'Village Lantern', x: 850, y: 1420 },
  { id: 1, name: 'Harbor Lantern', x: 430, y: 1760 },
  { id: 2, name: 'Mill Lantern', x: 1470, y: 1280 },
  { id: 3, name: 'Meadow Lantern', x: 1860, y: 1660 },
  { id: 4, name: 'Shrine Lantern', x: 2580, y: 470 },
];

export const GATE = { x: 2580, y: 640, w: 240, h: 26 };
export const HORSE_HOME = { x: 1400, y: 1400 };
export const BOAT_HOME = { x: 1180, y: 1183 };

// River: a smooth band the bridge crosses; the boat floats on it.
export function riverCenterY(x) {
  return 1150 + Math.sin(x / 520) * 62 + Math.sin(x / 210) * 20;
}
export function inRiver(x, y) {
  return Math.abs(y - riverCenterY(x)) < 74 && x > 120 && x < 3080;
}
export function onBridge(x, y) {
  return x > 1500 && x < 1620 && Math.abs(y - riverCenterY(x)) < 110;
}
export function inSea(x, y) {
  const dx = (x - WORLD_W / 2) / (WORLD_W / 2 - 60);
  const dy = (y - WORLD_H / 2) / (WORLD_H / 2 - 60);
  return dx * dx + dy * dy > 1;
}

export const TREES = (() => {
  const rng = makeRng(20261224);
  const trees = [];
  const clusters = [
    [2150, 760, 520, 90], [1750, 500, 380, 46], [1200, 700, 340, 40],
    [600, 900, 300, 34], [2450, 1450, 380, 44], [1100, 1950, 320, 30],
    [2750, 1000, 300, 36], [450, 1150, 260, 26],
  ];
  for (const [cx, cy, r, n] of clusters) {
    for (let i = 0; i < n; i++) {
      const a = rng() * Math.PI * 2;
      const d = Math.sqrt(rng()) * r;
      const x = cx + Math.cos(a) * d;
      const y = cy + Math.sin(a) * d * 0.78;
      if (inSea(x, y) || inRiver(x, y)) continue;
      if (HOUSES.some((h) => Math.abs(x - h.x) < 190 && Math.abs(y - h.y) < 170)) continue;
      if (PLACES.some((p) => Math.hypot(x - p.x, y - p.y) < 215)) continue;
      if (SHARDS.some((s) => Math.hypot(x - s.x, y - s.y) < 115)) continue;
      if (LANTERNS.some((l) => Math.hypot(x - l.x, y - l.y) < 105)) continue;
      if (Math.hypot(x - GATE.x, y - GATE.y) < 200) continue;
      if (Math.hypot(x - 2300, y - 620) < 185) continue;
      trees.push({ x, y, s: 0.75 + rng() * 0.7, pine: rng() > 0.35, hue: rng() });
    }
  }
  return trees.sort((a, b) => a.y - b.y);
})();

export const ROCKS = (() => {
  const rng = makeRng(777);
  const rocks = [];
  for (let i = 0; i < 90; i++) {
    const x = 200 + rng() * 2800;
    const y = 200 + rng() * 2000;
    if (inSea(x, y) || inRiver(x, y)) continue;
    rocks.push({ x, y, s: 0.5 + rng() * 1.1, r: rng() * Math.PI });
  }
  return rocks;
})();

export const FLOWERS = (() => {
  const rng = makeRng(4242);
  const flowers = [];
  const colors = ['#ff8fab', '#ffd166', '#c77dff', '#ffffff', '#ff9770'];
  for (let i = 0; i < 700; i++) {
    const x = 160 + rng() * 2880;
    const y = 160 + rng() * 2080;
    if (inSea(x, y) || inRiver(x, y)) continue;
    flowers.push({ x, y, c: colors[(rng() * colors.length) | 0], s: 2 + rng() * 3 });
  }
  return flowers;
})();

const PATHS = [
  [[420, 1830], [700, 1620], [850, 1420], [1200, 1330], [1560, 1260], [1900, 1400], [2200, 1620], [2620, 1880]],
  [[850, 1420], [1000, 1150], [1400, 950], [1900, 820], [2250, 700], [2580, 560]],
  [[850, 1420], [620, 1100], [420, 760], [330, 500]],
  [[1560, 1260], [1560, 1060], [1750, 900], [2080, 1080]],
  [[850, 1420], [1300, 1650], [1750, 1750], [2200, 1620]],
];

function drawPath(ctx, pts) {
  ctx.strokeStyle = '#d9bd8a';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [w, style] of [[54, '#c8a96f'], [44, '#dec493'], [30, '#e9d3a4']]) {
    ctx.lineWidth = w;
    ctx.strokeStyle = style;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    ctx.stroke();
  }
}

export function paintTerrain() {
  const c = document.createElement('canvas');
  c.width = WORLD_W;
  c.height = WORLD_H;
  const ctx = c.getContext('2d');
  const rng = makeRng(13579);

  // Sea
  const sea = ctx.createRadialGradient(1600, 1200, 500, 1600, 1200, 2100);
  sea.addColorStop(0, '#2e7fa8');
  sea.addColorStop(0.7, '#1d5f86');
  sea.addColorStop(1, '#123f63');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 260; i++) {
    const x = rng() * WORLD_W;
    const y = rng() * WORLD_H;
    if (!inSea(x, y)) continue;
    ctx.beginPath();
    ctx.arc(x, y, 14 + rng() * 30, Math.PI * 1.1, Math.PI * 1.55);
    ctx.stroke();
  }

  // Island sand rim, then grass
  ctx.fillStyle = '#ecd9a8';
  ctx.beginPath();
  ctx.ellipse(1600, 1200, 1540, 1140, 0, 0, Math.PI * 2);
  ctx.fill();
  const grass = ctx.createRadialGradient(1500, 1100, 300, 1600, 1200, 1700);
  grass.addColorStop(0, '#8fce62');
  grass.addColorStop(0.55, '#6db84e');
  grass.addColorStop(1, '#4e9440');
  ctx.fillStyle = grass;
  ctx.beginPath();
  ctx.ellipse(1600, 1200, 1470, 1075, 0, 0, Math.PI * 2);
  ctx.fill();

  // Meadow and pinewood tints
  for (const [x, y, r, col] of [
    [1750, 1750, 430, 'rgba(255,214,110,0.20)'],
    [2150, 760, 560, 'rgba(24,80,44,0.22)'],
    [2580, 420, 380, 'rgba(150,140,190,0.20)'],
    [2620, 1880, 360, 'rgba(120,110,95,0.25)'],
    [850, 1420, 430, 'rgba(255,190,120,0.14)'],
  ]) {
    const g = ctx.createRadialGradient(x, y, 40, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Grass speckle
  for (let i = 0; i < 5200; i++) {
    const x = 140 + rng() * 2920;
    const y = 140 + rng() * 2120;
    if (inSea(x, y) || inRiver(x, y)) continue;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,220,0.13)' : 'rgba(20,80,30,0.16)';
    ctx.fillRect(x, y, 5 + rng() * 9, 3);
  }

  // Paths under everything built
  for (const p of PATHS) drawPath(ctx, p);

  // River
  ctx.lineCap = 'round';
  for (const [w, style] of [[168, '#c9b183'], [150, '#3d93c4'], [118, '#55a9d6'], [70, '#79c2e4']]) {
    ctx.lineWidth = w;
    ctx.strokeStyle = style;
    ctx.beginPath();
    for (let x = 90; x <= 3110; x += 40) {
      const y = riverCenterY(x);
      if (x === 90) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 70; i++) {
    const x = 180 + rng() * 2840;
    const y = riverCenterY(x) + (rng() - 0.5) * 90;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 26, y - 7, x + 54, y);
    ctx.stroke();
  }

  // Bridge over the river by the mill
  const by = riverCenterY(1560);
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(1496, by - 118, 128, 236);
  ctx.fillStyle = '#a8743f';
  for (let i = 0; i < 9; i++) ctx.fillRect(1502, by - 112 + i * 26, 116, 18);
  ctx.fillStyle = '#6e4525';
  ctx.fillRect(1492, by - 124, 14, 248);
  ctx.fillRect(1614, by - 124, 14, 248);
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(1490, by - 118 + i * 46, 18, 12);
    ctx.fillRect(1612, by - 118 + i * 46, 18, 12);
  }

  // Harbor dock
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(210, 1880, 300, 44);
  ctx.fillStyle = '#a8743f';
  for (let i = 0; i < 8; i++) ctx.fillRect(218 + i * 37, 1885, 30, 34);
  ctx.fillStyle = '#6e4525';
  for (let i = 0; i < 6; i++) ctx.fillRect(230 + i * 52, 1918, 12, 34);

  // Village plaza
  ctx.fillStyle = '#e3cf9f';
  ctx.beginPath();
  ctx.ellipse(850, 1420, 190, 130, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c8a96f';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(850, 1420, 150, 96, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(850, 1420, 96, 58, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Shrine terrace and steps
  ctx.fillStyle = '#b9b3c9';
  ctx.beginPath();
  ctx.ellipse(2580, 440, 300, 190, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a49db8';
  ctx.beginPath();
  ctx.ellipse(2580, 440, 230, 140, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8f88a8';
  for (let i = 0; i < 5; i++) ctx.fillRect(2500, 600 + i * 22, 160, 16);

  // Ruins floor
  ctx.fillStyle = '#a89a7d';
  ctx.beginPath();
  ctx.ellipse(2620, 1900, 270, 170, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a7c5f';
  ctx.lineWidth = 5;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(2380 + i * 80, 1760);
    ctx.lineTo(2380 + i * 80, 2040);
    ctx.stroke();
  }

  // Flowers and rocks baked in
  for (const f of FLOWERS) {
    ctx.fillStyle = f.c;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff6c9';
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.s * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const r of ROCKS) {
    ctx.save();
    ctx.translate(r.x, r.y);
    ctx.rotate(r.r);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.ellipse(4, 8 * r.s, 26 * r.s, 12 * r.s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9aa3ad';
    ctx.beginPath();
    ctx.ellipse(0, 0, 26 * r.s, 18 * r.s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c3ccd4';
    ctx.beginPath();
    ctx.ellipse(-6 * r.s, -6 * r.s, 15 * r.s, 9 * r.s, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  return c;
}
