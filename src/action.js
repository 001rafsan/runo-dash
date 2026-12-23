// RUNO Bondour in 3D: your character runs down an old jungle temple path with the forest beast behind. Three lanes:
// swipe (or arrow keys / A D) to change lane, swipe up (W, space) to jump over logs and gaps, swipe down (S) to slide under
// branches. Grab coins, magnets and shields. Bump a rock's side and you stumble; stumble twice close together and the beast
// catches you. Classic: run as far as you can. Quick: a 60 second dash. Your score is set against the other runners' best.
import * as THREE from 'three';
import { createAct, bn, outline, lam } from './act.js';
import { hero } from './hero.js';
import { CAST } from './characters.js';

const LANES = [-2.2, 0, 2.2], SEG = 12, AHEAD = 170;
export function start(o) {
  const A = createAct({ back: o.back, sfx: o.sfx, stick: false, bg: '#9fd3c7', fog: [30, 150], help: o.sfx && matchMedia('(hover: none)').matches ? 'সোয়াইপ: ডানে-বাঁয়ে লেন, ওপরে লাফ, নিচে স্লাইড' : '← → লেন বদল · ↑ / স্পেস লাফ · ↓ স্লাইড' });
  const { scene, camera, input } = A;
  A.hemi.color.set('#fff8e0'); A.hemi.groundColor.set('#3f6a3a');
  const quick = o.rules === 'quick';
  // ---- shared shapes
  const M = { stone: lam('#c9b48f'), stone2: lam('#b39b74'), moss: lam('#6fa356'), trunk: lam('#7a5232'), leaf: lam('#3f9a4a'), leaf2: lam('#2f7d3c'), rock: lam('#8a8f99'), log: lam('#8b5a2b'), coin: new THREE.MeshLambertMaterial({ color: '#ffd23a', emissive: '#6a4a00' }), water: lam('#3a8fd0'), pillar: lam('#d6c49a'), vine: lam('#2e6b2e') };
  const G = { tile: new THREE.BoxGeometry(7.4, .6, SEG), side: new THREE.BoxGeometry(14, .4, SEG), trunk: new THREE.CylinderGeometry(.35, .5, 5, 8), crown: new THREE.IcosahedronGeometry(2.2, 0), rock: new THREE.DodecahedronGeometry(.95, 0), log: new THREE.CylinderGeometry(.42, .42, 7, 12).rotateZ(Math.PI / 2), coin: new THREE.CylinderGeometry(.38, .38, .1, 16).rotateX(Math.PI / 2), pillar: new THREE.BoxGeometry(.8, 3.2, .8), bar: new THREE.BoxGeometry(7.6, .35, .5), post: new THREE.CylinderGeometry(.2, .2, 2.4, 8), magnet: new THREE.TorusGeometry(.35, .14, 8, 16, Math.PI), shield: new THREE.OctahedronGeometry(.45) };
  // ---- the runner, the beast
  const me = hero(o.char); me.rotation.y = Math.PI; scene.add(me);
  const beast = new THREE.Group(); { const b = outline(new THREE.Mesh(new THREE.SphereGeometry(1.4, 16, 12), lam('#2d4a2a'))); b.scale.set(1.2, 1, 1); b.position.y = 1.6; const h = outline(new THREE.Mesh(new THREE.SphereGeometry(.8, 14, 10), lam('#3d5f36'))); h.position.set(0, 2.8, -.6); const eyeM = new THREE.MeshBasicMaterial({ color: '#ffea3a' }); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.15, 8, 6), eyeM); e.position.set(s * .3, 2.95, -1.3); beast.add(e); const arm = outline(new THREE.Mesh(new THREE.CapsuleGeometry(.35, 1.2, 4, 8), lam('#2d4a2a'))); arm.position.set(s * 1.6, 1.3, -.3); arm.rotation.x = .6; beast.add(arm); beast.userData['a' + s] = arm; } const mouth = new THREE.Mesh(new THREE.BoxGeometry(.7, .14, .1), new THREE.MeshBasicMaterial({ color: '#7a1010' })); mouth.position.set(0, 2.55, -1.35); beast.add(b, h, mouth); } scene.add(beast);
  // ---- world pieces
  const world = new THREE.Group(); scene.add(world);
  let rows = [], tiles = [], coins = [], extras = [];
  let z, x, lane, y, vy, slide, speed, dist, got, alive, stumble, magnet, shield, nextRow, nextTile, t0, over, started, beastGap, best;
  const key = 'runo-dash-best-' + (quick ? 'q' : 'c'); best = +localStorage.getItem(key) || 0;
  function tile(zz) { const g = new THREE.Group(); g.position.z = zz;
    const t = new THREE.Mesh(G.tile, Math.round(zz / SEG) % 2 ? M.stone : M.stone2); t.position.y = -.3; t.receiveShadow = true; g.add(t);
    for (const s of [-1, 1]) { const side = new THREE.Mesh(G.side, M.moss); side.position.set(s * 10.7, -.5, 0); side.receiveShadow = true; g.add(side);
      for (let k = 0; k < 2; k++) { const zz2 = (k - .5) * SEG * .5 + (Math.random() - .5) * 3, xx = s * (7.5 + Math.random() * 9);
        if (Math.random() < .25) { const p = new THREE.Mesh(G.pillar, M.pillar); p.position.set(s * (5.6 + Math.random() * 2), 1.4, zz2); p.rotation.z = (Math.random() - .5) * .2; p.castShadow = true; g.add(outline(p, 1.04)); }
        else { const tr = new THREE.Mesh(G.trunk, M.trunk); tr.position.set(xx, 2.2, zz2); const cr = new THREE.Mesh(G.crown, Math.random() < .5 ? M.leaf : M.leaf2); cr.position.set(xx, 5.2 + Math.random(), zz2); cr.scale.setScalar(.8 + Math.random() * .7); cr.castShadow = true; g.add(tr, outline(cr, 1.04)); } } }
    world.add(g); tiles.push(g); }
  // obstacle rows: each leaves a way through
  function row(zz) {
    const d = Math.min(1, dist / 1400), g = new THREE.Group(); g.position.z = zz; const r = { z: zz, g, kind: '', lanes: [] }, pick = Math.random();
    if (pick < .32) { // rocks blocking one or two lanes
      const n = Math.random() < .35 + d * .4 ? 2 : 1, free = Math.floor(Math.random() * 3); r.kind = 'rock'; r.lanes = [0, 1, 2].filter(l => l !== free).slice(0, n === 2 ? 2 : 1); if (n === 1) r.lanes = [[0, 1, 2].filter(l => l !== free)[Math.floor(Math.random() * 2)]];
      for (const l of r.lanes) { const k = new THREE.Mesh(G.rock, M.rock); k.position.set(LANES[l], .8, 0); k.rotation.set(Math.random(), Math.random(), 0); k.castShadow = true; g.add(outline(k, 1.05)); } }
    else if (pick < .56) { r.kind = 'log'; const k = new THREE.Mesh(G.log, M.log); k.position.y = .42; k.castShadow = true; g.add(outline(k, 1.06)); }
    else if (pick < .8) { r.kind = 'bar'; const k = new THREE.Mesh(G.bar, M.trunk); k.position.y = 1.55; k.castShadow = true; g.add(outline(k, 1.06)); for (const s of [-1, 1]) { const p = new THREE.Mesh(G.post, M.trunk); p.position.set(s * 3.8, 1.2, 0); g.add(p); } const v = new THREE.Mesh(new THREE.BoxGeometry(7.2, .5, .2), M.vine); v.position.y = 1.15; g.add(v); }
    else { r.kind = 'gap'; const w = new THREE.Mesh(new THREE.BoxGeometry(7.4, .2, 3.2), M.water); w.position.y = -.05; g.add(w); r.len = 3.2; }
    world.add(g); rows.push(r);
    // coins on the way to the next row: a line in one lane, an arc over a log or gap
    const cl = r.kind === 'rock' ? [0, 1, 2].find(l => !r.lanes.includes(l)) : Math.floor(Math.random() * 3);
    for (let k = 0; k < 6; k++) { const cz = zz + 3 + k * 1.6, arc = (r.kind === 'log' || r.kind === 'gap') && k < 2 ? 0 : 0; const c = new THREE.Mesh(G.coin, M.coin); c.position.set(LANES[cl], 1 + arc, cz); world.add(c); coins.push(c); }
    if ((r.kind === 'log' || r.kind === 'gap') && Math.random() < .7) for (let k = -2; k <= 2; k++) { const c = new THREE.Mesh(G.coin, M.coin); c.position.set(LANES[cl], 1.2 + (2.2 - k * k * .45), zz + k * 1.3); world.add(c); coins.push(c); }
    if (Math.random() < .07) { const pu = Math.random() < .5 ? 'magnet' : 'shield', m = new THREE.Mesh(G[pu], new THREE.MeshLambertMaterial({ color: pu === 'magnet' ? '#ff3a3a' : '#4ad8ff', emissive: pu === 'magnet' ? '#500' : '#035' })); m.position.set(LANES[Math.floor(Math.random() * 3)], 1.3, zz - 6); m.userData.pu = pu; world.add(outline(m, 1.08)); extras.push(m); }
  }
  function reset() {
    for (const a of [...rows.map(r => r.g), ...tiles, ...coins, ...extras]) world.remove(a); rows = []; tiles = []; coins = []; extras = [];
    z = 0; lane = 1; x = 0; y = 0; vy = 0; slide = 0; speed = quick ? 15 : 13; dist = 0; got = 0; alive = true; stumble = 0; magnet = 0; shield = 0; nextRow = -28; nextTile = SEG; t0 = 0; over = false; started = false; beastGap = 9;
    for (let k = 0; k * SEG < AHEAD + SEG * 2; k++) tile(-k * SEG + SEG);
    nextTile = -Math.floor((AHEAD + SEG * 2) / SEG) * SEG + SEG;
    while (nextRow > -AHEAD) { row(nextRow); nextRow -= 15 + Math.random() * 5; }
    me.position.set(0, 0, 0); me.rotation.set(0, Math.PI, 0); me.pose('idle', 0);
    beast.position.set(0, 0, 9); A.countdown().then(() => { started = true; });
  }
  const hudDraw = () => { const tl = quick ? Math.max(0, 60 - t0) : null; A.hud(`<b>দূরত্ব <i>${bn(Math.floor(dist))}</i> মি</b><b>কয়েন <i>${bn(got)}</i></b>${tl != null ? `<b>সময় <i>${bn(Math.ceil(tl))}</i></b>` : ''}${magnet > 0 ? '<b>চুম্বক</b>' : ''}${shield > 0 ? '<b>ঢাল</b>' : ''}<b>সেরা <i>${bn(best)}</i></b>`); };
  function crash(why) { if (shield > 0) { shield = 0; o.sfx?.hit?.(3); A.toast('ঢাল বাঁচিয়ে দিল!'); return false; } alive = false; o.sfx?.boom?.(); A.big(why === 'beast' ? 'ধরা!' : 'ধপাস!', 900); return true; }
  function finish() {
    over = true; const score = Math.floor(dist) + got * 10; if (score > best) { best = score; localStorage.setItem(key, best); }
    // the other runners' runs today (bots), to beat
    const rivals = o.bots.slice(0, Math.max(1, o.mode - 1)).map(c => [o.botName(c), Math.round((quick ? 700 : 900) * (.55 + Math.random() * .9))]);
    const all = [[o.name === 'তুমি' ? 'তুমি' : o.name, score], ...rivals].sort((a, b) => b[1] - a[1]), won = all[0][1] === score;
    setTimeout(() => A.result({ title: won ? 'তুমি সবার আগে!' : 'আবার চেষ্টা করো!', win: won, rows: [['দূরত্ব', bn(Math.floor(dist)) + ' মি'], ['কয়েন', bn(got) + ' × ১০'], ...all.map(([n, s], i) => [`${bn(i + 1)}. ${n}`, bn(s)]), ['তোমার সেরা', bn(best)]], again: reset }), 1100);
  }
  // ---- the frame
  A.loop((dt, T) => {
    if (!over && started && alive) {
      t0 += dt; speed = Math.min(quick ? 30 : 28, speed + dt * (quick ? .3 : .22));
      const sw = input.swipe, p = input.pressed;
      if (sw === 'left' || p.arrowleft || p.a) { if (lane > 0) { lane--; o.sfx?.whoosh?.(); } }
      if (sw === 'right' || p.arrowright || p.d) { if (lane < 2) { lane++; o.sfx?.whoosh?.(); } }
      if ((sw === 'up' || p.arrowup || p.w || p[' ']) && y <= 0.001) { vy = 10.5; slide = 0; o.sfx?.tick?.(); }
      if (sw === 'down' || p.arrowdown || p.s) { if (y > 0) vy = -16; slide = .75; }
      const dz = speed * dt; z -= dz; dist += dz;
      // lane: if a rock sits in the new lane right here, bump back and stumble
      const tx = LANES[lane]; x += (tx - x) * Math.min(1, dt * 14);
      vy -= 30 * dt; y = Math.max(0, y + vy * dt); if (y === 0) vy = Math.max(0, vy); slide = Math.max(0, slide - dt);
      stumble = Math.max(0, stumble - dt); magnet = Math.max(0, magnet - dt); shield = Math.max(0, shield - dt);
      // obstacles
      for (const r of rows) { if (r.done) continue; const near = z - r.z; if (near > .7 || near < -(r.len || 1) - .4) { if (near < -(r.len || 1) - .4) r.done = true; continue; }
        const l = LANES.indexOf(LANES.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a));
        let hit = false;
        if (r.kind === 'rock' && r.lanes.includes(l)) { if (Math.abs(x - LANES[l]) < .9) hit = true; else { lane = [0, 1, 2].find(k => !r.lanes.includes(k) && Math.abs(k - l) === 1) ?? lane; if (stumble > 0) { r.done = true; if (crash('beast')) break; } stumble = 5; o.sfx?.no?.(); A.toast('হোঁচট! জানোয়ার কাছে চলে এল'); r.done = true; } }
        if (r.kind === 'log' && y < .75) hit = true;
        if (r.kind === 'bar' && slide <= 0) hit = true;
        if (r.kind === 'gap' && y < .2 && near < -.2) hit = true;
        if (hit) { r.done = true; if (crash()) break; }
      }
      // coins and power-ups
      for (const c of coins) { if (!c.visible) continue; const dx = c.position.x - x, dzc = c.position.z - z, dy = c.position.y - (y + .9);
        if (magnet > 0 && Math.abs(dzc) < 12) { c.position.x -= dx * Math.min(1, dt * 8); c.position.y -= dy * Math.min(1, dt * 8); c.position.z -= dzc * Math.min(1, dt * 4); }
        if (Math.abs(dx) < .8 && Math.abs(dzc) < .8 && Math.abs(dy) < 1.1) { c.visible = false; got++; o.sfx?.card?.(); } }
      for (const m of extras) { if (!m.visible) continue; if (Math.abs(m.position.x - x) < .9 && Math.abs(m.position.z - z) < .9) { m.visible = false; if (m.userData.pu === 'magnet') { magnet = 9; A.toast('চুম্বক! কয়েন নিজে আসবে'); } else { shield = 12; A.toast('ঢাল! একবার বাঁচাবে'); } o.sfx?.special?.(); } }
      // stream the world
      while (nextRow > z - AHEAD) { row(nextRow); nextRow -= Math.max(11, 17 - dist / 300) + Math.random() * 5; }
      while (nextTile > z - AHEAD - SEG) { tile(nextTile); nextTile -= SEG; }
      const gone = a => a.position.z > z + 20; for (const a of [...tiles, ...rows.map(r => r.g), ...coins, ...extras].filter(gone)) world.remove(a);
      tiles = tiles.filter(a => !gone(a)); rows = rows.filter(r => !gone(r.g)); coins = coins.filter(a => !gone(a)); extras = extras.filter(a => !gone(a));
      if (quick && t0 >= 60) { alive = false; A.big('সময় শেষ!', 900); o.sfx?.special?.(); }
      hudDraw();
    } else if (!over && !alive) finish();
    // the runner
    me.position.set(x, y, z); me.rotation.z = (LANES[lane] - x) * -.08;
    me.pose(!started ? 'idle' : !alive ? 'hit' : slide > 0 && y === 0 ? 'slide' : y > .05 ? 'jump' : 'run', T, speed / 14);
    // the beast: far behind normally, close after a stumble, on you when caught
    const want = !alive ? .8 : stumble > 0 ? 3.2 : 9; beastGap += (want - beastGap) * Math.min(1, dt * 2.5);
    beast.position.set(x * .7, Math.abs(Math.sin(T * 9)) * .25, z + beastGap); beast.userData.a1.rotation.x = .6 + Math.sin(T * 9) * .6; beast.userData['a-1'].rotation.x = .6 - Math.sin(T * 9) * .6;
    for (const c of coins) c.rotation.y = T * 3; for (const m of extras) m.rotation.y = T * 2;
    // camera behind and above
    const tall = innerWidth / innerHeight < .9;
    camera.position.set(x * .55, (tall ? 5.4 : 4.4) + y * .3, z + (tall ? 8.5 : 7.4)); camera.lookAt(x * .45, 1.2, z - 7);
    A.sun.position.set(x + 12, 30, z + 10); A.sun.target.position.set(x, 0, z - 6);
  });
  hudDraw(); reset();
  return { stop: () => A.stop() };
}
