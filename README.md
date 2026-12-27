# RUNO Bondour (বনদৌড়)

A 3D run that opens straight from the menu: an old paved way, a great round stone rolling behind you, and three lanes.
There is also a board game version of the chase on the RUNO table for online rooms.

**The three ways**

- **Rain Temple**: monsoon forest, hanging vines, worn stone gates with glowing eyes, an iron bridge past a waterfall.
- **Fire Coast**: a volcano that wakes, burning logs, and a place where the road is gone: hang on the rope and slide over the lava.
- **Blossom Pass**: cherry trees, red gates, a mountain village; noon turns into evening as you run.

**How it plays**

- Change lane with left and right, jump trunks and fire, slide under branches and cloth. On a phone, swipe. P or Esc pauses.
- Hit a rock from the side and you stumble: the stone comes close. Hit something again before you are steady, and it has you.
- A coin is 10 points, a metre is 1. The magnet pulls coins in, the shield saves you once, the storm wings break everything.
- Classic: as far as you can. Quick: 60 seconds. Your best score for each way is kept on your device.

The worlds are made in code (`src/w*.js`, `src/dset.js`), the run in `src/dgame.js`, the runner's movements in `src/moves.js` and
`src/human.js`, the sounds in `src/dsound.js`.

**The board game (online rooms)**: 2, 3 or 4 runners on a three-lane track with a monster behind. Each turn: stay or step one lane, then
walk 1, run 2 or dash 3 rows. Logs, vines and streams need a die roll, rocks block, fruit saves you from one stumble. First home wins.

Play: https://001rafsan.github.io/runo-dash/

```
npm install
npm run dev
npm test
npm run deploy
```

The title font is Bowlby One (SIL Open Font License, `public/fonts/title-LICENSE.txt`).
