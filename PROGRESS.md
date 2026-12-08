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

## Phase 7: Hebrew edition (done)
- Language switch on the home screen and in Settings; browser-language default; RTL via CSS logical properties; Hebrew fonts per theme.
- Hebrew UI strings (`src/i18n/he.ts`, typed against `en.ts`).
- Case translations as path-keyed JSON overlays (`src/i18n/caseText.ts`, `src/cases/<folder>/he/`), checked by `scripts/i18n.ts` (part of `npm run validate`).
- All three cases translated and proofread; word puzzles re-made in Hebrew; answer matching ignores niqqud, Hebrew punctuation and final letter forms.
- e2e: full Hebrew playthrough per case, Hebrew a11y audits.

## Notes for resuming
- `npm run validate` / `npm test` / `npm run e2e` (e2e reuses a server on :4317 if one is running: rebuild first with `npx vite build`).
- Sample case is hidden; show it with `?dev=1`.
- QA helpers: `qa/shots.mjs` (screenshots), `qa/pt.mjs` (step-by-step browser driver used by blind playtesters), `qa/serve.mjs` (static server for a frozen build copy).
- Edit files with LF line endings (`.gitattributes` enforces LF in git).
- Hebrew screenshots: `SHOT_LANG=he node qa/shots.mjs <case-id> <url>`. Translation sources: `npm run i18n:extract` → `qa/i18n/`.
