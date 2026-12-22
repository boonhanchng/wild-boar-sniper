// Code-drawn stand-ins for every image in ASSETS, plus the scope and crosshair,
// which are always drawn in code so they line up exactly with the aim point.
import { ASSETS } from './assets.js';

// Small seeded generator so the placeholder scenery is the same on every load.
function seeded(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function ridge(ctx, w, baseY, height, step, rand, bottom) {
  ctx.beginPath();
  ctx.moveTo(0, bottom);
  for (let x = 0; x <= w; x += step) ctx.lineTo(x, baseY - rand() * height);
  ctx.lineTo(w, bottom);
  ctx.closePath();
  ctx.fill();
}

function drawFar(ctx, w, h) {
  const rand = seeded(11);
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#7fa9cf');
  sky.addColorStop(0.45, '#f3d2a2');
  sky.addColorStop(1, '#b9c890');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const sun = ctx.createRadialGradient(w * 0.62, 300, 10, w * 0.62, 300, 380);
  sun.addColorStop(0, 'rgba(255,244,210,0.95)');
  sun.addColorStop(1, 'rgba(255,244,210,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#8fa6b8';
  ridge(ctx, w, 330, 150, 90, rand, h);
  ctx.fillStyle = '#6f8f8f';
  ridge(ctx, w, 370, 90, 60, rand, h);
  ctx.fillStyle = '#3f6650';
  ridge(ctx, w, 410, 45, 14, rand, h);

  const meadow = ctx.createLinearGradient(0, 400, 0, h);
  meadow.addColorStop(0, '#7f9c63');
  meadow.addColorStop(1, '#5d7d48');
  ctx.fillStyle = meadow;
  ctx.fillRect(0, 410, w, h - 410);
}

function drawMid(ctx, w, h) {
  const rand = seeded(23);

  // Trees along the back edge of the clearing.
  for (let x = 40; x < w; x += 120 + rand() * 160) {
    const top = 200 + rand() * 90;
    ctx.fillStyle = '#4a3626';
    ctx.fillRect(x - 9, top + 40, 18, 420 - top);
    ellipse(ctx, x, top + 30, 62 + rand() * 30, 70 + rand() * 25, '#345c3a');
    ellipse(ctx, x - 30, top + 60, 44, 44, '#2c5133');
    ellipse(ctx, x + 32, top + 55, 46, 42, '#3c6841');
  }

  const ground = ctx.createLinearGradient(0, 400, 0, h);
  ground.addColorStop(0, '#6f8f4e');
  ground.addColorStop(1, '#4b6a36');
  ctx.fillStyle = ground;
  ridge(ctx, w, 412, 14, 40, rand, h);

  for (let i = 0; i < 26; i++) {
    const y = 440 + rand() * 250;
    const size = (y - 380) / 300;
    ellipse(ctx, rand() * w, y, 120 * size, 20 * size, 'rgba(110,86,55,0.55)');
  }
  for (let i = 0; i < 18; i++) {
    const y = 440 + rand() * 250;
    const size = (y - 380) / 300;
    ellipse(ctx, rand() * w, y, 34 * size, 22 * size, '#8a8a82');
  }
  for (let i = 0; i < 160; i++) {
    const x = rand() * w;
    const y = 425 + rand() * 280;
    const size = (y - 380) / 300;
    ctx.strokeStyle = rand() < 0.5 ? '#3f6030' : '#86a85c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5 * size, y - 20 * size);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 6 * size, y - 18 * size);
    ctx.stroke();
  }
}

function drawFront(ctx, w, h) {
  const rand = seeded(37);
  for (let x = 150 + rand() * 200; x < w; x += 380 + rand() * 420) {
    const width = 54 + rand() * 36;
    const trunk = ctx.createLinearGradient(x, 0, x + width, 0);
    trunk.addColorStop(0, '#1c140e');
    trunk.addColorStop(0.5, '#33251a');
    trunk.addColorStop(1, '#18110c');
    ctx.fillStyle = trunk;
    ctx.fillRect(x, 0, width, h);
    ellipse(ctx, x + width / 2, 0, 190, 80, '#16301c');
  }
  for (let x = 0; x < w; x += 60 + rand() * 90) {
    const r = 40 + rand() * 50;
    ellipse(ctx, x, h + 5, r * 1.5, r, rand() < 0.5 ? '#17321c' : '#1f4024');
  }
}

function drawTitle(ctx, w, h) {
  const rand = seeded(5);
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#34506e');
  sky.addColorStop(0.6, '#e9b67a');
  sky.addColorStop(1, '#6f8a52');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#51707a';
  ridge(ctx, w, 420, 140, 80, rand, h);
  ctx.fillStyle = '#2f5140';
  ridge(ctx, w, 500, 50, 14, rand, h);
  ctx.fillStyle = '#1b2c1c';
  ridge(ctx, w, 640, 30, 30, rand, h);
}

// Drawn to match the hit shapes in logic/hit.js: body centred slightly left of
// the middle, head at the right, feet on the bottom edge.
function drawBoar(ctx, w, h, { king, pose }) {
  const sx = w / 512;
  const sy = h / 384;
  ctx.save();
  ctx.scale(sx, sy);
  if (pose === 'dead') {
    // On its back, legs in the air.
    ctx.translate(0, 384 + 60);
    ctx.scale(1, -1);
  }

  const fur = king ? '#3b3b42' : '#5e4331';
  const dark = king ? '#232329' : '#3e2b1f';
  const step = pose === 'walk_1' ? 1 : pose === 'walk_2' ? -1 : 0;
  const head = pose === 'graze' ? { x: 432, y: 262 } : { x: 440, y: 192 };

  ctx.lineCap = 'round';
  ctx.strokeStyle = dark;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(40, 170);
  ctx.quadraticCurveTo(10, 180, 22, 215);
  ctx.stroke();

  const legs = [
    [120, -1],
    [170, 1],
    [310, 1],
    [360, -1],
  ];
  ctx.lineWidth = 30;
  for (const [x, phase] of legs) {
    ctx.strokeStyle = phase * step > 0 ? fur : dark;
    ctx.beginPath();
    ctx.moveTo(x, 270);
    ctx.lineTo(x + phase * step * 30, 368);
    ctx.stroke();
  }

  ellipse(ctx, 230, 192, 195, 115, fur);

  ctx.fillStyle = dark;
  for (let x = 90; x < 400; x += 26) {
    const top = 192 - 115 * Math.sqrt(Math.max(0, 1 - ((x - 230) / 195) ** 2));
    ctx.beginPath();
    ctx.moveTo(x - 16, top + 14);
    ctx.lineTo(x, top - (king ? 34 : 20));
    ctx.lineTo(x + 16, top + 14);
    ctx.fill();
  }

  ellipse(ctx, head.x, head.y, 72, 77, fur);
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.moveTo(head.x - 40, head.y - 55);
  ctx.lineTo(head.x - 22, head.y - 108);
  ctx.lineTo(head.x + 6, head.y - 62);
  ctx.fill();
  ellipse(ctx, head.x + 52, head.y + 22, 26, 30, '#b98f7a');
  ellipse(ctx, head.x + 62, head.y + 20, 6, 9, dark);

  ctx.strokeStyle = '#f3ecd6';
  ctx.lineWidth = king ? 11 : 8;
  ctx.beginPath();
  ctx.moveTo(head.x + 30, head.y + 46);
  ctx.quadraticCurveTo(head.x + 52, head.y + 34, head.x + 46, head.y + (king ? -6 : 8));
  ctx.stroke();

  if (pose === 'dead') {
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(head.x + 2, head.y - 30);
    ctx.lineTo(head.x + 24, head.y - 8);
    ctx.moveTo(head.x + 24, head.y - 30);
    ctx.lineTo(head.x + 2, head.y - 8);
    ctx.stroke();
  } else {
    ellipse(ctx, head.x + 14, head.y - 20, 9, 9, king ? '#d8452e' : '#111');
    ellipse(ctx, head.x + 17, head.y - 23, 3, 3, '#fff');
  }
  ctx.restore();
}

function drawButton(ctx, size, color, symbol) {
  const c = size / 2;
  ellipse(ctx, c, c, c - 4, c - 4, '#1c1f22');
  ellipse(ctx, c, c, c - 18, c - 18, color);
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(c, c, c - 20, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#fff';
  ctx.fillStyle = '#fff';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (symbol === 'fire') {
    ctx.arc(c, c, 46, 0, Math.PI * 2);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      ctx.moveTo(c + dx * 24, c + dy * 24);
      ctx.lineTo(c + dx * 70, c + dy * 70);
    }
    ctx.stroke();
  } else if (symbol === 'scope') {
    ctx.arc(c - 12, c - 12, 40, 0, Math.PI * 2);
    ctx.moveTo(c + 18, c + 18);
    ctx.lineTo(c + 58, c + 58);
    ctx.stroke();
  } else {
    ctx.arc(c, c, 46, -Math.PI * 0.35, Math.PI * 1.25);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(c + 6, c - 62);
    ctx.lineTo(c + 42, c - 44);
    ctx.lineTo(c + 10, c - 22);
    ctx.fill();
  }
}

function drawBullet(ctx, w, h) {
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(w * 0.22, h * 0.4, w * 0.56, h * 0.52);
  ctx.fillStyle = '#8f6f2c';
  ctx.fillRect(w * 0.16, h * 0.9, w * 0.68, h * 0.08);
  ctx.fillStyle = '#b5683c';
  ctx.beginPath();
  ctx.moveTo(w * 0.22, h * 0.4);
  ctx.quadraticCurveTo(w * 0.5, -h * 0.12, w * 0.78, h * 0.4);
  ctx.fill();
}

function drawScope(ctx, size) {
  const c = size / 2;
  const r = c - 24;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(c, c, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  const shade = ctx.createRadialGradient(c, c, r * 0.72, c, c, r);
  shade.addColorStop(0, 'rgba(0,0,0,0)');
  shade.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.arc(c, c, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    ctx.moveTo(c + dx * 14, c + dy * 14);
    ctx.lineTo(c + dx * r, c + dy * r);
  }
  ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath();
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1]]) {
    ctx.moveTo(c + dx * r * 0.45, c + dy * r * 0.45);
    ctx.lineTo(c + dx * r, c + dy * r);
  }
  ctx.stroke();
  ellipse(ctx, c, c, 2.5, 2.5, '#d22');
}

