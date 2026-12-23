// What RUNO Bondour shows: how far everyone is, how close the monster is, your fruit, and buttons for each lane and pace
import { PACE, chance, KIND } from './engine.js';
import { COL } from './board.js';
const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]), CN = ['লাল', 'নীল', 'সবুজ', 'হলুদ'];
const SIDE = { '-1': 'বাঁয়ে', 0: '', 1: 'ডানে' };
export default {
  tapRolls: false,
  badge: (G, p) => G.alive[p] ? bn(Math.min(G.pos[p], G.L)) : '×',
  made: (G, p) => G.alive[p] && G.pos[p] > 0 && G.pos[p] === Math.max(...G.pos.filter((_, q) => G.alive[q])),
  color: (G, p) => COL[p],
  status(G, p, me, on) { if (!G.alive[p]) return 'ধরা পড়েছে'; if (G.home[p]) return 'পৌঁছে গেছে!'; if (on && !G.over) return 'দৌড়াচ্ছে'; return `ফল ${bn(G.fruit[p])}`; },
  score(G, name, me) {
    const gap = G.pos[me] - G.chase;
    let h = `<b>রাউন্ড ${bn(G.round)}</b> · শেষ রেখা ${bn(G.L)} · দানব আছে ${G.chase < 0 ? 'শুরুর পেছনে' : bn(G.chase) + ' নম্বরে'}<br>তুমি (${CN[me]}): ${bn(Math.min(G.pos[me], G.L))} নম্বরে · দানব থেকে ${bn(Math.max(0, gap))} ঘর সামনে · ফল ${bn(G.fruit[me])}`;
    if (!G.alive[me] && !G.over) h += '<br>দানব তোমাকে ধরে ফেলেছে, বাকিদের দৌড় দেখো';
    else if (!G.over && G.turn === me) h += gap <= 3 ? '<br><b>দানব কাছে!</b> জোরে দৌড়াও' : '<br>সবুজ দাগ নিরাপদ, হলুদ মাঝামাঝি, লাল ঝুঁকির';
    return h;
  },
  buttons(G, me) {
    if (G.over || G.turn !== me) return [];
    const b = [];
    const ms = G.moves();
    for (const m of ms) { if (!m.k && !m.d) { b.push({ label: 'আটকে আছি', a: m, cls: 'alt' }); continue; }
      if (m.d) { const best = ms.filter(o => o.d === m.d && o.k <= 2).reduce((a, o) => o.k > a.k ? o : a, { k: -1 }); if (best !== m) continue; }
      const x = G.plan(me, m.d, m.k), c = chance(G, me, m), steps = x.to - G.pos[me];
      b.push({ html: `${m.d ? SIDE[m.d] : PACE[m.k]}<small>${steps ? bn(steps) + ' ঘর' : '০ ঘর'} · ${x.need ? bn(x.need) + '+' : 'নিরাপদ'}</small>`, a: m, cls: c >= 1 ? 'green' : c >= .5 ? '' : 'red' }); }
    return b;
  },
  botWait: () => 600,
  why: () => 'এখন তোমার পালা নয়',
  async show(ctx, p, a, res) {
    const { sfx } = ctx; if (!res) return;
    if (res.t === 'run') {
      if (res.die) { if (res.fell) { sfx.no(); ctx.say(p, `${bn(res.die)}! হোঁচট খেলাম`, 'cry'); } else if (res.saved) { sfx.special(); ctx.say(p, 'ফল খেয়ে বেঁচে গেলাম!', 'joy'); } else { sfx.play(); ctx.say(p, 'লাফিয়ে পার!', 'joy'); } }
      else sfx.tick();
      if (res.fruit) ctx.toast(`${ctx.name(p)} ${bn(res.fruit)}টা ফল পেল`);
      if (res.home) { sfx.special(); ctx.burst('শেষ রেখা!', COL[p]); }
    }
    if (res.chase != null) { sfx.boom(); ctx.toast('দানব এগিয়ে এলো!'); }
    if (res.caught) for (const q of res.caught) { sfx.lose(); ctx.burst('ধরা পড়ল!', COL[q]); ctx.act(q, 'cry', 1.5); await ctx.sleep(400); }
    await ctx.sleep(120);
  },
  end(G) { const rows = [...Array(G.n).keys()].sort((a, b) => (G.winners.includes(b) - G.winners.includes(a)) || (G.alive[b] - G.alive[a]) || G.pos[b] - G.pos[a]).map(p => [p, G.winners.includes(p) ? 'জয়ী' : G.alive[p] ? `${bn(Math.min(G.pos[p], G.L))} নম্বরে` : 'ধরা পড়েছে', `${bn(G.fruit[p])} ফল · ${bn(G.falls[p])} বার হোঁচট`]); return { rows, goal: 'দানবের আগে শেষ রেখা পার হও' }; },
};
