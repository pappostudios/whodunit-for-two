import type { Location } from '../../engine/types';

export const locations: Location[] = [
  {
    id: 'common-room',
    name: 'The Common Room',
    short: 'Where the feast was. Still warm.',
    scene: 'tavern',
    description:
      'Low beams hung with dried hops, a fire burning down to embers, and the wreckage of a magnificent feast. Paper-lantern scraps and paint pots litter a side table. Two staircases lead up: the **main stair** to the guest corridor, and the narrow **tower stair** that climbs straight to the festival roof.',
    spots: [
      {
        id: 'cr-feast',
        label: 'The feast table',
        text:
          'The carcass of a roast boar, picked nearly clean. Beside the carving board, in the congealed grease, is a perfectly clean **dagger-shaped outline** — something lay there for hours and was taken away.',
        grants: ['f-dagger-table'],
      },
      {
        id: 'cr-notice',
        label: 'The notice by the bar',
        text: 'A hand-lettered programme for the evening is pinned up beside the taps. You take it down.',
        grants: ['feast-program'],
      },
      {
        id: 'cr-paint',
        label: 'The lantern-painting table',
        text:
          'Pots of paint, brushes, scraps of coloured paper. On the tablecloth someone has practised their lettering: a little **bell**, a wobbly **swan** (or duck), a heart with an S inside it, and a very rude drawing of a duke.',
        check: {
          skill: 'Investigation',
          dc: 12,
          success: 'You notice the bell doodle has the same careful brushwork as the temple’s prayer cards. Some pious hand painted here.',
          failure: 'You get green paint on your sleeve. {partner} pretends not to notice. {partner} absolutely noticed.',
        },
      },
      {
        id: 'cr-stairs',
        label: 'The two staircases',
        text:
          'You climb both to be sure. The **tower stair** goes from the common room straight up to the roof — no doors on the way. The **main stair** is the only way to the upstairs corridor and the guest rooms. To get from the roof to Corvin’s room, you would have to come all the way back down through the common room.',
        grants: ['f-stairs'],
      },
      {
        id: 'cr-hearth',
        label: 'The great hearth',
        text: 'A cat the size of a footstool is asleep on the warm hearthstones. It opens one eye at you, judges you, and closes it again.',
        check: {
          skill: 'Persuasion',
          dc: 14,
          success: 'The cat permits a scratch behind the ears. You feel chosen.',
          failure: 'The cat leaves. With dignity. You do not have any.',
        },
      },
    ],
  },
  {
    id: 'rookery',
    name: 'The Rookery',
    short: 'Corvin’s room. The scene of the crime.',
    scene: 'study',
    description:
      'The inn’s best room, which Corvin has rented every Lantern Night for twenty years. Bookshelves, a writing desk, a washstand, a dying fire — and, in the armchair by the window, Master Corvin Ashgrove, who will never finish his nightcap. The door has a simple **latch**; no lock.',
    spots: [
      {
        id: 'rk-body',
        label: 'Corvin’s body',
        text:
          'He sits slumped in the armchair as if dozing, a boar-hilted dagger standing out of his chest. And yet — there is hardly any blood. A stab to the heart should have soaked his shirt; this barely stained it. His **lips and fingertips are blue-grey**. On his right hand, a heavy signet ring; around his neck, a silver locket. You take both, gently.',
        grants: ['f-little-blood', 'f-blue-lips', 'dagger', 'seal-ring', 'locket'],
      },
      {
        id: 'rk-washstand',
        label: 'The washstand',
        text:
          'A silver cup sits **upside-down** to drain, freshly rinsed. The water in the basin beneath has a faint **blue-grey** tinge. You take the cup and bottle a sample of the water.',
        grants: ['cup', 'basin'],
      },
      {
        id: 'rk-sidetable',
        label: 'The side table',
        text: 'A crystal decanter of plum cordial, half full, its stopper beside it. When you lift it, a fine **grey sediment** swirls up from the bottom.',
        grants: ['decanter'],
      },
      {
        id: 'rk-desk',
        label: 'The writing desk',
        text: 'Ink, sealing wax, a stack of very polite letters demanding money. Two papers stand out: an angry note from Captain Vane, and Sela’s apprenticeship indenture with “REFUSED” scrawled across it in red.',
        grants: ['wage-note', 'indenture'],
      },
      {
        id: 'rk-shelf',
        label: 'The bookshelf',
        text: 'Alchemy, herb-lore, and a suspicious number of books on etiquette. One fat herbal has a dog-eared page.',
        grants: ['compendium', 'f-gwc-fast'],
        check: {
          skill: 'Arcana',
          dc: 12,
          success: 'Behind the herbal you find a folded recipe card. Even blackmailers have hobbies.',
          failure: 'You sneeze. Twenty years of dust agrees with you.',
          grantsOnSuccess: ['bonus-recipe'],
        },
      },
      {
        id: 'rk-hearth',
        label: 'The fireplace',
        text: 'The fire is almost out. Someone threw paper onto it late — when it was too weak to finish the job. You fish out a half-burned letter.',
        grants: ['burned-letter'],
      },
      {
        id: 'rk-bed',
        label: 'Under the bed',
        text: 'A squat iron strongbox, far too heavy to carry off, with four rune dials on the lid.',
        grants: ['strongbox'],
      },
      {
        id: 'rk-compare',
        label: 'Compare the body with the Compendium',
        requires: 'compendium',
        text: '{lead} reads the dog-eared page aloud while {partner} checks the body. Blue-grey lips: yes. A quiet death in a chair, like falling asleep: yes. It is a match for **Grey Widow’s-cap**.',
        grants: ['f-gwc-lips'],
      },
      {
        id: 'rk-door',
        label: 'The door',
        text: 'Just a wooden latch — no lock, no bolt. Anyone in the corridor could walk in while Corvin was out.',
        grants: ['f-latch'],
      },
    ],
  },
  {
    id: 'corridor',
    name: 'Upstairs Corridor',
    short: 'Guest rooms, a linen closet, a privy.',
    scene: 'cellar',
    description:
      'A long, creaky corridor lit by rushlights. Doors on both sides: the **Rookery** (Corvin), then **Lady Ysolde’s** room right next door, then the others. Opposite the Rookery is a tall **linen closet**. At the far end, the privy.',
    spots: [
      {
        id: 'co-closet',
        label: 'The linen closet',
        text: 'Shelves of folded sheets and towels, smelling of lavender. Neat as a temple. Nothing obviously amiss.',
      },
      {
        id: 'co-closet-deep',
        label: 'Search behind the sheets',
        requires: { all: ['chapter3', { any: ['f-reeve-privy', 'lantern-roll', 'f-headcount'] }] },
        text:
          'This time you pull out every stack. Behind the bottom shelf, crushed flat, is a **green paper lantern**. Its wick is white and unburnt. On the side, in careful letters: **BR. TAMSIN**, and a little painted bell.',
        grants: ['unlit-lantern'],
      },
      {
        id: 'co-privy',
        label: 'The privy',
        text: 'It is a privy. It has a view of the stable roof, and a small sign: *PLEASE DO NOT SING IN HERE. — D.*',
        check: {
          skill: 'Perception',
          dc: 10,
          success: 'From the privy window you can see the stable and the yard. Two trails of footprints cross it from the foot of the roof’s outer stair.',
          failure: 'You learn nothing, except that the window sticks.',
        },
      },
      {
        id: 'co-rooms',
        label: 'Listen at the doors',
        text: 'Lady Ysolde’s door is so close to the Rookery’s that you can hear her humming through the wall. The walls in this inn are, as Dagny says, “cosy”.',
      },
    ],
  },
  {
    id: 'roof',
    name: 'The Festival Roof',
    short: 'Where the lanterns flew.',
    scene: 'tower',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description:
      'A flat roof with a low parapet, dusted with snow and soot. A cold iron brazier, a long brass lantern pole, a weathervane shaped like a lark. On the yard side, an icy **outer stair** zig-zags down to the stable.',
    spots: [
      {
        id: 'rf-brazier',
        label: 'The lighting brazier',
        text: 'Beside the cold brazier, weighed down with a stone, is Dagny’s list of lanterns — with Sela’s soot-smudged ticks beside each one she lit.',
        grants: ['lantern-roll'],
      },
      {
        id: 'rf-stair',
        label: 'The outer stair',
        text: 'You lean over the parapet. From the foot of the outer stair, two trails of footprints run across the snowy yard to the stable. You sketch them.',
        grants: ['footprints'],
      },
      {
        id: 'rf-pole',
        label: 'The lantern pole',
        text: 'A brass pole as long as a cart, used to lift lanterns clear of the parapet. You try to lift it together and only just manage. Captain Vane apparently held it one-handed while eating a pie.',
      },
      {
        id: 'rf-vane',
        label: 'The weathervane',
        text: 'The lark weathervane creaks in the wind. Something papery flutters from its tail.',
        check: {
          skill: 'Perception',
          dc: 13,
          success: 'You reach out — {lead} holding {partner}’s belt — and free a snagged lantern with a wish written inside.',
          failure: 'It flutters out of reach. {partner} says it was probably a shopping list. It was not a shopping list.',
          grantsOnSuccess: ['bonus-wish'],
        },
      },
    ],
  },
  {
    id: 'stable',
    name: 'Stable & Hayloft',
    short: 'Across the snowy yard.',
    scene: 'stable',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description: 'Warm, dark and smelling of horse. A ladder leads up to the hayloft. The snowy yard outside is criss-crossed with tracks.',
    spots: [
      {
        id: 'st-yard',
        label: 'The snowy yard',
        text: 'Two trails — small and neat, large and wandering — run from the foot of the roof’s outer stair straight to the stable door, half-filled with fresh snow. None come from the inn’s back door. You sketch them.',
        grants: ['footprints'],
      },
      {
        id: 'st-loft',
        label: 'The hayloft',
        text: 'Someone has made a nest up here: a good wool blanket, two cups, a candle stub, and a blue hair ribbon. Tucked in the hay, a folded sheet of paper.',
        grants: ['poem'],
      },
      {
        id: 'st-stalls',
        label: 'The horse stalls',
        text: 'Three sleepy horses, one goat who believes she is a horse.',
        check: {
          skill: 'Survival',
          dc: 11,
          success: 'The goat is chewing something hard. You trade her an apple for it: a pair of bone dice.',
          failure: 'The goat eats your glove. Diplomatic relations are severed.',
          grantsOnSuccess: ['bonus-coin'],
        },
      },
    ],
  },
  {
    id: 'kitchen',
    name: 'Kitchen & Washhouse',
    short: 'Dagny’s domain.',
    scene: 'cellar',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description: 'Copper pans, a barrel of plum cordial, ale casks, and through a low door the steamy washhouse with its great laundry basket.',
    spots: [
      {
        id: 'kt-barrel',
        label: 'The cordial barrel',
        text: 'Dagny’s plum cordial barrel. Half the inn drank from it tonight and nobody else so much as yawned. Whatever killed Corvin went into *his* decanter, not the barrel.',
      },
      {
        id: 'kt-casks',
        label: 'The ale casks',
        text: 'One cask carries a chalk note in Dagny’s hand.',
        grants: ['ale-cask'],
      },
      {
        id: 'kt-laundry',
        label: 'The laundry basket',
        text: 'A mountain of feast napkins and gravy-stained tablecloths. Dagny will be scrubbing till spring.',
      },
      {
        id: 'kt-laundry-deep',
        label: 'Dig to the bottom of the laundry',
        requires: 'chapter3',
        text: 'Under the napkins, balled up tight at the very bottom: a brown friar’s robe. The right cuff is stained **blue-grey**.',
        grants: ['robe'],
      },
    ],
  },
  {
    id: 'guest-wing',
    name: 'The Guest Rooms',
    short: 'Everyone’s belongings.',
    scene: 'tavern',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description: 'With the Reeve’s permission (and everyone’s loud objections) you search the guests’ rooms.',
    spots: [
      {
        id: 'gw-sela',
        label: 'Sela’s room',
        text: 'Books, burns on the table, and a velvet tray of alchemical jars. The bed has not been slept in.',
        grants: ['sela-kit', 'f-sela-seal'],
      },
      {
        id: 'gw-fenwick',
        label: 'Fenwick’s room',
        text: 'A lute case, six hats, and a songbook full of extravagant handwriting. The bed has not been slept in either.',
        grants: ['songbook'],
      },
      {
        id: 'gw-ysolde',
        label: 'Lady Ysolde’s room',
        text: 'Silk, perfume, a writing desk with violet ink, and a pretty pink bottle on the nightstand. A pamphlet peeks from under the blotter.',
        grants: ['tonic', 'pamphlet'],
        check: {
          skill: 'Insight',
          dc: 12,
          success: 'The pamphlet’s corrections and Ysolde’s letters share one hand. She’s not a reader of the Grumpy Duke — she’s its author.',
          failure: 'You admire the perfume bottles for too long. {partner} sprays you. You smell like a duchess.',
        },
      },
      {
        id: 'gw-roderick',
        label: 'Captain Vane’s room',
        text: 'Soldier-neat. An empty dagger sheath lies on the bed, and a pie crust on the windowsill.',
      },
      {
        id: 'gw-tamsin',
        label: 'Brother Tamsin’s cell',
        text: 'A narrow room with a prayer mat, a jar of pickled onions, and a healer’s satchel. Inside the satchel: bandages, salves, a small jar that is nearly empty, and a letter on temple paper.',
        grants: ['satchel-jar', 'abbess-letter', 'hiccup-charm'],
      },
    ],
  },
  {
    id: 'gatehouse',
    name: 'The Town Gate',
    short: 'Where the watch was kept.',
    scene: 'street',
    requires: 'chapter2',
    lockedText: 'Opens in chapter 2',
    description: 'A squat gatehouse at the end of Briarwick’s single street, with a brazier and a stool worn smooth by generations of bored watchmen.',
    spots: [
      {
        id: 'gh-log',
        label: 'The watch log',
        text: 'The Reeve’s watch log for the night, signed every quarter hour.',
        grants: ['gate-log'],
      },
      {
        id: 'gh-brazier',
        label: 'The gate brazier',
        text: 'Still warm. Someone has carved *R.V. WAS BORED HERE* into the stool. Recently.',
      },
    ],
  },
];
