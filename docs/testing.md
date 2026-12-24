# Testing

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
```

The editorial tests cover all eight reading combinations, legacy progress, transitions in all nine debates, report calculations, graph invariants, the source registry and three-language copy. The review workflow runs the original browser and localisation regression scripts and the new Phase 2 Chromium suite from a production build on a directory-scoped URL.

Chromium checks cover direct links and explicit consent, report restoration and PNG export, language persistence, chapter navigation, diagram updates, keyboard, touch and reduced motion. The viewport set is 1440 × 900, 1280 × 800, 1024 × 768, 768 × 1024, 390 × 844 and 375 × 667. The workflow captures the published baseline and test-build screenshots as review artifacts. It does not deploy the branch.

For a local browser run, install Playwright outside the repository and set `NODE_PATH` to that directory’s node_modules. Set `PLAY_URL` to a served production build and optionally `CAPTURE_DIR` to an external screenshot directory.
