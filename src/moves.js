// How the people of the games on foot move: running, jumping, sliding, climbing, holding a weapon, falling. Every pose is
// numbers for the solver in human.js (local space: facing +z, left = +x, metres, angles in degrees).
import * as THREE from 'three';
import { BASE, gait, rate, keys, mix, paintKit, ROLE, Human, CLIP, SKINS } from './human.js';
export { rate, gait, mix, CLIP, keys };
const { sin, cos, min, max, abs, PI } = Math;

// the seven RUNO players as people: clothes in their own colours
const P_ = ['head', 'arms', 'hands', 'shirt', 'collar', 'legs', 'shoes'];
export const LOOKS = {
  shark: { shirt: '#d99a18', dark: '#7a4d0c', trim: '#ffffff', legs: '#2b3442', skin: 1, hair: 'hair', shoes: '#e9e4da' }, monster: { shirt: '#a82126', dark: '#4d0d12', trim: '#5fb4e6', legs: '#24303f', skin: 2, hair: 'hair2', beard: 1, shoes: '#2a2a2e' },
  gecko: { shirt: '#5f8a2f', dark: '#2f4717', trim: '#f0d060', legs: '#5a4a34', skin: 0, hair: 'hair', shoes: '#6a4a2a' }, cat: { shirt: '#d8642a', dark: '#7a2f10', trim: '#ffd9a0', legs: '#38303f', skin: 1, hair: 'cap', shoes: '#f0f0f0' },
  dragon: { shirt: '#5b2fa0', dark: '#2a1050', trim: '#ff9ae0', legs: '#1f1c2c', skin: 2, hair: 'hair', shoes: '#c9a0ff' }, panda: { shirt: '#e4e0d6', dark: '#26262a', trim: '#c2413a', legs: '#1d1d21', skin: 0, hair: 'hair2', shoes: '#1a1a1e' },
  bunny: { shirt: '#c8437f', dark: '#6a1a40', trim: '#7fe0d0', legs: '#34506a', skin: 1, hair: 'hairc', shoes: '#ffffff' },
};
export function person(D, id = 'shark', o = {}) {
  const L = { ...(LOOKS[id] || LOOKS.shark), ...o }, parts = [...P_, ...(L.hair === 'cap' ? ['hairc', 'cap'] : [L.hair]), ...(L.beard ? ['beard'] : []), ...(o.more || [])];
  const h = new Human(D, { parts, lod: o.lod || 0, scale: o.scale || 1, wide: o.wide || 1, map: paintKit({ size: o.size || 512, shirt: L.shirt, dark: L.dark, trim: L.trim, legs: L.legs, skin: SKINS[L.skin % SKINS.length], brand: o.brand ?? 'RUNO', number: o.number ?? '', shoes: L.shoes, hat: L.hat || L.dark, stubble: L.beard ? .7 : .25, plain: !!o.plain }) }); void ROLE; return h;
}
// a thing that hangs on one bone; x, y, z from the joint
export const wear = (h, bone, o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); h.bones[{ pelvis: 0, spine: 1, chest: 2, head: 4, handL: 7, handR: 10 }[bone]].add(o); return o; };

// a leather pack with a rolled blanket, on the back
export function pack(h, leather = '#6b4424', cloth = '#8f8a6a') { const g = new THREE.Group(), a = new THREE.MeshStandardMaterial({ color: leather, roughness: .72 }), b = new THREE.MeshStandardMaterial({ color: cloth, roughness: .95 }), c = new THREE.MeshStandardMaterial({ color: '#c79a4a', metalness: .8, roughness: .35 }), put = (q, m, x, y, z, r = [0, 0, 0], s = [1, 1, 1]) => { const o = new THREE.Mesh(q, m); o.position.set(x, y, z); o.rotation.set(...r); o.scale.set(...s); o.castShadow = true; g.add(o); return o; }; put(new THREE.SphereGeometry(.16, 18, 14), a, 0, 0, 0, [0, 0, 0], [.95, 1.18, .55]); put(new THREE.SphereGeometry(.10, 14, 10), a, 0, -.07, -.075, [0, 0, 0], [1, .8, .5]); put(new THREE.CapsuleGeometry(.055, .28, 6, 14), b, 0, .20, -.01, [0, 0, PI / 2]); put(new THREE.BoxGeometry(.034, .20, .012), a, 0, .03, -.115, [.28, 0, 0]); put(new THREE.BoxGeometry(.03, .026, .012), c, 0, -.05, -.128); for (const s of [-1, 1]) { put(new THREE.TorusGeometry(.058, .009, 6, 16), a, s * .09, .20, -.01, [0, PI / 2, 0]); put(new THREE.TorusGeometry(.125, .014, 6, 18, PI), a, s * .115, .06, .10, [0, s * PI / 2, 0], [1, 1.1, 1]); } return wear(h, 'chest', g, 0, .06, -.165); }

