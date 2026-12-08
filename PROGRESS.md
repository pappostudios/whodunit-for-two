# Progress

## Done
- Phase 0: research, DESIGN.md
- Phase 1: engine, validator, UI, theming, SVG art kit, WebAudio ambience, i18n layer, sample case, unit tests, e2e driver.
- Phase 2: fantasy case "Murder on Lantern Night".
- Phase 3: noir case "Moonlight on the Meridian" and sci-fi case "Aurora Hour on Halcyon Ring" (bibles in `_author/`, data drafted by authoring subagents, reviewed and validated).
- Phase 4: app renamed "Whodunit for Two"; PWA icons; `npm run play`; offline + accessibility e2e tests; mobile objectives panel; party-powers chip; combine nudge; idle-aware timer.
- Phase 5 (QA): blind playtests (all three solved, no second plausible culprit), adversarial reviews per case, proofreading pass, UX screenshot pass; fixes applied after each.

## Next
- Final full check: `npm ci && npm run validate && npm test && npm run e2e && npm run build`, then `dist.zip`.
- Optional stretch: rom-com case.

## Notes for resuming
- `npm run validate` / `npm test` / `npm run e2e` (e2e reuses a server on :4317 if one is running: rebuild first with `npx vite build`).
- Sample case is hidden; show it with `?dev=1`.
- QA helpers: `qa/shots.mjs` (screenshots), `qa/pt.mjs` (step-by-step browser driver used by blind playtesters), `qa/serve.mjs` (static server for a frozen build copy).
- Edit files with LF line endings (`.gitattributes` enforces LF in git).
