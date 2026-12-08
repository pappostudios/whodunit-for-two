/**
 * Case data model. See CASE_FORMAT.md for authoring documentation.
 *
 * Everything the players learn is a *key* (an evidence id, a fact id, or a flag).
 * Interactive things carry an optional `requires` expression and a `grants` list.
 */

export type Req = string | { all: Req[] } | { any: Req[] };

export type ThemeId = 'fantasy' | 'noir' | 'scifi' | 'sample';

/** Speakers in a dialogue line. 's' = the suspect being questioned, 'n' = narrator,
 * 'lead'/'partner' = the players (current lead detective / the other one),
 * 'p1'/'p2' = a specific player, or another suspect id. */
export type Speaker = 's' | 'n' | 'lead' | 'partner' | 'p1' | 'p2' | string;
/** A plain string is spoken by the default speaker of the context. */
export type Line = string | [Speaker, string];

export type IconName =
  | 'letter' | 'scroll' | 'key' | 'vial' | 'coin' | 'book' | 'ring' | 'dagger' | 'map'
  | 'candle' | 'feather' | 'glove' | 'footprint' | 'cup' | 'bottle' | 'note' | 'photo'
  | 'ticket' | 'chip' | 'datapad' | 'badge' | 'flower' | 'cloth' | 'clock' | 'box'
  | 'gem' | 'rope' | 'ledger' | 'lens' | 'mushroom' | 'boot' | 'music' | 'wrench' | 'tray'
  | 'seal' | 'leaf' | 'shard' | 'button' | 'thread' | 'pen' | 'plate' | 'card';

export type DocStyle =
  | 'letter' | 'ledger' | 'note' | 'scroll' | 'telegram' | 'receipt' | 'terminal'
  | 'newspaper' | 'map' | 'log' | 'menu' | 'card';

export interface DocumentSpec {
  title?: string;
  body: string; // \n line breaks; **bold**, *italic*
  style: DocStyle;
  signature?: string;
}

export interface Evidence {
  id: string;
  name: string;
  icon: IconName;
  /** One line shown in lists. */
  short: string;
  /** Full description shown when inspected. */
  description: string;
  document?: DocumentSpec;
  /** If set, the item is locked until this puzzle is solved; `revealed` is shown afterwards. */
  puzzle?: string;
  revealed?: { description: string; document?: DocumentSpec; /** Replaces `short` once unlocked. */ short?: string };
  /** Optional evidence is never needed for the solution (bonus points). */
  optional?: boolean;
  /** Evidence that is purely a skill-check reward. Must never be required by anything. */
  bonus?: boolean;
}

export interface FactTime {
  /** Minutes after midnight of the case day (may exceed 1440 for after midnight). */
  start: number;
  end?: number;
}

export interface Fact {
  id: string;
  text: string;
  /** clue = established by evidence; claim = someone's statement (may be false); story = narrative. */
  kind: 'clue' | 'claim' | 'story';
  about?: string[]; // suspect ids
  time?: FactTime;
  place?: string; // location id or free label
  who?: string[]; // persons present (suspect ids or 'victim')
  /** For claims: true if the claim is a lie or mistake. Validator requires a contradiction to expose it. */
  false?: boolean;
  bonus?: boolean;
}

export interface SkillCheck {
  skill: string; // e.g. "Perception"
  dc: number;
  success: string;
  failure: string;
  /** Keys granted on success. Must all be bonus items/facts or hint flags. */
  grantsOnSuccess?: string[];
}

export interface Spot {
  id: string;
  label: string;
  requires?: Req;
  text: string;
  grants?: string[];
  check?: SkillCheck;
}

export type SceneKind = string;

export interface Location {
  id: string;
  name: string;
  short: string;
  description: string;
  scene: SceneKind;
  requires?: Req;
  /** Shown on a locked location card. */
  lockedText?: string;
  spots: Spot[];
}

export interface PortraitSpec {
  skin: string;
  hair: string;
  hairStyle: 'short' | 'long' | 'bun' | 'bald' | 'curly' | 'braid' | 'mohawk' | 'bob' | 'wavy' | 'hood';
  outfit: string;
  accent: string;
  hat?: 'none' | 'wizard' | 'top' | 'cloche' | 'cap' | 'crown' | 'hood' | 'fedora' | 'headset' | 'helmet' | 'circlet' | 'beret';
  beard?: boolean;
  mustache?: boolean;
  glasses?: boolean;
  ears?: 'round' | 'pointed' | 'long';
  extra?: 'monocle' | 'scar' | 'freckles' | 'earring' | 'visor' | 'antenna' | 'pearls' | 'eyepatch' | 'tattoo' | 'none';
  expression?: 'smile' | 'neutral' | 'smirk' | 'worried' | 'stern';
}

