import { evalReq, normalizeAnswer, reqKeys } from './req';
import type {
  CaseDef, Chapter, ClassId, Combo, Contradiction, Evidence, Fact, HintLevel, Line, Location,
  Objective, Present, Puzzle, Spot, Suspect, Topic,
} from './types';

/* ------------------------------------------------------------------ */
/* Index                                                               */
/* ------------------------------------------------------------------ */

export interface CaseIndex {
  def: CaseDef;
  evidence: Map<string, Evidence>;
  facts: Map<string, Fact>;
  suspects: Map<string, Suspect>;
  locations: Map<string, Location>;
  puzzles: Map<string, Puzzle>;
  combos: Map<string, Combo>;
  /** puzzle id -> evidence id that holds it */
  puzzleHolder: Map<string, string>;
  spotLoc: Map<string, string>;
}

const indexCache = new WeakMap<CaseDef, CaseIndex>();

export function indexCase(def: CaseDef): CaseIndex {
  const cached = indexCache.get(def);
  if (cached) return cached;
  const idx: CaseIndex = {
    def,
    evidence: new Map(def.evidence.map((e) => [e.id, e])),
    facts: new Map(def.facts.map((f) => [f.id, f])),
    suspects: new Map(def.suspects.map((s) => [s.id, s])),
    locations: new Map(def.locations.map((l) => [l.id, l])),
    puzzles: new Map(def.puzzles.map((p) => [p.id, p])),
    combos: new Map(def.combos.map((c) => [c.id, c])),
    puzzleHolder: new Map(def.evidence.filter((e) => e.puzzle).map((e) => [e.puzzle as string, e.id])),
    spotLoc: new Map(def.locations.flatMap((l) => l.spots.map((s) => [s.id, l.id] as [string, string]))),
  };
  indexCache.set(def, idx);
  return idx;
}

export const chapterKey = (n: number) => `chapter${n}`;
export const checkpointKey = (n: number) => `checkpoint${n}`;

/* ------------------------------------------------------------------ */
/* Actions (shared by UI, validator simulation and e2e walkthroughs)    */
/* ------------------------------------------------------------------ */

export type Action =
  | { type: 'spot'; loc: string; spot: string }
  | { type: 'topic'; suspect: string; topic: string }
  | { type: 'present'; suspect: string; evidence: string; entry?: number }
  | { type: 'combo'; combo: string }
  | { type: 'puzzle'; puzzle: string }
  | { type: 'checkpoint'; chapter: number };

export function actionId(a: Action): string {
  switch (a.type) {
    case 'spot': return `spot:${a.spot}`;
    case 'topic': return `topic:${a.suspect}:${a.topic}`;
    case 'present': return presentId(a.suspect, a.evidence, a.entry ?? 0);
    case 'combo': return `combo:${a.combo}`;
    case 'puzzle': return `puzzle:${a.puzzle}`;
    case 'checkpoint': return `checkpoint:${a.chapter}`;
  }
}

