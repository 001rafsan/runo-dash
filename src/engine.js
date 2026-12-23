// RUNO Bondour (বনদৌড়): a race down a three-lane jungle track with a forest monster close behind. Pure rules: no screen, no network.
// Each turn: pick a lane (stay, or step one lane left or right) and a pace: walk 1, run 2 or dash 3 rows.
// Logs, vines and streams on your way need one die roll (faster pace and more obstacles need a higher roll);
// fail and you stumble just before the first one, unless a fruit you picked up saves you. Rocks block a lane completely.
// After every round the monster moves forward; anyone it reaches is caught. Cross the finish line to win: the round is played out,
// so everyone gets the same number of turns, and if more than one runner gets home, the most fruit wins.
export function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const RULES = { classic: { L: 30, chase: -4, step: 2, fast: 7, fruit: 0 }, quick: { L: 22, chase: -3, step: 2, fast: 5, fruit: 1 } };
export const BASE = [0, 2, 3, 4];
export const KIND = { log: { name: 'গুঁড়ি', w: 1 }, vine: { name: 'লতা', w: 1 }, gap: { name: 'নালা', w: 2 }, rock: { name: 'পাথর' }, fruit: { name: 'ফল' } };
export const PACE = ['', 'হাঁটো', 'দৌড়াও', 'ছুট'];

