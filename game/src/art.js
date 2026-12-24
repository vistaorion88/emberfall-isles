// Original top-down storybook art for Emberfall Isles, drawn with canvas paths.

function shadow(ctx, x, y, rx, ry) {
  ctx.fillStyle = 'rgba(20,40,25,0.28)';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawTree(ctx, t, time) {
  const sway = Math.sin(time * 0.9 + t.x * 0.01) * 2.2;
  shadow(ctx, t.x + 8, t.y + 16 * t.s, 34 * t.s, 13 * t.s);
  ctx.fillStyle = '#6e4525';
  ctx.fillRect(t.x - 5 * t.s, t.y - 6 * t.s, 10 * t.s, 26 * t.s);
  if (t.pine) {
    const greens = ['#1f5c38', '#27754a', '#31915c'];
    for (let i = 0; i < 3; i++) {
      const w = (58 - i * 13) * t.s;
      const top = t.y - (38 + i * 30) * t.s;
      ctx.fillStyle = greens[i];
      ctx.beginPath();
      ctx.moveTo(t.x - w / 2 + sway * i * 0.4, top + 44 * t.s);
      ctx.lineTo(t.x + sway * (i + 1) * 0.5, top);
      ctx.lineTo(t.x + w / 2 + sway * i * 0.4, top + 44 * t.s);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,200,0.35)';
    ctx.beginPath();
    ctx.arc(t.x + sway * 1.5, t.y - 96 * t.s, 4 * t.s, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const cols = t.hue > 0.72 ? ['#d97b3f', '#eda14f', '#f7c46b'] : ['#3d8b4f', '#55a862', '#79c47e'];
    for (const [dx, dy, r, i] of [[-24, -34, 30, 0], [24, -36, 31, 0], [0, -58, 38, 1], [-8, -44, 26, 2]]) {
      ctx.fillStyle = cols[i];
      ctx.beginPath();
      ctx.arc(t.x + dx * t.s + sway, t.y + dy * t.s, r * t.s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,120,90,0.85)';
    for (let i = 0; i < 5; i++) {
      const a = i * 1.7 + t.x;
      ctx.beginPath();
      ctx.arc(t.x + Math.cos(a) * 30 * t.s + sway, t.y - 46 * t.s + Math.sin(a) * 20 * t.s, 3.4 * t.s, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawHouse(ctx, h, night) {
  const { x, y, w, h: hh } = h;
  shadow(ctx, x + 14, y + hh / 2 + 12, w * 0.58, 26);
  ctx.fillStyle = h.wall;
  ctx.fillRect(x - w / 2, y - hh / 2 + 26, w, hh - 26);
  ctx.strokeStyle = 'rgba(110,69,37,0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(x - w / 2, y - hh / 2 + 26, w, hh - 26);
  // Roof with ridge and shingles
  ctx.fillStyle = h.roof;
  ctx.beginPath();
  ctx.moveTo(x - w / 2 - 18, y - hh / 2 + 34);
  ctx.lineTo(x, y - hh / 2 - 44);
  ctx.lineTo(x + w / 2 + 18, y - hh / 2 + 34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++) {
    const yy = y - hh / 2 - 44 + i * 20;
    const spread = (w / 2 + 18) * (i / 4);
    ctx.beginPath();
    ctx.moveTo(x - spread, yy);
    ctx.lineTo(x + spread, yy);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(x + w / 4, y - hh / 2 - 52, 22, 40);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + w / 4 + 11 + i * 7, y - hh / 2 - 66 - i * 15, 8 + i * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Door and glowing windows
  ctx.fillStyle = '#6e4525';
  ctx.beginPath();
  ctx.roundRect(x - 19, y + hh / 2 - 62, 38, 62, [16, 16, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(x + 10, y + hh / 2 - 30, 3.5, 0, Math.PI * 2);
  ctx.fill();
  for (const dx of [-w / 3.2, w / 3.2]) {
    ctx.fillStyle = night > 0.25 ? '#ffca6a' : '#bfe3f2';
    ctx.fillRect(x + dx - 17, y - 6, 34, 36);
    ctx.strokeStyle = '#6e4525';
    ctx.lineWidth = 4;
    ctx.strokeRect(x + dx - 17, y - 6, 34, 36);
    ctx.beginPath();
    ctx.moveTo(x + dx, y - 6);
    ctx.lineTo(x + dx, y + 30);
    ctx.moveTo(x + dx - 17, y + 12);
    ctx.lineTo(x + dx + 17, y + 12);
    ctx.stroke();
    if (night > 0.25) {
      const g = ctx.createRadialGradient(x + dx, y + 12, 4, x + dx, y + 12, 62);
      g.addColorStop(0, `rgba(255,190,90,${0.35 * night})`);
      g.addColorStop(1, 'rgba(255,190,90,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x + dx, y + 12, 62, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Sign
  ctx.fillStyle = 'rgba(62,40,20,0.92)';
  ctx.beginPath();
  ctx.roundRect(x - 78, y + hh / 2 + 8, 156, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(h.label, x, y + hh / 2 + 27);
}

export function drawLighthouse(ctx, x, y, time, night) {
  shadow(ctx, x + 16, y + 120, 92, 24);
  ctx.fillStyle = '#8f969e';
  ctx.beginPath();
  ctx.ellipse(x, y + 112, 96, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 6; i++) {
    const yy = y + 96 - i * 38;
    const w = 58 - i * 5;
    ctx.fillStyle = i % 2 ? '#c33f32' : '#f7f1e2';
    ctx.beginPath();
    ctx.moveTo(x - w, yy);
    ctx.lineTo(x - w + 5, yy - 38);
    ctx.lineTo(x + w - 5, yy - 38);
    ctx.lineTo(x + w, yy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#33404f';
  ctx.fillRect(x - 34, y - 158, 68, 34);
  ctx.fillStyle = '#ffdf8a';
  ctx.fillRect(x - 24, y - 152, 48, 22);
  ctx.fillStyle = '#8c2f26';
  ctx.beginPath();
  ctx.moveTo(x - 44, y - 158);
  ctx.lineTo(x, y - 196);
  ctx.lineTo(x + 44, y - 158);
  ctx.closePath();
  ctx.fill();
  if (night > 0.12) {
    const a = time * 0.45;
    for (const dir of [0, Math.PI]) {
      const g = ctx.createLinearGradient(x, y - 141, x + Math.cos(a + dir) * 620, y - 141 + Math.sin(a + dir) * 620);
      g.addColorStop(0, `rgba(255,226,140,${0.5 * night})`);
      g.addColorStop(1, 'rgba(255,226,140,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x, y - 141);
      ctx.lineTo(x + Math.cos(a + dir - 0.09) * 620, y - 141 + Math.sin(a + dir - 0.09) * 620);
      ctx.lineTo(x + Math.cos(a + dir + 0.09) * 620, y - 141 + Math.sin(a + dir + 0.09) * 620);
      ctx.closePath();
      ctx.fill();
    }
  }
  label(ctx, 'Ember Lighthouse', x, y + 168);
}

export function drawMill(ctx, x, y, time, night) {
  shadow(ctx, x + 14, y + 96, 104, 24);
  ctx.fillStyle = '#efe3cc';
  ctx.fillRect(x - 82, y - 40, 164, 132);
  ctx.strokeStyle = 'rgba(110,69,37,0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(x - 82, y - 40, 164, 132);
  ctx.fillStyle = '#7a4a2e';
  ctx.beginPath();
  ctx.moveTo(x - 100, y - 34);
  ctx.lineTo(x, y - 118);
  ctx.lineTo(x + 100, y - 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = night > 0.25 ? '#ffca6a' : '#bfe3f2';
  ctx.fillRect(x - 16, y - 66, 32, 34);
  ctx.strokeStyle = '#6e4525';
  ctx.strokeRect(x - 16, y - 66, 32, 34);
  ctx.fillStyle = '#6e4525';
  ctx.beginPath();
  ctx.roundRect(x - 20, y + 30, 40, 62, [16, 16, 0, 0]);
  ctx.fill();
  // Water wheel turning in the river race
  ctx.save();
  ctx.translate(x + 112, y + 52);
  ctx.rotate(time * 0.7);
  ctx.strokeStyle = '#6e4525';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(0, 0, 54, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 7;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 54, Math.sin(a) * 54);
    ctx.stroke();
    ctx.fillStyle = '#a8743f';
    ctx.save();
    ctx.translate(Math.cos(a) * 54, Math.sin(a) * 54);
    ctx.rotate(a);
    ctx.fillRect(-7, -15, 14, 30);
    ctx.restore();
  }
  ctx.restore();
  label(ctx, 'Old Water Mill', x, y + 126);
}

export function drawShrine(ctx, x, y, time, lit) {
  shadow(ctx, x + 10, y + 66, 150, 26);
  ctx.fillStyle = '#d8d2e8';
  ctx.fillRect(x - 150, y + 34, 300, 34);
  ctx.fillStyle = '#c2badd';
  ctx.fillRect(x - 124, y + 6, 248, 30);
  for (const dx of [-118, -40, 40, 118]) {
    ctx.fillStyle = '#efeaf8';
    ctx.fillRect(x + dx - 15, y - 104, 30, 112);
    ctx.fillStyle = '#c9c0de';
    ctx.fillRect(x + dx - 19, y - 112, 38, 12);
    ctx.fillRect(x + dx - 19, y + 0, 38, 10);
  }
  ctx.fillStyle = '#5d4a8c';
  ctx.beginPath();
  ctx.moveTo(x - 168, y - 108);
  ctx.lineTo(x, y - 178);
  ctx.lineTo(x + 168, y - 108);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(x, y - 182, 13, 0, Math.PI * 2);
  ctx.fill();
  // The great ember crystal
  const pulse = 1 + Math.sin(time * 2.4) * 0.07;
  ctx.save();
  ctx.translate(x, y - 34);
  ctx.scale(pulse, pulse);
  const g = ctx.createRadialGradient(0, 0, 4, 0, 0, lit ? 130 : 70);
  g.addColorStop(0, lit ? 'rgba(255,190,80,0.75)' : 'rgba(255,150,70,0.4)');
  g.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, lit ? 130 : 70, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff9d45';
  ctx.beginPath();
  ctx.moveTo(0, -46);
  ctx.lineTo(26, -8);
  ctx.lineTo(14, 38);
  ctx.lineTo(-14, 38);
  ctx.lineTo(-26, -8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.moveTo(0, -46);
  ctx.lineTo(13, -6);
  ctx.lineTo(0, 34);
  ctx.lineTo(-13, -6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  label(ctx, 'Shrine of First Light', x, y + 102);
}

export function drawGate(ctx, gate, open) {
  const { x, y, w } = gate;
  for (const dx of [-w / 2, w / 2]) {
    ctx.fillStyle = '#8f88a8';
    ctx.fillRect(x + dx - 20, y - 74, 40, 92);
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(x + dx, y - 86, 13, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#5d4a8c';
  ctx.fillRect(x - w / 2 - 26, y - 108, w + 52, 20);
  if (!open) {
    ctx.strokeStyle = 'rgba(190,170,255,0.85)';
    ctx.lineWidth = 5;
    for (let i = 0; i < 7; i++) {
      const gx = x - w / 2 + 18 + i * ((w - 36) / 6);
      ctx.beginPath();
      ctx.moveTo(gx, y - 88);
      ctx.lineTo(gx, y + 14);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(120,95,210,0.20)';
    ctx.fillRect(x - w / 2, y - 88, w, 102);
    label(ctx, '✦ Sealed Gate — 8 shards to open ✦', x, y + 48);
  } else {
    label(ctx, '✦ The gate stands open ✦', x, y + 48);
  }
}

export function drawRuins(ctx, x, y) {
  for (const [dx, dy, hgt, broken] of [[-150, -70, 118, 0], [-52, -86, 74, 1], [52, -86, 118, 0], [150, -70, 88, 1], [-150, 66, 66, 1], [150, 66, 118, 0]]) {
    shadow(ctx, x + dx + 8, y + dy + 12, 34, 11);
    ctx.fillStyle = '#cfc4a8';
    ctx.fillRect(x + dx - 17, y + dy - hgt, 34, hgt);
    ctx.fillStyle = '#b3a582';
    for (let i = 1; i < 5; i++) ctx.fillRect(x + dx - 17, y + dy - (hgt / 5) * i, 34, 4);
    if (!broken) {
      ctx.fillStyle = '#e2d8bc';
      ctx.fillRect(x + dx - 23, y + dy - hgt - 12, 46, 13);
    } else {
      ctx.fillStyle = '#bfb294';
      ctx.beginPath();
      ctx.moveTo(x + dx - 17, y + dy - hgt);
      ctx.lineTo(x + dx + 4, y + dy - hgt - 16);
      ctx.lineTo(x + dx + 17, y + dy - hgt + 4);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.fillStyle = '#b3a582';
  ctx.fillRect(x - 176, y - 206, 352, 20);
  label(ctx, 'Sunken Ruins', x, y + 128);
}

export function drawStones(ctx, x, y, time) {
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const sx = x + Math.cos(a) * 92;
    const sy = y + Math.sin(a) * 62;
    const hgt = 52 + (i % 3) * 18;
    shadow(ctx, sx + 6, sy + 10, 26, 9);
    ctx.fillStyle = '#8d97a3';
    ctx.beginPath();
    ctx.moveTo(sx - 17, sy);
    ctx.lineTo(sx - 12, sy - hgt);
    ctx.lineTo(sx + 10, sy - hgt - 8);
    ctx.lineTo(sx + 17, sy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#aeb8c2';
    ctx.beginPath();
    ctx.moveTo(sx - 12, sy - hgt);
    ctx.lineTo(sx + 10, sy - hgt - 8);
    ctx.lineTo(sx + 4, sy - hgt + 22);
    ctx.lineTo(sx - 8, sy - hgt + 20);
    ctx.closePath();
    ctx.fill();
  }
  const g = ctx.createRadialGradient(x, y - 16, 4, x, y - 16, 90 + Math.sin(time * 2) * 12);
  g.addColorStop(0, 'rgba(150,230,255,0.35)');
  g.addColorStop(1, 'rgba(150,230,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y - 16, 100, 0, Math.PI * 2);
  ctx.fill();
  label(ctx, 'Standing Stones', x, y + 104);
}

export function drawLanternPost(ctx, l, lit, time, night) {
  const { x, y } = l;
  shadow(ctx, x + 6, y + 8, 30, 10);
  ctx.fillStyle = '#4a3a28';
  ctx.fillRect(x - 5, y - 92, 10, 96);
  ctx.fillRect(x - 26, y - 100, 52, 9);
  const flicker = lit ? 0.9 + Math.sin(time * 7 + x) * 0.1 : 1;
  if (lit) {
    const g = ctx.createRadialGradient(x, y - 66, 6, x, y - 66, 150 * flicker);
    g.addColorStop(0, `rgba(255,196,96,${0.55 + night * 0.3})`);
    g.addColorStop(1, 'rgba(255,196,96,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y - 66, 150 * flicker, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#2e2a33';
  ctx.beginPath();
  ctx.roundRect(x - 21, y - 92, 42, 52, 8);
  ctx.fill();
  ctx.fillStyle = lit ? '#ffd98a' : '#5a6470';
  ctx.beginPath();
  ctx.roundRect(x - 14, y - 85, 28, 38, 6);
  ctx.fill();
  if (lit) {
    ctx.fillStyle = '#fff3c9';
    ctx.beginPath();
    ctx.ellipse(x, y - 64, 7, 12 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  label(ctx, (lit ? '✦ ' : '') + l.name, x, y + 34);
}

export function drawShard(ctx, s, time) {
  const bob = Math.sin(time * 2.6 + s.id * 1.3) * 7;
  const g = ctx.createRadialGradient(s.x, s.y - 26 + bob, 3, s.x, s.y - 26 + bob, 64);
  g.addColorStop(0, 'rgba(255,170,70,0.8)');
  g.addColorStop(1, 'rgba(255,170,70,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(s.x, s.y - 26 + bob, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(s.x, s.y - 26 + bob);
  ctx.rotate(Math.sin(time * 1.8 + s.id) * 0.25);
  ctx.fillStyle = '#ff8c3a';
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(17, -4);
  ctx.lineTo(9, 26);
  ctx.lineTo(-9, 26);
  ctx.lineTo(-17, -4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe1a1';
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(8, -3);
  ctx.lineTo(0, 22);
  ctx.lineTo(-8, -3);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#fff3c9';
  for (let i = 0; i < 4; i++) {
    const a = time * 2 + i * 1.57 + s.id;
    ctx.beginPath();
    ctx.arc(s.x + Math.cos(a) * 34, s.y - 26 + bob + Math.sin(a) * 16, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawPerson(ctx, x, y, color, hat, time, moving, face, name, isPlayer) {
  const bob = moving ? Math.abs(Math.sin(time * 11)) * 4 : Math.sin(time * 2 + x * 0.01) * 1.2;
  shadow(ctx, x, y + 4, 20, 8);
  // Cloak / coat
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 16, y + 2 - bob * 0.3);
  ctx.quadraticCurveTo(x - 19, y - 34 - bob, x, y - 40 - bob);
  ctx.quadraticCurveTo(x + 19, y - 34 - bob, x + 16, y + 2 - bob * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(x - 3, y - 38 - bob, 6, 36);
  // Boots stepping
  ctx.fillStyle = '#4a3220';
  const step = moving ? Math.sin(time * 11) * 8 : 0;
  ctx.beginPath();
  ctx.ellipse(x - 8 + step * face, y + 4, 7, 4.5, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 8 - step * face, y + 4, 7, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head and hat
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath();
  ctx.arc(x, y - 50 - bob, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#33241a';
  ctx.beginPath();
  ctx.arc(x + 4.5 * face, y - 50 - bob, 2.1, 0, Math.PI * 2);
  ctx.arc(x - 4.5 * face + 9 * face, y - 50 - bob, 2.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hat;
  ctx.beginPath();
  ctx.ellipse(x, y - 60 - bob, 19, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 61 - bob, 11, Math.PI, 0);
  ctx.fill();
  if (isPlayer) {
    // Wren's hand lantern, always warm
    const lx = x + 24 * face;
    const ly = y - 26 - bob;
    const g = ctx.createRadialGradient(lx, ly, 3, lx, ly, 74);
    g.addColorStop(0, 'rgba(255,200,100,0.65)');
    g.addColorStop(1, 'rgba(255,200,100,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(lx, ly, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e2a33';
    ctx.fillRect(lx - 8, ly - 11, 16, 22);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(lx - 5, ly - 8, 10, 16);
    ctx.strokeStyle = '#f2c49b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 12 * face, y - 32 - bob);
    ctx.lineTo(lx, ly - 12);
    ctx.stroke();
    // Scarf
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.ellipse(x, y - 40 - bob, 13, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x - 14 * face - 3, y - 40 - bob, 7, 20 + Math.sin(time * 3) * 3);
  }
  if (name) label(ctx, name, x, y - 84 - bob);
}

export function drawHorse(ctx, x, y, time, moving, face, rider) {
  const bob = moving ? Math.abs(Math.sin(time * 9)) * 3.5 : 0;
  shadow(ctx, x, y + 16, 52, 15);
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(face, 1);
  // Legs
  ctx.strokeStyle = '#7a4a2e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  const ph = moving ? Math.sin(time * 9) * 15 : 0;
  for (const [lx, off] of [[-32, ph], [-22, -ph], [26, -ph], [36, ph]]) {
    ctx.beginPath();
    ctx.moveTo(lx, 2);
    ctx.lineTo(lx + off, 26);
    ctx.stroke();
  }
  // Body
  ctx.fillStyle = '#9c6238';
  ctx.beginPath();
  ctx.ellipse(0, -12, 50, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b57a48';
  ctx.beginPath();
  ctx.ellipse(-4, -20, 40, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  // Neck and head
  ctx.fillStyle = '#9c6238';
  ctx.beginPath();
  ctx.moveTo(34, -26);
  ctx.quadraticCurveTo(58, -52, 76, -48);
  ctx.lineTo(88, -34);
  ctx.quadraticCurveTo(72, -24, 56, -26);
  ctx.quadraticCurveTo(46, -12, 40, -2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d3a20';
  ctx.beginPath();
  ctx.moveTo(30, -34);
  ctx.quadraticCurveTo(52, -62, 70, -56);
  ctx.quadraticCurveTo(50, -44, 40, -20);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#33241a';
  ctx.beginPath();
  ctx.arc(72, -42, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a4a2e';
  ctx.beginPath();
  ctx.moveTo(62, -56);
  ctx.lineTo(68, -70);
  ctx.lineTo(74, -55);
  ctx.closePath();
  ctx.fill();
  // Tail
  ctx.strokeStyle = '#5d3a20';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-48, -22);
  ctx.quadraticCurveTo(-66, -2 + Math.sin(time * 3) * 5, -60, 24);
  ctx.stroke();
  // Saddle blanket
  ctx.fillStyle = '#c33f32';
  ctx.beginPath();
  ctx.roundRect(-20, -38, 42, 26, 7);
  ctx.fill();
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(-20, -20, 42, 5);
  ctx.restore();
  if (rider) drawPerson(ctx, x, y - 34 - bob, '#2e7f86', '#b85c1e', time, false, face, '', true);
  else label(ctx, 'Chestnut Mare — F to ride', x, y - 92);
}

export function drawBoat(ctx, x, y, time, face, rider) {
  const bob = Math.sin(time * 2.2) * 3;
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.ellipse(x, y + 16, 66, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(face, 1);
  ctx.fillStyle = '#7a4a2e';
  ctx.beginPath();
  ctx.moveTo(-62, -8);
  ctx.quadraticCurveTo(-40, 20, 0, 22);
  ctx.quadraticCurveTo(44, 20, 66, -14);
  ctx.lineTo(52, -18);
  ctx.quadraticCurveTo(0, -2, -50, -16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a8743f';
  ctx.beginPath();
  ctx.ellipse(0, -13, 54, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(-26, -18, 14, 7);
  ctx.fillRect(14, -18, 14, 7);
  // Lantern on the prow
  ctx.fillStyle = '#2e2a33';
  ctx.fillRect(56, -44, 5, 30);
  const g = ctx.createRadialGradient(58, -50, 3, 58, -50, 58);
  g.addColorStop(0, 'rgba(255,200,100,0.7)');
  g.addColorStop(1, 'rgba(255,200,100,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(58, -50, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(51, -58, 14, 17);
  ctx.strokeStyle = '#2e2a33';
  ctx.lineWidth = 3;
  ctx.strokeRect(51, -58, 14, 17);
  ctx.restore();
  if (rider) drawPerson(ctx, x - 6 * face, y - 8 + bob, '#2e7f86', '#b85c1e', time, false, face, '', true);
  else label(ctx, 'Rowboat — F to board', x, y - 84);
}

export function label(ctx, text, x, y) {
  ctx.font = 'bold 16px Georgia, serif';
  const w = ctx.measureText(text).width + 22;
  ctx.fillStyle = 'rgba(16,24,40,0.72)';
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 17, w, 27, 9);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,201,110,0.55)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#fff3d6';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 2);
}