export function locationOpen(loc: Location, has: (k: string) => boolean) {
  return evalReq(loc.requires, has);
}
export function spotOpen(loc: Location, spot: Spot, has: (k: string) => boolean) {
  return locationOpen(loc, has) && evalReq(spot.requires, has);
}
export function suspectVisible(s: Suspect, has: (k: string) => boolean) {
  return evalReq(s.requires, has);
}
export function topicOpen(s: Suspect, t: Topic, has: (k: string) => boolean) {
  return suspectVisible(s, has) && evalReq(t.requires, has);
}
export function presentReaction(s: Suspect, evidenceId: string, has: (k: string) => boolean): Present | undefined {
  return s.presents.find((p) => p.evidence === evidenceId && evalReq(p.requires, has));
}
/** Index (among this suspect's entries for that evidence) of the reaction the game would play now, or -1. */
export function presentEntry(s: Suspect, evidenceId: string, has: (k: string) => boolean): number {
  const list = s.presents.filter((p) => p.evidence === evidenceId);
  return list.findIndex((p) => evalReq(p.requires, has));
}
/** Done-id of a present reaction. Entry 0 keeps the short id; later (conditional) entries are distinct actions. */
export function presentId(suspectId: string, evidenceId: string, entry: number) {
  return entry > 0 ? `present:${suspectId}:${evidenceId}#${entry}` : `present:${suspectId}:${evidenceId}`;
}
export function comboFor(def: CaseDef, a: string, b: string, has: (k: string) => boolean): Combo | undefined {
  return def.combos.find(
    (c) => ((c.a === a && c.b === b) || (c.a === b && c.b === a)) && evalReq(c.requires, has),
  );
}
export function puzzleOpen(idx: CaseIndex, p: Puzzle, has: (k: string) => boolean) {
  const holder = idx.puzzleHolder.get(p.id);
  return (holder ? has(holder) : true) && evalReq(p.requires, has);
}

export function objectivesDone(ch: Chapter, has: (k: string) => boolean) {
  return ch.objectives.every((o) => evalReq(o.requires, has));
}

export interface ActionInfo {
  action: Action;
  grants: string[];
}

/** All actions currently possible (ignoring whether they were already done). */
export function listActions(def: CaseDef, has: (k: string) => boolean): ActionInfo[] {
  const idx = indexCase(def);
  const out: ActionInfo[] = [];
  for (const loc of def.locations) {
    if (!locationOpen(loc, has)) continue;
    for (const spot of loc.spots) {
      if (evalReq(spot.requires, has)) out.push({ action: { type: 'spot', loc: loc.id, spot: spot.id }, grants: spot.grants ?? [] });
    }
  }
  for (const s of def.suspects) {
    if (!suspectVisible(s, has)) continue;
    for (const t of s.topics) {
      if (evalReq(t.requires, has)) out.push({ action: { type: 'topic', suspect: s.id, topic: t.id }, grants: t.grants ?? [] });
    }
    const seenEv = new Set<string>();
    for (const p of s.presents) {
      if (seenEv.has(p.evidence) || !has(p.evidence)) continue;
      seenEv.add(p.evidence);
      // Only the reaction the game would actually play (first matching entry) is available.
      const entry = presentEntry(s, p.evidence, has);
      if (entry < 0) continue;
      const r = s.presents.filter((x) => x.evidence === p.evidence)[entry];
      out.push({ action: { type: 'present', suspect: s.id, evidence: p.evidence, entry }, grants: r.grants ?? [] });
    }
  }
  for (const c of def.combos) {
    if (has(c.a) && has(c.b) && evalReq(c.requires, has)) out.push({ action: { type: 'combo', combo: c.id }, grants: c.grants });
  }
  for (const p of def.puzzles) {
    if (puzzleOpen(idx, p, has)) out.push({ action: { type: 'puzzle', puzzle: p.id }, grants: p.grants });
  }
  for (const ch of def.chapters) {
    if (ch.n === 3) continue;
    if (has(chapterKey(ch.n)) && objectivesDone(ch, has) && ch.checkpoint) {
      out.push({ action: { type: 'checkpoint', chapter: ch.n }, grants: [checkpointKey(ch.n)] });
    }
  }
  return out;
}

/** Chapter n is complete once its objectives are met and its checkpoint (if any) answered. */
export function chapterComplete(ch: Chapter, has: (k: string) => boolean) {
  return objectivesDone(ch, has) && (!ch.checkpoint || has(checkpointKey(ch.n)));
}

/**
 * Simulate the whole game to a fixpoint: performs every available action
 * (puzzles solved, checkpoints answered correctly) until nothing new appears.
 * Returns keys in the order found and the actions taken in that order.
 */
