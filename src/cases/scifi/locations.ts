import type { Location } from '../../engine/types';

export const locations: Location[] = [
  {
    id: 'office',
    name: 'Director’s Office & Tea Nook',
    short: 'Where Calla Voss took her tea. The scene.',
    scene: 'study',
    description:
      'A warm, cluttered office with a curved window onto Teodora’s rings. Trailing plants (plastic — the Director didn’t trust real ones), a desk buried in paperwork, and, behind a bamboo screen, a tiny **tea nook** with a kettle, a cushion and a shelf of tins.\n\nDirector Calla Voss sits on the cushion in the nook, very still, a medpen in her hand. Someone has gently laid a blanket over her knees.',
    spots: [
      {
        id: 'of-body',
        label: 'Director Voss',
        text:
          '{lead} kneels beside her while {partner} holds the lamp. Her face and throat are swollen and blotched with hives; her lips are puffy. There is no wound, no bruise, no sign of a struggle — just a woman who reached for help and found none.\n\nHer hand is still closed around a grey **medpen**. It has fired. You ease it gently from her fingers. The cap is missing.',
        grants: ['f-body-signs', 'dud-pen'],
      },
      {
        id: 'of-teapot',
        label: 'The teapot and cup',
        text: 'A black iron teapot and a single cup on the low table, the tea long cold. Around the lip of the pot and on the dregs in the cup there is a fine **golden glitter**, like someone sprinkled starlight in it. You wrap both carefully.',
        grants: ['teapot'],
      },
      {
        id: 'of-desk',
        label: 'The desk',
        text:
          'Paperwork in towering stacks. On the corner, a little padded **medpen cradle** with a label in Voss’s hand: *MP-4471 — STAYS HERE, CALLA*. It is empty — the pen in her hand came from somewhere.\n\nA tray marked “difficult conversations” holds a memo to Engineering about budget cuts and an unsent warning to Juno Adeyemi about drones.',
        grants: ['budget-memo', 'deport-notice'],
      },
      {
        id: 'of-floor',
        label: 'Under the desk',
        text: '{partner} lies flat on the carpet and reaches into the dark. A stylus, a biscuit nobody should eat, and — rolled against the wall — a small **grey plastic cap** with two digits printed on its rim.',
        grants: ['pen-cap'],
      },
      {
        id: 'of-shelf',
        label: 'The tea shelf',
        text: 'Seven tins, all labelled, all alphabetical. The one at the front, dented from daily use, is **Emberleaf** — the smoky tea the Director drank every Aurora Hour.',
        grants: ['tea-tin'],
      },
      {
        id: 'of-plaque',
        label: 'The brass plaque',
        text: 'Beside the window, a small brass plaque, rubbed shiny by a thumb that touched it every morning.',
        grants: ['plaque'],
      },
      {
        id: 'of-window',
        label: 'The window',
        text: 'From the cushion in the nook, the window frames Teodora perfectly. Tonight the Director would have watched the green ribbons ripple while her tea steeped. The sky is dark now; the show ended at half past ten.',
      },
      {
        id: 'of-terminal',
        label: 'The desk terminal',
        requires: 'chapter2',
        text: 'With Marshal Rhee’s say-so, PIP wakes the Director’s terminal. “It still wants her passcode,” PIP says miserably. “She never told me. She said I’d *blurt* it.”',
        grants: ['voss-terminal'],
      },
      {
        id: 'of-drawer',
        label: 'The locked drawer',
        requires: 'chapter2',
        text: 'PIP pops the drawer’s lock on the Marshal’s authority. “I feel like a burglar,” it whispers. Inside, alone, is a single data chip marked **LUMEN — CORVANE — CONFIDENTIAL**, and a sticky note: *Read it twice. Then read it again. Then decide.*',
        grants: ['survey-report'],
      },
    ],
  },
  {
    id: 'corridor',
    name: 'Ring Corridor',
    short: 'The long curved hallway that joins everything.',
    scene: 'corridor',
    description:
      'The corridor curves gently upward in both directions until it disappears over its own horizon. Fairy lights, potted ferns, a lift to the cabins and spokes to the garden and the deck. Outside the Director’s door: a door panel, a dark security camera, a vent grille — and a small cleaning bot shaped like a sleeping cat, parked in its charging nook.',
    spots: [
      {
        id: 'co-door',
        label: 'The office door panel',
        text: 'The door panel keeps a log of every card and pass that opens it. PIP downloads it for you with an apologetic little chime.',
        grants: ['door-log'],
      },
      {
        id: 'co-camera',
        label: 'The security camera',
        text: 'The camera above the Director’s door is dark, its little light off. A sticker on it reads: *OFFLINE 21:00–22:00 — FESTIVAL MAINTENANCE — by order of Security.* The same sticker is on every camera along the corridor.',
        grants: ['f-cameras-off'],
      },
      {
        id: 'co-lift',
        label: 'The lift and the spokes',
        text: 'A lift runs down to the crew and guest cabins; two spokes lead off to the Garden Dome and the Observation Deck. From the deck, the Director’s office is about three minutes’ brisk walk. From the cabins, two.',
      },
      {
        id: 'co-dustin',
        label: 'DUSTIN’s charging nook',
        requires: 'chapter2',
        text: 'DUSTIN has finished defragmenting. It opens one optical sensor, beeps something that sounds deeply superior, and lets PIP read its sweep log aloud.',
        grants: ['dustin-log'],
      },
      {
        id: 'co-vent',
        label: 'Vent C-7',
        requires: 'chapter2',
        text: 'A vent grille a few steps from the Director’s door. The screws are brand new — and one is faintly scorched. When {lead} pops the grille, a paper **work tag** flutters out.',
        grants: ['vent-tag'],
      },
    ],
  },
  {
    id: 'teahouse',
    name: 'The Tea House',
    short: 'Common room, stage, and every gossip aboard.',
    scene: 'galley',
    description:
      'The heart of Halcyon Ring: mismatched armchairs, steaming samovars, paper lanterns and a little stage with a microphone where the Director was supposed to speak at half past ten. Everyone has gathered here, wrapped in festival blankets, speaking in whispers.',
    spots: [
      {
        id: 'th-board',
        label: 'The noticeboard',
        text: 'Festival flyers, a lost-glove notice, a sign-up sheet for the zero-g knitting circle — and two things worth taking: the **Aurora Hour programme** and today’s station bulletin.',
        grants: ['aurora-programme', 'sale-bulletin'],
      },
      {
        id: 'th-menu',
        label: 'The chalkboard menu',
        text: 'The Tea House specials, beautifully chalked. Someone has drawn a tiny teapot next to the Director’s favourite.',
        grants: ['tea-menu'],
      },
      {
        id: 'th-stage',
        label: 'The little stage',
        text: 'A microphone, a stool, and a glass of water nobody drank. Taped to the stage floor, a strip of paper in Voss’s handwriting: *22:30 SPEECH. Breathe. Be kind. Be firm.*',
      },
      {
        id: 'th-window',
        label: 'The big round window',
        text: 'Teodora hangs outside, huge and striped like a sleepy tiger. The aurora is long over. {partner} squeezes {lead}’s hand and quietly promises you’ll watch the next one together — properly, from a blanket, with nobody dead.',
      },
    ],
  },
  {
    id: 'garden',
    name: 'The Garden Dome',
    short: 'Hydroponic jungle. Runs on its own clock.',
    scene: 'hydroponics',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description:
      'Warm, humid and green, the dome is a terraced jungle of ferns, beans, mint and fruit trees under a glass sky. Every clock in here is running fast — deliberately. In the centre, behind a little fence and a sign that says **NO**, grows a bed of tall golden **starbloom**.',
    spots: [
      {
        id: 'gd-sign',
        label: 'The sign at the door',
        text: 'Beside the airlock hangs a hand-painted sign with a cartoon clock in sunglasses. You read it twice. Then you check your own wristbands: both of them have quietly jumped forty minutes.',
        grants: ['garden-sign'],
      },
      {
        id: 'gd-airlock',
        label: 'The airlock panel',
        text: 'The dome’s airlock keeps its own door log — on its own clock, naturally.',
        grants: ['garden-door-log'],
      },
      {
        id: 'gd-starbloom',
        label: 'The starbloom bed',
        text: 'Tall stems, heavy golden pods, and a faint warm smell like honey and pepper. A clipboard hangs on the fence with a pencil on a string and a great deal of underlining.',
        grants: ['garden-inventory'],
      },
      {
        id: 'gd-bench',
        label: 'Ines’s workbench',
        text: 'Seed trays, labelled jars, a very old mug that says WORLD’S OKAYEST BOTANIST — and a handheld **UV lamp**. Ines’s voice from behind a fern: “Borrow it. Break it and I’ll compost you.”',
        grants: ['uv-lamp'],
      },
      {
        id: 'gd-rig',
        label: 'The camera tripod',
        text: 'Juno’s streaming rig is still set up, pointed at the pollination bench. A ring light, a little microphone shaped like a bee, and a sticker that says LIKE AND SUBSCRIBE (OR ELSE).',
      },
    ],
  },
  {
    id: 'infirmary',
    name: 'Infirmary',
    short: 'Two beds, one worried doctor.',
    scene: 'lab',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description: 'Spotless, white and smelling of antiseptic and chamomile. Two beds, a medicine cabinet, a registry terminal, and a kettle that Dr Ferreira insists is a medical instrument.',
    spots: [
      {
        id: 'in-log',
        label: 'The patient log',
        text: 'Dr Ferreira keeps his patient log on a clipboard *and* on the terminal, “in case one of them lies”.',
        grants: ['infirmary-log'],
      },
      {
        id: 'in-registry',
        label: 'The device registry terminal',
        text: 'A terminal that knows the serial number of every medical device aboard — including ones brought aboard by guests, who must register them on arrival.',
        grants: ['med-terminal'],
      },
      {
        id: 'in-cabinet',
        label: 'The medpen cabinet',
        text: 'Rows of **blue** station medpens, each in its own clip, each with an MP- serial. One clip is empty. Tucked in the door is the supply log.',
        grants: ['supply-log'],
      },
      {
        id: 'in-bed',
        label: 'The second bed',
        text: 'A crumpled dressing wrapper, a tube of cooling gel, and a lollipop stick. Someone was patched up here tonight and was given a lollipop for being brave.',
      },
    ],
  },
  {
    id: 'docking',
    name: 'Docking Bay 2',
    short: 'Cargo hatches, drones and the security desk.',
    scene: 'airlock',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description: 'A chilly, echoing bay with two airlocks, a stack of crates and the station’s security desk tucked in the corner. A supply drone came and went tonight — off the schedule.',
    spots: [
      {
        id: 'db-console',
        label: 'The docking console',
        text: 'The console logs every badge and every vessel. PIP pulls tonight’s entries for you.',
        grants: ['docking-log'],
      },
      {
        id: 'db-security',
        label: 'The security desk',
        text: 'Mars’s desk is very tidy apart from one form left on the screen, and a single grey cat hair on the chair.',
        grants: ['camera-order'],
      },
      {
        id: 'db-hatch',
        label: 'The cargo hatch',
        text: 'Caught on the edge of the cargo hatch is a tuft of soft grey fluff, and on the floor beside it a scatter of something that smells powerfully of fish.',
      },
    ],
  },
  {
    id: 'quarters',
    name: 'Crew & Guest Quarters',
    short: 'Cabins along a cosy little lane.',
    scene: 'quarters',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description:
      'A lane of round-doored cabins with potted herbs outside each one. Nobody locks anything on Halcyon Ring. At the end, **Cabin 9** — the guest cabin where Theo Lindqvist is staying. Searching a guest’s cabin will need Marshal Rhee’s warrant.',
    spots: [
      {
        id: 'qu-mars',
        label: 'Mars’s cabin',
        text: 'The cabin is regulation-neat, except for a crate with air holes on the floor and — curled up on Mars’s pillow in a tiny knitted jumper — a small grey **kitten**, fast asleep. Taped to the crate is a delivery manifest.',
        grants: ['drone-manifest'],
      },
      {
        id: 'qu-juno',
        label: 'Juno’s cabin',
        text: 'A ring light, three cameras, a drone in a box labelled CONFISCATED (BY ME, SO SHE CAN’T) — and on the mirror, a sticky note: *Remember: you are the main character.*',
      },
      {
        id: 'qu-kit',
        label: 'Kit’s cabin',
        text: 'Tools, more tools, a hammock, and a poster of a vent with a heart drawn around it. A spare bearing sits on the pillow like a treasured gift.',
      },
      {
        id: 'qu-theo-wardrobe',
        label: 'Cabin 9: the wardrobe',
        requires: 'chapter3',
        text: 'Three identical grey suits and one grey jacket hung up slightly crooked, as if in a hurry. It smells of new carpet. Specks of gold dust cling to the seam of the right-hand pocket.',
        grants: ['grey-jacket'],
      },
      {
        id: 'qu-theo-shelf',
        label: 'Cabin 9: the shelf',
        requires: 'chapter3',
        text: 'Corporate gift baskets, a motivational poster of a mountain being strip-mined, and a sleek white **first-aid kit** with the Corvane logo. Its lid is unlatched.',
        grants: ['firstaid-kit'],
      },
      {
        id: 'qu-theo-desk',
        label: 'Cabin 9: the desk',
        requires: 'chapter3',
        text: 'A slim message slate lies face-down on the desk, still logged in. When {lead} turns it over, the top thread is from someone called Gerrit.',
        grants: ['boss-messages'],
      },
      {
        id: 'qu-theo-recycler',
        label: 'Cabin 9: the recycler',
        requires: 'chapter3',
        text: 'The recycler’s return tray holds a printed slip — and, beneath it, a **blue** medpen with its cap still on. Unused.',
        grants: ['recycler-note'],
      },
    ],
  },
  {
    id: 'deck',
    name: 'Observation Deck',
    short: 'The best seats for the aurora.',
    scene: 'observatory',
    requires: 'chapter3',
    lockedText: 'Opens in chapter 3',
    description:
      'A wide, dim deck with a great curved window, blanket-strewn benches and a **photo wall** where festival-goers post their aurora pictures. Empty champagne flutes stand on the ledges. From here, the whole of Teodora fills the sky.',
    spots: [
      {
        id: 'ob-wall',
        label: 'The photo wall',
        text: 'Dozens of aurora selfies glow on the photo wall, each with its details underneath. Right in the middle, the biggest of them all: Theo Lindqvist, grinning, champagne raised. You download the full-size file.',
        grants: ['theo-photo'],
      },
      {
        id: 'ob-window',
        label: 'The great window',
        text: 'Teodora’s rings sweep across the glass. A little brass plate under the window reads: *Aurora Hour — violet, then green, then gold. Sit back. The sky knows what it’s doing.*',
      },
      {
        id: 'ob-bench',
        label: 'The front bench',
        text: 'A blanket, a champagne flute with a lipstick-free rim, and a souvenir badge: I SAW THE GOLD CROWN! Several people remember Theo here from ten o’clock onward — loudly toasting the gold, making sure everyone saw him.',
      },
    ],
  },
];
