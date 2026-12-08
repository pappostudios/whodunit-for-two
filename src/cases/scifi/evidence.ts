import type { Evidence } from '../../engine/types';

export const evidence: Evidence[] = [
  /* ---------------- Chapter 1: the office, the corridor, the Tea House ---------------- */
  {
    id: 'teapot',
    name: 'Voss’s iron teapot',
    icon: 'cup',
    short: 'Smoked tea, gone cold. Something glitters in it.',
    description:
      'A squat black iron teapot from the Director’s tea nook, with one matching cup. The tea inside smells of woodsmoke and has gone cold. Around the lip of the pot, and floating on the dregs in the cup, is a fine **golden dust** that catches the light like glitter.',
  },
  {
    id: 'dud-pen',
    name: 'Fired medpen',
    icon: 'pen',
    short: 'In Voss’s hand. Fired — and useless.',
    description:
      'A grey emergency medpen, still clutched in the Director’s hand. The needle has fired and the little window shows an empty cartridge — but the residue inside is thin and watery, with none of the amber tint a real dose leaves.\n\nThe serial is printed along the barrel and **wraps onto the cap**, the way cheap pens do. The cap is missing. The barrel reads: **TR-09…**',
  },
  {
    id: 'pen-cap',
    name: 'Grey medpen cap',
    icon: 'button',
    short: 'Rolled under the desk. Two printed digits.',
    description:
      'A grey plastic cap that snaps onto the end of a medpen. It had rolled under the Director’s desk, beside a dropped stylus and a biscuit of uncertain age. Printed on its rim, in the same tiny type as the pen barrel: **…12**.',
  },
  {
    id: 'medical-file',
    name: 'Voss’s medical file',
    icon: 'datapad',
    short: 'From PIP. One very important allergy.',
    description: 'PIP projects the Director’s medical summary onto the nearest wall, then apologises for the font.',
    document: {
      style: 'terminal',
      title: 'HALCYON RING INFIRMARY — PATIENT SUMMARY',
      body:
        '**Patient:** VOSS, Calla — Station Director\n**Allergies:** STARBLOOM POLLEN — *severe, anaphylaxis risk*. (Also small talk. Patient’s own note.)\n**Prescribed:** emergency medpen, station issue, serial **MP-4471**. Keep within reach at all times.\n\n**Notes (Dr S. Ferreira):**\n— Patient never enters the Garden Dome. Good.\n— Patient keeps her pen in a cradle on her desk “where it can watch me work”. Fine. As long as it’s *there*.\n— Patient refuses to give up her 21:45 Aurora Hour tea “for anything short of the station falling into Teodora”.',
    },
  },
  {
    id: 'door-log',
    name: 'Office door log',
    icon: 'clock',
    short: 'Every open and close, in Station Time.',
    description: 'The Director’s office door keeps a tidy little diary of everyone it lets in.',
    document: {
      style: 'log',
      title: 'DIRECTOR’S OFFICE — DOOR LOG (Station Time)',
      body:
        '19:58 IN — Director card (C. Voss)\n20:50 OUT — Director card\n21:30 IN — Director card\n21:40 IN — **VISITOR pass** — *admitted by occupant*\n21:44 OUT — **VISITOR pass**\n22:30 OVERRIDE — PIP (welfare check: Director missed her speech)\n\n*Visitor passes are not recorded by name, in keeping with the Festival Privacy Charter.*',
    },
  },
  {
    id: 'aurora-programme',
    name: 'Aurora Hour programme',
    icon: 'ticket',
    short: 'The festival schedule. Colours and times.',
    description: 'A glossy little programme from the Tea House noticeboard, printed on recycled kelp-paper. Someone has drawn a moustache on the planet.',
    document: {
      style: 'menu',
      title: 'AURORA HOUR on Halcyon Ring',
      body:
        'Once a month our ring dips through Teodora’s magnetic field, and the sky puts on a show!\n\n**21:00 – 21:20** — **Violet** veil\n**21:20 – 22:00** — **Green** ribbons\n**22:00 – 22:30** — **Gold** crown\n\nBest seats: the **Observation Deck** (bring a blanket).\n**22:30** — Director Voss’s Aurora Speech, at the Tea House\n**23:00** — Signing ceremony: *Halcyon Ring & Corvane Mining*\n\n*All times are Station Time (ST).*',
    },
  },
  {
    id: 'tea-tin',
    name: 'Tin of Emberleaf tea',
    icon: 'box',
    short: 'Voss’s favourite. Steep exactly fifteen minutes.',
    description: 'A dented copper tin from the shelf in the tea nook, nearly full of black, curled leaves that smell like a campfire on a cold night.',
    document: {
      style: 'card',
      title: 'EMBERLEAF',
      body: 'Smoked black tea from the hill terraces of Quill.\n\nSteep **exactly fifteen minutes**. Not fourteen. Not sixteen.\n\n*(scratched on the lid, in a firm hand:)* C.V. — hands off.',
    },
  },
  {
    id: 'plaque',
    name: 'Director’s plaque',
    icon: 'badge',
    short: 'On the office wall. A date and a motto.',
    description: 'A small brass plaque beside the office window, polished so often that the edges have gone soft.',
    document: {
      style: 'card',
      body: '**CALLA VOSS**\nDirector, Halcyon Ring\n*Came home in 2287*\n\n“Home is wherever the kettle is.”',
    },
  },
  {
    id: 'budget-memo',
    name: 'Budget memo to Engineering',
    icon: 'note',
    short: 'Spare parts budget: halved. Kit was not pleased.',
    description: 'From the “difficult conversations” tray on Voss’s desk. A memo, and a reply that was clearly typed very hard.',
    document: {
      style: 'note',
      body:
        '**To:** K. Albrecht, Engineering\nSpare-parts budget halved for the next quarter. I know. I’m sorry. Make things rattle less. — C.V.\n\n**Reply:** Director, with respect, the vents rattle BECAUSE we have no spare parts. This is like halving the tea budget and asking the Tea House to be twice as cosy. — Kit\n\n**Reply:** Noted. Still halved. Good analogy though. — C.V.',
    },
  },
  {
    id: 'deport-notice',
    name: 'Notice to Ms Adeyemi',
    icon: 'letter',
    short: 'A final warning about a drone.',
    description: 'Also from the “difficult conversations” tray. Printed, signed, and not yet sent.',
    document: {
      style: 'letter',
      body:
        'Ms Adeyemi,\n\nThis is your **third** warning about flying a camera drone inside the Garden Dome. The starbloom is fragile, the botanist is not, and I would rather not referee another shouting match about pollen.\n\nOne more flight and your filming rights are revoked and you will be on the next supply shuttle home.\n\nKind regards (genuinely),',
      signature: '— C. Voss, Director',
    },
  },
  {
    id: 'sale-bulletin',
    name: 'Station bulletin',
    icon: 'note',
    short: '“Director to sign Corvane deal tonight.”',
    description: 'Today’s edition of the station bulletin, pinned to the Tea House noticeboard. Someone has written a very rude word on Corvane’s logo and then, politely, crossed it out.',
    optional: true,
    document: {
      style: 'newspaper',
      title: 'THE HALCYON HUM — Festival Edition',
      body:
        '**DIRECTOR TO SIGN CORVANE DEAL TONIGHT**\nAfter months of talks, Director Voss is expected to sign the sale of Halcyon Ring to Corvane Mining at 23:00, right after her Aurora Speech. Corvane representative Theo Lindqvist calls it “a new dawn for this charming little ring”.\n\nBotanist Ines Morrow calls it something we cannot print.\n\n*Also inside: DUSTIN the cleaning bot wins Most Judgemental Appliance for the fourth year running.*',
    },
  },
  {
    id: 'tea-menu',
    name: 'Tea House menu',
    icon: 'cup',
    short: 'Chalkboard specials. The Director’s blend is famous.',
    description: 'The Tea House’s chalkboard menu, copied onto a little card for festival visitors.',
    optional: true,
    document: {
      style: 'menu',
      title: 'THE TEA HOUSE — Aurora Specials',
      body:
        '**Nebula Chai** — spiced, sweet, slightly glittery\n**Hydroponic Mint** — grown forty metres away, by Ines, who is watching you drink it\n**Emberleaf** — the Director’s blend. Smoky. Serious. Steeps for fifteen minutes and will not be rushed\n**Teodora Fog** — milky, mysterious\n\n*No starbloom anything, ever, by order of the Director (and of common sense).*',
    },
  },

  /* ---------------- Chapter 2: dome, infirmary, docking bay, quarters ---------------- */
  {
    id: 'voss-terminal',
    name: 'Voss’s desk terminal',
    icon: 'datapad',
    short: 'Passcode locked. The Director left herself a hint.',
    description:
      'The Director’s desk terminal. With Marshal Rhee’s authority PIP has woken it up, but it still wants a passcode. Under the prompt, in Voss’s own words, is her passcode hint:\n\n*What I drink, then the year I came home.*',
    puzzle: 'p-terminal',
    revealed: {
      description: 'The terminal unlocks. Most of it is spreadsheets about air filters. But the file at the top of the stack, last saved at 20:47 tonight, is her speech.',
      document: {
        style: 'letter',
        title: 'Aurora Speech — DRAFT 4 (do NOT let Kit add jokes)',
        body:
          'Friends. Twelve years ago I came to this little ring for six months, and I never left. You are the reason.\n\nYou’ve all heard I’m selling Halcyon to Corvane Mining. I was going to. Then, this morning, I read their survey of our moon, Lumen. They mean to strip-mine it down to the core — and the debris would circle Teodora for a century, right through our orbit.\n\nSo, plainly: **the sale to Corvane is cancelled.** We will find another way, together, the way we always do.\n\nMr Lindqvist — I’m sorry. You’ll hear it from me before you hear it from the stage.\n\nNow, who wants tea?',
      },
    },
  },
  {
    id: 'survey-report',
    name: 'The Lumen survey',
    icon: 'chip',
    short: 'Corvane’s confidential plans for the moon.',
    description: 'A data chip from the locked drawer of the Director’s desk, opened by PIP on the Marshal’s authority. The report on it is not meant for station directors. Someone has annotated it with a stylus — furiously.',
    document: {
      style: 'terminal',
      title: 'CORVANE MINING — INTERNAL — LUMEN EXTRACTION SURVEY',
      body:
        '**Target:** Lumen (moon of Teodora)\n**Method:** full-depth strip extraction\n**Projected debris band:** 0.8 – 1.3 Teodora radii, for 90–120 years\n**Halcyon Ring orbit:** 1.1 radii\n**Station risk:** acceptable *(station to be decommissioned after acquisition)*\n\n*(stylus, in the margin:)* ACCEPTABLE?! Not on my ring. — C.V.',
    },
  },
  {
    id: 'dustin-log',
    name: 'DUSTIN’s sweep log',
    icon: 'chip',
    short: 'A cleaning bot’s memories, translated by PIP.',
    description: 'DUSTIN has finished defragmenting and is extremely proud of it. PIP translates its corridor sweep log from beeps into words, with commentary.',
    document: {
      style: 'log',
      title: 'DUSTIN — Ring Corridor sweep (Station Time) — translated by PIP',
      body:
        '21:05 — Crumbs. Judged them. Removed them.\n21:16 — **Orange overalls** at vent C-7, outside the Director’s office. Swearing politely. Tools everywhere. Disapproval registered.\n21:31 — Orange overalls leaves, holding hand, saying “ow” fourteen times.\n21:38 — **Grey suit** walking towards the Director’s office. Smells of new carpet. Did not say hello.\n21:45 — **Grey suit** again, walking fast *away* from the office. Nearly stepped on me. RUDE.\n21:46 — Begin defragmentation. Do not disturb. Especially you, PIP.\n\n*PIP’s note: I have rendered “bweep-bweep-BRRT” as “RUDE”. I feel it captures the spirit.*',
    },
  },
  {
    id: 'vent-tag',
    name: 'Work tag from vent C-7',
    icon: 'wrench',
    short: 'Tucked behind the grille. Signed “K.A.”',
    description: 'A paper work tag tucked behind the grille of vent C-7, a few steps from the Director’s door. The screws are new and one of them is slightly scorched.',
    document: {
      style: 'note',
      body: '**VENT C-7 — the Rattle of Doom**\nFixed 21:15–21:30 ST. Replaced the bearing with one I “found”.\nUNAUTHORISED. Please don’t tell the Director, she’ll make the face.\nBurnt my hand on the heat exchanger. Ow.\n— K.A.',
    },
  },
  {
    id: 'garden-sign',
    name: 'Garden Time sign',
    icon: 'clock',
    short: 'At the dome door. The dome runs fast. On purpose.',
    description: 'A cheerful painted sign beside the Garden Dome airlock, decorated with ferns and a cartoon clock wearing sunglasses.',
    document: {
      style: 'card',
      title: 'WELCOME TO THE GARDEN DOME',
      body:
        'You are now on **GARDEN TIME (GT)**.\n\nOur plants enjoy a longer morning, so the Dome runs **exactly 40 minutes AHEAD of Station Time**.\n\nDevices that join **GARDEN-NET** will switch to Garden Time — and **keep it until you re-sync them by hand**. (Ines is not sorry.)\n\nPlease do not touch the starbloom. Yes, *you*.',
      signature: '— I. Morrow, Botanist',
    },
  },
  {
    id: 'garden-inventory',
    name: 'Starbloom inventory',
    icon: 'flower',
    short: 'Ines counts her pods. In Garden Time.',
    description: 'A clipboard hanging on the fence around the starbloom bed. Ines counts the ripe pods several times a day, like a dragon counting coins.',
    document: {
      style: 'log',
      title: 'STARBLOOM BED B — ripe pods (all times GT)',
      body:
        '18:00 GT — 12. Lovely.\n21:00 GT — 12. Tour group of ONE coming. Ugh.\n21:20 GT — Corvane man leaning over the fence. Told him off. He laughed. Ugh.\n21:35 GT — **11**. ELEVEN. Where is number twelve?!\n22:00 GT — still 11. Searched the floor. Searched the bees.',
    },
  },
  {
    id: 'garden-door-log',
    name: 'Garden Dome door log',
    icon: 'clock',
    short: 'Who came and went. Also in Garden Time.',
    description: 'The dome airlock keeps its own log, on its own clock.',
    document: {
      style: 'log',
      title: 'GARDEN DOME AIRLOCK — door log (Garden Time, ST +0:40)',
      body:
        '21:10 GT IN — T. Lindqvist (guest tour, met at door by I. Morrow)\n21:30 GT OUT — T. Lindqvist\n22:05 GT IN — J. Adeyemi (guest)\n*(no further entries or exits)*\n22:50 GT OUT — I. Morrow, J. Adeyemi',
    },
  },
  {
    id: 'uv-lamp',
    name: 'Ines’s UV lamp',
    icon: 'lens',
    short: 'Starbloom pollen glows gold under it.',
    description: 'A handheld ultraviolet inspection lamp from Ines’s workbench, with a sticker that says PROPERTY OF INES — RETURN OR PERISH. Starbloom pollen fluoresces a brilliant **gold** under it, and the pollen clings to whatever it touches for days.',
  },
  {
    id: 'infirmary-log',
    name: 'Infirmary log',
    icon: 'ledger',
    short: 'Dr Ferreira writes everything down. Everything.',
    description: 'The infirmary’s patient log for tonight, in Dr Ferreira’s meticulous, slightly anxious entries.',
    document: {
      style: 'log',
      title: 'INFIRMARY — Aurora Hour (Station Time)',
      body:
        '21:20 — Dr S. Ferreira on duty. Kettle on. Fretting.\n21:35 — Patient: **K. Albrecht**. Burn, right hand (vent heat exchanger; “was fixing a rattle”). Cooling gel, dressing, stern lecture.\n21:58 — Patient discharged. Promised to be more careful. Did not mean it.\n22:32 — Called to the Director’s office by PIP.',
    },
  },
  {
    id: 'med-terminal',
    name: 'Medical device registry',
    icon: 'datapad',
    short: 'Look up any medpen by its full serial.',
    description:
      'The infirmary’s registry terminal. Every medical device aboard, and every device brought aboard, is registered here by serial number. The prompt blinks patiently:\n\n**ENTER FULL DEVICE SERIAL (two letters, four digits)**',
    puzzle: 'p-medpen',
    revealed: {
      description: 'The registry coughs up its answer — and then, helpfully, cross-references the Director’s own pen.',
      document: {
        style: 'terminal',
        title: 'DEVICE REGISTRY — QUERY: TR-0912',
        body:
          '**TR-0912** — TRAINER PEN (saline only — **not a medical device**)\nRegistered kit: Corvane Mining corporate first-aid kit **CK-77**\nBrought aboard by: **LINDQVIST, T.** (visiting representative, Cabin 9)\nNote: For demonstrations only. Do not use in an emergency. Seriously.\n\n*Cross-reference:* **MP-4471** — station issue — VOSS, C. — status: **NOT RECOVERED**',
      },
    },
  },
  {
    id: 'supply-log',
    name: 'Medpen supply log',
    icon: 'ledger',
    short: 'Twenty-four pens received. Twenty-three in the cabinet.',
    description: 'A ledger inside the infirmary’s medpen cabinet. Every station pen is blue with an MP- serial. One line has been written very small, as if hoping not to be noticed.',
    document: {
      style: 'ledger',
      title: 'MEDPENS — station issue (MP series, blue)',
      body:
        'Received this quarter: 24\nIn cabinet: 23\nIssued to patients (standing, not counted above): MP-4471 (Director Voss — desk cradle)\n\n*(very small:)* MP-2209 — wagered and LOST to M. Quintero at Thursday cards. Still sealed. DO NOT tell the Director. I will win it back. — S.F.',
    },
  },
  {
    id: 'docking-log',
    name: 'Docking bay log',
    icon: 'ledger',
    short: 'Badges and drones, in Station Time.',
    description: 'The docking bay console keeps a record of every badge and every vessel.',
    document: {
      style: 'log',
      title: 'DOCKING BAY 2 — access & traffic (Station Time)',
      body:
        '21:32 BADGE IN — M. Quintero (Security)\n21:36 Supply drone SD-14 docked — *unscheduled*\n21:41 Cargo transfer — 1 item — manual handover\n21:55 SD-14 undocked\n21:58 BADGE OUT — M. Quintero (Security)',
    },
  },
  {
    id: 'camera-order',
    name: 'Security order 117',
    icon: 'datapad',
    short: 'Corridor cameras off, 21:00–22:00.',
    description: 'Pulled from the security desk in the docking bay. The form has a lot of fields. Most of them say the same thing.',
    document: {
      style: 'terminal',
      title: 'SECURITY ORDER 117',
      body:
        '**Cameras:** Ring Corridor C1–C9\n**Offline:** 21:00 – 22:00 ST\n**Authorised by:** M. Quintero, Chief of Security\n**Reason:** maintenance\n**Details:** maintenance\n**Further details:** maintenance\n**Any further details:** stop asking, PIP',
    },
  },
  {
    id: 'drone-manifest',
    name: 'Drone manifest',
    icon: 'ticket',
    short: '“1 × live cargo, very small, very loud.”',
    description: 'Taped to a crate with air holes in Mars Quintero’s cabin. The crate is empty. The cabin is not.',
    document: {
      style: 'receipt',
      title: 'SUPPLY DRONE SD-14 — MANIFEST',
      body:
        'Consignee: **M. Quintero** (personal)\n1 × live cargo — very small, very loud\n2 × tins, fish-flavoured\n1 × tiny jumper, knitted\n\nHandover: Docking Bay 2, **21:41 ST** — thumbprint verified: M. QUINTERO\n\nSender’s note: *Her name is Bolt. She bites. Good luck.*',
    },
  },
  {
    id: 'stream-archive',
    name: 'Juno’s stream archive',
    icon: 'photo',
    short: 'Live from the dome, 21:30–22:05.',
    description: 'Juno replays her livestream for you at triple speed, narrating over the top of it. The platform stamps everything in Station Time from the station relay. Ines is on camera, scowling magnificently, from start to finish.',
    document: {
      style: 'log',
      title: 'JUNO JOURNEYS — LIVE: “Pollen Party with a Grumpy Botanist” (Station Time)',
      body:
        '21:30 — STREAM START. Juno: “Hello, space-friends! I’m in the forbidden garden!”\n21:34 — Ines (on camera): “It isn’t forbidden, it’s *supervised*.”\n21:41 — chat, **nebulanerd**: is that a bee or a tiny drone\n21:47 — Ines (on camera), pollinating a starbloom with a feather: “Do not. Sneeze.”\n21:52 — chat, **gran_on_mars**: she’s lovely, is she single\n21:58 — Juno: “Ines, say hi to my gran!” Ines: “No.”\n22:05 — STREAM END. 412 viewers. Ines on camera the whole time.',
    },
  },

  /* ---------------- Chapter 3: the deck and Cabin 9 ---------------- */
  {
    id: 'theo-photo',
    name: 'Theo’s aurora selfie',
    icon: 'photo',
    short: 'His alibi. Big grin, big sky, big timestamp.',
    description:
      'The full-size file from the deck’s photo wall. Theo grins at the lens with a champagne flute. Behind him, through the great window, the sky is a deep, glowing **violet**: purple ribbons folding over Teodora’s rings. Not a trace of green or gold anywhere.\n\nThe photo’s details are printed underneath, the way the photo wall always shows them.',
    document: {
      style: 'card',
      title: 'Deck Photo Wall — “Front row for the aurora!”',
      body:
        '**Timestamp:** 21:50\n**Device:** Corvane field tablet (T. Lindqvist)\n**Clock source:** GARDEN-NET *(joined 21:15 GT — never re-synced to Station Time)*\n**Location:** Observation Deck, Halcyon Ring\n**Caption:** Front row for the aurora! #HalcyonGlow',
    },
  },
  {
    id: 'grey-jacket',
    name: 'Theo’s grey jacket',
    icon: 'cloth',
    short: 'Smells of new carpet. Specks of gold in a pocket.',
    description: 'Theo’s grey suit jacket, hanging in his wardrobe in Cabin 9. It has the faint, chemical newness of something fresh out of a corporate fabricator — exactly like new carpet. The right-hand pocket has a few specks of **golden dust** in its seam.',
  },
  {
    id: 'firstaid-kit',
    name: 'Corvane first-aid kit',
    icon: 'box',
    short: 'Kit CK-77. One foam slot is empty.',
    description: 'A sleek white case with the Corvane Mining logo, from the shelf in Cabin 9. Every item sits in its own shaped foam slot with a printed label.',
    document: {
      style: 'receipt',
      title: 'CORVANE CORPORATE FIRST-AID KIT — CK-77',
      body:
        'Plasters (assorted) ✓\nFoil blanket ✓\nBurn gel ✓\nMotivational leaflet ✓\nTRAINER PEN **TR-0912** (saline — for demonstrations) — **EMPTY SLOT**',
    },
  },
  {
    id: 'boss-messages',
    name: 'Theo’s message slate',
    icon: 'datapad',
    short: 'Messages from his boss. Not cosy.',
    description: 'A slim message slate on Theo’s desk, still logged in. The thread at the top is from his boss at Corvane.',
    document: {
      style: 'terminal',
      title: 'Gerrit Hale (VP Acquisitions, Corvane) ↔ Theo',
      body:
        '**19:52 Gerrit:** Our friend in the relay office says Voss downloaded the Lumen survey this morning. If she reads it, the Halcyon deal dies.\n**19:53 Gerrit:** And if the Halcyon deal dies, Theo, you’re finished. No commission. No corner office. No reference.\n**19:58 Gerrit:** Fix it.\n**20:01 Theo:** Leave it with me.\n**22:40 Theo:** Terrible news. The Director has passed away. Tragic. The station council will want to proceed.\n**22:41 Gerrit:** That’s my boy.',
    },
  },
  {
    id: 'recycler-note',
    name: 'Recycler rejection slip',
    icon: 'note',
    short: 'Cabin 9’s recycler refused something at 21:47.',
    description: 'A slip printed by the recycler in Cabin 9, curled in its return tray. Underneath the slip, in the tray, lies a **blue** station medpen, unused, its cap still on.',
    document: {
      style: 'receipt',
      title: 'CABIN 9 — RECYCLER',
      body:
        '**21:47 ST** — ITEM REJECTED\nMedical device, serial **MP-4471**\nMedical devices cannot be recycled.\nItem returned to tray. Please take it to the infirmary.\n\nHave a lovely aurora!',
    },
  },
];
