import { chapterKey, checkpointKey, indexCase, simulate } from './engine';
import { evalReq, mustKeys, reqKeys } from './req';
import type { CaseDef, Dimension, Req } from './types';

export interface ValidationReport {
  caseId: string;
  errors: string[];
  warnings: string[];
  info: string[];
  /** Author-only details that name suspect ids or clue keys (printed with --spoilers). */
  spoilers: string[];
}

type Has = (k: string) => boolean;

/** Is a suspect eliminated by the given knowledge? */
function cleared(dim: Dimension | undefined, has: Has) {
  return !!dim?.cleared?.some((p) => evalReq(p, has));
}
function established(dim: Dimension | undefined, has: Has) {
  return (dim?.established ?? []).filter((p) => evalReq(p, has));
}

const DIMS = ['means', 'opportunity', 'motive'] as const;

/** Returns the set of suspects still standing, plus whether the culprit is fully established. */
export function deduce(def: CaseDef, has: Has) {
  const remaining: string[] = [];
  for (const s of def.suspects) {
    if (s.npc) continue;
    const logic = def.logic[s.id] ?? {};
    const out = DIMS.some((d) => cleared(logic[d], has));
    if (!out) remaining.push(s.id);
  }
  const culprit = def.accusation.solution.culprit;
  const cl = def.logic[culprit] ?? {};
  const establishedAll = DIMS.every((d) => established(cl[d], has).length > 0);
  return { remaining, establishedAll };
}

