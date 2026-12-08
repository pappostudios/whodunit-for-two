import type { CaseDef } from '../../engine/types';
import { meta } from './meta';
import { evidence } from './evidence';
import { contradictions, facts } from './facts';
import { locations } from './locations';
import { suspects } from './suspects';

const GWC = { any: ['f-gwc-decanter', 'f-gwc-sela', 'f-gwc-basin', 'f-gwc-lips'] };
const ALL = ['tamsin', 'sela', 'fenwick', 'ysolde', 'dagny', 'roderick', 'corvin'];

const lanternNight: CaseDef = {
  ...meta,
  partyClasses: true,
  authority: 'Reeve Odalys Fenn',
  victim: {
    name: 'Master Corvin Ashgrove',
    description:
      'The vale’s most celebrated alchemist, maker of the famous plum cordial — and, it turns out, its most polite blackmailer. Found dead in his armchair in the Rookery shortly before one in the morning, a dagger in his chest.',
  },
  intro: [
    'Snow is falling on Briarwick for the first time this winter, which means one thing: **Lantern Night**. At midnight every guest of the *Lantern & Lark* climbs to the inn’s roof to send a paper lantern up into the dark with a wish inside it, while the whole village sends up its own from the snowy yard below.\n\n{p1} and {p2} arrived this afternoon, mud to the knees from the mountain road, hoping for a hot bath, a warm bed, and possibly some light hand-holding under the lanterns.',
    'The feast was magnificent. The lanterns were beautiful: {p1} and {p2}, still muddy, sent theirs up from the yard with the villagers. {p1} wrote something in theirs that {p2} wasn’t allowed to read. {p2} wrote something in theirs that made {p1} go pink.\n\nThen, just before one in the morning, the inn’s bell began to ring — and did not stop.',
    'Master **Corvin Ashgrove**, alchemist, is dead in his room: slumped in his armchair with a soldier’s dagger in his chest.\n\nThe road is snowed in. Nobody has left Briarwick. And at dawn the Duke’s inquisitor will ride in — a man famous for solving every case before breakfast, usually by hanging whoever looks guiltiest.',
    '“You’re adventurers,” says **Reeve Odalys Fenn**, the town’s weary magistrate, pressing a lantern into your hands. “The real kind, I hope, not the kind who just hit things. Find me the truth before sunrise. Free cordial for life.”\n\n{p1} looks at {p2}. {p2} looks at {p1}. It was supposed to be a romantic getaway.\n\nIt still can be.',
  ],
  startKeys: [],
  flags: [],
  chapters: [
    {
      n: 1,
      title: 'The Body in the Rookery',
      intro:
        'The Reeve has given you the run of the inn. Start where the trouble is: **the Rookery**, Corvin’s room upstairs. Talk to the Reeve and the guests — they’re all crammed in the common room in their nightclothes, glaring at one another.\n\n*Tip: {lead} leads this chapter — reads aloud, taps the buttons. {partner} keeps the notebook honest. Swap next chapter.*',
      objectives: [
        { id: 'o1-body', label: 'Examine Corvin’s body', requires: 'f-little-blood', hints: ['The victim is in the Rookery. Look closely at him, not just the dagger.', 'Open Places → The Rookery and search Corvin’s body.', 'Search “Corvin’s body” in the Rookery. Notice how little it bled.'] },
        { id: 'o1-drink', label: 'Find out what Corvin drank last', requires: { any: ['decanter', 'cup'] }, hints: ['Corvin had a nightly ritual involving a drink.', 'Search the furniture in the Rookery: the washstand and the side table.', 'The decanter is on the Rookery’s side table; the cup is on the washstand.'] },
        { id: 'o1-reeve', label: 'Hear the Reeve’s account of the night', requires: 'f-reeve-account', hints: ['Your client knows how the body was discovered.', 'Go to People → Reeve Odalys Fenn.', 'Ask the Reeve “What happened tonight?”'] },
        { id: 'o1-ritual', label: 'Learn about Corvin’s Lantern Night ritual', requires: 'f-ritual', hints: ['Someone who knew his habits can tell you what he did every Lantern Night.', 'Dagny and Sela both know. Ask them about the night, or about Corvin.', 'Ask Dagny “Tell us about tonight” or Sela “Tell us about your master.”'] },
      ],
      checkpoint: {
        question: 'Case conference: how did Corvin Ashgrove really die?',
        options: [
          { id: 'stab', label: 'He was stabbed in his chair with Captain Vane’s dagger.' },
          { id: 'poison', label: 'He was poisoned through his nightcap of plum cordial; the stabbing came after he was dead.' },
          { id: 'fall', label: 'He fell, struck his head, and someone added the dagger later.' },
          { id: 'curse', label: 'A death-curse, cast through his own paper lantern.' },
        ],
        correct: 'poison',
        wrong: {
          stab: '“A stab to the heart and his shirt’s barely stained?” The Reeve shakes her head. “Look at the body again. Dead men don’t bleed.”',
          fall: '“There’s not a bump on his head,” says the Reeve. “Look at his lips — and at what he was drinking.”',
          curse: '“Seven lanterns flew tonight and none of them killed anybody,” the Reeve sighs. “Lanterns don’t kill people. Look at the body, and at what he drank.”',
          default: 'Look again at the body, the decanter and the washbasin.',
        },
        hints: ['A stab to the heart should bleed a great deal. Did it?', 'Blue-grey lips, a grey sediment in the decanter, blue-grey water in the basin… what does the Compendium on his shelf say?', 'He was poisoned through his nightcap; the dagger went in after he died.'],
        success: '“Poison,” says the Reeve slowly. “And then someone stabbed a dead man with Vane’s dagger. Which means someone wanted us to hang Vane.”',
      },
      outro:
        'Word spreads through the common room like spilled ale: *poison*. Captain Vane goes very still. Sela goes very pale. Brother Tamsin hiccups.\n\nThen Sela pulls you aside, her voice barely a whisper. “He kept a ledger. A black one. Everything he knew about every one of us — it’s in the iron strongbox under his bed.”\n\nAcross the room, six people suddenly find their tankards fascinating.\n\nThe Reeve unlocks the rest of the inn for you: the roof, the stable, the kitchen, the guest rooms, the town gate. “You have until dawn,” she says. “Make it count.”',
      talk: [
        'On the count of three, each of you point at the suspect you’d bet your lantern on. **One, two, three!** If you disagree, each of you gets thirty seconds to argue your case. The other must say one nice thing about it.',
        'Someone stabbed a man who was already dead. Why would anyone do that? Come up with two theories each.',
      ],
    },
    {
      n: 2,
      title: 'Lanterns and Lies',
      intro:
        'Poison, then — and a frame-up. Corvin’s cordial was perfect when he tasted it at twenty past eleven, and he toasted it on the roof at midnight. Somewhere between then and the moment he drank, someone made it deadly.\n\nOpen Corvin’s strongbox, crack his ledger, and work out who was really where while his room stood empty. The roof, the stable and the guest rooms are open to you now.',
      objectives: [
        { id: 'o2-box', label: 'Open Corvin’s strongbox', requires: 'ledger', hints: ['The strongbox has four rune dials — a year, perhaps? Who might know how Corvin chose his codes?', 'Corvin set every lock to the year his wife died. Look at the locket from his body.', 'The locket says Lirael, 1179–1203. The code is 1203.'] },
        { id: 'o2-ledger', label: 'Decode the black ledger', requires: 'ledger-decoded', hints: ['Corvin left a note about his ciphers in one of his books, and Sela knows his method.', '“Step back by my moons”: his signet ring has three moons. Move every letter three places back in the alphabet: G→D, H→E, E→B.', 'GHEWV GXH DW WKH WKDZ reads DEBTS DUE AT THE THAW.'] },
        { id: 'o2-roof', label: 'Find out who was on the roof, and when', requires: { any: ['lantern-roll', 'f-headcount'] }, hints: ['Somebody kept a record of the lanterns. Somebody else kept count of heads.', 'Search the brazier on the roof, or ask Dagny who climbed to the roof.', 'The lantern roll is by the brazier on the Festival Roof; Dagny’s “Who climbed to the roof?” gives her headcount.'] },
        { id: 'o2-lovers', label: 'Discover where Sela and Fenwick really went after midnight', requires: { any: ['f-lovers', 'f-poem-fenwick'] }, hints: ['Two beds weren’t slept in. Where would two people go to be alone on a festival night?', 'Look at the snowy yard and the stable. Then show what you find to the people concerned.', 'Find the poem in the hayloft (or the footprints) and present it to Sela or Fenwick.'] },
      ],
      checkpoint: {
        question: 'Case conference: when was the poison put into Corvin’s decanter?',
        options: [
          { id: 'refill', label: 'At 23:20, when Dagny refilled it.' },
          { id: 'away', label: 'Between 23:30 and 00:12, while Corvin was away at the lanterns and his room stood empty.' },
          { id: 'room', label: 'Between 00:12 and 00:25, while Corvin was back in his room.' },
          { id: 'late', label: 'At about 00:50, just before the alarm was raised.' },
        ],
        correct: 'away',
        wrong: {
          refill: '“He tasted it after she poured,” the Reeve reminds you, “and toasted it at midnight, hale as a horse. The Compendium says that stuff kills inside a quarter hour.”',
          room: '“Then somebody would have been seen going in, and nobody was,” the Reeve says. “When was the Rookery empty?”',
          late: '“Ysolde heard him fall at twenty-five past twelve,” the Reeve says. “A dead man doesn’t drink at ten to one. Someone visited *after* — but not to poison.”',
          default: 'Line up the refill, the toast, the thump through the wall and when Corvin’s room stood empty.',
        },
        hints: ['Corvin tasted the cordial at 23:20 and was fine at midnight. He fell at about 00:25. The poison works within a quarter hour.', 'So the poison went in after 23:20 — but before Corvin came back to his room at 00:12. Where was he in between?', 'Between 23:30 and 00:12, while he was at the lantern handout and on the roof, and his unlocked room stood empty.'],
        success: '“Between half eleven and twelve past twelve,” the Reeve says. “While every soul in this inn was meant to be on that roof.” She looks at you. “So who wasn’t?”',
      },
      outro:
        'The secrets are out: a secret wedding, a satirical pen, watered ale, a deserter’s mercy, a lost bell fund. Everyone had a reason to hate Corvin Ashgrove. But a reason isn’t a spoon of poison.\n\nThe Reeve rubs her temples by the fire. “Something’s been nagging me since midnight,” she mutters. “A noise, before the lanterns…”\n\nAnd Dagny, smoothing out the lantern roll on the bar, frowns at a name with no tick beside it.\n\nThe sky over the mountains is turning grey. One last push.',
      talk: [
        'Each of you: name the one clue you think matters most so far — then swap, and argue for the *other* person’s clue as if it were your own.',
        'Corvin was a blackmailer. Does that make you feel differently about solving his murder? Talk it out — there’s no wrong answer, only a hungry inquisitor.',
      ],
    },
    {
      n: 3,
      title: 'The Lantern That Never Flew',
      intro:
        'Dawn is an hour away. Somebody in this inn slipped away while Corvin’s room stood empty, poisoned his nightcap, and made very sure to be seen when he died.\n\nFind the lantern that never flew. Find who wasn’t where they swore they were. Then make your accusation to the Reeve — culprit, method and motive.',
      objectives: [
        { id: 'o3-lantern', label: 'Find the lantern that never flew', requires: 'unlit-lantern', hints: ['Seven lanterns flew; one did not. Where could someone hide a lantern in a hurry?', 'Somewhere upstairs, near the Rookery, there is a place full of folded things.', 'Search behind the sheets in the linen closet (Upstairs Corridor).'] },
        { id: 'o3-missing', label: 'Pin down who was missing from the roof before midnight', requires: { any: ['f-reeve-privy', 'f-roll-unticked', 'f-roof-exposed'] }, hints: ['The Reeve said something was nagging her about a noise before the lanterns.', 'Ask the Reeve about anything odd before midnight — or combine the lantern roll with the lantern you found.', 'Combine the lantern roll with the crushed green lantern, or ask the Reeve “Did anything odd happen before midnight?”'] },
        { id: 'o3-confront', label: 'Confront the guest whose story doesn’t fit the lantern roll', requires: 'f-roof-exposed', hints: ['Someone told you they were on the roof from the start and lit their lantern.', 'Present the lantern that never flew to the person whose name is painted on it.', 'Show the crushed green lantern to Brother Tamsin.'] },
      ],
      talk: [
        'Before you accuse: each of you tell the story of the night out loud, start to finish, in under a minute. Where do your stories differ?',
        'Whatever happens next — high five. You got this far together.',
      ],
    },
  ],
  locations,
  evidence,
  facts,
  suspects,
  combos: [
    { id: 'c-decanter', a: 'decanter', b: 'compendium', title: 'The sediment explained', text: 'The grey sediment, the plum smell gone faintly mushroomy, the Compendium’s description: the decanter is laced with **Grey Widow’s-cap**. The nightcap was poisoned at the source.', grants: ['f-gwc-decanter'] },
    { id: 'c-basin', a: 'basin', b: 'compendium', title: 'Blue-grey water', text: '“Tints water a blue-grey.” Someone rinsed a cup of poisoned cordial in that basin — after Corvin had drunk from it.', grants: ['f-gwc-basin'] },
    { id: 'c-grease', a: 'dagger', b: 'feast-program', title: 'Straight from the boar', text: 'The programme says Captain Vane carved the boar at ten with “his famous dagger”. The grease and rosemary on the blade are from that boar. It went from the feast table to the Rookery without a wipe — anyone at the feast could have picked it up.', grants: ['f-dagger-grease'] },
    { id: 'c-poem', a: 'poem', b: 'songbook', title: 'Loopy S’s', text: 'Same ink, same extravagant looping S’s, same weakness for rhyming “swoon” with “moon”. The hayloft poem is Fenwick’s — written to Sela.', grants: ['f-poem-fenwick'] },
    { id: 'c-tonic', a: 'tonic', b: 'compendium', title: 'Wrong colour, wrong smell', text: 'The Compendium is clear: poppy-and-lavender is rose-pink, smells of flowers, and leaves no sediment. Lady Ysolde’s tonic is not what’s in Corvin’s decanter.', grants: ['f-tonic-pink'] },
    { id: 'c-roll', a: 'lantern-roll', b: 'unlit-lantern', title: 'Seven up, one down', text: 'Seven ticks on the roll. One name never ticked: **Br. Tamsin Hollowell**. And here is his lantern, never lit, crushed in a closet opposite the Rookery door.', grants: ['f-roll-unticked'] },
    { id: 'c-letters', a: 'burned-letter', b: 'abbess-letter', title: 'The same worry', text: 'The bell fund. The Abbess. The Thaw. Both letters circle the same fear — and both are written by someone who owes the bell fund and dreads the Abbess.', grants: ['f-letter-match'] },
  ],
  puzzles: [
    {
      id: 'p-strongbox',
      title: 'Four rune dials',
      prompt: 'Each dial turns through the runes for 0–9. Corvin chose the code; what number would he never forget?',
      answers: ['1203'],
      input: 'numeric',
      length: 4,
      grants: ['ledger'],
      success: '*Clunk.* The dials line up and the lid springs open. Inside, on top of the coin purses: a slim black ledger.',
      failure: 'The dials grind and stick. Not that one.',
      hints: ['Who did Corvin love? Look at what he wore close to his heart.', 'Corvin set every lock to the year his wife died. The locket from his body has the dates.', 'Lirael died in 1203. Try 1203.'],
    },
    {
      id: 'p-ledger',
      title: 'The ledger’s cipher',
      prompt: 'The title line reads **GHEWV GXH DW WKH WKDZ**. Decode it (letters only).',
      answers: ['DEBTS DUE AT THE THAW'],
      input: 'text',
      grants: ['ledger-decoded'],
      success: 'The letters fall into place: **DEBTS DUE AT THE THAW**. Once you know the trick, the rest of the ledger reads easily.',
      failure: 'Gibberish still. Try shifting the letters a different way.',
      hints: ['Corvin wrote a note about his ciphers in a book margin — and Sela knows how he wrote them.', '“Step back by my moons.” Count the moons on his signet ring (three) and move each letter back three: G→D.', 'It reads DEBTS DUE AT THE THAW.'],
    },
  ],
  contradictions,
  accusation: {
    methods: [
      { id: 'm-stab', label: 'Stabbed him in his armchair with Captain Vane’s dagger' },
      { id: 'm-poison', label: 'Poisoned his nightcap cordial with Grey Widow’s-cap while he was at the lanterns, then stabbed the dead body to frame Captain Vane' },
      { id: 'm-tonic', label: 'Drugged him with poppy-and-lavender tonic and stabbed him in his sleep' },
      { id: 'm-late', label: 'Poisoned his cup at ten to one, then rang the bell to look innocent' },
      { id: 'm-curse', label: 'Laid a death-curse on his paper lantern' },
    ],
    motives: [
      { id: 'mo-wages', label: 'Revenge for docked wages' },
      { id: 'mo-indenture', label: 'To escape an apprenticeship contract' },
      { id: 'mo-wedding', label: 'To keep a secret marriage from the Guild' },
      { id: 'mo-pamphlet', label: 'To keep the “Grumpy Duke” pamphlets a secret' },
      { id: 'mo-ale', label: 'To hide the watered festival ale' },
      { id: 'mo-bell', label: 'To end the blackmail over the gambled-away bell fund before the Abbess came' },
    ],
    solution: { culprit: 'tamsin', method: 'm-poison', motive: 'mo-bell' },
    wrongCulprit: {
      roderick: '“That’s exactly what the inquisitor would say,” the Reeve says. “But a dead man doesn’t bleed, that dagger lay on the feast table for anyone to take, and Vane was holding the lantern pole and then standing at my side. Look at who was *not* where they claimed.”',
      sela: '“Sela was at the brazier with every eye on her from twenty to twelve,” says the Reeve, “and the snow says she went down the outer stair to the stable after. Check the roof and the yard again.”',
      fenwick: '“That boy never stopped playing from twenty to twelve,” the Reeve groans, “and then he was in a hayloft with his bride. Look again at who was missing from the roof.”',
      ysolde: '“Her ladyship painted her duck at the handout and held the ladder with Dagny until a quarter past, then went to bed — and Dagny heard her door shut and not a board creak after,” says the Reeve. “Being rude isn’t a crime. Who was missing while the Rookery stood empty?”',
      dagny: '“Corvin tasted her refill and toasted it at midnight,” says the Reeve, “and she ran the handout and the roof in front of all of us. Look for someone who slipped away.”',
      default: 'The Reeve shakes her head. “Not that one. Who could reach the decanter while the Rookery stood empty?”',
    },
    wrongMethod: {
      'm-stab': '“The wound barely bled,” says the Reeve. “He was dead before the knife went in. Look at what he drank.”',
      'm-tonic': '“Pink, flowery, no sediment — that’s not what’s in the decanter,” says the Reeve. “Check the Compendium again.”',
      'm-late': '“Ysolde heard him fall at twenty-five past twelve,” says the Reeve. “The poison was already in him by then. When could it really have gone in?”',
      'm-curse': '“Lanterns don’t kill people,” says the Reeve. “Spoons of mushroom powder do.”',
      default: '“You have the right person in mind,” the Reeve says carefully, “but not *how*. Go back to the decanter, the Compendium and the timeline.”',
    },
    wrongMotive: {
      default: '“You have the right person, and the right *how*,” says the Reeve. “But that’s not what Corvin held over them. Read the ledger and the letters again.”',
    },
    hints: [
      'Who could reach the decanter while the Rookery stood empty, between 23:30 and 00:12?',
      'Compare everyone’s claims about the roof with the lantern roll, Dagny’s headcount and the Reeve’s trip to the privy. Then ask what Corvin’s ledger held over that person.',
      'Brother Tamsin was missing from the roof, his lantern never flew, and Corvin was blackmailing him over the bell fund.',
    ],
    success:
      'Brother Tamsin sits down very slowly on the hearth bench. For a long moment he says nothing at all. Then, quietly, without a single hiccup: “I’m sorry. I am so sorry. I only wanted it to *stop*.”\n\nThe Reeve lays a gentle hand on his shoulder. Outside, the first light touches the snow.',
  },
  epilogue: {
    title: 'The Lantern That Never Flew',
    segments: [
      { text: 'At ten o’clock, Captain Vane carved the boar and left his dagger on the feast table, as everyone saw. It lay there, greasy and forgotten, through the evening.', clues: ['f-dagger-table', 'f-dagger-grease', 'feast-program'] },
      { text: 'At twenty past eleven Dagny refilled Corvin’s decanter, and he tasted it — perfect. At the lantern handout Brother Tamsin palmed the dagger, took his green lantern, and slipped away “to the privy”, while everyone else climbed the tower stair.', clues: ['f-refill', 'f-headcount', 'f-tamsin-late', 'f-stairs'] },
      { text: 'The Rookery has only a latch. Tamsin tipped a spoonful of Grey Widow’s-cap from his healer’s satchel into the decanter — spilling it over his cuff.', clues: ['f-latch', 'satchel-jar', 'robe', 'f-gwc-decanter'] },
      { text: 'Footsteps: the Reeve, heading for the privy. Tamsin dived into the linen closet, crushed his lantern, and — of course — hiccuped. He reached the roof at five to twelve without a lantern. His name was never ticked.', clues: ['f-reeve-privy', 'unlit-lantern', 'f-roll-unticked', 'f-tamsin-hiccups'] },
      { text: 'At midnight Corvin toasted the cordial. At twelve past he went down to his ritual. By twenty-five past he was dead — while Tamsin scrubbed tankards beside Dagny, building the perfect alibi for the wrong moment.', clues: ['f-toast', 'f-thump', 'f-dagny-tamsin', 'f-blue-lips'] },
      { text: 'At a quarter to one Tamsin went up. He stabbed the dead man with Vane’s dagger, rinsed the cup, burned his own begging letter — and when Lady Ysolde called through the wall, he rang the bell himself, thirteen minutes late.', clues: ['f-little-blood', 'f-gwc-basin', 'burned-letter', 'f-splash', 'f-alarm-gap'] },
      { text: 'Why? Three years ago Tamsin lost the temple’s bell fund at dice. Corvin found out and bled him every month. With the Abbess coming at the Thaw and nothing left to pay, the kindest man in the vale did the cruellest thing he could imagine.', clues: ['ledger-decoded', 'abbess-letter', 'f-letter-match', 'f-tamsin-gambling'] },
    ],
    closing:
      'The inquisitor arrives at dawn, finds the case closed, and is visibly disappointed not to hang anyone before breakfast. Captain Vane buys you both a drink. Sela and Fenwick, no longer secret, ask the Reeve to marry them properly — in public, with lanterns.\n\nThat night, {p1} and {p2} climb to the roof and light one more lantern between them. What you write inside it is nobody’s business but yours.',
  },
  logic: {
    tamsin: {
      means: { established: [{ all: ['satchel-jar', GWC] }, { all: ['robe', GWC] }, { all: ['f-tamsin-gwc', GWC] }] },
      opportunity: { established: [{ all: ['lantern-roll', 'unlit-lantern'] }, { all: ['f-reeve-privy', 'f-tamsin-hiccups'] }, 'f-headcount', 'f-tamsin-late'] },
      motive: { established: ['ledger-decoded', { all: ['burned-letter', 'abbess-letter'] }, 'f-tamsin-gambling'] },
    },
    sela: { opportunity: { cleared: [{ all: ['f-sela-brazier', 'footprints'] }, { all: ['f-headcount', 'f-lovers'] }, { all: ['lantern-roll', 'f-poem-fenwick'] }] } },
    fenwick: { opportunity: { cleared: [{ all: ['f-fenwick-lute', 'footprints'] }, { all: ['f-headcount', 'f-lovers'] }, { all: ['lantern-roll', 'f-poem-fenwick'] }] } },
    ysolde: { opportunity: { cleared: [{ all: ['f-ysolde-ladder', 'f-ysolde-swan'] }, 'f-headcount'] } },
    dagny: { opportunity: { cleared: [{ all: ['f-ysolde-ladder', 'f-toast'] }, 'f-dagny-busy', 'f-headcount'] } },
    roderick: { opportunity: { cleared: [{ all: ['f-roderick-pole', 'f-reeve-gate'] }, { all: ['f-headcount', 'gate-log'] }] } },
  },
  redHerrings: [
    { id: 'rh-dagger', description: 'Captain Vane’s dagger in the body', resolvedBy: ['f-dagger-grease', 'f-dagger-table', 'f-little-blood'] },
    { id: 'rh-sela-kit', description: 'The apprentice owns the same poison', resolvedBy: ['f-sela-seal', 'f-sela-brazier'] },
    { id: 'rh-lovers', description: 'Sela and Fenwick lie about where they were', resolvedBy: ['f-lovers', 'f-poem-fenwick'] },
    { id: 'rh-tonic', description: 'Lady Ysolde’s sleeping tonic and her lie about knowing Corvin', resolvedBy: ['f-tonic-pink', 'f-ysolde-secret'] },
    { id: 'rh-refill', description: 'Dagny refilled the decanter', resolvedBy: ['f-toast', 'f-refill'] },
  ],
  truth: [
    { t: 1260, who: ALL, where: 'common-room', what: 'Feast begins' },
    { t: 1290, who: ['corvin', 'roderick'], where: 'common-room', what: 'Wage quarrel' },
    { t: 1320, who: ['roderick'], where: 'common-room', what: 'Boar carved; dagger left on table' },
    { t: 1350, who: ['corvin', 'sela'], where: 'corridor', what: 'Indenture argument' },
    { t: 1380, end: 1400, who: ['corvin'], where: 'rookery', what: 'Corvin dresses' },
    { t: 1400, end: 1410, who: ['corvin', 'dagny'], where: 'rookery', what: 'Refill and tasting' },
    { t: 1410, end: 1415, who: ALL, where: 'common-room', what: 'Lantern handout; dagger palmed' },
    { t: 1415, end: 1425, who: ['tamsin'], where: 'rookery', what: 'Decanter poisoned' },
    { t: 1415, end: 1420, who: ['ysolde', 'sela', 'fenwick', 'roderick', 'dagny', 'corvin'], where: 'common-room', what: 'Handout continues' },
    { t: 1420, end: 1445, who: ['sela', 'fenwick'], where: 'roof', what: 'Brazier and lute' },
    { t: 1420, end: 1450, who: ['roderick'], where: 'roof', what: 'Lantern pole' },
    { t: 1420, end: 1452, who: ['corvin'], where: 'roof', what: 'Corvin on the roof' },
    { t: 1420, end: 1455, who: ['ysolde', 'dagny'], where: 'roof', what: 'Ladder; headcount' },
    { t: 1425, end: 1435, who: ['tamsin'], where: 'corridor', what: 'Hides in linen closet; Reeve hears hiccups' },
    { t: 1435, end: 1455, who: ['tamsin'], where: 'roof', what: 'Arrives late without lantern' },
    { t: 1440, who: ['corvin', 'roderick', 'ysolde', 'dagny', 'tamsin', 'sela', 'fenwick'], where: 'roof', what: 'Release and toast' },
    { t: 1445, end: 1498, who: ['sela', 'fenwick'], where: 'stable', what: 'Hayloft' },
    { t: 1450, end: 1500, who: ['roderick'], where: 'gatehouse', what: 'Gate watch with the Reeve' },
    { t: 1452, end: 1466, who: ['corvin'], where: 'rookery', what: 'Ritual nightcap; collapse' },
    { t: 1455, end: 1485, who: ['dagny', 'tamsin'], where: 'common-room', what: 'Tankards' },
    { t: 1455, end: 1460, who: ['ysolde'], where: 'common-room', what: 'Ysolde comes down' },
    { t: 1460, end: 1498, who: ['ysolde'], where: 'ysolde-room', what: 'Ysolde in bed; hears thump and splash' },
    { t: 1485, who: ['tamsin'], where: 'corridor', what: 'Goes up' },
    { t: 1490, end: 1498, who: ['tamsin'], where: 'rookery', what: 'Stabs body, rinses cup, burns letter' },
    { t: 1498, who: ['tamsin'], where: 'rookery', what: 'Raises the alarm' },
    { t: 1510, who: ['tamsin'], where: 'washhouse', what: 'Hides robe' },
  ],
};

export default lanternNight;
