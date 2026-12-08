import type { Suspect } from '../../engine/types';

export const suspects: Suspect[] = [
  /* ================= NPC: the Inspector ================= */
  {
    id: 'quill',
    name: 'Inspector Mabel Quill',
    role: 'Detective Inspector, off duty (your client)',
    npc: true,
    tagline: 'One ankle in plaster. Both eyes open.',
    bio: 'A detective inspector of thirty years’ standing, on her way to the seaside to rest a broken ankle. She is in a wheelchair, in a temper, and in charge. She has read about you two in the Sunday papers and has decided you will do.',
    portrait: { skin: '#e9c4a4', hair: '#9a9a9a', hairStyle: 'bun', outfit: '#2f3a4a', accent: '#c9a227', hat: 'cloche', glasses: true, expression: 'stern' },
    topics: [
      {
        id: 'account',
        label: 'What happened tonight?',
        lines: [
          'At half past midnight Miss Ashby, the dead man’s secretary, knocked on B4 with his letters. The door swung open. She screamed. It was a very good scream; I heard it over my novel.',
          'Augustus Crane. Impresario, songwriter, newspaper columnist and, by general agreement, a pig in a dinner jacket. Struck down at his own desk.',
          ['lead', 'And the train?'],
          'Will not stop. The Meridian stops for nothing between Halloway and Port Celeste, and we arrive at twenty to seven. So the killer is aboard, and so are we, and I’m on wheels. That’s where you two come in. I read the papers. Don’t let it go to your heads.',
        ],
        grants: ['f-quill-account', 'f-found'],
      },
      {
        id: 'aboard',
        label: 'Who’s aboard?',
        lines: [
          'Six who matter. **Teddy Marchetti**, the lounge pianist — funniest man on the train, and he knows it. **Vivian Lark**, film star, recently ex-. **Colonel Hugo Pembrook**, retired, walrus. **Penelope Ashby**, the secretary. **Lionel Crane**, nephew and heir, professional idler. And **Dr Felix Brandt**, a physician on his way to a conference.',
          'I notice clothes; it’s a professional disease. At dinner the Colonel and the nephew wore black tails, the doctor wore tweed as a moral position, Finch and the steward wear Meridian plum. And Mr Marchetti wore the only **white dinner jacket** on this train. He’s very proud of it.',
        ],
        grants: ['f-dress'],
      },
      {
        id: 'dinner',
        label: 'What happened at dinner?',
        lines: [
          'Theatre. Crane stood up at ten o’clock and announced he had sold *his* song, “Moonlight on the Meridian”, to Silver Screen Studios for fifty thousand dollars. Then he announced Miss Lark would not be starring in the picture.',
          'Miss Lark threw her gin at him and said “I could kill you!” in a voice that reached the back row. The Colonel said someone ought to shoot the fellow. The nephew asked for money and was laughed at. The secretary said nothing at all, very loudly. The doctor left before the pudding.',
          ['partner', 'And the pianist?'],
          'Went as white as his jacket. Then made a joke about it. He always makes a joke about it.',
        ],
        grants: ['f-dinner'],
      },
      {
        id: 'heir',
        label: 'Who inherits?',
        lines: ['The nephew, Lionel. Crane said so at dinner — “and he’ll drink it in a year.” He also said Lionel owed him three thousand dollars, which rather took the shine off the soup.'],
        grants: ['f-lionel-heir'],
      },
      {
        id: 'stop',
        label: 'Couldn’t we just stop the train?',
        lines: ['I asked. Finch nearly fainted. The Meridian has stopped unscheduled exactly once, in 1911, for an archbishop. Mr Crane is not an archbishop. He would have hated that.'],
      },
      {
        id: 'searched',
        label: 'Has anyone searched the train for the weapon?',
        requires: 'chapter2',
        lines: [
          'Finch and the steward have turned out every car, every bin, every bunk and one very cross crate of lobsters. Nothing heavy and rounded unaccounted for anywhere aboard. Whatever hit him isn’t on this train any more.',
          ['lead', 'Then it left by the window.'],
          'You said it, not me. I’m merely sitting here, looking pleased.',
        ],
        grants: ['f-no-weapon'],
      },
      {
        id: 'herself',
        label: 'Where were you during the Moonlight Hour, Inspector?',
        requires: 'chapter3',
        lines: ['In A6 with my ankle on three pillows and a detective novel. I guessed the murderer by page forty. I always do. It’s a curse. Now go and guess this one for me.'],
      },
    ],
    presents: [
      { evidence: 'ticket-log', lines: ['Finch would log the Second Coming and note that it was four minutes late. Useful man. Read every line.'] },
      { evidence: 'revolver', lines: ['Six live rounds and a smell of gun oil. Nobody fired that tonight. The Colonel just enjoys being suspected; it’s the most attention he’s had since 1902.'] },
      { evidence: 'scarf', lines: ['Lilac, violets, V.L. Subtle as a brass band. Ask Miss Lark where she left it — and when.'] },
      { evidence: 'cocoa-tray', lines: ['Full, cold and never touched. A man who orders cocoa “at midnight sharp” and then doesn’t open the door is either asleep or dead. He wasn’t asleep.'] },
      {
        evidence: 'lyre-case',
        requires: 'chapter2',
        lines: ['Eight pounds of bronze on a round base, and it isn’t on this train — Finch and the steward have turned the whole thing out. Whatever went out of that window went out for good.'],
        grants: ['f-no-weapon'],
      },
      { evidence: 'lyre-case', lines: ['An empty case with a brass plaque. Find out what lived in it.'] },
      { evidence: 'contract', lines: ['Fifty thousand dollars and a clause about rival claims. Somebody on this train could have cost him every cent by opening their mouth. Find out who.'] },
      { evidence: 'pianola-roll', lines: ['A piano that plays itself. Well, well. And here was I thinking the music had the best alibi on the train.'] },
      { evidence: 'cuffs', lines: ['Soot doesn’t jump. It has to be gone and got. Where did these cuffs go during the tunnel?'] },
    ],
    shrug: ['Interesting. To someone. Tell me why it’s interesting to you.', 'I’ve seen a lot of things in thirty years. That is one of them.'],
  },

  /* ================= NPC: the Conductor ================= */
  {
    id: 'finch',
    name: 'Conductor Obadiah Finch',
    role: 'Conductor of the Meridian Express',
    npc: true,
    tagline: 'Fussy, punctual, and devoted to his train.',
    bio: 'Thirty-one years on the Meridian and never once late, except in 1911 (the archbishop). He knows every hinge, every timetable card and every passenger’s shoe size. A murder on his train is a personal insult.',
    portrait: { skin: '#d8a27a', hair: '#e2e2e2', hairStyle: 'short', outfit: '#2a3f6b', accent: '#d4af37', hat: 'cap', mustache: true, expression: 'worried' },
    topics: [
      {
        id: 'train',
        label: 'Tell us about your train.',
        lines: [
          'With pleasure! Front to back: the **Baggage Car**, **Sleeping Car A**, **Sleeping Car B**, the **Dining Car** with the galley at its front end, the **Lounge Car**, and the **Observation Car** at the tail. To go from the lounge to Car B you pass forward through the Dining Car. From the Observation Car the only way forward is down the whole lounge aisle, past the armchairs.',
          'And the lounge piano, I’ll have you know, is a genuine Halloway Grand **pianola**. Load a roll, push the lever, and it plays itself — flawlessly — on nights with no pianist. Mr Marchetti calls it “the competition”. He won’t let anybody touch it.',
        ],
        grants: ['f-layout', 'f-pianola'],
      },
      {
        id: 'crane',
        label: 'When did you last see Mr Crane alive?',
        lines: [
          'At **23:48**, in B4. He’d refused to let me punch his ticket at a quarter to ten — shut the door on my hat — then at 23:47 he rang to complain the heating was “arctic”. I punched his ticket at last. He was alive, rude, and wanted cocoa “at midnight SHARP”. I passed it to Benny.',
          'Earlier, at twenty-five past eleven, I saw Miss Lark come out of B4 in tears. Not my business. I logged it anyway. Here — you’d better have my log.',
        ],
        grants: ['f-punched', 'ticket-log', 'f-finch-vivian'],
      },
      {
        id: 'tunnel',
        label: 'What’s the Grenmoor Tunnel like?',
        lines: [
          'Six minutes of the loudest dark in the country. You can’t hear yourself think. And if some fool opens a window in there, the soot pours in like a coalman’s sneeze — black, oily, gets into everything. Nowhere else on the line does that. It’s on the timetable card in capital letters.',
        ],
        grants: ['f-tunnel-soot'],
      },
      {
        id: 'cara',
        label: 'Where were you during the tunnel?',
        requires: 'chapter2',
        lines: [
          'Car A, turning down beds, from 23:49 until five past twelve. Before that, after my rounds in Car B, I was in Car A too — apart from my trip to B4 at 23:48. Miss Ashby went past me towards the Baggage Car at twenty to twelve — said she’d left her spectacles in her trunk. Young Mr Crane at a quarter to — “cigarettes from my valise”.',
          'Nobody came back past me from the baggage end until **five past twelve**, when the pair of them came back together, not speaking, both very pink. I assumed romance. Now I assume nothing.',
        ],
        grants: ['f-finch-car-a'],
      },
      {
        id: 'typewriter',
        label: 'Did you hear anything from B5?',
        requires: 'chapter2',
        lines: ['Miss Ashby’s typewriter, clattering away after dinner like a hailstorm. It stopped at about **twenty to twelve**. I noticed the silence. In thirty-one years you notice silences.'],
        grants: ['f-typewriter-quiet'],
      },
      {
        id: 'code',
        label: 'Can you read this telegram?',
        requires: 'telegram',
        lines: [
          'Ah, that’s our own Meridian Line telegraphic code — one word for a whole phrase, very economical. I can’t decode it for you; railway servants mustn’t read passengers’ wires. But I can give you the passenger card. What you do with it is your affair.',
        ],
        grants: ['codebook'],
      },
      {
        id: 'pianola',
        label: 'How exactly does the pianola work?',
        requires: 'chapter3',
        lines: [
          'Slide the roll in behind the little panel, push the brass lever under the keyboard, and off it goes — every note perfect. Afterwards you have to rewind the roll by hand, which Benny always does crooked.',
          'We keep one roll of “Moonlight on the Meridian” aboard because everybody asks for it. Lives in the piano bench. Eleven minutes, the long arrangement, all the trimmings.',
        ],
        grants: ['f-pianola-how'],
      },
    ],
    presents: [
      {
        evidence: 'soot',
        requires: 'timetable',
        lines: ['Grenmoor soot. I’d know it anywhere — it’s ruined three of my uniforms. So that window was opened inside the tunnel. Twenty-three fifty-two to twenty-three fifty-eight, as the card says. Not a minute either side.'],
        grants: ['f-tunnel-soot', 'f-tod-tunnel'],
      },
      { evidence: 'soot', lines: ['Grenmoor soot, without a doubt. That only comes in if a window is opened in the tunnel. Check the timetable card for when we’re in it.'], grants: ['f-tunnel-soot'] },
      { evidence: 'ticket', lines: ['My crescent punch. Applied at 23:48, in person, to a living, complaining Mr Crane.'], grants: ['f-punched'] },
      { evidence: 'scarf', lines: ['Miss Lark’s. She came out of B4 at twenty-five past eleven without it, crying fit to flood Car B.'], grants: ['f-finch-vivian'] },
      { evidence: 'cocoa-tray', lines: ['Benny took it at midnight on the dot. Mr Crane didn’t answer. Benny left it rather than knock twice — Mr Crane once threw a shoe at him for knocking twice.'], grants: ['f-cocoa-cold'] },
      { evidence: 'telegram', lines: ['Meridian code. I may not read it, sir, madam. But here is the passenger card. I am looking out of the window now. Very interesting window.'], grants: ['codebook'] },
      { evidence: 'timetable', lines: ['Accurate to the minute. I set it myself. We were in the Grenmoor at 23:52 and out at 23:58 tonight, as on every night.'] },
      { evidence: 'pianola-roll', lines: ['That’s the Lyric Rolls “Moonlight”. Lives in the piano bench. And — oh dear. It’s been played and rewound tonight. On a night with a pianist.'], grants: ['f-pianola-how'] },
      { evidence: 'bar-chits', lines: ['The honour bar. Our passengers are very honourable. Mostly. The Colonel signs for doubles and writes “single”.'] },
    ],
    shrug: ['Not railway property, I’m afraid. I can’t help you with that.', 'Hm. Not in the regulations.'],
  },

  /* ================= NPC: the Steward ================= */
  {
    id: 'benny',
    name: 'Benny Okafor',
    role: 'Dining car steward',
    npc: true,
    requires: 'chapter2',
    tagline: 'Saw everything. Through a hatch.',
    bio: 'The Meridian’s steward: plum mess-jacket, spotless galley, a memory for every order since 1919. He brought the cocoa that was never drunk.',
    portrait: { skin: '#7a4a2e', hair: '#1e1a18', hairStyle: 'short', outfit: '#6b2a4a', accent: '#f0e6d0', expression: 'smile' },
    topics: [
      {
        id: 'cocoa',
        label: 'Tell us about the midnight cocoa.',
        lines: [
          'Mr Crane wanted it at midnight sharp, so midnight sharp he got it. I knocked at twelve on the dot. Nothing. I didn’t knock twice — he once threw a shoe at me for knocking twice. I left the tray at the door and went back to my galley.',
          'If I’d knocked twice… no. Dr Brandt says it was already too late by then.',
        ],
        grants: ['f-cocoa-cold'],
      },
      {
        id: 'closing',
        label: 'When did the Dining Car close?',
        lines: ['Half past eleven, sharp, like the menu says. Mr Lionel was the last — three brandies, “put it on Uncle”. I shooed him out at half past and he went forward, towards the sleepers. After that the Dining Car was empty and I was in my galley with the cocoa pan.'],
        grants: ['f-benny-closed'],
      },
      {
        id: 'searched',
        label: 'Did you find anything when you searched the train?',
        lines: ['A lost glove, two hairpins, a ventriloquist’s dummy nobody will own up to, and one escaped lobster. No statue, no club, nothing heavy. Whatever it was, it’s not aboard.'],
        grants: ['f-no-weapon'],
      },
      {
        id: 'years',
        label: 'How long have you worked the Meridian?',
        lines: ['Since 1919. I’ve served soup to two prime ministers, a lion tamer and a man who claimed to be the Tsar. The Tsar tipped best.'],
      },
      {
        id: 'hatch',
        label: 'Did anyone pass your hatch during the Moonlight Hour?',
        requires: 'chapter3',
        lines: [
          'Now you ask — the doctor in his tweed, going back towards the lounge at twenty-five to, and forward again after ten past. And once more, about nine minutes to midnight, just before the tunnel: someone quick, heading **forward**, towards Car B. I only see the middle of people through that hatch. I never saw them come back — by two minutes to I had my back to the hatch, pouring cocoa.',
          ['lead', 'What did you see?'],
          'A **white dinner jacket**. White cuffs. Moving fast. I thought — well, I didn’t think. I had cocoa on.',
        ],
        grants: ['f-white-jacket'],
      },
    ],
    presents: [
      { evidence: 'menu', lines: ['“Closes at 23:30 sharp.” And it did. Mr Lionel was out of that door at half past with his three unpaid brandies.'], grants: ['f-benny-closed'] },
      { evidence: 'cocoa-tray', lines: ['My cocoa. Made with real cream. Wasted.'], grants: ['f-cocoa-cold'] },
      { evidence: 'cuffs', requires: 'f-white-jacket', lines: ['White cuffs on a white jacket… Those went past my hatch at nine minutes to twelve. White, then. Not grey like that.'] },
      { evidence: 'request-slip', lines: ['The lounge request cards. Passengers fill them in and pass them to the pianist. I’ve never seen anyone put two exclamation marks after “Admirer” before.'] },
    ],
    shrug: ['I only see the middle of things, sir, madam.', 'Couldn’t say. Would you like a biscuit instead?'],
  },

  /* ================= Suspects ================= */
  {
    id: 'teddy',
    name: 'Teddy Marchetti',
    role: 'Lounge Car pianist',
    tagline: 'Eighty-eight keys and a joke for every one.',
    bio: 'The Meridian’s resident pianist, in the only white dinner jacket on the train. Quick fingers, quicker tongue, and a nightly feud with the bridge of the most requested song in the country. Everyone in the Lounge Car heard him playing all through the Moonlight Hour.',
    portrait: { skin: '#c99a72', hair: '#1a1a1a', hairStyle: 'wavy', outfit: '#f2efe6', accent: '#1a1a1a', mustache: true, expression: 'smirk' },
    topics: [
      {
        id: 'who',
        label: 'Who are you?',
        lines: [
          'Teddy Marchetti. Piano, jokes, and the occasional sad song for a widow in the corner. I’ve played the Meridian four years. Before that, every club in Halloway that would have me, and two that wouldn’t.',
          ['partner', 'You seem very cheerful for a man on a murder train.'],
          'Professional hazard. If I stopped smiling the passengers would notice the piano’s out of tune.',
        ],
      },
      {
        id: 'hour',
        label: 'Where were you during the Moonlight Hour?',
        lines: [
          'Right there, behind the palms. I played straight through from eleven till half past twelve. Never left the bench. Ask anybody in that car — they all heard me.',
          'At ten to twelve a request came up: “Moonlight on the Meridian”, for the lady in lilac. Who am I to refuse a lady? I played it with feeling. Then an encore. Then a ginger ale.',
        ],
        grants: ['f-teddy-alibi', 'f-teddy-request'],
      },
      {
        id: 'bridge',
        label: 'That song everybody keeps asking for…',
        lines: [
          '“Moonlight on the Meridian.” I play it six times a night. And every single night the **bridge** beats me — bars seventeen to twenty-four, the left hand goes one way and my fingers go to the bar. Passengers think it’s jazz. It isn’t. It’s me, fumbling.',
        ],
        grants: ['f-fumbles'],
      },
      {
        id: 'crane',
        label: 'What did you think of Augustus Crane?',
        lines: [
          'He tipped in compliments and collected in cash. At dinner he stood up and sold a song to the pictures for fifty thousand dollars, and everybody clapped. I clapped. I’m a professional.',
          ['lead', 'The Inspector says you went white.'],
          'It’s the jacket. It reflects.',
        ],
      },
      {
        id: 'song',
        label: 'Who really wrote “Moonlight on the Meridian”?',
        requires: 'chapter2',
        lines: [
          'Says “Augustus Crane” on the sheet music. And the sheet music never lies. It just… leaves things out.',
          'Songs are like trains, detective. Everybody thinks they own the one they’re riding.',
        ],
      },
      {
        id: 'blacklist',
        label: 'Crane threatened to have you blacklisted.',
        requires: 'f-teddy-claim',
        lines: [
          'One word to the Club Owners’ Association, he said, and I’d never play a club again. He meant it. He’d done it to a trumpet player in ’25. The fellow sells hats now.',
          'So, sure, I didn’t love the man. Nobody on this train loved the man. But I was behind the palms all night, and a whole lounge car’s worth of ears will tell you so.',
        ],
      },
      {
        id: 'perfect',
        label: 'They say you played the bridge perfectly tonight.',
        requires: 'f-perfect-bridge',
        lines: [
          '[a pause, just a hair too long] Inspiration. The tunnel. The moonlight. A man has his nights.',
          ['partner', 'And then in the encore you fumbled it again.'],
          'Even inspiration takes a cigarette break.',
        ],
      },
    ],
    presents: [
      {
        evidence: 'pianola-roll',
        requires: 'f-teddy-alibi',
        lines: [
          '[Teddy looks at the roll for a long time. His hands, for once, are perfectly still.]',
          ['lead', 'You loaded this at ten to twelve, slipped through the door behind the palms, and the pianola played your song while you were gone. That’s why the bridge was perfect.'],
          '…All right. All *right*. So I took a walk. Eleven minutes of fresh air in the vestibule. A man gets tired of playing the same song six times a night. That’s not a crime, it’s a union grievance.',
          ['partner', 'Eleven minutes. Exactly the tunnel, with a minute or two either side.'],
          'Funny how a thing sounds when you say it like that. Nobody believes a piano player, detectives — but everybody believes a piano.',
        ],
        grants: ['f-alibi-broken'],
      },
      { evidence: 'pianola-roll', lines: ['Ah, the competition. Never drinks, never fumbles, never asks for a raise. I hate it.'] },
      {
        evidence: 'cuffs',
        requires: 'f-teddy-alibi',
        lines: [
          'Ink. I write my own arrangements; it gets everywhere. [You hold one to the lamp: it smells of coal and oil.] …All right. Not ink.',
          'Look, maybe I — stepped out. For air. A man’s allowed air. And maybe I didn’t go anywhere near—',
          ['partner', 'Grenmoor soot only gets into a room if someone opens a window in the tunnel. Your bench is nowhere near a window.'],
          'No. No, it isn’t.',
        ],
        grants: ['f-alibi-broken'],
      },
      { evidence: 'cuffs', lines: ['My laundry. You two are very thorough. Usually people buy me a drink first.'] },
      {
        evidence: 'manuscript',
        requires: 'f-alibi-broken',
        lines: [
          'Mrs Pruitt’s boarding house, March ’24. Leaky roof, borrowed piano, and a girl in the room upstairs who I wanted to write something for. She married a dentist. I kept the song.',
          'I played it for him at the Blue Lantern at Christmas ’26. He said he’d “see what he could do.” Next spring it was in every shop window with his name on it. And tonight he stood up at dinner and sold it — *my* song — for fifty thousand dollars. And told me if I opened my mouth, I’d never play again.',
          ['lead', 'And then you went for your eleven-minute walk.'],
          '[He opens his mouth for a joke. None comes.] I think that’s all I’m going to say, detectives. Tell the Inspector whatever you’re going to tell her. I’ll be at the piano. Where everyone can hear me.',
        ],
        grants: ['f-teddy-song'],
      },
      {
        evidence: 'manuscript',
        lines: [
          '…Where did you get that? That’s mine. Yes, all right — I wrote it. 1924. I played it for Crane in ’26 and he stole it, the way he stole everything that wasn’t nailed down and a few things that were.',
          'Which is a motive. I know it’s a motive. But I was at the piano all night, detectives. Everybody heard me.',
        ],
        grants: ['f-teddy-song'],
      },
      { evidence: 'request-slip', lines: ['The lady in lilac. Some admirer! Two exclamation marks — very passionate. Could have been anybody.'] },
      { evidence: 'sheet-music', lines: ['“PRACTISE!!” — my own advice. I never take it. Bars seventeen to twenty-four: my nightly Waterloo.'], grants: ['f-fumbles'] },
      { evidence: 'teddy-note', lines: ['Yes, I wrote that. Angry notes are a musician’s exercise; keeps the wrists supple. He wrote back. You can read. Charming fellow, wasn’t he?'] },
      { evidence: 'contract', lines: ['“Words and music by Augustus Crane.” He couldn’t whistle “Happy Birthday” without a rehearsal pianist. But sure. Words and music.'] },
      { evidence: 'bar-chits', lines: ['The ginger ale at nine minutes past twelve is mine, after the encore. On the house — the only thing on this train that is.'] },
      { evidence: 'scarf', lines: ['Miss Lark’s. She wears lilac like other people wear armour.'] },
      { evidence: 'revolver', lines: ['The Colonel’s pea-shooter? He showed it to me on Tuesday. And Wednesday. And during “Stardust”.'] },
      { evidence: 'clipping', lines: ['The Golden Lyre. Songwriter of the Year. I read that one standing up in a newsagent’s in Halloway. I had to sit down afterwards.'] },
    ],
    shrug: ['That’s not a song I know. Hum me a few bars?', 'Very nice. Doesn’t rhyme with anything, though.'],
  },
  {
    id: 'vivian',
    name: 'Vivian Lark',
    role: 'Film star (recently fired)',
    tagline: 'Every entrance a premiere, every exit a tragedy.',
    bio: 'The silver screen’s favourite heartbreaker for six years running — until tonight, when Crane announced at dinner that a younger star would play the lead in his picture. She threw her gin at him and promised, in front of witnesses, to kill him.',
    portrait: { skin: '#f3d6c2', hair: '#f2e2a8', hairStyle: 'bob', outfit: '#b48ad8', accent: '#e8e8f0', extra: 'pearls', expression: 'worried' },
    topics: [
      {
        id: 'who',
        label: 'Miss Lark, who are you exactly?',
        lines: [
          'Darling. Don’t you *go* to the pictures? *Heartbreak Express*. *The Duchess Wore Diamonds*. *Moonlight Over Monaco*, in which I was shot, drowned and married, in that order.',
          'I was to be the star of *Moonlight on the Meridian*. Until tonight. Now I’m a woman in a lilac frock on a train full of people who saw me throw a gin.',
        ],
      },
      {
        id: 'crane',
        label: 'You and Augustus Crane…',
        lines: [
          'He made me, he said. He said it at every party for six years. Tonight he unmade me between the soup and the fish, in front of a colonel and a steward.',
          'Yes, I said I could kill him. Darling, I’ve said that to three directors and a hairdresser; it’s how actresses say good night. And I never went near his compartment tonight. I wouldn’t give him the satisfaction.',
        ],
        grants: ['f-vivian-never'],
      },
      {
        id: 'hour',
        label: 'Where were you during the Moonlight Hour?',
        lines: [
          'Armchair three, Lounge Car, from half past eleven to half past twelve, drinking to my ruined career. The Colonel was in armchair four the whole time, telling me about Mafeking. *Twice*.',
          'He only got up once after the first round — during that ghastly tunnel, when you can’t hear yourself think — and we went to the bar together and signed for drinks. Too loud to talk, darling, so we drank.',
          'And the piano never stopped, except you couldn’t hear a note in the tunnel. Teddy played like an angel tonight. I’ll come back to that.',
        ],
        grants: ['f-vivian-lounge', 'f-vivian-saw-colonel', 'f-heard-piano'],
      },
      {
        id: 'aisle',
        label: 'Did anyone walk past you down the aisle?',
        requires: 'chapter2',
        lines: [
          'I was watching that aisle all night, darling — one never knows when a producer will wander past. The doctor went back to the Observation Car at about twenty-five to twelve with his little sketchbook.',
          'After that? Not a soul came up from the back until the same doctor came forward at **ten past twelve**, looking moonstruck. Nobody. I’d have noticed. Being noticed is my profession; noticing is my hobby.',
        ],
        grants: ['f-aisle-vivian'],
      },
      {
        id: 'music',
        label: 'Tell us about the music during the Moonlight Hour.',
        requires: 'chapter3',
        lines: [
          'Now *that* was strange. Teddy announced the request at ten to twelve — “Moonlight on the Meridian”, for the lady in lilac, and I thought, *well*, an admirer! — and he played it **perfectly**. The bridge, darling. The tricky bit. Just before the tunnel, and again just after we came out. Not a note wrong. All week he’s been tripping over it like a drunk on a staircase.',
          'Then the song ended, a minute or so after midnight, and he went straight into an encore — and fumbled the bridge again, worse than ever. I thought: inspiration is a fickle lover. Now I’m not so sure it was inspiration.',
        ],
        grants: ['f-perfect-bridge'],
      },
      {
        id: 'teddy',
        label: 'What do you make of Teddy?',
        lines: ['The only honest man on this train, and he’s a pianist. He makes me laugh. Do you know how rare that is, in my business? Everyone else makes me sign things.'],
      },
    ],
    presents: [
      {
        evidence: 'scarf',
        lines: [
          '[She takes it, and sits down rather suddenly.] …All right. Yes. I went to B4 at twenty past eleven. I begged, darling. Vivian Lark, begging. I asked him to give me my part back.',
          'He laughed. He said I was “a lovely old frock that has had its season.” I left at twenty-five past, crying so hard I forgot my scarf. He was alive. He was *gloating*. I went straight to the lounge and I didn’t move until the screaming.',
        ],
        grants: ['f-vivian-visit'],
      },
      {
        evidence: 'ticket-log',
        requires: 'f-vivian-never',
        lines: ['“Miss Lark leaving B4 in tears.” That conductor would note a sparrow’s sneeze. Very well: I went at twenty past eleven to beg for my part. He laughed. I left at twenty-five past. He was alive, darling, alive and horrid.'],
        grants: ['f-vivian-visit'],
      },
      { evidence: 'bar-chits', lines: ['Two gin fizz at 23:55 — one for courage, one for the courage to drink the first. The Colonel signed his at the same moment; we stood at that bar together like a pair of shipwrecks.'] },
      { evidence: 'contract', lines: ['Fifty thousand dollars, and Ingrid Haversham in my frock. I hope the picture flops. I hope it flops in *colour*.'] },
      { evidence: 'diary', lines: ['“She will make a scene.” I made a *wonderful* scene. People will talk about that gin for years.'] },
      { evidence: 'request-slip', lines: ['“For the lady in lilac — from an Admirer!!” Oh, darling. And I thought it was the Colonel. He went pink when I asked.'] },
      { evidence: 'sheet-music', lines: ['Teddy’s. “PRACTISE!!” He never does. That’s why tonight was so peculiar.'] },
      { evidence: 'revolver', lines: ['The Colonel’s. He polishes it during conversations. It’s the most dangerous thing about him, and it isn’t very.'] },
    ],
    shrug: ['Darling, I’m an actress, not a detective. I only *played* one, in *The Pearl of Pimlico*.', 'Is that a prop? It looks like a prop.'],
  },
  {
    id: 'colonel',
    name: 'Colonel Hugo Pembrook',
    role: 'Retired soldier, professional grumbler',
    tagline: 'A walrus with a revolver and a grudge.',
    bio: 'Late of the Ninth Fusiliers, now of the Halloway Club, the Halloway Clarion’s letters page and any armchair that will hold him. Crane’s newspaper column mocked his regiment; at dinner the Colonel said someone ought to shoot him. He carries a service revolver everywhere.',
    portrait: { skin: '#e0a888', hair: '#dcdcdc', hairStyle: 'bald', outfit: '#1c1c22', accent: '#b03030', mustache: true, extra: 'monocle', expression: 'stern' },
    topics: [
      {
        id: 'who',
        label: 'Colonel, who are you?',
        lines: [
          'Pembrook. Ninth Fusiliers, retired. Mafeking, Ladysmith, and a very nasty business with a goat at Aldershot which I shan’t discuss.',
          'Off to Port Celeste for the sea air and to avoid my sister. Found a murder instead. Typical.',
        ],
      },
      {
        id: 'threat',
        label: 'You said someone ought to shoot Crane.',
        lines: [
          'And so they ought! Do you know what that bounder wrote about my regiment? “A march of stately confusion led by a walrus in a sash.” I am the walrus. I am *aware* I am the walrus.',
          'But I didn’t shoot him, and nobody did. If I’d meant to, madam, sir, I’d have done it in daylight with a formal letter first. One has standards.',
        ],
        grants: ['f-colonel-motive'],
      },
      {
        id: 'gun',
        label: 'Do you carry a revolver?',
        lines: [
          'Naturally. Service revolver, never leaves my side. Here — take it, examine it, sniff it. Six in the cylinder, clean as a whistle, oiled on Tuesday. Hasn’t been fired since the Jubilee, and then only at a pheasant, which got away.',
        ],
        grants: ['revolver', 'f-revolver-clean'],
      },
      {
        id: 'hour',
        label: 'Where were you during the Moonlight Hour?',
        lines: [
          'Armchair four, Lounge Car, the entire hour. Like a sentry. Miss Lark in armchair three across the aisle, the whole time — lovely gel, cries a great deal. She only got up once after the first round: in the tunnel, when we went to the bar together and signed for drinks. Couldn’t hear a blessed thing in there.',
          'And the pianist played all night. Never stopped, except you couldn’t hear him in the tunnel. Nobody could.',
        ],
        grants: ['f-colonel-lounge', 'f-colonel-saw-vivian', 'f-heard-piano'],
      },
      {
        id: 'aisle',
        label: 'Did anyone walk past you down the aisle?',
        requires: 'chapter2',
        lines: [
          'The doctor fellow went back towards the Observation Car about twenty-five to twelve. Then nothing came up that aisle from the back — not a mouse, and I’d have challenged a mouse — until the same doctor came forward at ten past twelve, humming.',
        ],
        grants: ['f-aisle-colonel'],
      },
      {
        id: 'music',
        label: 'Did you notice anything about the music?',
        requires: 'chapter3',
        lines: [
          'Now you mention it — yes. That song everyone asks for. Every night this week the pianist’s made a dog’s breakfast of the middle bit. Tonight, before the tunnel and after it, he played it **perfectly**. Like a machine. I said “Bravo!” out loud. Miss Lark shushed me.',
          'Then the thing ended just after twelve and he went straight into it again and made a dog’s breakfast of it. Thought he must have had a drink. Ginger ale, though. Odd.',
        ],
        grants: ['f-perfect-bridge'],
      },
    ],
    presents: [
      { evidence: 'revolver', lines: ['Six rounds, clean barrel, smell of oil. Not fired. I keep telling everyone. Nobody listens to a walrus.'], grants: ['f-revolver-clean'] },
      { evidence: 'regiment-cutting', lines: ['[He goes the colour of claret.] I keep it to remind myself never to forgive him. Well. He’s past forgiving now. I find I don’t enjoy that as much as I’d expected.'], grants: ['f-colonel-motive'] },
      { evidence: 'bar-chits', lines: ['“Whisky, large, no soda, no nonsense.” My chit, 23:55, in the tunnel. Signed at the bar with Miss Lark beside me. We never left the lounge.'] },
      { evidence: 'doctors-note', lines: ['A blow to the head. Not a bullet, you see? Not a bullet. Somebody write that on my tombstone.'] },
      { evidence: 'scarf', lines: ['Miss Lark’s. She has a great many scarves and leaves them everywhere, like a hare in a paper-chase.'] },
      { evidence: 'request-slip', lines: ['“From an Admirer.” Miss Lark asked if it was me. I went quite pink. It wasn’t. I can’t spell “admirer”.'] },
      { evidence: 'sheet-music', lines: ['Bars seventeen to twenty-four. That’s where he always fell over. Except tonight.'] },
    ],
    shrug: ['Hm. In my day we didn’t have those.', 'Is this a regimental matter? No? Then I’ve no opinion.'],
  },
  {
    id: 'penelope',
    name: 'Penelope Ashby',
    role: 'Crane’s private secretary',
    tagline: 'Precise, polite, and quietly furious.',
    bio: 'Crane’s secretary for two years: she types his letters, keeps his press book, remembers his appointments and — though nobody is supposed to know — writes most of his lyrics. She found the body at half past midnight.',
    portrait: { skin: '#f0d0b8', hair: '#7a4a2a', hairStyle: 'bun', outfit: '#4a5a6a', accent: '#c8c8d8', glasses: true, extra: 'freckles', expression: 'neutral' },
    topics: [
      {
        id: 'found',
        label: 'You found him?',
        lines: [
          'At half past twelve. I had his letters to sign — he liked them in the evening, so he could make me retype them in the morning. I knocked; the door wasn’t latched; it swung open.',
          'He was at his desk. And everything was grey. I thought, absurdly, *he’ll be furious about his dressing gown*. Then I screamed. I’m told it was a good scream.',
        ],
        grants: ['f-found'],
      },
      {
        id: 'evening',
        label: 'Where were you this evening?',
        lines: ['After dinner I was typing in B5 until I took him his letters at half past twelve. Letters to hotels, letters to the studio, a letter to a man in Dunmore about a parrot. I typed. That is what I do.'],
        grants: ['f-penelope-typing'],
      },
      {
        id: 'work',
        label: 'What was it like, working for Crane?',
        lines: [
          'Educational. I learned that a man can take credit for anything if he says it loudly enough at parties.',
          ['partner', 'Credit for what?'],
          'For being a genius, mostly. Excuse me. I’m not myself. I’m usually much more careful.',
        ],
      },
      {
        id: 'case',
        label: 'Do you know the code for his briefcase?',
        requires: 'chapter2',
        lines: [
          'Not the number — the *rule*. He always set it to the number of the train he was travelling on. Every train, every trip. He thought it was tremendously clever. It was the only thing he never forgot.',
          'This is the Meridian. Look at his ticket, or any timetable card; the number is printed on all of them.',
        ],
        grants: ['f-code-habit'],
      },
      {
        id: 'lyre',
        label: 'Did Crane travel with anything valuable?',
        requires: 'chapter2',
        lines: [
          'His Golden Lyre. Songwriter of the Year, 1927 — for a song he didn’t write, but never mind. Eight pounds of solid bronze, a lyre on a big round base. He never travelled without it. It sat in its case on his luggage shelf so he could look at it while he dictated.',
          ['lead', 'The case is empty.'],
          '…Then somebody has it. Or had it.',
        ],
        grants: ['f-lyre-penelope'],
      },
      {
        id: 'lionel',
        label: 'Lionel says you were with him in the Baggage Car.',
        requires: 'f-lionel-account',
        lines: [
          'Lionel would tell a horse its own name if it bought him a drink. …But yes. It’s true.',
          'I was in the Baggage Car from twenty to twelve, picking the lock on Mr Crane’s trunk with a hairpin, to take back my letters of reference. Lionel came blundering in at a quarter to, after his IOUs. We were both so ashamed we agreed never to mention it. We walked back together at five past twelve — the cocoa tray was already outside B4 then.',
        ],
        grants: ['f-penelope-account'],
      },
    ],
    presents: [
      {
        evidence: 'typewriter-page',
        lines: [
          '“No lil—” [She closes her eyes.] I stopped at twenty to twelve. I put the time on every page; he insisted.',
          'Very well. I wasn’t typing. I was in the Baggage Car from twenty to twelve until five past, picking the lock of his trunk with a hairpin. He kept my letters of reference there, so I could never leave him. Lionel came in at a quarter to, after his own papers. We agreed to say nothing. We walked back at five past — the cocoa was outside his door already.',
        ],
        grants: ['f-penelope-account'],
      },
      {
        evidence: 'hairpin',
        lines: [
          'Mine. It broke. I was rather proud of getting the lock open at all; I learned from a detective novel.',
          'I was in the Baggage Car from twenty to twelve to five past, with Lionel from a quarter to, stealing back my own references. It is not, I think, a hanging matter. We came back together at five past and the cocoa tray was already outside B4.',
        ],
        grants: ['f-penelope-account'],
      },
      { evidence: 'references', requires: 'f-penelope-account', lines: ['Three letters saying I am punctual, discreet and good with verse. He kept them locked up so I could never apply anywhere else. Now I can. Isn’t that a horrible thing to be glad about?'] },
      { evidence: 'references', lines: ['Those are mine. They are private. …I’ll explain. Not yet.'] },
      {
        evidence: 'diary',
        lines: [
          '“She has written my lyrics for two years.” He wrote it down. He actually wrote it down. Every review that called him a poet — that was me, at two in the morning, on that typewriter.',
          'And he was going to dismiss me at Port Celeste without my references. So yes. I had every reason in the world. I just didn’t have the nerve.',
        ],
        grants: ['f-penelope-motive'],
      },
      { evidence: 'briefcase', lines: ['He always set it to the number of the train he was on. Always. You’ll find the number on his ticket or any timetable card.'], grants: ['f-code-habit'] },
      { evidence: 'lyre-case', requires: 'chapter2', lines: ['That’s the case for his Golden Lyre. Eight pounds of bronze on a big round base. He never went anywhere without it. It was on that shelf at dinner time — I fetched his cufflinks from beside it. Where is it?'], grants: ['f-lyre-penelope'] },
      { evidence: 'lyre-case', lines: ['His trophy case. I’m sorry — I can’t look at his trophies just now. I keep seeing the grey on his collar. Ask me again later, when my hands have stopped shaking.'] },
      { evidence: 'clipping', lines: ['I pasted that in myself. “It reminds me how talented I am.” I wanted to frame it and hit him with it. …That was a figure of speech.'] },
      { evidence: 'contract', lines: ['I typed it. I type everything. Clause nine was his favourite; he made me read it aloud to him twice.'] },
      { evidence: 'will', lines: ['“My typewriter, which she is fond of.” I’m going to drop it off the Celeste Viaduct.'] },
      { evidence: 'manuscript', lines: ['1924? But that’s — those are the same words. The same tune, the same — he told me he wrote it in the bath in 1927. Oh. Oh, of *course* he didn’t.'] },
    ],
    shrug: ['I’m afraid I don’t see the relevance.', 'Shall I file it? I usually file things.'],
  },
  {
    id: 'lionel',
    name: 'Lionel Crane',
    role: 'Nephew, heir, and charming wastrel',
    tagline: 'Debts, dimples and an excellent tailor.',
    bio: 'Augustus Crane’s only nephew and sole heir: a golden boy gone slightly to seed, owing money to half of Halloway and three thousand dollars to his uncle. At dinner he asked for a loan and was laughed at in front of the whole car.',
    portrait: { skin: '#ecc8a8', hair: '#d0a650', hairStyle: 'wavy', outfit: '#1a1a24', accent: '#d4af37', hat: 'top', expression: 'smile' },
    topics: [
      {
        id: 'who',
        label: 'Mr Crane, who are you?',
        lines: [
          'Lionel, please — “Mr Crane” was my uncle, and look what happened to him. I’m his nephew. I’m charming, I’m broke, and I’m told I have a wonderful future behind me.',
        ],
      },
      {
        id: 'evening',
        label: 'Where were you this evening?',
        lines: ['In the Dining Car all evening, old thing. Brandy, then more brandy, then the profound contemplation of more brandy. Right through to midnight and beyond. Ask the steward. Actually, don’t ask the steward.'],
        grants: ['f-lionel-dining'],
      },
      {
        id: 'uncle',
        label: 'Tell us about your uncle.',
        lines: [
          'He paid for my school, my tailor and my first motor car, and he never let me forget a single cheque. I asked him for a loan at dinner. He told the whole car I already owed him three thousand.',
          ['partner', 'And now you inherit.'],
          'I know how it looks. It looks *wonderful*, from a financial point of view. From every other point of view it’s rather beastly. I liked him, you know. Nobody else did, so somebody had to.',
        ],
        grants: ['f-lionel-heir'],
      },
      {
        id: 'finch',
        label: 'Finch saw you go forward to the Baggage Car.',
        requires: 'f-finch-car-a',
        lines: [
          'That man is wasted on trains; he should be running a secret service. Yes. All right. I went to the Baggage Car at a quarter to twelve to pinch back my IOUs from Uncle’s trunk. Penelope was already there, with a hairpin and a face like thunder.',
          'We were there together until five past twelve. I walked her back to B5 like a gentleman — the cocoa tray was already sitting outside Uncle’s door. Then I went to bed and tried very hard to feel guilty about the wrong thing.',
        ],
        grants: ['f-lionel-account'],
      },
    ],
    presents: [
      {
        evidence: 'menu',
        requires: { all: ['chapter2', 'f-lionel-dining'] },
        lines: [
          '“Closes at 23:30 sharp.” “Shown out 23:30.” Benny, you treacherous angel.',
          'Fine. I was shooed out at half past. At a quarter to I went forward to the Baggage Car to steal back my IOUs from Uncle’s trunk — and found Penelope already elbow-deep in it. We stayed together till five past twelve and walked back to her door — the cocoa tray was already sitting outside Uncle’s, next along. Not a hanging offence, surely? Only a slightly embarrassing one.',
        ],
        grants: ['f-lionel-account'],
      },
      { evidence: 'menu', lines: ['The sole was excellent. I had it twice. Once on purpose.'] },
      {
        evidence: 'cigarette-case',
        lines: [
          '“From Uncle A., who expects it back.” Well, he won’t be getting it now. …I dropped it when Penelope screamed at me. Not *that* scream — an earlier, smaller scream, in the Baggage Car.',
          'All right: from a quarter to twelve until five past, I was in the Baggage Car with Penelope, burgling Uncle’s trunk for my IOUs. We came back together. The cocoa was outside his door. There.',
        ],
        grants: ['f-lionel-account'],
      },
      {
        evidence: 'ious',
        lines: ['Ah. My literary output. I took them from Uncle’s trunk at a quarter to twelve — Penelope was there before me, doing the same for her letters. We came back together at five past. I was going to burn them tomorrow. Today. Whatever it is now.'],
        grants: ['f-lionel-account'],
      },
      { evidence: 'will', lines: ['“On the off-chance he outlives his tailor.” He had a gift for a phrase, the old devil. I’ll miss that. I won’t miss anything else.'], grants: ['f-lionel-heir'] },
      { evidence: 'diary', lines: ['“He inherits when he is sober, i.e. never.” Harsh. Accurate, but harsh.'] },
      { evidence: 'hairpin', lines: ['Penelope’s. She picks locks like a burglar and blushes like a vicar’s daughter. I’ve never been so frightened in my life.'] },
    ],
    shrug: ['Lovely. Is it worth anything?', 'Not mine, old thing. I’d remember owing money on it.'],
  },
  {
    id: 'brandt',
    name: 'Dr Felix Brandt',
    role: 'Physician, travelling to a conference',
    tagline: 'Dry, kind, and quietly ruined.',
    bio: 'A soft-spoken physician in a tweed suit, on his way to a medical conference at Port Celeste. He examined the body. He also, it turns out, lost his life savings in one of Crane’s theatrical flops.',
    portrait: { skin: '#d8b090', hair: '#8a7a6a', hairStyle: 'short', outfit: '#6b5a3a', accent: '#3a5a3a', beard: true, glasses: true, expression: 'neutral' },
    topics: [
      {
        id: 'who',
        label: 'Doctor, who are you?',
        lines: [
          'Felix Brandt. General practice, a little surgery, a great deal of patience. I’m reading a paper at Port Celeste on the treatment of chilblains. Please try to contain your excitement.',
        ],
      },
      {
        id: 'exam',
        label: 'Would you examine the body for us, Doctor?',
        lines: [
          'I already have; the Inspector asked. Here are my notes.',
          'A single blow to the back of the head with something heavy and rounded. He was sitting at his desk with his back to the room; he never saw it coming and he didn’t struggle. No blade, no bullet, no poison, nothing at the throat.',
          ['lead', 'And the soot?'],
          'Settled on him *after* he slumped forward. Whoever hit him opened that window afterwards — or at the same moment. Interesting, isn’t it? I find I’m interested. I didn’t expect to be.',
        ],
        grants: ['doctors-note', 'f-blow'],
      },
      {
        id: 'where',
        label: 'Where were you during the Moonlight Hour?',
        lines: [
          'I walked back to the Observation Car at about twenty-five to twelve and stayed there until about ten past, waiting for the moon. I signed the guest book. I sketched the Celeste Viaduct when we crossed it — moonlight on the sea; the only thing on this trip I came for, besides the chilblains.',
          'Then I walked forward through the lounge to my compartment. Miss Lark and the Colonel will have seen me go by. Everybody sees everything in that aisle.',
        ],
        grants: ['f-brandt-obs'],
      },
      {
        id: 'crane',
        label: 'Did you know Augustus Crane?',
        lines: [
          'Professionally — that is, he took my money professionally. Three years ago I invested my savings in his musical comedy *Moonbeams & Mayhem*. It closed after three nights. The money did not come back. The money never comes back.',
          'So yes, I had a reason to dislike him. I disliked him very sincerely. I also take an oath about not hitting people, and I’m old-fashioned about oaths.',
        ],
        grants: ['f-brandt-motive'],
      },
      {
        id: 'bag',
        label: 'What do you keep in that doctor’s bag?',
        lines: ['Stethoscope, bandages, sticking plaster, a thermometer and peppermints. Have a look. Nothing heavy, nothing rounded, nothing missing — unless you count the peppermint I just ate.'],
        grants: ['f-brandt-bag'],
      },
    ],
    presents: [
      { evidence: 'sketch', lines: ['My viaduct. Not bad, is it? I wrote the time in the corner, out of habit — doctors write the time on everything. Five past twelve, crossing the Celeste. You can only see that view from the rear glass.'] },
      { evidence: 'guest-book', lines: ['“Rain, and then, one hopes, the moon.” A quarter to twelve. I’m not a poet. That’s rather the point of me.'] },
      { evidence: 'lyre-case', lines: ['Heavy, with a round base? [He measures the hollow with his fingers.] Yes. Something like that would do exactly what was done. Find it and you have your weapon.'] },
      { evidence: 'soot', lines: ['Fresh, oily, everywhere — and on top of him, not under. He fell first; the soot came after. Somebody had that window open while he lay there.'] },
      { evidence: 'doctors-note', lines: ['My notes. I stand by every word, including the last line.'] },
      { evidence: 'clipping', lines: ['The Golden Lyre. Eight pounds of bronze. [He goes quiet.] Yes. That would do it.'] },
      { evidence: 'cocoa-tray', lines: ['Untouched. If you’re wondering about poison, don’t: he never drank it, and nothing in his face says poison.'] },
      { evidence: 'revolver', lines: ['Nobody was shot tonight. I’d have noticed. It’s rather my field.'] },
    ],
    shrug: ['Hm. Medically speaking, that’s an object.', 'I’m a physician, not a pawnbroker.'],
  },
];
