import type { Suspect } from '../../engine/types';

export const suspects: Suspect[] = [
  {
    id: 'odalys',
    name: 'Reeve Odalys Fenn',
    role: 'Town reeve (your client)',
    npc: true,
    tagline: 'Tired, honest, and out of time.',
    bio: 'Briarwick’s magistrate, tax-collector, and occasional goat-catcher. She has asked you to find the truth before the Duke’s inquisitor rides in at dawn and hangs whoever looks most guilty.',
    portrait: { skin: '#c68e62', hair: '#3b2a20', hairStyle: 'bob', outfit: '#3f5d4a', accent: '#d9b45a', hat: 'cap', expression: 'stern' },
    topics: [
      {
        id: 'account',
        label: 'What happened tonight?',
        lines: [
          'The bell rang just before one. I came running from the gate with Captain Vane and found Brother Tamsin in the Rookery doorway, white as milk, pointing at the Captain’s dagger in Corvin’s chest.',
          'The road’s snowed in. Nobody has left. At dawn the Duke’s inquisitor arrives, and he likes his cases *short*. He’ll see that dagger and hang Vane before breakfast.',
          ['lead', 'And you don’t think Vane did it.'],
          'I think I don’t know. That’s why I’m paying two famous adventurers in free cordial to find out.',
        ],
        grants: ['f-reeve-account', 'f-alarm'],
      },
      {
        id: 'cast',
        label: 'Who else is staying at the inn?',
        lines: [
          'Dagny Ironwell runs the place. Sela Marrowind was Corvin’s apprentice. Fenwick Pell sings for his supper, loudly. Lady Ysolde Varrick is a noblewoman who pretends to be on her way somewhere. Captain Vane guarded Corvin’s wagons. And Brother Tamsin is our friar — he blesses the lanterns every year.',
          'Every one of them had a grudge against Corvin. He was that sort of man: smiled at you, then sent you a bill for the smile.',
        ],
      },
      {
        id: 'gate',
        label: 'Where were you after midnight?',
        requires: 'chapter2',
        lines: [
          'At the gate. Captain Vane volunteered to stand watch with me from ten past twelve — said he needed air after the lanterns. He never left my side until we heard the bell. He sang the whole time. Badly.',
        ],
        grants: ['f-reeve-gate'],
      },
      {
        id: 'privy',
        label: 'Did anything odd happen before midnight?',
        requires: 'chapter3',
        lines: [
          'Odd… Mother’s mercy. Yes. At a quarter to twelve I nipped down to the privy at the end of the upstairs corridor. Nobody about. But as I passed the linen closet, I heard someone in there — **hiccuping**.',
          'I thought it was one of Dagny’s potboys sleeping off the ale. I didn’t want to embarrass the lad. I was back on the roof by ten to twelve — Dagny will tell you — and forgot all about it.',
          ['partner', 'Hiccuping. In the closet. Opposite Corvin’s room.'],
          'When you say it like that, it sounds a great deal less like a potboy.',
        ],
        grants: ['f-reeve-privy'],
      },
    ],
    presents: [
      { evidence: 'dagger', lines: ['Vane’s. Everyone knows that boar’s head. That’s exactly my problem.'] },
      { evidence: 'gate-log', lines: ['My log. Every quarter hour, with the Captain’s mark beside mine. He was with me from ten past twelve till the bell.'], grants: ['f-reeve-gate'] },
      { evidence: 'unlit-lantern', lines: ['The friar’s lantern? In the *linen closet*? Mother’s mercy… ask me again about before midnight.'] },
    ],
    shrug: ['I’m a reeve, not a scholar. What does it tell *you*?', 'Hm. Write it down; I’m sure it matters to someone.'],
  },
  {
    id: 'tamsin',
    name: 'Brother Tamsin Hollowell',
    role: 'Friar of the Hearth Mother',
    tagline: 'Round, kind, and found the body.',
    bio: 'Briarwick’s beloved friar: blesses the lanterns, mends broken arms, eats anything that isn’t nailed down. He discovered the body and raised the alarm. He has had the hiccups all night.',
    portrait: { skin: '#e8b48f', hair: '#8a6a4a', hairStyle: 'bald', outfit: '#6b4a2b', accent: '#8bbf6a', beard: true, expression: 'smile' },
    topics: [
      {
        id: 'found',
        label: 'You found the body?',
        lines: [
          'Mother keep him. Yes. I went up to bed, saw his door ajar, peeked in — and there he was, with that dreadful knife in him. I rang the bell at once! At *once*. *Hic.*',
          ['partner', 'Are you all right? You keep—'],
          'Hiccuping? Oh, I always do when I’m upset. Or nervous. The Abbess says it’s my conscience trying to get out. *Hic.* Pay it no mind.',
        ],
        grants: ['f-tamsin-found', 'f-tamsin-hiccups'],
      },
      {
        id: 'roof',
        label: 'Where were you at midnight?',
        lines: [
          'On the roof, of course! I climbed with everyone at twenty to twelve, lit my lantern, blessed the whole lot of them. A lovely green one, with a little bell on. *Hic.*',
        ],
        grants: ['f-tamsin-roof'],
      },
      {
        id: 'after',
        label: 'And after the lanterns?',
        lines: [
          'Scrubbing tankards with Dagny in the common room, from a quarter past twelve. Ask her! A friar who washes up — the Mother loves a useful man. Then up to bed at a quarter to one.',
        ],
        grants: ['f-tamsin-common'],
      },
      {
        id: 'corvin',
        label: 'What did you think of Corvin?',
        lines: [
          'A man of… complicated generosity. He gave the temple a new bell rope every Lantern Night. And then he reminded you about it every other night of the year. *Hic.*',
        ],
      },
      {
        id: 'satchel',
        label: 'What do you carry in your healer’s satchel?',
        requires: 'chapter2',
        lines: [
          'Bandages, salves, honey-drops, and a pinch of Grey Widow’s-cap for the sleepless. Every temple healer carries it. One pinch, mind! A spoonful would — well. *Hic.* Nobody would do that.',
        ],
        grants: ['f-tamsin-gwc'],
      },
      {
        id: 'wedding',
        label: 'Have you married anyone lately?',
        requires: { any: ['f-lovers', 'f-poem-fenwick'] },
        lines: [
          'Ah. You know. Yes — I married Sela and Fenwick a week ago, by candlelight. The Guild forbids it, but the Mother doesn’t. They’re so *happy*. Please don’t tell the Guild.',
        ],
      },
    ],
    presents: [
      { evidence: 'dagger', lines: ['Captain Vane’s! I saw it the moment I went in. The poor man has such a temper. *Hic.*'] },
      { evidence: 'satchel-jar', lines: ['For the sleepless! It was full this morning — I mean — I’ve been very generous with it lately. Lots of sleepless folk at a festival. *Hic. Hic.*'], grants: ['f-tamsin-gwc'] },
      {
        evidence: 'burned-letter',
        requires: { any: ['ledger-decoded', 'abbess-letter', 'f-letter-match'] },
        lines: [
          'I… *hic*. Oh, Mother forgive me. Yes, I wrote it. I lost the bell fund at dice in Saltmere — three years ago, one bad night. Corvin found out. He’s had thirty crowns a month from me since.',
          'But I never — I *couldn’t* — I was in the common room when he died, Dagny will tell you! *Hic.*',
        ],
        grants: ['f-tamsin-gambling'],
      },
      { evidence: 'burned-letter', lines: ['Plenty of people write letters to Corvin. Wrote. *Hic.* Poor fellow.'] },
      {
        evidence: 'ledger',
        requires: 'ledger-decoded',
        lines: ['“B.T.”… Well. There are lots of B.T.s. Barnaby Thatch. Bella Tuck. *Hic.* …No. No, it’s me. I lost the bell fund at dice, and Corvin bled me for it. But I didn’t kill him!'],
        grants: ['f-tamsin-gambling'],
      },
      { evidence: 'abbess-letter', lines: ['Mother Wren is a saint. A saint with an abacus. *Hic.*'] },
      {
        evidence: 'unlit-lantern',
        requires: 'f-tamsin-roof',
        lines: [
          '[long silence] …*Hic.*',
          'I may have — I stopped at the privy on the way up. Yes. The privy. Then I lit my lantern from someone else’s and — no. No, it’s right there, isn’t it. Unlit.',
          ['lead', 'Your lantern was never lit. It was crushed behind the sheets in the linen closet — right opposite Corvin’s door.'],
          'I— *hic*— I think I should like to sit down.',
        ],
        grants: ['f-roof-exposed'],
      },
      { evidence: 'unlit-lantern', lines: ['My lantern! How odd. *Hic.* I must have dropped it.'] },
      { evidence: 'robe', lines: ['Laundry is a private matter between a friar and the Mother. *Hic.* I spilled some… salve.'] },
      { evidence: 'decanter', lines: ['I wouldn’t know anything about his cordial. I’m more of an ale man. *Hic.*'] },
      { evidence: 'lantern-roll', requires: 'f-tamsin-roof', lines: ['Sela must have missed my tick in all the excitement. Easily done! *Hic.*'] },
    ],
    shrug: ['Bless you, child, but I don’t see what that has to do with anything. *Hic.*', 'The Mother sees all things, and she doesn’t see the point of that. *Hic.*'],
    silver: [
      'Between us? Corvin had a way of making a man feel… indebted. Deeply. Monthly. *Hic.*',
      'I was never so glad to see the lanterns as at midnight — the climb up the tower stair is murder on the knees. I mean — not *murder*. *Hic.*',
      'If I had done something terrible, I think I’d want to be the one who rang the bell. So someone would know I was sorry.',
    ],
  },
  {
    id: 'sela',
    name: 'Sela Marrowind',
    role: 'Corvin’s apprentice alchemist',
    tagline: 'Brilliant, singed, and furious.',
    bio: 'A half-elf alchemist with burn marks on her sleeves and a mind like a knife. Corvin held her indenture and refused to release her. Everyone heard them argue tonight.',
    portrait: { skin: '#d9a37a', hair: '#1f2a44', hairStyle: 'braid', outfit: '#4a6b8a', accent: '#e0a458', ears: 'pointed', glasses: true, extra: 'freckles', expression: 'worried' },
    topics: [
      {
        id: 'master',
        label: 'Tell us about your master.',
        lines: [
          'Corvin Ashgrove was the finest alchemist in the vale and the worst human being in it. He taught me everything and owned me for it.',
          'Every Lantern Night after the release he went down to his room alone and drank one glass of plum cordial to his dead wife. Same chair, same cup, same toast. Everyone knew. It was the only time he looked sad instead of smug.',
        ],
        grants: ['f-ritual'],
      },
      {
        id: 'argument',
        label: 'Your argument tonight',
        lines: [
          'You heard about that. Everyone heard about that. I asked him to release my indenture, early. He laughed and said I was “far too useful”.',
          ['partner', 'Useful enough to inherit his notes, now he’s dead?'],
          'If I wanted him dead I’d have used something *subtle*. You’d never have found it. …That came out wrong.',
        ],
        grants: ['f-quarrel-sela'],
      },
      {
        id: 'after',
        label: 'Where did you go after the lanterns?',
        lines: ['After the release I went straight to my room and slept. Alone. Obviously alone. Why would I not be alone?'],
        grants: ['f-sela-room'],
      },
      {
        id: 'strongbox',
        label: 'Did Corvin keep any secrets?',
        requires: 'chapter2',
        lines: [
          'Everyone’s but his own. He kept a black ledger of what he knew about people and how much they paid him to forget it. It’s in the iron strongbox under his bed.',
          'He set every lock he owned to the year Lirael died. Sentimental, for a monster.',
        ],
        grants: ['f-ledger-exists', 'f-lock-year'],
      },
      {
        id: 'cipher',
        label: 'How did Corvin write his ciphers?',
        requires: 'ledger',
        lines: [
          'A shift cipher — child’s play, but he loved it. He used to say, “Step back by my moons.” Count the moons on his seal and move every letter back that many places.',
        ],
        grants: ['f-cipher-moons'],
      },
    ],
    presents: [
      { evidence: 'decanter', lines: ['Give it here. [a drop of lye; the cordial turns slate-grey] Grey Widow’s-cap. A *lot* of it. Someone wanted to be very sure.'], grants: ['f-gwc-sela'] },
      { evidence: 'compendium', requires: 'f-blue-lips', lines: ['Blue-grey lips and a peaceful face? That’s Grey Widow’s-cap. Textbook. Literally, that textbook.'], grants: ['f-gwc-lips'] },
      { evidence: 'indenture', lines: ['“Far too useful.” I could have run away to the coast. People do. I did not need to poison anybody to get out of a contract.'] },
      {
        evidence: 'poem',
        lines: [
          '…Oh no. Oh, he wrote it *down*.',
          'Fine. Yes. Fenwick and I went down the outer stair at five past twelve and spent the rest of the night in the hayloft. We’re married. Brother Tamsin married us last week. The Guild forbids it and Corvin knew. Please don’t look at me like that, it’s very romantic and I’m very embarrassed.',
        ],
        grants: ['f-lovers'],
      },
      {
        evidence: 'footprints',
        lines: [
          'Small and neat, large and wandering. That’s us. Fenwick walks like a dropped puppet.',
          'Yes — we went down the outer stair to the hayloft at five past twelve and stayed until the bell. We’re married. Secretly. Brother Tamsin did the honours.',
        ],
        grants: ['f-lovers'],
      },
      { evidence: 'sela-kit', lines: ['My Grey Widow’s-cap? Look at the seal. Dust on it. I loathe that mushroom; it smells like wet socks.'] },
      { evidence: 'locket', lines: ['Lirael. She was kind. He was different, before.'] },
      { evidence: 'ledger', requires: 'ledger-decoded', lines: ['“S.M. — her little secret wedding.” Ten crowns a month to keep the Guild from finding out. I’d have paid it forever. Fenwick is worth ten crowns.'] },
    ],
    shrug: ['That is a thing. I am not sure why you are showing it to me.', 'Fascinating. Chemically inert. Next?'],
    silver: [
      'Master Corvin locked everything with the same number. The year he lost her. Ask Dagny; she knew Lirael too.',
      'Ask the Reeve where she went at a quarter to twelve. She came back up the tower stair red-faced and frowning, muttering about ghosts.',
      'Brother Tamsin married us. He is the kindest man in the vale. Please let it not be him.',
    ],
  },
  {
    id: 'fenwick',
    name: 'Fenwick Pell',
    role: 'Travelling bard',
    tagline: 'Six hats, one lute, no shame.',
    bio: 'A bard of the second rank and the first volume. He has been playing the Lantern & Lark every winter for five years and owes Corvin money, or possibly the other way round.',
    portrait: { skin: '#a8714a', hair: '#c9733a', hairStyle: 'wavy', outfit: '#8a3a6b', accent: '#f0c766', hat: 'beret', extra: 'earring', expression: 'smirk' },
    topics: [
      {
        id: 'who',
        label: 'Who are you, exactly?',
        lines: [
          'Fenwick Pell! Composer of *The Ballad of the Very Long Bridge*, all forty verses. You may applaud.',
          ['partner', 'We may not.'],
          'A critic! How refreshing.',
        ],
      },
      {
        id: 'toast',
        label: 'What happened at midnight?',
        lines: [
          'The lanterns rose, I played magnificently, and Corvin made a toast. “To Dagny’s cordial — I tasted it at twenty past eleven and it was perfect — and to my nightcap, waiting downstairs!” Then everyone drank. He looked as healthy as a horse. A smug horse.',
        ],
        grants: ['f-toast'],
      },
      {
        id: 'after',
        label: 'Where did you go after the lanterns?',
        lines: ['My room. Composing. Alone. Very, *very* alone. The muse is a jealous mistress, darling.'],
        grants: ['f-fenwick-room'],
      },
      {
        id: 'roof',
        label: 'Who did you see on the roof?',
        requires: 'chapter2',
        lines: [
          'Everyone, darling — I was facing the audience. Lady Ysolde spent the whole handout painting a swan that was obviously a duck, then climbed up with Dagny. The Captain held the great brass pole like a hero in a tapestry from twenty to twelve until he went off with the Reeve.',
        ],
        grants: ['f-ysolde-swan', 'f-roderick-pole'],
      },
    ],
    presents: [
      {
        evidence: 'poem',
        lines: [
          'Ah. My finest work. Please don’t read the postscript aloud.',
          '…All right. Sela and I went down the outer stair at five past twelve and spent the night in the hayloft. We were married a week ago — Brother Tamsin did it, by candlelight, with hiccups. The Guild would have her licence. Corvin knew.',
        ],
        grants: ['f-lovers'],
      },
      { evidence: 'songbook', lines: ['My life’s work. Mostly about her. Some about cheese.'] },
      { evidence: 'dagger', lines: ['Vane carved the boar with that at ten and then left it on the table like a centrepiece. I nearly used it to butter a roll.'], grants: ['f-dagger-table'] },
      { evidence: 'ledger', requires: 'ledger-decoded', lines: ['“F.P. — pays in silver.” Ten crowns a month for love. Cheapest thing I’ve ever bought.'] },
      { evidence: 'lantern-roll', lines: ['I counted the lanterns as they rose — it’s the bard in me. Seven. I thought there should have been eight, but I was busy being magnificent.'] },
    ],
    shrug: ['I could write a song about it. I won’t. But I could.', 'Darling, it’s gorgeous, but it isn’t *me*.'],
    silver: [
      'The friar? Lovely man. Tried to teach me a hymn once and hiccuped the whole chorus. He hiccups when he lies, you know. Or when he eats radishes.',
      'I counted the lanterns as they rose. Seven. I thought there’d be eight.',
      'Poison is a patient weapon. Whoever did this did their dirty work while the party was still going.',
    ],
  },
  {
    id: 'ysolde',
    name: 'Lady Ysolde Varrick',
    role: 'Noblewoman, “just passing through”',
    tagline: 'Sharp tongue, sharper pen.',
    bio: 'A noblewoman of the Varrick line who has been “just passing through” Briarwick for a fortnight. Her room is right next to the Rookery. She is unimpressed by everything, including murder.',
    portrait: { skin: '#f0cfb4', hair: '#e8d08a', hairStyle: 'long', outfit: '#5a2a6b', accent: '#b98ad8', hat: 'circlet', extra: 'pearls', expression: 'stern' },
    topics: [
      {
        id: 'who',
        label: 'Why are you in Briarwick?',
        lines: ['The air, darling. The quaintness. The opportunity to be the most interesting person in a room without trying. One must holiday somewhere.'],
      },
      {
        id: 'knew',
        label: 'Did you know Corvin?',
        lines: ['I had never laid eyes on Master Ashgrove before tonight. A dreadful little man with a dreadful little ring. Next question.'],
        grants: ['f-ysolde-stranger'],
      },
      {
        id: 'heard',
        label: 'Did you hear anything next door?',
        lines: [
          'These walls are made of gossip and old bread. Corvin stomped off the roof at about ten past twelve, and I went up to bed at twenty past. At about **twenty-five past** there was a heavy *thump* through the wall, as if someone had dropped a sack of flour. I assumed he’d had too much cordial.',
          'Then at about **ten to one** — water splashing, and a little gulping noise. I called out, “Who’s there?” Silence. A few minutes later that friar started ringing the bell like the world was ending.',
        ],
        grants: ['f-thump', 'f-splash', 'f-corvin-down'],
      },
      {
        id: 'roof',
        label: 'What did you see on the roof before midnight?',
        requires: 'chapter2',
        lines: [
          'I held the ladder with Dagny from the moment we climbed — twenty to twelve — until we came down at a quarter past. The apprentice never left the brazier, lighting everyone’s lanterns.',
          'The friar wasn’t with us when we climbed. He turned up just as the lighting began, about five to twelve — no lantern, red as a beet, sweating. In the *snow*.',
        ],
        grants: ['f-ysolde-ladder', 'f-sela-brazier', 'f-tamsin-late'],
      },
    ],
    presents: [
      { evidence: 'tonic', lines: ['Three drops and I sleep like a duchess. Poppy and lavender, darling — it’s pink, it smells of a garden. Hardly a murder weapon.'] },
      {
        evidence: 'pamphlet',
        lines: [
          '…Well. You *are* clever. Yes, I write *The Grumpy Duke*. And yes, I knew Corvin — he found out and charged me fifty crowns a month to keep my name from His Grace.',
          'I’d have paid him forever rather than poison anyone. Poison is so… unoriginal.',
        ],
        grants: ['f-ysolde-secret'],
      },
      {
        evidence: 'ledger',
        requires: 'ledger-decoded',
        lines: ['“Y.V. — author of The Grumpy Duke.” How vulgar of him to write it down. Yes, I lied: I knew him. He was bleeding me. But I was on that roof the whole time with half the town.'],
        grants: ['f-ysolde-secret'],
      },
      { evidence: 'dagger', lines: ['Dreadful. The captain used it on a boar and now this. Does nobody in this vale own two knives?'] },
    ],
    shrug: ['How *quaint*.', 'Darling, I am a noblewoman. I don’t know what that is and I refuse to learn.'],
    silver: [
      'I heard more than a thump, darling. Someone was in that room *after* he fell.',
      'That friar came up to the roof sweating in the snow. Who sweats in the snow?',
      'Somebody rinsed his cup. A murderer with good housekeeping. Look for a tidy soul with a guilty conscience.',
    ],
  },
  {
    id: 'dagny',
    name: 'Dagny Ironwell',
    role: 'Innkeeper of the Lantern & Lark',
    tagline: 'Runs the inn, the festival, and you.',
    bio: 'Built like a barrel and twice as sturdy, Dagny has run the Lantern & Lark for thirty years. She organised the feast, handed out the lanterns, and refilled Corvin’s decanter with her own hands.',
    portrait: { skin: '#e0a985', hair: '#b5452e', hairStyle: 'bun', outfit: '#7a5230', accent: '#f2c46b', expression: 'smile', extra: 'freckles' },
    topics: [
      {
        id: 'night',
        label: 'Tell us about tonight.',
        lines: [
          'Feast at nine, boar at ten, lanterns at half eleven, release at midnight. Same as every year. And every year Corvin goes down after the release and drinks one glass of plum cordial alone to his Lirael. Whole inn knows it.',
          'I refilled his decanter myself at **twenty past eleven**, while he was dressing. He tasted it in front of me, said “perfect”, stoppered it himself, and walked me down to the handout on his arm at half eleven. First nice thing he’s done in a decade.',
        ],
        grants: ['f-ritual', 'f-refill'],
      },
      {
        id: 'dagger',
        label: 'Captain Vane’s dagger',
        lines: [
          'He carved the boar with it at ten and left it on the feast table, greasy as you like. It was lying there in plain sight all through the handout. Gone by the time I cleared up after midnight. Anyone could have picked it up.',
        ],
        grants: ['f-dagger-table'],
      },
      {
        id: 'quarrels',
        label: 'Did anyone argue with Corvin tonight?',
        lines: [
          'Ha! At half nine Vane bellowed at him about wages in front of everyone. At half ten I heard Sela and Corvin going at it in the upstairs corridor — her begging to be let go, him laughing.',
        ],
        grants: ['f-quarrel-wages', 'f-quarrel-sela'],
      },
      {
        id: 'after',
        label: 'What happened after the release?',
        lines: [
          'Corvin went down at about twelve past twelve. Lady Ysolde, the friar and I came down at a quarter past. Her ladyship went to bed at twenty past. Brother Tamsin helped me scrub tankards until a quarter to one, then went up to bed. Next I knew, the bell was ringing.',
        ],
        grants: ['f-dagny-tamsin', 'f-corvin-down'],
      },
      {
        id: 'headcount',
        label: 'Who climbed to the roof, and when?',
        requires: 'chapter2',
        lines: [
          'I counted heads at the top of the tower stair at twenty to twelve — I always do, after the year the Miller fell asleep in the privy. Everyone was there. Except the friar.',
          'He came up puffing at about five to twelve. Said he’d “been to the privy”. Then her ladyship and I held the ladder till a quarter past.',
          'Nobody slipped off during my handout before that, either — a lantern for every hand, and I watched every hand. Only the friar took his and said “privy”, at twenty-five to.',
          'And after the lanterns the friar and I were in the common room, right under the guest corridor. It creaks like a ship’s deck. Her ladyship’s door shut at twenty past and not one board creaked after it, until the friar went up at a quarter to one.',
        ],
        grants: ['f-headcount', 'f-ysolde-ladder'],
      },
      {
        id: 'locks',
        label: 'Did you know Corvin’s wife?',
        requires: 'chapter2',
        lines: ['Lirael? Everyone loved Lirael. When she died he went sour, and he set every lock he owned to the year she passed. Morbid, if you ask me.'],
        grants: ['f-lock-year'],
      },
      {
        id: 'gap',
        label: 'When exactly did the friar go up to bed?',
        requires: { all: ['chapter3', 'f-tamsin-found'] },
        lines: [
          'A quarter to one, near enough — I’d just done the last tankard. And the bell rang at nearly one. That’s a long walk down one corridor.',
        ],
        grants: ['f-alarm-gap'],
      },
      {
        id: 'laundry',
        label: 'Anything strange around the inn since midnight?',
        requires: 'chapter3',
        lines: ['Strange? Someone stuffed something in my laundry basket after midnight. I hadn’t washed a thing. Folk are always hiding sins in my laundry.'],
      },
    ],
    presents: [
      { evidence: 'ale-cask', lines: ['…Lantern Night is long and my guests are short. Half ale, half well. Nobody’s noticed in eleven years. Corvin noticed.'], grants: ['f-dagny-secret'] },
      { evidence: 'lantern-roll', lines: ['My list! I write the names, Sela ticks them as she lights. Seven ticks… and the friar’s isn’t ticked. He came up late, without his lantern. Seven up, eight names — I thought he’d simply forgotten it, bless him.'], grants: ['f-headcount'] },
      { evidence: 'decanter', lines: ['That’s my cordial, and it was perfect at twenty past eleven! He tasted it himself. Whatever’s in there now, I didn’t put it there.'] },
      { evidence: 'dagger', lines: ['Vane’s carving knife. It sat on my feast table from ten o’clock on. Anyone could have walked off with it.'], grants: ['f-dagger-table'] },
      { evidence: 'ledger', requires: 'ledger-decoded', lines: ['“D.I. — waters the festival ale.” …Well, he wasn’t wrong.'], grants: ['f-dagny-secret'] },
      { evidence: 'robe', lines: ['That’s what was in my laundry! A friar’s robe, balled up like a guilty secret.'] },
    ],
    shrug: ['Is that going to help, or are you just showing me things?', 'Lovely. Put it back where you found it.'],
    silver: [
      'Corvin’s door has no lock, just a latch. He liked people to know he wasn’t afraid of them.',
      'I’d swear the friar had his lantern in his hand at the handout. Green one, with a bell. Where did it go?',
      'He went up at a quarter to one. The bell rang near one. That’s a long walk down one corridor.',
    ],
  },
  {
    id: 'roderick',
    name: 'Captain Roderick Vane',
    role: 'Sell-sword, Corvin’s guard',
    tagline: 'His dagger. His temper. His problem.',
    bio: 'A scarred, grey-bearded sell-sword who guarded Corvin’s potion wagons for three months and was paid for about two of them. It is his dagger in the victim’s chest.',
    portrait: { skin: '#b9825a', hair: '#7a7a7a', hairStyle: 'short', outfit: '#4a4a52', accent: '#a83a32', beard: true, extra: 'scar', expression: 'stern' },
    topics: [
      {
        id: 'dagger',
        label: 'It’s your dagger in his chest.',
        lines: [
          'I know. I left it on the feast table after the carving and forgot it. Ask anyone. If I wanted to kill a man I wouldn’t leave my own name on him.',
        ],
        grants: ['f-roderick-claim'],
      },
      {
        id: 'quarrel',
        label: 'You argued with Corvin.',
        lines: ['He docked my wages for “breakages”. I told him so. Loudly. At half nine, in front of everyone. Doesn’t make me a killer. Makes me underpaid.'],
        grants: ['f-quarrel-wages'],
      },
      {
        id: 'where',
        label: 'Where were you tonight?',
        lines: [
          'Roof, from twenty to twelve. Held the lantern pole — heavy thing, needs a soldier. At ten past twelve the Reeve and I went to stand the gate watch. Was there till the bell.',
          'Corvin’s toast at midnight? “Tasted it at twenty past eleven, perfect,” he says, raising his cup like a king. Last thing I heard him say.',
        ],
        grants: ['f-toast'],
      },
      {
        id: 'roof',
        label: 'Who else was on the roof?',
        requires: 'chapter2',
        lines: [
          'From the pole I could see everyone. The apprentice at the brazier, never left it. The bard, playing — never stopped, gods help us. Her ladyship and Dagny on the ladder.',
          'Dagny ran the whole thing: lanterns at half eleven, then bossing us all on the roof till a quarter past twelve. Never sat down once.',
        ],
        grants: ['f-sela-brazier', 'f-fenwick-lute', 'f-ysolde-ladder', 'f-dagny-busy'],
      },
    ],
    presents: [
      { evidence: 'wage-note', lines: ['I wrote it. I meant it. I didn’t kill him. If I had, I’d have been paid first.'] },
      {
        evidence: 'ledger',
        requires: 'ledger-decoded',
        lines: ['“Deserted at Fallow Ford.” …I carried my shield-brother home on my back with an arrow in him. Took nine days. The Duke calls that desertion. Corvin called it leverage.'],
        grants: ['f-roderick-secret'],
      },
      { evidence: 'gate-log', lines: ['There. Every quarter hour. My mark next to the Reeve’s.'] },
      { evidence: 'dagger', lines: ['It’s mine. And look at it — it’s *greasy*. That’s boar fat. It went from the carving board to him without so much as a wipe.'] },
    ],
    shrug: ['Hm.', 'No.', 'Is this a riddle? I don’t do riddles.'],
    silver: [
      'Soldiers know a stab wound that doesn’t bleed. That man was dead before the knife went in.',
      'From the pole you see the whole roof. The friar wasn’t with us at the start. Came up late. Thought nothing of it.',
      'Whoever framed me watched me leave that dagger on the table. They were at the feast. They knew me.',
    ],
  },
];
