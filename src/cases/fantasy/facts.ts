import type { Contradiction, Fact } from '../../engine/types';

/* Places used on the timeline (must match truth[].where):
   common-room, rookery, corridor, roof, stable, gatehouse, ysolde-room, sela-room, fenwick-room */

export const facts: Fact[] = [
  /* ---------- Chapter 1 ---------- */
  { id: 'f-reeve-account', kind: 'story', text: 'Reeve Odalys Fenn: the bell rang just before one. Brother Tamsin was in the Rookery doorway, white as milk, pointing at Captain Vane’s dagger in Corvin’s chest. The road is snowed in; the Duke’s inquisitor arrives at dawn and hangs whoever looks guiltiest.' },
  { id: 'f-alarm', kind: 'clue', text: 'Brother Tamsin raised the alarm at about two minutes to one (00:58). Corvin was dead in his armchair.', time: { start: 1498 }, place: 'rookery', who: ['tamsin'], about: ['tamsin'] },
  { id: 'f-little-blood', kind: 'clue', text: 'The stab wound barely bled. Corvin’s heart had already stopped when the dagger went in — the stabbing came *after* death.' },
  { id: 'f-blue-lips', kind: 'clue', text: 'Corvin’s lips and fingertips are tinged blue-grey. He looks as if he simply nodded off in his chair.' },
  { id: 'f-gwc-fast', kind: 'clue', text: 'The Compendium: Grey Widow’s-cap kills within a quarter of an hour, turns the lips blue-grey, tints water blue-grey and leaves a grey sediment. Temple healers carry it.' },
  { id: 'f-gwc-lips', kind: 'clue', text: 'Compared with the Compendium, the body shows every sign of Grey Widow’s-cap poisoning.' },
  { id: 'f-gwc-decanter', kind: 'clue', text: 'The grey sediment in the cordial decanter is powdered Grey Widow’s-cap. The nightcap itself was poisoned.' },
  { id: 'f-gwc-basin', kind: 'clue', text: 'The blue-grey basin water matches Grey Widow’s-cap: someone rinsed a poisoned cup in the washbasin.' },
  { id: 'f-gwc-sela', kind: 'clue', text: 'Sela tests the decanter with a drop of lye: it turns slate-grey. “Grey Widow’s-cap. A *lot* of it.”', about: ['sela'] },
  { id: 'f-ritual', kind: 'clue', text: 'Every Lantern Night, after the release, Corvin drinks one glass of plum cordial alone in his room to toast his late wife. Everyone at the inn knew the ritual.' },
  { id: 'f-refill', kind: 'clue', text: 'Dagny refilled Corvin’s cordial decanter in the Rookery at 23:20 while he dressed. He tasted it in front of her (“Perfect”), stoppered it himself, and went down with her to the lantern handout.', time: { start: 1400 }, place: 'rookery', who: ['dagny'], about: ['dagny'] },
  { id: 'f-toast', kind: 'clue', text: 'At midnight on the roof, Corvin toasted: “To Dagny’s cordial — I tasted it at twenty past eleven and it was perfect — and to my nightcap, waiting downstairs!” Alive and well.', time: { start: 1440 }, place: 'roof' },
  { id: 'f-corvin-down', kind: 'clue', text: 'Corvin left the roof for his room at about 00:12.', time: { start: 1452 } },
  { id: 'f-thump', kind: 'clue', text: 'Lady Ysolde, in the room next to the Rookery, heard a heavy thump through the wall at about 00:25.', time: { start: 1465 }, place: 'ysolde-room', who: ['ysolde'], about: ['ysolde'] },
  { id: 'f-splash', kind: 'clue', text: 'At about 00:50 Ysolde heard water splashing in the Rookery and a small gulping noise. She called “Who’s there?” No answer.', time: { start: 1490 }, place: 'ysolde-room', who: ['ysolde'], about: ['ysolde'] },
  { id: 'f-quarrel-wages', kind: 'clue', text: 'At 21:30 Corvin and Captain Vane had a loud public row over docked wages.', time: { start: 1290 }, place: 'common-room', who: ['roderick'], about: ['roderick'] },
  { id: 'f-quarrel-sela', kind: 'clue', text: 'At 22:30 Dagny overheard Sela and Corvin arguing in the corridor: she begged to be released; he laughed.', time: { start: 1350 }, place: 'corridor', who: ['sela'], about: ['sela'] },
  { id: 'f-dagger-table', kind: 'clue', text: 'Captain Vane carved the boar at 22:00 and left his dagger on the feast table. It lay there in plain sight for anyone to take, and was gone by the time Dagny cleared up after midnight.', time: { start: 1320 }, place: 'common-room', who: ['roderick'], about: ['roderick'] },
  { id: 'f-dagger-grease', kind: 'clue', text: 'The grease and rosemary on the dagger are from the roast boar: the blade went straight from the feast table to the Rookery, unwiped.', about: ['roderick'] },
  { id: 'f-tamsin-hiccups', kind: 'clue', text: 'Brother Tamsin hiccups when he is nervous. Or fibbing. He has been hiccuping on and off all night.', about: ['tamsin'] },
  { id: 'f-tamsin-common', kind: 'claim', text: 'Brother Tamsin: “From a quarter past midnight I was scrubbing tankards in the common room with Dagny. I couldn’t have hurt anyone!”', time: { start: 1455, end: 1485 }, place: 'common-room', who: ['tamsin'], about: ['tamsin'] },
  { id: 'f-dagny-tamsin', kind: 'clue', text: 'Dagny confirms: Brother Tamsin was with her in the common room from 00:15 until he went up “to bed” at 00:45.', time: { start: 1455, end: 1485 }, place: 'common-room', who: ['tamsin', 'dagny'], about: ['tamsin', 'dagny'] },
  { id: 'f-tamsin-found', kind: 'claim', text: 'Brother Tamsin: “I went up, saw his door ajar, looked in — and rang the bell at once!”', about: ['tamsin'], false: true },
  { id: 'f-tamsin-roof', kind: 'claim', text: 'Brother Tamsin: “I climbed to the roof with everyone at twenty to midnight and lit my lantern like a good pilgrim. Hic.”', time: { start: 1420, end: 1440 }, place: 'roof', who: ['tamsin'], about: ['tamsin'], false: true },
  { id: 'f-roderick-claim', kind: 'claim', text: 'Captain Vane: “I didn’t touch him. I left that dagger on the table after the carving and forgot it. Ask anyone.”', about: ['roderick'] },
  { id: 'f-ysolde-stranger', kind: 'claim', text: 'Lady Ysolde: “I had never laid eyes on Master Ashgrove before tonight.”', about: ['ysolde'], false: true },

  { id: 'f-stairs', kind: 'clue', text: 'The tower stair runs from the common room straight to the roof. The only way to the guest corridor and Corvin’s room is the main stair — from the roof you must come back down through the common room.' },
  { id: 'f-latch', kind: 'clue', text: 'Corvin’s door has only a latch. Anyone in the corridor could walk into the Rookery while he was out.' },
  { id: 'f-dagny-busy', kind: 'clue', text: 'Captain Vane: Dagny ran the whole show — handing out lanterns from 23:30, then bossing everyone on the roof until 00:15. She never left anyone’s sight.', time: { start: 1410, end: 1455 }, about: ['dagny'] },
  { id: 'f-letter-match', kind: 'clue', text: 'The burned begging letter and the Abbess’s letter speak of the same thing: the bell fund, and the Abbess coming at the Thaw. The begging letter was Brother Tamsin’s.', about: ['tamsin'] },

  /* ---------- Chapter 2 ---------- */
  { id: 'f-ledger-exists', kind: 'story', text: 'Sela: Corvin kept a black ledger of everyone’s secrets in the iron strongbox under his bed.', about: ['sela'] },
  { id: 'f-lock-year', kind: 'clue', text: 'Corvin set every lock he owned to the year his wife Lirael died.' },
  { id: 'f-cipher-moons', kind: 'clue', text: 'Corvin wrote his secrets in a shift cipher: “step back by my moons” — each letter moved back by the number of moons on his seal.' },
  { id: 'ledger-decoded', kind: 'clue', text: 'Decoded ledger: Corvin was blackmailing S.M. & F.P. (a secret wedding), Y.V. (the Grumpy Duke pamphlets), D.I. (watered ale), R.V. (desertion) and B.T. — Brother Tamsin — over the temple **bell fund** he gambled away. The Abbess arrives at the Thaw.' },
  { id: 'f-headcount', kind: 'clue', text: 'Dagny counted heads at the top of the tower stair at 23:40: everyone was on the roof — except Brother Tamsin, who came up puffing at about 23:55 saying he’d “been to the privy”.', time: { start: 1420, end: 1435 }, place: 'roof', who: ['sela', 'fenwick', 'ysolde', 'roderick', 'dagny'], about: ['tamsin', 'sela', 'fenwick', 'ysolde', 'roderick', 'dagny'] },
  { id: 'f-tamsin-late', kind: 'clue', text: 'Lady Ysolde: the friar wasn’t there when they climbed. He turned up just as the lighting began, around 23:55 — no lantern, red as a beet.', time: { start: 1435 }, place: 'roof', who: ['tamsin'], about: ['tamsin'] },
  { id: 'f-sela-brazier', kind: 'clue', text: 'Sela tended the lighting brazier from 23:40 and lit every lantern herself. She never left it until just after midnight.', time: { start: 1420, end: 1445 }, place: 'roof', who: ['sela'], about: ['sela'] },
  { id: 'f-fenwick-lute', kind: 'clue', text: 'Fenwick played the lute on the roof without stopping from 23:40 until just after midnight. (Everyone heard. Everyone.)', time: { start: 1420, end: 1445 }, place: 'roof', who: ['fenwick'], about: ['fenwick'] },
  { id: 'f-roderick-pole', kind: 'clue', text: 'Captain Vane held the long lantern pole on the roof from 23:40 until he left with the Reeve at 00:10. Nobody else could lift it.', time: { start: 1420, end: 1450 }, place: 'roof', who: ['roderick'], about: ['roderick'] },
  { id: 'f-ysolde-ladder', kind: 'clue', text: 'Lady Ysolde and Dagny held the lantern ladder together from 23:40 until they came down at 00:15.', time: { start: 1420, end: 1455 }, place: 'roof', who: ['ysolde', 'dagny'], about: ['ysolde', 'dagny'] },
  { id: 'f-ysolde-swan', kind: 'clue', text: 'During the whole lantern handout (23:30–23:40) Lady Ysolde sat in the common room painting a “swan” on her lantern. It looked like a duck. She then climbed with Dagny.', time: { start: 1410, end: 1420 }, place: 'common-room', who: ['ysolde'], about: ['ysolde'] },
  { id: 'f-reeve-gate', kind: 'clue', text: 'Reeve Fenn: from 00:10 until the alarm at 01:00 Captain Vane stood the gate watch with her and never left her sight.', time: { start: 1450, end: 1500 }, place: 'gatehouse', who: ['roderick'], about: ['roderick'] },
  { id: 'f-sela-room', kind: 'claim', text: 'Sela: “After the release I went straight to my room and slept.”', time: { start: 1445, end: 1498 }, place: 'sela-room', who: ['sela'], about: ['sela'], false: true },
  { id: 'f-fenwick-room', kind: 'claim', text: 'Fenwick: “After the release? My room. Composing. Alone. Very alone.”', time: { start: 1445, end: 1498 }, place: 'fenwick-room', who: ['fenwick'], about: ['fenwick'], false: true },
  { id: 'f-lovers', kind: 'clue', text: 'Sela and Fenwick confess: at 00:05 they slipped down the outer stair to the stable hayloft and stayed there until the alarm. They were married in secret a week ago — by Brother Tamsin.', time: { start: 1445, end: 1498 }, place: 'stable', who: ['sela', 'fenwick'], about: ['sela', 'fenwick'] },
  { id: 'f-poem-fenwick', kind: 'clue', text: 'The loopy S’s match: the hayloft love poem is in Fenwick’s hand, written to Sela.', about: ['fenwick', 'sela'] },
  { id: 'f-sela-seal', kind: 'clue', text: 'Sela’s own jar of Grey Widow’s-cap still has its dusty wax seal: it hasn’t been opened in months.', about: ['sela'] },
  { id: 'f-tonic-pink', kind: 'clue', text: 'Lady Ysolde’s tonic is poppy-and-lavender: pink, flowery and sediment-free. It is not what killed Corvin.', about: ['ysolde'] },
  { id: 'f-ysolde-secret', kind: 'clue', text: 'Lady Ysolde admits she writes “The Grumpy Duke” — and that Corvin had been bleeding her for it. “I’d have *paid* him forever rather than poison anyone. Poison is so… unoriginal.”', about: ['ysolde'] },
  { id: 'f-roderick-secret', kind: 'clue', text: 'Captain Vane admits he left the Duke’s guard at Fallow Ford — to carry a wounded friend home. Corvin docked his wages to keep quiet about it.', about: ['roderick'] },
  { id: 'f-dagny-secret', kind: 'clue', text: 'Dagny admits she waters the festival ale. “Lantern Night is long and my guests are short.”', about: ['dagny'] },
  { id: 'f-tamsin-gwc', kind: 'clue', text: 'Brother Tamsin admits he carries Grey Widow’s-cap in his healer’s satchel: “One pinch for the sleepless. Every temple healer does.”', about: ['tamsin'] },

  /* ---------- Chapter 3 ---------- */
  { id: 'f-reeve-privy', kind: 'clue', text: 'Reeve Fenn: at 23:45 she went down to the privy at the end of the upstairs corridor. Nobody else was there — but someone inside the linen closet was hiccuping.', time: { start: 1425 }, place: 'corridor', about: ['tamsin'] },
  { id: 'f-roll-unticked', kind: 'clue', text: 'Seven lanterns flew. The only name on the roll never ticked as lit is Brother Tamsin’s — and his lantern lies unlit in the linen closet, beside the Rookery.', about: ['tamsin'] },
  { id: 'f-roof-exposed', kind: 'clue', text: 'Brother Tamsin’s story of being on the roof from 23:40 has collapsed: he was in the upstairs corridor during the very minutes Corvin’s room stood empty.', about: ['tamsin'] },
  { id: 'f-alarm-gap', kind: 'clue', text: 'Tamsin left the common room at 00:45 but only rang the bell at 00:58 — thirteen minutes, not “at once”. Just when Ysolde heard splashing next door.', about: ['tamsin'] },
  { id: 'f-tamsin-gambling', kind: 'clue', text: 'Brother Tamsin breaks down: he lost the temple bell fund at dice in Saltmere, Corvin found out, and he has been paying ever since. “But I didn’t — hic — I wouldn’t —”', about: ['tamsin'] },
];

