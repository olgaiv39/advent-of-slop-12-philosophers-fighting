# Architecture

The static Vite entry point mounts the existing hash-routed atlas. The Advent custom element remains separately registered and uses the active language and a safe chapter URL. The new dossier and diagrams use the original typography, palette, landscape and chapter frame.

| Module | Responsibility |
| --- | --- |
| src/main.ts | Hash routing, existing chapter views, focus and UI event routing |
| src/world.ts | Original premise, character profiles, power map and literary facts |
| src/debates.ts, src/debate-progress.ts | Original debate content and three-round answer transitions |
| src/reading.ts, src/progress.ts | Independent reading guards and versioned browser persistence |
| src/prescience/chapter.ts, people.ts, debates.ts | Part Three editorial content, source links and original arguments |
| src/prescience/sources.ts | Stable citation IDs, annotations and external link permissions |
| src/prescience/spice.ts, lineage.ts | Dependency and genealogy data with pure state projection |
| src/prescience/views.ts | Accessible HTML diagrams, original abstract SVG and dossier layout |
| src/report-model.ts, report.ts | Report eligibility, qualitative dimensions, rendering and Canvas export |
| src/i18n | Shared translation catalogs with a typed EN/PL/RU tuple for structured narrative |

The app has no runtime dependencies. All debates and report calculations run locally. Source links are outbound links, with the destination permission indicated where the source mixes books and film.
