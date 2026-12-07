# Progress

## Done
- Phase 0: research, DESIGN.md
- Phase 1: engine (keys/requirements model, actions, simulate, scoring, abilities), validator, UI (home, class pick, intro/cast, hub with places/evidence/people/notebook/hints, checkpoint, accusation, epilogue), theming (home/fantasy/noir/scifi tokens), SVG art kit (icons, portraits, scenes, case covers), WebAudio ambience, i18n layer, sample case, unit tests, generic e2e walkthrough driver.

## Next
- Phase 2: fantasy case (bible in _author/, data in src/cases/fantasy)
- Phase 3: noir + sci-fi cases
- Phase 4: polish, PWA icons, a11y
- Phase 5: QA (validate, unit, e2e, blind playtests, adversarial reviews, proofreading, UX screenshots)
- Phase 6: docs, build, deploy prep, MORNING_REPORT.md

## Notes for resuming
- `npm run validate` / `npm test` / `npm run e2e` (e2e reuses a server on :4317 if one is running: rebuild first).
- Sample case is hidden; show it with `?dev=1`.
