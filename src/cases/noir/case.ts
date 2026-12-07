import type { CaseDef } from '../../engine/types';
import { meta } from './meta';
import { evidence } from './evidence';
import { contradictions, facts } from './facts';
import { locations } from './locations';
import { suspects } from './suspects';

/** Time of death established (any of three independent routes). */
const TOD = { any: ['f-tod-cocoa', 'f-tod-tunnel', 'checkpoint1'] };
/** The Golden Lyre is known to be missing (two independent routes). */
const LYRE = { any: ['f-lyre-missing', 'f-lyre-penelope'] };

const SIX = ['teddy', 'vivian', 'colonel', 'penelope', 'lionel', 'brandt'];

const meridianMoonlight: CaseDef = {
  ...meta,
  authority: 'Inspector Mabel Quill',
  victim: {
    name: 'Augustus Crane',
    description:
      'Theatrical impresario, newspaper columnist and celebrated songwriter: the heart of a cash register and the voice of a foghorn. Found dead at the writing desk of Compartment B4 at half past midnight, struck once on the back of the head, everything around him filmed with soot.',
  },
  intro: [
    'October, 1928. Rain on the windows, champagne in the glasses, and the **Meridian Express No. 714** gliding out of Halloway Central on its overnight run to the seaside resort of **Port Celeste**.\n\n{p1} and {p2} have a first-class compartment, a weekend with nothing in it, and a reputation — thanks to two lucky cases and a gushing Sunday paper — as *“the amateur sleuths of the season”*. They have sworn a solemn oath not to talk about murder for forty-eight hours.',
    'Dinner was a spectacle. The famous impresario **Augustus Crane** stood up between the soup and the fish to announce that he had sold his hit song, *“Moonlight on the Meridian”*, to the pictures for fifty thousand dollars — and that the film star at his own table would not be starring in it. Gin was thrown. Threats were made. Somebody’s monocle fell into the consommé.\n\nAfterwards, in the Lounge Car, by candle-lamp, the pianist played that very song while the train sang through the dark. {p1} asked {p2} to dance. {p2} said yes.',
    'At **half past midnight** a scream tore down the length of Sleeping Car B.\n\nAugustus Crane is dead at the writing desk of his compartment, struck once on the back of the head. Everything around him — the desk, the carpet, the man himself — is dusted with a fine black film of **soot**.',
    'Out in the corridor, a woman in a wheelchair with one ankle in plaster is already giving orders.\n\n“**Inspector Mabel Quill**,” she says. “Off duty, on holiday, and in a foul mood. The Meridian does not stop before Port Celeste at twenty to seven — so whoever did this is aboard, and so are we.” She looks the two of you up and down. “I read the Sunday papers. You’ll do. Find me a murderer by breakfast.”\n\n{p1} looks at {p2}. So much for the oath.',
  ],
  startKeys: [],
  flags: [],
  chapters: [
    {
      n: 1,
      title: 'The Man in B4',
      intro:
        'Inspector Quill has given you the run of the rear half of the train: **Compartment B4**, **Sleeping Car B**, the **Dining Car** and the **Lounge Car**. The passengers have been herded into the lounge in their evening clothes and dressing gowns, glaring at one another over the candle-lamps.\n\nFirst things first: *when* did Augustus Crane die?\n\n*Tip: {lead} leads this chapter — reads aloud and taps the buttons. {partner} keeps the notebook honest. Swap next chapter.*',
      objectives: [
        { id: 'o1-body', label: 'Examine Crane and his compartment', requires: 'f-soot-body', hints: ['Start where the trouble is: Compartment B4.', 'Open Places → Compartment B4 and look at the man himself.', 'Search “Augustus Crane” in Compartment B4.'] },
        { id: 'o1-quill', label: 'Hear the Inspector’s account of the night', requires: 'f-quill-account', hints: ['Your client knows how the body was found.', 'Go to People → Inspector Mabel Quill.', 'Ask the Inspector “What happened tonight?”'] },
        { id: 'o1-doctor', label: 'Get a medical opinion', requires: 'f-blow', hints: ['There is a doctor aboard.', 'Dr Felix Brandt examined the body for the Inspector.', 'Ask Dr Brandt “Would you examine the body for us, Doctor?”'] },
        { id: 'o1-alive', label: 'Find out when Crane was last seen alive', requires: 'f-punched', hints: ['Who on a train sees every passenger, ticket in hand?', 'The conductor, Finch, called on Crane late in the evening — and so did his ticket punch.', 'Ask Conductor Finch “When did you last see Mr Crane alive?”'] },
        { id: 'o1-cocoa', label: 'Find out what happened at Crane’s door at midnight', requires: 'cocoa-tray', hints: ['Crane ordered something for midnight.', 'Look in the corridor of Sleeping Car B, right outside his door.', 'Search “Outside B4’s door” in Sleeping Car B.'] },
      ],
      checkpoint: {
        question: 'Case conference: when did Augustus Crane die?',
        options: [
          { id: 'visit', label: 'At about 23:20, during Vivian Lark’s visit.' },
          { id: 'tunnel', label: 'Between 23:52 and 23:58, while the train was in the Grenmoor Tunnel.' },
          { id: 'midnight', label: 'Just after midnight, after the cocoa was left at his door.' },
          { id: 'found', label: 'At about 00:30, just before Penelope found him.' },
        ],
        correct: 'tunnel',
        wrong: {
          visit: '“Then who complained about the heating at 23:47?” Finch draws himself up. “I punched that man’s ticket at 23:48 with my own hands, and he was rude to me. Dead men are seldom rude.”',
          midnight: '“Benny knocked at midnight on the dot,” says the Inspector, “and nobody answered his own cocoa. A man who orders cocoa *sharp* opens the door. Look at the soot again — and at the timetable.”',
          found: '“By half past twelve that cocoa had grown a skin like a drum,” the Inspector says. “He’d been past answering doors for a good while. Look at what’s lying *on top* of him.”',
          default: 'Put Finch’s ticket punch, the untouched cocoa and the soot side by side with the timetable card.',
        },
        hints: [
          'Finch saw him alive at 23:48. He didn’t answer the door at 00:00. What happened in between?',
          'The soot lies on top of him, and Finch says soot only pours in when a window is opened in the Grenmoor Tunnel. When is the train inside the tunnel?',
          'Between 23:52 and 23:58: during the Grenmoor Tunnel.',
        ],
        success: '“In the tunnel,” says the Inspector slowly. “Six minutes of the loudest dark in the country. You could drop a piano in there and nobody would hear it.” She taps the arm of her wheelchair. “So: who was *where*, between 23:52 and 23:58?”',
      },
      outro:
        'Dr Brandt peels off his gloves in the corridor. “One blow, from something heavy and rounded,” he says. “Not a knife, not a bullet, not a poison. And here is the thing that bothers me: there is nothing in that compartment heavy enough to have done it.” He looks at the dented window latch. “Where is the weapon?”\n\nInspector Quill has been busy with a notepad. “I asked everyone where they were during the tunnel,” she says, “and do you know, every single one of them has an alibi. On paper.” She tears off the page. “I *hate* alibis on paper.”\n\nShe unlocks the rest of the train for you: the **Observation Car**, the **Baggage Car**, **Sleeping Car A** and the **Galley**. Crane’s briefcase is waiting under his berth. Benny the steward is ready to talk.\n\n“Port Celeste at twenty to seven,” says the Inspector. “Tick tock.”',
      talk: [
        'On the count of three, each of you point at the suspect you’d bet your dessert on. **One, two, three!** If you disagree, each of you gets thirty seconds to argue — the other has to say one nice thing about the argument.',
        'Crane was killed during the noisiest six minutes of the journey. Coincidence or planning? Each of you give one reason for each.',
      ],
    },
    {
      n: 2,
      title: 'Alibis in the Dark',
      intro:
        'Crane died in the Grenmoor Tunnel, between 23:52 and 23:58. Nobody heard a thing — and, apparently, nobody was anywhere near Car B.\n\nOpen his briefcase. Read his secrets. Find the missing weapon. And check every alibi on this train until one of them squeaks. The **Observation Car**, **Baggage Car**, **Sleeping Car A** and **Galley** are open to you now.',
      objectives: [
        { id: 'o2-case', label: 'Open Crane’s briefcase', requires: 'contract', hints: ['The briefcase is under Crane’s berth in B4. Who would know how he chose his codes?', 'His secretary says he always used the number of the train he was on. Where is the train number printed?', 'His ticket and the timetable card both say Train No. 714. The code is 714.'] },
        { id: 'o2-wire', label: 'Decode the studio’s telegram', requires: 'f-sole-credit', hints: ['The telegram is in railway code. Who on a train has the codebook?', 'Ask Finch about the telegram, or look in the Observation Car’s telegraph desk for the codebook card. Then look up MAGPIE, CRANE and ORCHID.', 'MAGPIE = Credit; CRANE is a proper name, sent in clear; ORCHID = Alone. Enter CREDIT CRANE ALONE.'] },
        { id: 'o2-baggage', label: 'Find out where Penelope and Lionel really were', requires: { any: ['f-penelope-account', 'f-lionel-account'] }, hints: ['Two people say they never left their seats. Check their seats — and the far end of the train.', 'Look at Penelope’s typewriter in B5 and the Baggage Car; ask Finch who passed him in Car A.', 'Show the hairpin or the typewriter page to Penelope, or the cigarette case or IOUs to Lionel.'] },
        { id: 'o2-weapon', label: 'Work out what the weapon was', requires: LYRE, hints: ['Something heavy and rounded is missing from B4. Look at what’s empty.', 'There is an empty travelling case on B4’s luggage shelf. What lived in it? Someone who knew Crane’s habits can say — or his press cuttings can.', 'Ask Penelope “Did Crane travel with anything valuable?”, or combine the empty case with the newspaper clipping from B5.'] },
      ],
      checkpoint: {
        question: 'Case conference: what killed Augustus Crane, and where is the weapon now?',
        options: [
          { id: 'revolver', label: 'The Colonel’s revolver — the tunnel’s roar covered the shot.' },
          { id: 'opener', label: 'The silver letter-opener from his own desk.' },
          { id: 'lyre', label: 'His own bronze Golden Lyre — thrown out of the window in the tunnel.' },
          { id: 'cocoa', label: 'Poison in his midnight cocoa.' },
          { id: 'scarf', label: 'He was strangled with Vivian Lark’s silk scarf.' },
        ],
        correct: 'lyre',
        wrong: {
          revolver: '“Six live rounds and a barrel that smells of oil,” says the Inspector. “And the doctor found no bullet. The Colonel will be devastated to be innocent. Think heavier. Think rounder.”',
          opener: '“That letter-opener is lying in its own clean outline under the soot,” says the Inspector. “It hasn’t moved all night. Something else did.”',
          cocoa: '“He never drank it,” says the Inspector. “The cup is full, and the doctor says nothing about poison. It’s a tray of cocoa, not a murder weapon.”',
          scarf: '“There isn’t a crease in it,” says the Inspector, “and the doctor found nothing at his throat. It’s evidence of a visit, not a murder. Look for what’s *missing* from that compartment.”',
          default: 'Line up the doctor’s notes, the empty case on the shelf, the forced window and the fact that nothing heavy is left aboard.',
        },
        hints: [
          'The doctor says: one blow, heavy and rounded. What heavy, rounded thing is missing from B4?',
          'The empty velvet case held the Golden Lyre: eight pounds of bronze on a round base. Finch and Benny have searched the train — it isn’t aboard. And somebody forced the window in the tunnel.',
          'His own Golden Lyre, thrown out of the window during the tunnel.',
        ],
        success: '“His own Golden Lyre,” says the Inspector, with deep satisfaction. “Out of the window, into the Grenmoor, under six inches of coal dust by now. We’ll never find it, and we don’t need to.”',
      },
      outro:
        'The lies peel away one by one. Vivian’s visit; the secretary and the nephew burgling a trunk; the doctor and his moonlit viaduct. Everybody had a reason to hate Augustus Crane. And now — maddeningly — everybody has an alibi that holds.\n\nInspector Quill counts them off on her fingers. “The secretary and the nephew were in the baggage car, past Finch. The doctor was in the observation car, past two witnesses. And everyone who *could* have walked forward to Car B during the tunnel was sitting in the Lounge Car under the candle-lamps…”\n\n“…listening to the piano,” says {partner}.\n\nFrom the Lounge Car, faintly, comes the sound of the piano. Teddy is playing *“Moonlight on the Meridian”* again, softly, for nobody. In the middle of the song his left hand stumbles, and he swears cheerfully under his breath.\n\nVivian Lark, passing with a fresh gin, frowns. “Funny,” she murmurs. “He had that bit perfect earlier.”',
      talk: [
        'Each of you name the single clue you think matters most so far. Then swap — and argue for the *other* person’s clue as if it were your own.',
        'Crane stole from everyone: credit, money, careers. Does that change how you feel about solving his murder? Take a minute. There’s no wrong answer, only a train arriving at dawn.',
      ],
    },
    {
      n: 3,
      title: 'The Bridge',
      intro:
        'The sky over the sea is turning from black to navy. Teddy Marchetti has gone to his compartment to change his shirt, and for the first time tonight the piano bench behind the palms stands **empty**.\n\nA pianist who plays for an hour without stopping. A song that was perfect once and fumbled ever after. Find out how a man can play the piano without being there — and who passed the galley hatch while he did. Then make your accusation to the Inspector: culprit, method and motive.',
      objectives: [
        { id: 'o3-pianola', label: 'Find out how a pianist can play without being there', requires: 'pianola-roll', hints: ['Finch told you something about the lounge piano right at the start.', 'The piano is a pianola. Where would someone hide a roll in a hurry? Teddy isn’t sitting on it now.', 'Search “Inside the piano bench” in the Lounge Car.'] },
        { id: 'o3-hatch', label: 'Learn who passed the galley hatch at 23:51', requires: 'f-white-jacket', hints: ['Anyone walking forward from the Lounge Car to Car B had to pass one person’s little window.', 'Benny the steward was in the galley at the front of the Dining Car all through the Moonlight Hour.', 'Ask Benny “Did anyone pass your hatch during the Moonlight Hour?”'] },
        { id: 'o3-confront', label: 'Confront the person whose music was too perfect', requires: 'f-alibi-broken', hints: ['Someone swore they never left their seat for an hour and a half.', 'Show that person the pianola roll — or the cuffs from their laundry bag.', 'Present the pianola roll (or the sooty cuffs) to Teddy Marchetti.'] },
      ],
      talk: [
        'Before you accuse: each of you tell the story of the night out loud, start to finish, in under a minute. Where do your two stories differ?',
        'Teddy is the funniest person on this train. Did you want it to be him? Be honest. Then hold hands for the accusation — it’s more dramatic.',
      ],
    },
  ],
  locations,
  evidence,
  facts,
  suspects,
  combos: [
    { id: 'c-tunnel', a: 'soot', b: 'timetable', title: 'Soot o’clock', text: '“Passengers are earnestly requested to keep all windows CLOSED in the Grenmoor Tunnel, on account of the soot.” The oily black film in B4 lies *on top* of Crane. The window was opened inside the tunnel — **23:52 to 23:58** — and he had already slumped at his desk when the soot came in.', grants: ['f-tod-tunnel'] },
    { id: 'c-cocoa', a: 'ticket-log', b: 'cocoa-tray', title: 'Alive, then not answering', text: '23:48: Finch punches the ticket of a living, complaining Crane. 00:00: Benny knocks with the cocoa Crane demanded “at midnight SHARP” — and nobody answers. Augustus Crane died between **23:48 and midnight**.', grants: ['f-tod-cocoa'] },
    { id: 'c-cocoa-ticket', a: 'ticket', b: 'cocoa-tray', requires: 'f-punched', title: 'A punched ticket, a cold cup', text: 'The crescent punch went into this ticket at 23:48, in the hand of a living man. The cocoa he ordered for midnight sharp was never touched. He died between **23:48 and midnight**.', grants: ['f-tod-cocoa'] },
    { id: 'c-lyre', a: 'lyre-case', b: 'clipping', title: 'Eight pounds of bronze', text: 'The newspaper photograph shows exactly the shape pressed into the empty velvet: a lyre on a **heavy round base**, “eight pounds of solid bronze”, which Crane “never travels without”. It isn’t in its case. Heavy, rounded, and missing.', grants: ['f-lyre-missing'] },
    { id: 'c-claim', a: 'teddy-note', b: 'diary', title: 'The piano player', text: '“T.M.” demands his name on the song. Crane’s diary, the same week: *“The piano player says the tune is his… he must be kept quiet… one word to the Club Owners’ Association.”* Teddy Marchetti claimed the song — and Crane threatened to blacklist him.', grants: ['f-teddy-claim'] },
    { id: 'c-song', a: 'manuscript', b: 'contract', title: 'Words and music by…', text: 'The contract: *words and music by Augustus Crane*, sole creator, $50,000, void if anyone else claims it. The pencil manuscript: the same words, the same melody — signed **T. Marchetti, March 1924**, three years before Crane “wrote” it.', grants: ['f-song-stolen'] },
    { id: 'c-cuffs', a: 'cuffs', b: 'soot', title: 'Same soot', text: 'Rub the two together and you can’t tell them apart: the same black, oily Grenmoor soot. It only came into B4 when the window was opened in the tunnel. Whoever wore these cuffs had their wrists at that window.', grants: ['f-cuffs-soot'] },
    { id: 'c-roll', a: 'pianola-roll', b: 'timetable', title: 'Eleven perfect minutes', text: 'Playing time: eleven minutes. Started at 23:50, it plays until **00:01** — straight across the Grenmoor Tunnel (23:52–23:58), with a comfortable margin at each end. Long enough to walk to B4 and back.', grants: ['f-roll-covers'] },
    { id: 'c-request', a: 'request-slip', b: 'sheet-music', title: 'An admirer!!', text: 'The same big loops. The same fondness for double exclamation marks — *PRACTISE!!*, *Admirer!!*. The “request” from an admirer was written by the pianist himself.', grants: ['f-self-request'] },
  ],
  puzzles: [
    {
      id: 'p-briefcase',
      title: 'Three brass dials',
      prompt: 'Each dial turns from 0 to 9. Crane chose the code — and he was a creature of habit.',
      answers: ['714'],
      input: 'numeric',
      length: 3,
      grants: ['contract', 'diary', 'will', 'teddy-note', 'telegram'],
      success: '*Click.* The pigskin flap springs open with the smell of cigars and self-satisfaction. Inside: a contract, a green leather diary, a will, a crumpled note and a telegram full of nonsense words.',
      failure: 'The dials whirr and the clasp stays shut. Not that one.',
      hints: [
        'Crane was a creature of habit. Ask the person who knew his habits best.',
        'Penelope says he always used the number of the train he was riding. Where is that number printed?',
        'His ticket and the timetable card both say Train No. 714. Try 714.',
      ],
    },
    {
      id: 'p-telegram',
      title: 'The underlined line',
      prompt: 'Crane underlined **MAGPIE CRANE ORCHID** twice. Decode it with the codebook card.',
      answers: ['CREDIT CRANE ALONE', 'CREDIT TO CRANE ALONE'],
      input: 'text',
      requires: 'codebook',
      grants: ['f-sole-credit'],
      success: 'Word by word it falls into place: **CREDIT CRANE ALONE**. And the next line, LARCH TULIP, reads *Any rival claim cancels everything*. Fifty thousand dollars — as long as nobody else ever claimed the song.',
      failure: 'That doesn’t match the codebook. Look each word up again — and read the small print at the bottom of the card.',
      hints: [
        'Every code word stands for a phrase on the Meridian Line codebook card. Finch can give you one, or try the Observation Car’s telegraph desk.',
        'MAGPIE and ORCHID are on the card. CRANE isn’t — read the footnote about proper names.',
        'MAGPIE = Credit, CRANE = Crane (names are sent in clear), ORCHID = Alone: CREDIT CRANE ALONE.',
      ],
    },
  ],
  contradictions,
  accusation: {
    methods: [
      { id: 'm-lyre', label: 'Struck him with his own Golden Lyre during the Grenmoor Tunnel, then threw it out of the window' },
      { id: 'm-revolver', label: 'Shot him with the Colonel’s revolver under cover of the tunnel’s roar' },
      { id: 'm-scarf', label: 'Strangled him with Vivian Lark’s silk scarf' },
      { id: 'm-cocoa', label: 'Poisoned his midnight cocoa' },
      { id: 'm-late', label: 'Struck him down at half past midnight, then “found” the body' },
    ],
    motives: [
      { id: 'mo-song', label: 'Crane had stolen their song — and was selling it to the pictures for $50,000 under his own name' },
      { id: 'mo-role', label: 'Revenge for being replaced as the leading lady' },
      { id: 'mo-inherit', label: 'To inherit Crane’s fortune and wipe out a $3,000 debt' },
      { id: 'mo-regiment', label: 'To avenge a regiment mocked in Crane’s newspaper column' },
      { id: 'mo-investment', label: 'Revenge for savings lost in a theatrical flop' },
      { id: 'mo-fired', label: 'To avoid being dismissed without references' },
    ],
    solution: { culprit: 'teddy', method: 'm-lyre', motive: 'mo-song' },
    wrongCulprit: {
      vivian: '“A thrown gin is not a murder,” says the Inspector. “She left B4 at 23:25 and Crane was rude to Finch at 23:48. Then she sat in armchair three all hour and signed for gin in the middle of the tunnel. Who could slip away from that lounge without passing her?”',
      colonel: '“He’d dearly love to be guilty of something,” says the Inspector. “But his revolver was never fired, and he signed for a large whisky in the middle of the tunnel with Miss Lark at his elbow. Look again at that lounge — at the corner nobody could see.”',
      penelope: '“Miss Ashby was burgling a trunk in the baggage car with the nephew, beyond Finch in Car A, from twenty to twelve till five past,” says the Inspector. “Guilty of larceny with a hairpin. Not of this.”',
      lionel: '“The nephew was elbow-deep in his uncle’s trunk with Miss Ashby, beyond Finch in Car A, the whole time,” the Inspector says. “Inheriting isn’t murder. It just looks like it in a bad light.”',
      brandt: '“The doctor was at the back of the train with his sketchbook,” says the Inspector, “and nobody came up that lounge aisle from the back until he did, at ten past twelve. Two witnesses. Who was at the *front* of the lounge?”',
      default: 'The Inspector shakes her head. “Not that one. Who could have walked to B4 during the tunnel without anyone noticing they’d gone?”',
    },
    wrongMethod: {
      'm-revolver': '“No bullet, and six live rounds in an oiled barrel,” says the Inspector. “Right person, wrong weapon. What’s missing from B4?”',
      'm-scarf': '“Not a crease in it, and nothing at his throat,” says the Inspector. “The doctor said one blow. Heavy and rounded. And now it’s gone.”',
      'm-cocoa': '“He never touched the cocoa,” says the Inspector. “Right person — but think about the soot, the window and the empty case.”',
      'm-late': '“He’d been dead half an hour by then, and the soot says so,” says the Inspector. “Think about the tunnel.”',
      default: '“You have the right person in mind,” the Inspector says carefully, “but not *how*. Go back to the doctor’s notes, the empty case and the window.”',
    },
    wrongMotive: {
      'mo-role': '“Right person, right method,” says the Inspector. “Wrong grudge. That one belongs to Miss Lark. Read the contract and that crumpled note again.”',
      'mo-inherit': '“The nephew inherits, not your suspect,” says the Inspector. “Right person, right method — but look at who *really* wrote that song.”',
      default: '“You have the right person, and the right *how*,” says the Inspector. “But that’s not what Crane took from them. Look at the contract, the telegram and a certain old manuscript.”',
    },
    hints: [
      'Who could have walked forward from the Lounge Car to B4 during the tunnel without anyone in the armchairs seeing them go — while seeming to be somewhere else?',
      'The piano played on — but a pianola plays by itself. Compare the perfect bridge, the white jacket at the galley hatch, and the soot on a certain pair of cuffs. Then ask who really wrote “Moonlight on the Meridian”.',
      'Teddy Marchetti loaded the pianola roll, slipped out behind the palms, struck Crane with the Golden Lyre in the tunnel and threw it out of the window — because Crane had stolen his song and was selling it for $50,000.',
    ],
    success:
      'The Lounge Car goes very quiet. Somewhere a candle-lamp gutters.\n\nTeddy Marchetti sits down on the piano bench — his bench — and rests his hands on the keys without pressing them. For once, he doesn’t make a joke.\n\n“I wrote it for a girl upstairs in a boarding house,” he says. “I wrote it with a leaky roof and a borrowed piano. And he stood up at dinner and sold it for fifty thousand dollars, and told me if I ever said so out loud I’d never play again.” He looks at his fresh white cuffs. “I only went to make him put my name on it. Then he laughed at me. And the tunnel was so loud.”\n\nInspector Quill wheels herself forward and, very gently, closes the lid over the keys.\n\nOutside, the sky over the sea is going from navy to pearl. Port Celeste is twenty minutes away.',
  },
  epilogue: {
    title: 'Eleven Perfect Minutes',
    segments: [
      {
        text: 'In March 1924, in a Halloway boarding house with a leaky roof, a young pianist called Teddy Marchetti wrote a song called “Moonlight on the Meridian”. At Christmas 1926 he played it for Augustus Crane at the Blue Lantern club. By the spring it was in every shop window with Crane’s name on it — and it won him the Golden Lyre.',
        clues: ['manuscript', 'f-song-stolen', 'f-teddy-song', 'clipping'],
      },
      {
        text: 'This week the pictures paid $50,000 for it — on one condition: credit to Crane alone, and any rival claim would cancel everything. When Teddy demanded his name on it, Crane wrote back on the same sheet: one word and he’d never play a club again. At dinner tonight, Crane announced the sale to the whole car. Teddy went as white as his jacket.',
        clues: ['contract', 'f-sole-credit', 'teddy-note', 'f-teddy-claim', 'f-dinner'],
      },
      {
        text: 'Everyone else spent the evening looking guilty. Vivian begged in B4 at 23:20 and left her scarf. Penelope and Lionel burgled the same trunk in the baggage car. The Colonel and Vivian drank in the aisle armchairs. Dr Brandt waited for the moon at the back of the train.',
        clues: ['f-vivian-visit', 'f-penelope-account', 'f-lionel-account', 'f-finch-car-a', 'bar-chits', 'guest-book', 'f-aisle-vivian'],
      },
      {
        text: 'At 23:48 Finch punched a living Crane’s ticket. At 23:50 Teddy announced a “request” — written in his own loopy hand — slid the Line’s eleven-minute roll into the pianola, pushed the brass lever, and stepped through the silent front vestibule door behind the dark screen of palms.',
        clues: ['f-punched', 'f-self-request', 'pianola-roll', 'f-roll-covers', 'f-front-door', 'f-palms-dark'],
      },
      {
        text: 'At 23:51 Benny glimpsed a white dinner jacket hurry past the galley hatch: the only one on the train. Twelve paces to B4. At 23:52 the Meridian roared into the Grenmoor Tunnel. Crane laughed at him one last time — and Teddy struck him once with the Golden Lyre from his own shelf.',
        clues: ['f-white-jacket', 'f-dress', 'f-blow', 'f-lyre-missing', 'f-lyre-penelope'],
      },
      {
        text: 'Then he forced the window and flung the statuette out into the dark. The soot poured in over everything — over Crane, over the desk, over Teddy’s white cuffs. He hurried back through the empty dining car and the palms, leaving sooty fingermarks on the fronds.',
        clues: ['f-window', 'f-tod-tunnel', 'f-no-weapon', 'f-cuffs-soot', 'f-palm-soot'],
      },
      {
        text: 'Meanwhile, in the Lounge Car, the pianola played the bridge perfectly — before the tunnel and after it — for the first time all week. At 00:01 the roll ran out; Teddy rewound it, hid it in the bench, and played the encore himself, fumbling the bridge as always. At midnight Benny’s cocoa went unanswered at B4. At half past, Penelope screamed.',
        clues: ['f-perfect-bridge', 'f-fumbles', 'sheet-music', 'f-cocoa-cold', 'f-found'],
      },
    ],
    closing:
      'The Meridian Express glides into Port Celeste at 06:40 exactly — Finch checks — to a pink sky and a waiting constable. Silver Screen Studios, informed of a rival claim to “Moonlight on the Meridian”, cancels everything, exactly as promised. Penelope Ashby walks off the train with her references in her handbag and a job offer from a music publisher by lunchtime. Vivian Lark gives three newspaper interviews before breakfast.\n\nThat evening, in a little café by the harbour, a gramophone plays a fox-trot about moonlight on the rails. {p1} looks at {p2}. {p2} looks at {p1}.\n\n“Shall we?” says one of you. The bridge is perfect. Neither of you notices.',
  },
  logic: {
    teddy: {
      means: {
        established: [
          { all: ['f-blow', LYRE] },
          { all: ['f-window', LYRE] },
          { all: ['f-blow', 'f-window', 'f-no-weapon'] },
        ],
      },
      opportunity: {
        established: [
          { all: ['pianola-roll', { any: ['f-pianola', 'f-roll-covers'] }] },
          { all: ['f-perfect-bridge', { any: ['sheet-music', 'f-fumbles'] }] },
          { all: ['f-white-jacket', 'f-dress'] },
          'f-cuffs-soot',
          'f-palm-soot',
          'f-alibi-broken',
        ],
      },
      motive: {
        established: [
          { all: ['manuscript', 'contract'] },
          'f-song-stolen',
          { all: ['f-teddy-claim', 'f-sole-credit'] },
          'f-teddy-song',
        ],
      },
    },
    vivian: { opportunity: { cleared: [{ all: [TOD, 'bar-chits'] }, { all: [TOD, 'f-colonel-saw-vivian'] }] } },
    colonel: { opportunity: { cleared: [{ all: [TOD, 'bar-chits'] }, { all: [TOD, 'f-vivian-saw-colonel'] }] } },
    penelope: { opportunity: { cleared: [{ all: [TOD, 'f-lionel-account'] }, { all: [TOD, 'f-finch-car-a'] }] } },
    lionel: { opportunity: { cleared: [{ all: [TOD, 'f-penelope-account'] }, { all: [TOD, 'f-finch-car-a'] }] } },
    brandt: { opportunity: { cleared: [{ all: [TOD, 'f-aisle-vivian'] }, { all: [TOD, 'f-aisle-colonel'] }] } },
  },
  redHerrings: [
    { id: 'rh-revolver', description: 'The Colonel’s revolver and his threat to shoot Crane', resolvedBy: ['f-revolver-clean', 'f-blow'] },
    { id: 'rh-scarf', description: 'Vivian Lark’s scarf on the berth, and her lie about never visiting', resolvedBy: ['f-vivian-visit', { all: ['f-finch-vivian', 'f-punched'] }] },
    { id: 'rh-cocoa', description: 'The midnight cocoa (poison?)', resolvedBy: ['f-cocoa-cold', 'f-blow'] },
    { id: 'rh-opener', description: 'The letter-opener on Crane’s desk', resolvedBy: ['f-opener-clean', 'f-blow'] },
    { id: 'rh-baggage', description: 'Penelope and Lionel both lie about where they were', resolvedBy: ['f-penelope-account', 'f-lionel-account', 'f-finch-car-a'] },
    { id: 'rh-heir', description: 'Lionel inherits everything and owed Crane $3,000', resolvedBy: ['f-lionel-account', 'f-finch-car-a'] },
    { id: 'rh-doctor', description: 'Dr Brandt’s grudge, his doctor’s bag, and his access to the body', resolvedBy: ['f-aisle-vivian', 'f-aisle-colonel', 'f-brandt-bag'] },
  ],
  truth: [
    { t: 1290, end: 1320, who: [...SIX, 'crane', 'quill'], where: 'platform', what: 'The Meridian Express No. 714 leaves Halloway Central; everyone boards' },
    { t: 1320, end: 1380, who: [...SIX, 'crane', 'quill'], where: 'dining', what: 'Dinner: Crane announces the $50,000 sale of “his” song and that Vivian is replaced; gin, threats, a white-faced pianist' },
    { t: 1380, end: 1400, who: ['crane'], where: 'b4', what: 'Crane writes his diary' },
    { t: 1380, end: 1430, who: ['teddy'], where: 'lounge', what: 'Teddy plays the lounge piano' },
    { t: 1380, end: 1470, who: ['colonel'], where: 'lounge', what: 'The Colonel holds court in the lounge' },
    { t: 1380, end: 1398, who: ['vivian'], where: 'lounge', what: 'Vivian drinks at the lounge bar' },
    { t: 1380, end: 1410, who: ['lionel'], where: 'dining', what: 'Lionel drinks brandy in the dining car' },
    { t: 1380, end: 1420, who: ['penelope'], where: 'b5', what: 'Penelope types Crane’s letters in B5' },
    { t: 1380, end: 1413, who: ['brandt'], where: 'car-a', what: 'Dr Brandt reads in A2' },
    { t: 1380, end: 1395, who: ['finch'], where: 'car-a', what: 'Finch on his rounds in Car A' },
    { t: 1395, end: 1405, who: ['finch'], where: 'car-b', what: 'Finch on his rounds in Car B' },
    { t: 1400, end: 1405, who: ['vivian', 'crane'], where: 'b4', what: 'Vivian begs for her part back; Crane laughs; she leaves her scarf' },
    { t: 1405, who: ['vivian', 'finch'], where: 'car-b', what: 'Finch sees Vivian leave B4 in tears' },
    { t: 1405, end: 1428, who: ['crane'], where: 'b4', what: 'Crane alone in B4' },
    { t: 1406, end: 1428, who: ['finch'], where: 'car-a', what: 'Finch turns down beds in Car A; sees Penelope (23:40) and Lionel (23:45) go forward' },
    { t: 1410, who: ['lionel', 'benny'], where: 'dining', what: 'The dining car closes; Benny shoos Lionel out' },
    { t: 1410, end: 1470, who: ['vivian'], where: 'lounge', what: 'Moonlight Hour: Vivian in armchair three, the Colonel in armchair four' },
    { t: 1411, end: 1425, who: ['lionel'], where: 'car-a', what: 'Lionel sulks in A3, then goes forward for his IOUs' },
    { t: 1411, end: 1440, who: ['benny'], where: 'galley', what: 'Benny in the galley with the cocoa pan' },
    { t: 1413, end: 1415, who: ['brandt'], where: 'lounge', what: 'Dr Brandt walks back through the lounge' },
    { t: 1415, end: 1450, who: ['brandt'], where: 'observation', what: 'Dr Brandt in the Observation Car: guest book 23:45, viaduct sketch 00:05' },
    { t: 1420, end: 1445, who: ['penelope'], where: 'baggage', what: 'Penelope picks the lock of Crane’s trunk for her references' },
    { t: 1425, end: 1445, who: ['lionel'], where: 'baggage', what: 'Lionel joins her, after his IOUs; they agree to keep quiet' },
    { t: 1428, who: ['finch', 'crane'], where: 'b4', what: 'Finch punches Crane’s ticket; cocoa ordered for midnight sharp' },
    { t: 1429, end: 1446, who: ['finch'], where: 'car-a', what: 'Finch in Car A; nobody comes back from the baggage car' },
    { t: 1429, end: 1432, who: ['crane'], where: 'b4', what: 'Crane at his desk' },
    { t: 1430, who: ['teddy'], where: 'lounge', what: 'Teddy announces his own “request”, starts the pianola roll and slips out of the front vestibule' },
    { t: 1431, who: ['teddy'], where: 'dining', what: 'A white dinner jacket passes Benny’s hatch, heading forward' },
    { t: 1432, end: 1438, who: ['teddy', 'crane'], where: 'b4', what: 'In the tunnel: the blow with the Golden Lyre; window forced; statuette thrown out; soot everywhere' },
    { t: 1438, who: ['teddy'], where: 'dining', what: 'Teddy hurries back through the empty dining car' },
    { t: 1439, end: 1470, who: ['teddy'], where: 'lounge', what: 'Back behind the palms; roll ends 00:01, rewound and hidden; encore played by hand, bridge fumbled' },
    { t: 1440, who: ['benny'], where: 'car-b', what: 'Benny knocks at B4 with the cocoa; no answer; tray left at the door' },
    { t: 1445, who: ['penelope', 'lionel', 'finch'], where: 'car-a', what: 'Penelope and Lionel come back through Car A together; Finch sees them' },
    { t: 1446, who: ['penelope', 'lionel'], where: 'car-b', what: 'They pass the cocoa tray outside B4; Lionel sees Penelope to B5' },
    { t: 1447, end: 1470, who: ['penelope'], where: 'b5', what: 'Penelope in B5 with her recovered references' },
    { t: 1447, end: 1470, who: ['lionel'], where: 'car-a', what: 'Lionel in A3 with his IOUs' },
    { t: 1450, who: ['brandt'], where: 'lounge', what: 'Dr Brandt walks forward through the lounge, seen by Vivian and the Colonel' },
    { t: 1451, end: 1470, who: ['brandt'], where: 'car-a', what: 'Dr Brandt in A2' },
    { t: 1470, who: ['penelope'], where: 'b4', what: 'Penelope knocks with the letters, finds the body and screams' },
  ],
};

export default meridianMoonlight;
