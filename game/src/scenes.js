// The four hand-painted scenes. Each painter draws the same picture twice;
// `d(id)` is true only on the right panel for that difference, so a painter
// changes exactly one small thing per difference: a colour, a missing bird,
// an extra star. Difference coordinates live beside the painter that uses them.
import { W, H, rng, sky, circle, ellipse, roundRect, poly, line, glow, cloud, star, heart, flower, bird, pineTree, sparkleField } from './paint.js';

/* ---------------- Level 1: Harbor at Dusk ---------------- */
function paintHarbor(ctx, d) {
  sky(ctx, [[0, '#2b2a5e'], [0.38, '#7a4a8c'], [0.62, '#e2703a'], [0.78, '#f7b267'], [1, '#f4845f']]);
  sparkleField(ctx, 11, 70, 210, '#ffe9c9', 1.8);
  if (d('moon')) { // a crescent moon appears on the right
    circle(ctx, 96, 78, 26, '#fdf3d8');
    circle(ctx, 110, 70, 22, '#37336b');
  }
  glow(ctx, 262, 330, 150, 'rgba(255,190,90,0.55)');
  circle(ctx, 262, 330, 48, '#ffd98a');
  circle(ctx, 262, 330, 40, '#ffe9b0');
  cloud(ctx, 150, 96, 0.9, 'rgba(90,60,120,0.85)');
  cloud(ctx, 520, 66, 0.75, 'rgba(110,70,130,0.8)');
  cloud(ctx, 700, 150, 0.6, 'rgba(80,55,115,0.85)');
  cloud(ctx, 330, 150, 0.55, 'rgba(150,90,140,0.7)');
  // distant headlands
  poly(ctx, [[0, 368], [120, 300], [250, 344], [360, 368]], '#4a3a6e');
  poly(ctx, [[470, 368], [610, 306], [730, 340], [800, 368]], '#41335f');
  // sea
  const sea = ctx.createLinearGradient(0, 360, 0, H);
  sea.addColorStop(0, '#e8875a'); sea.addColorStop(0.25, '#9a5a8c'); sea.addColorStop(1, '#2e3a6e');
  ctx.fillStyle = sea; ctx.fillRect(0, 360, W, H - 360);
  // sun path on the water
  const rand = rng(7);
  for (let i = 0; i < 46; i++) {
    const y = 372 + rand() * 200;
    const spread = 26 + (y - 360) * 0.55;
    const x = 262 + (rand() - 0.5) * 2 * spread;
    ctx.globalAlpha = 0.25 + rand() * 0.55;
    roundRect(ctx, x - 14 - rand() * 22, y, 28 + rand() * 44, 4, 2, '#ffd98a');
  }
  ctx.globalAlpha = 1;
  // gentle waves
  const waves = rng(23);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const x = waves() * W, y = 386 + waves() * 196, len = 16 + waves() * 30;
    ctx.beginPath(); ctx.arc(x, y, len / 2, Math.PI * 1.08, Math.PI * 1.55); ctx.stroke();
  }
  // birds
  bird(ctx, 392, 128, 1, '#2c2850');
  bird(ctx, 492, 158, 0.8, '#2c2850');
  if (!d('bird')) bird(ctx, 446, 104, 0.9, '#2c2850');
  // cottage on the left point
  poly(ctx, [[0, 430], [0, 372], [196, 372], [238, 430]], '#3c3260');
  roundRect(ctx, 66, 292, 104, 82, 6, '#f2e3c9');
  poly(ctx, [[54, 296], [118, 246], [182, 296]], '#b84a4a');
  roundRect(ctx, 104, 326, 28, 48, 4, '#7a4a32');
  circle(ctx, 126, 352, 3, '#ffd94d');
  roundRect(ctx, 78, 312, 22, 22, 3, d('window') ? '#4a4468' : '#ffd94d');
  roundRect(ctx, 140, 312, 22, 22, 3, '#ffd94d');
  line(ctx, 89, 312, 89, 334, '#7a4a32', 2.5); line(ctx, 78, 323, 100, 323, '#7a4a32', 2.5);
  line(ctx, 151, 312, 151, 334, '#7a4a32', 2.5); line(ctx, 140, 323, 162, 323, '#7a4a32', 2.5);
  roundRect(ctx, 146, 252, 16, 30, 3, '#8a8fa8');
  ellipse(ctx, 158, 238, 10, 7, 'rgba(240,235,255,0.75)');
  ellipse(ctx, 170, 222, 13, 9, 'rgba(240,235,255,0.6)');
  ellipse(ctx, 186, 204, 16, 11, 'rgba(240,235,255,0.45)');
  // lighthouse on its rock
  poly(ctx, [[566, 470], [606, 408], [688, 408], [730, 470]], '#37305c');
  poly(ctx, [[590, 470], [626, 424], [676, 424], [706, 470]], '#453c6e');
  const lx = 648;
  for (let i = 0; i < 5; i++) {
    const y0 = 392 - i * 40, w0 = 40 - i * 3.4, w1 = 40 - (i + 1) * 3.4;
    poly(ctx, [[lx - w0, y0], [lx + w0, y0], [lx + w1, y0 - 40], [lx - w1, y0 - 40]], i % 2 ? '#f4ead8' : '#d84f4f');
  }
  roundRect(ctx, lx - 30, 186, 60, 10, 4, '#37305c');
  roundRect(ctx, lx - 20, 146, 40, 42, 5, d('lamp') ? '#3c3a58' : '#ffe9a0');
  if (!d('lamp')) glow(ctx, lx, 167, 74, 'rgba(255,230,150,0.8)');
  line(ctx, lx, 146, lx, 188, '#37305c', 4);
  poly(ctx, [[lx - 28, 148], [lx + 28, 148], [lx, 116]], '#37305c');
  circle(ctx, lx, 112, 6, '#d84f4f');
  roundRect(ctx, lx - 11, 330, 22, 34, 8, '#4a3560');
  // sailboat
  const bx = 392, by = 470;
  ellipse(ctx, bx, by + 42, 96, 12, 'rgba(30,30,70,0.35)');
  line(ctx, bx, by - 128, bx, by + 6, '#5a3a28', 6);
  if (!d('flag')) poly(ctx, [[bx, by - 128], [bx + 34, by - 118], [bx, by - 106]], '#e84f6a');
  poly(ctx, [[bx + 8, by - 118], [bx + 8, by - 8], [bx + 84, by - 8]], '#fdf6e8');
  poly(ctx, [[bx + 8, by - 58], [bx + 8, by - 34], [bx + 52, by - 34]], d('sail') ? '#2aa8a0' : '#e84f6a');
  poly(ctx, [[bx - 8, by - 104], [bx - 8, by - 8], [bx - 66, by - 8]], '#f7e8d0');
  poly(ctx, [[bx - 84, by], [bx + 96, by], [bx + 66, by + 36], [bx - 52, by + 36]], '#8a4a3a');
  roundRect(ctx, bx - 84, by - 4, 180, 10, 4, '#a85f45');
  circle(ctx, bx - 34, by + 18, 8, '#ffd94d'); circle(ctx, bx + 2, by + 18, 8, '#ffd94d'); circle(ctx, bx + 38, by + 18, 8, '#ffd94d');
  // buoy
  ellipse(ctx, 148, 522, 34, 8, 'rgba(30,30,70,0.35)');
  poly(ctx, [[126, 518], [170, 518], [160, 478], [136, 478]], d('buoy') ? '#f2b234' : '#e84f4f');
  roundRect(ctx, 131, 492, 34, 10, 3, '#fdf6e8');
  circle(ctx, 148, 470, 7, '#ffd94d');
  // dock in the foreground
  poly(ctx, [[470, 600], [560, 524], [800, 524], [800, 600]], '#5a4034');
  for (let i = 0; i < 6; i++) line(ctx, 540 + i * 46, 528, 500 + i * 46, 600, 'rgba(0,0,0,0.28)', 4);
  roundRect(ctx, 690, 470, 54, 54, 5, '#a8703f');
  line(ctx, 690, 470, 744, 524, '#7a4f28', 5); line(ctx, 744, 470, 690, 524, '#7a4f28', 5);
  roundRect(ctx, 716, 424, 46, 46, 5, '#bc8046');
  line(ctx, 716, 424, 762, 470, '#7a4f28', 5); line(ctx, 762, 424, 716, 470, '#7a4f28', 5);
  circle(ctx, 618, 502, 17, '#c94f4f'); circle(ctx, 618, 502, 10, '#fdf6e8'); circle(ctx, 618, 502, 4.5, '#c94f4f');
  if (!d('starfish')) star(ctx, 612, 560, 19, '#f59a4d');
  // gull on a post
  roundRect(ctx, 512, 500, 14, 66, 5, '#4a3428');
  ellipse(ctx, 519, 488, 24, 15, '#fdf6e8', -0.25);
  circle(ctx, 540, 474, 11, '#fdf6e8');
  poly(ctx, [[549, 472], [566, 477], [549, 482]], '#f59a4d');
  circle(ctx, 543, 472, 2.6, '#2c2850');
  poly(ctx, [[498, 492], [478, 506], [500, 504]], '#d8d2e4');
}

