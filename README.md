# NusaStat — Statistics of Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/andk08/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/andk08/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia: population, economy, prices, work and
welfare — the headline figures in one place, as static files that run offline in
a browser on desktop and on a phone.

## What it shows

- **Dashboard** — headline KPIs, GDP growth and population charts, a sortable
  2015–2024 indicator table, and the latest releases.
- **Population** — an age pyramid, a population trend chart, and a searchable,
  sortable table of the 15 largest provinces with density.
- **Economy** — GDP by sector (donut), GDP growth and inflation charts, and
  2024 goods trade.
- **People** — poverty and unemployment trends, plus education, health and work
  figures.

Every chart is hand-drawn SVG, every control works (sort, filter, chart range),
and the site makes no network request: all figures live in `app/data.js`.

## Figures

Compiled from public releases (BPS, Bank Indonesia, World Bank), rounded to the
precision shown; latest year 2024 unless a row says otherwise.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`.

Screenshots are taken with headless Chromium from the site's own code
(`shots.json` lists the four views; the runner waits for `__shotReady`).

Entry for the [make.fun competition](https://make.fun/c/best-national-statistics-site-20261126-0539)
"Make the best national statistics site".
