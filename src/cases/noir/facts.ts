import type { Contradiction, Fact } from '../../engine/types';

/* Places used on the timeline (must match truth[].where):
   platform, dining, galley, lounge, observation, car-b, b4, b5, car-a, baggage
   Train order, front to back: baggage · car A · car B · dining (galley at its front) · lounge · observation */

const SIX = ['teddy', 'vivian', 'colonel', 'penelope', 'lionel', 'brandt'];

export const facts: Fact[] = [
  /* ---------- Chapter 1 ---------- */
  { id: 'f-quill-account', kind: 'story', text: 'Inspector Mabel Quill: Penelope Ashby found Crane dead in B4 at half past midnight. The Meridian will not stop before Port Celeste at 06:40 — so the killer is still aboard, and the Inspector, ankle in plaster, has deputised you.' },
  { id: 'f-found', kind: 'clue', text: 'Penelope Ashby found the body at 00:30, when she knocked at B4 with his letters and the door swung open.', time: { start: 1470 }, place: 'b4', who: ['penelope'], about: ['penelope'] },
  { id: 'f-dinner', kind: 'clue', text: 'At dinner Crane announced he had sold “his” song, “Moonlight on the Meridian”, to Silver Screen Studios for $50,000 — and that Vivian Lark was replaced in the picture. Vivian threw her gin at him (“I could kill you!”), the Colonel muttered about shooting him, Lionel asked for money and was laughed at, Penelope said nothing, Dr Brandt left early — and Teddy the pianist went as white as his jacket.', time: { start: 1320, end: 1380 }, place: 'dining', who: SIX, about: SIX },
  { id: 'f-dress', kind: 'clue', text: 'Who wore what tonight: the Colonel and Lionel in black tails, Dr Brandt in tweed (on principle), the stewards in Meridian plum — and Teddy Marchetti in the only white dinner jacket on the train.', about: ['teddy', 'colonel', 'lionel', 'brandt'] },
  { id: 'f-layout', kind: 'clue', text: 'Train order, front to back: Baggage Car, Sleeping Car A, Sleeping Car B, Dining Car (galley at its front end), Lounge Car, Observation Car. From the Lounge Car to Car B you go forward through the Dining Car. From the Observation Car you can only go forward by walking the whole Lounge Car aisle, past the armchairs.' },
  { id: 'f-pianola', kind: 'clue', text: 'Finch: the lounge piano is a pianola — a player-piano. Load a paper roll and it plays itself, flawlessly. Teddy calls it “the competition”.', about: ['teddy'] },
  { id: 'f-tunnel-soot', kind: 'clue', text: 'Finch: open a window in the Grenmoor Tunnel and soot pours in like a coalman’s sneeze. Nowhere else on the line does that.' },
  { id: 'f-soot-body', kind: 'clue', text: 'A film of fresh, oily soot lies over everything in B4 — the desk, the carpet and Crane himself, slumped at his desk. A window was opened somewhere very sooty.' },
  { id: 'f-window', kind: 'clue', text: 'B4’s window latch has been forced up from the inside in a hurry and a long soot streak runs down the frame. Someone opened the window wide — and shut it again.' },
  { id: 'f-opener-clean', kind: 'clue', text: 'The silver letter-opener on Crane’s desk lies in a clean, soot-free outline: it has not moved since before the soot came in. Not the weapon.' },
  { id: 'f-tod-tunnel', kind: 'clue', text: 'Soot only pours in when a window is opened inside the Grenmoor Tunnel (23:52–23:58), and the soot settled on Crane *after* he slumped. He was struck down during the tunnel.', time: { start: 1432, end: 1438 }, place: 'b4' },
  { id: 'f-punched', kind: 'clue', text: 'Conductor Finch punched Crane’s ticket in B4 at 23:48. Crane was alive, complaining about the heating, and ordered cocoa “at midnight sharp”.', time: { start: 1428 }, place: 'b4', who: ['finch'] },
  { id: 'f-cocoa-cold', kind: 'clue', text: 'At midnight exactly Benny the steward knocked at B4 with the cocoa. No answer. The tray was left at the door — the cup still full and stone cold when you found it.', time: { start: 1440 }, place: 'car-b', who: ['benny'] },
  { id: 'f-tod-cocoa', kind: 'clue', text: 'Alive at 23:48; not answering his own midnight cocoa at 00:00. Augustus Crane died between 23:48 and midnight.', time: { start: 1428, end: 1440 }, place: 'b4' },
  { id: 'f-blow', kind: 'clue', text: 'Dr Brandt: a single blow to the back of the head from something heavy and rounded. No struggle, no blade, no bullet, no poison, no strangling.' },
  { id: 'f-finch-vivian', kind: 'clue', text: 'Finch saw Vivian Lark leave B4 in tears at 23:25.', time: { start: 1405 }, place: 'car-b', who: ['vivian', 'finch'], about: ['vivian'] },
  { id: 'f-heard-piano', kind: 'clue', text: 'Everyone in the Lounge Car heard the piano all through the Moonlight Hour — except inside the tunnel, when nobody could hear a thing over the roar.', about: ['teddy', 'vivian', 'colonel'] },
  { id: 'f-fumbles', kind: 'clue', text: 'Teddy fumbles the bridge of “Moonlight on the Meridian” every single night — by his own cheerful admission.', about: ['teddy'] },
  { id: 'f-palms-dark', kind: 'clue', text: 'In the Moonlight Hour only the little table candle-lamps are lit. The piano stands at the front end of the Lounge Car behind a screen of potted palms, in darkness: from the armchairs you can hear the pianist but not see him.', about: ['teddy'] },
  { id: 'f-front-door', kind: 'clue', text: 'The piano bench is two steps from the Lounge Car’s front vestibule door, which Finch oils weekly. It opens without a sound — and leads straight into the Dining Car.', about: ['teddy'] },
  { id: 'f-hatch', kind: 'clue', text: 'The galley hatch looks out on the Dining Car aisle at waist height: from inside you see the jacket of anyone walking past, but rarely their face.' },
  { id: 'f-revolver-clean', kind: 'clue', text: 'The Colonel’s revolver is fully loaded, clean and smells of oil, not powder. It has not been fired tonight.', about: ['colonel'] },
  { id: 'f-colonel-motive', kind: 'clue', text: 'Crane’s newspaper column mocked the Colonel’s old regiment as “a march of stately confusion led by a walrus in a sash”. The Colonel is the walrus.', about: ['colonel'] },
  { id: 'f-brandt-motive', kind: 'clue', text: 'Dr Brandt put his savings into Crane’s show *Moonbeams & Mayhem*, which closed after three nights. Crane kept the money.', about: ['brandt'] },
  { id: 'f-brandt-bag', kind: 'clue', text: 'Dr Brandt’s bag holds a stethoscope, bandages, sticking plaster and peppermints. Nothing heavy, nothing rounded, nothing missing.', about: ['brandt'] },
  { id: 'f-lionel-heir', kind: 'clue', text: 'Lionel Crane is his uncle’s heir — and his uncle’s debtor.', about: ['lionel'] },
  { id: 'f-teddy-alibi', kind: 'claim', text: 'Teddy: “I played straight through from eleven till half past twelve. Never left the bench. Ask anyone — they all heard me.”', time: { start: 1380, end: 1470 }, place: 'lounge', who: ['teddy'], about: ['teddy'], false: true },
  { id: 'f-teddy-request', kind: 'claim', text: 'Teddy: “At ten to twelve a request came up — ‘Moonlight on the Meridian’, for the lady in lilac. Who am I to refuse a lady?”', about: ['teddy'], false: true },
  { id: 'f-vivian-never', kind: 'claim', text: 'Vivian: “I never went near his compartment tonight. I wouldn’t give him the satisfaction.”', about: ['vivian'], false: true },
  { id: 'f-vivian-lounge', kind: 'claim', text: 'Vivian: “From half past eleven till half past twelve I was in armchair three in the Lounge Car, drinking to my ruined career.”', time: { start: 1410, end: 1470 }, place: 'lounge', who: ['vivian'], about: ['vivian'] },
  { id: 'f-colonel-lounge', kind: 'claim', text: 'The Colonel: “Armchair four, Lounge Car, the entire Moonlight Hour. Like a sentry.”', time: { start: 1410, end: 1470 }, place: 'lounge', who: ['colonel'], about: ['colonel'] },
  { id: 'f-colonel-saw-vivian', kind: 'clue', text: 'The Colonel: Miss Lark sat across the aisle from him the whole Moonlight Hour; she only left her chair to sign for drinks at the bar with him at 23:55.', time: { start: 1410, end: 1470 }, place: 'lounge', who: ['vivian'], about: ['vivian'] },
  { id: 'f-vivian-saw-colonel', kind: 'clue', text: 'Vivian: the Colonel never left armchair four all hour, except to fetch drinks from the bar with her during the tunnel (“too loud to talk, darling, so we drank”).', time: { start: 1410, end: 1470 }, place: 'lounge', who: ['colonel'], about: ['colonel'] },
  { id: 'f-brandt-obs', kind: 'claim', text: 'Dr Brandt: “I was in the Observation Car from about twenty-five to twelve until ten past, waiting for the moon.”', time: { start: 1415, end: 1450 }, place: 'observation', who: ['brandt'], about: ['brandt'] },
  { id: 'f-penelope-typing', kind: 'claim', text: 'Penelope: “After dinner I was typing in B5 until I took him his letters at half past twelve.”', time: { start: 1380, end: 1470 }, place: 'b5', who: ['penelope'], about: ['penelope'], false: true },
  { id: 'f-lionel-dining', kind: 'claim', text: 'Lionel: “I was in the Dining Car all evening, old thing. Brandy, more brandy, then midnight.”', time: { start: 1380, end: 1445 }, place: 'dining', who: ['lionel'], about: ['lionel'], false: true },

  /* ---------- Chapter 2 ---------- */
  { id: 'f-vivian-visit', kind: 'clue', text: 'Vivian admits she went to B4 at 23:20 to beg for her part back. He laughed. She left at 23:25 in tears, forgetting her scarf. He was alive and gloating.', time: { start: 1400, end: 1405 }, place: 'b4', who: ['vivian'], about: ['vivian'] },
  { id: 'f-code-habit', kind: 'clue', text: 'Penelope: Crane always set his briefcase lock to the number of the train he was travelling on. “He thought it was clever. It was the only thing he never forgot.”', about: ['penelope'] },
  { id: 'f-lyre-penelope', kind: 'clue', text: 'Penelope: Crane never travelled without his Golden Lyre — eight pounds of bronze on a round base. It sat in its case on the luggage shelf so he could admire it. Now it is gone.', about: ['penelope'] },
  { id: 'f-lyre-missing', kind: 'clue', text: 'The empty case held the Golden Lyre: a statuette on a heavy, round bronze base, eight pounds of it. Heavy and rounded — and missing.' },
  { id: 'f-no-weapon', kind: 'clue', text: 'Finch and Benny have searched every car, every bin and every bunk. No statuette, nothing heavy and rounded unaccounted for, anywhere on the train.' },
  { id: 'f-sole-credit', kind: 'clue', text: 'The studio’s telegram: contract signed, $50,000 — CREDIT CRANE ALONE. Any rival claim cancels everything. Whoever really wrote the song could sink the whole deal.' },
  { id: 'f-teddy-claim', kind: 'clue', text: 'Teddy Marchetti has been demanding credit for “Moonlight on the Meridian”, and Crane meant to have him blacklisted from every club in the country to keep him quiet.', about: ['teddy'] },
  { id: 'f-penelope-motive', kind: 'clue', text: 'Penelope wrote Crane’s lyrics for two years without credit. He kept her letters of reference locked in his trunk and meant to dismiss her at Port Celeste.', about: ['penelope'] },
  { id: 'f-typewriter-quiet', kind: 'clue', text: 'Finch: Miss Ashby’s typewriter clattered away in B5 after dinner — and went quiet at about twenty to twelve.', time: { start: 1420 }, place: 'car-b', about: ['penelope'] },
  { id: 'f-finch-car-a', kind: 'clue', text: 'Finch was turning down beds in Car A from 23:49 until 00:05. Earlier Miss Ashby had gone forward to the Baggage Car (23:40), then young Mr Crane (23:45). Nobody came back past him until five past twelve — when the pair came back together, very pink.', time: { start: 1429, end: 1446 }, place: 'car-a', who: ['finch'], about: ['penelope', 'lionel'] },
  { id: 'f-benny-closed', kind: 'clue', text: 'Benny: the Dining Car closed at 23:30 sharp. He shooed Mr Lionel out (three brandies, unpaid) and nobody sat down in it again all night.', time: { start: 1410 }, place: 'dining', who: ['lionel', 'benny'], about: ['lionel'] },
  { id: 'f-penelope-account', kind: 'clue', text: 'Penelope confesses: from 23:40 she was in the Baggage Car picking the lock of Crane’s trunk for her stolen references. Lionel blundered in at 23:45 after his IOUs. They agreed to say nothing and walked back together at 00:05 — as far as B5, where the cocoa tray was already sitting outside B4, next door.', time: { start: 1420, end: 1445 }, place: 'baggage', who: ['penelope'], about: ['penelope', 'lionel'] },
  { id: 'f-lionel-account', kind: 'clue', text: 'Lionel confesses: from 23:45 until 00:05 he was in the Baggage Car with Penelope, rifling his uncle’s trunk for his IOUs. He walked her back to B5 — the cocoa tray was already outside B4.', time: { start: 1425, end: 1445 }, place: 'baggage', who: ['lionel', 'penelope'], about: ['lionel', 'penelope'] },
  { id: 'f-aisle-vivian', kind: 'clue', text: 'Vivian: nobody walked up the Lounge Car aisle from the Observation Car between the doctor going back at about 23:35 and the doctor coming forward at 00:10. “I was watching that aisle for producers.”', time: { start: 1415, end: 1450 }, place: 'lounge', about: ['brandt'] },
  { id: 'f-aisle-colonel', kind: 'clue', text: 'The Colonel: nobody came up the aisle from the Observation Car until the doctor at ten past twelve. “Not a mouse. I’d have challenged it.”', time: { start: 1415, end: 1450 }, place: 'lounge', about: ['brandt'] },

  /* ---------- Chapter 3 ---------- */
  { id: 'f-perfect-bridge', kind: 'clue', text: 'Vivian and the Colonel: during the request (23:50 to 00:01) the tricky bridge of “Moonlight” was played *perfectly* — twice, just before and just after the tunnel — for the first time all week. In the encore straight afterwards it was fumbled again.', time: { start: 1430, end: 1441 }, place: 'lounge', about: ['teddy'] },
  { id: 'f-white-jacket', kind: 'clue', text: 'Benny: at about 23:51 a man in a white dinner jacket hurried past the galley hatch, heading forward towards Car B. He saw the jacket, not the face.', time: { start: 1431 }, place: 'dining', about: ['teddy'] },
  { id: 'f-palm-soot', kind: 'clue', text: 'Sooty black fingermarks on the palm fronds beside the piano, at shoulder height — someone pushed back through the palms with soot on their hands.', about: ['teddy'] },
  { id: 'f-cuffs-soot', kind: 'clue', text: 'The soot on the pianist’s cuffs is the same black, oily tunnel soot that filled B4. Only someone at that window during the tunnel could have collected it.', about: ['teddy'] },
  { id: 'f-roll-covers', kind: 'clue', text: 'An eleven-minute roll started at 23:50 plays until 00:01 — covering the whole tunnel, 23:52 to 23:58, with two minutes to spare before it and three after.', about: ['teddy'] },
  { id: 'f-pianola-how', kind: 'clue', text: 'Finch: to make the pianola play you slide in a roll and push one brass lever under the keyboard. Afterwards the roll must be rewound by hand. The Line keeps a “Moonlight on the Meridian” roll aboard because everyone asks for it.' },
  { id: 'f-self-request', kind: 'clue', text: 'The loopy hand and the double exclamation marks on the “admirer’s” request card match the pencil scrawl on Teddy’s sheet music. Teddy wrote his own request.', about: ['teddy'] },
  { id: 'f-alibi-broken', kind: 'clue', text: 'Teddy’s alibi is gone: from 23:50 to 00:01 the pianola played “Moonlight on the Meridian” by itself while the bench behind the palms stood empty.', about: ['teddy'] },
  { id: 'f-song-stolen', kind: 'clue', text: 'Teddy’s pencil score of “Moonlight on the Meridian” is dated 1924 — three years before Crane “wrote” it. Crane stole the song and sold it for $50,000.', about: ['teddy'] },
  { id: 'f-teddy-song', kind: 'clue', text: 'Teddy admits he wrote “Moonlight on the Meridian” in a Halloway boarding house in 1924, played it for Crane in 1926 — and watched Crane sell it under his own name.', about: ['teddy'] },
];

