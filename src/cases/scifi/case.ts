import type { CaseDef } from '../../engine/types';
import { meta } from './meta';
import { evidence } from './evidence';
import { contradictions, facts } from './facts';
import { locations } from './locations';
import { suspects } from './suspects';

const ALL = ['theo', 'ines', 'sol', 'kit', 'mars', 'juno'];

const halcyonAurora: CaseDef = {
  ...meta,
  authority: 'Marshal Ada Rhee',
  victim: {
    name: 'Director Calla Voss',
    description:
      'Director of Halcyon Ring for twelve years: brisk, brilliant, secretly soft-hearted, and devoted to one pot of smoked tea every Aurora Hour. Found in her tea nook at 22:30, after she failed to appear for her festival speech. Someone has wrapped her in her favourite blanket, with the aurora outside her window. She wasn’t alone for long.',
  },
  intro: [
    'Halcyon Ring is the cosiest station in the outer system: forty people, eighty-one kettles, a garden under glass and a tea house with mismatched armchairs, all spinning gently around the striped gas giant **Teodora**.\n\n{p1} and {p2} came here for a quiet anniversary: thick socks, hot tea, and tonight’s **Aurora Hour**, when the station drifts through Teodora’s magnetic field and the whole sky lights up — violet, then green, then gold.',
    'You watched it from a blanket in the Tea House window. {p1} named one of the green ribbons after {p2}. {p2} pretended to be unimpressed and then named the gold one after {p1}.\n\nAt half past ten, everyone settled in for Director Voss’s Aurora Speech — the big one, the night she was going to sign the station over to Corvane Mining.\n\nShe never came.',
    'The station AI, **PIP**, found her in her private tea nook. Director **Calla Voss** is dead: a medpen in her hand, a cold cup of tea beside her, and no one in the room but her.\n\nThe Tea House goes very quiet. Somebody’s spoon clinks against a saucer and everybody jumps.',
    'Then the big comm screen crackles to life. **Marshal Ada Rhee** — the outer system’s only law officer, two days away on a patrol cutter — squints at the two of you through the static.\n\n“You’re the pair from that cruise-liner business,” she says. “Good. You’re hired. Unofficially. Find out what happened to Calla before the shuttle comes and everyone scatters.”\n\n{p1} looks at {p2}. {p2} looks at {p1}. It was supposed to be a quiet anniversary.\n\nIt can still be a memorable one.',
  ],
  startKeys: [],
  flags: [],
  chapters: [
    {
      n: 1,
      title: 'Tea for One',
      intro:
        'Start where it happened: the **Director’s Office** and her little tea nook, just off the **Ring Corridor**. Everyone else is gathered in the **Tea House**, in blankets, avoiding eye contact. PIP will answer anything it can — and apologise for everything it can’t.\n\n*Tip: {lead} leads this chapter — reads aloud, taps the buttons. {partner} keeps the notebook honest. Swap next chapter.*',
      objectives: [
        { id: 'o1-body', label: 'Examine Director Voss', requires: 'f-body-signs', hints: ['The Director is still in her tea nook. Be gentle, but look closely.', 'Open Places → Director’s Office & Tea Nook.', 'Search “Director Voss” in her office. Note what she is holding.'] },
        { id: 'o1-cause', label: 'Find out what killed her', requires: 'f-anaphylaxis', hints: ['Someone on this station is qualified to say how she died.', 'The station medic has examined her. Go to People → Dr Sol Ferreira.', 'Ask Dr Ferreira “What killed her?”'] },
        { id: 'o1-pen', label: 'Find out why her medpen didn’t save her', requires: 'f-pen-saline', hints: ['She died holding a fired medpen. Why didn’t it work?', 'Show the medpen to someone who knows medpens.', 'Present the fired medpen to Dr Ferreira.'] },
        { id: 'o1-tea', label: 'Learn about the Director’s tea — and what was in it', requires: { all: ['f-ritual', 'f-tea-pollen'] }, hints: ['She had a famous evening ritual. And there was something glittery in her teapot.', 'PIP knows her routine. Someone who knows plants — or someone with a microscope — could identify the glitter.', 'Ask PIP “Tell us about her tea”, then present the teapot to Ines or Dr Ferreira.'] },
        { id: 'o1-rhee', label: 'Report in to Marshal Rhee', requires: 'f-rhee-brief', hints: ['The law is two days away, but on the comm screen.', 'Go to People → Marshal Ada Rhee.', 'Ask the Marshal “What do you need from us?”'] },
      ],
      checkpoint: {
        question: 'Case conference: how did Director Voss die?',
        options: [
          { id: 'heart', label: 'Her heart gave out from overwork; the medpen was a desperate last try.' },
          { id: 'allergy', label: 'An allergic reaction to starbloom pollen in her tea — and her medpen had been swapped for a useless dummy.' },
          { id: 'chemical', label: 'She was poisoned with a station cleaning chemical slipped into her cup.' },
          { id: 'airlock', label: 'An airlock accident elsewhere; she was moved back to her office afterwards.' },
        ],
        correct: 'allergy',
        wrong: {
          heart: 'Dr Ferreira shakes his head. “Her heart was as strong as a docking clamp. Look at the swelling and the hives — and at what was floating in her tea.”',
          chemical: '“No burns, no smell, nothing caustic,” says Dr Ferreira. “What I found in that teapot *glitters*. Think about what she was allergic to.”',
          airlock: '“The office is nowhere near an airlock,” PIP says. “I checked. Twice. And her door log says she never left after half past nine. Sorry.”',
          default: 'Look again at her medical file, the teapot and the pen in her hand.',
        },
        hints: ['What was she allergic to — and what did Ines and Dr Ferreira find in her teapot?', 'Her medpen fired, but Dr Ferreira says it only held saline. Why would a woman carry a useless pen?', 'Starbloom pollen in her tea set off her allergy, and her real medpen had been swapped for a saline trainer pen.'],
        success: 'Marshal Rhee is quiet for a moment on the comm screen. “Pollen in her tea, and a dummy in her hand. Somebody knew exactly what she was allergic to — and exactly when she drank.” She sets down her mug. “That isn’t an accident, deputies. That’s a plan.”',
      },
      outro:
        'The word goes round the Tea House in whispers: *starbloom*. Every head turns to Ines Morrow. Ines turns pale, then furious, then pale again.\n\nTheo Lindqvist pours tea for everyone with a steady hand. “She was about to sign,” he says softly, to nobody in particular. “Tonight should have been a celebration.”\n\nThen PIP clears its throat — which it doesn’t have. “I should mention,” it says, “that the corridor cameras were switched off from nine to ten. For maintenance. I don’t know what maintenance. I’m so sorry.”\n\nMarshal Rhee authorises the rest of the station: the Garden Dome, the infirmary, the docking bay and the cabins. “And PIP — wake up her terminal for them.”',
      talk: [
        'On the count of three, each of you point at the person you suspect most. **One, two, three!** If you disagree, each of you gets thirty seconds to make your case — and the other has to say one nice thing about it.',
        'Whoever did this knew about her allergy *and* about her tea at 21:45. On a station of forty people, that’s… everyone. So what else would they need? Make a list together.',
      ],
    },
    {
      n: 2,
      title: 'Clocks and Cameras',
      intro:
        'Starbloom in her tea and a dummy in her hand. Now find out who could do it — and when.\n\nThe **Garden Dome**, the **Infirmary**, **Docking Bay 2** and the **Crew & Guest Quarters** are open. PIP has woken the Director’s terminal, though it still wants her passcode. And DUSTIN, the cleaning bot, has finally finished defragmenting.\n\nA word of warning from PIP: “Not every clock on this station agrees with every other clock. Sorry. That’s just how we are.”',
      objectives: [
        { id: 'o2-terminal', label: 'Unlock the Director’s terminal', requires: 'f-speech-cancel', hints: ['Her terminal has a passcode hint: “What I drink, then the year I came home.”', 'Her tea is on the shelf in her tea nook (or on the Tea House menu). The year she came home is on the brass plaque by her window — PIP knows it too.', 'Emberleaf + 2287. Enter EMBERLEAF2287.'] },
        { id: 'o2-serial', label: 'Trace the dud medpen', requires: 'f-pen-theo', hints: ['Every medical device aboard is registered by serial number somewhere.', 'The registry is in the Infirmary. The pen barrel says TR-09… — the rest of the serial is on the missing cap, which rolled under the Director’s desk.', 'Barrel TR-09 + cap 12: enter TR-0912 in the device registry.'] },
        { id: 'o2-kit', label: 'Find out what Kit was really doing near the office', requires: 'f-kit-vent', hints: ['Kit swears he never went near the office. Something near the office disagrees.', 'Look at the vent outside the Director’s door, read DUSTIN’s log — or check the infirmary log.', 'Present the vent work tag, DUSTIN’s sweep log or the infirmary log to Kit.'] },
        { id: 'o2-mars', label: 'Find out why the corridor cameras were off', requires: 'f-mars-kitten', hints: ['Mars says “maintenance” and “rounds”. Where was she really?', 'Check the docking bay console — or Mars’s cabin in the Quarters.', 'Present the docking bay log or the drone manifest to Mars.'] },
        { id: 'o2-garden', label: 'Learn how Garden Time works', requires: { any: ['garden-sign', 'f-gt-offset'] }, hints: ['The Garden Dome runs on its own clock.', 'Read the sign at the dome door, or ask PIP or Ines about the clocks.', 'Search the sign at the Garden Dome door.'] },
      ],
      checkpoint: {
        question: 'Case conference: when was the pollen put into the Director’s tea?',
        options: [
          { id: 'vent', label: 'Between 21:15 and 21:30, while Kit was working at the vent outside her office.' },
          { id: 'visitor', label: 'At 21:40, when Voss let in someone carrying a VISITOR pass.' },
          { id: 'override', label: 'At 22:30, when PIP opened the door.' },
          { id: 'tour', label: 'At about 20:40, during the garden tour, straight into her tea tin.' },
        ],
        correct: 'visitor',
        wrong: {
          vent: '“At 21:15 her tea wasn’t even brewed,” says the Marshal. “She came back and boiled the kettle at half past. Read the door log again — who came in *after* that?”',
          override: '“By 22:30 she’d been gone for half an hour or more,” PIP says miserably. “She drank at 21:45. Always 21:45.”',
          tour: '“Ines’s lamp says the tin is clean as a whistle,” says the Marshal. “The pollen went into the *pot*. When was the pot brewed — and who walked in while it steeped?”',
          default: 'Line up the brewing, the door log and the drinking.',
        },
        hints: ['Voss brewed a fresh pot at 21:30 and drank at 21:45. Was the pollen in the leaves, or added to the pot?', 'Under the UV lamp the tin is clean and the pot glows. So it went in between 21:30 and 21:45. What does the door log say happened in those fifteen minutes?', 'At 21:40 Voss herself let in a VISITOR pass, who left at 21:44 — the only person in her office while the tea steeped.'],
        success: '“21:40,” says Marshal Rhee. “She opened the door herself — so she knew them, and she wasn’t afraid of them. Four minutes later they were gone, and one minute after that she poured.” A long pause. “Only two VISITOR passes on that station, deputies. Find out where both of them were at 21:40.”',
      },
      outro:
        'The small, silly secrets are out: an unauthorised vent, a kitten named Bolt, a medpen lost at cards, a drone flown where it shouldn’t be. None of them killed Calla Voss.\n\nAnd the big one: the Director wasn’t selling Halcyon Ring at all. She was going to **cancel** the sale, on stage, at 22:30.\n\nTwo VISITOR passes. Juno was live on camera in the dome. The dud pen came out of a Corvane first-aid kit.\n\nTheo Lindqvist sips his tea in the corner of the Tea House, perfectly calm. “I was on the deck,” he says, to anyone who’ll listen. “I have the *photo*.”\n\nMarshal Rhee opens the Observation Deck — and signs a warrant for Cabin 9.',
      talk: [
        'Each of you: name the clue you think matters most so far. Then swap, and argue for the *other* person’s clue as if it were your own.',
        'Kit, Mars, Sol and Juno all lied tonight — about small, embarrassing things. Which lie did you find most forgivable? Which would *you* have told?',
      ],
    },
    {
      n: 3,
      title: 'The Colour of the Sky',
      intro:
        'Everything points one way, except one thing: a selfie, stamped **21:50**, on the Observation Deck, ten minutes after someone walked into the Director’s office.\n\nGet a proper look at that photo. Search Cabin 9. Work out what time it *really* was — then make your accusation to Marshal Rhee: culprit, method and motive.',
      objectives: [
        { id: 'o3-photo', label: 'Get a proper look at Theo’s selfie', requires: 'theo-photo', hints: ['Theo said he posted his selfie somewhere public.', 'The Observation Deck has a photo wall.', 'Search the photo wall on the Observation Deck.'] },
        { id: 'o3-time', label: 'Work out when the selfie was really taken', requires: { any: ['f-photo-violet', 'f-photo-gardentime'] }, hints: ['Two things in that photo don’t care what Theo says: the colour of the sky, and the clock that stamped it.', 'Compare the photo with the Aurora Hour programme — or with the Garden Time sign (PIP can help with the clock, too).', 'Combine the selfie with the programme (violet = 21:00–21:20), or with the Garden Time sign (21:50 GT − 40 min = 21:10 ST).'] },
        { id: 'o3-cabin', label: 'Search Cabin 9', requires: { any: ['firstaid-kit', 'grey-jacket', 'boss-messages', 'recycler-note'] }, hints: ['The Marshal has signed a warrant for Theo’s cabin.', 'Cabin 9 is in the Crew & Guest Quarters.', 'Search the wardrobe, shelf, desk and recycler of Cabin 9.'] },
        { id: 'o3-confront', label: 'Confront Theo with the truth about his photo', requires: 'f-theo-confronted', hints: ['Once you know when the photo was really taken, show it to the man in it.', 'Go to People → Theo Lindqvist and present his selfie.', 'Present Theo’s aurora selfie to Theo after working out its real time.'] },
      ],
      talk: [
        'Before you accuse: take turns telling the story of the night, start to finish, in under a minute each. Where do your versions differ?',
        'Whatever you decide, decide it together. Then maybe a real cup of tea.',
      ],
    },
  ],
  locations,
  evidence,
  facts,
  suspects,
  combos: [
    { id: 'c-uv-teapot', a: 'uv-lamp', b: 'teapot', title: 'A pot full of gold', text: 'Under the UV lamp, the inside of the teapot and the cup blaze **gold**. The pollen is in the brewed tea itself.', grants: ['f-uv-teapot'] },
    { id: 'c-uv-tin', a: 'uv-lamp', b: 'tea-tin', title: 'A clean tin', text: 'You sweep the lamp over the Emberleaf leaves, the lid and the scoop. Nothing. Not a single golden speck. The tea was clean — the pollen went into the pot *after* Voss brewed it at 21:30.', grants: ['f-tin-clean'] },
    { id: 'c-uv-jacket', a: 'uv-lamp', b: 'grey-jacket', title: 'A golden pocket', text: '{partner} switches off the cabin lights. {lead} switches on the lamp. The right-hand pocket of Theo’s grey jacket lights up like a tiny festival — **starbloom pollen**, ground deep into the seams.', grants: ['f-pocket-pollen'] },
    { id: 'c-pen-cap', a: 'dud-pen', b: 'pen-cap', title: 'The cap fits', text: 'The grey cap snaps onto the barrel with a satisfying click. The printed serial runs straight across the join: **TR-09** on the barrel, **12** on the cap. **TR-0912**.', grants: ['f-full-serial'] },
    { id: 'c-photo-programme', a: 'theo-photo', b: 'aurora-programme', title: 'The wrong colour', text: 'The programme is very clear: **violet from 21:00 to 21:20**, green until 22:00, gold until 22:30. At 21:50 the sky was green. The sky in Theo’s selfie is unmistakably **violet**.\n\nThat photo was taken before twenty past nine — whatever its timestamp says.', grants: ['f-photo-violet'] },
    { id: 'c-photo-sign', a: 'theo-photo', b: 'garden-sign', title: 'Garden Time', text: 'Clock source: **GARDEN-NET**. Theo’s tablet joined the garden network on his tour and never re-synced. The sign says Garden Time runs **40 minutes ahead**.\n\n21:50 GT − 40 minutes = **21:10 Station Time**. Right in the middle of the violet.', grants: ['f-photo-gardentime'] },
    { id: 'c-inventory-sign', a: 'garden-inventory', b: 'garden-sign', title: 'Counting in Station Time', text: 'Take forty minutes off every entry: twelve pods at 20:20 ST, Theo leaning over the fence at 20:40, **eleven** pods at 20:55. The pod vanished during his tour.', grants: ['f-pod-missing'] },
    { id: 'c-gardendoor-sign', a: 'garden-door-log', b: 'garden-sign', title: 'The dome’s door, in Station Time', text: 'Subtract forty minutes: Theo in at 20:30 (met at the door by Ines), Theo out at 20:50, Juno in at **21:25**, and nobody out again until Ines and Juno leave together at **22:10**. Neither of them could have been anywhere near the Director’s office at 21:40.', grants: ['f-garden-door'] },
    { id: 'c-kit-pen', a: 'firstaid-kit', b: 'dud-pen', title: 'An empty slot', text: 'The dud pen slides into the empty foam slot of the Corvane kit as if it had never left. The label beneath it reads **TR-0912**.', grants: ['f-kit-match'] },
    { id: 'c-recycler-file', a: 'recycler-note', b: 'medical-file', title: 'Her real pen', text: 'MP-4471: the medical file says that is the Director’s own prescribed medpen — the one that should have been in her desk cradle. At **21:47**, two minutes after she drank, somebody tried to recycle it in **Cabin 9**.', grants: ['f-real-pen'] },
  ],
  puzzles: [
    {
      id: 'p-terminal',
      title: 'The Director’s passcode',
      prompt: 'PASSCODE? Hint, in Voss’s words: *What I drink, then the year I came home.* (Letters then numbers; spaces don’t matter.)',
      answers: ['EMBERLEAF2287', '2287EMBERLEAF', 'EMBERLEAFTEA2287'],
      input: 'text',
      grants: ['f-speech-cancel'],
      success: 'The terminal chimes — a soft, warm little sound, the kind the Director would have chosen. At the top of her files, last saved at 20:47 tonight: **Aurora Speech, Draft 4**.',
      failure: 'ACCESS DENIED. PIP winces. “It’s fine. It’s fine! Try thinking like her. Something she drank. A year.”',
      hints: ['“What I drink”: the tea she drank every Aurora Hour. “The year I came home”: when she arrived to take command.', 'The tea is on the tin in her nook (and the Tea House menu). The year is on the brass plaque by her window — PIP knows it too.', 'Emberleaf, then 2287: EMBERLEAF2287.'],
    },
    {
      id: 'p-medpen',
      title: 'Device registry',
      prompt: 'ENTER FULL DEVICE SERIAL — two letters, four digits (the dash is optional).',
      answers: ['TR-0912'],
      input: 'text',
      requires: 'chapter2',
      grants: ['f-pen-theo'],
      success: 'The registry thinks for a moment, then prints its answer in large, unhelpfully cheerful letters.',
      failure: 'NO SUCH DEVICE. Check the serial — all of it.',
      hints: ['The dud pen’s serial starts on the barrel and wraps onto its cap. The cap went missing.', 'The barrel says TR-09… The cap rolled under the Director’s desk and says …12.', 'Enter TR-0912.'],
    },
  ],
  contradictions,
  accusation: {
    methods: [
      { id: 'm-pollen', label: 'Stirred starbloom pollen into her tea and swapped her medpen for a saline trainer pen' },
      { id: 'm-chem', label: 'Poisoned her tea with a station cleaning chemical' },
      { id: 'm-vent', label: 'Pumped something into her office through the air vent' },
      { id: 'm-inject', label: 'Loaded her own medpen with poison' },
      { id: 'm-accident', label: 'Arranged an airlock accident and moved her back to her office' },
    ],
    motives: [
      { id: 'mo-sale', label: 'She was about to cancel the Corvane sale — and his career and commission with it' },
      { id: 'mo-budget', label: 'Revenge for the engineering budget cuts' },
      { id: 'mo-garden', label: 'To save the Garden Dome from the sale' },
      { id: 'mo-deport', label: 'To avoid being deported' },
      { id: 'mo-kitten', label: 'To keep a smuggled kitten secret' },
      { id: 'mo-cards', label: 'To hide a medpen lost at cards' },
    ],
    solution: { culprit: 'theo', method: 'm-pollen', motive: 'mo-sale' },
    wrongCulprit: {
      ines: '“Ines was on four hundred screens from 21:30 to 22:05,” says the Marshal, “and the dome door says nobody left until 22:10. Her starbloom was used, yes. Find out who was near it.”',
      sol: '“Sol was lecturing Kit about heat exchangers from 21:35 to 21:58,” the Marshal says, “and his missing pen is blue and sealed in Mars’s locker. The dud is grey. Where did the dud come from?”',
      kit: '“Kit left that vent at half past nine with a burnt hand and sat in Sol’s chair until two minutes to ten,” says the Marshal. “And Calla opened her door at 21:40 to a VISITOR pass. Kit doesn’t have one.”',
      mars: '“Mars was in Docking Bay 2 from 21:32 to 21:58, thumbprint and all, collecting a kitten,” says the Marshal. “Those cameras went off for Bolt, not for murder.”',
      juno: '“Juno was live from the dome from 21:30 to 22:05, and her pass never left it,” the Marshal says. “Look again at the door log.”',
      default: 'The Marshal shakes her head. “Not that one. Go back to the door log, and check every alibi as carefully as you checked the tea.”',
    },
    wrongMethod: {
      'm-chem': '“Sol found pollen in that pot, not chemicals,” says the Marshal. “Golden and spiky. And don’t forget the pen in her hand.”',
      'm-vent': '“Kit’s vent work ended at 21:30, and the pollen was in the teapot, not the air,” says the Marshal. “How did it get into the pot?”',
      'm-inject': '“Her pen didn’t poison her,” says the Marshal. “It didn’t do anything at all. Ask yourself why it was a dummy.”',
      'm-accident': '“She never left her office after 21:30,” says the Marshal. “The door log is very clear. Look at her teapot and her pen.”',
      default: '“You have the right person,” the Marshal says carefully, “but not the *how*. Go back to the teapot and the pen.”',
    },
    wrongMotive: {
      'mo-budget': '“That’s Kit’s grievance, not his,” says the Marshal. “What was Calla going to announce at 22:30?”',
      'mo-garden': '“He wanted that sale more than anyone aboard,” says the Marshal. “So why would he need Calla silenced before her speech?”',
      'mo-deport': '“Nobody was deporting *him*,” says the Marshal. “Read her speech. Then read his messages.”',
      'mo-kitten': '“Bolt is innocent,” says the Marshal. “Bolt is also adorable. Read the speech and his messages.”',
      'mo-cards': '“That card game was Sol and Mars,” says the Marshal. “What did his boss tell him at 19:52?”',
      default: '“Right person, right method,” says the Marshal. “But that’s not *why*. Read her speech and his messages again.”',
    },
    hints: [
      'Who could have been the VISITOR in the Director’s office at 21:40 — and whose alibi depends on a clock?',
      'Compare Theo’s selfie with the aurora programme and the Garden Time sign. Then read Voss’s draft speech and the messages on Theo’s slate.',
      'Theo Lindqvist put starbloom pollen in her tea and swapped her medpen for a saline trainer pen, because she was about to cancel the sale his career depended on.',
    ],
    success:
      'Theo Lindqvist looks at the violet sky in his own photograph for a long time. When he finally speaks, the charm is gone, and what’s left sounds very young.\n\n“I set the photo up on the tour,” he says. “Ines told me about Garden Time. I thought — if my tablet was forty minutes fast, the stamp would say I was on the deck when… I never once thought about the *colour*.”\n\nHe puts the tablet face-down on the table. “She was going to tell me herself. Before the speech. She said I deserved to hear it from her.” He swallows. “She was kind to me. Right to the end.”\n\nOn the comm screen, Marshal Rhee closes her eyes for a moment. “Thank you, deputies,” she says. “PIP — lock Cabin 9. From the outside, this time.”',
  },
  epilogue: {
    title: 'The Colour of the Sky',
    segments: [
      { text: 'At 19:52 Theo’s boss told him the news: Director Voss had read Corvane’s survey of Lumen, and if she read it out, the Halcyon deal was dead — and so was Theo’s career.', clues: ['boss-messages', 'survey-report', 'f-theo-knew', 'f-theo-commission'] },
      { text: 'At 20:30 he took Ines’s garden tour. His tablet joined GARDEN-NET and slipped forty minutes ahead. When Ines turned to the beans, he leaned over the fence and pocketed a ripe starbloom pod.', clues: ['f-theo-gardennet', 'f-ines-saw-theo', 'f-pod-missing', 'garden-sign'] },
      { text: 'At 21:10 Station Time, under a violet sky, he took his selfie on the deck. His tablet stamped it 21:50. Juno saw him hurry to the lift at a quarter past.', clues: ['theo-photo', 'f-photo-violet', 'f-photo-gardentime', 'aurora-programme', 'f-juno-saw-theo'] },
      { text: 'In Cabin 9 he took the saline trainer pen from his Corvane first-aid kit. At 21:38 DUSTIN watched a grey suit that smelled of new carpet walk to the Director’s door.', clues: ['firstaid-kit', 'f-kit-match', 'dustin-log', 'f-suit-smell'] },
      { text: 'At 21:40 Calla Voss let in a VISITOR pass — the man she meant to let down kindly. While her Emberleaf steeped, he swapped the pen in her desk cradle for his dummy and stirred the pollen into her pot. He left at 21:44.', clues: ['door-log', 'f-two-passes', 'f-uv-teapot', 'f-tin-clean', 'f-pocket-pollen'] },
      { text: 'At 21:45 she poured her tea and watched the green ribbons. When the reaction came she reached for her pen, and it gave her nothing but salt water. By 21:50 she was gone.', clues: ['f-ritual', 'f-anaphylaxis', 'f-pen-saline', 'f-pen-theo', 'medical-file'] },
      { text: 'At 21:47 Theo tried to recycle her real pen, MP-4471, in Cabin 9 — and the recycler politely refused. By ten he was back on the deck, toasting the gold where everyone could see him.', clues: ['recycler-note', 'f-real-pen', 'f-theo-confronted'] },
      { text: 'Why? Because Calla Voss had read the survey and chosen her station over the sale. Her speech would have ended the deal — and Theo’s commission, his promotion and his future with it.', clues: ['f-speech-cancel', 'f-theo-commission', 'boss-messages'] },
    ],
    closing:
      'The supply shuttle docks the next morning with Marshal Rhee’s cutter close behind it. Corvane Mining issues a statement about “regrettable individual conduct” and, very quietly, withdraws its offer. The station council reads Calla’s speech aloud at the Tea House instead, and everyone cries into their Emberleaf.\n\nKit fixes vent C-7 properly — with permission. Mars introduces Bolt to the council, who are powerless before her. Ines plants a new bed of mint outside the Director’s window. DUSTIN wins Most Judgemental Appliance for the fifth year running.\n\nAnd next month, at Aurora Hour, {p1} and {p2} watch the sky from a blanket on the Observation Deck: violet, then green, then gold. Nobody checks a clock once.',
  },
  logic: {
    theo: {
      means: {
        established: [
          { all: ['f-ines-saw-theo', 'f-pen-theo'] },
          { all: ['f-pocket-pollen', 'f-kit-match'] },
          { all: ['f-ines-saw-theo', 'f-kit-match'] },
          { all: ['f-pocket-pollen', 'f-pen-theo'] },
          { all: ['f-pod-missing', 'f-real-pen'] },
        ],
      },
      opportunity: {
        established: [
          { all: ['door-log', 'f-two-passes'] },
          'dustin-log',
          'f-photo-violet',
          'f-photo-gardentime',
          'f-juno-saw-theo',
          'f-real-pen',
        ],
      },
      motive: {
        established: [
          { all: ['f-speech-cancel', 'f-theo-commission'] },
          'boss-messages',
          { all: ['survey-report', 'f-theo-commission'] },
        ],
      },
    },
    ines: { opportunity: { cleared: ['stream-archive', 'f-garden-door'] } },
    juno: { opportunity: { cleared: ['stream-archive', 'f-garden-door'] } },
    kit: { opportunity: { cleared: ['infirmary-log', 'f-sol-kit', { all: ['vent-tag', 'door-log'] }] } },
    sol: {
      opportunity: { cleared: ['infirmary-log', 'f-kit-sol'] },
      means: { cleared: [{ all: ['f-sol-cards', 'f-pen-not-station'] }] },
    },
    mars: { opportunity: { cleared: ['docking-log', 'drone-manifest'] } },
  },
  redHerrings: [
    { id: 'rh-ines', description: 'Ines grows the starbloom and was furious about the sale', resolvedBy: ['stream-archive', 'f-garden-door'] },
    { id: 'rh-sol-pen', description: 'Dr Ferreira has a medpen missing and lied about it', resolvedBy: ['f-sol-cards', { all: ['dud-pen', 'f-pen-not-station'] }] },
    { id: 'rh-kit-vent', description: 'Kit was outside the office during the aurora and lied about it', resolvedBy: ['f-kit-vent', 'infirmary-log', 'f-sol-kit'] },
    { id: 'rh-cameras', description: 'Mars switched off the corridor cameras and lied about her rounds', resolvedBy: ['f-mars-kitten', 'docking-log', 'drone-manifest'] },
    { id: 'rh-juno', description: 'Voss was about to deport Juno, who holds a VISITOR pass', resolvedBy: ['stream-archive', 'f-garden-door'] },
    { id: 'rh-sale', description: 'Everyone believes Voss was about to sign the sale, so Corvane had no reason to harm her', resolvedBy: ['f-speech-cancel', 'boss-messages'] },
    { id: 'rh-photo', description: 'Theo’s selfie stamped 21:50 seems to place him on the deck', resolvedBy: ['f-photo-violet', 'f-photo-gardentime'] },
  ],
  truth: [
    { t: 1192, end: 1201, who: ['theo'], where: 'quarters', what: 'Gerrit’s messages: Voss has the survey; “fix it”' },
    { t: 1198, end: 1250, who: ['voss'], where: 'office', what: 'Voss works in her office' },
    { t: 1230, end: 1250, who: ['theo', 'ines'], where: 'garden', what: 'Garden tour; tablet joins GARDEN-NET; Theo pockets a starbloom pod' },
    { t: 1250, end: 1330, who: ['ines'], where: 'garden', what: 'Ines in the dome; pollination stream from 21:30' },
    { t: 1250, end: 1288, who: ['voss'], where: 'teahouse', what: 'Voss rehearses her speech' },
    { t: 1258, end: 1260, who: ['mars'], where: 'docking', what: 'Mars switches the corridor cameras off from the security desk' },
    { t: 1258, end: 1275, who: ['theo'], where: 'deck', what: 'Selfie at 21:10 ST under the violet sky (stamped 21:50 GT)' },
    { t: 1260, end: 1275, who: ['juno'], where: 'deck', what: 'Juno films her aurora intro; sees Theo leave' },
    { t: 1275, end: 1295, who: ['kit'], where: 'corridor', what: 'Kit repairs vent C-7, burns his hand, walks to the infirmary' },
    { t: 1277, end: 1296, who: ['theo'], where: 'quarters', what: 'Theo takes the trainer pen from his Corvane kit' },
    { t: 1280, end: 1330, who: ['sol'], where: 'infirmary', what: 'Sol on duty' },
    { t: 1285, end: 1330, who: ['juno'], where: 'garden', what: 'Juno in the dome; live 21:30–22:05' },
    { t: 1290, end: 1305, who: ['voss'], where: 'office', what: 'Voss brews Emberleaf' },
    { t: 1292, end: 1318, who: ['mars'], where: 'docking', what: 'Mars collects Bolt from drone SD-14' },
    { t: 1295, end: 1318, who: ['kit'], where: 'infirmary', what: 'Sol treats Kit’s burn' },
    { t: 1297, end: 1300, who: ['theo'], where: 'corridor', what: 'DUSTIN logs the grey suit at 21:38' },
    { t: 1300, end: 1304, who: ['theo', 'voss'], where: 'office', what: 'Visitor pass; medpen swapped; pollen into the pot' },
    { t: 1305, end: 1306, who: ['theo'], where: 'corridor', what: 'DUSTIN logs the grey suit hurrying away at 21:45' },
    { t: 1305, end: 1310, who: ['voss'], where: 'office', what: 'Voss drinks; the dud pen fails; she dies' },
    { t: 1306, end: 1311, who: ['theo'], where: 'quarters', what: 'Recycler rejects MP-4471 at 21:47' },
    { t: 1312, end: 1340, who: ['theo'], where: 'deck', what: 'Theo back on the deck, loudly toasting the gold from 22:00' },
    { t: 1320, who: [], where: 'deck', what: 'Aurora turns gold' },
    { t: 1350, who: ALL, where: 'teahouse', what: 'Everyone waits for the speech' },
    { t: 1352, who: ['sol', 'mars'], where: 'office', what: 'PIP opens the door; Sol and Mars find her' },
  ],
};

export default halcyonAurora;