export class Game {
  constructor({ n = 2, rnd = Math.random, rules = 'classic' } = {}) {
    n = Math.max(2, Math.min(4, n | 0)); const R = RULES[rules] || RULES.classic, L = R.L;
    Object.assign(this, { n, rnd, rules, L, chase: R.chase, step: R.step, fast: R.fast, round: 1, over: false, winner: -1, winners: [], gained: 0, prize: 0, phase: 'run', die: 0, last: null });
    this.track = [...Array(L + 1)].map((_, r) => { const row = ['', '', '']; if (r < 2 || r >= L) return row; let rock = false;
      for (let l = 0; l < 3; l++) { const x = rnd(); if (x < .11 && !rock) { row[l] = 'rock'; rock = true; } else if (x < .26) row[l] = 'log'; else if (x < .39) row[l] = 'vine'; else if (x < .46) row[l] = 'gap'; else if (x < .56) row[l] = 'fruit'; }
      return row; });
    // never two rocks in one lane back to back, so a lane change is always possible
    for (let r = 3; r < L; r++) for (let l = 0; l < 3; l++) if (this.track[r][l] === 'rock' && this.track[r - 1].includes('rock')) this.track[r][l] = 'log';
    this.lane = [1, 0, 2, 1].slice(0, n); this.pos = Array(n).fill(0); this.alive = Array(n).fill(true); this.fruit = Array(n).fill(R.fruit); this.falls = Array(n).fill(0); this.home = Array(n).fill(false); this.ate = [...Array(n)].map(() => []);
    this.turn = Math.floor(rnd() * n); this.first = this.turn;
  }
  cell(r, l) { return r > this.L ? '' : this.track[r][l]; }
  // the rows a move would cross, where it stops at a rock, and what die it needs
  plan(p, d, k) {
    const l = this.lane[p] + d; if (l < 0 || l > 2 || k < 1 || k > 3) return null; const r0 = this.pos[p];
    if (d && this.cell(r0, l) === 'rock') return null;
    let to = r0, hard = [], fruit = [];
    for (let r = r0 + 1; r <= Math.min(this.L, r0 + k); r++) { const c = this.cell(r, l); if (c === 'rock') break; to = r; if (KIND[c]?.w) hard.push(r); if (c === 'fruit' && !this.ate[p].includes(r * 3 + l)) fruit.push(r); }
    if (to === r0 && !d) return null;
    const w = hard.reduce((s, r) => s + KIND[this.cell(r, l)].w, 0), need = hard.length ? Math.min(6, BASE[k] + w - 1) : 0;
    return { l, to, hard, fruit, need };
  }
  moves() { if (this.over) return []; const p = this.turn, out = []; for (const d of [-1, 0, 1]) for (const k of [1, 2, 3]) { const m = this.plan(p, d, k); if (m && !out.some(o => o.d === d && this.plan(p, o.d, o.k).to === m.to && o.k < k)) out.push({ t: 'run', d, k }); } return out.length ? out : [{ t: 'run', d: 0, k: 0 }]; }
  act(p, a) {
    if (this.over || p !== this.turn || !a || a.t !== 'run') return false;
    const ok = this.moves().some(m => m.d === a.d && m.k === a.k); if (!ok) return false;
    let res = { t: 'run', d: a.d, k: a.k, from: this.pos[p], lane0: this.lane[p] };
    if (a.k === 0) { res.to = this.pos[p]; res.stuck = true; }
    else { const m = this.plan(p, a.d, a.k); this.lane[p] = m.l; res.lane = m.l; res.need = m.need; let to = m.to;
      if (m.hard.length) { const d = 1 + Math.floor(this.rnd() * 6); this.die = d; res.die = d;
        if (d < m.need && d !== 6) { if (this.fruit[p] > 0) { this.fruit[p]--; res.saved = true; } else { to = m.hard[0] - 1; res.fell = true; this.falls[p]++; } } }
      let got = 0; for (const r of m.fruit) { const key = r * 3 + m.l; if (r <= to && !this.ate[p].includes(key)) { this.ate[p].push(key); this.fruit[p]++; got++; } } if (got) res.fruit = got;
      res.to = to; this.pos[p] = to; }
    this.last = { p, ...res };
    if (this.pos[p] >= this.L) { this.home[p] = true; res.home = true; }
    this.pass(res); return res;
  }
  pass(res) {
    let q = this.turn; const wrap = () => { q = (q + 1) % this.n; if (q === this.first) this.endRound(res); };
    wrap(); if (this.over) return; while (!this.alive[q]) { wrap(); if (this.over) return; }
    this.turn = q;
  }
  endRound(res) {
    this.round++; const s = this.step + (this.round > this.fast ? 1 : 0); this.chase += s; res.chase = this.chase;
    const home = [...Array(this.n).keys()].filter(p => this.home[p]);
    if (home.length) { const top = Math.max(...home.map(p => this.fruit[p])); this.finish(home.filter(p => this.fruit[p] === top)); res.end = true; return; }
    const caught = []; for (let p = 0; p < this.n; p++) if (this.alive[p] && this.pos[p] <= this.chase) { this.alive[p] = false; caught.push(p); }
    if (caught.length) res.caught = caught;
    const left = [...Array(this.n).keys()].filter(p => this.alive[p]);
    if (left.length === 1 && this.n > 1) { this.finish(left); res.end = true; }
    else if (!left.length) { const top = Math.max(...this.pos); this.finish([...Array(this.n).keys()].filter(p => this.pos[p] === top)); res.end = true; }
  }
  finish(w) { this.phase = 'over'; this.over = true; this.winners = w; this.winner = w[0]; this.turn = this.winner; this.gained = 30 + this.pos[this.winner] + this.fruit[this.winner] * 2; this.prize = this.gained; }
  snapshot() { const { rnd, ...s } = this; return JSON.parse(JSON.stringify(s)); }
  static fromSnapshot(s, rnd = Math.random) { const g = Object.create(Game.prototype); Object.assign(g, JSON.parse(JSON.stringify(s)), { rnd }); return g; }
}
export const viewFor = g => g.snapshot();
export const adopt = s => Game.fromSnapshot(s);
export function legal(g, p) { return g.over || p !== g.turn ? [] : g.moves(); }
// chance a move goes through, counting a fruit as a sure save
export function chance(g, p, m) { const x = g.plan(p, m.d, m.k); if (!x || !x.hard.length) return 1; return Math.max(1, 7 - x.need) / 6; }
// bots: expected rows gained, safer when the monster is close, a little greed for fruit
export function think(g, rnd = Math.random) {
  if (g.over) return null; const p = g.turn, gap = g.pos[p] - g.chase, next = g.step + (g.round + 1 > g.fast ? 1 : 0);
  let best = null, s = -Infinity;
  for (const m of g.moves()) { if (!m.k) return m; const x = g.plan(p, m.d, m.k), c = chance(g, p, m), fall = x.hard.length ? x.hard[0] - 1 : x.to;
    const ok = x.to - g.pos[p], bad = fall - g.pos[p], safe = g.fruit[p] > 0;
    let v = safe && x.hard.length ? ok - .9 : c * ok + (1 - c) * bad;
    const after = g.pos[p] + (safe ? ok : c * ok + (1 - c) * bad) - (g.chase + next);
    if (after < 1) v -= (1 - after) * 2.5; if (!safe && (1 - c) && fall - (g.chase + next) < 1) v -= (1 - c) * 6;
    v += x.fruit.length * .6 + (x.to >= g.L ? 50 : 0);
    // look one row ahead: is the next lane at least passable?
    if (g.cell(x.to + 1, x.l) === 'rock') v -= .4;
    v += rnd() * .3; if (v > s) { s = v; best = m; } }
  return best;
}
export function applyMove(g, p, a) { if (!a || a.t !== 'run') return false; return g.act(p, a); }
export function sanitize(m) { if (String(m?.t) !== 'run') return null; const d = Math.max(-1, Math.min(1, m.d | 0)), k = Math.max(0, Math.min(3, m.k | 0)); return { t: 'run', d, k }; }
export function waitFor(g, a, res) { return res?.die ? 1500 : 900; }
export const GAME = { id: 'dash', min: 2, max: 4, modes: [2, 3, 4], mode: 2 };
export const VARIANTS = ['classic', 'quick'];
export const create = ({ n, rnd, rules }) => new Game({ n, rnd, rules });