/* ---------------- Level 2: Garden Picnic ---------------- */
function paintGarden(ctx, d) {
  sky(ctx, [[0, '#7ec8f7'], [0.55, '#bfe8fb'], [1, '#e8f9e0']]);
  glow(ctx, 688, 92, 110, 'rgba(255,230,130,0.75)');
  circle(ctx, 688, 92, 44, '#ffd94d');
  circle(ctx, 674, 84, 4.5, '#8a5a1a');
  if (d('sun')) line(ctx, 694, 84, 710, 84, '#8a5a1a', 4);
  else circle(ctx, 702, 84, 4.5, '#8a5a1a');
  ctx.beginPath(); ctx.arc(688, 94, 17, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = '#8a5a1a'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, 660, 100, 9, 6, 'rgba(255,150,140,0.8)');
  ellipse(ctx, 716, 100, 9, 6, 'rgba(255,150,140,0.8)');
  cloud(ctx, 150, 84, 0.95, '#ffffff');
  cloud(ctx, 420, 60, 0.7, '#ffffff');
  cloud(ctx, 560, 150, 0.55, 'rgba(255,255,255,0.92)');
  bird(ctx, 300, 140, 0.85, '#3a6a9c');
  bird(ctx, 356, 112, 0.7, '#3a6a9c');
  // kite
  poly(ctx, [[486, 96], [522, 140], [486, 196], [450, 140]], '#e84f6a');
  poly(ctx, [[486, 96], [522, 140], [486, 140]], '#f78fb0');
  poly(ctx, [[486, 196], [486, 140], [450, 140]], '#2aa8a0');
  ctx.beginPath(); ctx.moveTo(486, 196);
  ctx.bezierCurveTo(466, 240, 512, 262, 486, 306);
  ctx.strokeStyle = '#5a6a8a'; ctx.lineWidth = 2.5; ctx.stroke();
  const bows = d('kite') ? 2 : 3;
  [[478, 228], [498, 258], [488, 290]].slice(0, bows).forEach(([x, y]) => {
    poly(ctx, [[x, y], [x - 13, y - 8], [x - 13, y + 8]], '#ffd94d');
    poly(ctx, [[x, y], [x + 13, y - 8], [x + 13, y + 8]], '#ffd94d');
  });
  // rolling hills and lawn
  ellipse(ctx, 120, 470, 340, 130, '#8fd07a');
  ellipse(ctx, 700, 480, 360, 140, '#7cc46a');
  ctx.fillStyle = '#69b857'; ctx.fillRect(0, 452, W, H - 452);
  ellipse(ctx, 400, 640, 520, 150, '#5cab4c');
  // picket fence
  for (let x = 330; x < 800; x += 42) {
    poly(ctx, [[x, 392], [x + 11, 374], [x + 22, 392], [x + 22, 448], [x, 448]], '#fdf6e8');
  }
  roundRect(ctx, 322, 404, 478, 10, 4, '#f0e2c8');
  roundRect(ctx, 322, 428, 478, 10, 4, '#f0e2c8');
  // apple tree
  poly(ctx, [[158, 500], [176, 360], [196, 360], [214, 500]], '#7a4a32');
  line(ctx, 186, 392, 118, 322, '#7a4a32', 15);
  line(ctx, 188, 380, 262, 306, '#7a4a32', 13);
  for (const [x, y, r, c] of [[186, 238, 108, '#3f9e4d'], [104, 300, 72, '#4cae57'], [272, 292, 76, '#359145'], [186, 318, 84, '#45a854']]) circle(ctx, x, y, r, c);
  const apples = [[128, 238], [196, 196], [258, 252], [92, 322], [168, 300], [238, 330], [140, 356], [286, 310]];
  apples.forEach(([x, y], i) => {
    if (d('apple') && i === 4) return;
    circle(ctx, x, y, 12, '#e84f4f');
    ellipse(ctx, x - 4, y - 4, 4, 3, 'rgba(255,255,255,0.65)');
    line(ctx, x, y - 12, x + 3, y - 19, '#5a3a28', 3);
  });
  // birdhouse
  roundRect(ctx, 664, 330, 12, 140, 5, '#8a5a3a');
  roundRect(ctx, 626, 252, 88, 84, 8, '#f2b234');
  poly(ctx, [[612, 258], [670, 206], [728, 258]], d('birdhouse') ? '#2aa8a0' : '#e84f6a');
  circle(ctx, 670, 288, 17, '#5a3a28');
  circle(ctx, 670, 288, 12, '#2c1e14');
  line(ctx, 652, 318, 688, 318, '#8a5a3a', 6);
  ellipse(ctx, 670, 262, 12, 9, '#5ab8f0');
  circle(ctx, 680, 254, 7, '#5ab8f0');
  poly(ctx, [[686, 252], [698, 256], [686, 260]], '#f59a4d');
  // picnic blanket
  poly(ctx, [[268, 600], [330, 486], [592, 486], [668, 600]], '#fdf6e8');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(268, 600); ctx.lineTo(330, 486); ctx.lineTo(592, 486); ctx.lineTo(668, 600); ctx.closePath();
  ctx.clip();
  ctx.fillStyle = 'rgba(232,79,106,0.55)';
  for (let i = 0; i < 7; i++) ctx.fillRect(258 + i * 62, 480, 30, 130);
  for (let i = 0; i < 4; i++) ctx.fillRect(250, 486 + i * 34, 440, 16);
  ctx.restore();
  // basket
  poly(ctx, [[356, 540], [438, 540], [426, 596], [368, 596]], '#c98a4a');
  roundRect(ctx, 350, 528, 94, 18, 8, '#a8703f');
  ctx.beginPath(); ctx.arc(397, 532, 34, Math.PI, 0);
  ctx.strokeStyle = '#a8703f'; ctx.lineWidth = 8; ctx.stroke();
  circle(ctx, 378, 522, 13, '#e84f4f'); circle(ctx, 406, 518, 13, '#f59a4d'); circle(ctx, 424, 526, 11, '#ffd94d');
  // cake on a stand
  ellipse(ctx, 512, 566, 52, 11, '#d8e4f2');
  roundRect(ctx, 506, 540, 12, 24, 4, '#b8c8dc');
  roundRect(ctx, 466, 502, 92, 42, 9, '#fdf0f4');
  roundRect(ctx, 466, 502, 92, 15, 7, '#f78fb0');
  circle(ctx, 486, 496, 9, '#e84f4f'); circle(ctx, 512, 492, 9, '#e84f4f'); circle(ctx, 538, 496, 9, '#e84f4f');
  // teapot and cups
  ellipse(ctx, 596, 552, 34, 27, '#2aa8a0');
  poly(ctx, [[626, 540], [652, 528], [630, 556]], '#2aa8a0');
  ctx.beginPath(); ctx.arc(566, 550, 15, Math.PI * 0.6, Math.PI * 1.5);
  ctx.strokeStyle = '#21857e'; ctx.lineWidth = 7; ctx.stroke();
  circle(ctx, 596, 524, 7, '#ffd94d');
  roundRect(ctx, 452, 560, 30, 20, 5, '#5ab8f0');
  roundRect(ctx, 640, 566, 30, 20, 5, '#f78fb0');
  // watering can
  if (!d('can')) {
    roundRect(ctx, 120, 524, 58, 46, 9, '#5ab8f0');
    poly(ctx, [[176, 534], [214, 512], [220, 524], [182, 552]], '#5ab8f0');
    circle(ctx, 218, 516, 9, '#3a8ac2');
    ctx.beginPath(); ctx.arc(148, 526, 24, Math.PI, 0);
    ctx.strokeStyle = '#3a8ac2'; ctx.lineWidth = 7; ctx.stroke();
  }
  // mushrooms
  for (const [x, y, s] of [[252, 566, 1], [282, 580, 0.7]]) {
    roundRect(ctx, x - 7 * s, y - 20 * s, 14 * s, 22 * s, 5 * s, '#fdf0dc');
    ctx.beginPath(); ctx.arc(x, y - 18 * s, 22 * s, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#e84f4f'; ctx.fill();
    circle(ctx, x - 9 * s, y - 28 * s, 4 * s, '#fff'); circle(ctx, x + 8 * s, y - 34 * s, 3.4 * s, '#fff');
  }
  if (d('mushroom')) {
    roundRect(ctx, 706, 556, 13, 20, 5, '#fdf0dc');
    ctx.beginPath(); ctx.arc(712, 558, 20, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#e84f4f'; ctx.fill();
    circle(ctx, 704, 549, 3.6, '#fff');
  }
  // flower beds
  const rand = rng(31);
  const petals = ['#f78fb0', '#ffd94d', '#b48ce8', '#ffffff', '#f59a4d'];
  for (let i = 0; i < 42; i++) {
    const x = 16 + rand() * 768;
    const y = 470 + rand() * 118;
    if (x > 260 && x < 680 && y > 500) continue;
    line(ctx, x, y + 12, x, y, '#3f8e3d', 2.5);
    flower(ctx, x, y - 4, 0.62, petals[i % petals.length]);
  }
  flower(ctx, 84, 452, 1.15, d('flower') ? '#5ab8f0' : '#f78fb0');
  line(ctx, 84, 478, 84, 460, '#3f8e3d', 4);
  // butterfly
  const bc = d('butterfly') ? '#b48ce8' : '#f59a4d';
  ellipse(ctx, 574, 330, 21, 14, bc, -0.6);
  ellipse(ctx, 610, 330, 21, 14, bc, 0.6);
  ellipse(ctx, 578, 352, 15, 10, bc, 0.5);
  ellipse(ctx, 606, 352, 15, 10, bc, -0.5);
  ellipse(ctx, 592, 342, 5, 17, '#3a2c4c');
  line(ctx, 592, 326, 580, 310, '#3a2c4c', 2.5);
  line(ctx, 592, 326, 604, 310, '#3a2c4c', 2.5);
  circle(ctx, 580, 309, 3.4, '#3a2c4c'); circle(ctx, 604, 309, 3.4, '#3a2c4c');
  // grass tufts
  const tufts = rng(47);
  ctx.strokeStyle = '#4c9e42'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let i = 0; i < 60; i++) {
    const x = tufts() * W, y = 468 + tufts() * 124;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - 5, y - 13);
    ctx.moveTo(x + 5, y); ctx.lineTo(x + 6, y - 15);
    ctx.moveTo(x + 10, y); ctx.lineTo(x + 16, y - 11);
    ctx.stroke();
  }
}

