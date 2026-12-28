import type { IeltsListeningPart } from "./types.ts";

export const LISTENING_01_03: IeltsListeningPart[] = [
  // =========================================================================
  // SET 1 — PART 1: University Sports Centre Membership
  // =========================================================================
  {
    passage_group_id: "ielts-l-01-p1",
    passage_title: "University Sports Centre Membership",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Speaker A: Good morning, Westbridge University Sports Centre. How can I help you today?
Speaker B: Hi there. I'm a new postgraduate student, and I'd like to sign up for a membership before term starts next week.
Speaker A: Welcome to Westbridge! Let me take a few details and explain our student packages. First, could I have your full name?
Speaker B: Sure, it's Daniel Kowalski. That's K-O-W-A-L-S-K-I.
Speaker A: Got it. And your student ID number?
Speaker B: Let me check my card... it's 4082917. Oh, wait, sorry—that's my library barcode on the back. My student ID is 8841205.
Speaker A: Thank you. Now, which address are you staying at this semester?
Speaker B: I'm in Elmwood Hall, Room 314, and the postcode is WB4 9TR. Wait, no, Elmwood Hall changed postcodes when they opened the north annexe—it's WB4 9TS.
Speaker A: Good thing you checked. Now, we have two main student tiers. The Off-Peak pass gives you access to the gym and swimming pool between 6 a.m. and 4 p.m. on weekdays, plus all day Sunday. That's 145 pounds per semester.
Speaker B: What about the All-Access pass? I usually prefer swimming after my evening seminars.
Speaker A: All-Access covers every day from 6 a.m. until 10:30 p.m., and includes the climbing wall and squash courts. Normally it's 210 pounds, though postgraduates who register before Friday receive a discount, bringing it down to 185 pounds.
Speaker B: Definitely the All-Access pass, then. Do I need to book an induction session before using the weights room?
Speaker A: Yes, that's mandatory for safety. We have slots on Tuesday at 11 a.m. or Thursday at 2 p.m.
Speaker B: I have a department welcome on Tuesday morning, so Thursday works much better.
Speaker A: Great, I'll put you down for Thursday. Bring clean trainers and a padlock for the changing room lockers—we don't provide locks anymore, though towels can be hired at reception for two pounds.
Speaker B: Understood. And is there a café inside the building?
Speaker A: Yes, the Atrium Café on the first floor serves smoothies, sandwiches, and hot meals until 8 p.m. You can also download our campus app to reserve badminton courts up to seven days in advance.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Applicant's surname: Daniel _________ (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "Kowalski",
        explanation: "Speaker B spells out his surname: 'it's Daniel Kowalski. That's K-O-W-A-L-S-K-I.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Correct student ID number: _________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "8841205",
        explanation: "Speaker B corrects himself after reading his library barcode: 'My student ID is 8841205.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Hall of residence: _________ Hall (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "Elmwood",
        explanation: "Speaker B states his accommodation: 'I'm in Elmwood Hall, Room 314'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Updated postcode: WB4 _________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "9TS",
        explanation: "Speaker B self-corrects the postcode: 'it's WB4 9TS.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Off-Peak membership fee per semester: £_________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "145",
        explanation: "Speaker A explains the Off-Peak option: 'That's 145 pounds per semester.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Discounted All-Access fee for early postgraduate registration: £_________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "185",
        explanation: "Speaker A notes the postgraduate discount: 'bringing it down to 185 pounds.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why does Daniel choose the All-Access pass?",
        options_json: [
          "He wants to use the climbing wall at weekends.",
          "He prefers to swim after his evening classes.",
          "He plans to play squash every morning.",
          "The Off-Peak pass is already sold out.",
        ],
        correct_answer: "He prefers to swim after his evening classes.",
        explanation: "Speaker B says: 'I usually prefer swimming after my evening seminars.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Day booked for the mandatory gym induction: _________ (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "Thursday",
        explanation: "Speaker B chooses the second slot: 'so Thursday works much better.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Item members must bring for the lockers: a _________ (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "padlock",
        explanation: "Speaker A instructs: 'Bring clean trainers and a padlock for the changing room lockers'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Maximum days in advance to reserve badminton courts via the app: _________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "seven",
        explanation: "Speaker A concludes: 'reserve badminton courts up to seven days in advance.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 1 — PART 2: City Botanical Conservatory Audio Tour
  // =========================================================================
  {
    passage_group_id: "ielts-l-01-p2",
    passage_title: "City Botanical Conservatory Audio Tour",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Welcome to the City Botanical Conservatory. Before you begin your walk through our glasshouses, please take a moment to check your audio handset and note a few practical details. Our conservatory was originally constructed in 1894 using cast-iron ribs shipped from Glasgow, though the central dome was completely rebuilt after storm damage in 1987. Today, the complex houses over four thousand plant species arranged across four distinct climate zones.

As you step through the main turnstiles, you will enter the Temperate Fernery. Notice how cool and shaded this gallery feels; the overhead misting system runs every twenty minutes to protect delicate tree ferns from New Zealand and Tasmania. Please stay on the stone pathway, as the moss banks beside the stream are fragile.

Directly ahead lies the Tropical Canopy Pavilion, our tallest structure. If you look up toward the suspension walkway, you may spot our collection of epiphytic orchids clinging to artificial kapok trunks. Because humidity here is maintained at eighty-five percent, camera lenses often fog up—we recommend wiping them with a dry cloth rather than touching the glass. Also, the upper walkway is currently closed for repainting until next Monday, so only ground-level viewing is available today.

Turning left past the waterfall brings you into the Arid Desert House. Unlike the rest of the conservatory, this wing uses heated sand beds beneath the gravel to keep succulent roots dry during winter. You'll find towering saguaro cacti alongside South African quiver trees. Whatever you do, avoid brushing against the golden barrel cacti near the bench, as their spines are barbed and surprisingly sharp.

Finally, the Mediterranean Terrace exits toward the courtyard café. Here we grow heritage citrus trees, rosemary, and dwarf olives. Every Saturday morning, our head gardener hosts a free twenty-minute pruning demonstration beside the fountain. If you're visiting with children, pick up a printed botanical trail sheet from the information desk; completing all six stamps earns a packet of wildflower seeds at the gift shop. Enjoy your visit!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Year the conservatory was originally built: _________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "1894",
        explanation: "The guide states: 'Our conservatory was originally constructed in 1894'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why was the central dome rebuilt in 1987?",
        options_json: [
          "To expand space for tropical trees",
          "Because of damage caused by a storm",
          "To replace rusted iron from Glasgow",
          "To install a new misting system",
        ],
        correct_answer: "Because of damage caused by a storm",
        explanation: "The guide explains: 'the central dome was completely rebuilt after storm damage in 1987.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "In the Temperate Fernery, the misting system operates every _________ minutes. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "twenty",
        explanation: "The audio tour says: 'the overhead misting system runs every twenty minutes'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is currently unavailable in the Tropical Canopy Pavilion?",
        options_json: [
          "Viewing the epiphytic orchids",
          "Walking beside the waterfall",
          "Accessing the upper suspension walkway",
          "Entering the ground-level paths",
        ],
        correct_answer: "Accessing the upper suspension walkway",
        explanation: "The guide warns: 'the upper walkway is currently closed for repainting until next Monday'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Humidity in the Tropical Canopy Pavilion is kept at _________ percent. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "eighty-five",
        explanation: "The guide notes: 'Because humidity here is maintained at eighty-five percent'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Conservatory Zone to its key feature: Temperate Fernery",
        options_json: [
          "Heated sand beds beneath gravel",
          "Tree ferns from New Zealand and Tasmania",
          "Epiphytic orchids on artificial trunks",
          "Heritage citrus and dwarf olives",
        ],
        correct_answer: "Tree ferns from New Zealand and Tasmania",
        explanation: "The guide says the Temperate Fernery protects 'delicate tree ferns from New Zealand and Tasmania.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Conservatory Zone to its key feature: Arid Desert House",
        options_json: [
          "Heated sand beds beneath gravel",
          "Tree ferns from New Zealand and Tasmania",
          "Epiphytic orchids on artificial trunks",
          "Heritage citrus and dwarf olives",
        ],
        correct_answer: "Heated sand beds beneath gravel",
        explanation: "The guide explains the Arid Desert House 'uses heated sand beds beneath the gravel to keep succulent roots dry'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Conservatory Zone to its key feature: Mediterranean Terrace",
        options_json: [
          "Heated sand beds beneath gravel",
          "Tree ferns from New Zealand and Tasmania",
          "Epiphytic orchids on artificial trunks",
          "Heritage citrus and dwarf olives",
        ],
        correct_answer: "Heritage citrus and dwarf olives",
        explanation: "In the Mediterranean Terrace, the guide says: 'Here we grow heritage citrus trees, rosemary, and dwarf olives.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "On Saturday mornings, the head gardener gives a free demonstration on _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "pruning",
        explanation: "The guide mentions: 'our head gardener hosts a free twenty-minute pruning demonstration'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Children who collect six stamps receive a packet of wildflower _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "seeds",
        explanation: "The guide concludes: 'completing all six stamps earns a packet of wildflower seeds at the gift shop.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 1 — PART 3: Undergraduate Dissertation on Urban Bees
  // =========================================================================
  {
    passage_group_id: "ielts-l-01-p3",
    passage_title: "Undergraduate Dissertation on Urban Bees",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Tutor: Come in, Maya and Liam. Thanks for sending over your draft methodology for the urban pollinator dissertation. Let's go through what's working and where you might need to tighten your design.
Student 1: Thanks, Dr. Patel. We were actually worried our sample size of twelve rooftop gardens might be too small.
Tutor: Twelve sites is manageable for an undergraduate project, provided you pair each rooftop with a ground-level park within three hundred metres. That gives you a proper control comparison.
Student 2: We initially thought about comparing inner-city rooftops with rural meadows, but Maya pointed out that soil moisture and wind exposure would confound the results too much.
Tutor: Maya is completely right. Keeping both habitats within the same urban microclimate is far more defensible. Now, how are you recording bee visits?
Student 1: We're planning thirty-minute timed observations at each site twice a week, focusing on solitary bees and bumblebees rather than managed honeybees.
Tutor: Good distinction. Why exclude honeybees?
Student 2: Because rooftop hives can skew abundance counts artificially. If someone installs two commercial hives nearby, honeybee numbers spike regardless of flower diversity.
Tutor: Exactly. Have you settled on how to identify species in the field? Catching every specimen in nets takes time.
Student 1: Liam wanted to use sticky traps, but I argued they kill too many non-target insects and might put off the building managers who gave us access.
Student 2: Fair point—I've come around to Maya's view. Instead, we'll photograph individuals resting on petals and verify species later using the national pollinator database.
Tutor: Sensible compromise. One thing missing from your ethics form is landowner permission for night-time temperature loggers. Even though you're only working during daylight, the sensors stay mounted for six weeks.
Student 1: Oh, I hadn't realised the loggers needed separate sign-off. I'll email the facilities teams this afternoon.
Tutor: Also, in your literature review, you rely heavily on a 2016 study from Berlin. Make sure you contrast it with the recent Manchester findings, which showed concrete heat islands actually extended the foraging season by nearly three weeks.
Student 2: That's helpful—we'll add a paragraph comparing both cities before next Friday's seminar.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Number of rooftop gardens included in the students' study: _________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "twelve",
        explanation: "Student 1 mentions: 'our sample size of twelve rooftop gardens might be too small.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why did the students decide NOT to compare city rooftops with rural meadows?",
        options_json: [
          "Rural landowners refused to grant access.",
          "Transport costs to the countryside were too high.",
          "Environmental factors like wind and moisture would distort the data.",
          "Rural meadows had too few solitary bee species.",
        ],
        correct_answer: "Environmental factors like wind and moisture would distort the data.",
        explanation: "Student 2 says: 'Maya pointed out that soil moisture and wind exposure would confound the results too much.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Each ground-level control park must be within _________ metres of a rooftop site. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "three hundred",
        explanation: "Tutor advises: 'pair each rooftop with a ground-level park within three hundred metres.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why are the students excluding managed honeybees from their counts?",
        options_json: [
          "Honeybees are too aggressive to photograph safely.",
          "Nearby commercial hives can artificially inflate their numbers.",
          "They are already covered by a separate university survey.",
          "Honeybees rarely visit flowers on high rooftops.",
        ],
        correct_answer: "Nearby commercial hives can artificially inflate their numbers.",
        explanation: "Student 2 explains: 'If someone installs two commercial hives nearby, honeybee numbers spike regardless of flower diversity.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What was Maya's main objection to using sticky traps?",
        options_json: [
          "They are too expensive for the department budget.",
          "They wash away easily during summer rainstorms.",
          "They harm unintended insects and could upset site managers.",
          "They fail to capture fast-flying bumblebees.",
        ],
        correct_answer: "They harm unintended insects and could upset site managers.",
        explanation: "Student 1 says: 'they kill too many non-target insects and might put off the building managers'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The students will identify bee species later using photographs and the national pollinator _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "database",
        explanation: "Student 2 agrees: 'verify species later using the national pollinator database.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Temperature loggers will remain mounted at the sites for _________ weeks. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "six",
        explanation: "Tutor points out: 'the sensors stay mounted for six weeks.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Who is responsible for emailing the facilities teams about sensor sign-off?",
        options_json: [
          "Maya (Student 1)",
          "Liam (Student 2)",
          "Dr. Patel (Tutor)",
          "Both students together",
        ],
        correct_answer: "Maya (Student 1)",
        explanation: "Student 1 (Maya) says: 'I'll email the facilities teams this afternoon.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "According to the Manchester study, urban heat islands lengthened the foraging season by almost _________ weeks. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "three",
        explanation: "Tutor notes the Manchester findings 'extended the foraging season by nearly three weeks.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The students will update their literature review before next Friday's _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "seminar",
        explanation: "Student 2 finishes: 'we'll add a paragraph comparing both cities before next Friday's seminar.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 1 — PART 4: Lecture on Ancient Mesopotamian Trade Networks
  // =========================================================================
  {
    passage_group_id: "ielts-l-01-p4",
    passage_title: "Lecture on Ancient Mesopotamian Trade Networks",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Good afternoon, everyone. Today we are examining how long-distance trade networks operated across ancient Mesopotamia during the Bronze Age, roughly between 2500 and 1700 BCE. A common misconception is that southern Mesopotamia—the alluvial plains of Sumer and Akkad—was economically self-sufficient. In reality, while the region produced abundant grain, dates, and woollen textiles, it lacked essential raw materials such as timber, building stone, and metallic ores. Consequently, trade was not a luxury; it was a structural necessity for urban survival.

Archaeological evidence from Ur and Uruk demonstrates that merchants travelled remarkable distances along both riverine and overland routes. Heavy cargoes like cedar logs from the Levant were typically floated downstream on the Euphrates, whereas lighter, high-value commodities moved by donkey caravan across the Iranian plateau. Each donkey could carry around ninety kilograms, split into two balanced panniers, and caravans often travelled thirty kilometres a day between fortified waystations.

One of the best-documented commercial corridors linked the Assyrian city of Ashur with the Anatolian trading colony of Kanesh, modern-day Kültepe. Excavations at Kanesh have uncovered over twenty thousand cuneiform clay tablets—essentially business letters, debt contracts, and shipping receipts written by Assyrian merchants. These records reveal a remarkably sophisticated credit system. Rather than carrying silver on every journey, traders issued sealed promissory notes payable upon arrival, reducing the risk of banditry.

Interestingly, women played a pivotal economic role in this network. While male merchants frequently resided in Anatolia for years at a time, their wives and sisters in Ashur managed textile workshops, oversaw household finances, and corresponded directly with caravan leaders regarding fluctuating wool prices and customs duties.

Of course, overland trade carried severe hazards. Local rulers levied steep transit taxes—sometimes up to ten percent in copper or tin—and seasonal flash floods could wipe out mountain passes. Yet the sheer volume of surviving contracts proves that profit margins remained high enough to sustain multi-generational family firms. Next week, we will look at maritime trade through the Persian Gulf toward Dilmun and the Indus Valley.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Southern Mesopotamia produced surpluses of grain, dates, and _________ textiles. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "woollen",
        explanation: "The lecturer states: 'the region produced abundant grain, dates, and woollen textiles'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why was long-distance trade essential for southern Mesopotamian cities?",
        options_json: [
          "They needed to import basic food crops such as barley.",
          "They lacked vital resources like timber, stone, and metal ores.",
          "Local rivers were too shallow for internal transport.",
          "Religious laws prohibited using local clay for buildings.",
        ],
        correct_answer: "They lacked vital resources like timber, stone, and metal ores.",
        explanation: "The lecturer notes: 'it lacked essential raw materials such as timber, building stone, and metallic ores.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Cedar logs from the Levant were usually transported downstream on the _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "Euphrates",
        explanation: "The lecture explains: 'cedar logs from the Levant were typically floated downstream on the Euphrates'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Each pack donkey carried approximately _________ kilograms of cargo. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ninety",
        explanation: "The lecturer says: 'Each donkey could carry around ninety kilograms, split into two balanced panniers'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Archaeologists at Kanesh have discovered over twenty thousand cuneiform clay _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "tablets",
        explanation: "The lecturer mentions: 'uncovered over twenty thousand cuneiform clay tablets'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How did Assyrian merchants reduce the danger of robbery during long journeys?",
        options_json: [
          "They hired armed soldiers from Anatolian rulers.",
          "They travelled exclusively at night through mountain passes.",
          "They used sealed promissory notes instead of transporting silver.",
          "They disguised high-value tin inside shipments of grain.",
        ],
        correct_answer: "They used sealed promissory notes instead of transporting silver.",
        explanation: "The lecturer explains: 'Rather than carrying silver on every journey, traders issued sealed promissory notes payable upon arrival, reducing the risk of banditry.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What role did women in Ashur play in the Assyrian-Anatolian trade?",
        options_json: [
          "They led donkey caravans across the Iranian plateau.",
          "They ran textile workshops and handled household finances.",
          "They served as judges in commercial debt disputes.",
          "They collected transit taxes at fortified waystations.",
        ],
        correct_answer: "They ran textile workshops and handled household finances.",
        explanation: "The lecture states: 'their wives and sisters in Ashur managed textile workshops, oversaw household finances'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Local rulers sometimes charged transit taxes as high as _________ percent. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ten",
        explanation: "The lecturer notes: 'Local rulers levied steep transit taxes—sometimes up to ten percent'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Overland mountain routes were occasionally destroyed by seasonal flash _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "floods",
        explanation: "The lecturer warns: 'seasonal flash floods could wipe out mountain passes.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Next week's lecture will examine sea trade across the Persian Gulf toward Dilmun and the _________ Valley. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "Indus",
        explanation: "The lecturer concludes: 'maritime trade through the Persian Gulf toward Dilmun and the Indus Valley.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 2 — PART 1: Homestay Accommodation Booking
  // =========================================================================
  {
    passage_group_id: "ielts-l-02-p1",
    passage_title: "Homestay Accommodation Booking",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Speaker A: Hello, Oakridge Student Housing Office, Claire speaking. How can I assist you?
Speaker B: Hi Claire, my name is Haruka Sato. I'm arriving in September for an academic English course, and I'd like to arrange a homestay with a local family.
Speaker A: Certainly, Haruka. Let me open a booking form for you. Could you confirm your arrival date?
Speaker B: My flight lands on the 14th of September, though I'm staying with my cousin in London for two nights first, so I'll need the room from the 16th of September.
Speaker A: Right, September 16th. And how long is your course?
Speaker B: Twelve weeks altogether, finishing on December 8th.
Speaker A: Lovely. Now let's check your preferences. Do you have any dietary requirements or allergies?
Speaker B: I don't eat pork, and I'm mildly allergic to cats—dogs are fine, though.
Speaker A: Good to know, I'll mark "no cats" in bold. Would you prefer half-board, which includes breakfast and an evening meal, or bed-and-breakfast only?
Speaker B: Half-board, please. I'd like to practise speaking English over dinner with the host family.
Speaker A: That's 230 pounds per week. Wait—sorry, I'm looking at last year's tariff sheet. The current rate for half-board with a private bathroom is 245 pounds per week, whereas sharing a bathroom with the family is 215 pounds.
Speaker B: Sharing a bathroom is fine for me; I'd rather save the difference.
Speaker A: Alright, 215 pounds per week it is. We also require a refundable deposit of 180 pounds to hold the placement, payable by bank transfer.
Speaker B: No problem. What about travel to the language school?
Speaker A: Most of our host families live in the Riverside or Meadowbank neighbourhoods, about twenty minutes away by bus. A monthly student bus pass costs 48 pounds. Oh, and if you'd like an airport pickup, we can book a driver for 55 pounds.
Speaker B: Since I'm coming from London by train, I won't need airport pickup, thank you. Could you email the host profile once it's matched?
Speaker A: Of course. Just confirm your email address: is it haruka.sato@mail.jp?
Speaker B: Actually, I switched to my university address yesterday—it's h.sato@oakridge.ac.uk.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Date the homestay room is needed from: _________ September (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "16th",
        explanation: "Speaker B clarifies her move-in date: 'so I'll need the room from the 16th of September.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Length of the academic English course: _________ weeks (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Twelve",
        explanation: "Speaker B states: 'Twelve weeks altogether, finishing on December 8th.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Dietary restriction: no _________ (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "pork",
        explanation: "Speaker B mentions: 'I don't eat pork, and I'm mildly allergic to cats'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Which pet must the host family NOT have?",
        options_json: [
          "Dogs",
          "Cats",
          "Birds",
          "Rabbits",
        ],
        correct_answer: "Cats",
        explanation: "Speaker B explains: 'I'm mildly allergic to cats—dogs are fine, though.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why does Haruka choose half-board?",
        options_json: [
          "She does not know how to cook.",
          "She wants to practise English at dinner.",
          "Her classes finish too late for shopping.",
          "Bed-and-breakfast is fully booked.",
        ],
        correct_answer: "She wants to practise English at dinner.",
        explanation: "Speaker B says: 'I'd like to practise speaking English over dinner with the host family.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Weekly fee for half-board with a shared bathroom: £_________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "215",
        explanation: "Speaker A corrects the price list and confirms: 'sharing a bathroom with the family is 215 pounds.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Refundable placement deposit: £_________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "180",
        explanation: "Speaker A notes: 'We also require a refundable deposit of 180 pounds to hold the placement'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Typical travel time by bus from Riverside or Meadowbank: _________ minutes (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "twenty",
        explanation: "Speaker A says: 'about twenty minutes away by bus.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Monthly student bus pass cost: £_________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "48",
        explanation: "Speaker A informs her: 'A monthly student bus pass costs 48 pounds.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Haruka's updated email domain: h.sato@_________.ac.uk (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "oakridge",
        explanation: "Speaker B corrects her email: 'it's h.sato@oakridge.ac.uk.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 2 — PART 2: Coastal Maritime Museum Orientation
  // =========================================================================
  {
    passage_group_id: "ielts-l-02-p2",
    passage_title: "Coastal Maritime Museum Orientation",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Good morning, everyone, and welcome to the Northport Maritime Museum. Before you head into the galleries, I'd like to give you a quick orientation so you don't miss our highlights or run into any closed sections. The museum occupies a former Victorian ropeworks built along the harbour wall in 1882, and we've kept the original timber beams overhead as well as the iron winches once used to haul hemp cables from arriving barges.

To your right is Gallery One, dedicated to Nineteenth-Century Fishing Fleets. Inside, you'll see a full-size herring lugger suspended from the ceiling, alongside weatherproof oilskin coats worn by local crews during winter gales in the North Sea. Notice the brass compasses in the centre display—they were salvaged from a wreck off Black Rock Lighthouse in 1903, and their mahogany boxes still show salt-water staining.

Moving through the archway brings you to Gallery Two, our Navigation and Chartroom. Here we showcase early brass sextants, marine chronometers, and hand-drawn tidal charts. Please note that flash photography is strictly forbidden in this room because bright light fades the historic parchment ink. Every hour on the half-hour, a volunteer demonstrates how sailors calculated latitude at noon using nothing more than a sextant and a printed almanac.

Down the ramp on the lower deck is Gallery Three, the Steam and Steel Hall. This space focuses on transatlantic cargo liners and features a working scale model of a triple-expansion steam engine. It can get quite noisy when the model runs, so if you're sensitive to sound, feel free to borrow ear defenders from the desk near the stairs.

Finally, don't forget our outdoor Pier Exhibit, weather permitting. Moored alongside the quay is the *SS Endeavour*, a 1952 tugboat you can actually board. For safety reasons, children under twelve must be accompanied by an adult on the deck, and flat, closed-toe shoes are required on the steel gangway. Our harbour-view tearoom serves hot soup and scones until 4:30 p.m., and the museum closes promptly at 5:00 p.m. Have a wonderful morning!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The museum building was originally a Victorian _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "ropeworks",
        explanation: "The guide states: 'The museum occupies a former Victorian ropeworks built along the harbour wall'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "In Gallery One, brass compasses were recovered from a wreck near Black Rock Lighthouse in _________. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "1903",
        explanation: "The guide says: 'they were salvaged from a wreck off Black Rock Lighthouse in 1903.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why is flash photography banned in Gallery Two?",
        options_json: [
          "It reflects off the glass cases and bothers visitors.",
          "It damages the old ink on the parchment charts.",
          "It interferes with the volunteer's demonstration.",
          "The museum sells official postcards instead.",
        ],
        correct_answer: "It damages the old ink on the parchment charts.",
        explanation: "The guide explains: 'flash photography is strictly forbidden in this room because bright light fades the historic parchment ink.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "A volunteer demonstrates how sailors measured _________ every hour on the half-hour. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "latitude",
        explanation: "The guide notes: 'a volunteer demonstrates how sailors calculated latitude at noon.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What can visitors borrow near the stairs in Gallery Three?",
        options_json: [
          "Audio guide handsets",
          "Folding gallery stools",
          "Ear defenders",
          "Magnifying glasses",
        ],
        correct_answer: "Ear defenders",
        explanation: "The guide mentions: 'feel free to borrow ear defenders from the desk near the stairs.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Museum Area to its featured exhibit: Gallery One",
        options_json: [
          "Full-size herring lugger",
          "Marine chronometers and sextants",
          "Triple-expansion steam engine model",
          "1952 tugboat moored at the quay",
        ],
        correct_answer: "Full-size herring lugger",
        explanation: "In Gallery One, the guide says: 'you'll see a full-size herring lugger suspended from the ceiling'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Museum Area to its featured exhibit: Gallery Two",
        options_json: [
          "Full-size herring lugger",
          "Marine chronometers and sextants",
          "Triple-expansion steam engine model",
          "1952 tugboat moored at the quay",
        ],
        correct_answer: "Marine chronometers and sextants",
        explanation: "Gallery Two showcases 'early brass sextants, marine chronometers, and hand-drawn tidal charts.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Museum Area to its featured exhibit: Pier Exhibit",
        options_json: [
          "Full-size herring lugger",
          "Marine chronometers and sextants",
          "Triple-expansion steam engine model",
          "1952 tugboat moored at the quay",
        ],
        correct_answer: "1952 tugboat moored at the quay",
        explanation: "At the Pier Exhibit, 'Moored alongside the quay is the SS Endeavour, a 1952 tugboat'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Visitors boarding the tugboat must wear flat, closed-toe _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "shoes",
        explanation: "The guide instructs: 'flat, closed-toe shoes are required on the steel gangway.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The harbour-view tearoom stops serving at _________ p.m. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "4:30",
        explanation: "The guide concludes: 'Our harbour-view tearoom serves hot soup and scones until 4:30 p.m.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 2 — PART 3: Engineering Students Discussing Solar Water Desalination
  // =========================================================================
  {
    passage_group_id: "ielts-l-02-p3",
    passage_title: "Engineering Students Discussing Solar Water Desalination",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Tutor: Welcome back, Tariq and Hannah. Let's review your third-year design prototype for a small-scale solar desalination unit aimed at coastal villages.
Student 1: Thanks, Professor Chen. We ran our first bench test yesterday, and our freshwater yield was lower than expected—only 1.8 litres per square metre.
Tutor: That is quite modest. What do you think caused the bottleneck?
Student 2: Well, I suspect our glass cover wasn't angled steeply enough, so condensed droplets were falling back into the saltwater basin instead of sliding down into the collection gutter.
Student 1: Actually, Hannah, when we checked the thermal camera, the bigger issue was heat loss through the wooden base. The insulation foam we used was only ten millimetres thick.
Student 2: Oh, good catch—I hadn't looked at the thermal images yet. Upgrading to thirty-millimetre polyurethane foam should keep the basin temperature higher.
Tutor: Both points matter, though heat retention usually gives the fastest gain. Now, what absorber material are you using inside the basin?
Student 1: Matte black aluminium sheets, though they started showing slight corrosion after forty-eight hours of brine exposure.
Tutor: Saltwater is unforgiving. Have you considered black-dyed basalt fabric or porous carbon sponge?
Student 2: Carbon sponge sounds promising because it wicks water upward by capillary action, which speeds up evaporation. Plus, it won't rust like metal.
Tutor: Exactly. Just make sure you rinse the sponge periodically, or mineral scale will clog the pores within a fortnight. What about the brine discharge?
Student 1: We're planning to pipe the concentrated brine into shallow evaporation pans so villagers can harvest sea salt rather than dumping it back near shore.
Tutor: I like that circular approach—it avoids harming seagrass beds. Before your final presentation on the 22nd, run one more test comparing a double-glass cover against single glazing.
Student 2: Won't double glazing block too much incoming sunlight?
Tutor: It reduces transmission slightly, yes, but the extra air gap traps heat at night, which might boost overall daily output. Test both and let the data decide.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Freshwater output during the first bench test: _________ litres per square metre (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "1.8",
        explanation: "Student 1 reports: 'only 1.8 litres per square metre.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What did Tariq (Student 1) identify as the main cause of low output?",
        options_json: [
          "The glass cover angle was too shallow.",
          "The saltwater basin was too deep.",
          "Too much heat escaped through the base.",
          "The collection gutter was leaking.",
        ],
        correct_answer: "Too much heat escaped through the base.",
        explanation: "Student 1 says: 'when we checked the thermal camera, the bigger issue was heat loss through the wooden base.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The students plan to upgrade to _________ foam thirty millimetres thick. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "polyurethane",
        explanation: "Student 2 agrees: 'Upgrading to thirty-millimetre polyurethane foam should keep the basin temperature higher.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The matte black aluminium sheets showed signs of _________ after two days. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "corrosion",
        explanation: "Student 1 notes: 'they started showing slight corrosion after forty-eight hours of brine exposure.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why does Hannah (Student 2) favour using a porous carbon sponge?",
        options_json: [
          "It is cheaper than aluminium in coastal villages.",
          "It draws water upward and resists rusting.",
          "It filters out bacteria without boiling.",
          "It lasts indefinitely without any cleaning.",
        ],
        correct_answer: "It draws water upward and resists rusting.",
        explanation: "Student 2 explains: 'it wicks water upward by capillary action, which speeds up evaporation. Plus, it won't rust like metal.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "If the sponge is not rinsed regularly, mineral _________ will block its pores. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "scale",
        explanation: "Tutor warns: 'or mineral scale will clog the pores within a fortnight.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How do the students intend to deal with leftover concentrated brine?",
        options_json: [
          "Dilute it with rainwater before releasing it.",
          "Pump it deep underground away from wells.",
          "Evaporate it in shallow pans to collect sea salt.",
          "Use it to cool the underside of the solar unit.",
        ],
        correct_answer: "Evaporate it in shallow pans to collect sea salt.",
        explanation: "Student 1 says: 'pipe the concentrated brine into shallow evaporation pans so villagers can harvest sea salt'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Keeping concentrated brine out of coastal waters protects nearby _________ beds. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "seagrass",
        explanation: "Tutor approves: 'it avoids harming seagrass beds.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Date of the students' final presentation: the _________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "22nd",
        explanation: "Tutor mentions: 'Before your final presentation on the 22nd'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why does Professor Chen recommend testing a double-glass cover?",
        options_json: [
          "It is less likely to crack in strong coastal winds.",
          "It traps heat overnight despite blocking some sunlight.",
          "It prevents saltwater droplets from sticking to the glass.",
          "It eliminates the need for bottom insulation.",
        ],
        correct_answer: "It traps heat overnight despite blocking some sunlight.",
        explanation: "Tutor explains: 'It reduces transmission slightly, yes, but the extra air gap traps heat at night'.",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // SET 2 — PART 4: Lecture on Bioluminescence in Marine Organisms
  // =========================================================================
  {
    passage_group_id: "ielts-l-02-p4",
    passage_title: "Lecture on Bioluminescence in Marine Organisms",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Today we turn to bioluminescence—the biochemical production and emission of light by living organisms. While terrestrial examples such as fireflies and glow-worms are familiar, bioluminescence is overwhelmingly a marine phenomenon. In the open ocean below two hundred metres, known as the mesopelagic or twilight zone, sunlight fades rapidly, and estimates suggest that roughly seventy-six percent of observed organisms are capable of generating their own light.

At the molecular level, most marine bioluminescence relies on a reaction between a light-emitting compound called luciferin and an enzyme known as luciferase, in the presence of oxygen. Because almost all the chemical energy is converted directly into photons rather than heat, scientists refer to it as "cold light." Crucially, marine organisms predominantly emit blue-green wavelengths, around 470 nanometres, because blue light travels furthest through seawater without being absorbed. Red wavelengths, by contrast, vanish within the top few metres of the water column, which explains why many deep-sea crustaceans appear bright crimson at the surface yet look completely black in the dark abyss.

Why has this trait evolved independently dozens of times? Its functions fall into three broad categories: defence, predation, and communication. For defence, certain deep-sea squid release a glowing cloud of mucus instead of dark ink to startle predators and mask their escape. Meanwhile, hatchetfish use a strategy called counter-illumination: rows of light-producing organs along their bellies match the faint downwelling sunlight from above, erasing their silhouette from predators looking upward.

In predation, the female deep-sea anglerfish is perhaps the most famous example. She dangles a fleshy lure tipped with symbiotic luminous bacteria in front of her jaws to attract curious crustaceans. Interestingly, the fish itself cannot synthesize light; it provides shelter and nutrients to the bacteria in exchange for illumination.

Beyond marine ecology, bioluminescence has transformed biomedical research. Green fluorescent protein, originally isolated from the crystal jellyfish *Aequorea victoria*, allows geneticists to tag individual proteins inside living cells and track tumour growth under a microscope. In our next session, we will examine how bioluminescent dinoflagellates respond to coastal nutrient runoff.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Below two hundred metres, the open ocean is known as the _________ zone. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "twilight",
        explanation: "The lecturer states: 'known as the mesopelagic or twilight zone'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Approximately _________ percent of observed organisms in this zone can produce light. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "seventy-six",
        explanation: "The lecturer states: 'estimates suggest that roughly seventy-six percent of observed organisms are capable of generating their own light.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Bioluminescence requires luciferin, the enzyme luciferase, and _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "oxygen",
        explanation: "The lecturer explains: 'a reaction between a light-emitting compound called luciferin and an enzyme known as luciferase, in the presence of oxygen.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why do most marine organisms emit blue-green light around 470 nanometres?",
        options_json: [
          "Blue pigments are easiest to obtain from algae.",
          "Blue wavelengths penetrate seawater the furthest.",
          "Predators are completely blind to blue-green hues.",
          "Luciferase only functions at low temperatures.",
        ],
        correct_answer: "Blue wavelengths penetrate seawater the furthest.",
        explanation: "The lecturer states: 'because blue light travels furthest through seawater without being absorbed.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Some deep-sea squid confuse attackers by ejecting a glowing cloud of _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "mucus",
        explanation: "The lecture notes: 'certain deep-sea squid release a glowing cloud of mucus instead of dark ink'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How does counter-illumination help hatchetfish avoid predators?",
        options_json: [
          "It blinds predators swimming directly behind them.",
          "It mimics the brightness of sunlight from above to hide their shadow.",
          "It signals to nearby schools that a predator is approaching.",
          "It heats the surrounding water to deter cold-water sharks.",
        ],
        correct_answer: "It mimics the brightness of sunlight from above to hide their shadow.",
        explanation: "The lecturer explains: 'light-producing organs along their bellies match the faint downwelling sunlight from above, erasing their silhouette'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The lure of the female deep-sea anglerfish contains luminous _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "bacteria",
        explanation: "The lecturer states: 'a fleshy lure tipped with symbiotic luminous bacteria'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "In return for light, the anglerfish supplies shelter and _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "nutrients",
        explanation: "The lecture notes: 'it provides shelter and nutrients to the bacteria in exchange for illumination.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How is green fluorescent protein from crystal jellyfish used in medicine?",
        options_json: [
          "To replace synthetic antibiotics in hospitals",
          "To illuminate surgical rooms without heat",
          "To label proteins in living cells and monitor tumours",
          "To detect oxygen levels in deep-sea divers",
        ],
        correct_answer: "To label proteins in living cells and monitor tumours",
        explanation: "The lecturer says it 'allows geneticists to tag individual proteins inside living cells and track tumour growth under a microscope.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Next week's lecture will examine how bioluminescent dinoflagellates react to nutrient _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "runoff",
        explanation: "The lecturer concludes: 'respond to coastal nutrient runoff.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 3 — PART 1: Community Volunteer Festival Registration
  // =========================================================================
  {
    passage_group_id: "ielts-l-03-p1",
    passage_title: "Community Volunteer Festival Registration",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Speaker A: Good afternoon, Greenfields Community Festival Office. Samira speaking.
Speaker B: Hi Samira, I'd like to register as a volunteer for next month's riverside festival.
Speaker A: Fantastic, we always need extra hands! Let's get your details onto our roster. What's your name?
Speaker B: It's Owen Gallagher. That's G-A-L-L-A-G-H-E-R.
Speaker A: Thanks, Owen. And what's the best phone number to reach you on during the weekend?
Speaker B: My mobile is 07700 900412. Wait—no, I changed my SIM last month, so it's 07700 900482.
Speaker A: Got it, 482 at the end. Now, the festival runs from Friday July 18th to Sunday July 20th. Which days are you available?
Speaker B: I work on Friday, so I can only do Saturday and Sunday.
Speaker A: Weekend shifts are actually our busiest, so that's brilliant. We have two shift patterns: morning from 8 a.m. to 1 p.m., or afternoon from 1 p.m. to 6 p.m.
Speaker B: Morning shifts suit me best, if possible.
Speaker A: No problem. Now, which team would you like to join? We have Gate Welcome, Stage Logistics, and Litter & Recycling.
Speaker B: I helped with Stage Logistics last year, but I'd like something outdoors where I can chat to visitors—let's go with Gate Welcome.
Speaker A: Great choice. Do you have a valid first-aid certificate, just in case?
Speaker B: Not anymore, mine expired in March, though I do have a clean driving licence if you need supply runs.
Speaker A: Good to note. All volunteers receive a free green cotton T-shirt, plus meal vouchers worth twelve pounds per shift. Actually, our sponsor increased that yesterday—it's fifteen pounds per shift now.
Speaker B: Oh, even better! Where do we report on Saturday morning?
Speaker A: Meet at the Pavilion Car Park by 7:45 a.m. for a brief safety talk. Please bring a refillable water bottle, as we're avoiding single-use plastic cups this year.
Speaker B: Will do. Thanks very much, Samira!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Volunteer's surname: Owen _________ (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "Gallagher",
        explanation: "Speaker B spells his surname: 'It's Owen Gallagher. That's G-A-L-L-A-G-H-E-R.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Updated mobile number: 07700 _________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "900482",
        explanation: "Speaker B corrects his phone number: 'so it's 07700 900482.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Festival start date: July _________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "18th",
        explanation: "Speaker A says: 'the festival runs from Friday July 18th to Sunday July 20th.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "When is Owen available to volunteer?",
        options_json: [
          "Friday and Saturday",
          "Saturday and Sunday",
          "Friday only",
          "All three days of the festival",
        ],
        correct_answer: "Saturday and Sunday",
        explanation: "Speaker B states: 'I work on Friday, so I can only do Saturday and Sunday.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Owen prefers the _________ shift pattern (8 a.m. to 1 p.m.). (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "morning",
        explanation: "Speaker B says: 'Morning shifts suit me best, if possible.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why does Owen choose the Gate Welcome team?",
        options_json: [
          "He has never worked outdoors before.",
          "Stage Logistics is already full.",
          "He wants to talk with arriving visitors.",
          "It finishes earlier than the other teams.",
        ],
        correct_answer: "He wants to talk with arriving visitors.",
        explanation: "Speaker B explains: 'I'd like something outdoors where I can chat to visitors—let's go with Gate Welcome.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Owen currently holds a clean _________ licence. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "driving",
        explanation: "Speaker B notes: 'I do have a clean driving licence if you need supply runs.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Updated value of meal vouchers per shift: £_________ (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "fifteen",
        explanation: "Speaker A corrects the voucher value: 'Actually, our sponsor increased that yesterday—it's fifteen pounds per shift now.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Reporting time at Pavilion Car Park on Saturday: _________ a.m. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "7:45",
        explanation: "Speaker A instructs: 'Meet at the Pavilion Car Park by 7:45 a.m. for a brief safety talk.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Item volunteers must bring: a refillable water _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "bottle",
        explanation: "Speaker A requests: 'Please bring a refillable water bottle'.",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 3 — PART 2: Regional Railway Heritage Park Guide
  // =========================================================================
  {
    passage_group_id: "ielts-l-03-p2",
    passage_title: "Regional Railway Heritage Park Guide",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Hello everyone, and welcome aboard the Midland Railway Heritage Park. My name is Graham, and before you explore our forty-acre site, I'll walk you through today's timetable and safety rules so you can make the most of your visit. The park preserves a scenic branch line that originally carried coal and limestone between 1878 and 1964, before local volunteers rescued the track in the early 1980s and gradually restored the station buildings.

Right behind the ticket office stands Platform One, where our heritage steam train departs every forty-five minutes starting at 10:15 a.m. Today's locomotive is the *Iron Duke*, a saddle-tank engine built in 1927 for quarry shunting. The round trip takes thirty-five minutes, climbing gently through Ashwood Cutting—where you may spot wild deer along the embankment—before returning past the stone river viaduct.

If you're interested in how trains were controlled before computers, visit the Signal Box at the far end of Platform Two. You'll climb a steep wooden staircase to see twenty-four mechanical levers still connected to our points and semaphores. Because the cabin is compact, groups are limited to eight visitors at a time, and our volunteer signaller will explain how bell codes warned neighbouring stations of approaching freight.

Over in the Engine Shed, our restoration team is currently rebuilding a 1938 diesel shunter that spent thirty years hauling timber in Wales. You can watch them work from the raised viewing gallery—just remember not to lean over the yellow handrail, as heavy tools and oil drums are stored directly below, and sparks from welding occasionally drift across the workshop floor.

For families, the Miniature Railway beside the picnic meadow runs continuously until 4:00 p.m., costing three pounds per ride. Nearby, the Waiting Room Café offers locally roasted coffee and homemade fruitcake, plus gluten-free sandwiches prepared fresh each morning. Finally, please keep well back from the platform edge whenever a whistle sounds, and never cross the rails except via the wooden footbridge. Enjoy your step back into railway history!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The heritage branch line originally transported coal and _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "limestone",
        explanation: "Graham says: 'a branch line that originally carried coal and limestone between 1878 and 1964'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The first steam train departs Platform One at _________ a.m. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "10:15",
        explanation: "Graham states: 'departs every forty-five minutes starting at 10:15 a.m.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Duration of the steam train round trip: _________ minutes (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "thirty-five",
        explanation: "Graham notes: 'The round trip takes thirty-five minutes'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why are Signal Box visits restricted to eight people at a time?",
        options_json: [
          "The wooden staircase is under repair.",
          "The upper cabin has very limited space.",
          "Only eight headsets are available.",
          "Signallers are operating live trains.",
        ],
        correct_answer: "The upper cabin has very limited space.",
        explanation: "Graham explains: 'Because the cabin is compact, groups are limited to eight visitors at a time.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Inside the Signal Box, there are _________ mechanical levers. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "twenty-four",
        explanation: "Graham mentions: 'see twenty-four mechanical levers still connected to our points'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is the restoration team working on in the Engine Shed?",
        options_json: [
          "Repainting the *Iron Duke* steam engine",
          "Rebuilding a 1938 diesel shunter",
          "Repairing wooden passenger carriages",
          "Installing new semaphore signals",
        ],
        correct_answer: "Rebuilding a 1938 diesel shunter",
        explanation: "Graham says: 'our restoration team is currently rebuilding a 1938 diesel shunter.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Park Location to its visitor rule or feature: Signal Box",
        options_json: [
          "Maximum of eight visitors per group",
          "Do not lean over the yellow handrail",
          "Costs three pounds per ride",
          "Must be used to cross the rails",
        ],
        correct_answer: "Maximum of eight visitors per group",
        explanation: "At the Signal Box, 'groups are limited to eight visitors at a time.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Park Location to its visitor rule or feature: Engine Shed",
        options_json: [
          "Maximum of eight visitors per group",
          "Do not lean over the yellow handrail",
          "Costs three pounds per ride",
          "Must be used to cross the rails",
        ],
        correct_answer: "Do not lean over the yellow handrail",
        explanation: "In the Engine Shed, Graham warns: 'remember not to lean over the yellow handrail'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Park Location to its visitor rule or feature: Miniature Railway",
        options_json: [
          "Maximum of eight visitors per group",
          "Do not lean over the yellow handrail",
          "Costs three pounds per ride",
          "Must be used to cross the rails",
        ],
        correct_answer: "Costs three pounds per ride",
        explanation: "Graham states: 'the Miniature Railway beside the picnic meadow runs continuously until 4:00 p.m., costing three pounds per ride.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Visitors must cross the railway tracks only by using the wooden _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "footbridge",
        explanation: "Graham concludes: 'never cross the rails except via the wooden footbridge.'",
        difficulty: "easy",
      },
    ],
  },

  // =========================================================================
  // SET 3 — PART 3: Psychology Tutorial on Sleep Deprivation Studies
  // =========================================================================
  {
    passage_group_id: "ielts-l-03-p3",
    passage_title: "Psychology Tutorial on Sleep Deprivation Studies",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Tutor: Let's get started on your seminar paper reviewing experimental sleep deprivation studies. Nadia, Ben—what stood out to you when comparing the classic 1990s lab protocols with newer field studies?
Student 1: Well, Dr. Evans, I was struck by how misleading total sleep deprivation experiments can be. Keeping participants awake for forty-eight hours straight under bright laboratory lighting produces dramatic cognitive crashes, yet that rarely reflects how people actually lose sleep in daily life.
Student 2: True, though Nadia, those acute lab studies were still vital for isolating microsleeps—brief involuntary lapses lasting just two or three seconds where the brain temporarily shuts down even though the person's eyes remain open.
Tutor: Good balance, Ben. Both perspectives belong in your introduction. What about chronic partial sleep restriction—say, sleeping only five hours a night for two weeks?
Student 1: That's the part I found most alarming. In Van Dongen's landmark study, participants who slept six hours a night performed as poorly on reaction-time tests as people who had been awake for two full days, yet they rated themselves as only mildly tired.
Student 2: Yes! Their subjective awareness plateaued after a few days even while objective attention kept declining. That disconnect has huge implications for shift workers and medical residents who insist they have adapted to short nights.
Tutor: Precisely. Now, let's look at the methods section you're critiquing. Which measurement tool did you find most problematic?
Student 1: Self-reported sleep diaries. People consistently overestimate how quickly they fall asleep and forget brief midnight awakenings, especially when stressed.
Student 2: Agreed. Wrist actigraphy accelerometers are much better for tracking movement at home, though they still can't distinguish quiet wakefulness—like lying still reading—from actual light sleep.
Tutor: Which is why polysomnography remains the gold standard, despite its cost and the unfamiliarity of sleeping wired to electrodes. Before you submit on Wednesday, trim your section on caffeine countermeasures—it's drifting off-topic—and expand your discussion of adolescent circadian shifts.
Student 1: Right, we'll cut the caffeine part down to one paragraph and add the school start-time trials instead.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Why does Nadia (Student 1) criticise 48-hour total sleep deprivation studies?",
        options_json: [
          "They are unethical to conduct on university students.",
          "They do not represent how people normally experience sleep loss.",
          "They fail to produce measurable drops in attention.",
          "They cost too much to run in modern laboratories.",
        ],
        correct_answer: "They do not represent how people normally experience sleep loss.",
        explanation: "Student 1 says: 'that rarely reflects how people actually lose sleep in daily life.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Microsleeps are involuntary attention lapses lasting _________ or three seconds. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "two",
        explanation: "Student 2 defines microsleeps as 'brief involuntary lapses lasting just two or three seconds'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What was surprising about participants sleeping six hours a night in Van Dongen's study?",
        options_json: [
          "Their reaction times improved after the first week.",
          "They felt only slightly tired despite severe performance drops.",
          "They experienced more microsleeps than the 48-hour group.",
          "They refused to complete the reaction-time tests.",
        ],
        correct_answer: "They felt only slightly tired despite severe performance drops.",
        explanation: "Student 1 notes they 'performed as poorly on reaction-time tests as people who had been awake for two full days, yet they rated themselves as only mildly tired.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Both students note this gap between awareness and performance is especially risky for shift workers and medical _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "residents",
        explanation: "Student 2 mentions: 'huge implications for shift workers and medical residents.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The students agree that self-reported sleep _________ are unreliable. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "diaries",
        explanation: "Student 1 identifies the most problematic tool: 'Self-reported sleep diaries.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What limitation of wrist actigraphy does Ben (Student 2) point out?",
        options_json: [
          "Its batteries drain before a two-week study finishes.",
          "It cannot tell quiet wakefulness apart from light sleep.",
          "Participants frequently forget to wear it at night.",
          "It overestimates deep sleep in older adults.",
        ],
        correct_answer: "It cannot tell quiet wakefulness apart from light sleep.",
        explanation: "Student 2 explains: 'they still can't distinguish quiet wakefulness—like lying still reading—from actual light sleep.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Despite being expensive, _________ is still considered the gold standard measurement. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "polysomnography",
        explanation: "Tutor states: 'Which is why polysomnography remains the gold standard, despite its cost.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Day the students must submit their seminar paper: _________ (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "Wednesday",
        explanation: "Tutor reminds them: 'Before you submit on Wednesday'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What does Dr. Evans advise the students to shorten?",
        options_json: [
          "Their introduction on lab protocols",
          "Their critique of sleep diaries",
          "Their section on caffeine countermeasures",
          "Their review of adolescent circadian rhythms",
        ],
        correct_answer: "Their section on caffeine countermeasures",
        explanation: "Tutor says: 'trim your section on caffeine countermeasures—it's drifting off-topic'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Instead, the students will add evidence from school _________ trials. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "start-time",
        explanation: "Student 1 concludes: 'and add the school start-time trials instead.'",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // SET 3 — PART 4: Lecture on The Evolution of Gothic Vault Architecture
  // =========================================================================
  {
    passage_group_id: "ielts-l-03-p4",
    passage_title: "Lecture on The Evolution of Gothic Vault Architecture",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `In today's architectural history lecture, we trace how medieval masons solved one of engineering's greatest challenges: spanning vast cathedral interiors with stone ceilings while flooding those spaces with natural light. During the preceding Romanesque period, builders relied on semicircular barrel vaults. Because a round arch pushes outward as well as downward along its entire length, Romanesque walls had to be extraordinarily thick, leaving room for only small, narrow windows. Timber roofs were lighter, of course, yet they frequently burned down during urban fires, driving a relentless search for fireproof masonry ceilings.

Everything changed in the twelfth century with the synthesis of three structural innovations—each already known individually, but never before combined so systematically. The first was the pointed arch. Unlike a semicircular arch, a pointed arch channels weight more steeply downward, dramatically reducing outward lateral thrust. Furthermore, pointed arches allowed masons to span rectangular bays of varying widths while keeping the crown of every vault at a uniform height.

The second innovation was the ribbed groin vault. Rather than supporting a heavy continuous stone shell, masons built a skeletal framework of diagonal stone ribs first, then filled the triangular compartments between them with much thinner, lighter stone—often porous tufa or chalk. This reduced the dead weight of the ceiling by nearly half.

Yet even with pointed arches and ribbed vaults, builders pushing cathedrals higher—such as at Notre-Dame de Paris and Chartres—still faced wind loads and residual outward pressure high above the nave. Their third breakthrough was the external flying buttress. Introduced around 1175, these stone arches sprang across the side-aisle roofs to transfer upper-wall thrust outward to massive exterior piers.

Because the outer piers absorbed the structural load, the nave walls themselves were freed from bearing weight. Masons could now replace solid masonry with towering stained-glass clerestory windows, transforming stone interiors into luminous spaces. Next week, we will examine how late Gothic fan vaults in England pushed this skeletal logic to its decorative extreme.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Romanesque builders used semicircular _________ vaults that required very thick walls. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "barrel",
        explanation: "The lecturer states: 'builders relied on semicircular barrel vaults.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why did Romanesque cathedrals have only small windows?",
        options_json: [
          "Coloured glass was too expensive to import.",
          "Thick walls were needed to resist outward ceiling pressure.",
          "Medieval masons preferred dark, solemn interiors.",
          "Pointed arches blocked light from the upper roof.",
        ],
        correct_answer: "Thick walls were needed to resist outward ceiling pressure.",
        explanation: "The lecturer explains: 'Because a round arch pushes outward as well as downward along its entire length, Romanesque walls had to be extraordinarily thick, leaving room for only small, narrow windows.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Pointed arches directed weight more steeply downward, reducing outward lateral _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "thrust",
        explanation: "The lecture notes: 'dramatically reducing outward lateral thrust.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What geometric advantage did pointed arches give masons over semicircular arches?",
        options_json: [
          "They could cover rectangular spaces of different widths at the same height.",
          "They eliminated the need for wooden scaffolding during construction.",
          "They prevented rainwater from pooling on the stone roof.",
          "They required no mortar between individual stone blocks.",
        ],
        correct_answer: "They could cover rectangular spaces of different widths at the same height.",
        explanation: "The lecturer says: 'pointed arches allowed masons to span rectangular bays of varying widths while keeping the crown of every vault at a uniform height.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In ribbed groin vaults, triangular spaces between stone ribs were filled with light materials such as tufa or _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "chalk",
        explanation: "The lecturer mentions: 'much thinner, lighter stone—often porous tufa or chalk.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Using ribbed vaults cut the ceiling's dead weight by almost _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "half",
        explanation: "The lecture states: 'This reduced the dead weight of the ceiling by nearly half.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "External flying buttresses were introduced around the year _________. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "1175",
        explanation: "The lecturer notes: 'Introduced around 1175, these stone arches sprang across the side-aisle roofs'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Flying buttresses carried upper-wall pressure outward to heavy exterior _________. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "piers",
        explanation: "The lecturer explains: 'transfer upper-wall thrust outward to massive exterior piers.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What did external load-bearing piers allow masons to add to the nave walls?",
        options_json: [
          "Carved timber ceilings",
          "Tall stained-glass clerestory windows",
          "Double layers of Romanesque brickwork",
          "Wider stone staircases inside the piers",
        ],
        correct_answer: "Tall stained-glass clerestory windows",
        explanation: "The lecturer states: 'Masons could now replace solid masonry with towering stained-glass clerestory windows'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Next week's lecture will focus on late Gothic _________ vaults in England. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "fan",
        explanation: "The lecturer concludes: 'examine how late Gothic fan vaults in England pushed this skeletal logic to its decorative extreme.'",
        difficulty: "easy",
      },
    ],
  },
];