export function simulate(def: CaseDef, opts: { exclude?: Set<string>; stopAtChapter?: number } = {}) {
  const keys = new Set<string>([chapterKey(1), ...def.startKeys]);
  const order: string[] = [...keys];
  const taken: ActionInfo[] = [];
  const doneIds = new Set<string>();
  const has = (k: string) => keys.has(k);
  const exclude = opts.exclude ?? new Set<string>();
  let progress = true;
  while (progress) {
    progress = false;
    // Advance chapters first.
    for (const ch of def.chapters) {
      if (ch.n < 3 && has(chapterKey(ch.n)) && !has(chapterKey(ch.n + 1)) && chapterComplete(ch, has)) {
        if (opts.stopAtChapter && ch.n + 1 > opts.stopAtChapter) continue;
        keys.add(chapterKey(ch.n + 1));
        order.push(chapterKey(ch.n + 1));
        progress = true;
      }
    }
    for (const info of listActions(def, has)) {
      const id = actionId(info.action);
      if (doneIds.has(id)) continue;
      doneIds.add(id);
      taken.push(info);
      for (const g of info.grants) {
        if (exclude.has(g)) continue;
        if (!keys.has(g)) {
          keys.add(g);
          order.push(g);
          progress = true;
        }
      }
    }
  }
  return { keys, order, taken };
}

/* ------------------------------------------------------------------ */
/* Game state                                                          */
/* ------------------------------------------------------------------ */

export type Phase = 'classes' | 'intro' | 'cast' | 'hub' | 'break' | 'epilogue';

export interface GameState {
  v: 1;
  caseId: string;
  players: [string, string];
  hintLevel: HintLevel;
  classes: [ClassId, ClassId] | null;
  /** Keys in discovery order. */
  keys: string[];
  seen: string[];
  done: string[];
  chapter: 1 | 2 | 3;
  phase: Phase;
  /** hint target id -> highest tier revealed (1..3) */
  hints: Record<string, number>;
  hintCost: number;
  freeHints: number;
  /** `${playerIndex}:${chapter}` */
  abilities: string[];
  noticed: string[];
  rolls: Record<string, number>;
  wrongAccusations: number;
  wrongCheckpoints: number;
  notes: string;
  solved: boolean;
  playMs: number;
  startedAt: number;
  updatedAt: number;
}

export function newGame(def: CaseDef, players: [string, string], hintLevel: HintLevel, classes: [ClassId, ClassId] | null): GameState {
  const now = Date.now();
  return {
    v: 1,
    caseId: def.id,
    players,
    hintLevel,
    classes,
    keys: [chapterKey(1), ...def.startKeys],
    seen: [],
    done: [],
    chapter: 1,
    phase: def.partyClasses && !classes ? 'classes' : 'intro',
    hints: {},
    hintCost: 0,
    freeHints: 0,
    abilities: [],
    noticed: [],
    rolls: {},
    wrongAccusations: 0,
    wrongCheckpoints: 0,
    notes: '',
    solved: false,
    playMs: 0,
    startedAt: now,
    updatedAt: now,
  };
}

export function hasFn(state: GameState) {
  const set = new Set(state.keys);
  return (k: string) => set.has(k);
}

export interface Outcome {
  state: GameState;
  newKeys: string[];
  lines?: Line[];
  text?: string;
  ok?: boolean;
}

function grant(state: GameState, keys: string[] | undefined): { state: GameState; newKeys: string[] } {
  if (!keys || keys.length === 0) return { state, newKeys: [] };
  const set = new Set(state.keys);
  const newKeys = keys.filter((k) => !set.has(k));
  if (newKeys.length === 0) return { state, newKeys };
  return { state: { ...state, keys: [...state.keys, ...newKeys] }, newKeys };
}

function markDone(state: GameState, id: string): GameState {
  return state.done.includes(id) ? state : { ...state, done: [...state.done, id] };
}

