# Good morning! Whodunit for Two is ready

## New this morning: עברית (Hebrew)

The whole game now plays in Hebrew: every screen, all three cases, right-to-left layout and Hebrew fonts for each theme.

- **Switch language:** tap **עברית** / **English** at the top of the home screen (also in Settings). A phone set to Hebrew opens in Hebrew. You can switch mid-game; progress is kept.
- **Name in Hebrew:** „בלשים בשניים”. **Case titles:** „רצח בליל הפנסים”, „אור ירח על המרידיאן”, „שעת הזוהר בטבעת הלקיון”.
- **Puzzles:** the word puzzles (a cipher, a telegraph code, a passcode) were re-made to work in Hebrew. The English answers are still accepted.
- **Checked:** `npm run validate` now also checks every translation for completeness and re-runs the fair-play checker on each Hebrew case. The browser tests play every case through in Hebrew on phone and laptop sizes, plus accessibility checks in Hebrew. Each case was proofread in Hebrew against the English, clue by clue.
- **Live:** pushed to GitHub, so the live site updates within a couple of minutes.

## Play it (one line)

```
npm ci && npm run play
```

It builds the game, serves it on your Wi‑Fi and prints the address. Open that address on the phone, tablet or laptop you'll share (or on both phones). After the first visit it works offline and can be installed with "Add to Home Screen".

**Live:** https://pappostudios.github.io/whodunit-for-two/ (GitHub Pages; every push to `main` redeploys it, see [DEPLOY.md](DEPLOY.md)).

## What's in the box

Three ~60‑minute cases, each with its own look, art and optional ambient sound (off by default):

| Theme | Case | Tagline |
|---|---|---|
| High fantasy | **Murder on Lantern Night** | A festival inn, a snowed-in village, and a thousand lanterns over the snow. |
| 1920s noir | **Moonlight on the Meridian** | A sleeper train, a rainy night, and a famous man who never reached the seaside. |
| Cozy sci‑fi | **Aurora Hour on Halcyon Ring** | A tiny space station, a tea-time tragedy, and a sky that keeps perfect time. |

Every case has 3 chapters with a case conference between them, 6 suspects, 27–32 evidence items, documents to read and zoom, items to combine, two codes to crack, question menus and "present evidence", an auto-filled notebook (clues, statements, timeline, exposed lies, your own notes), three-tier hints and a final who/how/why accusation. The epilogue rebuilds the night and shows which clues you found or missed, with stats and a duo rank. The fantasy case adds party classes (Rogue, Cleric, Bard, Wizard, Ranger) with once-per-chapter powers and d20 rolls that only ever give bonus flavour.

Pick a hint style at the start: **Cozy** (free hints), **Classic** (hints cost points) or **Brainy** (pricier hints, no markers). Progress saves automatically, and the home screen lets you continue or start fresh.

## How it was checked

- `npm run validate`: a fair-play checker confirms, for every case, that all references resolve, nothing unlocks in a loop, every clue is reachable, the timeline is consistent, each key deduction has at least two independent clue paths, every red herring can be cleared, no dice roll gates a required clue, and exactly one suspect fits all the clues.
- Unit tests (Vitest) and browser tests (Playwright) on a phone size (390×844) and a laptop size (1280×800): a full playthrough of every case including a wrong accusation, save and resume, offline play after the first visit, and an automated accessibility audit (WCAG 2.1 AA rules) of the main screens. All pass with no console errors.
- Blind playtests: one AI playtester per case played only through the screen, with no access to the solutions. All three solved their case and none found a second plausible culprit.
- Adversarial reviews (one per case), a proofreading and tone pass, and a screenshot-based UX pass. Their findings were fixed.

## Known limitations

- Two-phone play means two independent copies of the game: progress isn't synced between devices.
- English and Hebrew. The Hebrew was translated and proofread by AI, so a native read-through may still find a clumsy line here and there; puns that don't survive translation were replaced with Hebrew ones.
- Hebrew addresses the two of you in the plural and avoids gendered words next to your names; the fantasy class names use the usual masculine form (נוכל, כוהן, פייטן, קוסם, סייר).
- The blind playtesters found the cases fair but on the easy side for "Tricky": attentive players will often have a strong suspect before chapter 3. The final accusation still needs all three parts right.
- A wrong accusation tells you which part (who, how or why) was off first, so trial and error is possible. It costs points instead of being blocked.
- The play-time counter only counts time when someone has touched the game in the last few minutes.
- The stretch rom-com case was not built.

## Add your own case

Cases are plain TypeScript data. Read [CASE_FORMAT.md](CASE_FORMAT.md), copy a case folder under `src/cases/`, register it in `src/cases/index.ts`, and run `npm run validate` until it says `[ok]`. Then `npm run e2e` plays it end to end automatically.

Other files worth a look: [README.md](README.md), [DESIGN.md](DESIGN.md), [DECISIONS.md](DECISIONS.md), [PROGRESS.md](PROGRESS.md).
**Spoiler warning:** the `_author/` folder holds the solutions. Don't open it before you play.
