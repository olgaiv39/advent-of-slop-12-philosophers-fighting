# Dune — The Architecture of Power

An illustrated political atlas and philosophical reading of Frank Herbert’s *Dune* and Denis Villeneuve’s films. Start with **Dune in 90 Seconds**, follow the Bene Gesserit through the Imperium, or examine the choices that turn resistance into government.

**The Cost of Prescience** adds a sourced Part Three dossier, a qualitative spice dependency model, three views of the Bene Gesserit genealogy and four new three-round debates. Explore the original five or export reports for the new four or all nine. Film and literary permissions are independent. The atlas is available in English, Polish and Russian.

[Open the atlas](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/) · [Advent of AI Slop, Day 12](https://advent-of-slop.quesma.com/day/12/)

[English](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/?lang=en) · [Polski](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/?lang=pl) · [Русский](https://olgaiv39.github.io/advent-of-slop-12-philosophers-fighting/?lang=ru)

[Architecture](./docs/architecture.md) · [Sources](./docs/sources.md) · [Methodology](./docs/methodology.md) · [Spoiler policy](./docs/spoiler-policy.md) · [Localisation](./docs/localisation.md) · [Testing](./docs/testing.md)

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
pnpm dev
```

The atlas uses TypeScript, Vite, original SVG diagrams and Canvas for PNG export. The existing Arrakis landscape was generated with OpenAI image generation. Codex researched, wrote and implemented the atlas. Model attribution for the original edition is GPT‑6 via Codex. The original image model version and session token counts were unavailable.

## Docker

Run `docker compose up --build` to serve the production build locally. See the [Docker guide](docs/docker.md) for the port, development and validation commands.