/* ---------------- Level 3: Alpine Night ---------------- */
function paintAlpine(ctx, d) {
  sky(ctx, [[0, '#0d1440'], [0.5, '#1d2a63'], [0.8, '#33507e'], [1, '#4a6a94']]);
  sparkleField(ctx, 53, 150, 330, '#ffffff', 2);
  star(ctx, 150, 84, 9, '#ffeeb0'); star(ctx, 520, 60, 7, '#ffffff'); star(ctx, 724, 190, 8, '#ffeeb0');
  // aurora ribbons
  for (const [off, color] of [[0, 'rgba(90,255,190,0.20)'], [34, 'rgba(120,200,255,0.16)'], [68, 'rgba(190,140,255,0.13)']]) {
    ctx.beginPath();
    ctx.moveTo(-20, 150 + off);
    ctx.bezierCurveTo(200, 60 + off, 420, 190 + off, 820, 80 + off);
    ctx.lineTo(820, 128 + off);
    ctx.bezierCurveTo(420, 238 + off, 200, 108 + off, -20, 198 + off);
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  }
  // moon
  glow(ctx, 664, 104, 92, 'rgba(240,244,255,0.5)');
  circle(ctx, 664, 104, 40, '#f4f0dc');
  if (!d('moon')) circle(ctx, 686, 92, 34, '#16204e');
  else { circle(ctx, 650, 92, 7, '#ddd6bc'); circle(ctx, 678, 120, 5, '#ddd6bc'); circle(ctx, 660, 126, 4, '#ddd6bc'); }
  // snowy peaks
  poly(ctx, [[-20, 420], [150, 220], [330, 420]], '#2c3d6e');
  poly(ctx, [[104, 282], [150, 220], [198, 282], [172, 268], [150, 288], [126, 268]], '#eef4fc');
  poly(ctx, [[250, 420], [440, 190], [640, 420]], '#24335e');
  poly(ctx, [[388, 256], [440, 190], [494, 256], [464, 240], [440, 264], [414, 240]], '#eef4fc');
  poly(ctx, [[540, 420], [700, 250], [820, 420]], '#2c3d6e');
  poly(ctx, [[662, 296], [700, 250], [740, 296], [718, 284], [700, 302], [682, 284]], '#eef4fc');
  // snow field
  ctx.fillStyle = '#dfeaf8'; ctx.fillRect(0, 416, W, H - 416);
  ellipse(ctx, 180, 470, 320, 66, '#eef5fd');
  ellipse(ctx, 640, 500, 340, 80, '#e6f0fb');
  ellipse(ctx, 400, 640, 560, 130, '#f4f9fe');
  // cabin
  roundRect(ctx, 92, 360, 190, 122, 8, '#7a4a32');
  for (let i = 0; i < 5; i++) line(ctx, 96, 384 + i * 24, 278, 384 + i * 24, 'rgba(0,0,0,0.22)', 4);
  poly(ctx, [[72, 368], [187, 282], [302, 368]], '#5a3626');
  poly(ctx, [[72, 368], [187, 282], [302, 368], [282, 368], [187, 300], [92, 368]], '#f4f9fe');
  roundRect(ctx, 238, 292, 26, 48, 4, '#8a8fa8');
  if (!d('smoke')) {
    ellipse(ctx, 254, 276, 12, 9, 'rgba(240,244,255,0.8)');
    ellipse(ctx, 268, 254, 16, 12, 'rgba(240,244,255,0.62)');
    ellipse(ctx, 288, 230, 21, 15, 'rgba(240,244,255,0.45)');
  }
  roundRect(ctx, 166, 404, 44, 78, 7, '#4a2c1e');
  heart(ctx, 188, 430, 0.62, '#e84f6a');
  circle(ctx, 202, 446, 3.4, '#ffd94d');
  roundRect(ctx, 112, 392, 36, 36, 5, '#ffd94d');
  roundRect(ctx, 228, 392, 36, 36, 5, d('window') ? '#2c3458' : '#ffd94d');
  line(ctx, 130, 392, 130, 428, '#5a3626', 3.5); line(ctx, 112, 410, 148, 410, '#5a3626', 3.5);
  line(ctx, 246, 392, 246, 428, '#5a3626', 3.5); line(ctx, 228, 410, 264, 410, '#5a3626', 3.5);
  glow(ctx, 130, 410, 44, 'rgba(255,210,100,0.5)');
  // string lights from cabin to a pine
  ctx.beginPath(); ctx.moveTo(282, 356);
  ctx.quadraticCurveTo(420, 428, 548, 352);
  ctx.strokeStyle = 'rgba(20,26,54,0.85)'; ctx.lineWidth = 3; ctx.stroke();
  const bulbColors = ['#ffd94d', '#f78fb0', '#5ab8f0', '#8fe388', '#f59a4d'];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = (1 - t) * (1 - t) * 282 + 2 * (1 - t) * t * 420 + t * t * 548;
    const y = (1 - t) * (1 - t) * 356 + 2 * (1 - t) * t * 428 + t * t * 352;
    const color = d('bulb') && i === 4 ? '#b48ce8' : bulbColors[i % bulbColors.length];
    glow(ctx, x, y + 10, 20, 'rgba(255,230,160,0.45)');
    circle(ctx, x, y + 10, 7, color);
  }
  // pines with ornaments
  pineTree(ctx, 356, 520, 1.05, ['#1e5c46', '#256b50', '#1a4f3c'], '#eef5fd');
  pineTree(ctx, 70, 560, 0.8, ['#1e5c46', '#256b50', '#1a4f3c'], '#eef5fd');
  pineTree(ctx, 560, 470, 0.72, ['#1e5c46', '#256b50', '#1a4f3c'], '#eef5fd');
  const ornaments = [[330, 440], [380, 462], [352, 398], [398, 420], [318, 478], [356, 356]];
  ornaments.forEach(([x, y], i) => {
    if (d('ornament') && i === 2) return;
    circle(ctx, x, y, 8, bulbColors[i % bulbColors.length]);
    ellipse(ctx, x - 2.5, y - 2.5, 2.6, 2, 'rgba(255,255,255,0.8)');
  });
  star(ctx, 356, 322, 13, '#ffd94d');
  // snowman
  ellipse(ctx, 672, 578, 66, 14, 'rgba(120,150,200,0.35)');
  circle(ctx, 672, 522, 52, '#f7fbff');
  circle(ctx, 672, 440, 38, '#f7fbff');
  circle(ctx, 672, 378, 28, '#f7fbff');
  line(ctx, 640, 432, 596, 398, '#6b4632', 7);
  line(ctx, 704, 432, 750, 404, '#6b4632', 7);
  line(ctx, 596, 398, 582, 384, '#6b4632', 5);
  line(ctx, 750, 404, 766, 392, '#6b4632', 5);
  roundRect(ctx, 640, 330, 64, 12, 6, '#2c3458');
  roundRect(ctx, 652, 288, 40, 46, 6, '#2c3458');
  roundRect(ctx, 652, 320, 40, 12, 4, '#e84f6a');
  circle(ctx, 662, 372, 3.6, '#22304e'); circle(ctx, 682, 372, 3.6, '#22304e');
  poly(ctx, [[672, 378], [706, 384], [672, 388]], '#f59a4d');
  ctx.beginPath(); ctx.arc(672, 388, 13, Math.PI * 0.2, Math.PI * 0.8);
  ctx.strokeStyle = '#22304e'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, 648, 388, 7, 4.6, 'rgba(255,150,160,0.85)');
  ellipse(ctx, 696, 388, 7, 4.6, 'rgba(255,150,160,0.85)');
  const scarf = d('scarf') ? '#2aa8a0' : '#e84f6a';
  roundRect(ctx, 640, 398, 64, 17, 8, scarf);
  roundRect(ctx, 688, 410, 19, 52, 7, scarf);
  line(ctx, 688, 452, 707, 452, 'rgba(255,255,255,0.7)', 4);
  const buttons = d('buttons') ? [452, 484] : [452, 482, 512];
  for (const y of buttons) circle(ctx, 672, y, 5.5, '#22304e');
  // sled
  if (!d('sled')) {
    poly(ctx, [[452, 556], [556, 556], [542, 574], [466, 574]], '#c94f4f');
    for (let i = 0; i < 4; i++) line(ctx, 470 + i * 26, 558, 466 + i * 26, 572, 'rgba(0,0,0,0.25)', 4);
    ctx.beginPath(); ctx.moveTo(448, 586); ctx.lineTo(556, 586);
    ctx.quadraticCurveTo(584, 586, 584, 562);
    ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
    line(ctx, 478, 574, 478, 586, '#8a5a3a', 6); line(ctx, 528, 574, 528, 586, '#8a5a3a', 6);
    roundRect(ctx, 486, 522, 42, 36, 6, '#2aa8a0');
    line(ctx, 507, 522, 507, 558, '#ffd94d', 6); line(ctx, 486, 540, 528, 540, '#ffd94d', 6);
  }
  // footprints and falling snow
  const fp = rng(61);
  ctx.fillStyle = 'rgba(150,180,220,0.5)';
  for (let i = 0; i < 9; i++) ellipse(ctx, 240 + i * 34 + (i % 2) * 12, 540 + Math.sin(i) * 16, 10, 5, 'rgba(150,180,220,0.5)', 0.4);
  const snow = rng(67);
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.35 + snow() * 0.6;
    circle(ctx, snow() * W, snow() * H, 1.6 + snow() * 2.6, '#ffffff');
  }
  ctx.globalAlpha = 1;
}