export const contradictions: Contradiction[] = [
  {
    id: 'k-teddy',
    claim: 'f-teddy-alibi',
    disprovedBy: {
      any: [
        { all: ['pianola-roll', 'f-pianola'] },
        'f-perfect-bridge',
        { all: ['f-white-jacket', 'f-dress'] },
        'f-cuffs-soot',
        'f-palm-soot',
      ],
    },
    text: 'The piano played on — but the pianist didn’t. A pianola roll that lasts exactly through the tunnel, a bridge played perfectly by a man who always fumbles it, a white dinner jacket passing the galley hatch, and tunnel soot on his cuffs and the palms.',
    grants: ['f-alibi-broken'],
  },
  {
    id: 'k-request',
    claim: 'f-teddy-request',
    disprovedBy: 'f-self-request',
    text: 'There was no admirer. The request card is in Teddy’s own hand: he arranged his own cue to leave.',
    grants: ['f-self-request'],
  },
  {
    id: 'k-vivian',
    claim: 'f-vivian-never',
    disprovedBy: { any: ['scarf', 'f-finch-vivian'] },
    text: 'Her own scarf lay on his berth, and Finch saw her leave B4 in tears at 23:25.',
    grants: ['f-vivian-visit'],
  },
  {
    id: 'k-penelope',
    claim: 'f-penelope-typing',
    disprovedBy: { any: ['typewriter-page', 'f-typewriter-quiet', 'f-finch-car-a', 'f-lionel-account'] },
    text: 'Her typewriter stopped mid-word at 23:38 and went cold, and Finch saw her go forward to the Baggage Car.',
    grants: ['f-penelope-account'],
  },
  {
    id: 'k-lionel',
    claim: 'f-lionel-dining',
    disprovedBy: { any: ['menu', 'f-benny-closed', 'f-finch-car-a', 'f-penelope-account'] },
    text: 'The Dining Car closed at 23:30 sharp and Benny shooed him out. He was in the Baggage Car, not at the brandy.',
    grants: ['f-lionel-account'],
  },
];
