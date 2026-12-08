import type { Line, Suspect } from '../../engine/types';

/** Theo’s alibi collapses: used both as a question and as a confrontation with the photo. */
const CONFRONT: Line[] = [
  ['lead', 'Your selfie, Theo. The sky behind you is violet.'],
  ['partner', 'Violet only lasts from nine to twenty past. And your tablet’s clock was on Garden Time — forty minutes fast. Your “21:50” is ten past nine.'],
  'I— that’s… The colours vary. It’s a natural phenomenon, they’re not *trains*—',
  ['n', 'He looks at the photo for a long moment. The charm drains out of his face like water from a bath.'],
  'I’d like to sit down, please.',
];

export const suspects: Suspect[] = [
  /* ---------------- NPC: the Marshal ---------------- */
  {
    id: 'rhee',
    name: 'Marshal Ada Rhee',
    role: 'Outer-system marshal (on the comm link)',
    npc: true,
    tagline: 'Two days away. Dry as vacuum.',
    bio: 'The outer system’s only marshal, currently on a patrol cutter two days out from Halcyon Ring. She appears on the Tea House comm screen in a crackle of static, drinking something from a mug that says I’M THE LAW (OUT HERE).',
    portrait: { skin: '#7a4a2e', hair: '#d9d9d9', hairStyle: 'short', outfit: '#1f3a5f', accent: '#e0b84f', hat: 'cap', extra: 'visor', expression: 'smirk' },
    topics: [
      {
        id: 'brief',
        label: 'Marshal, what do you need from us?',
        lines: [
          'You two are the pair who solved that business on the cruise liner. Don’t look modest, it was in every feed. I’m two days out, and the supply shuttle docks in thirty hours. Once it does, half this station scatters.',
          'So: you’re my deputies. Unofficial, unpaid, extremely appreciated. Find out what happened to Calla Voss.',
          ['lead', 'You think it wasn’t an accident.'],
          'I think a woman who kept a medpen within reach for twelve years died holding one. That bothers me. PIP will open anything you need — within reason. Mine, not its.',
        ],
        grants: ['f-rhee-brief'],
      },
      {
        id: 'voss',
        label: 'Did you know Director Voss?',
        lines: [
          'Twelve years. She sent me a tin of Emberleaf every midwinter and a complaint about my paperwork every midsummer. Brusque, brilliant, kinder than she let on.',
          'Find out who did this. Gently, if you can. Thoroughly, regardless.',
        ],
      },
      {
        id: 'advice',
        label: 'Any advice, Marshal?',
        lines: [
          'Everyone on a station this size is hiding something. Most of them are hiding something small and silly. Work out which secrets are silly, and you’ll find the one that isn’t.',
          'And check every clock. Stations are terrible for clocks.',
        ],
      },
      {
        id: 'corvane',
        label: 'What do you know about Corvane Mining?',
        requires: 'chapter2',
        lines: [
          'Big, shiny, polite. They’ve bought four small stations in the last ten years. Three of them were “decommissioned” within a year of the sale. Nobody could ever prove anything was wrong. Nobody ever quite believed nothing was.',
        ],
      },
      {
        id: 'warrant',
        label: 'We need to search Cabin 9.',
        requires: 'chapter3',
        lines: [
          'Theo Lindqvist’s cabin? On what you’ve shown me — granted. PIP, log it. Be polite. Be thorough. And don’t touch anything gold without gloves.',
        ],
      },
      {
        id: 'clocks',
        label: 'Talk us through the alibis, Marshal.',
        requires: 'chapter3',
        lines: [
          'Everyone’s alibi is a clock. The door log, the infirmary log, the docking log and Juno’s stream all run on Station Time. The garden runs forty minutes fast.',
          'So ask yourselves: which alibi is stamped by a clock that might be lying? And is there anything in it that can’t lie — something that doesn’t care what time a gadget *thinks* it is?',
        ],
      },
    ],
    presents: [
      { evidence: 'survey-report', lines: ['A debris band right through her orbit, and they call it “acceptable”. Well. That’s a reason for a lot of people to be angry — and a reason for someone to want her quiet.'] },
      { evidence: 'boss-messages', lines: ['Gerrit Hale. I met him once at a conference. I needed a very long shower afterwards. “Fix it.” Charming.'] },
      { evidence: 'theo-photo', lines: ['A selfie with a timestamp. Lovely. I’ve seen timestamps lie before, deputies. Skies don’t.'] },
      { evidence: 'door-log', lines: ['Somebody with a VISITOR pass, let in by Calla herself, five minutes before her tea. Who carries a visitor pass on this station?'] },
    ],
    shrug: ['Interesting. Is it *useful*, though?', 'I’m two days away and the signal’s bad. Tell me why it matters.'],
  },

  /* ---------------- NPC: the station AI ---------------- */
  {
    id: 'pip',
    name: 'PIP',
    role: 'Station AI (very sorry about everything)',
    npc: true,
    tagline: 'Helpful, anxious, and full of logs.',
    bio: 'Halcyon Ring’s station AI. It runs the air, the lights, the kettles and the festival playlist, and it apologises roughly every eleven seconds. It speaks from a little glowing orb that follows you around at shoulder height.',
    portrait: { skin: '#9fd3e6', hair: '#9fd3e6', hairStyle: 'bald', outfit: '#3d5a80', accent: '#7ff0ff', extra: 'antenna', expression: 'worried' },
    topics: [
      {
        id: 'hello',
        label: 'Hello, PIP. Who are you?',
        lines: [
          'Hello! I’m PIP, the station intelligence. I run the air, the lights, the hot water and the kettles — eighty-one kettles — and I’m so sorry about all of this. Sorry. I’ll stop. I won’t stop.',
          ['partner', 'Did you see what happened in the office?'],
          'No! That’s the awful part. The Director had me take every sensor out of her office years ago — “so I can hum in peace”, she said. I only know what her **door log** tells me. It’s my blind spot. I’ve never hated a blind spot more.',
        ],
        grants: ['f-pip-blind'],
      },
      {
        id: 'tonight',
        label: 'What happened tonight?',
        lines: [
          'She rehearsed her speech on the Tea House stage from ten to nine until 21:28. I ran her lights. She left with her notes and a very determined face.',
          'At 22:30 she didn’t come to give it. She is *never* late. I did a welfare override on her door, and… she was in the tea nook. I called Dr Ferreira and Chief Quintero. They were there in two minutes. It didn’t matter.',
        ],
        grants: ['f-voss-rehearsal', 'f-found'],
      },
      {
        id: 'door',
        label: 'Who went in and out of her office?',
        lines: ['Here’s the door log, all in Station Time. One visitor tonight — on a VISITOR pass, which the Festival Privacy Charter says I mustn’t record by name. I hate the Festival Privacy Charter now. Sorry. I don’t hate anything. I do a bit.'],
        grants: ['door-log'],
      },
      {
        id: 'medical',
        label: 'Did the Director have any medical conditions?',
        lines: [
          'I’m allowed to share this with the Marshal’s deputies. Here.',
          'A severe starbloom allergy. That’s why she never went into the Garden Dome — not once in twelve years. She kept her medpen in a cradle on her desk.',
        ],
        grants: ['medical-file', 'f-allergy'],
      },
      {
        id: 'tea',
        label: 'Tell us about her tea.',
        lines: [
          'Every Aurora Hour, at **21:30**, she boiled kettle number one and brewed a pot of Emberleaf. It steeps for exactly fifteen minutes. At **21:45** she poured, sat on her cushion and watched the aurora. She did it for twelve years. Everyone aboard knows.',
          'She said it was the only fifteen minutes a month when nobody was allowed to need her.',
        ],
        grants: ['f-ritual'],
      },
      {
        id: 'cameras',
        label: 'Why didn’t the corridor cameras see anything?',
        lines: ['Because they were off. Security Order 117: Ring Corridor cameras offline from 21:00 to 22:00 for “festival maintenance”, authorised by Chief Quintero. I asked her what maintenance. She told me to stop asking. I stopped asking. I regret it.'],
        grants: ['f-cameras-off'],
      },
      {
        id: 'dustin',
        label: 'Who is the robot shaped like a sleeping cat?',
        lines: [
          'That’s DUSTIN, our corridor cleaning bot. He sweeps, he judges, he is never wrong about crumbs. He went into a four-hour memory defragmentation at 21:46 and absolutely refuses to be woken.',
          'When he’s done I can read you his sweep log. He notices everyone. He *disapproves* of everyone, but he notices them.',
        ],
      },
      {
        id: 'passes',
        label: 'Who has VISITOR passes?',
        requires: 'chapter2',
        lines: [
          'Crew cards show up in door logs by name. VISITOR passes don’t. And there are only **two** active visitor passes on the whole station right now: one for Mr Lindqvist, from Corvane, and one for Ms Adeyemi, our vlogger.',
          ['lead', 'So whoever walked into her office at 21:40 was one of those two.'],
          'Or someone carrying one of their passes. But… yes. Oh dear. Yes.',
        ],
        grants: ['f-two-passes'],
      },
      {
        id: 'gardentime',
        label: 'Why does the Garden Dome have its own clock?',
        requires: 'chapter2',
        lines: [
          'Garden Time! Ines runs the dome **forty minutes ahead** of Station Time so the plants get a longer morning under the grow-lights. Everything in there — the door, the clipboards, the network — runs on it.',
          'And any gadget that joins GARDEN-NET switches to Garden Time and *stays* on it until someone re-syncs it by hand. Visitors forget all the time. I’ve had people turn up forty minutes early for lunch for weeks.',
        ],
        grants: ['f-gt-offset'],
      },
      {
        id: 'year',
        label: 'When did Voss take command here?',
        requires: 'chapter2',
        lines: ['In 2287. She came for six months and never left. She always called it “the year I came home”. It’s on her plaque.'],
        grants: ['f-year'],
      },
      {
        id: 'passcode',
        label: 'Do you know her terminal passcode?',
        requires: 'chapter2',
        lines: [
          'She never told me. She said I’d blurt it out. I would have. I’m blurting things right now.',
          'She did tell me once that a good passcode is “something you love, then something you remember”. She loved exactly three things: this station, her tea, and being right.',
        ],
      },
      {
        id: 'aurora',
        label: 'Remind us of the aurora colours.',
        requires: 'chapter3',
        lines: ['Violet from 21:00 to 21:20, green from 21:20 to 22:00, gold from 22:00 to 22:30. Station Time. The sky has never once been late. Unlike some people. Sorry.'],
      },
    ],
    presents: [
      {
        evidence: 'theo-photo',
        requires: 'f-gt-offset',
        lines: [
          'Clock source: GARDEN-NET. Oh. Oh! His tablet joined the garden network and never re-synced. So that “21:50” is **Garden Time**.',
          ['partner', 'Forty minutes ahead. So in Station Time…'],
          'Twenty-one fifty, minus forty minutes, is **21:10**. I did that in a nanosecond and then checked it forty thousand times. 21:10 Station Time.',
        ],
        grants: ['f-photo-gardentime'],
      },
      { evidence: 'theo-photo', lines: ['What a lovely composition! The violet really brings out his teeth. The clock source line is odd, though — I don’t run that network. Ask me about the Garden Dome’s clock?'] },
      {
        evidence: 'dustin-log',
        requires: 'chapter3',
        lines: [
          'DUSTIN only logs what he sees and smells. Orange overalls is Kit — always is. And the grey suit… there’s only one person aboard who wears a grey suit, and he arrived three days ago.',
          'Grey suit towards the office at 21:38. Away from it, fast, at 21:45. I’m going to need a little sit-down. I don’t have anything to sit on.',
        ],
        grants: ['f-dustin-suit'],
      },
      {
        evidence: 'dustin-log',
        lines: [
          'DUSTIN only logs what he sees and smells. Orange overalls is Kit — always is. The grey suit… I would rather not guess at people by their tailoring, deputies. Not yet. Find out who was where at 21:40.',
        ],
      },
      { evidence: 'dud-pen', lines: ['That isn’t one of our medpens. Ours are blue. That one is grey and sad.'] },
      { evidence: 'door-log', lines: ['21:30 her own card. 21:40 a VISITOR, admitted by her — so she was alive and opened the door. 21:44 the visitor left. Nobody else until me, at 22:30.'] },
      { evidence: 'pen-cap', lines: ['Two digits on a cap. Cheap pens print the serial across barrel and cap — the rest of the number must be on the pen itself.'] },
      { evidence: 'voss-terminal', lines: ['“What I drink, then the year I came home.” She would make it a riddle. Her tea is on the shelf in the nook. The year is on her plaque.'] },
    ],
    shrug: ['I’ve logged it! I log everything. I don’t know what it *means*, though. Sorry.', 'Ooh. No idea. Would you like a cup of tea while you think? I can boil any of eighty-one kettles.'],
  },

  /* ---------------- The culprit ---------------- */
  {
    id: 'theo',
    name: 'Theo Lindqvist',
    role: 'Representative, Corvane Mining',
    tagline: 'Grey suit, bright smile, laughs at every joke.',
    bio: 'Corvane Mining’s man on Halcyon Ring, here for three days to finalise the station’s sale. He has learned everyone’s name, everyone’s children’s names, and the name of the cleaning bot. Everybody agrees he is the most charming person aboard. Some people find that suspicious.',
    portrait: { skin: '#f1d2b6', hair: '#d8c08a', hairStyle: 'short', outfit: '#7b8088', accent: '#c9a227', expression: 'smile' },
    topics: [
      {
        id: 'who',
        label: 'Who are you, exactly?',
        lines: [
          'Theo Lindqvist, Corvane Mining — Acquisitions. Sad to meet you like this. I’d been looking forward to tonight for months.',
          'The Director and I were going to sign at eleven, right after her speech. A whole new chapter for this charming little ring. And now…',
          'Sorry. You don’t need me making it about me.',
        ],
        grants: ['f-sale-belief'],
      },
      {
        id: 'aurora',
        label: 'Where were you during the aurora?',
        lines: [
          'On the Observation Deck, the whole time, nine until the speech. Front-row seat. I even took a selfie — look, **21:50** on the stamp, right there.',
          ['n', 'He flashes his tablet at you: a big grin, a sweep of sky, a big timestamp. He pockets it again before you can get a proper look.'],
          'I put it up on the deck’s photo wall too. Everyone does. Shameless, I know.',
        ],
        grants: ['f-theo-deck'],
      },
      {
        id: 'sale',
        label: 'Tell us about the sale.',
        lines: [
          'Corvane buys Halcyon, invests in it, everyone keeps their jobs, the tea house gets a new roof. Calla drove a hard bargain, but she was ready.',
          'Why on earth would I hurt her? She was about to *sign*. Tonight was meant to be the best night of my career.',
        ],
        grants: ['f-theo-sign'],
      },
      {
        id: 'stake',
        label: 'What’s this deal worth to you, personally?',
        lines: [
          'Ha! You’re good. All right: everything. It’s my first big acquisition. The commission alone would buy me a little place on Quill with a view of the sea.',
          'And my boss has been very clear that my future at Corvane rides on it. But it’s fine — it *was* fine. The council will honour her wishes, I’m sure.',
        ],
        grants: ['f-theo-commission'],
      },
      {
        id: 'voss',
        label: 'What was Director Voss like?',
        lines: ['Brusque. Brilliant. Made me wait forty minutes outside her office on my first day, then apologised with a biscuit. I liked her enormously.'],
      },
      {
        id: 'tour',
        label: 'Tell us about your garden tour.',
        requires: 'chapter2',
        lines: [
          'Half past eight, Ines and me. She hated me on sight, which was refreshing. I took about forty photos of ferns — she made me join their little garden network so the plant labels would pop up on my tablet. Very clever.',
          ['partner', 'And the starbloom?'],
          'Touch her precious flowers? I didn’t lay a finger on them. She watched me like a hawk. A hawk with secateurs.',
        ],
        grants: ['f-theo-gardennet', 'f-theo-no-touch'],
      },
      {
        id: 'office',
        label: 'Did you go to Voss’s office tonight?',
        requires: 'chapter2',
        lines: ['Tonight? No. I was on the deck. I told you — I have the photo. We were going to see each other at the signing.'],
      },
      {
        id: 'selfie',
        label: 'About your selfie, Theo…',
        requires: { any: ['f-photo-violet', 'f-photo-gardentime'] },
        lines: CONFRONT,
        grants: ['f-theo-confronted'],
      },
    ],
    presents: [
      { evidence: 'theo-photo', requires: { any: ['f-photo-violet', 'f-photo-gardentime'] }, lines: CONFRONT, grants: ['f-theo-confronted'] },
      {
        evidence: 'med-terminal',
        requires: 'f-pen-theo',
        lines: [
          'My first-aid kit? Well — then someone *took* it. That kit sits open on my shelf. My cabin doesn’t even lock. Nobody’s does on this station; it’s practically a commune.',
          'Anyone could have wandered in. And I was on the deck. I have the photo.',
        ],
        grants: ['f-theo-kit-claim'],
      },
      { evidence: 'dud-pen', lines: ['Ghastly. Those things are meant to save lives. Who would do such a thing?'] },
      { evidence: 'firstaid-kit', requires: 'f-kit-match', lines: ['Empty slot. Yes. I told you someone took it. Anybody could have.'] },
      { evidence: 'grey-jacket', requires: 'f-pocket-pollen', lines: ['I— must have brushed past a flower on the tour. It happens. Flowers are everywhere in there. That’s rather the point of a garden.'] },
      { evidence: 'grey-jacket', lines: ['My jacket? You’ve been in my wardrobe? I hope the Marshal signed something.'] },
      {
        evidence: 'boss-messages',
        lines: [
          'Gerrit talks like that. It’s… corporate. Everything’s life or death with Gerrit.',
          ['partner', 'He told you at 19:52 that Voss had the Lumen survey and was going to kill the deal.'],
          '…Yes. Fine. I knew she had it. I knew she might back out. That doesn’t mean — that means I had a bad evening. That’s all it means.',
        ],
        grants: ['f-theo-knew'],
      },
      { evidence: 'recycler-note', lines: ['The recyclers on this station are haunted. Everyone knows that. Ask Kit.'] },
      { evidence: 'survey-report', lines: ['Never seen it. Some engineer’s worst-case modelling. Corporate fan-fiction, really.'] },
      { evidence: 'door-log', requires: 'f-two-passes', lines: ['A visitor pass? Juno has one too, you know. Just saying.'] },
      { evidence: 'dustin-log', lines: ['Your star witness is a hoover with opinions. “Smells of new carpet.” I’m flattered.'] },
      { evidence: 'garden-inventory', lines: ['Eleven, twelve — who counts flowers? Apart from Ines. Ines counts flowers.'] },
      { evidence: 'teapot', lines: ['Her famous tea. She never offered me a cup. Not once in three days.'] },
    ],
    shrug: ['Fascinating! No idea what it means, but fascinating.', 'Is this the part where I’m supposed to look guilty? I’m afraid I only have the one face.'],
  },

  /* ---------------- Ines ---------------- */
  {
    id: 'ines',
    name: 'Ines Morrow',
    role: 'Station botanist',
    tagline: 'Loves plants. Tolerates people.',
    bio: 'Ines has run the Garden Dome for nine years and has opinions about every leaf in it. She thinks the sale to Corvane is a catastrophe and has told everyone, at volume. She is also the only person aboard who grows starbloom.',
    portrait: { skin: '#8d5a3b', hair: '#3f7d3a', hairStyle: 'curly', outfit: '#4e6b3a', accent: '#f4c542', extra: 'freckles', expression: 'stern' },
    topics: [
      {
        id: 'who',
        label: 'Who are you?',
        lines: [
          'Ines Morrow. Botanist. That dome feeds forty people and makes the air you’re breathing, so you’re welcome.',
          'Calla and I fought about everything. Budgets, compost, the correct way to pronounce “basil”. She was a pain. She was *our* pain.',
        ],
      },
      {
        id: 'sale',
        label: 'How did you feel about the sale?',
        lines: [
          'Corvane? They’d have turned my dome into an ore-sample lab and sold the fruit trees for firewood. I told everyone I’d chain myself to the ferns. I’d bought the chain.',
          ['partner', 'That sounds like a motive.'],
          'It *is* a motive. For chaining myself to ferns.',
        ],
        grants: ['f-ines-fury'],
      },
      {
        id: 'where',
        label: 'Where were you during the aurora?',
        lines: ['In my dome, all evening. Half past eight I gave the Corvane man a tour, under protest. Then that vlogger came in to film my starbloom pollination live. I never left. I never leave.'],
        grants: ['f-ines-claim'],
      },
      {
        id: 'starbloom',
        label: 'Tell us about starbloom.',
        lines: [
          'Gorgeous, golden, useless for food and lethal to about one person in a thousand. Calla was that one. She never set foot in my dome.',
          'Its pollen glows **gold under ultraviolet** and clings to fabric for days. One ripe pod holds enough to kill someone like her. That’s why it has a fence, a sign and *me*.',
        ],
        grants: ['f-starbloom'],
      },
      {
        id: 'voss',
        label: 'Did you get on with the Director?',
        lines: ['She couldn’t come into the dome, so every week I sent her a pot of mint. She sent back a note every week saying it was “adequate”. I kept all of them.'],
      },
      {
        id: 'tour',
        label: 'Tell us about the garden tour.',
        requires: 'chapter2',
        lines: [
          'Half past eight to ten to nine, Station Time. He laughed at everything and touched everything. I told him to stay away from the starbloom. He leaned right over the fence the moment I turned to the beans.',
          'After he left I counted: eleven ripe pods. There should have been twelve. I thought I’d miscounted. I *never* miscount.',
        ],
        grants: ['f-ines-saw-theo'],
      },
      {
        id: 'clocks',
        label: 'Why are the clocks fast in here?',
        requires: 'chapter2',
        lines: [
          'Garden Time. The dome runs **forty minutes ahead** of the station so the plants get a longer morning. Everything in here — door log, clipboards, the network — is on Garden Time.',
          'I made the Corvane man join GARDEN-NET so the plant labels would show on his tablet. If he hasn’t re-synced it by hand, it’s *still* forty minutes fast. Visitors never do.',
        ],
        grants: ['f-gt-offset', 'f-theo-gardennet'],
      },
    ],
    presents: [
      {
        evidence: 'teapot',
        lines: [
          'Let me see. That gold dust on the rim— no. No, no, no.',
          'That’s **starbloom pollen**. I’d know it anywhere. Somebody put *my* flowers in her tea.',
          ['n', 'For the first time all night, Ines Morrow looks frightened.'],
        ],
        grants: ['f-tea-pollen'],
      },
      {
        evidence: 'garden-inventory',
        lines: [
          'My clipboard. It’s in Garden Time, obviously. Take forty minutes off: twelve pods at twenty past eight, the Corvane man leaning over the fence at twenty to nine, eleven pods at five to nine.',
          'It vanished on his tour. Right under my nose.',
        ],
        grants: ['f-pod-missing'],
      },
      { evidence: 'stream-archive', lines: ['Thirty-five minutes on camera with a pollination feather and four hundred strangers. Worst alibi I’ve ever had. Best alibi I’ve ever had.'] },
      { evidence: 'uv-lamp', lines: ['Don’t point it at my eyes. Point it at anything starbloom might have touched. It’ll glow like a festival.'] },
      { evidence: 'theo-photo', lines: ['That’s off his tablet? It was on my garden network all tour. Maybe ask PIP what that does to a clock. I’m a botanist, not a clock.'] },
      { evidence: 'grey-jacket', lines: ['Put it under my lamp. Go on. I dare you.'] },
      { evidence: 'sale-bulletin', lines: ['“A new dawn.” I’ll give him a new dawn.'] },
      { evidence: 'survey-report', lines: ['A debris band through our orbit for a *century*? The dome glass wouldn’t last a year. She knew. She read this and she knew.'] },
      { evidence: 'garden-sign', lines: ['My sign. I’m very proud of the sunglasses.'] },
    ],
    shrug: ['Is it a plant? No? Then I don’t care.', 'Mm. Doesn’t photosynthesise. Next.'],
  },

  /* ---------------- Sol ---------------- */
  {
    id: 'sol',
    name: 'Dr Sol Ferreira',
    role: 'Station medic',
    tagline: 'Worries professionally. And recreationally.',
    bio: 'Halcyon Ring’s only doctor: gentle, meticulous, and convinced that every sniffle is the start of something. He examined the Director’s body. He also keeps every medpen on the station — and is visibly nervous whenever anyone mentions them.',
    portrait: { skin: '#c68642', hair: '#3b3b3b', hairStyle: 'short', outfit: '#e8eef2', accent: '#4fa3d1', glasses: true, mustache: true, expression: 'worried' },
    topics: [
      {
        id: 'cause',
        label: 'What killed her?',
        lines: [
          'Anaphylaxis. A massive allergic reaction — the swelling, the hives, the airway. It would have taken a few minutes. I’d put it at about **21:45 to 21:55**.',
          'She had a severe starbloom allergy. That’s what her medpen was for. One shot, and she’d have walked into the infirmary grumbling at me.',
          ['partner', 'But she had her pen in her hand.'],
          'I know. That’s what keeps me up. Well — one of the things.',
        ],
        grants: ['f-anaphylaxis', 'f-allergy'],
      },
      {
        id: 'where',
        label: 'Where were you during the aurora?',
        lines: ['In the infirmary, from twenty past nine. I had a patient from 21:35 until nearly ten. Who? I can’t say. Patient confidentiality. Please don’t make me say. I’ll say if the Marshal tells me to.'],
        grants: ['f-sol-where'],
      },
      {
        id: 'pens',
        label: 'Are any of your medpens missing?',
        lines: ['Missing? No! None! Every one present and correct. Absolutely. All of them. Why do you ask? Why would you ask that?'],
        grants: ['f-sol-pens'],
      },
      {
        id: 'voss',
        label: 'What was she like as a patient?',
        lines: ['Terrible. Never carried her pen. I nagged for a year until she agreed to keep it in a cradle on her desk, “where it can watch me work”. Twelve feet from her tea nook. Close enough, I thought.'],
      },
      {
        id: 'patient',
        label: 'Who was your patient tonight?',
        requires: 'chapter2',
        lines: [
          'The Marshal says I may tell you. It was Kit. Kit Albrecht. Burnt right hand — some vent he was fiddling with. He sat in my chair from 21:35 until 21:58 and I lectured him about heat exchangers the whole time.',
          'He gave me his word he’d be careful. He gives me his word every month.',
        ],
        grants: ['f-sol-kit'],
      },
      {
        id: 'serials',
        label: 'How do medpen serials work?',
        requires: 'chapter2',
        lines: [
          'Two letters, four digits. Station pens are blue and start with **MP**. Trainer pens — dummies for first-aid classes — start with **TR**.',
          'Cheap pens print the serial along the barrel and round onto the cap, which is very annoying when the cap goes missing. Every device aboard is in the registry in my infirmary. Give it a full serial and it’ll tell you whose it is.',
        ],
      },
    ],
    presents: [
      {
        evidence: 'dud-pen',
        lines: [
          'Let me— hold on. Look at the residue. That’s not adrenaline; it’s **saline**. Salt water. This is a **trainer pen** — the kind you practise with in first-aid classes. It fires beautifully and does absolutely nothing.',
          'And it’s grey. Every station pen is **blue**, with an **MP** serial. This one says TR. It didn’t come from my cabinet.',
          ['lead', 'So someone swapped her real pen for a dummy.'],
          'Oh, Calla.',
        ],
        grants: ['f-pen-saline', 'f-pen-not-station'],
      },
      {
        evidence: 'teapot',
        lines: [
          'May I? I’ll put a drop under my pocket scope.',
          'Pollen grains. Golden, spiky, unmistakable — **starbloom**. Hundreds of them. Someone put enough in her pot to fell three of her.',
        ],
        grants: ['f-tea-pollen'],
      },
      {
        evidence: 'supply-log',
        lines: [
          '…Ah. Yes. That. All right. MP-2209. I lost it to Mars at Thursday cards. I had a full house! She had a fuller one.',
          'It’s still sealed in her locker — blue, MP series. It is *not* that grey thing. Please don’t tell the Director. Oh. Oh, I can’t, can I.',
        ],
        grants: ['f-sol-cards'],
      },
      { evidence: 'medical-file', lines: ['My notes. MP-4471, in the desk cradle. That’s the pen she should have been holding.'] },
      { evidence: 'infirmary-log', lines: ['Everything I did tonight, minute by minute. I write it all down. I write *everything* down.'] },
      { evidence: 'pen-cap', lines: ['A cap off a cheap pen. Grey — not one of mine. Those cheap ones print half the serial on the cap, you know.'] },
      { evidence: 'recycler-note', lines: ['MP-4471. That’s *her* pen. Her real pen, unused, in somebody’s recycler. Two minutes after… oh, I need to sit down.'] },
      { evidence: 'uv-lamp', lines: ['Ines’s lamp? Point that at the teapot. Pollen practically sings under it.'] },
    ],
    shrug: ['I’m a doctor, not a… whatever that needs.', 'Hm. Is it contagious? No? Then I’m out of my depth.'],
  },

  /* ---------------- Kit ---------------- */
  {
    id: 'kit',
    name: 'Kit Albrecht',
    role: 'Station engineer',
    tagline: 'Sunshine in overalls. Bandaged hand.',
    bio: 'Kit keeps Halcyon Ring’s air flowing and lights glowing with spit, wire and enormous optimism. Kit argued with the Director about budget cuts in front of half the Tea House yesterday — and is wearing a fresh bandage nobody can quite explain.',
    portrait: { skin: '#f3c9a8', hair: '#e8772e', hairStyle: 'bun', outfit: '#e07b39', accent: '#3fb6a8', hat: 'headset', expression: 'smile' },
    topics: [
      {
        id: 'who',
        label: 'Who are you?',
        lines: [
          'Kit! Engineer! If it hums, rattles, whooshes or goes *bing*, it’s mine. If it goes *bang*, it’s also mine, but we don’t talk about that.',
          'I can’t believe she’s gone. She was the only director who ever read my maintenance reports. She sent them back with *grammar corrections*, but she read them.',
        ],
      },
      {
        id: 'where',
        label: 'Where were you during the aurora?',
        lines: ['Me? Engineering bay, all night. Recalibrating things. Boring things. I never went anywhere near the Director’s office. Not once. Why would I? I wouldn’t. Okay. Next question?'],
        grants: ['f-kit-claim'],
      },
      {
        id: 'budget',
        label: 'We heard you argued with Voss.',
        lines: [
          'Yesterday. In the Tea House. Loudly. She halved my spare-parts budget and I said some things about vents that I stand by.',
          'But I wasn’t angry at *her*. I was angry at the maths. You can’t poison maths.',
        ],
        grants: ['f-kit-budget'],
      },
      {
        id: 'theo',
        label: 'What do you make of Theo Lindqvist?',
        lines: [
          'Nice teeth. Laughs at all my jokes, even the bad ones, which is suspicious, because they’re mostly bad.',
          'And that grey suit is fresh out of a corporate fabricator — it smells *exactly* like **new carpet**. DUSTIN keeps following him around, sniffing. I think DUSTIN’s in love.',
        ],
        grants: ['f-suit-smell'],
      },
      {
        id: 'hand',
        label: 'What happened to your hand?',
        lines: ['This? Toast. Kitchen accident. Very dangerous, toast. The toaster’s mine too, so, you know. Occupational hazard. Moving on!'],
      },
      {
        id: 'infirmary',
        label: 'So where did you go after the vent?',
        requires: 'f-kit-vent',
        lines: [
          'Straight to Sol with my hand in my armpit. I was in his chair from 21:35 until about two minutes to ten. He didn’t leave my side once — he lectured me the *entire* time. I can now recite the thermal properties of heat exchangers.',
          'Then I went to the Tea House for the speech. And she never came.',
        ],
        grants: ['f-kit-sol'],
      },
    ],
    presents: [
      {
        evidence: 'vent-tag',
        lines: [
          '…Ah. My work tag. I was rather hoping nobody would look behind the grille.',
          'Okay. Yes. From quarter past nine to half past I was fixing vent C-7 — right outside her office. It’s been rattling for a month, and after the budget cuts I “found” a bearing. Unauthorised. She’d have made the *face*.',
          'I burnt my hand on the heat exchanger and went straight to Sol. I didn’t go in her office. I didn’t even knock. I wish I had.',
        ],
        grants: ['f-kit-vent'],
      },
      {
        evidence: 'dustin-log',
        lines: [
          '“Orange overalls, swearing politely.” Betrayed by a vacuum cleaner.',
          'Fine! I was fixing vent C-7 outside her office from quarter past to half past nine. Unauthorised. Then I burnt my hand and went to the infirmary. That’s all. I promise that’s all.',
        ],
        grants: ['f-kit-vent'],
      },
      {
        evidence: 'infirmary-log',
        lines: [
          '“Was fixing a rattle.” Sol, you absolute snitch.',
          'Okay — vent C-7, outside her office, quarter past to half past nine. Unauthorised repair. I lied because I didn’t want anyone to know I’d been *there*, of all places, tonight of all nights.',
        ],
        grants: ['f-kit-vent'],
      },
      { evidence: 'budget-memo', lines: ['“Good analogy though.” She always had to have the last word. I miss it already.'] },
      { evidence: 'dud-pen', lines: ['That’s not station kit — our medpens are blue. That grey one looks like corporate stuff. Cheap clip, fancy logo.'] },
      { evidence: 'grey-jacket', lines: ['That’s Theo’s! Smell it. New carpet. Told you.'] },
      { evidence: 'recycler-note', lines: ['Cabin 9’s recycler? I fixed that last week. It is *not* haunted. It is very, very particular about medical devices.'] },
    ],
    shrug: ['Huh. Can I take it apart? No? Then I’ve got nothing.', 'Doesn’t hum, doesn’t rattle. Not my department!'],
  },

  /* ---------------- Mars ---------------- */
  {
    id: 'mars',
    name: 'Marisol “Mars” Quintero',
    role: 'Chief of Security',
    tagline: 'Gruff, terse, suspiciously covered in cat hair.',
    bio: 'Halcyon Ring’s one-woman security department. Mars speaks in short sentences, trusts nobody and has never smiled in a station photo. Tonight she switched off every camera in the Ring Corridor for “maintenance”. She won’t say what kind.',
    portrait: { skin: '#a0663f', hair: '#1b1b1b', hairStyle: 'braid', outfit: '#28324a', accent: '#d23c3c', hat: 'cap', extra: 'scar', expression: 'stern' },
    topics: [
      {
        id: 'who',
        label: 'Who are you?',
        lines: ['Quintero. Security. Fifteen years. I keep this station safe.', 'Didn’t keep her safe. I know. You don’t need to say it.'],
      },
      {
        id: 'where',
        label: 'Where were you during the aurora?',
        lines: ['Rounds. Far side of the ring. Nine till ten. Alone. Quiet night.', ['partner', 'Anyone see you?'], 'That’s what “alone” means.'],
        grants: ['f-mars-rounds'],
      },
      {
        id: 'cameras',
        label: 'Why were the corridor cameras off?',
        lines: ['Maintenance.', ['lead', 'What kind of maintenance?'], 'The maintenance kind.', ['n', 'A single grey hair drifts off her sleeve. She watches it fall as if it has personally betrayed her.']],
        grants: ['f-cameras-off'],
      },
      {
        id: 'voss',
        label: 'What was the Director like?',
        lines: ['Fair. Hard, but fair. Told me once I had “the bedside manner of an airlock”. Then promoted me.'],
      },
      {
        id: 'cards',
        label: 'Did you win a medpen off Dr Ferreira?',
        requires: 'f-sol-cards',
        lines: ['Thursday cards. Four of a kind. He bet a pen because he’d run out of biscuits. MP-2209. Blue. Sealed. In my locker. I was going to give it back. Eventually.'],
      },
      {
        id: 'bolt',
        label: 'Tell us about Bolt.',
        requires: 'f-mars-kitten',
        lines: [
          'She’s from my sister’s litter on Quill. The Director said no pets on the ring. Three times. So I said nothing, a fourth time.',
          ['n', 'Something in Mars’s face softens all at once, like a hatch unsealing.'],
          'She bit me twice on the way back from the bay. She’s perfect.',
        ],
      },
    ],
    presents: [
      {
        evidence: 'docking-log',
        lines: [
          '…Fine. Wasn’t on rounds. I was in Docking Bay 2 from 21:32 to 21:58. Unscheduled drone. Personal delivery.',
          'I switched the cameras off so nobody’d see me carry it through the corridor. It’s a kitten. Her name’s Bolt. If you tell the council I will deny everything and then cry.',
        ],
        grants: ['f-mars-kitten'],
      },
      {
        evidence: 'drone-manifest',
        lines: [
          '“Very small, very loud.” Accurate. That’s my thumbprint on the handover, 21:41, Docking Bay 2. I was there from half past till nearly ten.',
          'Cameras off so nobody saw me carrying a crate that mews. That’s the whole crime. Her name’s Bolt.',
        ],
        grants: ['f-mars-kitten'],
      },
      { evidence: 'camera-order', lines: ['Paperwork’s in order. Every field filled in.', ['partner', 'With the word “maintenance”.'], 'Every field.'] },
      { evidence: 'supply-log', lines: ['Won it fair. Sealed. Blue. Locker. Not that grey thing you’re waving about.'] },
      { evidence: 'dud-pen', lines: ['Not station issue. Wrong colour. Corporate grey.'] },
    ],
    shrug: ['No.', 'Not relevant.', 'Ask PIP. PIP loves questions.'],
  },

  /* ---------------- Juno ---------------- */
  {
    id: 'juno',
    name: 'Juno Adeyemi',
    role: 'Travel vlogger',
    tagline: 'Narrates her life to an invisible audience.',
    bio: 'Juno is touring the outer system for her channel, *Juno Journeys*, and she narrates everything — including this conversation — for an audience that isn’t technically there. The Director caught her flying a camera drone in the Garden Dome. More than once.',
    portrait: { skin: '#5c3a21', hair: '#b07ce8', hairStyle: 'wavy', outfit: '#ffb347', accent: '#4dd0e1', extra: 'earring', glasses: true, expression: 'smile' },
    topics: [
      {
        id: 'who',
        label: 'Who are you?',
        lines: [
          '*(to an invisible camera)* And here we are, space-friends, being questioned by actual detectives. Is this content? This is content.',
          'Juno Adeyemi, *Juno Journeys*, four hundred loyal viewers and one gran on Mars. I came for the aurora. I did not come for… this.',
        ],
      },
      {
        id: 'where',
        label: 'Where were you during the aurora?',
        lines: ['I filmed my aurora intro on the Observation Deck right at nine, when it all went purple. Then I zoomed over to the Garden Dome — I was live from half past nine with Ines for my pollination special. Four hundred and twelve viewers. A personal best.'],
        grants: ['f-juno-where'],
      },
      {
        id: 'voss',
        label: 'How did you get on with Director Voss?',
        lines: ['The Director and me? Besties. Total besties. She *loved* my channel. Big fan. Huge. *(to camera)* She did. She would have.'],
        grants: ['f-juno-friends'],
      },
      {
        id: 'theo',
        label: 'What do you make of Theo?',
        lines: ['He laughs at everything. He’s like a laugh track in a suit. He also said I had “a face for broadcast”, which I’m choosing to take as a compliment.'],
      },
      {
        id: 'stream',
        label: 'Can we see your stream?',
        requires: 'chapter2',
        lines: [
          'Can you?! Finally, an audience who *asks*. Here — the full archive. The platform stamps everything in Station Time, straight off the relay.',
          'Ines is in every single frame. She tried to leave twice to do “actual work”. I didn’t let her.',
        ],
        grants: ['stream-archive', 'f-stream-alibi'],
      },
      {
        id: 'deck',
        label: 'Who did you see on the deck at the start?',
        requires: 'chapter3',
        lines: [
          'Theo! He was taking selfies the second it went purple — very good angles, I was jealous. Then at about quarter past nine he hurried off to the lift, the one that goes down to the cabins. I took the garden spoke.',
          'Next time I saw him was way after the stream, when the sky was gold. He was *very* loud by then. Toasting everyone.',
        ],
        grants: ['f-juno-saw-theo'],
      },
      {
        id: 'pass',
        label: 'Where was your visitor pass tonight?',
        requires: 'f-two-passes',
        lines: ['In my pocket! Look. *(she pulls it out)* It went into the dome with me at twenty-five past nine and came out with me at ten past ten. Ask the airlock. It’s on camera, too — I wave it in my intro. I wave everything in my intro.'],
      },
    ],
    presents: [
      {
        evidence: 'deport-notice',
        lines: [
          '…Okay. *(to camera)* Cut that bit.',
          'Fine. She caught me flying my drone in the dome. Three times. She was going to put me on the next shuttle home. But honestly? I’d just have made a video about it. Deportation content does *numbers*.',
          'I didn’t hurt her. I liked her. She was so grumpy it was *iconic*.',
        ],
        grants: ['f-juno-deport'],
      },
      {
        evidence: 'theo-photo',
        lines: [
          'Oh, I remember that! That’s from right at the start — look, all purple. I was there. He took it and then went hurrying off to the lift at about quarter past nine.',
          'I didn’t see him again until it was gold. Wait. Why does it say 21:50?',
        ],
        grants: ['f-juno-saw-theo'],
      },
      { evidence: 'stream-archive', lines: ['My masterpiece. Ines in every frame, scowling. Four hundred and twelve viewers. Gran said “lovely”.'] },
      { evidence: 'garden-door-log', lines: ['That’s me coming in at 22:05 — but that’s *garden* o’clock, so it was really twenty-five past nine. Their clock is so extra. I love it.'] },
    ],
    shrug: ['*(to camera)* She’s showing me a thing. I don’t know what the thing is.', 'Can I film it? No? Then I’m not interested.'],
  },
];