/* ---------------- Level 4: Coral Reef ---------------- */
function fish(ctx, x, y, s, body, fin, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s);
  ellipse(ctx, 0, 0, 30, 17, body);
  poly(ctx, [[-26, 0], [-48, -17], [-48, 17]], fin);
  poly(ctx, [[-4, -14], [10, -28], [16, -12]], fin);
  circle(ctx, 17, -4, 4, '#12304e');
  ctx.beginPath(); ctx.arc(22, 4, 6, Math.PI * 0.1, Math.PI * 0.7);
  ctx.strokeStyle = 'rgba(18,48,78,0.6)'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();
}
function paintReef(ctx, d) {
  sky(ctx, [[0, '#3ec6e0'], [0.45, '#1d8fc2'], [1, '#0d4a7e']]);
  // god rays
  ctx.fillStyle = 'rgba(255,255,220,0.13)';
  for (const [x, w] of [[90, 70], [300, 96], [540, 64], [700, 88]]) {
    poly(ctx, [[x, 0], [x + w, 0], [x + w + 130, 600], [x + 60, 600]], 'rgba(255,255,220,0.13)');
  }
  sparkleField(ctx, 71, 60, 600, 'rgba(255,255,255,0.8)', 1.6);
  // distant reef silhouettes
  ellipse(ctx, 90, 620, 240, 130, '#0a3d68');
  ellipse(ctx, 730, 630, 260, 150, '#0a3d68');
  // sandy floor
  ellipse(ctx, 400, 680, 560, 150, '#f2d492');
  ellipse(ctx, 400, 664, 520, 132, '#f7e0a8');
  const sand = rng(73);
  for (let i = 0; i < 70; i++) circle(ctx, sand() * W, 548 + sand() * 46, 1.8 + sand() * 2.4, 'rgba(190,150,90,0.55)');
  // seaweed
  const weed = (x, hgt, color, sway) => {
    ctx.beginPath(); ctx.moveTo(x, 600);
    ctx.bezierCurveTo(x + sway, 600 - hgt * 0.4, x - sway, 600 - hgt * 0.7, x + sway * 0.6, 600 - hgt);
    ctx.strokeStyle = color; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();
  };
  weed(52, 240, '#1e9e6a', 26); weed(88, 180, '#27b57c', -20); weed(742, 260, '#1e9e6a', -28);
  weed(706, 170, '#27b57c', 18); weed(160, 120, '#27b57c', 16); weed(640, 110, '#1e9e6a', -14);
  // coral branches
  const coral = (x, y, s, color) => {
    ctx.strokeStyle = color; ctx.lineCap = 'round';
    const branch = (bx, by, len, ang, wid, depth) => {
      if (depth === 0) { circle(ctx, bx, by, wid * 0.9, color); return; }
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      ctx.lineWidth = wid;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
      branch(ex, ey, len * 0.72, ang - 0.42, wid * 0.72, depth - 1);
      branch(ex, ey, len * 0.72, ang + 0.38, wid * 0.72, depth - 1);
    };
    branch(x, y, 52 * s, -Math.PI / 2, 15 * s, 4);
  };
  coral(128, 596, 1.05, '#f78fb0');
  coral(676, 598, 0.9, '#f59a4d');
  coral(596, 600, 0.62, '#b48ce8');
  // anemone
  for (let i = 0; i < 14; i++) {
    const a = Math.PI + (i / 13) * Math.PI;
    line(ctx, 236, 574, 236 + Math.cos(a) * 40, 574 + Math.sin(a) * 34, '#f78fb0', 7);
    circle(ctx, 236 + Math.cos(a) * 40, 574 + Math.sin(a) * 34, 5.5, '#ffd1e0');
  }
  ellipse(ctx, 236, 582, 34, 15, '#e86a9c');
  // clownfish in the anemone: stripe count differs
  fish(ctx, 252, 522, 0.92, '#f5822a', '#e86a1a');
  ctx.save(); ctx.translate(252, 522); ctx.scale(0.92, 0.92);
  roundRect(ctx, 2, -16, 11, 32, 5, '#ffffff');
  if (!d('stripe')) roundRect(ctx, -20, -13, 9, 26, 4, '#ffffff');
  ctx.restore();
  // turtle
  const tx = 520, ty = 196;
  ellipse(ctx, tx - 84, ty + 26, 34, 15, '#3fae7c', 0.6);
  ellipse(ctx, tx + 76, ty + 34, 34, 15, '#3fae7c', -0.5);
  ellipse(ctx, tx + 66, ty - 34, 30, 13, '#35976c', 0.5);
  ellipse(ctx, tx, ty, 92, 62, '#2e8e5e');
  ellipse(ctx, tx, ty - 6, 76, 50, '#3fae7c');
  const spots = [[-38, -22], [0, -34], [38, -20], [-20, 8], [24, 10], [0, -4]];
  spots.forEach(([dx, dy], i) => {
    if (d('spot') && i === 5) return;
    poly(ctx, [[tx + dx - 15, ty + dy], [tx + dx, ty + dy - 13], [tx + dx + 15, ty + dy], [tx + dx, ty + dy + 13]], '#256e4a');
  });
  circle(ctx, tx + 104, ty - 18, 24, '#3fae7c');
  circle(ctx, tx + 112, ty - 24, 4, '#12304e');
  ctx.beginPath(); ctx.arc(tx + 112, ty - 12, 8, Math.PI * 0.1, Math.PI * 0.75);
  ctx.strokeStyle = '#1d5c3e'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, tx + 98, ty - 8, 7, 4.6, 'rgba(255,160,170,0.8)');
  // fish school
  const school = [[120, 150], [178, 118], [226, 162], [150, 206], [272, 120], [330, 168]];
  school.forEach(([x, y], i) => {
    if (d('school') && i === 3) return;
    fish(ctx, x, y, 0.62, '#ffd94d', '#f2b234');
  });
  fish(ctx, 392, 300, 1.05, '#5ab8f0', '#3a8ac2', -1);
  fish(ctx, 120, 330, 0.9, '#b48ce8', '#9670d8');
  fish(ctx, 700, 330, 0.85, '#f78fb0', '#e86a9c', -1);
  // jellyfish
  const jelly = (x, y, s, color) => {
    ctx.beginPath(); ctx.arc(x, y, 34 * s, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    ellipse(ctx, x, y, 34 * s, 9 * s, color);
    ctx.strokeStyle = color; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 13 * s, y + 6 * s);
      ctx.bezierCurveTo(x + i * 13 * s - 9 * s, y + 34 * s, x + i * 13 * s + 9 * s, y + 52 * s, x + i * 13 * s, y + 78 * s);
      ctx.stroke();
    }
    circle(ctx, x - 11 * s, y - 14 * s, 3.4 * s, '#12304e');
    circle(ctx, x + 11 * s, y - 14 * s, 3.4 * s, '#12304e');
  };
  jelly(664, 128, 1, d('jelly') ? 'rgba(120,220,255,0.85)' : 'rgba(247,143,176,0.88)');
  jelly(96, 452, 0.66, 'rgba(180,140,232,0.85)');
  // treasure chest
  const cx = 404, cy = 548;
  ellipse(ctx, cx, cy + 44, 86, 13, 'rgba(150,110,60,0.4)');
  roundRect(ctx, cx - 68, cy - 6, 136, 52, 9, '#8a5a3a');
  for (let i = 0; i < 3; i++) line(ctx, cx - 64, cy + 10 + i * 15, cx + 64, cy + 10 + i * 15, 'rgba(0,0,0,0.25)', 4);
  if (d('chest')) {
    ctx.save(); ctx.translate(cx - 68, cy - 8); ctx.rotate(-0.62);
    roundRect(ctx, 0, -34, 136, 36, 14, '#a8703f');
    ctx.restore();
    circle(ctx, cx - 30, cy - 16, 13, '#ffd94d'); circle(ctx, cx + 2, cy - 22, 15, '#ffd94d'); circle(ctx, cx + 34, cy - 15, 12, '#ffd94d');
    star(ctx, cx + 2, cy - 34, 11, '#f78fb0');
    circle(ctx, cx - 52, cy + 52, 9, '#ffd94d'); circle(ctx, cx + 58, cy + 54, 8, '#ffd94d');
  } else {
    ctx.beginPath(); ctx.arc(cx, cy - 4, 68, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#a8703f'; ctx.fill();
    line(ctx, cx - 68, cy - 4, cx + 68, cy - 4, 'rgba(0,0,0,0.3)', 5);
  }
  roundRect(ctx, cx - 13, cy - 16, 26, 34, 6, '#ffd94d');
  circle(ctx, cx, cy - 2, 6, '#8a5a1a');
  // crab
  const kx = 584, ky = 560;
  ellipse(ctx, kx, ky, 34, 23, '#e85a4f');
  circle(ctx, kx - 13, ky - 26, 8, '#e85a4f'); circle(ctx, kx + 13, ky - 26, 8, '#e85a4f');
  circle(ctx, kx - 13, ky - 28, 3.6, '#12304e'); circle(ctx, kx + 13, ky - 28, 3.6, '#12304e');
  ctx.beginPath(); ctx.arc(kx, ky + 2, 11, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = '#8e2f28'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, kx - 46, ky - 8, 16, '#e85a4f');
  poly(ctx, [[kx - 58, ky - 20], [kx - 40, ky - 34], [kx - 36, ky - 14]], '#f2766a');
  if (d('claw')) {
    circle(ctx, kx + 44, ky - 44, 17, '#e85a4f');
    poly(ctx, [[kx + 34, ky - 56], [kx + 54, ky - 72], [kx + 58, ky - 50]], '#f2766a');
    line(ctx, kx + 28, ky - 12, kx + 40, ky - 32, '#c94a40', 10);
  } else {
    circle(ctx, kx + 46, ky - 8, 16, '#e85a4f');
    poly(ctx, [[kx + 58, ky - 20], [kx + 40, ky - 34], [kx + 36, ky - 14]], '#f2766a');
  }
  for (let i = 0; i < 3; i++) {
    line(ctx, kx - 26, ky + 14 + i * 4, kx - 52, ky + 26 + i * 5, '#c94a40', 6);
    line(ctx, kx + 26, ky + 14 + i * 4, kx + 52, ky + 26 + i * 5, '#c94a40', 6);
  }
  // shells, starfish, anchor
  star(ctx, 316, 566, 21, '#f59a4d');
  circle(ctx, 316, 566, 4, '#d87c2e');
  if (!d('shell')) {
    ctx.beginPath(); ctx.arc(176, 566, 24, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#f7c8d8'; ctx.fill();
    for (let i = -2; i <= 2; i++) line(ctx, 176, 566, 176 + i * 10, 566 - 22 + Math.abs(i) * 4, '#e89ab4', 3);
  }
  line(ctx, 724, 452, 724, 540, '#5a6a7e', 11);
  circle(ctx, 724, 440, 14, '#5a6a7e'); circle(ctx, 724, 440, 7, '#1d8fc2');
  line(ctx, 692, 476, 756, 476, '#5a6a7e', 9);
  ctx.beginPath(); ctx.arc(724, 508, 42, Math.PI * 0.12, Math.PI * 0.88);
  ctx.strokeStyle = '#5a6a7e'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.stroke();
  // bubbles
  const bubbles = [[300, 420, 9], [322, 378, 7], [306, 336, 11], [634, 268, 8], [656, 224, 6], [188, 268, 7]];
  bubbles.forEach(([x, y, r], i) => {
    if (d('bubbles') && i >= 3) return;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2.4; ctx.stroke();
    ellipse(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, r * 0.18, 'rgba(255,255,255,0.9)', -0.6);
  });
}

export const LEVELS = [
  {
    id: 'harbor', title: 'Harbor at Dusk', subtitle: 'Lighthouse, sailboat & one sleepy gull',
    time: 210, paint: paintHarbor,
    diffs: [
      { id: 'moon', x: 96, y: 78, r: 44, label: 'A crescent moon appeared' },
      { id: 'bird', x: 446, y: 104, r: 40, label: 'One bird flew away' },
      { id: 'lamp', x: 648, y: 167, r: 46, label: 'The lighthouse lamp went dark' },
      { id: 'window', x: 89, y: 323, r: 40, label: 'A cottage window went dark' },
      { id: 'flag', x: 408, y: 352, r: 42, label: 'The boat flag is missing' },
      { id: 'sail', x: 420, y: 424, r: 48, label: 'The sail stripe changed colour' },
      { id: 'buoy', x: 148, y: 498, r: 46, label: 'The buoy turned yellow' },
      { id: 'starfish', x: 612, y: 560, r: 42, label: 'The starfish vanished' },
    ],
  },
  {
    id: 'garden', title: 'Garden Picnic', subtitle: 'Apples, cake & a very proud kite',
    time: 195, paint: paintGarden,
    diffs: [
      { id: 'sun', x: 688, y: 92, r: 52, label: 'The sun is winking' },
      { id: 'kite', x: 490, y: 262, r: 46, label: 'A kite bow is missing' },
      { id: 'apple', x: 168, y: 300, r: 42, label: 'An apple was picked' },
      { id: 'birdhouse', x: 670, y: 232, r: 52, label: 'The birdhouse roof changed colour' },
      { id: 'butterfly', x: 592, y: 340, r: 48, label: 'The butterfly changed colour' },
      { id: 'flower', x: 84, y: 452, r: 44, label: 'The tall flower turned blue' },
      { id: 'can', x: 160, y: 540, r: 54, label: 'The watering can is gone' },
      { id: 'mushroom', x: 712, y: 556, r: 44, label: 'An extra mushroom sprouted' },
    ],
  },
  {
    id: 'alpine', title: 'Alpine Night', subtitle: 'Aurora, cabin lights & a snowman',
    time: 180, paint: paintAlpine,
    diffs: [
      { id: 'moon', x: 664, y: 104, r: 54, label: 'The moon became full' },
      { id: 'smoke', x: 270, y: 250, r: 50, label: 'The chimney smoke stopped' },
      { id: 'window', x: 246, y: 410, r: 44, label: 'A cabin window went dark' },
      { id: 'bulb', x: 415, y: 398, r: 44, label: 'One string light changed colour' },
      { id: 'ornament', x: 352, y: 398, r: 42, label: 'A tree ornament is missing' },
      { id: 'scarf', x: 672, y: 414, r: 50, label: 'The scarf changed colour' },
      { id: 'buttons', x: 672, y: 500, r: 46, label: 'A snowman button is missing' },
      { id: 'sled', x: 508, y: 556, r: 58, label: 'The sled and gift vanished' },
    ],
  },
  {
    id: 'reef', title: 'Coral Reef', subtitle: 'A turtle, a crab & buried treasure',
    time: 165, paint: paintReef,
    diffs: [
      { id: 'jelly', x: 664, y: 140, r: 56, label: 'The jellyfish turned blue' },
      { id: 'school', x: 150, y: 206, r: 46, label: 'One fish left the school' },
      { id: 'spot', x: 520, y: 190, r: 48, label: 'A shell pattern piece is missing' },
      { id: 'bubbles', x: 644, y: 246, r: 52, label: 'Some bubbles popped' },
      { id: 'stripe', x: 236, y: 522, r: 44, label: 'The clownfish lost a stripe' },
      { id: 'chest', x: 404, y: 528, r: 62, label: 'The treasure chest opened' },
      { id: 'claw', x: 628, y: 520, r: 54, label: 'The crab raised a claw' },
      { id: 'shell', x: 176, y: 556, r: 46, label: 'The pink shell is gone' },
    ],
  },
];
