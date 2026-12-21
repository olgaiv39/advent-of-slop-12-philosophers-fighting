# Dune — The Architecture of Power

[Open the atlas](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/) · [Advent of AI Slop, Day 12](https://advent-of-slop.quesma.com/day/12/)

An illustrated editorial experience about the politics of Frank Herbert’s *Dune*. Start with [Dune in 90 Seconds](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/#/primer), follow the Bene Gesserit through the map of the Imperium, or enter five three-round philosophical confrontations. Four spoiler levels govern the chapters, family tree and comparison of political power. Track your position through each round and complete all five debates to download a PNG of your judgments.

## Languages

[English](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/?lang=en) · [Polski](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/?lang=pl) · [Русский](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/?lang=ru)

The header switcher saves a language independently of debate progress and spoiler preferences. A valid `?lang=` parameter takes precedence, followed by the saved choice, the browser’s supported preferences and English. Keep the existing hash to share a chapter. The static catalogs in `src/i18n/` separate world, debate and interface copy, with stable IDs for navigation and saved answers. The report and Advent sharing use the active language.

## Sources and artwork

- Primary texts and commentary include [*Dune*](https://www.penguinrandomhouse.com/books/352036/dune-by-frank-herbert/), [*Dune Messiah*](https://www.penguinrandomhouse.com/series/AU8/dune/), and Herbert’s [“Dune Genesis”](https://vasil.ludost.net/dunegenesis.pdf).
- Film references include [*Dune*](https://www.legendary.com/film/dune/), [*Dune: Part Two*](https://www.legendary.com/film/dune-part-two/), and [Villeneuve’s Q&A on Chani](https://cinemadailyus.com/?p=28264).
- [Sources & Method](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/#/sources) lists the full references and separates canon, adaptation, philosophical scholarship and editorial interpretation. The reconstructed debate arguments are original writing.
- The Arrakis landscape is an original OpenAI image generation made for this project. The diagrams, emblems and report use SVG or Canvas drawn in code.

## Development

Vite and TypeScript with no runtime dependencies. Hash routes support direct chapter links on GitHub Pages. Reading preferences and debate progress stay in the local browser.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
```

The Chromium regression scripts in `tests/browser.cjs` and `tests/locales.cjs` use Playwright installed in a separate tooling directory. Set `NODE_PATH` to that directory’s `node_modules` and `PLAY_URL` to the URL of the running site. Set `CAPTURE=1` to save screenshots and replace the social preview from a 1200 × 630 browser viewport.

## How it was made

Codex (GPT-6) researched, wrote and implemented the experience. OpenAI image generation created the landscape. The image model version and token totals were unavailable.
