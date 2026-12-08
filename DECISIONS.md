# Decisions log

1. **React + Vite + TS strict**, no router: a small screen state machine is enough and keeps the bundle tiny.
2. **Everything is a key.** Evidence, facts and flags share one namespace; all unlocks are monotonic requirement expressions. This lets the validator simulate the game to a fixpoint and lets e2e tests derive a walkthrough automatically.
3. **Case content in TypeScript modules** (not JSON) so the compiler type-checks content; cases are lazy-loaded chunks.
4. **Accusation feedback** reports only the first wrong part (culprit, then method, then motive) using in-fiction text; it never names the answer.
5. **Checkpoint deductions** end chapters 1 and 2 (multiple choice, unlimited tries, small score cost) to create "talk it over" moments.
6. **d20 checks** happen after a search and only give bonus flavour, bonus items marked `bonus`, and a free hint token. The validator fails a case if a bonus key is required anywhere.
7. **Rogue ability** consumes the rogue's once-per-chapter power to open a lock. Locks never gate anything that lacks a second route anyway (validator robustness check).
8. **Validator robustness check:** for every evidence/fact key, re-simulate the game with that key unobtainable; if the case is still progressable but no longer uniquely solvable, the case fails. Keys whose removal blocks chapter progression are "gates" and are guaranteed by objectives + hints.
9. **Fonts:** latin subsets only (Cinzel, Crimson Pro, Limelight, Lora, Orbitron, Space Grotesk, JetBrains Mono), all OFL via @fontsource.
10. **Mobile layout bug fix:** grid column uses minmax(0,1fr) to stop the sticky header from widening the layout viewport.
11. No netlify/vercel/gh CLI is installed → deploy path is DEPLOY.md + dist.zip.
12. **App name:** renamed from a working title that echoed a trademarked board game to **Whodunit for Two** (generic, original).
13. **Case authoring:** noir and sci-fi case data were drafted by authoring subagents from my bibles in `_author/`, each restricted to its own case folder, then reviewed and validated by me.
14. **Taglines** of all three cases were rewritten after adversarial review: the originals hinted at the solution.
15. **Accusation feedback** still names the first wrong part (who → how → why). A reviewer noted this allows cycling through options; kept deliberately for a relaxed date-night feel, since each wrong accusation costs 60 points and the rank reflects it.

## Hebrew edition (second night)

16. **Hosting:** the repo lives on GitHub (public, so the free plan can serve Pages); a workflow checks, tests, builds and deploys every push to `main`. `_author/` (solutions) was removed from the repo and its history and is git-ignored; it exists only locally.
17. **Translation model:** cases stay authored once in English; other languages are flat JSON overlays keyed by stable paths (`evidence[ledger].name`). Ids, requirements and logic can't drift between languages, so the fair-play guarantees carry over. `npm run validate` checks coverage, stale paths and placeholders, and re-runs the validator on every translated case; e2e plays each translation end to end.
18. **Translation work:** each case was translated by its own subagent (with the case bible for context) following `qa/i18n/BRIEF.md` (git-ignored working folder), then reviewed by a Hebrew proofreading pass. UI strings were translated by me.
19. **Hebrew text puzzles** were re-made in Hebrew (the cipher on the Hebrew alphabet, Hebrew codebook meanings, a Hebrew tea name). The English answers are still accepted, so a mixed-language couple can't get stuck.
20. **Addressing the players:** always plural (אתם/תבדקו); the players' genders are unknown, so no gendered word is attached to a player's name. Fantasy class names use the conventional masculine form as titles.
21. **Language choice:** defaults to the browser's language (Hebrew if the device is Hebrew), with a one-tap toggle on the home screen and a selector in Settings. Switching mid-game keeps progress (save files contain no text).
22. **Hebrew fonts (OFL, @fontsource, Hebrew subset only):** Suez One + Frank Ruhl Libre (home, fantasy), Bellefair + David Libre (noir), Rubik + Heebo (sci-fi), Heebo for monospace documents. They are appended to each theme's font stacks, so Latin text keeps its original fonts. Headings drop uppercase and letter-spacing in Hebrew.
23. **RTL:** the CSS uses logical properties (inline-start/end), so the whole layout mirrors; back arrows come from the locale.