// ------------------------------------------------------------------ poses
const S = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// a fast run with the body well forward
export const sprint = (ph, v, lean = 0) => { const P = gait(ph, min(v, 8.2)); P.hr = [P.hr[0], P.hr[1] + 5 + lean, P.hr[2]]; P.hd = [P.hd[0], P.hd[1] - 6 - lean * .8, 0]; return P; };
// in the air: u 0 (off the ground) .. 1 (landing); one knee up, arms out, legs forward for the landing
export const leap = u => { const a = S(0, .25, u), b = S(.62, 1, u), k = a * (1 - b); return { ...BASE, hip: [0, .95 - .06 * b, 0], hr: [0, 10 - 16 * b, 0], ch: [6 * k, 8 + 6 * b, 0], hd: [0, -16 + 8 * b, 0], lf: [.10, .22 + .20 * b, .18 + .30 * k, 0, 18 - 30 * b], rf: [-.11, -.46 + .72 * b, .22 + .20 * k, 0, 62 - 66 * b], la: [.34, -.10 + .26 * k, -.06, .3, -.5, -.7], ra: [-.30, -.04 + .30 * k, .22 - .3 * b, -.3, -.5, -.7] }; };
// feet first along the ground, one hand down behind
export const slide = t => { const w = sin(t * 23) * .008; return { ...BASE, hip: [0, .30 + w, 0], hr: [-14, -46, 6], ch: [10, 20, 0], hd: [6, 26, 0], lf: [.08, .84, .10 + w, 4, -16], rf: [-.17, .46, .05, -26, 10], la: [.36, -.34, -.16, .5, .2, -.8], ra: [-.34, .02, .24, -.7, -.5, -.3] }; };
export const trip = t => { const k = S(0, .12, t) * (1 - S(.45, .75, t)); return P => mix(P, { ...P, hr: [10, 34, 4], ch: [0, 20, 0], hd: [0, -30, 0], la: [.40, .06, .30, .4, -.6, -.4], ra: [-.40, -.02, .34, -.4, -.6, -.4] }, k); };
// thrown to the ground, forwards
export const tumble = keys([0, { ...BASE, hip: [0, .90, 0], hr: [0, 22, 0], ch: [0, 14, 0], hd: [0, -20, 0], la: [.24, .12, .40, .4, -.6, -.3], ra: [-.24, .06, .42, -.4, -.6, -.3], lf: [.1, -.1, .1, 0, 30], rf: [-.1, -.4, .2, 0, 60] }], [.16, { hip: [0, .66, .34], hr: [6, 66, 8], ch: [0, 16, 0], hd: [0, -40, 0], lf: [.12, -.34, .5, 0, 80], rf: [-.12, -.42, .3, 0, 80] }], [.34, { hip: [.02, .24, .80], hr: [18, 92, 20], ch: [6, 6, 0], hd: [10, -30, 0], lf: [.16, .02, .42, 0, 84], rf: [-.10, -.02, .16, 0, 84], la: [.40, .26, .10, .5, -.3, -.4], ra: [-.30, .30, .16, -.5, -.3, -.4] }], [.62, { hip: [.03, .15, 1.15], hr: [24, 92, 6], ch: [8, 0, 0], hd: [24, -8, 0], lf: [.18, .32, .03, 0, 84], rf: [-.14, .26, .02, 0, 84], la: [.44, .30, .02, .5, .1, -.4], ra: [-.36, .34, .02, -.5, .1, -.4] }], [1.4, { hip: [.03, .14, 1.22], hr: [24, 90, 4] }]);
// knocked backwards and down
export const fall = keys([0, { ...BASE }], [.12, { hip: [0, .86, -.10], hr: [10, -14, 0], ch: [8, -18, 0], hd: [0, -20, 0], la: [.40, .10, .20, .5, -.3, -.4], ra: [-.36, .16, .22, -.5, -.3, -.4], lf: [.12, .12, .05, 6, -10], rf: [-.12, -.08, 0, -8, 0] }], [.34, { hip: [.02, .40, -.42], hr: [14, -52, 6], ch: [6, -8, 0], hd: [0, 16, 0], lf: [.14, .22, .10, 10, -20], rf: [-.16, .02, .04, -14, 10] }], [.56, { hip: [.03, .15, -.62], hr: [16, -84, 4], ch: [4, 0, 0], hd: [14, 4, 0], lf: [.18, .18, .02, 24, -40], rf: [-.20, -.02, .18, -20, 20], la: [.52, -.02, -.08, .4, -.2, -.6], ra: [-.44, .22, -.06, -.4, -.2, -.6] }], [1.1, { hip: [.03, .13, -.66], hr: [16, -88, 3], rf: [-.24, .12, .02, -40, -30] }]);
// hanging from a rope by both hands
export const hang = t => { const s = sin(t * 3.1), P = { ...BASE, hip: [s * .05, .90, -.02], hr: [0, -8 + s * 4, s * 4], ch: [0, -4, 0], hd: [0, -8, 0], lf: [.09, .20 + s * .06, .06, 4, 30], rf: [-.10, -.10 - s * .06, .16, -4, 50], abs: 1, la: [.09, 2.02, .06, .6, -.4, -.6], ra: [-.09, 2.02, .06, -.6, -.4, -.6] }; return P; };
// sitting: on a seat of height y, hands on a wheel or handlebar
export const seat = (y = .42, hands = [.2, .95, .42], feet = [.13, .52, .02], lean = -8) => ({ ...BASE, hip: [0, y, 0], hr: [0, lean, 0], ch: [0, 6, 0], hd: [0, -lean - 4, 0], lf: [feet[0], feet[1], feet[2], 4, 10], rf: [-feet[0], feet[1], feet[2], -4, 10], abs: 1, la: [hands[0], hands[1], hands[2], .6, -.8, -.2], ra: [-hands[0], hands[1], hands[2], -.6, -.8, -.2] });
void PI; void cos; void abs; void THREE;
