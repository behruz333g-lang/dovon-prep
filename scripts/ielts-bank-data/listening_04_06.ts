import type { IeltsListeningPart } from "./types.ts";

export const LISTENING_04_06: IeltsListeningPart[] = [
  // =========================================================================
  // SET 4 — Part 1: Dental Clinic Appointment & Insurance Inquiry
  // =========================================================================
  {
    passage_group_id: "ielts-l-04-p1",
    passage_title: "Dental Clinic Appointment & Insurance Inquiry",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Receptionist: Good morning, Bridgeview Dental Care, this is Hannah speaking. How can I help you today?
Caller: Hi, Hannah. My name is Maya Patel. I'd like to book a routine check-up and a scale and polish, please. I'm a new patient at your clinic.
Receptionist: Welcome to Bridgeview, Maya. Let me just pull up our new-patient registration form. Could you spell your surname for me, just to be sure?
Caller: Yes, it's P-A-T-E-L.
Receptionist: Lovely. And what is your date of birth?
Caller: The fourteenth of September, nineteen ninety-two.
Receptionist: Got it. Now, could I take a contact phone number?
Caller: Sure, it's 07700 900412—oh, sorry, that's my old work mobile. My personal number is 07700 900485.
Receptionist: 07700 900485. Thank you. And your current home address?
Caller: It's 48 Linden Crescent, flat 3B, and the postcode is NW4 7PQ.
Receptionist: Let me check our availability for next week. We have an opening on Tuesday the twelfth at 10:15 a.m. with Dr. Alistair Finch, or Thursday the fourteenth at 2:30 p.m. with Dr. Priya Nair.
Caller: I work mornings on Tuesdays, so Thursday at 2:30 p.m. would be much better. Actually, wait—I have a team call until 2:15, and it takes me twenty minutes to walk over. Do you have anything slightly later on Thursday?
Receptionist: Let's see... Dr. Nair has a cancellation at 3:45 p.m. on Thursday. Would that work?
Caller: Yes, 3:45 p.m. is ideal. Could you also tell me how the billing works with private dental insurance? I'm covered under Meridian Health.
Receptionist: Certainly. We accept Meridian Health, though we ask patients to pay the consultation fee at reception on the day and submit the itemised receipt for reimbursement. Our standard new-patient examination is sixty-five pounds, which includes two digital X-rays. If you also want the hygiene clean, that's an extra fifty pounds, though Meridian usually covers eighty percent of preventive care.
Caller: That's very clear. Should I bring my policy number with me?
Receptionist: Yes, please bring your membership card and a form of photo ID. Also, could you arrive ten minutes early to complete a short medical history questionnaire?
Caller: Will do. Is there parking behind the clinic?
Receptionist: There's no patient parking on-site, I'm afraid, as the courtyard is reserved for staff and deliveries. However, there is a public car park on Station Road, just a three-minute walk away, and the first hour is free if you validate your ticket at the machine.
Caller: Perfect, thank you so much for your help.
Receptionist: You're very welcome, Maya. See you next Thursday at 3:45 p.m.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The caller's surname is Maya ________.",
        options_json: null,
        correct_answer: "Patel",
        explanation: "The caller introduces herself: 'My name is Maya Patel' and spells 'P-A-T-E-L'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Her personal mobile phone number is ________.",
        options_json: null,
        correct_answer: "07700 900485",
        explanation: "After correcting her old work number, she says: 'My personal number is 07700 900485.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "She lives at 48 ________ Crescent, flat 3B.",
        options_json: null,
        correct_answer: "Linden",
        explanation: "She states her address: 'It's 48 Linden Crescent, flat 3B, and the postcode is NW4 7PQ.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why does Maya decline the Tuesday morning appointment?",
        options_json: [
          "She has a conflicting work commitment.",
          "She prefers to see Dr. Priya Nair.",
          "She will be out of town on Tuesday.",
          "She needs time to arrange childcare.",
        ],
        correct_answer: "She has a conflicting work commitment.",
        explanation: "Maya says: 'I work mornings on Tuesdays, so Thursday at 2:30 p.m. would be much better.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Her confirmed appointment on Thursday is at ________ p.m.",
        options_json: null,
        correct_answer: "3:45",
        explanation: "The receptionist offers 'a cancellation at 3:45 p.m. on Thursday' and Maya confirms: 'Yes, 3:45 p.m. is ideal.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The caller's dental insurance provider is ________ Health.",
        options_json: null,
        correct_answer: "Meridian",
        explanation: "Maya says: 'I'm covered under Meridian Health.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The standard new-patient examination costs ________ pounds.",
        options_json: null,
        correct_answer: "sixty-five",
        explanation: "The receptionist explains: 'Our standard new-patient examination is sixty-five pounds, which includes two digital X-rays.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How does the clinic handle Meridian Health insurance claims?",
        options_json: [
          "Patients pay upfront and claim reimbursement with a receipt.",
          "The clinic bills Meridian Health directly after the visit.",
          "Patients must pay a deposit two days before the appointment.",
          "Insurance only covers emergency dental procedures.",
        ],
        correct_answer: "Patients pay upfront and claim reimbursement with a receipt.",
        explanation: "The receptionist says: 'we ask patients to pay the consultation fee at reception on the day and submit the itemised receipt for reimbursement.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Maya is asked to arrive ________ minutes early to fill in a medical history form.",
        options_json: null,
        correct_answer: "ten",
        explanation: "The receptionist asks: 'could you arrive ten minutes early to complete a short medical history questionnaire?'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Where can Maya park when she visits the clinic?",
        options_json: [
          "In a public car park on Station Road",
          "In the clinic courtyard behind the building",
          "Along Linden Crescent with a clinic permit",
          "In the staff bay next to the main entrance",
        ],
        correct_answer: "In a public car park on Station Road",
        explanation: "The receptionist notes: 'there is a public car park on Station Road, just a three-minute walk away'.",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 4 — Part 2: Riverside Art Gallery Visitor Briefing
  // =========================================================================
  {
    passage_group_id: "ielts-l-04-p2",
    passage_title: "Riverside Art Gallery Visitor Briefing",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Guide: Good morning everyone, and welcome to the Riverside Art Gallery. Before you head off to explore our collections, I'd like to share a few practical details and highlight what's on today so you can make the most of your visit.
First, please note that large backpacks, umbrellas, and wet coats must be left in the cloakroom on the lower concourse. Lockers are available free of charge using a refundable one-pound token, which you can collect from the information desk. Small handbags are fine to carry into the exhibition spaces, though we do ask everyone to keep food and bottled drinks sealed inside their bags.
As for photography, non-flash photography for personal use is permitted in all permanent collection rooms. However, in our temporary loan exhibition on the second floor, photography is strictly prohibited due to lender agreements. You'll see clear signage at the entrance to that wing, and our gallery attendants are happy to remind you.
If you'd like deeper context on the artworks, complimentary audio guides are available in six languages at the west kiosk, or you can scan the QR codes beside major pieces using the gallery's free Wi-Fi network.
Now, let me briefly walk you through our four main gallery wings today. In the North Wing, we're hosting "Northern Light", a major retrospective of nineteenth-century coastal landscapes, featuring oil sketches that have rarely left private collections. Over in the East Wing, you'll find our permanent Ceramics & Glassware collection, which traces three centuries of regional studio craft. The South Wing has recently reopened as the Interactive Sound & Light Pavilion, designed especially for families and younger visitors with motion-sensitive installations. Finally, the West Wing houses our Modernist Sculpture Hall, where heavy bronze and stone works are displayed alongside archival drawings.
Before I let you go, a quick note on refreshments: the Riverside Terrace Café on the mezzanine serves hot lunches until 2:30 p.m., and coffee and pastries right up until 4:45 p.m., fifteen minutes before the gallery doors close. We also run a free twenty-minute curator's talk at 1:00 p.m. in the atrium. Enjoy your morning with us!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Visitors must store large backpacks and umbrellas in the ________ on the lower concourse.",
        options_json: null,
        correct_answer: "cloakroom",
        explanation: "The guide states: 'large backpacks, umbrellas, and wet coats must be left in the cloakroom on the lower concourse.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Lockers require a refundable one-pound ________ from the information desk.",
        options_json: null,
        correct_answer: "token",
        explanation: "The guide explains: 'Lockers are available free of charge using a refundable one-pound token, which you can collect from the information desk.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is the gallery's policy on photography?",
        options_json: [
          "Non-flash photos are allowed only in permanent rooms.",
          "Flash photography is allowed if you buy a media pass.",
          "Photos are banned throughout the entire building.",
          "Only tripod-mounted cameras are restricted.",
        ],
        correct_answer: "Non-flash photos are allowed only in permanent rooms.",
        explanation: "The guide says: 'non-flash photography for personal use is permitted in all permanent collection rooms. However, in our temporary loan exhibition on the second floor, photography is strictly prohibited'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complimentary audio guides in six languages can be picked up at the ________ kiosk.",
        options_json: null,
        correct_answer: "west",
        explanation: "The guide mentions: 'complimentary audio guides are available in six languages at the west kiosk'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which exhibition or collection is located in the North Wing?",
        options_json: [
          "19th-century coastal landscapes",
          "Regional ceramics and glassware",
          "Interactive sound and light installations",
          "Modernist bronze and stone sculptures",
        ],
        correct_answer: "19th-century coastal landscapes",
        explanation: "The guide states: 'In the North Wing, we're hosting \"Northern Light\", a major retrospective of nineteenth-century coastal landscapes'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which exhibition or collection is located in the East Wing?",
        options_json: [
          "19th-century coastal landscapes",
          "Regional ceramics and glassware",
          "Interactive sound and light installations",
          "Modernist bronze and stone sculptures",
        ],
        correct_answer: "Regional ceramics and glassware",
        explanation: "The guide says: 'Over in the East Wing, you'll find our permanent Ceramics & Glassware collection, which traces three centuries of regional studio craft.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which exhibition or collection is located in the South Wing?",
        options_json: [
          "19th-century coastal landscapes",
          "Regional ceramics and glassware",
          "Interactive sound and light installations",
          "Modernist bronze and stone sculptures",
        ],
        correct_answer: "Interactive sound and light installations",
        explanation: "The guide notes: 'The South Wing has recently reopened as the Interactive Sound & Light Pavilion, designed especially for families'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which exhibition or collection is located in the West Wing?",
        options_json: [
          "19th-century coastal landscapes",
          "Regional ceramics and glassware",
          "Interactive sound and light installations",
          "Modernist bronze and stone sculptures",
        ],
        correct_answer: "Modernist bronze and stone sculptures",
        explanation: "The guide says: 'Finally, the West Wing houses our Modernist Sculpture Hall, where heavy bronze and stone works are displayed'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Hot lunches at the Riverside Terrace Café are served until ________ p.m.",
        options_json: null,
        correct_answer: "2:30",
        explanation: "The guide says: 'the Riverside Terrace Café on the mezzanine serves hot lunches until 2:30 p.m.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "When does the free curator's talk take place?",
        options_json: [
          "At 1:00 p.m. in the atrium",
          "At 2:30 p.m. on the mezzanine",
          "At 4:45 p.m. in the North Wing",
          "At 12:00 p.m. at the west kiosk",
        ],
        correct_answer: "At 1:00 p.m. in the atrium",
        explanation: "The guide concludes: 'We also run a free twenty-minute curator's talk at 1:00 p.m. in the atrium.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 4 — Part 3: Linguistics Students Reviewing Dialect Survey
  // =========================================================================
  {
    passage_group_id: "ielts-l-04-p3",
    passage_title: "Linguistics Students Reviewing Dialect Survey",
    part_number: 3,
    difficulty: "medium",
    transcript_text: `Tutor: Come in, Leo and Hannah. Sit down. I've read your draft report on the regional dialect survey across the three coastal towns. Overall, the acoustic data looks promising, though I want to unpack a few methodological decisions before you submit the final version.
Student 1 (Leo): Thanks, Dr. Mercer. We were actually a bit worried about our sample balance. In Harbourton, we recruited forty-two participants, whereas in Saltwick we only managed nineteen because the community centre was closed for roof repairs.
Student 2 (Hannah): Right, and I argued we should weight the Saltwick responses statistically so they carry equal influence, though Leo thought we should just go back and collect twenty more interviews next weekend.
Tutor: Going back is noble, Hannah, but with your deadline ten days away, statistical weighting—while clearly acknowledging the smaller sample as a limitation—is much more realistic. What about age distribution?
Student 2 (Hannah): Most of our older speakers were recruited through local bowling clubs, whereas younger speakers came from the technical college. That gave us a neat generational split, though we noticed middle-aged commuters were under-represented.
Tutor: Good that you spotted that. Now, let's talk about your wordlist task. You measured vowel fronting in words like "goose" and "goat". Did the formal reading task trigger style-shifting?
Student 1 (Leo): Definitely. When participants read the isolated word cards, several speakers produced standard southern pronunciations. Yet five minutes later, during the casual map-direction task, they reverted to the local rounded vowel.
Student 2 (Hannah): Which is why we decided to treat the casual map task as our primary dataset for phonetic plotting, and keep the wordlist purely as a baseline comparison.
Tutor: That's a sound analytical move. And how did you handle the audio transcription?
Student 1 (Leo): We initially tried an automated speech-to-text tool, hoping it would save hours, but it kept misinterpreting regional diphthongs and dropping unstressed syllables. So we switched to manual orthographic transcription in Praat, cross-checking every fifth file between the two of us.
Tutor: Smart. Automated tools struggle badly with non-standard varieties. Before Friday, make sure you also revise three things: first, add a spectrogram figure illustrating the Harbourton vowel shift; second, trim the literature review by about four hundred words so the discussion section has room to breathe; and third, double-check your ethics appendix to confirm all participant pseudonyms are consistent.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Why did the students collect fewer interviews in Saltwick?",
        options_json: [
          "The local community centre was undergoing roof repairs.",
          "Residents were reluctant to sign consent forms.",
          "Bad weather cancelled their train to the coast.",
          "The technical college was closed for half-term.",
        ],
        correct_answer: "The local community centre was undergoing roof repairs.",
        explanation: "Leo explains: 'in Saltwick we only managed nineteen because the community centre was closed for roof repairs.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What does Dr. Mercer advise regarding the smaller Saltwick sample?",
        options_json: [
          "Use statistical weighting and note the limitation.",
          "Return to Saltwick next weekend for twenty more interviews.",
          "Exclude Saltwick entirely from the final comparison.",
          "Combine Saltwick data with Harbourton data.",
        ],
        correct_answer: "Use statistical weighting and note the limitation.",
        explanation: "Dr. Mercer says: 'statistical weighting—while clearly acknowledging the smaller sample as a limitation—is much more realistic.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Which demographic group was under-represented in the survey? Middle-aged ________.",
        options_json: null,
        correct_answer: "commuters",
        explanation: "Hannah notes: 'we noticed middle-aged commuters were under-represented.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What happened when participants read the isolated word cards?",
        options_json: [
          "They shifted toward standard southern pronunciations.",
          "They spoke too quietly for the microphones to capture.",
          "They exaggerated their local accent intentionally.",
          "They skipped unfamiliar dialect vocabulary.",
        ],
        correct_answer: "They shifted toward standard southern pronunciations.",
        explanation: "Leo observes: 'When participants read the isolated word cards, several speakers produced standard southern pronunciations.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The students used the casual ________ task as their primary dataset for phonetic plotting.",
        options_json: null,
        correct_answer: "map",
        explanation: "Hannah states: 'we decided to treat the casual map task as our primary dataset for phonetic plotting'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why did the students abandon the automated speech-to-text tool?",
        options_json: [
          "It misread regional diphthongs and dropped unstressed syllables.",
          "The university licence expired mid-project.",
          "It could not export files compatible with Praat.",
          "It took longer to upload audio than transcribe manually.",
        ],
        correct_answer: "It misread regional diphthongs and dropped unstressed syllables.",
        explanation: "Leo says: 'it kept misinterpreting regional diphthongs and dropping unstressed syllables.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "To ensure reliability, the students cross-checked every ________ file manually.",
        options_json: null,
        correct_answer: "fifth",
        explanation: "Leo explains they switched to manual transcription, 'cross-checking every fifth file between the two of us.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "What visual addition does Dr. Mercer request for the Harbourton data?",
        options_json: [
          "A spectrogram figure",
          "A shorter literature review",
          "Consistent participant pseudonyms",
          "An expanded ethics consent form",
        ],
        correct_answer: "A spectrogram figure",
        explanation: "Dr. Mercer instructs: 'first, add a spectrogram figure illustrating the Harbourton vowel shift'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which section does Dr. Mercer say should be reduced by roughly 400 words?",
        options_json: [
          "A spectrogram figure",
          "A shorter literature review",
          "Consistent participant pseudonyms",
          "An expanded ethics consent form",
        ],
        correct_answer: "A shorter literature review",
        explanation: "Dr. Mercer says: 'second, trim the literature review by about four hundred words so the discussion section has room to breathe'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "What must the students verify in their ethics appendix?",
        options_json: [
          "A spectrogram figure",
          "A shorter literature review",
          "Consistent participant pseudonyms",
          "An expanded ethics consent form",
        ],
        correct_answer: "Consistent participant pseudonyms",
        explanation: "Dr. Mercer concludes: 'third, double-check your ethics appendix to confirm all participant pseudonyms are consistent.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 4 — Part 4: Lecture on Ice Core Paleoclimatology
  // =========================================================================
  {
    passage_group_id: "ielts-l-04-p4",
    passage_title: "Lecture on Ice Core Paleoclimatology",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Lecturer: Today we're examining how paleoclimatologists reconstruct Earth's ancient atmosphere using deep ice cores drilled from polar ice sheets. Unlike ocean sediment cores, which record climate indirectly through fossilized shells, Antarctic and Greenland ice cores preserve actual microscopic samples of prehistoric air.
Let's begin with how those air samples get trapped. Snowflakes falling on an ice sheet don't immediately turn into solid ice. Instead, they accumulate as a porous, granular layer known as firn. Over decades or centuries, as fresh snow piles on top, the weight compresses the firn until, at a depth of roughly sixty to one hundred metres, the air passages seal off completely. That transition creates tiny bubbles—essentially time capsules of the atmosphere at the moment of closure. Notice, however, a crucial chronological subtlety: because air continues to diffuse downward through the porous firn, the trapped gas is always younger than the surrounding ice crystals. Paleoclimatologists call this offset the gas-ice age difference, and accounting for it is vital when comparing temperature shifts with carbon dioxide changes.
How do we read ancient temperatures from the ice itself? The key lies in stable isotopes of oxygen and hydrogen within the water molecules. Water containing the heavier isotope oxygen-18 condenses more readily than water with the lighter oxygen-16. As moist air travels from warm equatorial oceans toward the poles, it cools and drops precipitation enriched in oxygen-18 along the way. Consequently, by the time air masses reach interior Antarctica, they are heavily depleted in the heavier isotope—and the colder the local climate, the stronger that depletion becomes. Measuring the ratio of oxygen-18 to oxygen-16 therefore gives us a remarkably accurate paleothermometer.
To establish a precise timeline down the core, researchers combine several dating methods. Near the surface, annual seasonal layers are visible to the naked eye, much like tree rings. Deeper down, where immense pressure thins those layers to millimetres, scientists rely on electrical conductivity profiles and microscopic volcanic ash horizons—known as tephra layers—whose eruption dates are independently known.
The longest continuous ice core record to date comes from Dome C in East Antarctica, drilled by the EPICA project. Reaching a depth of over three thousand two hundred metres, it spans eight hundred thousand years, capturing eight full glacial-interglacial cycles. Crucially, these cores confirm that atmospheric carbon dioxide and methane concentrations varied in tight lockstep with polar temperatures throughout that entire period, yet modern industrial emissions have pushed carbon dioxide far beyond anything seen in the eight-hundred-thousand-year archive.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Polar ice cores are unique because they preserve microscopic samples of prehistoric ________.",
        options_json: null,
        correct_answer: "air",
        explanation: "The lecturer states: 'Antarctic and Greenland ice cores preserve actual microscopic samples of prehistoric air.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Accumulated snow forms a porous, granular layer called ________ before sealing into solid ice.",
        options_json: null,
        correct_answer: "firn",
        explanation: "The lecturer explains: 'they accumulate as a porous, granular layer known as firn.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why is trapped gas inside an ice core younger than the surrounding ice?",
        options_json: [
          "Air keeps diffusing downward through porous snow before pores seal.",
          "Melting and refreezing replace older gases with modern air.",
          "Drilling fluid contaminates the upper layers of the core.",
          "Carbon dioxide reacts chemically with ice crystals over time.",
        ],
        correct_answer: "Air keeps diffusing downward through porous snow before pores seal.",
        explanation: "The lecturer says: 'because air continues to diffuse downward through the porous firn, the trapped gas is always younger than the surrounding ice crystals.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Water containing the heavier isotope ________ condenses more easily as air moves poleward.",
        options_json: null,
        correct_answer: "oxygen-18",
        explanation: "The lecturer notes: 'Water containing the heavier isotope oxygen-18 condenses more readily than water with the lighter oxygen-16.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What does a stronger depletion of oxygen-18 in Antarctic ice indicate?",
        options_json: [
          "A colder local climate at the time of snowfall",
          "Higher global sea levels during an interglacial",
          "Increased volcanic activity near the equator",
          "Faster wind speeds across the Southern Ocean",
        ],
        correct_answer: "A colder local climate at the time of snowfall",
        explanation: "The lecturer explains: 'the colder the local climate, the stronger that depletion becomes.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In upper core sections, annual ________ layers can be counted visually like tree rings.",
        options_json: null,
        correct_answer: "seasonal",
        explanation: "The lecturer says: 'Near the surface, annual seasonal layers are visible to the naked eye, much like tree rings.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Deep in the core, scientists use volcanic ash horizons known as ________ layers to anchor dates.",
        options_json: null,
        correct_answer: "tephra",
        explanation: "The lecturer mentions: 'microscopic volcanic ash horizons—known as tephra layers—whose eruption dates are independently known.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The longest continuous ice core record was drilled at ________ in East Antarctica.",
        options_json: null,
        correct_answer: "Dome C",
        explanation: "The lecturer states: 'The longest continuous ice core record to date comes from Dome C in East Antarctica'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The EPICA core spans eight hundred thousand years and captures ________ glacial-interglacial cycles.",
        options_json: null,
        correct_answer: "eight",
        explanation: "The lecturer notes: 'it spans eight hundred thousand years, capturing eight full glacial-interglacial cycles.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What is the main conclusion drawn from comparing the EPICA record with modern data?",
        options_json: [
          "Current industrial CO2 levels exceed anything in the 800,000-year archive.",
          "Methane concentrations have remained stable since the last ice age.",
          "Polar temperatures always shift independently of greenhouse gases.",
          "Ice cores cannot reliably measure carbon dioxide beyond 100,000 years.",
        ],
        correct_answer: "Current industrial CO2 levels exceed anything in the 800,000-year archive.",
        explanation: "The lecturer concludes: 'modern industrial emissions have pushed carbon dioxide far beyond anything seen in the eight-hundred-thousand-year archive.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // SET 5 — Part 1: Weekend Pottery Workshop Enrollment
  // =========================================================================
  {
    passage_group_id: "ielts-l-05-p1",
    passage_title: "Weekend Pottery Workshop Enrollment",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Coordinator: Hello, Clayworks Studio, Marcus speaking. How can I help?
Caller: Hi Marcus, I'm calling to sign up for your beginner's weekend pottery workshop. My name is Liam Brooks.
Coordinator: Great to hear from you, Liam. Let me open the registration screen. Could you give me your email address so we can send the joining instructions?
Caller: Sure, it's liam.brooks@mailbox.co.uk—actually, wait, I've been having trouble with that account. Please use l.brooks@fastpost.net instead.
Coordinator: Got it, l.brooks@fastpost.net. Now, we have two weekend dates left this month: the sixteenth to seventeenth of October, or the twenty-third to twenty-fourth. Which suits you better?
Caller: The twenty-third and twenty-fourth of October, please. I'm visiting family on the earlier weekend.
Coordinator: No problem, I'll put you down for the twenty-third. Have you ever used a potter's wheel before?
Caller: Never—I'm a complete beginner, though I did a bit of hand-building at school years ago.
Coordinator: That's completely fine. Our weekend intensive starts with centring stoneware clay on the wheel on Saturday morning, then trimming and glazing on Sunday afternoon. The studio is at 19 Foundry Lane, right behind the old brick bakery.
Caller: Okay, 19 Foundry Lane. What's included in the course fee?
Coordinator: The standard fee is one hundred and forty pounds, which covers all tuition, studio aprons, tools, and your first five kilograms of clay. If you make extra pieces beyond that, additional clay is six pounds per kilogram. Oh, and kiln firing is included for up to four finished pots.
Caller: That sounds very reasonable. Do I need to bring anything special on Saturday morning?
Coordinator: Just wear old trainers or flat shoes you don't mind getting dusty, and tie back long hair if needed. Please trim your fingernails short before coming, as long nails can tear the wet clay wall while throwing.
Caller: Good tip! When can I collect my finished pieces?
Coordinator: Because pots have to dry slowly before their first bisque firing and then go through a glaze firing, they'll be ready for collection three weeks after the workshop. We'll email you once they're out of the kiln.
Caller: Brilliant. How do I pay?
Coordinator: You can pay a fifty-pound deposit by card over the phone today, or pay the full amount online via the link I'll email you within an hour.
Caller: I'll pay the full amount online once the link arrives. Thanks very much, Marcus!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The caller's full name is Liam ________.",
        options_json: null,
        correct_answer: "Brooks",
        explanation: "The caller introduces himself: 'My name is Liam Brooks.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "His preferred email address is ________.",
        options_json: null,
        correct_answer: "l.brooks@fastpost.net",
        explanation: "After correcting himself, Liam says: 'Please use l.brooks@fastpost.net instead.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Which weekend does Liam choose for the workshop?",
        options_json: [
          "23–24 October",
          "16–17 October",
          "30–31 October",
          "9–10 October",
        ],
        correct_answer: "23–24 October",
        explanation: "Liam chooses: 'The twenty-third and twenty-fourth of October, please. I'm visiting family on the earlier weekend.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The studio is located at 19 ________ Lane.",
        options_json: null,
        correct_answer: "Foundry",
        explanation: "Marcus states: 'The studio is at 19 Foundry Lane, right behind the old brick bakery.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The standard workshop fee is one hundred and ________ pounds.",
        options_json: null,
        correct_answer: "forty",
        explanation: "Marcus says: 'The standard fee is one hundred and forty pounds, which covers all tuition, studio aprons, tools, and your first five kilograms of clay.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Kiln firing is included in the fee for up to ________ finished pots.",
        options_json: null,
        correct_answer: "four",
        explanation: "Marcus notes: 'kiln firing is included for up to four finished pots.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why does Marcus advise trimming fingernails short?",
        options_json: [
          "Long nails can tear wet clay while throwing on the wheel.",
          "Glaze stains under fingernails are difficult to wash off.",
          "Long nails can scratch the wooden studio aprons.",
          "Health and safety rules ban long nails near kilns.",
        ],
        correct_answer: "Long nails can tear wet clay while throwing on the wheel.",
        explanation: "Marcus explains: 'long nails can tear the wet clay wall while throwing.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Participants are advised to wear old trainers or flat ________.",
        options_json: null,
        correct_answer: "shoes",
        explanation: "Marcus says: 'Just wear old trainers or flat shoes you don't mind getting dusty'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Finished pots will be ready for collection ________ weeks after the workshop.",
        options_json: null,
        correct_answer: "three",
        explanation: "Marcus states: 'they'll be ready for collection three weeks after the workshop.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How does Liam decide to pay for the course?",
        options_json: [
          "He will pay the full amount via an emailed online link.",
          "He will pay a fifty-pound deposit by card over the phone.",
          "He will bring cash to the studio on Saturday morning.",
          "He will transfer the fee after collecting his pots.",
        ],
        correct_answer: "He will pay the full amount via an emailed online link.",
        explanation: "Liam says: 'I'll pay the full amount online once the link arrives.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 5 — Part 2: National Wildlife Sanctuary Trail Guide
  // =========================================================================
  {
    passage_group_id: "ielts-l-05-p2",
    passage_title: "National Wildlife Sanctuary Trail Guide",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Ranger: Welcome to the Alderfen National Wildlife Sanctuary! I'm Ranger Tessa, and before you set out on the trails this morning, I'd like to give you an update on path conditions, our four main habitat zones, and a few simple rules that keep our wildlife undisturbed.
First, an important trail notice: the raised wooden boardwalk across the northern reedbeds is currently closed for plank replacement after last month's heavy rains. You can still reach the North Observation Tower by taking the gravel Ridge Path, which adds about fifteen minutes to the loop. Please do not duck under the barrier tape, as the exposed marsh mud is unstable.
Second, a reminder about dogs and drones: while assistance dogs are always welcome, pet dogs are not permitted anywhere inside the sanctuary fence, even on a short lead, because ground-nesting birds abandon their nests at the scent of predators. Similarly, recreational drones are strictly banned across the entire reserve.
Now let me introduce our four signature trail zones on your folding map. Zone A, the Willow Fen, is famous for its dawn chorus of reed warblers and its newly installed timber bird hide overlooking the open lagoon. Zone B, the Ancient Oakwood, contains four-hundred-year-old pollarded oaks and is the best place to spot purple emperor butterflies high in the canopy during warm afternoons. Zone C, the Chalk Grassland, is grazed gently by belted Galloway cattle to prevent scrub encroachment; look out for rare wild orchids blooming along the south-facing slope. Finally, Zone D, the Coastal Saltmarsh, is a vital high-tide roost for overwintering curlews and oystercatchers—just check the tide table at the visitor centre before walking out to the spit.
If you're interested in conservation work, our volunteer team is out near the West Gate today removing invasive Himalayan balsam by hand. Feel free to stop and chat with them, or pick up a free spotter's checklist from the café counter when you return. Enjoy a peaceful walk!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The wooden boardwalk across the northern ________ is closed for plank replacement.",
        options_json: null,
        correct_answer: "reedbeds",
        explanation: "Ranger Tessa announces: 'the raised wooden boardwalk across the northern reedbeds is currently closed for plank replacement'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Visitors can still reach the North Observation Tower via the gravel ________ Path.",
        options_json: null,
        correct_answer: "Ridge",
        explanation: "She advises: 'You can still reach the North Observation Tower by taking the gravel Ridge Path'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why are pet dogs prohibited inside the sanctuary?",
        options_json: [
          "Their scent causes ground-nesting birds to abandon nests.",
          "They often chase the belted Galloway cattle.",
          "The marsh mud is toxic to domestic animals.",
          "They damage the newly replaced wooden boardwalks.",
        ],
        correct_answer: "Their scent causes ground-nesting birds to abandon nests.",
        explanation: "Ranger Tessa explains: 'ground-nesting birds abandon their nests at the scent of predators.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which feature is associated with Zone A (Willow Fen)?",
        options_json: [
          "Timber bird hide overlooking a lagoon",
          "Four-hundred-year-old pollarded oaks",
          "Wild orchids on a grazed slope",
          "High-tide roost for curlews and oystercatchers",
        ],
        correct_answer: "Timber bird hide overlooking a lagoon",
        explanation: "She says: 'Zone A, the Willow Fen, is famous for its dawn chorus of reed warblers and its newly installed timber bird hide overlooking the open lagoon.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which feature is associated with Zone B (Ancient Oakwood)?",
        options_json: [
          "Timber bird hide overlooking a lagoon",
          "Four-hundred-year-old pollarded oaks",
          "Wild orchids on a grazed slope",
          "High-tide roost for curlews and oystercatchers",
        ],
        correct_answer: "Four-hundred-year-old pollarded oaks",
        explanation: "She notes: 'Zone B, the Ancient Oakwood, contains four-hundred-year-old pollarded oaks'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which feature is associated with Zone C (Chalk Grassland)?",
        options_json: [
          "Timber bird hide overlooking a lagoon",
          "Four-hundred-year-old pollarded oaks",
          "Wild orchids on a grazed slope",
          "High-tide roost for curlews and oystercatchers",
        ],
        correct_answer: "Wild orchids on a grazed slope",
        explanation: "She says: 'Zone C, the Chalk Grassland, is grazed gently by belted Galloway cattle... look out for rare wild orchids blooming along the south-facing slope.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which feature is associated with Zone D (Coastal Saltmarsh)?",
        options_json: [
          "Timber bird hide overlooking a lagoon",
          "Four-hundred-year-old pollarded oaks",
          "Wild orchids on a grazed slope",
          "High-tide roost for curlews and oystercatchers",
        ],
        correct_answer: "High-tide roost for curlews and oystercatchers",
        explanation: "She explains: 'Zone D, the Coastal Saltmarsh, is a vital high-tide roost for overwintering curlews and oystercatchers'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What should visitors check before walking out to the Coastal Saltmarsh spit?",
        options_json: [
          "The tide table at the visitor centre",
          "The wind forecast on the café board",
          "Whether the cattle have been moved",
          "Whether volunteers have cleared the path",
        ],
        correct_answer: "The tide table at the visitor centre",
        explanation: "She advises: 'just check the tide table at the visitor centre before walking out to the spit.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Volunteers near the West Gate are removing invasive Himalayan ________ by hand.",
        options_json: null,
        correct_answer: "balsam",
        explanation: "She mentions: 'our volunteer team is out near the West Gate today removing invasive Himalayan balsam by hand.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Visitors can pick up a free spotter's ________ from the café counter.",
        options_json: null,
        correct_answer: "checklist",
        explanation: "She concludes: 'pick up a free spotter's checklist from the café counter when you return.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 5 — Part 3: Architecture Students Planning Timber Pavilion
  // =========================================================================
  {
    passage_group_id: "ielts-l-05-p3",
    passage_title: "Architecture Students Planning Timber Pavilion",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Tutor: Alright, Nadia and Owen, let's review your structural proposal for the temporary timber pavilion in the university quad. The aesthetic form is striking—that cantilevered canopy really draws people in—but I want to test your engineering assumptions before the design jury next week.
Student 1 (Nadia): Sure, Dr. Vance. We originally planned to mill the entire frame from solid European oak, since it weathers beautifully without chemical treatment.
Student 2 (Owen): Right, though when we priced it with the local timber yard, solid oak blew our material budget by forty percent. So we switched the primary beams to cross-laminated spruce—CLT—and kept oak strictly for the exposed bench seating.
Tutor: Sensible compromise. Now, what about lateral stability? That asymmetric roof has a four-metre overhang on the west side. In November gusts, uplift forces on a light timber canopy can be brutal.
Student 2 (Owen): We ran a quick wind-load check in our CAD plugin and realised simple steel angle brackets wouldn't resist torsion. So we've introduced diagonal tension rods in stainless steel at the rear bays, anchored down to concrete pad footings.
Tutor: Wait—concrete footings in the central quad? Estates Management won't let you pour permanent concrete into the historic lawn!
Student 1 (Nadia): Oh, we actually checked that with Estates on Monday! Instead of poured concrete, we're using removable helical screw piles—steel shafts driven into the turf that can be unscrewed without leaving a trace when the pavilion is dismantled in spring.
Tutor: Excellent foresight. That will impress the jury. What about moisture protection where the timber columns meet the ground?
Student 1 (Nadia): We've specified galvanised steel shoe plates that elevate each column base fifty millimetres above the grass, preventing capillary wicking from wet soil.
Tutor: Good. Now, looking at your fabrication schedule, you've allocated three days for on-site assembly. Is that realistic for six student volunteers?
Student 2 (Owen): Only if we pre-drill all mortise-and-tenon joints in the workshop using the CNC router. If we try cutting joints on site, we'll lose a whole week.
Tutor: Agreed. Before the jury presentation, let's assign three final polish tasks: Nadia, update the section drawing to show the helical screw piles clearly; Owen, prepare a one-page lifecycle carbon comparison between oak and CLT; and both of you should run a acoustic reverberation check under the canopy so spoken-word events don't echo.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Why did the students switch the primary beams from solid oak to cross-laminated spruce?",
        options_json: [
          "Solid oak exceeded their material budget by forty percent.",
          "Oak was too heavy for the university workshop crane.",
          "Spruce requires less maintenance in wet winter weather.",
          "The local timber yard had run out of seasoned oak.",
        ],
        correct_answer: "Solid oak exceeded their material budget by forty percent.",
        explanation: "Owen explains: 'solid oak blew our material budget by forty percent. So we switched the primary beams to cross-laminated spruce'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The students kept solid oak only for the exposed ________ seating.",
        options_json: null,
        correct_answer: "bench",
        explanation: "Owen says they 'kept oak strictly for the exposed bench seating.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "To resist torsion from wind uplift, they added diagonal ________ rods in stainless steel.",
        options_json: null,
        correct_answer: "tension",
        explanation: "Owen states: 'we've introduced diagonal tension rods in stainless steel at the rear bays'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How did the students solve the restriction against pouring concrete in the historic quad?",
        options_json: [
          "They chose removable helical screw piles driven into the turf.",
          "They weighted the frame down with removable sandbags.",
          "They bolted the columns directly onto existing stone paving.",
          "They relocated the pavilion to a tarmac car park.",
        ],
        correct_answer: "They chose removable helical screw piles driven into the turf.",
        explanation: "Nadia explains: 'Instead of poured concrete, we're using removable helical screw piles—steel shafts driven into the turf that can be unscrewed without leaving a trace'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Galvanised steel shoe plates raise each column base ________ millimetres above the grass.",
        options_json: null,
        correct_answer: "fifty",
        explanation: "Nadia specifies: 'galvanised steel shoe plates that elevate each column base fifty millimetres above the grass'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What makes the three-day on-site assembly schedule feasible?",
        options_json: [
          "Pre-drilling all joints in the workshop with a CNC router",
          "Hiring two professional carpenters to lead the volunteers",
          "Simplifying the roof into a flat single-span deck",
          "Using rapid-setting structural adhesives instead of bolts",
        ],
        correct_answer: "Pre-drilling all joints in the workshop with a CNC router",
        explanation: "Owen says: 'Only if we pre-drill all mortise-and-tenon joints in the workshop using the CNC router.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The pavilion will be dismantled in ________.",
        options_json: null,
        correct_answer: "spring",
        explanation: "Nadia notes the screw piles can be removed 'when the pavilion is dismantled in spring.'",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which final task is assigned specifically to Nadia?",
        options_json: [
          "Update the section drawing with screw piles",
          "Write a one-page lifecycle carbon comparison",
          "Check acoustic reverberation under the canopy",
          "Submit the material invoice to Estates",
        ],
        correct_answer: "Update the section drawing with screw piles",
        explanation: "Dr. Vance says: 'Nadia, update the section drawing to show the helical screw piles clearly'.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which final task is assigned specifically to Owen?",
        options_json: [
          "Update the section drawing with screw piles",
          "Write a one-page lifecycle carbon comparison",
          "Check acoustic reverberation under the canopy",
          "Submit the material invoice to Estates",
        ],
        correct_answer: "Write a one-page lifecycle carbon comparison",
        explanation: "Dr. Vance instructs: 'Owen, prepare a one-page lifecycle carbon comparison between oak and CLT'.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which final task must both students complete together?",
        options_json: [
          "Update the section drawing with screw piles",
          "Write a one-page lifecycle carbon comparison",
          "Check acoustic reverberation under the canopy",
          "Submit the material invoice to Estates",
        ],
        correct_answer: "Check acoustic reverberation under the canopy",
        explanation: "Dr. Vance says: 'both of you should run a acoustic reverberation check under the canopy so spoken-word events don't echo.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // SET 5 — Part 4: Lecture on Behavioral Game Theory in Auctions
  // =========================================================================
  {
    passage_group_id: "ielts-l-05-p4",
    passage_title: "Lecture on Behavioral Game Theory in Auctions",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Lecturer: Good afternoon. Last week we covered classical auction theory, which assumes every bidder is a coldly rational maximizer with unlimited computational power. Today, we turn to behavioral game theory—what actually happens when real human beings sit down to bid.
Let's start with the famous Vickrey auction, also known as a second-price sealed-bid auction. In theory, it is remarkably elegant: each participant submits a secret bid, the highest bidder wins, and the winner pays not their own bid, but the second-highest bid. Standard theory proves that bidding your true private valuation is a dominant strategy—you can never gain by shading your bid downward or inflating it upward. Yet in controlled laboratory experiments, over sixty percent of participants routinely overbid in second-price auctions. Why? Behavioral economists point to two psychological forces: first, a competitive "joy of winning" that adds non-monetary utility, and second, a failure to grasp the strategic decoupling between what you bid and what you pay.
Now contrast this with common-value auctions—think of oil drilling leases or telecom spectrum licences—where the item has the same objective worth to everyone, though nobody knows that exact worth beforehand. Each firm estimates the value independently. Here, rational bidders must guard against the "winner's curse": if you win, it is likely because your estimate was the most overly optimistic of the entire group. To avoid losing money, you should shade your bid downward to account for this selection bias. Remarkably, even experienced executives in field studies frequently fail to shade sufficiently, suffering systematic losses—a phenomenon explained by limited strategic depth, often modelled as level-k reasoning. A level-zero bidder bids naively on their raw estimate, while a level-one bidder best-responds to level-zero opponents, and few real players think more than two steps ahead.
Finally, consider ascending English auctions versus descending Dutch auctions. Classical theory predicts identical expected revenue when bidders have independent private values. Yet in practice, Dutch auctions—where a clock ticks downward until someone stops it—tend to generate slightly higher prices when bidders are risk-averse, because impatient buyers fear losing out at the last second, whereas in English auctions, social momentum and "auction fever" can push late-stage bids above rational ceilings. Understanding these behavioral deviations helps regulators design fairer public procurement and spectrum sales.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "In a Vickrey auction, the highest bidder wins but pays the ________-highest bid.",
        options_json: null,
        correct_answer: "second",
        explanation: "The lecturer states: 'the highest bidder wins, and the winner pays not their own bid, but the second-highest bid.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What does classical theory predict is the optimal strategy in a Vickrey auction?",
        options_json: [
          "Bidding your exact private valuation",
          "Shading your bid slightly below your valuation",
          "Waiting to observe other players' bids first",
          "Inflating your bid to intimidate rivals",
        ],
        correct_answer: "Bidding your exact private valuation",
        explanation: "The lecturer explains: 'Standard theory proves that bidding your true private valuation is a dominant strategy'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In lab experiments, over ________ percent of participants overbid in second-price auctions.",
        options_json: null,
        correct_answer: "sixty",
        explanation: "The lecturer notes: 'in controlled laboratory experiments, over sixty percent of participants routinely overbid in second-price auctions.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Overbidding in lab experiments is partly driven by a competitive ________ of winning.",
        options_json: null,
        correct_answer: "joy",
        explanation: "The lecturer cites: 'first, a competitive \"joy of winning\" that adds non-monetary utility'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What defines a common-value auction such as an oil lease sale?",
        options_json: [
          "The item has the same objective value to all bidders, though unknown in advance.",
          "Every bidder values the item differently based on personal taste.",
          "The seller reveals the exact reserve price before bidding starts.",
          "Only government agencies are permitted to submit sealed bids.",
        ],
        correct_answer: "The item has the same objective value to all bidders, though unknown in advance.",
        explanation: "The lecturer defines common-value auctions as ones 'where the item has the same objective worth to everyone, though nobody knows that exact worth beforehand.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Winning a common-value auction often means your estimate was the most overly ________.",
        options_json: null,
        correct_answer: "optimistic",
        explanation: "The lecturer explains the winner's curse: 'if you win, it is likely because your estimate was the most overly optimistic of the entire group.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Limited strategic depth in human bidders is often modelled as ________-k reasoning.",
        options_json: null,
        correct_answer: "level",
        explanation: "The lecturer refers to 'limited strategic depth, often modelled as level-k reasoning.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "According to the lecture, how many steps ahead do most real players think in level-k reasoning?",
        options_json: [
          "No more than two steps",
          "At least five steps",
          "Exactly four steps",
          "Infinite steps under equilibrium",
        ],
        correct_answer: "No more than two steps",
        explanation: "The lecturer observes: 'few real players think more than two steps ahead.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Dutch auctions can yield slightly higher prices when bidders are ________-averse.",
        options_json: null,
        correct_answer: "risk",
        explanation: "The lecturer states: 'Dutch auctions... tend to generate slightly higher prices when bidders are risk-averse'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In English auctions, social momentum and auction ________ can push bids above rational ceilings.",
        options_json: null,
        correct_answer: "fever",
        explanation: "The lecturer notes: 'in English auctions, social momentum and \"auction fever\" can push late-stage bids above rational ceilings.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // SET 6 — Part 1: Lost Luggage Airline Claim Call
  // =========================================================================
  {
    passage_group_id: "ielts-l-06-p1",
    passage_title: "Lost Luggage Airline Claim Call",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Agent: Good afternoon, Northern Sky Airways Baggage Tracing, this is David speaking. How can I assist you?
Passenger: Hello David, I landed in Edinburgh two hours ago and my checked suitcase never arrived on the carousel. My name is Claire Evans.
Agent: I'm very sorry to hear that, Ms. Evans. Let's get a Property Irregularity Report started right away. Could you give me your flight number?
Passenger: Yes, it was NS 418—oh, wait, no, that was my outbound flight last week. Today's return flight from Frankfurt was NS 429.
Agent: NS 429 from Frankfurt, thank you. Do you have the six-digit baggage tag reference from your boarding pass?
Passenger: Let me check... yes, it's 709412.
Agent: Perfect. Now, could you describe the missing bag? What size, colour, and brand is it?
Passenger: It's a medium hard-shell suitcase, dark navy blue, made by Samsonite. Oh, and there's a bright yellow ribbon tied around the top handle so it stands out.
Agent: Dark navy Samsonite, medium hard-shell, with a yellow ribbon. That's very helpful. Where are you staying in Edinburgh so we can arrange courier delivery once it's located?
Passenger: I'm at the Caledonian Crest Hotel, 14 Princes Terrace—sorry, 14 Queensferry Terrace, room 308.
Agent: 14 Queensferry Terrace, room 308. And what's the best phone number for the courier to text before delivery?
Passenger: 07911 334820.
Agent: Great. Our tracking system shows a bag matching your tag was held in Frankfurt due to a tight connection, and it's scheduled on tonight's 9:15 p.m. flight. That means our courier should deliver it to your hotel tomorrow morning between nine and twelve.
Passenger: Oh, that's a relief! In the meantime, all my toiletries and a spare shirt are inside. Can I claim for essential items tonight?
Agent: Yes, of course. You're entitled to up to seventy-five pounds for emergency toiletries and basic clothing. Just keep your itemised receipts and upload photos of them through our website within seven days, and we'll reimburse your bank account directly.
Passenger: Thank you, David. Will you email me the claim reference number?
Agent: Yes, I'm sending it to your booking email right now—your file reference is EDI-8821.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The passenger's name is Claire ________.",
        options_json: null,
        correct_answer: "Evans",
        explanation: "The passenger says: 'My name is Claire Evans.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Her return flight from Frankfurt was ________.",
        options_json: null,
        correct_answer: "NS 429",
        explanation: "After correcting NS 418, she says: 'Today's return flight from Frankfurt was NS 429.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The six-digit baggage tag reference is ________.",
        options_json: null,
        correct_answer: "709412",
        explanation: "She reads from her boarding pass: 'yes, it's 709412.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What distinctive feature helps identify Claire's suitcase?",
        options_json: [
          "A bright yellow ribbon on the top handle",
          "A red leather luggage tag with her initials",
          "A reflective stripe along the zipper",
          "A broken wheel on the left corner",
        ],
        correct_answer: "A bright yellow ribbon on the top handle",
        explanation: "Claire mentions: 'there's a bright yellow ribbon tied around the top handle so it stands out.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "She is staying at the Caledonian Crest Hotel on 14 ________ Terrace.",
        options_json: null,
        correct_answer: "Queensferry",
        explanation: "She corrects herself: '14 Princes Terrace—sorry, 14 Queensferry Terrace, room 308.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The courier should text her on ________ before delivering the bag.",
        options_json: null,
        correct_answer: "07911 334820",
        explanation: "Claire gives her mobile number: '07911 334820.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why was the suitcase delayed in Frankfurt?",
        options_json: [
          "It missed the transfer due to a tight connection.",
          "It was held for an extra customs inspection.",
          "A baggage conveyor belt broke down at the terminal.",
          "The aircraft exceeded its maximum cargo weight.",
        ],
        correct_answer: "It missed the transfer due to a tight connection.",
        explanation: "David explains: 'a bag matching your tag was held in Frankfurt due to a tight connection'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The courier is expected to deliver the bag tomorrow morning between ________ and twelve.",
        options_json: null,
        correct_answer: "nine",
        explanation: "David says: 'our courier should deliver it to your hotel tomorrow morning between nine and twelve.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "She can claim up to ________ pounds for emergency toiletries and basic clothing.",
        options_json: null,
        correct_answer: "seventy-five",
        explanation: "David states: 'You're entitled to up to seventy-five pounds for emergency toiletries and basic clothing.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How must Claire submit her emergency purchase receipts?",
        options_json: [
          "Upload photos of them on the airline's website within seven days",
          "Mail the original paper receipts to Edinburgh Airport",
          "Hand them to the baggage courier when the suitcase arrives",
          "Bring them to the airport check-in desk on her next trip",
        ],
        correct_answer: "Upload photos of them on the airline's website within seven days",
        explanation: "David instructs: 'upload photos of them through our website within seven days, and we'll reimburse your bank account directly.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 6 — Part 2: University Library Induction Tour
  // =========================================================================
  {
    passage_group_id: "ielts-l-06-p2",
    passage_title: "University Library Induction Tour",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Librarian: Welcome to the Hartley University Library! I'm Evelyn, the Head of User Services, and over the next few minutes I'll explain how to navigate the building, borrow materials, and make use of our specialist spaces.
First, your student smartcard is your key to everything here. You'll need it to pass through the entry turnstiles, borrow books at the self-service kiosks, and release print jobs at any photocopier. During semester time, the main building is open until midnight, while our Ground Floor 24-Hour Study Wing remains accessible all night—just tap your smartcard at the side door after midnight.
Undergraduates can borrow up to twenty standard-loan books at a time for four weeks. If a book you need is out on loan, you can place a recall request online; the current borrower then has seven days to return it. Please keep an eye on your university email for recall notices, because overdue fines on recalled items rise to two pounds per day.
Now let's take a quick mental tour of the four floors. On the Ground Floor, right behind the welcome desk, you'll find the IT Helpdesk & Digital Media Lab, where you can borrow laptops, microphones, and video cameras for forty-eight-hour loans. Up on the First Floor is our Collaborative Group Zone, featuring glass-walled project pods you can book in two-hour slots for group presentations. The Second Floor houses the Main Humanities & Social Sciences Stacks alongside individual carrels for quiet, low-conversation study. Finally, the Third Floor is designated as our Strict Silent Reading Room—no phone calls, no whispering, and keyboards must be kept quiet—plus it holds the Special Collections & Rare Books Archive, which requires an advance appointment.
If you ever need a journal article or monograph we don't hold in stock, don't buy it yourself—submit an Interlibrary Loan request through the catalogue portal, and we'll source a digital scan or physical copy from partner libraries, usually within four working days. Thanks for listening, and feel free to ask questions at the desk!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Students need their ________ to enter turnstiles, borrow books, and release print jobs.",
        options_json: null,
        correct_answer: "smartcard",
        explanation: "Evelyn states: 'your student smartcard is your key to everything here. You'll need it to pass through the entry turnstiles, borrow books... and release print jobs'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "During semester, the main library building stays open until ________.",
        options_json: null,
        correct_answer: "midnight",
        explanation: "She says: 'During semester time, the main building is open until midnight'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How long does a borrower have to return a book once another student recalls it?",
        options_json: [
          "Seven days",
          "Forty-eight hours",
          "Fourteen days",
          "Four working days",
        ],
        correct_answer: "Seven days",
        explanation: "Evelyn explains: 'you can place a recall request online; the current borrower then has seven days to return it.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Overdue fines on recalled books increase to ________ pounds per day.",
        options_json: null,
        correct_answer: "two",
        explanation: "She warns: 'overdue fines on recalled items rise to two pounds per day.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which facility is located on the Ground Floor?",
        options_json: [
          "IT Helpdesk and equipment loans",
          "Bookable group project pods",
          "Humanities stacks and study carrels",
          "Silent reading room and rare books",
        ],
        correct_answer: "IT Helpdesk and equipment loans",
        explanation: "Evelyn says: 'On the Ground Floor... you'll find the IT Helpdesk & Digital Media Lab, where you can borrow laptops, microphones, and video cameras'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which facility is located on the First Floor?",
        options_json: [
          "IT Helpdesk and equipment loans",
          "Bookable group project pods",
          "Humanities stacks and study carrels",
          "Silent reading room and rare books",
        ],
        correct_answer: "Bookable group project pods",
        explanation: "She notes: 'Up on the First Floor is our Collaborative Group Zone, featuring glass-walled project pods you can book in two-hour slots'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which facility is located on the Second Floor?",
        options_json: [
          "IT Helpdesk and equipment loans",
          "Bookable group project pods",
          "Humanities stacks and study carrels",
          "Silent reading room and rare books",
        ],
        correct_answer: "Humanities stacks and study carrels",
        explanation: "She says: 'The Second Floor houses the Main Humanities & Social Sciences Stacks alongside individual carrels'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which facility is located on the Third Floor?",
        options_json: [
          "IT Helpdesk and equipment loans",
          "Bookable group project pods",
          "Humanities stacks and study carrels",
          "Silent reading room and rare books",
        ],
        correct_answer: "Silent reading room and rare books",
        explanation: "She states: 'the Third Floor is designated as our Strict Silent Reading Room... plus it holds the Special Collections & Rare Books Archive'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is required to use the Special Collections & Rare Books Archive?",
        options_json: [
          "An advance appointment",
          "Written permission from a head of department",
          "A refundable fifty-pound deposit",
          "Completion of a postgraduate workshop",
        ],
        correct_answer: "An advance appointment",
        explanation: "Evelyn mentions: 'the Special Collections & Rare Books Archive, which requires an advance appointment.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Interlibrary Loan requests are usually fulfilled within ________ working days.",
        options_json: null,
        correct_answer: "four",
        explanation: "Evelyn concludes: 'we'll source a digital scan or physical copy from partner libraries, usually within four working days.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 6 — Part 3: Environmental Science Tutorial on Peatland Restoration
  // =========================================================================
  {
    passage_group_id: "ielts-l-06-p3",
    passage_title: "Environmental Science Tutorial on Peatland Restoration",
    part_number: 3,
    difficulty: "medium",
    transcript_text: `Tutor: Come on in, Samir and Chloe. I've just finished reading your fieldwork proposal on upland peatland restoration in the Pennines. It's a really well-motivated topic—damaged peatlands emit huge amounts of carbon—but let's examine your monitoring plan in detail.
Student 1 (Samir): Thanks, Professor Grant. Our main site was drained for sheep grazing back in the 1960s, leaving deep erosion gullies that dry out the surrounding bog.
Student 2 (Chloe): Right, and the conservation trust has started blocking those drainage ditches with heather bales and timber dams to raise the water table back toward the surface.
Tutor: Good. Now, you've proposed measuring greenhouse gas fluxes before and after rewetting. What's the big trade-off people sometimes overlook when they flood a degraded peatland?
Student 1 (Samir): Methane! When you raise the water table, anaerobic microbes thrive in the waterlogged soil, so methane emissions can spike initially—even though carbon dioxide losses drop sharply.
Student 2 (Chloe): That's why we included portable gas-chamber measurements every fortnight for a full year, so we can calculate the net radiative balance rather than looking at carbon dioxide alone.
Tutor: Very thorough. And how are you planning to re-establish vegetation on the bare black peat?
Student 2 (Chloe): We're comparing two approaches: spreading chopped Sphagnum moss fragments under a straw mulch, versus planting nursery-grown cotton grass plugs to stabilize the surface first.
Tutor: Interesting comparison. Keep an eye on wind erosion—on exposed ridges, dry straw mulch can blow away unless it's pinned down or sprayed with a natural tackifier. What about your spatial mapping?
Student 1 (Samir): We initially wanted to use satellite radar to track soil moisture across all twelve hectares, but the spatial resolution wasn't fine enough to pick up individual narrow gullies. So we switched to a multispectral drone survey flown at sixty metres, paired with twenty manual dipwell tubes to calibrate the readings.
Tutor: That combination of drone imagery and ground-truthing dipwells is spot on. Let's wrap up with your division of lab and analysis work: Samir, you'll handle the pore-water chemistry—specifically dissolved organic carbon; Chloe, you're leading the vegetation quadrat counts; and together you'll co-author the hydrological modelling section once the winter rainfall data comes in.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The Pennines study site was originally drained in the 1960s for ________ grazing.",
        options_json: null,
        correct_answer: "sheep",
        explanation: "Samir says: 'Our main site was drained for sheep grazing back in the 1960s'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Drainage ditches are being blocked with heather bales and ________ dams.",
        options_json: null,
        correct_answer: "timber",
        explanation: "Chloe notes: 'the conservation trust has started blocking those drainage ditches with heather bales and timber dams'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What environmental trade-off occurs right after rewetting a drained peatland?",
        options_json: [
          "Methane emissions can spike as anaerobic microbes thrive.",
          "Carbon dioxide emissions double during the first winter.",
          "Soil acidity drops rapidly and kills native mosses.",
          "Downstream rivers experience severe nitrate pollution.",
        ],
        correct_answer: "Methane emissions can spike as anaerobic microbes thrive.",
        explanation: "Samir explains: 'When you raise the water table, anaerobic microbes thrive in the waterlogged soil, so methane emissions can spike initially'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The students will take portable gas-chamber measurements every ________ for a year.",
        options_json: null,
        correct_answer: "fortnight",
        explanation: "Chloe says: 'we included portable gas-chamber measurements every fortnight for a full year'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "One revegetation trial spreads chopped ________ moss fragments under straw mulch.",
        options_json: null,
        correct_answer: "Sphagnum",
        explanation: "Chloe describes: 'spreading chopped Sphagnum moss fragments under a straw mulch'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What risk does Professor Grant warn about regarding straw mulch on exposed ridges?",
        options_json: [
          "It can blow away in strong winds unless pinned down.",
          "It attracts grazing sheep back onto the restored bog.",
          "It decomposes too slowly and blocks sunlight from moss.",
          "It introduces invasive agricultural weed seeds.",
        ],
        correct_answer: "It can blow away in strong winds unless pinned down.",
        explanation: "Professor Grant warns: 'on exposed ridges, dry straw mulch can blow away unless it's pinned down or sprayed with a natural tackifier.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why did the students abandon satellite radar for mapping soil moisture?",
        options_json: [
          "Its resolution was too coarse to detect narrow gullies.",
          "Cloud cover blocked all satellite passes over the Pennines.",
          "The archive data cost more than their fieldwork grant.",
          "The satellite sensors could not penetrate cotton grass.",
        ],
        correct_answer: "Its resolution was too coarse to detect narrow gullies.",
        explanation: "Samir says: 'the spatial resolution wasn't fine enough to pick up individual narrow gullies.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which analysis task is assigned to Samir?",
        options_json: [
          "Pore-water dissolved organic carbon",
          "Vegetation quadrat counts",
          "Hydrological modelling section",
          "Satellite radar calibration",
        ],
        correct_answer: "Pore-water dissolved organic carbon",
        explanation: "Professor Grant assigns: 'Samir, you'll handle the pore-water chemistry—specifically dissolved organic carbon'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which analysis task is assigned to Chloe?",
        options_json: [
          "Pore-water dissolved organic carbon",
          "Vegetation quadrat counts",
          "Hydrological modelling section",
          "Satellite radar calibration",
        ],
        correct_answer: "Vegetation quadrat counts",
        explanation: "Professor Grant says: 'Chloe, you're leading the vegetation quadrat counts'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which section will Samir and Chloe co-author together?",
        options_json: [
          "Pore-water dissolved organic carbon",
          "Vegetation quadrat counts",
          "Hydrological modelling section",
          "Satellite radar calibration",
        ],
        correct_answer: "Hydrological modelling section",
        explanation: "Professor Grant concludes: 'together you'll co-author the hydrological modelling section once the winter rainfall data comes in.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 6 — Part 4: Lecture on History of Early Cartography
  // =========================================================================
  {
    passage_group_id: "ielts-l-06-p4",
    passage_title: "Lecture on History of Early Cartography",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Lecturer: In today's lecture, we trace how early cartographers transformed human understanding of the globe—from symbolic clay tablets to mathematical map projections.
One of the oldest surviving world maps is the Babylonian Imago Mundi, carved onto a clay tablet around the sixth century BCE. Rather than aiming for geometric precision, it presents a cosmological worldview: Babylon sits as a rectangle along the Euphrates, encircled by a ring-shaped "Bitter River" representing the ocean, with triangular outer regions inhabited by mythical beasts. Maps like this served ideological and ritual purposes as much as geographical ones.
A decisive shift toward empirical measurement occurred in Hellenistic Alexandria. Around 240 BCE, the polymath Eratosthenes noticed that at noon on the summer solstice, the sun shone straight down a deep well in Syene, casting no shadow, while in Alexandria—due north—an obelisk cast a shadow of roughly seven point two degrees, or one-fiftieth of a circle. By multiplying the overland distance between the two cities by fifty, he calculated Earth's circumference with astonishing accuracy, coming within a few percent of the modern figure.
Three centuries later, Claudius Ptolemy compiled his monumental eight-volume *Geographia*, listing coordinates of latitude and longitude for over eight thousand places across the known world. Crucially, Ptolemy introduced two conic map projections to flatten a curved sphere onto parchment without hopelessly distorting relative proportions. Although his original manuscripts were lost, Arabic scholars preserved and refined his tables during the Islamic Golden Age, and when *Geographia* was translated into Latin in fifteenth-century Florence, it sparked a European cartographic revolution.
Yet medieval European sailors relied on a very different tradition: portolan charts. Drawn on calfskin vellum from the late thirteenth century onward, these Mediterranean navigation charts featured remarkably accurate coastlines crisscrossed by a web of compass bearings called rhumb lines. Mariners used them alongside magnetic compasses to plot direct sea routes between ports.
Finally, in 1569, the Flemish cartographer Gerardus Mercator published his famous cylindrical projection. By progressively stretching the spacing between parallels of latitude toward the poles, Mercator ensured that any line of constant compass bearing—a loxodrome—appeared as a straight line on the chart. Navigators loved it, even though it came at a notorious visual cost: exaggerating the apparent size of high-latitude landmasses such as Greenland relative to equatorial Africa.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The Babylonian Imago Mundi was carved onto a ________ tablet around the sixth century BCE.",
        options_json: null,
        correct_answer: "clay",
        explanation: "The lecturer states: 'the Babylonian Imago Mundi, carved onto a clay tablet around the sixth century BCE.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What was the primary function of the Babylonian Imago Mundi?",
        options_json: [
          "To express a cosmological and ideological worldview",
          "To guide merchant caravans across desert trade routes",
          "To calculate tax boundaries along the Euphrates",
          "To measure the circumference of the Mediterranean",
        ],
        correct_answer: "To express a cosmological and ideological worldview",
        explanation: "The lecturer notes: 'it presents a cosmological worldview... Maps like this served ideological and ritual purposes as much as geographical ones.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Eratosthenes compared noon solstice shadows between Alexandria and ________.",
        options_json: null,
        correct_answer: "Syene",
        explanation: "The lecturer explains: 'the sun shone straight down a deep well in Syene, casting no shadow, while in Alexandria—due north—an obelisk cast a shadow'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Eratosthenes found that the obelisk shadow angle was one-________ of a full circle.",
        options_json: null,
        correct_answer: "fiftieth",
        explanation: "The lecturer says: 'an obelisk cast a shadow of roughly seven point two degrees, or one-fiftieth of a circle.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Ptolemy's Geographia listed latitude and longitude coordinates for over ________ thousand places.",
        options_json: null,
        correct_answer: "eight",
        explanation: "The lecturer states: 'listing coordinates of latitude and longitude for over eight thousand places across the known world.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How did Ptolemy's work reach Renaissance Europe in the fifteenth century?",
        options_json: [
          "Arabic scholars preserved his tables before they were translated into Latin.",
          "Original Greek scrolls were excavated from the Library of Alexandria.",
          "Venetian sailors copied his charts from Byzantine warships.",
          "Ptolemy's students carried his maps directly to Florence.",
        ],
        correct_answer: "Arabic scholars preserved his tables before they were translated into Latin.",
        explanation: "The lecturer explains: 'Arabic scholars preserved and refined his tables during the Islamic Golden Age, and when Geographia was translated into Latin in fifteenth-century Florence, it sparked a European cartographic revolution.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Late medieval portolan charts were drawn on calfskin ________.",
        options_json: null,
        correct_answer: "vellum",
        explanation: "The lecturer mentions: 'Drawn on calfskin vellum from the late thirteenth century onward, these Mediterranean navigation charts...'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Portolan charts were crisscrossed by compass-bearing networks known as ________ lines.",
        options_json: null,
        correct_answer: "rhumb",
        explanation: "The lecturer notes they 'featured remarkably accurate coastlines crisscrossed by a web of compass bearings called rhumb lines.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why was Mercator's 1569 projection especially valuable to sea navigators?",
        options_json: [
          "Any constant compass bearing could be plotted as a straight line.",
          "It preserved the exact true land area of every continent.",
          "It eliminated the need for magnetic compasses at sea.",
          "It could be folded without creasing coastal ports.",
        ],
        correct_answer: "Any constant compass bearing could be plotted as a straight line.",
        explanation: "The lecturer explains: 'Mercator ensured that any line of constant compass bearing—a loxodrome—appeared as a straight line on the chart.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Mercator's projection notoriously exaggerates high-latitude regions such as ________.",
        options_json: null,
        correct_answer: "Greenland",
        explanation: "The lecturer concludes: 'exaggerating the apparent size of high-latitude landmasses such as Greenland relative to equatorial Africa.'",
        difficulty: "hard",
      },
    ],
  },
];