/** After any grant: check chapter completion and switch to the break screen. */
export function advance(def: CaseDef, state: GameState): GameState {
  const has = hasFn(state);
  const ch = def.chapters[state.chapter - 1];
  if (state.chapter < 3 && state.phase === 'hub' && chapterComplete(ch, has)) {
    const next = (state.chapter + 1) as 2 | 3;
    const g = grant(state, [chapterKey(next)]);
    return { ...g.state, phase: 'break' };
  }
  return state;
}

export function doSpot(def: CaseDef, state: GameState, locId: string, spotId: string): Outcome {
  const idx = indexCase(def);
  const loc = idx.locations.get(locId);
  const spot = loc?.spots.find((s) => s.id === spotId);
  const has = hasFn(state);
  if (!loc || !spot || !spotOpen(loc, spot, has)) return { state, newKeys: [], ok: false };
  const g = grant(markDone(state, `spot:${spot.id}`), spot.grants);
  return { state: advance(def, g.state), newKeys: g.newKeys, text: spot.text, ok: true };
}

export function doTopic(def: CaseDef, state: GameState, suspectId: string, topicId: string): Outcome {
  const s = indexCase(def).suspects.get(suspectId);
  const t = s?.topics.find((x) => x.id === topicId);
  const has = hasFn(state);
  if (!s || !t || !topicOpen(s, t, has)) return { state, newKeys: [], ok: false };
  const g = grant(markDone(state, `topic:${s.id}:${t.id}`), t.grants);
  return { state: advance(def, g.state), newKeys: g.newKeys, lines: t.lines, ok: true };
}

