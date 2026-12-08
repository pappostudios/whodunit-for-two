import { describe, expect, it } from 'vitest';
import sample from '../cases/sample/case';
import {
  type GameState, accusationOpen, beginNextChapter, computeScore, doAccuse, doCheckpoint, doCombine, doPresent, doPuzzle,
  doSpot, doTopic, fmt, hasFn, newGame, simulate, takeHint, detectLies, arcaneSight, track, currentHintTargets, listActions, actionId,
} from './engine';
import { evalReq, mustKeys, normalizeAnswer } from './req';
import { validateCase } from './validate';

const fresh = (): GameState => ({ ...newGame(sample, ['Ada', 'Bo'], 'classic', ['rogue', 'cleric']), phase: 'hub' });

describe('requirements', () => {
  it('evaluates all/any trees', () => {
    const has = (k: string) => ['a', 'b'].includes(k);
    expect(evalReq('a', has)).toBe(true);
    expect(evalReq({ all: ['a', 'c'] }, has)).toBe(false);
    expect(evalReq({ any: ['c', { all: ['a', 'b'] }] }, has)).toBe(true);
    expect(evalReq(undefined, has)).toBe(true);
  });
  it('computes must-keys', () => {
    expect([...mustKeys({ any: [{ all: ['a', 'b'] }, { all: ['a', 'c'] }] })]).toEqual(['a']);
  });
  it('normalizes answers', () => {
    expect(normalizeAnswer(' ré-d  rose! ')).toBe('REDROSE');
    expect(normalizeAnswer('קרדיט־לקריין, בָּלְבַד!')).toBe(normalizeAnswer('קרדיט לקריין בלבד'));
    expect(normalizeAnswer('לפירעון')).toBe(normalizeAnswer('לפירעונ'));
    expect(normalizeAnswer('תה ״עלי״ גחלת׳')).toBe(normalizeAnswer('תה עלי גחלת'));
  });
});

describe('engine actions', () => {
  it('searching grants keys once and completes objectives', () => {
    let s = fresh();
    const r = doSpot(sample, s, 'kitchen', 'tin');
    expect(r.newKeys).toEqual(['crumbs', 'f-fresh']);
    s = r.state;
    expect(doSpot(sample, s, 'kitchen', 'tin').newKeys).toEqual([]);
  });
  it('locked locations refuse searches', () => {
    expect(doSpot(sample, fresh(), 'den', 'sofa').ok).toBe(false);
  });
  it('checkpoint gates the chapter and wrong answers are counted', () => {
    let s = doSpot(sample, fresh(), 'kitchen', 'tin').state;
    const wrong = doCheckpoint(sample, s, 'am');
    expect(wrong.ok).toBe(false);
    expect(wrong.state.wrongCheckpoints).toBe(1);
    s = doCheckpoint(sample, wrong.state, 'pm').state;
    expect(s.phase).toBe('break');
    s = beginNextChapter(s);
    expect(s.chapter).toBe(2);
    expect(doSpot(sample, s, 'den', 'sofa').ok).toBe(true);
  });
  it('presenting evidence needs the right context', () => {
    let s = doSpot(sample, fresh(), 'kitchen', 'tin').state;
    expect(doPresent(sample, s, 'sis', 'crumbs').ok).toBe(false);
    s = doTopic(sample, s, 'sis', 'where').state;
    const r = doPresent(sample, s, 'sis', 'crumbs');
    expect(r.ok).toBe(true);
    expect(r.newKeys).toContain('f-sis-caught');
  });
  it('combines items in either order', () => {
    let s = doSpot(sample, fresh(), 'kitchen', 'tin').state;
    s = doSpot(sample, s, 'kitchen', 'door').state;
    expect(doCombine(sample, s, 'latch', 'crumbs').ok).toBe(true);
    expect(doCombine(sample, s, 'crumbs', 'crumbs').ok).toBe(false);
  });
  it('puzzles accept normalized answers and the rogue bypass', () => {
    const s = { ...fresh(), keys: [...fresh().keys, 'diary'] };
    expect(doPuzzle(sample, s, 'p-diary', '12 34').ok).toBe(true);
    expect(doPuzzle(sample, s, 'p-diary', '9999').ok).toBe(false);
    expect(doPuzzle(sample, s, 'p-diary', '', true).ok).toBe(true);
  });
  it('accusation feedback never confirms more than one wrong part', () => {
    const s = { ...fresh(), chapter: 3 as const };
    expect(accusationOpen(s)).toBe(true);
    const bad = doAccuse(sample, s, 'dog', 'ate', 'hungry');
    expect(bad.correct).toBe(false);
    expect(bad.feedback).toBe(sample.accusation.wrongCulprit.dog);
    const good = doAccuse(sample, bad.state, 'sis', 'ate', 'hungry');
    expect(good.correct).toBe(true);
    expect(good.state.phase).toBe('epilogue');
    expect(computeScore(sample, good.state).score).toBeLessThan(1000);
  });
  it('hints cost points by level and use free hints first', () => {
    let s = takeHint(fresh(), 'x');
    expect(s.hintCost).toBe(10);
    s = takeHint({ ...s, freeHints: 1 }, 'x');
    expect(s.hintCost).toBe(10);
    expect(s.hints.x).toBe(2);
    const cozy = takeHint({ ...fresh(), hintLevel: 'cozy' }, 'x');
    expect(cozy.hintCost).toBe(0);
  });
  it('formats player names', () => {
    expect(fmt('{p1}&{p2} {lead}/{partner}', { players: ['A', 'B'], chapter: 2 })).toBe('A&B B/A');
  });
  it('class abilities find things', () => {
    let s = fresh();
    expect(arcaneSight(sample, s).map((l) => l.id)).toEqual(['kitchen']);
    expect(track(sample, s)?.action).toMatchObject({ type: 'spot', spot: 'tin' });
    s = doTopic(sample, s, 'sis', 'where').state;
    expect(detectLies(sample, s)?.full).toBe(false);
    expect(currentHintTargets(sample, s)[0].id).toBe('o-tin');
    expect(hasFn(s)('f-sis-den')).toBe(true);
  });
});

