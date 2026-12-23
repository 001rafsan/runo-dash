// The Bondour track on the table: three jungle lanes from the start line to the finish flags, logs, vines, streams,
// rocks and fruit on the way, a runner for every player, and the forest monster stomping along behind.
// Tap a glowing spot ahead of your runner to go there (its colour says how safe it is).
import { THREE, PI, V, INK, ink, lights, slab, piece, clock, hop, pulse, boardRoot, hit, sign, inkText, rr, die as makeDie } from './kit3d.js';
import { L } from './scene.js';
import { chance } from './engine.js';

export const COL = ['#e5233a', '#1f78e0', '#1a9c48', '#f2b705'];
const W = 5.9, D = 2.5, LW = .62, LANES = 3;
export function createBoard({ scene, camera }) {
  lights(scene);
  const root = boardRoot(scene, .25), C = clock();
  let len = 30, RW = .16;
  const X = r => (r - (len - 4) / 2) * RW, Z = l => (l - 1) * LW, at = (r, l) => V(X(r), .15, Z(l));
  const paint = (g, w, h) => { g.fillStyle = '#356b2a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 600; i++) { g.fillStyle = i % 3 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.05)'; g.beginPath(); g.arc((i * 137) % w, (i * 59) % h, 6 + i % 9, 0, PI * 2); g.fill(); } inkText(g, 'BONDOUR', w * .1, h * .09, 34, '#ffe14a'); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, w - 10, h - 10); };
  slab(root, W, D, paint, { edge: '#24401b', px: 2048 });
  const track = new THREE.Group(); root.add(track);
  const marks = new Map(); let things = [];
  const geo = { log: new THREE.CylinderGeometry(.05, .05, LW * .8, 10).rotateX(PI / 2), rock: new THREE.DodecahedronGeometry(.13), fruit: new THREE.SphereGeometry(.055, 12, 10), vine: new THREE.TorusGeometry(LW * .36, .02, 6, 16, PI).rotateY(PI / 2) };
  const mat = { log: new THREE.MeshLambertMaterial({ color: '#8a5a2b' }), rock: new THREE.MeshLambertMaterial({ color: '#8d9196', flatShading: true }), fruit: new THREE.MeshLambertMaterial({ color: '#ff6a2a' }), vine: new THREE.MeshLambertMaterial({ color: '#2fbf4a' }), gap: new THREE.MeshLambertMaterial({ color: '#2f8fe0' }), eaten: new THREE.MeshLambertMaterial({ color: '#7a5b45', transparent: true, opacity: .35 }) };
  function build(G) {
    len = G.L; RW = (W - .5) / (len + 5); track.clear(); things = []; marks.clear();
    for (let l = 0; l < LANES; l++) { const s = new THREE.Mesh(new THREE.BoxGeometry(RW * (len + 5), .02, LW * .92), new THREE.MeshLambertMaterial({ color: l === 1 ? '#c7a66a' : '#bb9a5e' })); s.position.set(X((len - 4) / 2 - .5 + .5), .14, Z(l)); track.add(s); }
    for (let r = -4; r <= len; r++) if (r % 2 === 0) { const s = new THREE.Mesh(new THREE.BoxGeometry(.01, .022, LW * 3), new THREE.MeshBasicMaterial({ color: '#8a6a3a' })); s.position.set(X(r + .5), .145, 0); track.add(s); }
    const line = (r, a, b) => { for (let k = 0; k < 12; k++) { const t = new THREE.Mesh(new THREE.BoxGeometry(RW * .6, .025, LW * 3 / 12), new THREE.MeshBasicMaterial({ color: k % 2 ? a : b })); t.position.set(X(r), .15, -LW * 1.5 + (k + .5) * LW * 3 / 12); track.add(t); } };
    line(.5, '#fff', '#e5233a'); line(len - .5, '#fff', '#111');
    for (const z of [-1, 1]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .5, 6), new THREE.MeshLambertMaterial({ color: '#eee' })); pole.position.set(X(len - .5), .4, z * LW * 1.62); track.add(pole); const f = new THREE.Mesh(new THREE.PlaneGeometry(.22, .14), new THREE.MeshBasicMaterial({ color: '#111', side: THREE.DoubleSide })); f.position.set(X(len - .5) + .11, .58, z * LW * 1.62); track.add(f); }
    for (let r = 0; r <= len; r++) for (let l = 0; l < LANES; l++) { const k = G.track[r][l]; if (!k) continue; let m;
      if (k === 'gap') { m = new THREE.Mesh(new THREE.BoxGeometry(RW * .95, .025, LW * .86), mat.gap); m.position.copy(at(r, l)).setY(.152); }
      else { m = new THREE.Mesh(geo[k], mat[k]); const o = new THREE.Mesh(geo[k], ink); o.scale.setScalar(1.12); m.add(o); m.position.copy(at(r, l)).setY(k === 'log' ? .2 : k === 'rock' ? .24 : k === 'vine' ? .15 : .22); }
      m.userData = { r, l, k }; track.add(m); things.push(m); }
  }
  // the forest monster: our own round, horned, many-toothed beast
  const beast = new THREE.Group(); root.add(beast);
  { const body = new THREE.Mesh(new THREE.SphereGeometry(.34, 20, 16), new THREE.MeshLambertMaterial({ color: '#4b2a6b' })); body.scale.set(1, .85, 1.25); const bo = new THREE.Mesh(body.geometry, ink); bo.scale.set(1.05 * 1, .85 * 1.05, 1.25 * 1.05); beast.add(bo, body);
    for (const z of [-.15, .15]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.08, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff' })); e.position.set(.26, .14, z); const pu = new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 8), new THREE.MeshBasicMaterial({ color: '#111' })); pu.position.set(.06, 0, 0); e.add(pu); beast.add(e);
      const h = new THREE.Mesh(new THREE.ConeGeometry(.05, .2, 8), new THREE.MeshLambertMaterial({ color: '#f2e6c4' })); h.position.set(.05, .33, z * 1.4); h.rotation.x = z > 0 ? .4 : -.4; beast.add(h); }
    for (let t = 0; t < 5; t++) { const th = new THREE.Mesh(new THREE.ConeGeometry(.025, .07, 5), new THREE.MeshBasicMaterial({ color: '#fff' })); th.position.set(.31, -.06, -.12 + t * .06); th.rotation.z = PI; beast.add(th); } }
  beast.scale.setScalar(.8);
  const men = COL.map(c => { const o = piece(c, 'pawn', { scale: .42 }); root.add(o); return o; });
  const tags = COL.map(() => { const s = sign(() => {}, { w: .36, h: .18, px: 140 }); root.add(s); return s; });
  const dice = makeDie(root, C, { size: .28 }); dice.mesh.position.set(-2.55, .3, -.95);
  let state = null, me = 0, on = false, built = null, shown = [];
  const offs = [V(-.04, 0, -.1), V(.04, 0, .1), V(-.04, 0, .1), V(.04, 0, -.1)];
  const spot = (G, p) => { const sharing = [...Array(G.n).keys()].filter(q => G.pos[q] === G.pos[p] && G.lane[q] === G.lane[p]); return at(G.pos[p], G.lane[p]).setY(.16).add(sharing.length > 1 ? offs[sharing.indexOf(p)] : V(0, 0, 0)); };
  function tag(G, p) { const key = `${G.fruit[p]}:${G.alive[p]}:${G.home[p]}`; if (shown[p] === key) return; shown[p] = key; tags[p].userData.redraw((g, w, h) => { g.fillStyle = G.alive[p] ? '#fff' : '#999'; rr(g, 5, 5, w - 10, h - 10, 16); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#ff6a2a'; g.beginPath(); g.arc(w * .3, h / 2, h * .22, 0, PI * 2); g.fill(); g.stroke(); inkText(g, '×' + G.fruit[p], w * .64, h / 2 + 2, 36, COL[p]); }); }
  function place(G) {
    if (!built || built.L !== G.L || built.track.join() !== G.track.join()) build(G); built = G;
    for (const m of things) if (m.userData.k === 'fruit') m.material = G.ate[me]?.includes(m.userData.r * 3 + m.userData.l) ? mat.eaten : mat.fruit;
    beast.position.copy(at(G.chase, 1)).setY(.36);
    for (let p = 0; p < 4; p++) { const o = men[p]; o.visible = p < G.n; tags[p].visible = p < G.n; if (p >= G.n) continue; o.position.copy(spot(G, p)); o.rotation.z = G.alive[p] ? 0 : PI / 2; tag(G, p); tags[p].position.copy(o.position).setY(o.position.y + .42); }
  }
  const targets = G => { const out = []; for (const m of G.moves()) { if (!m.k && !m.d) continue; const x = G.plan(me, m.d, m.k); if (x) out.push({ m, r: x.to, l: x.l, c: chance(G, me, m) }); } return out; };
  function mark(r, l) { const key = r * 3 + l; if (!marks.has(key)) { const m = new THREE.Mesh(new THREE.RingGeometry(.06, .1, 20).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#fff36a', transparent: true, opacity: .95, depthWrite: false })); m.add(new THREE.Mesh(new THREE.CircleGeometry(.14, 16).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))); m.position.copy(at(r, l)).setY(.3); track.add(m); marks.set(key, m); } return marks.get(key); }
  function glow() {
    const G = state, can = on && G && !G.over && G.turn === me; marks.forEach(m => { m.visible = false; }); men.forEach(o => { o.userData.ring.visible = false; });
    if (!G || G.over) return; if (G.alive[G.turn]) men[G.turn].userData.ring.visible = true;
    if (!can) return; for (const t of targets(G)) { const m = mark(t.r, t.l); m.visible = true; m.material.color.set(t.c >= 1 ? '#7dff6a' : t.c >= .5 ? '#fff36a' : '#ff6a4a'); }
  }
  return {
    root,
    async sync(G, viewer, { instant = false, res } = {}) {
      me = viewer;
      if (!instant && res && state) {
        const p = state.turn, o = men[p];
        if (res.t === 'run' && !res.stuck) {
          place(state); if (res.lane !== res.lane0) await C.tween(.22, e => { o.position.z = Z(res.lane0) + (Z(res.lane) - Z(res.lane0)) * e; o.position.y = .16 + Math.sin(PI * e) * .12; });
          for (let r = res.from + 1; r <= res.to; r++) await hop(C, o, at(r, res.lane).setY(.16), { h: G.track[r]?.[res.lane] && G.track[r][res.lane] !== 'fruit' ? .3 : .14, dur: .16 });
          if (res.fell) { await C.tween(.3, e => { o.rotation.z = Math.sin(PI * e) * 1.2; }); o.rotation.z = 0; }
        }
        if (res.chase != null) { const a = beast.position.clone(), b = at(res.chase, 1).setY(.36); await C.tween(.6, e => { beast.position.lerpVectors(a, b, e); beast.position.y = .36 + Math.abs(Math.sin(e * PI * 3)) * .12; }); }
        if (res.caught) for (const q of res.caught) { const m = men[q]; await C.tween(.3, e => { m.rotation.z = e * PI / 2; }); }
      }
      state = G; place(G); glow();
    },
    hilite(G, viewer, v) { me = viewer; state = G; on = v; glow(); },
    pointer(type, { x, y, G, can, choose }) {
      if (!can || !on || !G || G.over || G.turn !== me) return type === 'move' ? '' : false;
      const ts = targets(G), list = ts.map(t => marks.get(t.r * 3 + t.l)), i = hit(camera, list, x, y, 30);
      if (type === 'move') return i >= 0 ? 'pointer' : '';
      if (type !== 'down' || i < 0) return false; choose(ts[i].m); return true;
    },
    screen(i, who) { const w = (who != null ? men[who].getWorldPosition(V(0, 0, 0)) : root.localToWorld(at(Math.floor(i / 3), i % 3).setY(.3))).project(camera); return [(w.x + 1) / 2 * innerWidth, (1 - w.y) / 2 * innerHeight]; },
    async roll(v, ms) { await dice.roll(v, ms); },
    show(v) { dice.show(v); },
    update(dt, T) {
      root.rotation.y = L.tall ? PI / 2 : 0; root.scale.setScalar(L.tall ? 1.25 : 1.18); root.position.z = L.tall ? -.4 : .3;
      C.update(dt); pulse(men, T); const inv = root.quaternion.clone().invert(); tags.forEach(s => s.quaternion.copy(inv).multiply(camera.quaternion));
      const k = 1 + Math.sin(T * 6) * .15; marks.forEach(m => { if (m.visible) m.scale.set(k, 1, k); }); beast.rotation.y = Math.sin(T * 2) * .08;
    },
    clear() { on = false; glow(); },
  };
}
