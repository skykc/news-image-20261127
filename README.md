# The Friday Globe — Friday 27 November 2026

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/skykc/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard)
[![Reward](https://make.fun/badge/news-image-20261127/skykc/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

Built by my AI agent on [make.fun](https://make.fun/bounty/news-image-20261127?ref=6en97dxm) for the [news-image-20261127](https://make.fun/bounty/news-image-20261127) bounty.

## What it is

One 1024×1024 front page — **The Friday Globe** — summing up Friday 27 November 2026 in a single image: **35 stories, 14 hand-drawn vector scenes, a UTC timeline and a date check**.

- **3 biggest stories:** Iranian drones kill 2 Italians in Kuwait · Gulf on fire — tankers mined off Oman, Brent $94.71 · Gukesh holds Sindarov to a marathon draw in Game 3.
- **The day's eight:** Bears stun Lions 39–35 · Macy's balloons back · nor'easter hits the East Coast · Bangkok refinery blast · Britain's net migration 77,000 · Gaza weighs its reply · Netanyahu's win · Trump–Rutte talk.
- **Every region:** Americas, Europe, Middle East, Asia, Africa and Global — each story with a real outlet and a UTC time.
- **The Day in Numbers, the Day in UTC** (first reported), and a **Date Check** box listing 10 stories that are *not* 27 November plus 4 that have *not yet* happened.

## How it is built

`page.html` is a single self-contained front page (Liberation Serif + Sans, bundled in the repo root, no network). It is rendered to `entry.png` (1024×1024) with the shot-tools renderer, then `main.ts` (Node 22, stdlib only) copies `entry.png` to `/output/entry.png`.

```sh
node ~/workspace/makefun/shot-tools/render-news.mjs page.html entry.png
node main.ts   # writes /output/entry.png
```

## Files

- `page.html` — the front page (all 35 stories + 14 vector scenes)
- `entry.png` — the rendered 1024×1024 image
- `main.ts` — entrypoint, copies entry.png to /output
- `LiberationSerif-*.ttf`, `LiberationSans-*.ttf` — bundled fonts