export const contradictions: Contradiction[] = [
  {
    id: 'k-roof',
    claim: 'f-tamsin-roof',
    disprovedBy: { any: ['f-headcount', 'f-tamsin-late', 'f-roll-unticked', 'f-reeve-privy'] },
    text: 'The friar was *not* on the roof from 23:40. Dagny’s headcount, Ysolde’s memory, the unticked lantern roll and the Reeve’s hiccuping closet all put him somewhere else — in the empty upstairs corridor, next to the Rookery.',
    grants: ['f-roof-exposed'],
  },
  {
    id: 'k-found',
    claim: 'f-tamsin-found',
    disprovedBy: { all: ['f-dagny-tamsin', 'f-alarm'] },
    text: 'He went up at 00:45 but rang the bell at 00:58. What was he doing for thirteen minutes?',
    grants: ['f-alarm-gap'],
  },
  {
    id: 'k-sela',
    claim: 'f-sela-room',
    disprovedBy: { any: ['footprints', 'poem', 'f-lovers'] },
    text: 'Sela didn’t go to her room — the footprints and the hayloft poem say she went to the stable with Fenwick.',
    grants: ['f-lovers'],
  },
  {
    id: 'k-fenwick',
    claim: 'f-fenwick-room',
    disprovedBy: { any: ['f-poem-fenwick', 'footprints', 'f-lovers'] },
    text: 'Fenwick wasn’t “composing alone” — his poem and his boots put him in the hayloft with Sela.',
    grants: ['f-lovers'],
  },
  {
    id: 'k-ysolde',
    claim: 'f-ysolde-stranger',
    disprovedBy: { any: ['ledger-decoded', 'pamphlet'] },
    text: 'Lady Ysolde knew Corvin very well: he was blackmailing her over her satirical pamphlets.',
    grants: ['f-ysolde-secret'],
  },
];