export function validateCase(def: CaseDef): ValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const info: string[] = [];
  const spoilers: string[] = [];
  const idx = indexCase(def);
  const strict = !def.hidden;

  /* ---------- ids ---------- */
  const keySpace = new Map<string, string>();
  const addKey = (k: string, kind: string) => {
    if (keySpace.has(k)) errors.push(`duplicate key "${k}" (${kind} and ${keySpace.get(k)})`);
    keySpace.set(k, kind);
  };
  def.evidence.forEach((e) => addKey(e.id, 'evidence'));
  def.facts.forEach((f) => addKey(f.id, 'fact'));
  def.flags.forEach((f) => addKey(f, 'flag'));
  [1, 2, 3].forEach((n) => addKey(chapterKey(n), 'chapter'));
  [1, 2].forEach((n) => addKey(checkpointKey(n), 'checkpoint'));

  const otherIds = new Set<string>();
  const addId = (id: string, kind: string) => {
    if (otherIds.has(`${kind}:${id}`)) errors.push(`duplicate ${kind} id "${id}"`);
    otherIds.add(`${kind}:${id}`);
  };
  def.suspects.forEach((s) => addId(s.id, 'suspect'));
  def.locations.forEach((l) => addId(l.id, 'location'));
  def.locations.forEach((l) => l.spots.forEach((s) => addId(s.id, 'spot')));
  def.puzzles.forEach((p) => addId(p.id, 'puzzle'));
  def.combos.forEach((c) => addId(c.id, 'combo'));
  def.contradictions.forEach((c) => addId(c.id, 'contradiction'));
  def.suspects.forEach((s) => s.topics.forEach((t) => addId(`${s.id}/${t.id}`, 'topic')));

  /* ---------- references ---------- */
  const checkKey = (k: string, where: string) => {
    if (!keySpace.has(k)) errors.push(`unknown key "${k}" in ${where}`);
  };
  const checkReq = (r: Req | undefined, where: string) => reqKeys(r).forEach((k) => checkKey(k, where));
  const checkGrants = (g: string[] | undefined, where: string) => (g ?? []).forEach((k) => checkKey(k, where));
  const isSuspect = (id: string) => idx.suspects.has(id);

  def.startKeys.forEach((k) => checkKey(k, 'startKeys'));
  for (const l of def.locations) {
    checkReq(l.requires, `location ${l.id}`);
    for (const s of l.spots) {
      checkReq(s.requires, `spot ${s.id}`);
      checkGrants(s.grants, `spot ${s.id}`);
      checkGrants(s.check?.grantsOnSuccess, `spot ${s.id} check`);
    }
  }
  for (const s of def.suspects) {
    checkReq(s.requires, `suspect ${s.id}`);
    if (!s.shrug.length) errors.push(`suspect ${s.id} has no shrug lines`);
    for (const t of s.topics) {
      checkReq(t.requires, `topic ${s.id}/${t.id}`);
      checkGrants(t.grants, `topic ${s.id}/${t.id}`);
    }
    for (const p of s.presents) {
      if (!idx.evidence.has(p.evidence)) errors.push(`present ${s.id}: unknown evidence ${p.evidence}`);
      checkReq(p.requires, `present ${s.id}/${p.evidence}`);
      checkGrants(p.grants, `present ${s.id}/${p.evidence}`);
    }
    const unconditional = new Set<string>();
    for (const p of s.presents) {
      if (unconditional.has(p.evidence)) warnings.push(`present ${s.id}/${p.evidence} follows an unconditional entry and can never trigger`);
      if (!p.requires) unconditional.add(p.evidence);
    }
  }
  for (const c of def.combos) {
    if (!idx.evidence.has(c.a) || !idx.evidence.has(c.b)) errors.push(`combo ${c.id}: unknown evidence`);
    checkReq(c.requires, `combo ${c.id}`);
    checkGrants(c.grants, `combo ${c.id}`);
  }
  for (const p of def.puzzles) {
    checkReq(p.requires, `puzzle ${p.id}`);
    checkGrants(p.grants, `puzzle ${p.id}`);
    if (!p.answers.length) errors.push(`puzzle ${p.id} has no answers`);
    if (!idx.puzzleHolder.has(p.id)) warnings.push(`puzzle ${p.id} is not attached to any evidence`);
  }
  for (const e of def.evidence) {
    if (e.puzzle && !idx.puzzles.has(e.puzzle)) errors.push(`evidence ${e.id}: unknown puzzle ${e.puzzle}`);
    if (e.puzzle && !e.revealed) warnings.push(`evidence ${e.id} has a puzzle but no revealed text`);
  }
  for (const f of def.facts) {
    (f.about ?? []).forEach((a) => !isSuspect(a) && errors.push(`fact ${f.id}: unknown suspect ${a}`));
  }
  for (const c of def.contradictions) {
    const f = idx.facts.get(c.claim);
    if (!f) errors.push(`contradiction ${c.id}: unknown claim ${c.claim}`);
    else if (f.kind !== 'claim') errors.push(`contradiction ${c.id}: ${c.claim} is not a claim`);
    checkReq(c.disprovedBy, `contradiction ${c.id}`);
    checkGrants(c.grants, `contradiction ${c.id}`);
  }
  for (const ch of def.chapters) {
    if (!ch.objectives.length) errors.push(`chapter ${ch.n} has no objectives`);
    ch.objectives.forEach((o) => checkReq(o.requires, `objective ${o.id}`));
    if (ch.n < 3 && !ch.checkpoint) warnings.push(`chapter ${ch.n} has no checkpoint`);
    if (ch.checkpoint && !ch.checkpoint.options.some((o) => o.id === ch.checkpoint!.correct)) {
      errors.push(`chapter ${ch.n} checkpoint: correct option missing`);
    }
    if (ch.n < 3 && !ch.outro) errors.push(`chapter ${ch.n} has no outro beat`);
  }
  const acc = def.accusation;
  if (!isSuspect(acc.solution.culprit)) errors.push('accusation: unknown culprit');
  if (!acc.methods.some((m) => m.id === acc.solution.method)) errors.push('accusation: solution method not offered');
  if (!acc.motives.some((m) => m.id === acc.solution.motive)) errors.push('accusation: solution motive not offered');
  for (const s of def.suspects) {
    if (s.npc || s.id === acc.solution.culprit) continue;
    if (!acc.wrongCulprit[s.id] && !acc.wrongCulprit.default) errors.push(`accusation: no feedback for suspect ${s.id}`);
  }
  if (!acc.wrongMethod.default) errors.push('accusation: no default wrong-method feedback');
  if (!acc.wrongMotive.default) errors.push('accusation: no default wrong-motive feedback');
  def.epilogue.segments.forEach((seg, i) => seg.clues.forEach((k) => checkKey(k, `epilogue segment ${i}`)));
  for (const [sid, logic] of Object.entries(def.logic)) {
    if (!isSuspect(sid)) errors.push(`logic: unknown suspect ${sid}`);
    for (const d of DIMS) {
      logic[d]?.established?.forEach((r) => checkReq(r, `logic ${sid}.${d}`));
      logic[d]?.cleared?.forEach((r) => checkReq(r, `logic ${sid}.${d}`));
    }
  }
  def.redHerrings.forEach((h) => h.resolvedBy.forEach((r) => checkReq(r, `red herring ${h.id}`)));

  /* ---------- culprit appears early ---------- */
  const culprit = idx.suspects.get(acc.solution.culprit);
  if (culprit?.requires) errors.push('culprit is hidden at the start (must appear early)');
  if (culprit?.npc) errors.push('culprit is marked as npc');

  /* ---------- acyclicity ---------- */
  const edges = new Map<string, Set<string>>();
  const edge = (reqs: (Req | undefined)[], grants: string[] | undefined) => {
    const from = new Set<string>();
    reqs.forEach((r) => reqKeys(r, from));
    for (const f of from) for (const g of grants ?? []) {
      if (!edges.has(f)) edges.set(f, new Set());
      edges.get(f)!.add(g);
    }
  };
  for (const l of def.locations) for (const s of l.spots) edge([l.requires, s.requires], s.grants);
  for (const s of def.suspects) {
    for (const t of s.topics) edge([s.requires, t.requires], t.grants);
    for (const p of s.presents) edge([s.requires, p.evidence, p.requires], p.grants);
  }
  for (const c of def.combos) edge([c.a, c.b, c.requires], c.grants);
  for (const p of def.puzzles) edge([idx.puzzleHolder.get(p.id), p.requires], p.grants);
  for (const ch of def.chapters) {
    if (ch.n === 3) continue;
    const objReqs = ch.objectives.map((o) => o.requires);
    edge([...objReqs, chapterKey(ch.n)], [checkpointKey(ch.n)]);
    edge([...objReqs, checkpointKey(ch.n)], [chapterKey(ch.n + 1)]);
  }
  const color = new Map<string, number>();
  const cycles: string[] = [];
  const dfs = (n: string, stack: string[]) => {
    color.set(n, 1);
    for (const m of edges.get(n) ?? []) {
      const c = color.get(m) ?? 0;
      if (c === 1) cycles.push([...stack, n, m].slice(stack.indexOf(m) >= 0 ? stack.indexOf(m) : 0).join(' -> '));
      else if (c === 0) dfs(m, [...stack, n]);
    }
    color.set(n, 2);
  };
  for (const n of edges.keys()) if (!color.get(n)) dfs(n, []);
  cycles.slice(0, 5).forEach((c) => errors.push(`unlock cycle: ${c}`));

  /* ---------- reachability ---------- */
  const sim = simulate(def);
  const has: Has = (k) => sim.keys.has(k);
  if (!has(chapterKey(3))) errors.push('chapter 3 is not reachable');
  const bonusKeys = new Set<string>([
    ...def.evidence.filter((e) => e.bonus).map((e) => e.id),
    ...def.facts.filter((f) => f.bonus).map((f) => f.id),
  ]);
  for (const e of def.evidence) {
    if (e.bonus) continue;
    if (!has(e.id)) errors.push(`evidence ${e.id} is unreachable`);
  }
  for (const f of def.facts) {
    if (f.bonus) continue;
    if (!has(f.id)) errors.push(`fact ${f.id} is unreachable`);
  }
  for (const k of def.flags) if (!k.startsWith('hint:') && !has(k)) warnings.push(`flag ${k} is never granted`);
  for (const l of def.locations) {
    if (!evalReq(l.requires, has)) errors.push(`location ${l.id} never opens`);
    for (const s of l.spots) if (!evalReq(s.requires, has)) errors.push(`spot ${s.id} never opens`);
  }
  for (const s of def.suspects) {
    if (!evalReq(s.requires, has)) errors.push(`suspect ${s.id} never appears`);
    for (const t of s.topics) if (!evalReq(t.requires, has)) errors.push(`topic ${s.id}/${t.id} never opens`);
    for (const p of s.presents) if (!has(p.evidence) || !evalReq(p.requires, has)) errors.push(`present ${s.id}/${p.evidence} never possible`);
  }
  for (const c of def.combos) if (!has(c.a) || !has(c.b) || !evalReq(c.requires, has)) errors.push(`combo ${c.id} never possible`);

  /* ---------- luck never gates ---------- */
  const allReqKeys = new Set<string>();
  def.locations.forEach((l) => { reqKeys(l.requires, allReqKeys); l.spots.forEach((s) => reqKeys(s.requires, allReqKeys)); });
  def.suspects.forEach((s) => { reqKeys(s.requires, allReqKeys); s.topics.forEach((t) => reqKeys(t.requires, allReqKeys)); s.presents.forEach((p) => { allReqKeys.add(p.evidence); reqKeys(p.requires, allReqKeys); }); });
  def.combos.forEach((c) => { allReqKeys.add(c.a); allReqKeys.add(c.b); reqKeys(c.requires, allReqKeys); });
  def.puzzles.forEach((p) => reqKeys(p.requires, allReqKeys));
  def.chapters.forEach((c) => c.objectives.forEach((o) => reqKeys(o.requires, allReqKeys)));
  Object.values(def.logic).forEach((l) => DIMS.forEach((d) => { l[d]?.established?.forEach((r) => reqKeys(r, allReqKeys)); l[d]?.cleared?.forEach((r) => reqKeys(r, allReqKeys)); }));
  for (const l of def.locations) for (const s of l.spots) {
    for (const g of s.check?.grantsOnSuccess ?? []) {
      if (!bonusKeys.has(g) && !g.startsWith('hint:')) errors.push(`skill check ${s.id} grants non-bonus key ${g}`);
    }
  }
  for (const k of bonusKeys) if (allReqKeys.has(k)) errors.push(`bonus key ${k} is required somewhere (luck would gate a clue)`);
  for (const l of def.locations) for (const s of l.spots) for (const g of s.grants ?? []) {
    if (bonusKeys.has(g)) errors.push(`bonus key ${g} granted by a normal action in spot ${s.id}`);
  }

  /* ---------- timeline consistency ---------- */
  const truth = [...def.truth];
  for (let i = 1; i < truth.length; i++) {
    if (truth[i].t < truth[i - 1].t) errors.push(`truth timeline out of order at "${truth[i].what.slice(0, 30)}"`);
  }
  const overlaps = (a: { t: number; end?: number }, b: { t: number; end?: number }) =>
    a.t < (b.end ?? b.t + 1) && b.t < (a.end ?? a.t + 1);
  for (let i = 0; i < truth.length; i++) for (let j = i + 1; j < truth.length; j++) {
    const a = truth[i], b = truth[j];
    if (a.where === b.where || !overlaps(a, b)) continue;
    const both = a.who.filter((w) => b.who.includes(w));
    if (both.length) errors.push(`truth: ${both.join(',')} in two places (${a.where}/${b.where}) at ${a.t}`);
  }
  for (const f of def.facts) {
    if (!f.time || !f.place || !f.who?.length) continue;
    const fe = { t: f.time.start, end: f.time.end };
    const conflict = truth.find((e) => e.where !== f.place && overlaps(e, fe) && e.who.some((w) => f.who!.includes(w)));
    if (conflict && !f.false) {
      errors.push(`fact ${f.id} (${f.kind}) conflicts with truth event at ${conflict.t} (${conflict.where})`);
    }
  }
  for (const f of def.facts.filter((x) => x.false)) {
    if (f.kind !== 'claim') errors.push(`fact ${f.id} is marked false but is not a claim`);
    const c = def.contradictions.find((x) => x.claim === f.id);
    if (!c) errors.push(`false claim ${f.id} has no contradiction exposing it`);
    else if (!evalReq(c.disprovedBy, has)) errors.push(`false claim ${f.id} can never be disproved`);
  }

  /* ---------- logic: exactly one culprit ---------- */
  const result = deduce(def, has);
  info.push(
    `suspects standing with all clues: ${result.remaining.length}${result.remaining.length === 1 && result.remaining[0] === acc.solution.culprit ? ' (unique, matches the solution)' : ''}`,
  );
  spoilers.push(`standing: [${result.remaining.join(', ')}]`);
  if (result.remaining.length !== 1) errors.push(`logic leaves ${result.remaining.length} suspects standing (need exactly 1)`);
  else if (result.remaining[0] !== acc.solution.culprit) errors.push('logic leaves a suspect standing who is not the solution');
  if (!result.establishedAll) errors.push('culprit means/opportunity/motive not all established');
  const cl = def.logic[acc.solution.culprit] ?? {};
  for (const d of DIMS) {
    const paths = established(cl[d], has);
    if (paths.length < 2) (strict ? errors : warnings).push(`culprit ${d}: only ${paths.length} satisfiable clue path(s), need 2`);
    else {
      const musts = paths.map(mustKeys);
      const common = [...musts[0]].filter((k) => musts.every((m) => m.has(k)) && !k.startsWith('chapter'));
      if (common.length) (strict ? errors : warnings).push(`culprit ${d}: every path depends on ${common.join(',')}`);
    }
  }
  for (const s of def.suspects) {
    if (s.npc || s.id === acc.solution.culprit) continue;
    const l = def.logic[s.id];
    if (!l) { errors.push(`no logic entry for suspect ${s.id}`); continue; }
    const paths = DIMS.flatMap((d) => (l[d]?.cleared ?? []).filter((p) => evalReq(p, has)));
    if (paths.length < 2) (strict ? errors : warnings).push(`suspect ${s.id}: only ${paths.length} satisfiable clearing path(s), need 2`);
    else {
      const musts = paths.map(mustKeys);
      const common = [...musts[0]].filter((k) => musts.every((m) => m.has(k)) && !k.startsWith('chapter'));
      if (common.length) (strict ? errors : warnings).push(`suspect ${s.id}: every clearing path depends on ${common.join(',')}`);
    }
  }

  /* ---------- robustness: any single missed clue ---------- */
  const gates: string[] = [];
  const fragile: string[] = [];
  const candidates = [...sim.keys].filter((k) => idx.evidence.has(k) || (idx.facts.has(k) && idx.facts.get(k)!.kind !== 'story'));
  for (const k of candidates) {
    const s2 = simulate(def, { exclude: new Set([k]) });
    if (!s2.keys.has(chapterKey(3))) { gates.push(k); continue; }
    const r2 = deduce(def, (x) => s2.keys.has(x));
    if (r2.remaining.length !== 1 || r2.remaining[0] !== acc.solution.culprit || !r2.establishedAll) fragile.push(k);
  }
  info.push(`progression gates (guaranteed by objectives): ${gates.length}`);
  spoilers.push(`gates: [${gates.join(', ')}]`);
  fragile.forEach((k) => (strict ? errors : warnings).push(`missing clue "${k}" alone makes the case unsolvable`));

  /* ---------- red herrings ---------- */
  for (const h of def.redHerrings) {
    const ok = h.resolvedBy.filter((r) => evalReq(r, has)).length;
    if (ok === 0) errors.push(`red herring ${h.id} can never be resolved`);
    else if (ok < 2) warnings.push(`red herring ${h.id} has only one resolution path`);
  }

  /* ---------- size ---------- */
  const suspects = def.suspects.filter((s) => !s.npc).length;
  const evidence = def.evidence.filter((e) => !e.bonus).length;
  info.push(`suspects=${suspects} evidence=${evidence} locations=${def.locations.length} combos=${def.combos.length} puzzles=${def.puzzles.length}`);
  if (strict) {
    if (suspects < 5 || suspects > 6) errors.push(`need 5-6 suspects, have ${suspects}`);
    if (evidence < 25 || evidence > 35) errors.push(`need 25-35 evidence items, have ${evidence}`);
    if (!def.contradictions.length) errors.push('no contradiction (aha) defined');
    if (!def.redHerrings.length) errors.push('no red herrings defined');
    if (def.chapters.some((c) => !c.talk.length)) warnings.push('a chapter has no talk prompts');
  }
  for (const ch of def.chapters) for (const o of ch.objectives) {
    if (!evalReq(o.requires, has)) errors.push(`objective ${o.id} can never be completed`);
  }
  return { caseId: def.id, errors, warnings, info, spoilers };
}