export interface Topic {
  id: string;
  label: string;
  requires?: Req;
  lines: Line[];
  grants?: string[];
}

export interface Present {
  evidence: string;
  requires?: Req;
  lines: Line[];
  grants?: string[];
}

export interface Suspect {
  id: string;
  name: string;
  role: string;
  portrait: PortraitSpec;
  /** One-line vibe shown on the cast card. */
  tagline: string;
  bio: string;
  /** Hidden from the cast until this is satisfied. Culprits must not use this. */
  requires?: Req;
  topics: Topic[];
  presents: Present[];
  /** Lines used when presenting an item that has no special reaction. */
  shrug: string[];
  /** Bard "Silver Tongue": one bonus line per chapter (index = chapter-1). */
  silver?: string[];
  /** Not a suspect (helper NPC, e.g. the constable). Excluded from accusation. */
  npc?: boolean;
}

export interface Combo {
  id: string;
  a: string;
  b: string;
  requires?: Req;
  title: string;
  text: string;
  grants: string[];
}

export interface Puzzle {
  id: string;
  title: string;
  prompt: string;
  /** Accepted answers; compared case/space/punctuation-insensitively. */
  answers: string[];
  input: 'numeric' | 'text';
  length?: number;
  requires?: Req;
  grants: string[];
  success: string;
  failure: string;
  hints: [string, string, string];
}

export interface Contradiction {
  id: string;
  claim: string; // fact id of a claim
  disprovedBy: Req;
  text: string;
  grants?: string[];
}

export interface Objective {
  id: string;
  label: string;
  requires: Req;
  hints: [string, string, string];
}

export interface Choice {
  id: string;
  label: string;
}

export interface Checkpoint {
  question: string;
  options: Choice[];
  correct: string;
  /** Feedback per wrong option id; `default` used otherwise. */
  wrong: Record<string, string>;
  hints: [string, string, string];
  success: string;
}

export interface Chapter {
  n: 1 | 2 | 3;
  title: string;
  intro: string;
  objectives: Objective[];
  checkpoint?: Checkpoint;
  /** Twist / story beat shown when the chapter completes (not for chapter 3). */
  outro?: string;
  /** Couple prompts shown at the chapter break. */
  talk: string[];
}

export interface Accusation {
  methods: Choice[];
  motives: Choice[];
  solution: { culprit: string; method: string; motive: string };
  /** Feedback when a wrong suspect is accused (by suspect id). */
  wrongCulprit: Record<string, string>;
  wrongMethod: Record<string, string>;
  wrongMotive: Record<string, string>;
  hints: [string, string, string];
  success: string;
}

export interface EpilogueSegment {
  text: string;
  /** Keys that support this part of the reconstruction. */
  clues: string[];
}

export interface Epilogue {
  title: string;
  segments: EpilogueSegment[];
  closing: string;
}

/** For the validator: each path is a requirement that, if satisfied, establishes the point. */
export interface Dimension {
  established?: Req[];
  cleared?: Req[];
}

export interface SuspectLogic {
  means?: Dimension;
  opportunity?: Dimension;
  motive?: Dimension;
}

export interface RedHerring {
  id: string;
  description: string;
  resolvedBy: Req[];
}

export interface TruthEvent {
  t: number;
  end?: number;
  who: string[];
  where: string;
  what: string;
}

export interface ClassAbilityHooks {
  /** Rogue: puzzles the rogue may open without the code (default: all). */
  rogueOpens?: string[];
}

export interface CaseMeta {
  id: string;
  lang: string;
  theme: ThemeId;
  title: string;
  tagline: string;
  /** Estimated minutes. */
  duration: number;
  difficulty: 1 | 2 | 3;
  /** Short spoiler-free premise for the home card. */
  blurb: string;
  /** Hidden from the theme picker (sample/test cases). */
  hidden?: boolean;
}

export interface CaseDef extends CaseMeta {
  victim: { name: string; description: string };
  intro: string[];
  /** Name for the in-world authority who receives the accusation. */
  authority: string;
  startKeys: string[];
  chapters: [Chapter, Chapter, Chapter];
  locations: Location[];
  evidence: Evidence[];
  facts: Fact[];
  suspects: Suspect[];
  combos: Combo[];
  puzzles: Puzzle[];
  contradictions: Contradiction[];
  accusation: Accusation;
  epilogue: Epilogue;
  logic: Record<string, SuspectLogic>;
  redHerrings: RedHerring[];
  truth: TruthEvent[];
  /** Flag keys that only exist to be granted (e.g. "met-sela"). Validator checks they are declared. */
  flags: string[];
  /** Fantasy: whether party classes / d20 are used. */
  partyClasses?: boolean;
}

export type HintLevel = 'cozy' | 'classic' | 'brainy';
export type ClassId = 'rogue' | 'cleric' | 'bard' | 'wizard' | 'ranger';
