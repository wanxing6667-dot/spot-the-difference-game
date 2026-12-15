# Twin Peeks — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wanxing6667-dot/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wanxing6667-dot/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)


A spot-the-difference game with four hand-painted, procedurally drawn scenes —
Harbor at Dusk, Garden Picnic, Alpine Night and Coral Reef. Every scene hides
8 changes between the ORIGINAL and CHANGED panels: a missing flag, a winking
sun, a full moon, an opened treasure chest.

- Click or tap a difference on either picture; found changes get a glowing
  ring and a particle burst on both panels.
- Countdown timer with a shrinking time bar; wrong clicks cost 5 seconds.
- Score, streak bonuses, 3 golden-pulse hints per scene, mistake counter,
  progress pips and a big "still to find" counter.
- Win screen with 1–3 stars, time bonus and next-scene progression.
- Synthesized WebAudio sound effects (mutable), keyboard shortcuts
  (`H` hint, `P` pause, `R` restart, `1`–`4` scenes), responsive layout for
  desktop and mobile. No assets, no network: every pixel is canvas code.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

## Hand it in (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-game.ts` library.

Screenshots are real renders of the game staged by `game/src/shots.js`
(`?shot=cover|garden|alpine|win`, listed in `shots.json`).
