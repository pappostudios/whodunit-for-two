# Case format

A case is a TypeScript module exporting a `CaseDef` (see `src/engine/types.ts`). Content is data; the engine never contains case-specific code.

```
src/cases/<case-id>/meta.ts   # CaseMeta: id, lang, theme, title, tagline, duration, difficulty, blurb
src/cases/<case-id>/case.ts   # export default CaseDef (spreads meta)
src/cases/index.ts            # registry: add { meta, load: () => import('./<id>/case') }
_author/<case-id>.md          # case bible (truth, clue map, red herrings) — never shipped
```

## The key model

Everything players can learn is a **key**: an evidence id, a fact id, or a declared flag. Chapter keys `chapter1..3` and checkpoint keys `checkpoint1..2` are built in. `chapter1` is held from the start.

A requirement (`Req`) is `"key" | { all: Req[] } | { any: Req[] }`. Requirements are monotonic: once held, a key is never lost.

| Thing | Becomes available when | Grants |
|---|---|---|
| `Location` | `requires` | — |
| `Spot` (search point in a location) | location open + `requires` | `grants` |
| `Suspect` | `requires` (culprit must have none) | — |
| `Topic` (question) | suspect visible + `requires` | `grants` |
| `Present` (show evidence to suspect) | evidence held + `requires` | `grants` |
| `Combo` (combine evidence a + b) | both held + `requires` | `grants` |
| `Puzzle` (code lock on an evidence item) | holder evidence held + `requires` | `grants` |
| `Objective` | — | completes when `requires` holds |
| `Checkpoint` (chapter 1–2 deduction) | all objectives done | `checkpointN`, then `chapterN+1` |

**Several reactions to the same evidence.** A suspect may list more than one `Present` entry for the same evidence. The game plays the *first* entry whose `requires` holds, so put conditional entries (e.g. `requires: 'chapter3'`) **before** the unconditional fallback. Each entry is its own action: a conditional reaction that unlocks later can still be triggered after the fallback was seen.

**Locked evidence.** An item with `puzzle` shows `description`/`document`/`short` while locked and `revealed.description`/`revealed.document`/`revealed.short` once solved.

## Text

- `{p1}`, `{p2}` = player names; `{lead}` / `{partner}` = this chapter's lead detective and the other one.
- `*italic*`, `**bold**`, blank line = new paragraph, single newline = line break.
- Dialogue `Line` = plain string (spoken by the questioned suspect) or `[speaker, text]` where speaker is `'s'`, `'n'` (narrator), `'lead'`, `'partner'`, `'p1'`, `'p2'` or another suspect id.

## Facts

`kind`: `clue` (established), `claim` (someone's statement — set `false: true` if it is a lie or mistake), `story`.
Optional `time: { start, end? }` in minutes after midnight (values ≥1440 are after midnight), `place` (use the same ids as `truth[].where`), `who` (suspect ids or `victim`), `about` (suspect ids for filtering). Timed facts appear on the timeline board; claims render dashed.

## Contradictions

`{ claim, disprovedBy, text, grants? }`. Every `false` claim needs one. Used by the notebook's "Exposed lies" tab and the Cleric's *Detect Lies*. A contradiction counts as exposed once its `grants` are all held (typically granted by a `Present` confrontation).

## Fantasy extras

`partyClasses: true` enables party classes and d20 checks. A `Spot.check` (`skill`, `dc`, `success`, `failure`, `grantsOnSuccess`) can only grant keys marked `bonus: true` (or flags starting with `hint:`). Suspects may have `silver: [ch1, ch2, ch3]` lines for the Bard.

## Validator logic (`logic`, `redHerrings`, `truth`)

- `logic[suspectId] = { means?, opportunity?, motive? }`, each `{ established?: Req[], cleared?: Req[] }`. Each array entry is one independent *clue path*.
  - A suspect is eliminated if any `cleared` path holds.
  - The culprit must have ≥2 satisfiable `established` paths for each of means/opportunity/motive, with no single key common to all paths.
  - Every other suspect needs ≥2 satisfiable clearing paths with no single shared key.
- `redHerrings[]`: `resolvedBy` paths (≥1 required, ≥2 recommended).
- `truth[]`: the real timeline `{ t, end?, who, where, what }` in order. Nobody may be in two places at once; non-false facts must agree with it.

## `npm run validate` checks

unique ids · every reference resolves · unlock graph acyclic · every evidence/fact/location/spot/topic/present/combo reachable · chapter 3 reachable · luck never gates (bonus keys unrequired) · truth timeline consistent · every false claim exposable · exactly one suspect left standing and it is the solution · culprit dimensions doubly supported · **robustness**: removing any single non-gate clue still leaves a unique solution · 5–6 suspects, 25–35 evidence. Output is spoiler-free (counts only); run `npx tsx scripts/validate.ts --spoilers` to see which suspect ids are left standing and which clue keys gate progress.

## Adding a case

1. Write `_author/<id>.md` first: truth timeline, culprit/method/motive, clue map with ≥2 paths per deduction, red herrings and how each is cleared.
2. Create `meta.ts` + `case.ts`, register in `src/cases/index.ts`.
3. `npm run validate` until clean; `npm test`; `npm run e2e` (the e2e test derives a walkthrough from your data automatically).
4. Want it in another language? See "Translations" below.

Note: `_author/` is git-ignored (it holds the solutions), so keep your own backup of the bibles.

## Translations

A case is written once, in `meta.lang`. Other languages are **overlays**: flat JSON files that map a *path* to translated text, so ids, requirements and logic can never drift between languages and the validator's guarantees carry over.

```
src/cases/<folder>/he/meta.json       title, tagline, blurb (home card; loaded eagerly)
src/cases/<folder>/he/story.json      intro, victim, chapters, accusation, epilogue
src/cases/<folder>/he/places.json     locations, spots, combos, puzzles, contradictions
src/cases/<folder>/he/evidence.json   evidence and facts
src/cases/<folder>/he/suspects.json   suspects, topics, presents
src/cases/<folder>/he/answers.json    { "<puzzle-id>": ["extra accepted answer", …] }
src/cases/<folder>/he.ts              merges the files above
```

Paths address arrays of objects by `id` and other arrays by index, for example `evidence[ledger].description`, `suspects[tamsin].topics[t-bell].lines[2]`, `accusation.wrongCulprit.roderick`. Only player-visible text is translatable (see `src/i18n/caseText.ts`).

1. `npm run i18n:extract` writes the English source for every translatable case to `qa/i18n/<case-id>/*.en.json` (git-ignored).
2. Copy each chunk to `src/cases/<folder>/<lang>/` and translate the values. Keep `{p1}`/`{p2}`/`{lead}`/`{partner}`, `**bold**`, `*italic*` and `
`.
3. Text puzzles (ciphers, passphrases) must be re-made in the new language; add the new answers to `answers.json` (the original answers keep working).
4. Register it in `src/cases/index.ts` under `translations: { <lang>: { meta, load } }`.
5. `npm run validate` also runs `scripts/i18n.ts check`: every path translated, no stale paths, placeholders intact, and the translated case passes the fair-play validator. `npm run e2e` plays every translation end to end.

New UI language: add `src/i18n/<lang>.ts` (typed against `en.ts`, so a missing key is a compile error) and register it in `LOCALES` with its text direction. Right-to-left works out of the box: the CSS uses logical properties. Add a font with that script to each theme's font stacks in `themes.css`.