describe('simulation & validation', () => {
  it('reaches chapter 3 and all evidence', () => {
    const sim = simulate(sample);
    expect(sim.keys.has('chapter3')).toBe(true);
    expect(sim.keys.has('diary-open')).toBe(true);
  });
  it('sample case validates', () => {
    expect(validateCase(sample).errors).toEqual([]);
  });
  it('validator catches a broken reference and a gated bonus', () => {
    const broken = { ...sample, combos: [{ ...sample.combos[0], grants: ['nope'] }] };
    expect(validateCase(broken).errors.join()).toMatch(/unknown key "nope"/);
    const gated = { ...sample, chapters: [{ ...sample.chapters[0], objectives: [{ ...sample.chapters[0].objectives[0], requires: 'bonus-paw' }] }, sample.chapters[1], sample.chapters[2]] as typeof sample.chapters };
    expect(validateCase(gated).errors.join()).toMatch(/luck would gate/);
  });
  it('validator catches two culprits', () => {
    const two = { ...sample, logic: { ...sample.logic, dog: {} } };
    expect(validateCase(two).errors.join()).toMatch(/2 suspects standing/);
  });
});

describe('present reactions', () => {
  it('a conditional reaction that unlocks later is a separate action from the earlier one', () => {
    const def = {
      ...sample,
      suspects: sample.suspects.map((s) =>
        s.id === 'sis'
          ? {
              ...s,
              presents: [
                { evidence: 'crumbs', requires: 'f-sis-den', lines: ['Later line.'], grants: ['f-sis-caught'] },
                { evidence: 'crumbs', lines: ['Early line.'], grants: [] },
              ],
            }
          : s,
      ),
    };
    let st: GameState = { ...fresh(), keys: ['crumbs'] };
    const first = doPresent(def, st, 'sis', 'crumbs');
    expect(first.ok).toBe(true);
    st = { ...first.state, keys: [...first.state.keys, 'f-sis-den'] };
    const ids = listActions(def, hasFn(st)).map((a) => actionId(a.action));
    expect(ids).toContain('present:sis:crumbs');
    expect(st.done).toContain('present:sis:crumbs#1');
    const second = doPresent(def, st, 'sis', 'crumbs');
    expect(second.newKeys).toContain('f-sis-caught');
  });
});
