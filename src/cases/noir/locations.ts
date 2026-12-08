import type { Location } from '../../engine/types';

export const locations: Location[] = [
  {
    id: 'b4',
    name: 'Compartment B4',
    short: 'Crane’s compartment. The scene of the crime.',
    scene: 'study',
    description:
      'The best compartment on the Meridian: walnut panelling, a fold-down writing desk, a berth made up with monogrammed sheets, a luggage shelf of hatboxes. A little reading lamp still burns. Everything — *everything* — is dusted with a fine grey film, as if a very small volcano had passed through. The window blind is half down and its cord is snapped.',
    spots: [
      {
        id: 'b4-body',
        label: 'Augustus Crane',
        text:
          'He is slumped forward over the writing desk in a silk dressing gown the colour of money, pen still in hand, as if he had nodded off mid-gloat. Dr Brandt has already closed his eyes. There is a single nasty wound at the back of his head — and over his hair, his collar and his shoulders lies a film of black, oily **soot**, exactly like the soot on the desk around him. You wipe some up with a handkerchief.',
        grants: ['f-soot-body', 'soot'],
      },
      {
        id: 'b4-window',
        label: 'The window',
        text:
          'The sash is shut now, but the brass latch is bent — forced up from inside by someone in a hurry. A long black **streak of soot** runs down the frame, and the snapped blind cord dangles. Somebody opened this window wide, and somebody closed it again. Outside: rain, dark fields, and nothing whatsoever to see.',
        grants: ['f-window'],
      },
      {
        id: 'b4-shelf',
        label: 'The luggage shelf',
        text:
          'Hatboxes, a dressing case, a cocktail shaker in its own leather holster — and a handsome walnut travelling case lying **open and empty**, its crimson velvet pressed into the shape of something small and harp-like on a heavy round base. A film of soot lies inside the empty hollow. A brass plaque on the lid.',
        grants: ['lyre-case'],
      },
      {
        id: 'b4-desk',
        label: 'The writing desk',
        text:
          'Fountain pen, blotter, a half-written lyric that rhymes “moon” with “June” (twice), and a silver **letter-opener** lying in a perfectly clean, soot-free outline of itself: it hasn’t moved since before the soot came. Tucked under the blotter is Crane’s ticket.',
        grants: ['ticket', 'f-opener-clean'],
      },
      {
        id: 'b4-berth',
        label: 'The berth',
        text: 'Monogrammed sheets, turned down by Finch before dinner and never slept in. Flung across the pillow: a long **lilac silk scarf** that smells of violets and expensive regret.',
        grants: ['scarf'],
      },
      {
        id: 'b4-under',
        label: 'Under the berth',
        requires: 'chapter2',
        text: 'Now that Crane has been moved to the empty compartment next door, {lead} gets down on hands and knees and comes up with a fat pigskin **briefcase** monogrammed A.C. — and a fair amount of soot. It has a three-dial combination lock.',
        grants: ['briefcase'],
      },
    ],
  },
  {
    id: 'car-b',
    name: 'Sleeping Car B',
    short: 'A narrow corridor of polished doors.',
    scene: 'traincar',
    description:
      'A narrow corridor lined with polished walnut doors: B1 and B3 empty tonight (it is the off-season), B2 yours, **B4** (Crane), **B5** (his secretary, Penelope Ashby), and B6, empty — until now. Brass lamps sway with the train. At the rear end a door leads back into the Dining Car vestibule; at the front, Sleeping Car A.',
    spots: [
      {
        id: 'cb-tray',
        label: 'Outside B4’s door',
        text:
          'A silver tray sits on the carpet beside the door: a pot of cocoa, a cup poured to the brim and **never touched** — cold, with a skin on it like a drum — and two forlorn shortbread biscuits. A card is tucked under the saucer.',
        grants: ['cocoa-tray', 'f-cocoa-cold'],
      },
      {
        id: 'cb-timetable',
        label: 'The framed timetable',
        text: 'Every car has one: a timetable card in a brass frame, polished within an inch of its life. Finch has no objection to you borrowing it. (Finch has every objection. He lets you anyway.)',
        grants: ['timetable'],
      },
      {
        id: 'cb-corridor',
        label: 'Pace the corridor',
        text:
          '{p1} times it while {p2} walks: from the Dining Car vestibule door to B4 is **twelve paces** — under half a minute at a brisk walk. B4 is the first occupied door you reach coming from the Dining Car. From the front end, Car A, you would have to pass B5 and B6 first.',
      },
      {
        id: 'cb-b5',
        label: 'Compartment B5 (Penelope’s)',
        requires: 'chapter2',
        text:
          'A secretary’s compartment: a portable typewriter on the fold-down desk with a page still rolled in it, ribbons, carbon paper, and a fat press book of Crane’s newspaper cuttings. The typewriter is as cold as the window. Tucked between blank sheets in a portfolio, you find three letters of reference — one with a torn corner and a smear of dust.',
        grants: ['typewriter-page', 'clipping', 'references'],
      },
    ],
  },
  {
    id: 'dining',
    name: 'The Dining Car',
    short: 'Closed since 23:30. Smells of sole and scandal.',
    scene: 'parlor',
    description:
      'White tablecloths, little pink-shaded lamps, silver that rattles with every curve. Dinner was a battlefield and the tablecloths still show it. At the front end is the **galley hatch**; vestibule doors at both ends lead forward to Car B and back to the Lounge Car.',
    spots: [
      {
        id: 'dn-table',
        label: 'Crane’s table',
        text: 'Place cards for Crane, Miss Lark, the Colonel and Lionel. Miss Lark’s chair is still damp with gin. Crane’s champagne glass has a lipstick-free rim and a smug air. You pocket a menu card with a pencilled tally on the back.',
        grants: ['menu'],
      },
      {
        id: 'dn-hatch',
        label: 'The galley hatch',
        text:
          'A small sliding hatch in the galley wall at the front of the car, at about waist height, where the steward passes plates out. Through it you see a strip of the aisle: anyone walking by would show you their jacket and their cuffs — but, unless they stooped, not their face.',
        grants: ['f-hatch'],
      },
      {
        id: 'dn-vestibule',
        label: 'The vestibules',
        text:
          'Rattling, rain-swept little platforms between the cars. Forward: twelve paces to B4. Back: the Lounge Car door opens right by the piano corner. If you were walking from the Lounge Car to Car B, you would cross this whole car — past the galley hatch — and meet nobody, once the Dining Car had closed.',
        grants: ['f-layout'],
      },
    ],
  },
  {
    id: 'lounge',
    name: 'The Lounge Car',
    short: 'Candle-lamps, armchairs, a piano behind the palms.',
    scene: 'ballroom',
    description:
      'The Meridian’s pride: deep armchairs along the aisle, a little mirrored bar, brass and velvet everywhere. In the Moonlight Hour only the tiny table candle-lamps are lit. At the **front end**, behind a screen of potted palms and right beside the front vestibule door, stands the **piano** — where Teddy Marchetti plays most of the night, something sad and slow for nobody in particular.',
    spots: [
      {
        id: 'lg-armchairs',
        label: 'The aisle armchairs',
        text:
          'You sit in armchair three (Vivian’s: lipstick on the glass) and armchair four (the Colonel’s: a cigar the size of a rolling pin). From here you can see the whole aisle back to the Observation Car door by candle-light — but the piano corner at the front is a wall of dark palm fronds. You can **hear** the pianist perfectly. You can’t **see** him at all.',
        grants: ['f-palms-dark'],
      },
      {
        id: 'lg-bar',
        label: 'The honour bar',
        text: 'A mirrored bar with a brass clock and a little locked honour box. Its long mirror looks straight down the aisle to the Observation Car door. Finch unlocks it for you with a sigh: inside are tonight’s signed chits.',
        grants: ['bar-chits'],
      },
      {
        id: 'lg-piano',
        label: 'The piano',
        text:
          'A handsome upright with a brass lever tucked under the keyboard and a ginger-ale ring on the lid. Teddy keeps playing as you lean over his shoulder. “Requests are a dollar, compliments are free.” On the music stand is the sheet music for “Moonlight on the Meridian”, scribbled to death. He lets you take it. “I know it by heart. Mostly. Not the bridge.”',
        grants: ['sheet-music'],
      },
      {
        id: 'lg-door',
        label: 'The front vestibule door',
        text:
          'Two steps from the piano bench, half hidden by the palms. It glides open without a squeak — Finch oils every hinge on his train on Sundays — and leads straight into the Dining Car. Nobody in the armchairs would see it open, in the dark, behind the palms.',
        grants: ['f-front-door'],
      },
      {
        id: 'lg-bench',
        label: 'Inside the piano bench',
        requires: 'chapter3',
        text:
          'For once the bench is empty — Teddy has gone to change his shirt. You lift the lid. Under a drift of sheet music lies a cardboard box: a **pianola roll**, rewound crookedly, the box not the least bit dusty. Tucked inside the lid, a request card.',
        grants: ['pianola-roll', 'request-slip'],
      },
      {
        id: 'lg-palms',
        label: 'The potted palms',
        requires: 'chapter3',
        text:
          '{partner} holds a candle-lamp up to the fronds beside the vestibule door. At shoulder height several leaves carry **black, oily fingermarks** — as if someone had shoved back through them in the dark with sooty hands.',
        grants: ['f-palm-soot'],
      },
    ],
  },
  {
    id: 'observation',
    name: 'The Observation Car',
    short: 'Glass walls. The rails unspooling behind.',
    scene: 'observatory',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description:
      'The very last car: glass on three sides, wicker chairs, and the rails running away into the dark behind you like two silver ribbons. The rain has stopped; the moon is out. The only way forward from here is through the whole length of the Lounge Car.',
    spots: [
      {
        id: 'ob-book',
        label: 'The guest book',
        text: 'A fat leather guest book chained to a brass lectern, with a fountain pen and a clock above it so passengers can note the time of their impressions.',
        grants: ['guest-book'],
      },
      {
        id: 'ob-seat',
        label: 'The wicker seats',
        text: 'On the seat nearest the rear glass someone has left a sketchbook and a stub of pencil. The newest drawing is still smudgy.',
        grants: ['sketch'],
      },
      {
        id: 'ob-desk',
        label: 'The telegraph desk',
        text: 'A little writing desk with Meridian telegram forms and, in a brass holder, the Line’s printed codebook card for cheap telegrams. You take one.',
        grants: ['codebook'],
      },
      {
        id: 'ob-glass',
        label: 'The rear glass',
        text: '{p1} and {p2} stand at the glass for a moment. The moon lays a white road across the sea. It would be very romantic if someone had not been murdered three cars away. It is still a little bit romantic.',
      },
    ],
  },
  {
    id: 'baggage',
    name: 'The Baggage Car',
    short: 'Trunks, mail sacks and one crate of lobsters.',
    scene: 'cellar',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description: 'The front of the train, beyond Car A: a dim, swaying cave of steamer trunks, hatboxes, mail sacks and a crate of live lobsters addressed to the Hotel Splendide. One bulb. A smell of rope and brine.',
    spots: [
      {
        id: 'bg-trunk',
        label: 'Crane’s steamer trunk',
        text:
          'A huge trunk stencilled A. CRANE — PORT CELESTE. The lock has been picked: a tortoiseshell **hairpin**, bent into a hook, is snapped off inside it. The papers within have been rifled by two very different hands: one neat, one like a burglary in a hurricane.',
        grants: ['hairpin'],
      },
      {
        id: 'bg-sacks',
        label: 'Between the mail sacks',
        text: 'Wedged between two mail sacks, as if dropped in a fright, lies a slim **silver cigarette case**.',
        grants: ['cigarette-case'],
      },
      {
        id: 'bg-lobsters',
        label: 'The lobster crate',
        text: 'Eleven lobsters regard you with deep suspicion. A twelfth is missing. That is a mystery for another weekend.',
      },
    ],
  },
  {
    id: 'car-a',
    name: 'Sleeping Car A',
    short: 'The other passengers’ compartments.',
    scene: 'corridor',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description:
      'The forward sleeping car, with the Inspector’s blessing and everyone’s loud objections. A1: Teddy Marchetti. A2: Dr Brandt. A3: Lionel Crane. A4: Colonel Pembrook. A5: Vivian Lark. A6: the Inspector herself, and her plaster ankle.',
    spots: [
      {
        id: 'ca-a3',
        label: 'A3 — Lionel’s compartment',
        text:
          'Seven silk ties, one book (unopened), a racing paper (well-thumbed) — and, stuffed into the toe of a patent-leather shoe, a bundle of **IOUs** tied with a bootlace.',
        grants: ['ious'],
      },
      {
        id: 'ca-a2',
        label: 'A2 — Dr Brandt’s compartment',
        text: 'A tidy tweed jacket, medical journals, a conference programme for Port Celeste — and his doctor’s bag, which he opens for you without a fuss: stethoscope, bandages, sticking plaster, peppermints. Nothing heavy, nothing rounded, nothing missing.',
        grants: ['f-brandt-bag'],
      },
      {
        id: 'ca-a4',
        label: 'A4 — the Colonel’s compartment',
        text: 'A regimental photograph propped on the washstand, a tin of moustache wax, and an empty holster. In his pocketbook, folded very small, a newspaper column underlined so hard the pencil went through.',
        grants: ['regiment-cutting'],
      },
      {
        id: 'ca-a5',
        label: 'A5 — Vivian’s compartment',
        text: 'Furs, a mountain of hatboxes, a signed photograph of Vivian Lark inscribed “To Vivian, with love, from Vivian”, and a script for *Moonlight on the Meridian* with her name crossed out. She has drawn a moustache on the replacement’s name.',
      },
      {
        id: 'ca-a1',
        label: 'A1 — Teddy’s compartment',
        requires: 'chapter3',
        text:
          'Sheet music everywhere, a battered music case held shut with a belt, a framed photograph of a dance band in a club called the Blue Lantern. In the music case: a much-folded **pencil manuscript**. And at the bottom of a laundry bag, a pair of detachable **shirt cuffs** that are not white any more.',
        grants: ['manuscript', 'cuffs'],
      },
    ],
  },
  {
    id: 'galley',
    name: 'The Galley',
    short: 'Benny’s kingdom. Tiny, steamy, spotless.',
    scene: 'kitchen',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description: 'A galley the size of a wardrobe at the front of the Dining Car, with a stove, a copper cocoa pan and a hatch onto the Dining Car aisle. Benny Okafor, the steward, keeps it so clean you could perform surgery in it, and has asked Dr Brandt not to.',
    spots: [
      {
        id: 'gl-stove',
        label: 'The cocoa pan',
        text: 'A copper pan with the dregs of the midnight cocoa and a slip pinned above the stove in Crane’s handwriting: *B4 — cocoa — MIDNIGHT SHARP — not 12:01 — A.C.* Benny has added underneath: *He shall have it at 12:00. — B.*',
      },
      {
        id: 'gl-hatch',
        label: 'Look out through the hatch',
        text:
          '{lead} crouches where Benny stands at the stove and peers out of the hatch while {partner} walks down the Dining Car. All {lead} can see is a moving strip of jacket and a pair of cuffs. “Very elegant cuffs,” {lead} reports. “No idea who you are.”',
        grants: ['f-hatch'],
      },
    ],
  },
];
