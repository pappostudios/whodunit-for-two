# Progress

## Done
- Phase 0: research, DESIGN.md
- Phase 1: engine (keys/requirements model, actions, simulate, scoring, abilities), validator, UI (home, class pick, intro/cast, hub with places/evidence/people/notebook/hints, checkpoint, accusation, epilogue), theming (home/fantasy/noir/scifi tokens), SVG art kit (icons, portraits, scenes, case covers), WebAudio ambience, i18n layer, sample case, unit tests, generic e2e walkthrough driver.
- Phase 2: fantasy case "Murder on Lantern Night" (validated, e2e desktop + mobile).
- Phase 3 (in progress): bibles for the noir and sci-fi cases written in `_author/`; their data is being authored in `src/cases/noir` and `src/cases/scifi` (registered; stubs until finished).
- Phase 4 (started): app renamed "Whodunit for Two"; PWA icons (`npm run icons`); `npm run play` (build + LAN serve + URLs); mobile objectives panel collapses with a next-objective preview; `qa/shots.mjs` screenshot helper.

## Next
- Finish + validate noir and sci-fi cases, e2e both.
- Phase 5: QA (validate, unit, e2e, blind playtests, adversarial reviews, proofreading, UX screenshots)
- Phase 6: README, DEPLOY.md, dist.zip, MORNING_REPORT.md

## Notes for resuming
- `npm run validate` / `npm test` / `npm run e2e` (e2e reuses a server on :4317 if one is running: rebuild first with `npx vite build`).
- Sample case is hidden; show it with `?dev=1`.
- `node qa/shots.mjs <caseId> http://localhost:4317/` writes screenshots to qa/shots (git-ignored).
