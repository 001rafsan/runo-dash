// What the menu, the rules page and the cards of RUNO Bondour say and look like
const BIG = { J: 'JUMP', D: 'DUCK', R: 'RUN', F: 'FRUIT' }, SUB = { J: 'লাফ', D: 'মাথা নিচু', R: 'দৌড়', F: 'ফল' };
// the three ways; action.js knows which place runs each one
export const WORLDS = [
  { n: 5, label: 'বর্ষার বন', ride: 'মন্দিরের পথ', title: 'BONDOUR', en: 'Rain Temple', chip: 'বৃষ্টি, লতা আর হারানো মন্দির', light: ['#1f7a4a', '#c98a1a'], facts: [['পেছনে', 'ব্রোঞ্জে বাঁধা গোল পাথর'], ['পথে', 'গুঁড়ি, লতার ডাল, ভাঙা দেয়াল'], ['আবহাওয়া', 'ঝুম বৃষ্টি, কুয়াশা']] },
  { n: 6, label: 'আগুন উপকূল', ride: 'লাভার ওপারে', title: 'AGUNPUR', en: 'Fire Coast', chip: 'জেগে ওঠা পাহাড়, সামনে লাভা', light: ['#8a2fd0', '#ff6a1a'], facts: [['পেছনে', 'আগুনে তাতা গোল পাথর'], ['পথে', 'জ্বলন্ত কাঠ, লাভার ফাঁক'], ['দড়ি', 'লাভার ওপর দিয়ে ঝুলে পার']] },
  { n: 7, label: 'ফুলের পাহাড়', ride: 'লাল তোরণ', title: 'SAKURA', en: 'Blossom Pass', chip: 'চেরি ফুল, লাল তোরণ, পাহাড়ি গ্রাম', light: ['#e0708f', '#3f8fd0'], facts: [['পেছনে', 'মন্দিরের গোল পাথর'], ['পথে', 'গুঁড়ি, কাপড়ের তোরণ, পাথর'], ['সময়', 'দুপুর থেকে সন্ধ্যা']] },
];
const look = level => Object.fromEntries(WORLDS.map(w => [w.n, { ...w, facts: [...w.facts, ['ধরন', level]] }]));
export default {
  // the menu's mood (vibe.js)
  vibe: { name: 'dash', motif: 'leaves', start: 'দৌড় দাও', order: WORLDS.map(w => w.n), vars: { hot: '#ffb52e', ink: '#2a1500', r: '10px', skew: '0deg', track: '-.01em' }, keys: [['Enter', 'শুরু'], ['← →', 'লেন'], ['↑', 'লাফ'], ['↓', 'স্লাইড'], ['P', 'বিরতি'], ['Esc', 'ফিরে']] },
  key: 'dash', tag: 'DASH', top: 'RUN · JUMP · ESCAPE', piece: 'দৌড়',
  showcase: [['g', 'R'], ['o', 'J'], ['b', 'D'], ['r', 'F'], ['y', 'R'], ['g', 'J'], ['p', 'D'], ['o', 'F'], ['b', 'R'], ['x', 'back']],
  toss: [['g', 'R'], ['o', 'J'], ['b', 'D'], ['r', 'F'], ['y', 'J'], ['g', 'D'], ['p', 'R'], ['o', 'F']],
  face(g, c, v, K) { K.card(c, BIG[v] || v, v, SUB[v] || ''); },
  labels: Object.fromEntries(WORLDS.map(w => [w.n, w.label])), foe: Object.fromEntries(WORLDS.map(w => [w.n, [1]])), modes: Object.fromEntries(WORLDS.map(w => [w.n, w.ride])),
  look: { classic: look('যত দূর পারো'), quick: look('৬০ সেকেন্ড') },
  variants: {
    classic: { name: 'ক্লাসিক', cards: 'যত দূর পারো দৌড়াও।', last: ['রেকর্ড', 'নিজের সেরা পয়েন্ট ভাঙো।'], word: 'BONDOUR' },
    quick: { name: 'দ্রুত', cards: '৬০ সেকেন্ডের দৌড়।', last: ['রেকর্ড', 'এক মিনিটে সেরা পয়েন্ট।'], word: 'BONDOUR' },
  },
  rules: `<li>তিনটা পথ: <b>বর্ষার বন</b>, <b>আগুন উপকূল</b>, <b>ফুলের পাহাড়</b>। একটা বেছে শুরু চাপলেই 3D দৌড়। পেছনে গড়িয়ে আসে বিশাল এক পাথর।</li>
<li><b>কম্পিউটারে</b>: ← → (বা A D) লেন বদল, ↑ / W / Space লাফ, ↓ / S স্লাইড, <b>P</b> বা <b>Esc</b> বিরতি।</li>
<li><b>ফোনে</b>: আঙুল টানো। ডানে বাঁয়ে লেন, ওপরে লাফ, নিচে স্লাইড।</li>
<li><b>গুঁড়ি আর আগুন</b> লাফিয়ে পার হও। <b>নিচু ডাল আর কাপড়ের</b> তলা দিয়ে স্লাইড করো। <b>পাথর আর ভাঙা দেয়াল</b> এড়াতে লেন বদলাও।</li>
<li><b>হোঁচট</b>: পাশ থেকে পাথরে ধাক্কা খেলে হোঁচট, গোল পাথরটা একদম কাছে চলে আসে। সামলে ওঠার আগে আবার ধাক্কা খেলে শেষ।</li>
<li><b>আগুন উপকূলে</b> রাস্তা এক জায়গায় ভেঙে লাভা। দৌড়ে গেলেই দড়ি ধরে ঝুলে পার হবে।</li>
<li><b>কয়েন</b> ১০ পয়েন্ট, প্রতি মিটার ১ পয়েন্ট। <b>চুম্বক</b> কয়েন টেনে আনে, <b>ঢাল</b> একবার বাঁচায়, <b>ঝড়ের ডানা</b> সব ভেঙে ছোটায়।</li>
<li class="rm">ক্লাসিক: যত দূর পারো, গতি বাড়তেই থাকে।</li><li class="rc">দ্রুত: ৬০ সেকেন্ড, শুরু থেকেই জোরে।</li>`,
};
