# Emberfall Isles — A Lantern Keeper's Open World

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/vistaorion88/emberfall-isles/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/vistaorion88/emberfall-isles/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

A complete 2D open-world adventure in one island you can cross freely:
Lantern Village, Saltwind Harbor, the Old Water Mill and its bridge,
Whisper Pinewood, the Standing Stones, Firefly Meadow, the Sunken Ruins,
the Ember Lighthouse and the Shrine of First Light.

You are **Wren, keeper of the island lanterns**. A storm scattered the
eight Ember Shards and snuffed the five great lanterns. Roam the whole
3200×2400 isle on foot, ride the chestnut mare, or row the river boat;
talk to five islanders for clues, gather every shard, open the Sealed
Gate, and light the lanterns before festival night.

## Features

- One seamless open world with named landmarks, paths, a river, a bridge
  and a harbor — no loading screens, fully offline
- 8 collectible Ember Shards, 5 great lanterns, a sealed shrine gate,
  5 talking NPCs with quest clues, and a win state with score
- Rideable horse and rowboat (F), running (Shift), touch joystick and
  action button for phones and tablets
- Living island: day/night cycle with a sweeping lighthouse beam,
  sunset wash, passing rain showers, birds by day, fireflies by night,
  glowing windows and flickering lanterns
- Minimap, compass, full-screen map (M), quest tracker and HUD
- Progress saves in `localStorage`; original canvas art and synthesized
  WebAudio folk music — no assets, no network requests

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
npx serve game   # or any static file server
```

Controls: **WASD / arrows** walk · **E** talk / gather / light ·
**F** ride horse or boat · **Shift** run · **M** full map.

## Layout

- `game/` — the playable game (`index.html` + ES modules in `game/src/`)
- `screenshots/` — real renders of the game
- `main.ts` — Node 22 hand-in program that writes the dossier
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged

MIT licensed. Original code, art, music and names.
