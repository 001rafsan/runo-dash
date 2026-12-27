// A real place for a game on foot. It opens one of the worlds (wworld.js), the people (human.js) and the picture (wpost.js),
// and runs the life of the game behind and after the menu: attract (the living menu), enter, begin, leave, stop.
// The game itself is `make(S)`: it returns { reset, frame(dt), play(), menu(on), quiet() } and moves the camera through S.K.
import * as THREE from 'three';
import { createAct } from './act.js';
import { film, low, asset, smooth } from './real.js';
import { picture, rehearse } from './wpost.js';
import { get, world } from './wworld.js';
import { loadHuman } from './human.js';
import { WEATHER } from './wshade.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), DEV = import.meta.env.DEV, { abs, max, min, random, exp } = Math;
let body = null; const people = () => body ??= loadHuman(asset('human.dat')).catch(e => { body = null; throw e; });
export const warm = key => Promise.all([get(key), people()]).then(() => {}, () => {});

export async function stage(o, { key, progress = () => {}, alive = () => true, park = false, hurry = () => true, ready = () => {} }, { bloom = [.2, .6, 1], act = {}, paved = false, make }) {
  let a = 0, b = 0; const tell = () => progress(a * .4 + b * .1), [tx, HD] = await Promise.all([get(key, v => { a = v; tell(); }), people().then(h => { b = 1; tell(); return h; })]); if (!alive()) return null; if (!park) o.sfx?.unlock?.();
  const step = async v => { if (v != null) progress(.5 + v * .4); if (v == null && hurry()) return; await new Promise(r => hurry() || document.hidden ? setTimeout(r, 0) : requestAnimationFrame(() => setTimeout(r, 0))); if (!alive()) throw 0; };
  const light = matchMedia('(hover: none), (pointer: coarse)').matches || low(), A = createAct({ back: () => o.back(), sfx: o.sfx, bg: '#05060a', fog: null, hold: true, aa: light, ...act }), FX = light ? film(A, { bloom: null, shadow: 1024, goal: 20.5 }) : picture(A, { bloom, samples: 2 }), { scene, camera, input, el, renderer } = A, { lite, touch } = FX;
  let dead = false, WD = null, G = null; el.style.opacity = 0; el.style.transition = 'opacity .4s'; el.classList.add('under', 'foot'); if (park) A.park(true);
  try {
    WD = await world(A, FX, key, tx, { lite, paved, pause: step }); await step(null); const T = WD.T;
    // ---- time and the camera
    let tick = 0, waits = [], hold = false, shake = 0, manual = false;
    const K = { p: V(0, 5, 0), l: V(0, 5, 9), f: 60, roll: 0, vel: V(), was: V(), cut: true, pull: .04, near: .12, now: 60, r: 0 };
    const until = f => new Promise(r => waits.push({ f, r })), sleep = s => { const e = tick + s; return until(() => tick >= e); };
    const S = { o, key, A, FX, WD, T, tx, HD, scene, camera, input, el, renderer, lite, touch, K, step, until, sleep, get t() { return tick; }, get dead() { return dead; }, drop() { waits = []; }, shake(v) { shake = max(shake, v); }, focus: { x: 0, y: 0, z: 0, i: 0 }, hour: 0, wide: () => camera.aspect >= .9, pause(v) { hold = v; G.pause?.(v); }, get paused() { return hold; } };
    // the ground under one's feet: the road, the walks beside it, the hill
    S.floor = (x, z, i = 0) => { const q = T.locate(x, z, i), d = abs(q.d), r = T.lerp(T.Y, q.i + q.f); return { i: q.i, f: q.f, d: q.d, y: d < T.half + 1.6 ? r + .05 : key === 'dhaka' && d < 15 ? r + (d > 9.6 ? .18 : .03) : (key === 'japan' || key === 'sera') && d > 7.4 && d < 11 && (T.in('town', q.i) > .5 || T.in('town2', q.i) > .5) ? r + .12 : max(WD.LD.at(x, z), d < 9 ? r - .1 : -99) }; };
    G = await make(S); FX.savers.push(() => { WD.MR.every = lite ? 5 : 3; }, ...(lite ? [() => { A.sun.castShadow = false; }, () => { WD.MR.every *= 2; }] : []));
    const sunP = V();
    function look(dt) {
      camera.up.set(0, 1, 0); shake *= exp(-dt * 3.6); camera.position.copy(K.p); if (shake > .002) { const s = shake * .13; camera.position.x += (random() - .5) * s; camera.position.y += (random() - .5) * s; camera.position.z += (random() - .5) * s; } camera.lookAt(K.l); K.r += (K.roll - K.r) * (K.cut ? 1 : min(1, dt * 7)); camera.rotateZ(K.r); K.now += (K.f - K.now) * (K.cut ? 1 : min(1, dt * 9)); if (camera.fov !== K.now || camera.near !== K.near) { camera.fov = K.now; camera.near = K.near; camera.updateProjectionMatrix(); }
      K.vel.copy(camera.position).sub(K.was).divideScalar(max(dt, .004)); if (K.cut || K.vel.length() > 90) K.vel.set(0, 0, 0); K.was.copy(camera.position); K.cut = false;
    }
    function go(real) {
      tick += real; G.frame(real); look(real); WD.mood(S.hour); if (WD.W.road) WD.W.road.U.lampA.value.w = 0; WD.tick(real, tick, S.focus, K.vel); WD.mirror(); while (true) { const i = waits.findIndex(w => w.f()); if (i < 0) break; waits.splice(i, 1)[0].r(); }
      const U = FX.U; if (U) { U.k.value += (K.pull - U.k.value) * min(1, real * 5); U.t.value = tick; U.rn.value += (WEATHER.rain.value * .2 * (1 - WD.inside) - U.rn.value) * min(1, real * 1.5); U.ca.value += (.12 + K.pull * 1.4 - U.ca.value) * min(1, real * 4); const d = WD.sunDir; sunP.set(camera.position.x + d.x * 900, camera.position.y + d.y * 900, camera.position.z + d.z * 900).project(camera); const vis = sunP.z < 1 ? smooth(1.35, .85, max(abs(sunP.x), abs(sunP.y))) : 0; U.sun.value.set(sunP.x * .5 + .5, sunP.y * .5 + .5, vis * (WD.base.disc ?? 0) * (1 - WD.inside)); U.sunC.value.copy(WD.base.sun || U.sunC.value); U.hz.value.z = 0; }
    }
    A.loop(dt => { if (manual) return; if (G.keys?.(input.pressed)) return; if (!hold) go(dt); });
    const hush = () => G.mute?.(document.hidden); document.addEventListener('visibilitychange', hush);
    const kill = () => { if (dead) return; dead = true; waits = []; document.removeEventListener('visibilitychange', hush); G?.quiet?.(true); G?.stop?.(); FX.dispose(); WD.dispose(); A.stop(); renderer.forceContextLoss(); };
    if (DEV) globalThis.stg = { S, A, FX, WD, T, K, G, go, set manual(v) { manual = v; }, run(n, f, dt = 1 / 60) { for (let i = 0; i < n; i++) { f?.(i); go(dt); } } };
    G.reset(); { const m = WD.MR.on; WD.MR.on = false; go(.016); WD.MR.on = m; } await step(null); await rehearse(A, FX, step, WD.MR); go(.016); FX.soft?.(true); FX.draw?.(); await step(null); if (!alive()) { kill(); return null; } progress(1);
    let left = 0, phase = 'wait', soon = false; const oops = e => { if (!dead) console.error(e); };
    const H = { stop: kill, stale: () => false,
      attract(on) { if (dead || lite) return false; clearTimeout(left); if (!on) { if (phase === 'menu') H.leave(); return false; } if (phase !== 'menu') { waits = []; hold = false; phase = 'menu'; G.reset(); G.menu(true); K.cut = true; FX.soft?.(.84); } A.park(false); el.classList.add('under'); el.style.opacity = 1; return true; },
      dress(c) { if (!dead) G.dress?.(c); },
      enter(p) { if (dead) return; clearTimeout(left); if (phase === 'menu') { phase = 'wait'; el.style.transition = 'opacity .15s'; el.style.opacity = 0; left = setTimeout(() => { el.style.transition = 'opacity .4s'; H.enter(p); }, 160); return; } S.o = o = p; p.sfx?.unlock?.(); hold = false; waits = []; phase = 'play'; G.menu(false); G.dress?.(p.char); G.reset(); K.cut = true; A.park(false); FX.soft?.(true); el.classList.add('under'); el.style.opacity = 1; Promise.resolve(G.play()).catch(oops); if (soon) { soon = false; H.begin(); } },
      begin() { if (dead) return; if (phase === 'wait') { soon = true; return; } FX.soft?.(false); el.classList.remove('under'); ready(); },
      leave() { if (dead) return; phase = 'wait'; soon = false; waits = []; hold = false; G.quiet?.(); el.classList.add('under'); el.style.opacity = 0; left = setTimeout(() => { A.park(true); G.reset(); FX.soft?.(true); }, 420); } };
    if (park) return H; await new Promise(r => setTimeout(r, 30)); H.enter(o); H.begin(); return H;
  } catch (e) { if (!dead) { G?.stop?.(); FX.dispose(); WD?.dispose(); A.stop(); renderer.forceContextLoss(); } if (e === 0) return null; throw e; }
}
