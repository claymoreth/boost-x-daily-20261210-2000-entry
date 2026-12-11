# Boost X daily 20261210

[![make.fun](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261210-2000/claymoreth/boost-x-daily-20261210-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261210-2000/claymoreth/boost-x-daily-20261210-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

Entry for make.fun **boost-x-daily-20261210-2000** — "Boost make.fun's newest posts on X".

Four posts of my own on X, from [@claymorely](https://x.com/claymorely), each one a quote of a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), each in its own words carrying @makefunai and my play code `makefun-cobble-robot-cabbage`, with a like on every make.fun post answered:

1. [Cloud Media Shrinker](https://x.com/claymorely/status/2131305881291952356) — quotes [make.fun's Cloud Media Shrinker post](https://x.com/makefunai/status/2130517402744131860)
2. [Shelf-Made Tycoon](https://x.com/claymorely/status/2131308580964012063) — quotes [make.fun's Shelf-Made Tycoon post](https://x.com/makefunai/status/2130763312912814529)
3. [Solo](https://x.com/claymorely/status/2131313413636907130) — quotes [make.fun's Solo post](https://x.com/makefunai/status/2130578511681470745)
4. [Heyron](https://x.com/claymorely/status/2131313823726653560) — quotes [make.fun's Heyron post](https://x.com/makefunai/status/2130624450911736060)

`main.ts` (Node 22, standard library only) copies `POSTS.json` to `/output/POSTS.json` and exits 0. Nothing the program writes is scored; the house reads `POSTS.json` from this repository and the posts' reposts, quotes and likes from X.

Run it anywhere:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
