import type { Evidence } from '../../engine/types';

export const evidence: Evidence[] = [
  /* ---------------- Chapter 1 ---------------- */
  {
    id: 'ticket',
    name: 'Crane’s ticket',
    icon: 'ticket',
    short: 'Berth B4. Punched with a little crescent moon.',
    description:
      'A stiff cream first-class ticket from Crane’s writing desk, still crisp — he never let anyone near it until late. Finch’s punch has bitten a neat **crescent moon** out of one corner.',
    document: {
      style: 'card',
      title: 'THE MERIDIAN LINE',
      body:
        '**Meridian Express — Train No. 714**\nHalloway Central → Port Celeste\nFirst Class Sleeper · **Berth B4**\n\nPassenger: *A. Crane, Esq.*\n\n*Not transferable. Not refundable. Not to be used as a coaster.*',
    },
  },
  {
    id: 'soot',
    name: 'Handkerchief of soot',
    icon: 'cloth',
    short: 'Wiped from Crane’s desk. Black, oily, fresh.',
    description:
      'You run a handkerchief across the writing desk in B4 and it comes away **black**. Fine, oily, coal-smelling soot lies over everything in the compartment like a grey snowfall: the carpet, the blotter, the silk dressing gown — and the back of Crane’s collar.',
  },
  {
    id: 'lyre-case',
    name: 'Empty velvet travelling case',
    icon: 'box',
    short: 'Lyre-shaped hollow. Nothing in it.',
    description:
      'A handsome walnut travelling case from the luggage shelf, lined with crimson velvet. It lies open and **empty**: the velvet is pressed into a hollow shaped like a small harp on a heavy round base. A fine film of soot lies inside the hollow too — whatever lived here was already gone when the soot came in. A brass plaque on the lid reads:',
    document: { style: 'card', body: '**THE GOLDEN LYRE**\n*Songwriter of the Year, 1927*\nAugustus Crane' },
  },
  {
    id: 'scarf',
    name: 'Lilac silk scarf',
    icon: 'cloth',
    short: 'On Crane’s berth. Monogrammed V.L.',
    description:
      'A long scarf of lilac silk, flung across the berth. It smells of expensive violets and embroidered in one corner are the initials **V.L.** It is not torn, knotted or creased — just abandoned, the way one abandons a scarf during a dramatic exit.',
  },
  {
    id: 'cocoa-tray',
    name: 'The midnight cocoa',
    icon: 'tray',
    short: 'Left outside B4. Full, cold, untouched.',
    description:
      'A silver tray on the corridor floor outside B4: a pot of cocoa, a cup poured and never lifted — stone cold, with a wrinkled skin on top — and two shortbread biscuits nobody ate. A card is tucked under the saucer.',
    document: { style: 'note', body: '**B4 — Mr Crane — cocoa at MIDNIGHT SHARP**\n*(or else — A.C.)*\n\nKnocked 12:00 on the dot. No answer. Left at door. — B.' },
  },
  {
    id: 'timetable',
    name: 'Timetable card',
    icon: 'clock',
    short: 'Train No. 714. Tunnel, viaduct, Moonlight Hour.',
    description: 'A framed timetable card from the wall of Car B. Every compartment and table on the train has one; Finch is very proud of them.',
    document: {
      style: 'menu',
      title: 'Meridian Express — Train No. 714',
      body:
        '**21:30** — Depart Halloway Central\n**22:00** — Dinner in the Dining Car *(the Dining Car closes at 23:30 sharp)*\n**23:30 – 00:30** — *The Moonlight Hour* in the Lounge Car: candle-lamps & piano\n**23:52** — Enter the **Grenmoor Tunnel**\n**23:58** — Leave the Grenmoor Tunnel\n**00:05** — The **Celeste Viaduct**: moonlight on the sea (best from the Observation Car)\n**06:40** — Arrive Port Celeste\n\n*Passengers are earnestly requested to keep all windows CLOSED in the Grenmoor Tunnel, on account of the soot.*',
    },
  },
  {
    id: 'menu',
    name: 'Dining car menu',
    icon: 'plate',
    short: 'Tonight’s dinner. And the closing time.',
    description: 'A gilt-edged menu card from Crane’s table, with a gin stain the shape of Australia. Someone has pencilled a tally on the back.',
    document: {
      style: 'menu',
      title: 'The Meridian Dining Car — Dinner',
      body:
        'Consommé Celeste\nSole Meridian, beurre blanc\nNoisettes of lamb, pommes Anna\n*Bombe “Moonlight”*\nCoffee & petits fours\n\n**The Dining Car closes at 23:30 sharp.**\n*The Steward thanks you for not lingering.*\n\n*(pencil, on the back:)* Mr L. Crane — 3 brandies — *“put it on Uncle”*. Shown out 23:30. — B.',
    },
  },
  {
    id: 'bar-chits',
    name: 'Honour-bar chits',
    icon: 'card',
    short: 'Signed drinks from the Lounge Car bar.',
    description: 'During the Moonlight Hour the Lounge Car bar is an honour bar: you pour, note the time from the bar clock, and sign. These are tonight’s chits from the honour box.',
    document: {
      style: 'receipt',
      title: 'Lounge Car — Honour Bar',
      body:
        '*Kindly note the time by the bar clock and sign. The Meridian trusts you. Mostly.*\n\n23:31 — 1 champagne cocktail — **V. Lark** (armchair 3)\n23:33 — 1 whisky & soda — **Col. H. Pembrook** (armchair 4)\n23:55 — 2 gin fizz — **V. Lark** — *“one is for courage”*\n23:55 — 1 whisky, large, no soda, no nonsense — **H.P.**\n00:09 — 1 ginger ale for the pianist, after the encore, on the house — **T.M.** ♪',
    },
  },
  {
    id: 'sheet-music',
    name: 'Sheet music',
    icon: 'music',
    short: 'From the piano. Heavily scribbled on.',
    description: 'The printed sheet music on the lounge piano’s stand, soft with use. Someone has argued with it in thick pencil.',
    document: {
      style: 'note',
      title: 'MOONLIGHT ON THE MERIDIAN — fox-trot',
      body:
        '*Words & Music by AUGUSTUS CRANE · © 1927 Crane Music Ltd.*\n\n*(across bars 17–24, in thick pencil:)* **THE BRIDGE!! PRACTISE!!**\n*(margin:)* left hand — WHY\n*(margin:)* bar 21 — every night, every NIGHT\n*(very small, at the bottom:)* it went better in the old key',
    },
  },
  {
    id: 'doctors-note',
    name: 'Dr Brandt’s notes',
    icon: 'note',
    short: 'A physician’s findings, neatly written.',
    description: 'Dr Brandt writes his findings on the back of a Meridian luncheon card in a small, precise hand.',
    document: {
      style: 'note',
      title: 'The deceased, A. Crane — F. Brandt, M.D.',
      body:
        '1. A **single blow** to the back of the head from something **heavy and rounded**. One blow; no more was needed. Death almost at once.\n2. Seated at the desk, back to the door. **No struggle.**\n3. No blade, no bullet, no marks at the throat. No sign of poison.\n4. Soot lies over his hair, collar and shoulders: it settled **after** he slumped forward.\n5. Still warm at 00:40. Consistent with death within the hour or so before.\n\n*I am sorry for it. I did not like him, but I am sorry for it. — F.B.*',
    },
  },
  {
    id: 'ticket-log',
    name: 'Conductor’s log',
    icon: 'ledger',
    short: 'Finch’s night, minute by minute.',
    description: 'Conductor Finch’s log for tonight, in fussy copperplate with a ruler-straight margin. He hands it over as if surrendering a firstborn.',
    document: {
      style: 'log',
      title: 'Conductor’s Log — Train 714 — O. Finch',
      body:
        '21:35 — All aboard. Rain. Dining Car reports the champagne “adequate”.\n21:45 — Tickets punched, Cars A & B, except **B4** (Mr Crane “not to be disturbed”; door shut on my hat).\n23:25 — Car B. **Miss Lark leaving B4 in tears.** Not my business. Noted anyway.\n23:47 — B4 rings: heating “arctic”.\n23:48 — **B4 ticket punched at last. Mr Crane alive** and complaining. Orders cocoa “at midnight SHARP”. Passed to the steward.\n23:52 — Grenmoor Tunnel. 23:58 — Out. All well.\n00:00 — Steward reports **B4 does not answer**. Tray left at the door.\n00:30 — ALARM. Miss Ashby. Mr Crane dead in B4. Inspector Quill informed. Heaven help us.',
    },
  },
  {
    id: 'revolver',
    name: 'The Colonel’s revolver',
    icon: 'key',
    short: 'Service revolver. Loaded, oiled, cold.',
    description:
      'A heavy old service revolver, surrendered by the Colonel with enormous ceremony. All six chambers are loaded. The barrel is clean and smells of gun oil, not powder. It has not been fired tonight — possibly not this decade.',
  },
  /* ---------------- Chapter 2 ---------------- */
  {
    id: 'briefcase',
    name: 'Crane’s briefcase',
    icon: 'box',
    short: 'Pigskin. Three brass dials. Locked.',
    description: 'A fat pigskin briefcase from under Crane’s berth, monogrammed **A.C.** in gold. The lock has **three brass dials**, each turning 0 to 9.',
    puzzle: 'p-briefcase',
    revealed: {
      short: 'Open. Papers, contracts, a diary.',
      description: 'The briefcase is open. Inside: a contract on heavy studio paper, a leather diary, a will, a crumpled note, and a telegram covered in nonsense words.',
    },
  },
  {
    id: 'contract',
    name: 'The film contract',
    icon: 'scroll',
    short: 'Silver Screen Studios. $50,000.',
    description: 'A contract on thick cream paper, signed in Crane’s triumphant scrawl. One clause has been read so often the fold is soft.',
    document: {
      style: 'letter',
      title: 'SILVER SCREEN STUDIOS, INC. — Memorandum of Agreement',
      body:
        'The Author, **Mr Augustus Crane**, grants to the Studio all picture rights in the song **“Moonlight on the Meridian”**, *words and music by Augustus Crane*, for the sum of **FIFTY THOUSAND DOLLARS ($50,000)**.\n\n**Clause 9.** The Author warrants that he is the **sole** creator of the said song. Should **any rival claim** to its authorship be made, this Agreement shall be **void** and all monies returned.\n\nSigned this 10th day of October, 1928.',
      signature: 'A. Crane · for the Studio, M. Fairweather',
    },
  },
  {
    id: 'diary',
    name: 'Crane’s diary',
    icon: 'book',
    short: 'Green leather. Poisonous ink.',
    description: 'A green leather diary. Crane wrote in it every night, mostly about other people’s failings. The last pages are this week.',
    document: {
      style: 'note',
      title: 'Diary of A. Crane — October 1928',
      body:
        '**Oct. 10** — Studio signed. Fifty thousand! Ingrid Haversham to star; **V.L.** to be told at dinner on the train, in public, so she can’t make a scene. (She will make a scene.)\n**Oct. 11** — **P.A.** asks again for her references. They stay in my trunk. She has written my lyrics for two years; at Port Celeste I shall dismiss her, and she may write herself a new situation.\n**Oct. 11** — **L.** owes me three thousand. IOUs in my trunk with P.’s letters. He inherits when he is sober, i.e. never.\n**Oct. 12** — A walrus in a colonel’s sash wrote to the *Clarion* about my little piece on his regiment. Framed it.\n**Oct. 12** — Dr B. still sulking about *Moonbeams & Mayhem*. Investors should invest in better shows.\n**Oct. 13** — **The piano player** says the tune is his. Again. Who would believe a piano player? Studio wants sole credit — he must be kept quiet. One word to the Club Owners’ Association and he will never play a club in this country again.',
    },
  },
  {
    id: 'will',
    name: 'Crane’s will',
    icon: 'scroll',
    short: 'Everything to the nephew. Grudgingly.',
    description: 'A short, spiteful will witnessed by two of Crane’s lawyers.',
    optional: true,
    document: {
      style: 'letter',
      title: 'Last Will and Testament of Augustus Crane',
      body:
        'I leave my entire estate to my nephew, **Lionel Crane**, on the off-chance he outlives his tailor.\n\nTo my secretary, Miss P. Ashby: my typewriter, which she is fond of.\n\nTo the critics of the *Halloway Clarion*: nothing whatsoever, with interest.',
      signature: '— A. Crane',
    },
  },
  {
    id: 'teddy-note',
    name: 'Crumpled note',
    icon: 'letter',
    short: 'Signed T.M. Answered on the back.',
    description: 'A sheet of Meridian Line notepaper, crumpled into a ball and then smoothed out again, as if Crane enjoyed rereading it. There is pencil on the back.',
    document: {
      style: 'letter',
      body:
        'Crane —\n\nYou heard me play it at the Blue Lantern in December ’26. You know whose it is. Put my name on it — next to yours if you must — or I will tell every paper from here to Port Celeste.\n\n— T.M.\n\n*(on the back, in Crane’s pencil:)*\nTell them. Who would believe a piano player? One word from me and you will never play a club in this country again. — A.C.',
    },
  },
  {
    id: 'telegram',
    name: 'Coded telegram',
    icon: 'letter',
    short: 'From the studio. Words that make no sense.',
    description:
      'A Meridian Line telegram form delivered to the train at Dunmore. It is in some sort of code. Crane has underlined one line twice in pencil:\n\n**MAGPIE CRANE ORCHID**',
    document: {
      style: 'telegram',
      title: 'MERIDIAN LINE TELEGRAPH — DELIVERED ABOARD TRAIN 714',
      body: 'TO A CRANE BERTH B4\nFROM SILVER SCREEN STUDIOS HALLOWAY\n\nDOVE STOP AZURE HERON STOP **MAGPIE CRANE ORCHID** STOP LARCH TULIP STOP PEBBLE STOP',
    },
    puzzle: 'p-telegram',
    revealed: {
      short: 'Decoded with the Meridian codebook.',
      description: 'Decoded with Finch’s codebook card, the telegram is perfectly clear — and so is why Crane needed a certain piano player to keep quiet.',
      document: {
        style: 'telegram',
        title: 'DECODED',
        body: 'WARMEST CONGRATULATIONS STOP\nCONTRACT SIGNED FIFTY THOUSAND DOLLARS STOP\n**CREDIT CRANE ALONE** STOP\n**ANY RIVAL CLAIM CANCELS EVERYTHING** STOP\nPREMIERE IN SPRING STOP',
      },
    },
  },
  {
    id: 'codebook',
    name: 'Telegraph codebook card',
    icon: 'card',
    short: 'The Meridian Line’s economy code.',
    description: 'A printed card used by passengers to send cheap telegrams from the train: one code word stands for a whole phrase.',
    document: {
      style: 'card',
      title: 'Meridian Line Telegraphic Code — Passenger Edition',
      body:
        'AZURE — Contract signed\nBRAMBLE — Regret delay\nCINDER — Cancel the booking\nDOVE — Warmest congratulations\nEMBER — Reply urgently\nFALCON — Arriving by the morning train\nHERON — Fifty thousand dollars\nLARCH — Any rival claim\nMAGPIE — Credit\nORCHID — Alone\nPEBBLE — Premiere in spring\nTULIP — Cancels everything\n\n*Proper names are sent in clear. STOP is free of charge.*',
    },
  },
  {
    id: 'typewriter-page',
    name: 'Page from Penelope’s typewriter',
    icon: 'note',
    short: 'Stops mid-word. The machine is stone cold.',
    description:
      'The sheet still rolled into the typewriter in B5. Penelope heads every letter with the time, a habit Crane insisted on. The carbon copy beneath shows nothing typed after the last word. The machine’s metal is as cold as the window.',
    document: {
      style: 'letter',
      body:
        '*13th October 1928 — 23:38*\n\nThe Manager, Hotel Splendide, Port Celeste\n\nDear Sir,\nMr Augustus Crane will require the Royal Suite, a piano tuned to his satisfaction, the morning newspapers ironed, and absolutely no lil',
    },
  },
  {
    id: 'clipping',
    name: 'Newspaper clipping',
    icon: 'photo',
    short: 'Crane and his Golden Lyre. Framed in a press book.',
    description: 'From the press book Penelope keeps for Crane: a cutting from the *Halloway Herald*, with a photograph of Crane hoisting a gleaming statuette.',
    document: {
      style: 'newspaper',
      title: 'HALLOWAY HERALD — CRANE TAKES THE GOLDEN LYRE',
      body:
        'Impresario Augustus Crane, whose fox-trot **“Moonlight on the Meridian”** is whistled in every street of the city, last night received the **Golden Lyre**, Songwriter of the Year.\n\nThe statuette — a lyre on a heavy round base, **eight pounds of solid bronze** — “goes everywhere with me,” Mr Crane told this paper. “I never travel without it. It reminds me how talented I am.”',
    },
  },
  {
    id: 'references',
    name: 'Letters of reference',
    icon: 'letter',
    short: 'Penelope’s. Hidden in her portfolio.',
    description: 'Three letters of reference praising a Miss P. Ashby to the skies, tucked between blank sheets in Penelope’s portfolio. One has a corner torn where it was pulled from a tight bundle — and a smear of trunk-lining dust.',
    document: {
      style: 'letter',
      body: 'To whom it may concern: Miss Penelope Ashby is punctual, discreet, and writes a finer verse than any of the gentlemen who have taken credit for it.',
      signature: '— Mrs D. Holloway, Halloway Ladies’ Choral Society',
    },
  },
  {
    id: 'guest-book',
    name: 'Observation car guest book',
    icon: 'book',
    short: 'Passengers sign it. With the time.',
    description: 'A fat leather guest book chained to a lectern in the Observation Car. The Meridian likes its passengers to record their impressions, with the time, for posterity.',
    document: {
      style: 'ledger',
      title: 'Observation Car — Impressions',
      body:
        '*(last week)* Mr & Mrs Pettigrew of Dunmore — “Lovely glass!”\n*(last week)* Anonymous — “Saw a cow. 10/10.”\n*(tonight)* 21:50 — Col. H. Pembrook — “Rain. Disgraceful.”\n*(tonight)* **23:45 — Dr F. Brandt** — “Rain, and then, one hopes, the moon.”',
    },
  },
  {
    id: 'sketch',
    name: 'Viaduct sketch',
    icon: 'photo',
    short: 'Moonlight on the sea. Dated 00:05.',
    description:
      'A sketchbook left on an Observation Car seat. The newest page is a soft pencil drawing of the long arches of the Celeste Viaduct and a path of moonlight across the sea — something you can only see from the rear glass of this car, at the moment the train crosses. In the corner: *“00:05 — Celeste Viaduct — moonlight on the sea at last. F.B.”*',
  },
  {
    id: 'hairpin',
    name: 'Bent hairpin',
    icon: 'thread',
    short: 'Jammed in the lock of Crane’s trunk.',
    description: 'A tortoiseshell-coloured hairpin, bent into a determined little hook and snapped off inside the lock of Crane’s steamer trunk. Somebody picked that lock. Somebody with their hair in a bun.',
  },
  {
    id: 'cigarette-case',
    name: 'Silver cigarette case',
    icon: 'box',
    short: 'Under the mail sacks in the Baggage Car.',
    description: 'A slim silver cigarette case, dropped between the mail sacks. Engraved inside the lid: *“L.C. — from Uncle A., who expects it back.”* Three cigarettes left, and a pawn ticket.',
  },
  {
    id: 'ious',
    name: 'Bundle of IOUs',
    icon: 'ledger',
    short: 'Lionel’s debts, recovered.',
    description: 'Six IOUs tied with a bootlace and stuffed into the toe of a patent-leather shoe in compartment A3. Each one says the same thing in a progressively worse hand.',
    document: {
      style: 'receipt',
      title: 'I.O.U.',
      body: 'I.O.U. $500 — L. Crane\nI.O.U. $500 — L. Crane\nI.O.U. $500 — L. Crane (honestly this time)\nI.O.U. $500 — L.C.\nI.O.U. $500 — L.\nI.O.U. $500 — sorry\n\n**Total: $3,000**',
    },
  },
  {
    id: 'regiment-cutting',
    name: 'The libellous column',
    icon: 'note',
    short: 'From the Colonel’s compartment. Much underlined.',
    description: 'A newspaper column folded small and kept in the Colonel’s pocketbook, worn soft from furious rereading.',
    optional: true,
    document: {
      style: 'newspaper',
      title: 'HALLOWAY CLARION — “About Town” by A. Crane',
      body:
        'The Ninth Fusiliers paraded on Sunday — a march of stately confusion led by a walrus in a sash. The band played two different tunes at once, both badly. One assumes they were trying to frighten the enemy by example.',
    },
  },
  /* ---------------- Chapter 3 ---------------- */
  {
    id: 'pianola-roll',
    name: 'Pianola roll',
    icon: 'music',
    short: 'In the piano bench. Recently rewound.',
    description:
      'A long roll of perforated paper in a cardboard box, hidden under a heap of sheet music inside the piano bench. It has been **rewound** to the start — by hand, in a hurry: the leader is crooked. The paper is still faintly warm from the bench, and the box is not dusty at all.',
    document: {
      style: 'card',
      title: 'LYRIC ROLLS CO. — No. 4417',
      body:
        '**MOONLIGHT ON THE MERIDIAN** *(Crane)*\nFox-trot · concert arrangement with ornaments\n**Playing time: 11 minutes**\nFor all standard 88-note player-pianos\n\n*(stamped)* Property of the Meridian Line — Lounge Car',
    },
  },
  {
    id: 'request-slip',
    name: 'Request card',
    icon: 'card',
    short: '“From an admirer!!”',
    description: 'A Meridian request card, tucked into the roll’s box. The lounge passes them to the pianist. The handwriting is big and loopy, with a weakness for exclamation marks.',
    optional: true,
    document: { style: 'card', title: 'MOONLIGHT HOUR — Request', body: 'Please play **“Moonlight on the Meridian”**\nfor the lady in lilac\n— from an Admirer!!' },
  },
  {
    id: 'manuscript',
    name: 'Old manuscript',
    icon: 'scroll',
    short: 'Handwritten score. Dated 1924.',
    description: 'From a battered music case in compartment A1: a pencil score on cheap paper, foxed and coffee-ringed, folded so many times the creases have gone soft as cloth.',
    document: {
      style: 'scroll',
      title: 'MOONLIGHT ON THE MERIDIAN — words & music: T. Marchetti',
      body:
        '*Mrs Pruitt’s boarding house, Halloway — March 1924. First draft. Bridge still terrible.*\n\n*The rails run silver to the sea,*\n*the moon has bought a ticket too —*\n*and every mile it rides with me*\n*is one mile closer, dear, to you.*\n\n*(pencil, later:)* Played it for A.C. at the Blue Lantern, Dec ’26. He liked it. Said he would “see what he could do.”',
    },
  },
  {
    id: 'cuffs',
    name: 'Sooty shirt cuffs',
    icon: 'button',
    short: 'In a laundry bag in A1. Once white.',
    description:
      'A pair of detachable starched shirt cuffs stuffed into the bottom of a laundry bag in compartment A1. They were white this evening. Now both are greyed with **black, oily soot**, worst on the undersides, as if someone had leaned on a sooty sill — or wrestled a window open in a cloud of it. The pianist, you notice, is wearing a fresh pair.',
  },
];
