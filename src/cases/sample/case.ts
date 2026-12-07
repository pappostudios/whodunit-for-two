import type { CaseDef } from '../../engine/types';
import { meta } from './meta';

/** Minimal case that exercises every engine feature. Used by unit tests and as a format example. */
const sample: CaseDef = {
  ...meta,
  victim: { name: 'The Last Biscuit', description: 'Chocolate, beloved, gone.' },
  authority: 'Grandma',
  intro: ['The tin is empty. {p1} and {p2} exchange a look.'],
  startKeys: [],
  flags: ['asked-cat'],
  chapters: [
    {
      n: 1, title: 'The Tin', intro: 'Start in the kitchen.', talk: ['Who do you suspect?'],
      objectives: [{ id: 'o-tin', label: 'Search the kitchen', requires: 'crumbs', hints: ['Kitchen.', 'Search the tin.', 'Open the tin in the kitchen.'] }],
      checkpoint: {
        question: 'When did the biscuit vanish?', options: [{ id: 'am', label: 'Morning' }, { id: 'pm', label: 'Evening' }],
        correct: 'pm', wrong: { default: 'The crumbs were fresh.' }, hints: ['Crumbs.', 'Fresh crumbs.', 'Evening.'], success: 'Evening it is.',
      },
      outro: 'The dog looks guilty. Or does it?',
    },
    {
      n: 2, title: 'The Den', intro: 'The den opens.', talk: ['Say a name on three.'],
      objectives: [{ id: 'o-den', label: 'Search the den', requires: { any: ['wrapper', 'f-sis-den'] }, hints: ['Den.', 'Sofa.', 'Search the sofa.'] }],
      checkpoint: {
        question: 'Was the dog in the den?', options: [{ id: 'y', label: 'Yes' }, { id: 'n', label: 'No' }],
        correct: 'n', wrong: { default: 'The dog was outside.' }, hints: ['Dog.', 'Door.', 'No.'], success: 'Right.',
      },
      outro: 'A locked diary appears.',
    },
    {
      n: 3, title: 'The Diary', intro: 'Time to accuse.', talk: ['High five.'],
      objectives: [{ id: 'o-diary', label: 'Open the diary', requires: 'diary-open', hints: ['Diary.', 'Code.', 'The code is 1234.'] }],
    },
  ],
  locations: [
    {
      id: 'kitchen', name: 'Kitchen', short: 'Scene of the crime', description: 'Tidy except the tin.', scene: 'parlor',
      spots: [
        { id: 'tin', label: 'The tin', text: 'Crumbs, still soft.', grants: ['crumbs', 'f-fresh'] },
        { id: 'door', label: 'Back door', text: 'The dog flap was latched.', grants: ['latch'], check: { skill: 'Perception', dc: 10, success: 'You spot a paw print outside.', failure: 'You stub your toe.', grantsOnSuccess: ['bonus-paw'] } },
      ],
    },
    {
      id: 'den', name: 'Den', short: 'Sofa and TV', description: 'Cushions everywhere.', scene: 'library', requires: 'chapter2',
      spots: [
        { id: 'sofa', label: 'Sofa', text: 'A wrapper under a cushion.', grants: ['wrapper'] },
        { id: 'shelf', label: 'Shelf', text: 'A small diary with a 4-digit lock.', grants: ['diary'] },
      ],
    },
  ],
  evidence: [
    { id: 'crumbs', name: 'Crumbs', icon: 'plate', short: 'Fresh crumbs', description: 'Soft crumbs.' },
    { id: 'latch', name: 'Latched flap', icon: 'key', short: 'Dog flap latched', description: 'The dog could not come in.' },
    { id: 'wrapper', name: 'Wrapper', icon: 'note', short: 'Biscuit wrapper', description: 'Smells of chocolate.', optional: true },
    { id: 'diary', name: 'Diary', icon: 'book', short: 'Locked diary', description: 'Locked.', puzzle: 'p-diary', revealed: { description: 'Open.', document: { style: 'note', body: 'I ate it. Sorry.' } } },
    { id: 'bonus-paw', name: 'Paw print', icon: 'footprint', short: 'Outside', description: 'Muddy.', bonus: true },
  ],
  facts: [
    { id: 'f-fresh', text: 'The crumbs are fresh: the biscuit was eaten this evening.', kind: 'clue', time: { start: 1140 }, place: 'kitchen' },
    { id: 'f-sis-den', text: 'Sis says she was in the den all evening.', kind: 'claim', about: ['sis'], time: { start: 1100, end: 1200 }, place: 'den', who: ['sis'], false: true },
    { id: 'f-sis-caught', text: 'Sis admits she went to the kitchen.', kind: 'clue', about: ['sis'] },
    { id: 'f-dog-out', text: 'The dog was outside all evening.', kind: 'clue', about: ['dog'] },
    { id: 'f-cat-asleep', text: 'The cat slept on the radiator.', kind: 'clue', about: ['cat'] },
    { id: 'f-cat-witness', text: 'The cat (somehow) saw Sis near the tin.', kind: 'clue', about: ['cat', 'sis'] },
    { id: 'diary-open', text: 'The diary confesses.', kind: 'clue', about: ['sis'] },
  ],
  suspects: [
    {
      id: 'sis', name: 'Sis', role: 'Sibling', tagline: 'Innocent face.', bio: 'Loves biscuits.', shrug: ['Whatever.'],
      portrait: { skin: '#e0b089', hair: '#3a2416', hairStyle: 'long', outfit: '#7a4bc2', accent: '#ffd166' },
      topics: [{ id: 'where', label: 'Where were you?', lines: ['In the den. All evening.'], grants: ['f-sis-den'] }],
      presents: [{ evidence: 'crumbs', requires: 'f-sis-den', lines: ['Fine! I went to the kitchen.'], grants: ['f-sis-caught'] }],
    },
    {
      id: 'dog', name: 'Rex', role: 'Dog', tagline: 'Good boy.', bio: 'Woof.', shrug: ['Woof?'],
      portrait: { skin: '#b07a4a', hair: '#5a3a1a', hairStyle: 'short', outfit: '#c0392b', accent: '#f1c40f', ears: 'long' },
      topics: [{ id: 'woof', label: 'Who ate it?', lines: ['Woof.'], grants: ['f-dog-out'] }],
      presents: [],
    },
    {
      id: 'cat', name: 'Mittens', role: 'Cat', tagline: 'Judging you.', bio: 'Meow.', shrug: ['...'],
      portrait: { skin: '#999', hair: '#333', hairStyle: 'short', outfit: '#2c3e50', accent: '#e67e22', ears: 'pointed' },
      topics: [
        { id: 'nap', label: 'Nap?', lines: ['Purr.'], grants: ['f-cat-asleep', 'asked-cat'] },
        { id: 'saw', label: 'See anything?', requires: { all: ['asked-cat', 'chapter2'] }, lines: ['Meow (Sis).'], grants: ['f-cat-witness'] },
      ],
      presents: [],
    },
  ],
  combos: [{ id: 'c1', a: 'crumbs', b: 'latch', title: 'Not the dog', text: 'Fresh crumbs + latched flap: the dog could not have done it.', grants: ['f-dog-out'] }],
  puzzles: [{
    id: 'p-diary', title: 'Diary lock', prompt: 'Four digits.', answers: ['1234'], input: 'numeric', length: 4,
    grants: ['diary-open'], success: 'Click!', failure: 'Nope.', hints: ['Simple.', 'Very simple.', '1234.'],
  }],
  contradictions: [{ id: 'k1', claim: 'f-sis-den', disprovedBy: { any: ['f-sis-caught', 'f-cat-witness'] }, text: 'Sis said den, but she was in the kitchen.' }],
  accusation: {
    methods: [{ id: 'ate', label: 'Ate it' }, { id: 'hid', label: 'Hid it' }],
    motives: [{ id: 'hungry', label: 'Hunger' }, { id: 'spite', label: 'Spite' }],
    solution: { culprit: 'sis', method: 'ate', motive: 'hungry' },
    wrongCulprit: { dog: 'The dog was outside.', cat: 'The cat was asleep.' },
    wrongMethod: { default: 'Think about the crumbs.' },
    wrongMotive: { default: 'Think about dinner time.' },
    hints: ['Who lied?', 'The den claim.', 'Sis.'],
    success: 'Case closed!',
  },
  epilogue: { title: 'What happened', segments: [{ text: 'Sis ate it.', clues: ['crumbs', 'diary-open'] }], closing: 'Bake more.' },
  logic: {
    sis: {
      means: { established: ['crumbs', 'f-fresh'] },
      opportunity: { established: ['f-sis-caught', 'f-cat-witness'] },
      motive: { established: ['diary-open', 'f-sis-den'] },
    },
    dog: { opportunity: { cleared: ['f-dog-out', 'latch'] } },
    cat: { opportunity: { cleared: ['f-cat-asleep', 'f-cat-witness'] } },
  },
  redHerrings: [{ id: 'rh-dog', description: 'The dog looks guilty.', resolvedBy: ['latch', 'f-dog-out'] }],
  truth: [
    { t: 1100, end: 1130, who: ['sis'], where: 'den', what: 'Sis watches TV.' },
    { t: 1140, who: ['sis'], where: 'kitchen', what: 'Sis eats the biscuit.' },
  ],
  partyClasses: true,
};

export default sample;
