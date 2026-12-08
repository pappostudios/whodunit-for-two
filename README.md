# Whodunit for Two

Co-op murder mysteries for two detectives on a date night. One shared screen (phone, tablet or laptop) or two phones side by side. No accounts, no server, no tracking: it is a static web app that works offline once loaded and can be installed as an app (PWA).

## Play

```
npm ci
npm run play
```

`npm run play` builds the game, serves it on your local network and prints the URLs. Open one on any phone, tablet or laptop on the same Wi-Fi. To install it, use your browser's "Add to Home Screen" / "Install app".

## The cases

| Theme | Title | Tagline | Length |
|---|---|---|---|
| High fantasy | **Murder on Lantern Night** | A festival inn, a snowed-in village, and a thousand lanterns over the snow. | ~60 min |
| 1920s noir | **Moonlight on the Meridian** | A sleeper train, a rainy night, and a famous man who never reached the seaside. | ~60 min |
| Cozy sci-fi | **Aurora Hour on Halcyon Ring** | A tiny space station, a tea-time tragedy, and a sky that keeps perfect time. | ~60 min |

Each case has three chapters, a cast of suspects, 25–35 pieces of evidence, documents to read, items to combine, codes to crack and a final accusation (who, how and why). Wrong accusations get an in-character nudge, never the answer, and you can try as often as you like. Progress saves automatically.

**Hint levels:** *Cozy* (free hints, gentle markers), *Classic* (hints cost a few points), *Brainy* (no markers, pricier hints).

## Features

- Places to search, evidence to inspect and zoom, items to combine, locks and ciphers.
- Suspects with dossiers, question menus and "present evidence".
- A notebook that logs facts automatically, plus free notes and a timeline.
- Three-tier hints, chapter checkpoints, an epilogue that shows which clues you found and missed, stats and a duo rank.
- The fantasy case adds party classes (Rogue, Cleric, Bard, Wizard, Ranger) with once-per-chapter abilities and d20 checks for bonus flavor (dice never block a required clue).
- Each theme has its own look, hand-made SVG art and optional ambient sound (off by default).
- English and Hebrew (full right-to-left layout and Hebrew fonts); switch with one tap on the home screen.
- Adjustable text size, reduced motion, keyboard and screen-reader support.

## Development

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run validate` | Checks every case for fair play and consistency (references, unlock graph, reachability, timeline, exactly one possible culprit) |
| `npm test` | Unit tests (Vitest) |
| `npm run e2e` | Full browser playthroughs of every case, desktop and mobile (Playwright) |
| `npm run lint` | ESLint |
| `npm run build` | Production build in `dist/` |
| `npm run icons` | Regenerates the app icons |

Stack: Vite, TypeScript (strict), React, Vitest, Playwright. Fonts are self-hosted OFL fonts via @fontsource; all art is in-house SVG/CSS.

**Adding a case:** see [CASE_FORMAT.md](CASE_FORMAT.md). Cases are plain TypeScript data; `npm run validate` tells you whether yours is fair and solvable.

**Languages:** English and Hebrew (עברית, fully right-to-left). The UI strings live in `src/i18n/`, case translations in `src/cases/<folder>/he/`. To add a language, see "Translations" in [CASE_FORMAT.md](CASE_FORMAT.md).

> Spoiler warning for contributors: `_author/` holds the solutions. Don't open it if you want to play.