function hashStr(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function doPresent(def: CaseDef, state: GameState, suspectId: string, evidenceId: string): Outcome {
  const s = indexCase(def).suspects.get(suspectId);
  const has = hasFn(state);
  if (!s || !has(evidenceId)) return { state, newKeys: [], ok: false };
  const r = presentReaction(s, evidenceId, has);
  if (!r) {
    const line = s.shrug[hashStr(suspectId + evidenceId) % s.shrug.length] ?? '...';
    return { state, newKeys: [], lines: [line], ok: false };
  }
  const g = grant(markDone(state, presentId(s.id, evidenceId, presentEntry(s, evidenceId, has))), r.grants);
  return { state: advance(def, g.state), newKeys: g.newKeys, lines: r.lines, ok: true };
}

export function doCombine(def: CaseDef, state: GameState, a: string, b: string): Outcome {
  const has = hasFn(state);
  if (!has(a) || !has(b) || a === b) return { state, newKeys: [], ok: false };
  const c = comboFor(def, a, b, has);
  if (!c) return { state, newKeys: [], ok: false };
  const g = grant(markDone(state, `combo:${c.id}`), c.grants);
  return { state: advance(def, g.state), newKeys: g.newKeys, text: c.text, ok: true };
}

export function doPuzzle(def: CaseDef, state: GameState, puzzleId: string, answer: string, byAbility = false): Outcome {
  const idx = indexCase(def);
  const p = idx.puzzles.get(puzzleId);
  const has = hasFn(state);
  if (!p || !puzzleOpen(idx, p, has)) return { state, newKeys: [], ok: false };
  const ok = byAbility || p.answers.some((a) => normalizeAnswer(a) === normalizeAnswer(answer));
  if (!ok) return { state, newKeys: [], text: p.failure, ok: false };
  const g = grant(markDone(state, `puzzle:${p.id}`), p.grants);
  return { state: advance(def, g.state), newKeys: g.newKeys, text: p.success, ok: true };
}

export function doCheckpoint(def: CaseDef, state: GameState, optionId: string): Outcome {
  const ch = def.chapters[state.chapter - 1];
  const cp = ch.checkpoint;
  if (!cp || !objectivesDone(ch, hasFn(state))) return { state, newKeys: [], ok: false };
  if (optionId !== cp.correct) {
    return {
      state: { ...state, wrongCheckpoints: state.wrongCheckpoints + 1 },
      newKeys: [],
      text: cp.wrong[optionId] ?? cp.wrong.default ?? '',
      ok: false,
    };
  }
  const g = grant(state, [checkpointKey(ch.n)]);
  return { state: advance(def, g.state), newKeys: g.newKeys, text: cp.success, ok: true };
}

/** Move from the chapter-break screen into the next chapter. */
export function beginNextChapter(state: GameState): GameState {
  if (state.phase !== 'break') return state;
  return { ...state, chapter: Math.min(3, state.chapter + 1) as 1 | 2 | 3, phase: 'hub' };
}

/* ------------------------------------------------------------------ */
/* Accusation                                                          */
/* ------------------------------------------------------------------ */

export interface AccuseResult {
  state: GameState;
  correct: boolean;
  feedback: string;
}

export function accusationOpen(state: GameState) {
  return state.chapter === 3 && state.phase === 'hub';
}

export function doAccuse(def: CaseDef, state: GameState, culprit: string, method: string, motive: string): AccuseResult {
  const sol = def.accusation.solution;
  const a = def.accusation;
  if (culprit === sol.culprit && method === sol.method && motive === sol.motive) {
    return { state: { ...state, solved: true, phase: 'epilogue' }, correct: true, feedback: a.success };
  }
  let feedback: string;
  if (culprit !== sol.culprit) feedback = a.wrongCulprit[culprit] ?? a.wrongCulprit.default;
  else if (method !== sol.method) feedback = a.wrongMethod[method] ?? a.wrongMethod.default;
  else feedback = a.wrongMotive[motive] ?? a.wrongMotive.default;
  return { state: { ...state, wrongAccusations: state.wrongAccusations + 1 }, correct: false, feedback };
}

/* ------------------------------------------------------------------ */
/* Hints & scoring                                                     */
/* ------------------------------------------------------------------ */

export type HintTarget =
  | { kind: 'objective'; id: string; label: string; hints: [string, string, string] }
  | { kind: 'checkpoint'; id: string; label: string; hints: [string, string, string] }
  | { kind: 'accusation'; id: string; label: string; hints: [string, string, string] };

export function currentHintTargets(def: CaseDef, state: GameState): HintTarget[] {
  const has = hasFn(state);
  const ch = def.chapters[state.chapter - 1];
  const open = ch.objectives.filter((o) => !evalReq(o.requires, has));
  if (open.length) return open.map((o) => ({ kind: 'objective', id: o.id, label: o.label, hints: o.hints }));
  if (ch.checkpoint && state.chapter < 3 && !has(checkpointKey(ch.n))) {
    return [{ kind: 'checkpoint', id: `checkpoint${ch.n}`, label: ch.checkpoint.question, hints: ch.checkpoint.hints }];
  }
  if (state.chapter === 3) return [{ kind: 'accusation', id: 'accusation', label: 'accusation', hints: def.accusation.hints }];
  return [];
}

export function hintTierCost(level: HintLevel, tier: number) {
  if (level === 'cozy') return 0;
  return (level === 'brainy' ? 25 : 10) * tier;
}

export function takeHint(state: GameState, targetId: string): GameState {
  const cur = state.hints[targetId] ?? 0;
  if (cur >= 3) return state;
  const tier = cur + 1;
  let cost = hintTierCost(state.hintLevel, tier);
  let freeHints = state.freeHints;
  if (cost > 0 && freeHints > 0) {
    freeHints -= 1;
    cost = 0;
  }
  return { ...state, hints: { ...state.hints, [targetId]: tier }, hintCost: state.hintCost + cost, freeHints };
}

export function objectiveStatus(ch: Chapter, state: GameState): { o: Objective; done: boolean }[] {
  const has = hasFn(state);
  return ch.objectives.map((o) => ({ o, done: evalReq(o.requires, has) }));
}

export interface Score {
  score: number;
  found: number;
  total: number;
  optionalFound: number;
  rank: string;
  rankIndex: number;
}

export const RANKS = ['rank0', 'rank1', 'rank2', 'rank3', 'rank4'] as const;

export function computeScore(def: CaseDef, state: GameState): Score {
  const has = hasFn(state);
  const total = def.evidence.filter((e) => !e.bonus).length;
  const found = def.evidence.filter((e) => !e.bonus && has(e.id)).length;
  const optionalFound = def.evidence.filter((e) => e.optional && has(e.id)).length;
  const raw = 1000 - state.hintCost - 60 * state.wrongAccusations - 15 * state.wrongCheckpoints + 10 * optionalFound;
  const score = Math.max(0, Math.round(raw));
  const rankIndex = score >= 1000 ? 4 : score >= 900 ? 3 : score >= 750 ? 2 : score >= 550 ? 1 : 0;
  return { score, found, total, optionalFound, rank: RANKS[rankIndex], rankIndex };
}

/* ------------------------------------------------------------------ */
/* Class abilities (fantasy)                                           */
/* ------------------------------------------------------------------ */

export function abilityKey(player: 0 | 1, chapter: number) {
  return `${player}:${chapter}`;
}
export function abilityReady(state: GameState, player: 0 | 1) {
  return !state.abilities.includes(abilityKey(player, state.chapter));
}
export function spendAbility(state: GameState, player: 0 | 1): GameState {
  return { ...state, abilities: [...state.abilities, abilityKey(player, state.chapter)] };
}

/** Cleric: find a contradiction the players can now see. */
export function detectLies(def: CaseDef, state: GameState): { c: Contradiction; full: boolean } | undefined {
  const has = hasFn(state);
  const fresh = def.contradictions.filter((c) => has(c.claim) && !state.noticed.includes(c.id));
  const full = fresh.find((c) => evalReq(c.disprovedBy, has));
  if (full) return { c: full, full: true };
  const partial = fresh[0];
  return partial ? { c: partial, full: false } : undefined;
}

/** Wizard: locations that still hide something new. */
export function arcaneSight(def: CaseDef, state: GameState): Location[] {
  const has = hasFn(state);
  return def.locations.filter(
    (l) => locationOpen(l, has) && l.spots.some((s) => evalReq(s.requires, has) && (s.grants ?? []).some((g) => !has(g))),
  );
}

/** Ranger: where the next needed clue for the current objectives can be found. */
export function track(def: CaseDef, state: GameState): ActionInfo | undefined {
  const has = hasFn(state);
  const ch = def.chapters[state.chapter - 1];
  const wanted = new Set<string>();
  ch.objectives.filter((o) => !evalReq(o.requires, has)).forEach((o) => reqKeys(o.requires, wanted));
  const actions = listActions(def, has).filter((a) => a.action.type !== 'checkpoint' && a.grants.some((g) => !has(g)));
  return actions.find((a) => a.grants.some((g) => wanted.has(g) && !has(g))) ?? actions[0];
}

/* ------------------------------------------------------------------ */
/* Text helpers                                                        */
/* ------------------------------------------------------------------ */

export function leadIndex(state: GameState): 0 | 1 {
  return ((state.chapter - 1) % 2) as 0 | 1;
}

export function fmt(text: string, state: Pick<GameState, 'players' | 'chapter'>): string {
  const lead = (state.chapter - 1) % 2;
  return text
    .replace(/\{p1\}/g, state.players[0])
    .replace(/\{p2\}/g, state.players[1])
    .replace(/\{lead\}/g, state.players[lead])
    .replace(/\{partner\}/g, state.players[1 - lead]);
}

export function keyLabel(idx: CaseIndex, key: string): { kind: 'evidence' | 'fact' | 'flag'; label: string } {
  const e = idx.evidence.get(key);
  if (e) return { kind: 'evidence', label: e.name };
  const f = idx.facts.get(key);
  if (f) return { kind: 'fact', label: f.text };
  return { kind: 'flag', label: key };
}
