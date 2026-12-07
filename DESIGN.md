# Whodunit for Two — Design

A co-op, two-player, one-screen murder mystery for date night. Static web app, offline PWA, no backend.

## 1. Research notes (phase 0)

Sources consulted (Dec 2026):
- Justin Alexander, *The Three Clue Rule* and *Node-Based Scenario Design* (thealexandrian.net). For every conclusion the players must reach, place **at least three clues**; a missed clue never stalls the game. Similar clues count as one. Multi-part conclusions need clues for each part. The rule is for *structural* revelations, not background colour.
- Ronald Knox's *Decalogue* (1928) and S. S. Van Dine's *Twenty Rules* (1928). The culprit must be introduced early; no undisclosed clues; no secret twins, no unknown poisons, no accident or coincidence solving the case; exactly one culprit; clues plainly stated.
- Couples' mystery boxes (Hunt A Killer, Unsolved Case Files, Cases & Clues reviews). What reviewers value: going back and forth arguing over suspects, tactile-feeling evidence worth poring over, a timeline to reconstruct, small codes and puzzles, pause-and-resume, and suggested role-splitting between the two players.

## 2. Design pillars

1. **Fair and solvable.** Each case has a case bible in `_author/` written before content. Every required deduction has ≥2 independent clue paths (target: 3, as Alexander recommends). The culprit is on stage in Chapter 1. Every red herring is cleared by in-game evidence. `npm run validate` proves the means/opportunity/motive matrix leaves exactly one suspect.
2. **Made for two.** Names in the narration, a rotating "lead detective" per chapter, "Talk it over" prompts at chapter breaks (count-to-three suspect calls, devil's-advocate prompts), and puzzles that reward two pairs of eyes (combine an item one person found with one the other found).
3. **Never stuck, never spoiled.** Three hint tiers (nudge, pointer, near-answer) keyed to the current objective. Wrong accusations give in-world feedback about *what to re-examine*, never the answer. Unlimited tries. Luck (d20) only ever adds flavour or a free hint.
4. **Tactile evidence.** Zoomable documents, a combine bench, small locks and ciphers whose codes come from clues.
5. **Each theme feels different.** A theme is a token set (CSS variables), font pair, UI chrome, SVG art kit, and an optional synthesized ambience.

## 3. Structure of a case (~60 min)

| Chapter | Length | Purpose |
|---|---|---|
| 1. The scene | ~15 min | Meet everyone (culprit included), search the scene, establish the time window. Ends with a checkpoint deduction and a twist. |
| 2. The cracks | ~20 min | New locations open; alibis tested; ciphers/locks; first red herrings collapse. Ends with a second twist. |
| 3. The truth | ~20 min | Confrontations with evidence; the "aha" contradiction; accusation opens. |
| Epilogue | ~5 min | Reconstruction annotated with clues found/missed, stats, duo rank. |

Content budget per case: 5–6 suspects, 25–35 evidence items, 6–8 locations, 3–5 combinations, 2–3 locks/ciphers, 1 central contradiction, 2–3 red herrings.

## 4. Engine model

Everything the players learn is a **key** (evidence id, fact id, or flag). Every interactive thing (search spot, interrogation topic, evidence presentation, combination, lock, objective, chapter checkpoint) has an optional `requires` expression over keys and a list of keys it `grants`. The game state is the set of keys plus UI bookkeeping. This makes the case data declarative, lets the validator simulate the whole game as a fixpoint, and lets the e2e test derive a solution walkthrough automatically.

Requirement expression: `string | { all: Req[] } | { any: Req[] }`.

## 5. Scoring and rank

Start at 1000. Hints: Cozy 0 / Classic 15·tier / Brainy 30·tier. Wrong accusation −60. Ability use is free. Bonus +10 per optional evidence found. Ranks from "Enthusiastic Amateurs" to "Legendary Duo".

## 6. Hint levels

- **Cozy:** free hints, "new" badges, locations show when fully searched, checkpoint wrong answers explain more.
- **Classic:** default; small hint cost; locations show when fully searched.
- **Brainy:** pricier hints, no completion markers.

## 7. Fantasy theme specifics

Party classes (each player picks one): Rogue (*Light Fingers* — open one lock without its code), Cleric (*Detect Lies* — highlight a contradiction between a suspect's claim and evidence you hold), Bard (*Silver Tongue* — a suspect spills a bonus line, often a hint), Wizard (*Arcane Sight* — reveal which places still hide something), Ranger (*Track* — point at the next unfound required clue). Each once per chapter. d20 skill checks appear on some search spots; success grants bonus flavour or a free hint, failure grants funny flavour. Validator enforces that skill-check rewards are never required.

## 8. Accessibility & tech

React 18 + TypeScript strict + Vite, Vitest, Playwright, ESLint. Self-hosted OFL fonts (@fontsource). All art is in-code SVG. Touch targets ≥44px, keyboard nav and visible focus, ARIA landmarks/labels, AA contrast per theme, `prefers-reduced-motion` plus an in-app toggle, text size S–XL. i18n layer: UI strings in `src/i18n/<lang>.ts`, cases tagged with language, `dir` per locale.