function drawCrosshair(ctx, size) {
  const c = size / 2;
  for (const [color, width] of [['rgba(0,0,0,0.7)', 6], ['#fff', 2.5]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(c, c, 18, 0, Math.PI * 2);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      ctx.moveTo(c + dx * 10, c + dy * 10);
      ctx.lineTo(c + dx * 28, c + dy * 28);
    }
    ctx.stroke();
  }
  ellipse(ctx, c, c, 2, 2, '#f33');
}

const DRAW = {
  bg_far: drawFar,
  bg_mid: drawMid,
  bg_front: drawFront,
  title: drawTitle,
  boar_walk_1: (ctx, w, h) => drawBoar(ctx, w, h, { pose: 'walk_1' }),
  boar_walk_2: (ctx, w, h) => drawBoar(ctx, w, h, { pose: 'walk_2' }),
  boar_graze: (ctx, w, h) => drawBoar(ctx, w, h, { pose: 'graze' }),
  boar_dead: (ctx, w, h) => drawBoar(ctx, w, h, { pose: 'dead' }),
  king_walk_1: (ctx, w, h) => drawBoar(ctx, w, h, { king: true, pose: 'walk_1' }),
  king_walk_2: (ctx, w, h) => drawBoar(ctx, w, h, { king: true, pose: 'walk_2' }),
  king_dead: (ctx, w, h) => drawBoar(ctx, w, h, { king: true, pose: 'dead' }),
  btn_fire: (ctx, w) => drawButton(ctx, w, '#c8452b', 'fire'),
  btn_scope: (ctx, w) => drawButton(ctx, w, '#1f6b6b', 'scope'),
  btn_reload: (ctx, w) => drawButton(ctx, w, '#6b7a2e', 'reload'),
  icon_bullet: drawBullet,
};

function canvasTexture(textures, key, w, h, draw) {
  const texture = textures.createCanvas(key, w, h);
  draw(texture.getContext(), w, h);
  texture.refresh();
}

export function createPlaceholder(textures, key) {
  const [w, h] = ASSETS[key];
  canvasTexture(textures, key, w, h, DRAW[key]);
}

export function createAimTextures(textures) {
  canvasTexture(textures, 'scope', 720, 720, (ctx, w) => drawScope(ctx, w));
  canvasTexture(textures, 'crosshair', 64, 64, (ctx, w) => drawCrosshair(ctx, w));
}
