import type { Evidence } from '../../engine/types';

export const evidence: Evidence[] = [
  /* ---------------- Chapter 1 ---------------- */
  {
    id: 'dagger',
    name: 'Boar-hilted dagger',
    icon: 'dagger',
    short: 'Found in Corvin’s chest. Greasy hilt.',
    description:
      'A soldier’s dagger with a boar’s head pommel — Captain Vane’s, as half the inn could tell you. The blade went in under the ribs, yet it came out almost clean. The hilt and the flat of the blade are smeared with congealed **roast-boar grease** and a sprig of rosemary.',
  },
  {
    id: 'cup',
    name: 'Rinsed silver cup',
    icon: 'cup',
    short: 'Upside-down on the washstand, still damp.',
    description:
      'Corvin’s personal silver cup, engraved with a lark. Someone has rinsed it and set it upside-down to drain on the washstand. A single bead of water still clings to the rim. Who tidies up after a murder?',
  },
  {
    id: 'basin',
    name: 'Vial of basin water',
    icon: 'vial',
    short: 'Water from the washbasin. Faintly blue-grey.',
    description:
      'You scoop a sample of the washbasin water into an empty vial. Held to the lamp, it has a faint **blue-grey tinge**, like the sky before snow, and a smell of damp mushrooms beneath the plum.',
  },
  {
    id: 'decanter',
    name: 'Decanter of plum cordial',
    icon: 'bottle',
    short: 'Half-empty. Grey sediment at the bottom.',
    description:
      'A crystal decanter of Corvin’s famous plum cordial on the side table, about half full. Swirl it and a fine **grey sediment** rises from the bottom like ash in a snow globe. The stopper is out.',
  },
  {
    id: 'locket',
    name: 'Silver locket',
    icon: 'ring',
    short: 'Around Corvin’s neck. A portrait inside.',
    description: 'A worn silver locket on a chain. Inside: a tiny painted portrait of a laughing woman with ink-stained fingers.',
    document: { style: 'card', body: '*Lirael*\n*1179 – 1203*\n\n“Light every lantern for me.”' },
  },
  {
    id: 'seal-ring',
    name: 'Corvin’s signet ring',
    icon: 'seal',
    short: 'Three crescent moons.',
    description:
      'A heavy gold signet on Corvin’s right hand. Its seal shows **three crescent moons** in a row above a lark. By the look of the wax on his desk, he pressed it into every letter he sent — and he sent a lot of letters.',
  },
  {
    id: 'compendium',
    name: 'The Green Healer’s Compendium',
    icon: 'book',
    short: 'A herbal from Corvin’s shelf, well-thumbed.',
    description: 'A fat herbal bound in green leather. Corvin has scribbled in the margins in his spiky hand. One page is dog-eared.',
    document: {
      style: 'scroll',
      title: 'Of Grey Widow’s-cap (dog-eared page)',
      body:
        'A small grey mushroom of the high pinewoods. Dried and powdered, a single pinch brings deep sleep, and so **temple healers carry it in their satchels** for the sleepless and the dying.\n\nA spoonful kills. **Death follows within a quarter of an hour**: the sleeper nods, the heart slows, the **lips turn blue-grey**. The powder **tints water a blue-grey** and settles as a fine grey sediment.\n\n*Not to be confused with* poppy-and-lavender tincture, the common sleeping tonic of noble ladies, which is rose-pink, smells of flowers, and leaves no sediment.\n\n*(margin, in Corvin’s hand:)* Ciphers as ever — step back by my moons.',
    },
  },
  {
    id: 'feast-program',
    name: 'Lantern Night programme',
    icon: 'note',
    short: 'The evening’s schedule, pinned by the bar.',
    description: 'A hand-lettered programme with a doodled lark in the corner. Someone has spilled gravy on the bottom.',
    document: {
      style: 'menu',
      title: 'The Lantern & Lark — Lantern Night',
      body:
        '**Nine of the clock** — Feast!\n**Ten** — Carving of the Boar, by Captain R. Vane & his famous dagger\n**Half past eleven** — Lantern Handout in the common room (paint your name!)\n**Midnight** — Lighting & Release upon the roof, by the tower stair\nA toast by Master Corvin Ashgrove\n\n*Mind the outer stair — it is icy.*',
    },
  },
  {
    id: 'wage-note',
    name: 'Angry note about wages',
    icon: 'letter',
    short: 'From Captain Vane. Many underlinings.',
    description: 'Found in Corvin’s desk, crumpled and then smoothed out again, as if he enjoyed rereading it.',
    document: {
      style: 'letter',
      body:
        'Ashgrove —\n\nThree months I have guarded your wagons and your **wretched** potions. Three months you have docked my pay for "breakages". If my wages are short **one more time**, you will learn what a Vale soldier does with a cheat.\n\nPay me.',
      signature: '— R. Vane',
    },
  },
  {
    id: 'indenture',
    name: 'Sela’s indenture',
    icon: 'scroll',
    short: 'Apprenticeship contract. “Release refused.”',
    description: 'A Saltmere Guild indenture binding Sela Marrowind to Corvin for seven years. Four remain.',
    document: {
      style: 'scroll',
      body:
        'Sela Marrowind is bound as apprentice to Master Corvin Ashgrove for seven years, and may not marry, nor leave his service, without his written leave.\n\n*(across the bottom, in red ink, dated this week:)*\nRequest for early release — **REFUSED**. She is far too useful. — C.A.',
    },
  },
  {
    id: 'burned-letter',
    name: 'Half-burned letter',
    icon: 'letter',
    short: 'From the Rookery hearth. Partly legible.',
    description: 'A sheet of cheap paper, scorched to a curl, pulled from the hearth in Corvin’s room. The fire had nearly gone out when it was thrown in.',
    document: {
      style: 'letter',
      body:
        '…beg you, Master Ashgrove, I have nothing left to give. The **bell fund** is…\n…cannot be made good before the **Abbess** comes at the **Thaw**…\n…a little more time, in the Mother’s name…\n…your humble serv…',
    },
  },
  {
    id: 'strongbox',
    name: 'Iron strongbox',
    icon: 'box',
    short: 'Four rune dials. Locked.',
    description:
      'A squat iron strongbox under Corvin’s bed, too heavy to shake. Its lid has **four dials**, each turning through the runes for 0 to 9.',
    puzzle: 'p-strongbox',
    revealed: {
      description: 'The strongbox stands open. Inside: a few purses of coin, a bundle of letters, and a slim black ledger with an odd-looking title line.',
    },
  },
  /* ---------------- Chapter 2 ---------------- */
  {
    id: 'ledger',
    name: 'Black ledger',
    icon: 'ledger',
    short: 'From the strongbox. Written in cipher.',
    description:
      'A slim black ledger. Every entry is gibberish — letters scrambled into nonsense. The title line on the first page reads:\n\n**GHEWV GXH DW WKH WKDZ**',
    puzzle: 'p-ledger',
    revealed: {
      description: 'Decoded, the ledger is exactly what it looks like: a list of everyone Corvin was squeezing, and why.',
      document: {
        style: 'ledger',
        title: 'DEBTS DUE AT THE THAW',
        body:
          'S.M. — her little secret wedding. The Guild would adore to hear of it. 10 cr.\nF.P. — the same wedding. Bards pay in songs; this one pays in silver. 10 cr.\nY.V. — author of "The Grumpy Duke". 50 cr., or His Grace learns her name.\nD.I. — waters the festival ale. 5 cr. and cordial free forever.\nR.V. — deserted the Duke’s guard at Fallow Ford. Docked from his wages.\nB.T. — gambled away the temple **BELL FUND** at Saltmere dice. 30 cr. a month. Says he cannot pay. Then he may explain it to the Abbess at the Thaw.',
      },
    },
  },
  {
    id: 'lantern-roll',
    name: 'The lantern roll',
    icon: 'scroll',
    short: 'Who got a lantern — and whose was lit.',
    description:
      'Dagny wrote each guest’s name as she handed out lanterns at half past eleven. On the roof Sela ticked each name as she lit that lantern at the brazier. Wax drips and soot speckle the paper.',
    document: {
      style: 'ledger',
      title: 'Lanterns — handed out in this order',
      body:
        '1. Lady Y. Varrick (a swan?) ✓\n2. Capt. R. Vane ✓\n3. Fenwick Pell ✓ (tied his string to Sela’s, the soppy fool)\n4. Sela Marrowind ✓\n5. Br. Tamsin Hollowell\n6. Master C. Ashgrove ✓\n7. Dagny (me) ✓\n8. Reeve O. Fenn ✓\n\n*All lit and flown by midnight — 7 lanterns up!*',
    },
  },
  {
    id: 'footprints',
    name: 'Sketch of footprints',
    icon: 'footprint',
    short: 'Two trails in the snow from the outer stair.',
    description:
      'Your sketch of the yard: two trails of footprints — one small and neat, one large and wandering — lead from the foot of the roof’s **outer stair** straight across the yard to the **stable**. They are half-filled with snow, so they were made before the snow stopped around half past twelve. No trail leads from the inn’s back door.',
  },
  {
    id: 'poem',
    name: 'Love poem',
    icon: 'feather',
    short: 'Found in the hayloft. Very earnest.',
    description: 'A folded sheet tucked in the hay, with a dried violet pressed inside.',
    document: {
      style: 'note',
      body:
        'To my S.,\nwho married me in secret by the Hearth Mother’s candle,\nwho smells of sulphur and still I swoon —\ntonight, while the town watches the lanterns,\nlet us watch the hayloft rafters instead.\n\nForever your F.\n*(p.s. bring the good blanket)*',
    },
  },
  {
    id: 'songbook',
    name: 'Fenwick’s songbook',
    icon: 'music',
    short: 'Ballads, drinking songs, doodled hearts.',
    description: 'A battered songbook from Fenwick’s room. Every *S* is drawn with an extravagant loop. Several pages are just the letter S, surrounded by hearts.',
  },
  {
    id: 'sela-kit',
    name: 'Sela’s alchemy kit',
    icon: 'tray',
    short: 'Rows of jars. One is Grey Widow’s-cap.',
    description:
      'Sela’s travelling kit: forty labelled jars in a velvet tray. One is labelled **Grey Widow’s-cap**. Its wax seal is **unbroken** and grey with old dust.',
  },
  {
    id: 'tonic',
    name: 'Lady Ysolde’s sleeping tonic',
    icon: 'vial',
    short: 'A pretty pink bottle. Smells of flowers.',
    description: 'A rose-pink bottle labelled *Poppy & Lavender — three drops for sleep*. It smells like a garden and leaves no sediment. It is nearly full.',
  },
  {
    id: 'pamphlet',
    name: '“The Grumpy Duke”, issue 12',
    icon: 'note',
    short: 'A satirical pamphlet with handwritten edits.',
    description: 'A cheap pamphlet mocking Duke Aldous the Dour. This copy has corrections in elegant violet ink — the same ink as the letters on Lady Ysolde’s writing desk.',
    optional: true,
    document: {
      style: 'newspaper',
      title: 'THE GRUMPY DUKE — issue the twelfth',
      body:
        'His Grace was seen this week frowning at a sunrise for being "too cheerful". The sunrise has been fined. *(violet ink: "fined" → "exiled". funnier.)*',
    },
  },
  {
    id: 'gate-log',
    name: 'Gate watch log',
    icon: 'ledger',
    short: 'Signed every quarter hour.',
    description: 'The town gate’s watch log for Lantern Night, kept by the Reeve.',
    document: {
      style: 'log',
      body:
        '00:10 — Watch taken. Reeve O. Fenn, with Capt. R. Vane (volunteered).\n00:15 — All quiet. R.V. ✗\n00:30 — Snow stopped. R.V. ✗\n00:45 — All quiet. Captain sings badly. R.V. ✗\n01:00 — Bell rung at the inn! Both returned at a run.',
    },
  },
  {
    id: 'ale-cask',
    name: 'Chalk-marked ale cask',
    icon: 'cup',
    short: '“Festival blend: 1 part ale, 1 part well.”',
    description: 'A cask in the kitchen with a chalk note in Dagny’s hand: *Festival blend — 1 part ale, 1 part well. They never notice.*',
    optional: true,
  },
  {
    id: 'satchel-jar',
    name: 'Jar from a healer’s satchel',
    icon: 'mushroom',
    short: 'Grey Widow’s-cap. Nearly empty.',
    description:
      'From Brother Tamsin’s healer’s satchel: a small jar labelled **Grey Widow’s-cap — one pinch for sleep**. It is nearly empty. Fine grey powder has spilled inside the satchel and dusted a corner of the lining.',
  },
  {
    id: 'abbess-letter',
    name: 'Letter from the Mother Abbess',
    icon: 'letter',
    short: 'Tucked in the friar’s satchel.',
    description: 'A letter on good temple paper, sealed with the Hearth Mother’s flame.',
    document: {
      style: 'letter',
      body:
        'Dear Brother Tamsin,\n\nI shall arrive in Briarwick at the **Thaw** to bless the new bell — and to see the **bell fund** accounts, which I am sure are in perfect order.\n\nDo try to stop hiccuping during the blessing this year.',
      signature: '— Mother Wren, Abbess of the Hearth',
    },
  },
  /* ---------------- Chapter 3 ---------------- */
  {
    id: 'unlit-lantern',
    name: 'Crushed green lantern',
    icon: 'candle',
    short: 'Never lit. Found in the linen closet.',
    description:
      'A green paper lantern, crushed flat behind the folded sheets in the upstairs linen closet. Its wick is **white and unburnt** — it was never lit. Painted on the side in careful letters: **BR. TAMSIN**, with a little hand-drawn bell.',
  },
  {
    id: 'robe',
    name: 'Stained friar’s robe',
    icon: 'cloth',
    short: 'Stuffed at the bottom of the laundry.',
    description:
      'A brown friar’s robe balled up at the very bottom of the washhouse laundry basket. The right cuff is dusted and stained **blue-grey**, as if something powdery spilled over the wrist and then got wet.',
  },
  {
    id: 'hiccup-charm',
    name: 'Hiccup charm',
    icon: 'leaf',
    short: 'A pickled-onion amulet. Ew.',
    description: 'A small cloth bag on a string, containing — you sniff — a pickled onion and a scrap of prayer. A label reads *For the Brother’s nerves. Wear when lying is unavoidable. — the Abbess*.',
    optional: true,
  },
  /* ---------------- Bonus (d20 rewards) ---------------- */
  {
    id: 'bonus-recipe',
    name: 'Corvin’s cordial recipe',
    icon: 'scroll',
    short: 'Bonus: the famous plum cordial.',
    description: 'Tucked inside the Compendium’s cover: *Plums, honey, a cinnamon stick, and a secret ingredient (patience).* Apparently he could be sweet about something.',
    bonus: true,
  },
  {
    id: 'bonus-wish',
    name: 'Snagged lantern wish',
    icon: 'candle',
    short: 'Bonus: caught on the weathervane.',
    description: 'A lantern snagged on the weathervane. Its wish, in two different hands: *May we grow old arguing about the stars.* You both pretend not to be moved.',
    bonus: true,
  },
  {
    id: 'bonus-coin',
    name: 'Lucky dice',
    icon: 'card',
    short: 'Bonus: loaded? Definitely loaded.',
    description: 'A pair of bone dice found under a stall in the stable. Roll them three times: three sixes. Someone at Saltmere was cheating somebody.',
    bonus: true,
  },
];
