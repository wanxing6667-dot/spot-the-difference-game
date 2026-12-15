// Twin Peeks boot and presentation: paints both panels, draws found rings,
// hint pulses and particle bursts, wires mouse/touch/keyboard input, and
// keeps the HUD (remaining counter, timer, score, streak) in sync.
import { LEVELS } from './scenes.js';
import { SpotGame, formatTime } from './game.js';
import { sound } from './audio.js';
import { SHOT_PLANS } from './shots.js';

const $ = (id) => document.getElementById(id);
const canvases = [$('canvasLeft'), $('canvasRight')];
const contexts = canvases.map((canvas) => canvas.getContext('2d'));
const params = new URLSearchParams(location.search);
const shotPlan = SHOT_PLANS[params.get('shot')] ?? null;

let game = new SpotGame(shotPlan ? shotPlan.level : 0);
let particles = [];
let missMark = null;
let hintPulse = null;
let completed = new Set();
try { completed = new Set(JSON.parse(localStorage.getItem('twin-peeks-done') ?? '[]')); } catch { /* private mode */ }

function saveCompleted() {
  try { localStorage.setItem('twin-peeks-done', JSON.stringify([...completed])); } catch { /* ignore */ }
}

/* ---------- painting ---------- */
function drawRing(ctx, diff, now) {
  const pulse = 1 + Math.sin(now / 280) * 0.035;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, diff.r * 0.92 * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(10,40,50,0.55)';
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, diff.r * 0.92 * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = '#2ee6c8';
  ctx.lineWidth = 5;
  ctx.stroke();
  const bx = diff.x + diff.r * 0.68;
  const by = diff.y - diff.r * 0.68;
  ctx.beginPath(); ctx.arc(bx, by, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#12b886'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 7, by); ctx.lineTo(bx - 2, by + 6); ctx.lineTo(bx + 8, by - 6);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}

function drawPanel(index, now) {
  const ctx = contexts[index];
  const changed = index === 1;
  game.level.paint(ctx, (id) => changed);
  for (const diff of game.level.diffs) {
    if (game.found.has(diff.id)) drawRing(ctx, diff, now);
  }
  if (hintPulse) {
    const age = shotPlan ? 0.45 : ((now - hintPulse.at) / 1600) % 1;
    const diff = hintPulse.diff;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, 18 + age * (diff.r + 26), 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,217,77,${0.95 - age * 0.8})`;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 0.92, 0, Math.PI * 2);
    ctx.setLineDash([10, 9]);
    ctx.strokeStyle = 'rgba(255,217,77,0.9)';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (missMark && missMark.panel === index) {
    const age = (now - missMark.at) / 650;
    if (age < 1) {
      const s = 17;
      ctx.globalAlpha = 1 - age;
      ctx.strokeStyle = '#ff5a5a';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(missMark.x - s, missMark.y - s); ctx.lineTo(missMark.x + s, missMark.y + s);
      ctx.moveTo(missMark.x + s, missMark.y - s); ctx.lineTo(missMark.x - s, missMark.y + s);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
  for (const p of particles) {
    if (p.panel !== index) continue;
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (game.state === 'paused') {
    ctx.fillStyle = 'rgba(14,10,38,0.45)';
    ctx.fillRect(0, 0, 800, 600);
  }
}

function burst(diff) {
  const colors = ['#2ee6c8', '#ffd94d', '#f78fb0', '#ffffff'];
  for (let panel = 0; panel < 2; panel++) {
    for (let i = 0; i < 26; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 60 + Math.random() * 190;
      particles.push({
        panel, x: diff.x, y: diff.y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 60,
        r: 3 + Math.random() * 5, age: 0, life: 0.75 + Math.random() * 0.4,
        color: colors[i % colors.length],
      });
    }
  }
}

/* ---------- HUD ---------- */
function setMessage(text) {
  $('message').textContent = text;
  $('status').textContent = text;
}

function renderLevels() {
  const nav = $('levels');
  nav.innerHTML = '';
  LEVELS.forEach((level, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = i === game.levelIndex ? 'active' : '';
    button.innerHTML = `${i + 1}. ${level.title}${completed.has(level.id) ? ' <span class="done">✓</span>' : ''}`;
    button.addEventListener('click', () => { sound.click(); startLevel(i); });
    nav.appendChild(button);
  });
}

function renderHud() {
  $('remaining').textContent = game.remaining;
  $('total').textContent = game.total;
  const timer = $('timer');
  timer.textContent = formatTime(game.timeLeft);
  timer.classList.toggle('low', game.timeLeft <= 30 && game.state === 'playing');
  $('timerFill').style.width = `${(game.timeLeft / game.level.time) * 100}%`;
  $('score').textContent = game.score.toLocaleString('en-US');
  $('streak').textContent = `×${game.streak}`;
  $('mistakes').textContent = game.mistakes;
  $('hints').textContent = game.hintsLeft;
  $('hintBtn').disabled = game.hintsLeft <= 0 || game.state !== 'playing';
  $('pauseBtn').textContent = game.state === 'paused' ? '▶ Resume' : '⏸ Pause';
  $('sceneName').textContent = game.level.title;
  $('sceneSub').textContent = game.level.subtitle;
  const pips = $('pips');
  pips.innerHTML = '';
  for (let i = 0; i < game.total; i++) {
    const pip = document.createElement('span');
    pip.className = `pip${i < game.found.size ? ' found' : ''}`;
    pips.appendChild(pip);
  }
}

function showCard({ stars = 0, title, big, text, primary, secondary, onPrimary, onSecondary }) {
  $('cardStars').innerHTML = stars
    ? '★'.repeat(stars) + `<span class="off">${'★'.repeat(3 - stars)}</span>` : '';
  $('cardTitle').textContent = title;
  $('cardBig').textContent = big;
  $('cardText').textContent = text;
  const primaryBtn = $('cardPrimary');
  const secondaryBtn = $('cardSecondary');
  primaryBtn.textContent = primary;
  secondaryBtn.textContent = secondary;
  primaryBtn.onclick = onPrimary;
  secondaryBtn.onclick = onSecondary;
  $('overlay').classList.add('show');
}
function hideCard() { $('overlay').classList.remove('show'); }

function endOfLevel() {
  if (game.state === 'won') {
    completed.add(game.level.id);
    saveCompleted();
    sound.win();
    const last = game.levelIndex === LEVELS.length - 1;
    showCard({
      stars: game.stars(),
      title: last ? '🏆 Reef Mastered!' : '🎉 Scene Complete!',
      big: `Score ${game.score.toLocaleString('en-US')} · ${formatTime(game.timeLeft)} to spare`,
      text: `${game.mistakes} mistake${game.mistakes === 1 ? '' : 's'}, ${game.hintsUsed} hint${game.hintsUsed === 1 ? '' : 's'}, best streak ×${game.bestStreak}.` +
        (last ? ' You cleared every scene — play again for a perfect run!' : ' The next scene hides its changes a little deeper.'),
      primary: last ? '↻ Play from Harbor' : `Next: ${LEVELS[game.levelIndex + 1].title} →`,
      secondary: '↻ Replay scene',
      onPrimary: () => startLevel(last ? 0 : game.levelIndex + 1),
      onSecondary: () => startLevel(game.levelIndex),
    });
  } else if (game.state === 'lost') {
    sound.lose();
    showCard({
      title: '⏰ Time Up!',
      big: `${game.found.size} of ${game.total} found · Score ${game.score.toLocaleString('en-US')}`,
      text: `${game.remaining} difference${game.remaining === 1 ? ' was' : 's were'} still hiding. The rings show what you caught — run it back!`,
      primary: '↻ Try again',
      secondary: 'Choose another scene',
      onPrimary: () => startLevel(game.levelIndex),
      onSecondary: hideCard,
    });
  }
  renderLevels();
  renderHud();
}

/* ---------- flow ---------- */
function startLevel(index) {
  game = new SpotGame(index);
  particles = [];
  missMark = null;
  hintPulse = null;
  hideCard();
  setMessage(`Find all ${game.total} differences before the clock runs out!`);
  renderLevels();
  renderHud();
}

function onGuess(panel, event) {
  if (shotPlan) return;
  const rect = canvases[panel].getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 800;
  const y = ((event.clientY - rect.top) / rect.height) * 600;
  const result = game.guess(x, y);
  if (result.type === 'found') {
    burst(result.diff);
    sound.found(game.streak);
    if (hintPulse && hintPulse.diff.id === result.diff.id) hintPulse = null;
    setMessage(game.state === 'won' ? 'Every last difference found!' :
      `✓ ${result.diff.label}  +${result.points} · ${game.remaining} to go`);
    if (game.state === 'won') endOfLevel();
  } else if (result.type === 'miss') {
    missMark = { panel, x, y, at: performance.now() };
    sound.miss();
    const figure = panel === 0 ? $('panelLeft') : $('panelRight');
    figure.classList.remove('shake');
    void figure.offsetWidth;
    figure.classList.add('shake');
    setMessage(game.state === 'lost' ? 'Out of time!' : '✗ Not there — minus 5 seconds!');
    if (game.state === 'lost') endOfLevel();
  } else if (result.type === 'already') {
    setMessage('Already found that one — keep hunting!');
  }
  renderHud();
}

canvases.forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (event) => onGuess(panel, event));
});

function useHint() {
  const diff = game.useHint();
  if (!diff) { setMessage('No hints left — trust your eyes!'); return; }
  hintPulse = { diff, at: performance.now() };
  sound.hint();
  setMessage('💡 Hint: follow the golden pulse…');
  renderHud();
}

$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => { sound.click(); startLevel(game.levelIndex); });
$('pauseBtn').addEventListener('click', () => {
  game.togglePause();
  setMessage(game.state === 'paused' ? 'Paused — no peeking while the clock rests.' : 'Go, go, go!');
  renderHud();
});
$('soundBtn').addEventListener('click', () => {
  $('soundBtn').textContent = sound.toggleMute() ? '🔇' : '🔊';
});
window.addEventListener('keydown', (event) => {
  if (event.repeat) return;
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'p') $('pauseBtn').click();
  else if (key === 'r') startLevel(game.levelIndex);
  else if (key >= '1' && key <= '4') startLevel(Number(key) - 1);
});

/* ---------- screenshot staging ---------- */
if (shotPlan) {
  const finds = shotPlan.finds === 'all' ? game.level.diffs.map((diff) => diff.id) : shotPlan.finds;
  for (const id of finds) {
    const diff = game.level.diffs.find((entry) => entry.id === id);
    game.guess(diff.x, diff.y);
  }
  game.timeLeft = shotPlan.timeLeft;
  if (game.state === 'won') game.score += 0; // time bonus already counted by guess()
  if (shotPlan.hint) {
    game.hintsLeft -= 1;
    game.hintsUsed += 1;
    game.score = Math.max(0, game.score - 75);
    hintPulse = { diff: game.level.diffs.find((entry) => entry.id === shotPlan.hint), at: performance.now() };
  }
  setMessage(shotPlan.message);
  if (game.state === 'won') {
    completed.add(game.level.id);
    showCard({
      stars: 3,
      title: '🏆 Reef Mastered!',
      big: `Score ${game.score.toLocaleString('en-US')} · ${formatTime(game.timeLeft)} to spare`,
      text: '0 mistakes, 0 hints, best streak ×8. You cleared every scene — play again for a perfect run!',
      primary: '↻ Play from Harbor',
      secondary: '↻ Replay scene',
      onPrimary: () => startLevel(0),
      onSecondary: () => startLevel(game.levelIndex),
    });
  }
}

/* ---------- main loop ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (!shotPlan) {
    const wasPlaying = game.state === 'playing';
    game.tick(dt);
    if (wasPlaying && game.state === 'lost') { setMessage('Out of time!'); endOfLevel(); }
    if (hintPulse && now - hintPulse.at > 5200) hintPulse = null;
    for (const p of particles) {
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 320 * dt;
    }
    particles = particles.filter((p) => p.age < p.life);
    if (game.state === 'playing' && Math.floor(now / 250) !== Math.floor((now - dt * 1000) / 250)) renderHud();
  }
  drawPanel(0, now);
  drawPanel(1, now);
  requestAnimationFrame(frame);
}

renderLevels();
renderHud();
if (!shotPlan) setMessage(`Find all ${game.total} differences before the clock runs out!`);
requestAnimationFrame(frame);
