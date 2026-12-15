// Drawing primitives shared by every scene painter. All scenes are painted
// procedurally on canvas in an 800x600 logical space; no image assets exist.
export const W = 800;
export const H = 600;

/** Deterministic RNG so both panels (and every screenshot) match exactly. */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 3, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

/** Soft radial glow (sun, moon, lamps, lighthouse beam source). */
export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  for (const [dx, dy, r] of [[0, 0, 34], [36, 6, 26], [-38, 8, 24], [12, -14, 26], [-14, -10, 22]]) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(x - 58 * s, y - 2 * s, 116 * s, 20 * s);
}

export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function heart(ctx, x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y + 14 * s);
  ctx.bezierCurveTo(x - 26 * s, y - 6 * s, x - 12 * s, y - 24 * s, x, y - 10 * s);
  ctx.bezierCurveTo(x + 12 * s, y - 24 * s, x + 26 * s, y - 6 * s, x, y + 14 * s);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function flower(ctx, x, y, s, petal, center = '#ffd94d') {
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ellipse(ctx, x + Math.cos(a) * 10 * s, y + Math.sin(a) * 10 * s, 9 * s, 6 * s, petal, a);
  }
  circle(ctx, x, y, 6 * s, center);
}

export function bird(ctx, x, y, s, stroke) {
  ctx.beginPath();
  ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function pineTree(ctx, x, y, s, greens, snow = null) {
  roundRect(ctx, x - 6 * s, y - 26 * s, 12 * s, 30 * s, 4 * s, '#6b4632');
  const tiers = [[86, 0], [66, 52], [46, 100]];
  tiers.forEach(([half, dy], i) => {
    poly(ctx, [[x - half * s, y - 18 * s - dy * s], [x + half * s, y - 18 * s - dy * s], [x, y - 108 * s - dy * s]], greens[i % greens.length]);
    if (snow) poly(ctx, [[x - half * 0.55 * s, y - 62 * s - dy * s], [x + half * 0.55 * s, y - 62 * s - dy * s], [x, y - 108 * s - dy * s]], snow);
  });
}

export function sparkleField(ctx, seed, count, maxY, color, maxR = 2.4) {
  const rand = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * W;
    const y = rand() * maxY;
    const r = 0.8 + rand() * maxR;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    circle(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}
