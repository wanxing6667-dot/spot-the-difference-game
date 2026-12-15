// Pure game state: timer, scoring, streaks, hints and win/lose rules.
// Rendering and input live in main.js; this file never touches the DOM.
import { LEVELS } from './scenes.js';

export const POINTS = { find: 100, streakBonus: 20, miss: -30, hint: -75, missSeconds: 5 };

export class SpotGame {
  constructor(levelIndex = 0) {
    this.levelIndex = levelIndex;
    this.level = LEVELS[levelIndex];
    this.found = new Set();
    this.mistakes = 0;
    this.hintsLeft = 3;
    this.hintsUsed = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.timeLeft = this.level.time;
    this.state = 'playing'; // playing | paused | won | lost
    this.lastFoundAt = 0;
  }

  get total() { return this.level.diffs.length; }
  get remaining() { return this.total - this.found.size; }
  get progress() { return this.found.size / this.total; }

  tick(dt) {
    if (this.state !== 'playing') return;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    if (this.timeLeft <= 0) this.state = 'lost';
  }

  /** A click in 800x600 scene coordinates. Returns what happened. */
  guess(x, y, now = performance.now()) {
    if (this.state !== 'playing') return { type: 'idle' };
    let nearest = null;
    let nearestDist = Infinity;
    for (const diff of this.level.diffs) {
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist < nearestDist) { nearestDist = dist; nearest = diff; }
    }
    if (nearest && nearestDist <= nearest.r) {
      if (this.found.has(nearest.id)) return { type: 'already', diff: nearest };
      this.found.add(nearest.id);
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const points = POINTS.find + (this.streak - 1) * POINTS.streakBonus;
      this.score += points;
      this.lastFoundAt = now;
      if (this.remaining === 0) {
        this.state = 'won';
        this.score += Math.round(this.timeLeft) * 2; // time bonus
      }
      return { type: 'found', diff: nearest, points };
    }
    this.mistakes += 1;
    this.streak = 0;
    this.score = Math.max(0, this.score + POINTS.miss);
    this.timeLeft = Math.max(0, this.timeLeft - POINTS.missSeconds);
    if (this.timeLeft <= 0) this.state = 'lost';
    return { type: 'miss', x, y };
  }

  /** Spend a hint: returns an unfound difference to pulse, or null. */
  useHint() {
    if (this.state !== 'playing' || this.hintsLeft <= 0) return null;
    const open = this.level.diffs.filter((diff) => !this.found.has(diff.id));
    if (open.length === 0) return null;
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score + POINTS.hint);
    return open[Math.floor(Math.random() * open.length)];
  }

  togglePause() {
    if (this.state === 'playing') this.state = 'paused';
    else if (this.state === 'paused') this.state = 'playing';
    return this.state;
  }

  /** 1-3 stars for the win screen, from time left, mistakes and hints. */
  stars() {
    if (this.state !== 'won') return 0;
    let stars = 1;
    if (this.mistakes <= 3 && this.hintsUsed <= 1) stars += 1;
    if (this.mistakes === 0 && this.hintsUsed === 0 && this.timeLeft > this.level.time * 0.25) stars += 1;
    return stars;
  }
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
