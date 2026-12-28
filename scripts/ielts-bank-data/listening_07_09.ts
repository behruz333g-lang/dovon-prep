import type { IeltsListeningPart } from "./types.ts";

export const LISTENING_07_09: IeltsListeningPart[] = [
  // =========================================================================
  // SET 7
  // =========================================================================
  {
    passage_group_id: "ielts-l-07-p1",
    passage_title: "Bicycle Rental and Cycling Tour Booking",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Receptionist: Good morning, Riverbend Cycle Hire and Tours, Hannah speaking. How can I help you today?
Caller: Hi Hannah. My partner and I are visiting the area this weekend, and we'd like to rent two bicycles and possibly join one of your guided coastal tours.
Receptionist: Lovely! Let me take a few details first so I can check availability. Could I have your full name, please?
Caller: Yes, it's Daniel Kowalski. That's K-O-W-A-L-S-K-I.
Receptionist: Got it, thank you. And what date were you hoping to come in?
Caller: We arrive on Friday evening, so we'd like to book for Saturday the fourteenth of October. Actually, wait—my partner has a dentist appointment that morning? No, sorry, that's next week. Yes, Saturday the fourteenth is definitely fine.
Receptionist: Saturday the fourteenth, no problem. Now, for the guided coastal tour, we have two departures: a morning group at nine fifteen and an afternoon ride at two o'clock. Which suits you better?
Caller: The morning one sounds great, especially if the wind picks up later. How long does the route take?
Receptionist: It's a relaxed twenty-two-kilometre loop, and we usually finish around twelve thirty, including a stop at the lighthouse café. Are you comfortable on standard hybrid bikes, or would you prefer electric-assist models?
Caller: We're fairly fit, so standard hybrids are fine for us. Do you include helmets and locks in the rental fee?
Receptionist: Yes, helmets, combination locks, and a small handlebar pouch are all included at no extra charge. We do ask riders to bring their own water bottle, though we have a refill tap at the depot. What about frame sizes?
Caller: I'm quite tall, so I'll need a large frame, and my partner is average height—a medium frame should work well.
Receptionist: A large and a medium hybrid, noted. Let me tell you about the pricing. A half-day guided tour normally costs thirty-eight pounds per person, which covers the bike, guide, and insurance. However, because you're booking two spots together, you qualify for our weekend pair rate of thirty-four pounds each.
Caller: Oh, that's a nice saving. Do we pay a deposit now, or settle the full amount when we arrive?
Receptionist: We ask for a twenty-pound deposit over the phone to hold the bikes, and you pay the balance at the desk. By the way, our shop is easy to find—we're right behind the old railway station, on Millbank Lane. Look for the bright green awning.
Caller: Millbank Lane, behind the old railway station. Perfect. And just in case it pours with rain on Saturday morning, what's your cancellation policy?
Receptionist: If there's heavy rain or a weather warning, we let you reschedule free of charge or receive a full refund, provided you call us before eight thirty on the morning of the ride.
Caller: That's very fair. Let me read out my card number for the deposit.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Customer surname: Daniel ________",
        options_json: null,
        correct_answer: "Kowalski",
        explanation: "The caller spells out his surname: 'Daniel Kowalski. That's K-O-W-A-L-S-K-I.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Booking date: Saturday ________ October",
        options_json: null,
        correct_answer: "fourteenth",
        explanation: "The caller confirms after checking: 'Yes, Saturday the fourteenth is definitely fine.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Departure time chosen: ________",
        options_json: null,
        correct_answer: "nine fifteen",
        explanation: "The receptionist offers 'a morning group at nine fifteen' and the caller chooses 'The morning one'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Distance of the coastal loop: ________ km",
        options_json: null,
        correct_answer: "twenty-two",
        explanation: "The receptionist states: 'It's a relaxed twenty-two-kilometre loop'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What type of bicycles does the caller choose?",
        options_json: [
          "Electric-assist models",
          "Standard hybrids",
          "Racing road bikes",
          "Folding commuter bikes",
        ],
        correct_answer: "Standard hybrids",
        explanation: "The caller says: 'We're fairly fit, so standard hybrids are fine for us.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Which item must riders bring themselves?",
        options_json: [
          "A safety helmet",
          "A combination lock",
          "A water bottle",
          "A handlebar pouch",
        ],
        correct_answer: "A water bottle",
        explanation: "The receptionist explains: 'We do ask riders to bring their own water bottle, though we have a refill tap at the depot.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Discounted weekend pair rate per person: £________",
        options_json: null,
        correct_answer: "thirty-four",
        explanation: "The receptionist notes: 'you qualify for our weekend pair rate of thirty-four pounds each.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Deposit required by phone: £________",
        options_json: null,
        correct_answer: "twenty",
        explanation: "The receptionist says: 'We ask for a twenty-pound deposit over the phone to hold the bikes'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Shop address: ________ Lane (behind the old railway station)",
        options_json: null,
        correct_answer: "Millbank",
        explanation: "The receptionist gives the location: 'right behind the old railway station, on Millbank Lane.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "To get a full refund in heavy rain, customers must call before:",
        options_json: [
          "8:00 a.m.",
          "8:30 a.m.",
          "9:00 a.m.",
          "9:15 a.m.",
        ],
        correct_answer: "8:30 a.m.",
        explanation: "The receptionist says you receive a full refund 'provided you call us before eight thirty on the morning of the ride.'",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-07-p2",
    passage_title: "Municipal Recycling Facility Open Day",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Good morning, everyone, and welcome to the Greenvale Municipal Recycling Facility Open Day. My name is Marcus Vance, and I'm the operations coordinator here. Before we put on our high-visibility vests and step onto the viewing walkway, I'd like to give you a quick overview of how the plant works and what you'll see in each zone today.

Our facility processes roughly four hundred tonnes of household waste every week from across the borough. When collection lorries arrive at the main weighbridge, they tip their loads onto the reception floor. From there, a conveyor belt carries mixed recyclables into the primary sorting hall. The first stage uses a rotating drum screen—we call it a trommel—which separates flat items like cardboard and newspapers from heavier three-dimensional containers such as bottles and cans.

Next, you'll notice a series of overhead magnets. These pull out steel food tins automatically, while an eddy-current separator uses a reversing magnetic field to flick aluminium drink cans into a separate chute. Plastics are trickier because different polymers can't be melted together. That's why we installed optical scanners last year. Using infrared light, these sensors identify the resin type in milliseconds and trigger tiny jets of air to blast PET bottles away from opaque milk jugs.

Now let's look at today's open-day zones so you can plan your visit. In Zone A, right beside the visitor car park, our education team is running a compost workshop where you can learn how garden trimmings are turned into soil improver. Zone B is the glass-crushing bay, where clear, green, and amber bottles are pulverised into fine cullet for road-surfacing aggregate. Please note that hearing protection is mandatory inside Zone B, and we have spare ear defenders at the door.

In Zone C, located in the north annexe, we have our electrical repair café. Local volunteers will be demonstrating how small appliances like toasters and kettles can be fixed rather than binned. Finally, Zone D—the upstairs gallery—houses our textile baling press and an interactive display on why contaminated items, especially greasy pizza boxes and plastic film, still cause costly shutdowns on our sorting lines.

Before we head out, one practical reminder: photography is welcome in the courtyard and the upstairs gallery, but please keep cameras switched off inside the main sorting hall for safety reasons. Refreshments are available free of charge in the marquee until three thirty. Let's collect our vests and begin!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Weekly household waste processed: approximately ________ tonnes",
        options_json: null,
        correct_answer: "four hundred",
        explanation: "Marcus states: 'Our facility processes roughly four hundred tonnes of household waste every week'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Rotating drum screen that separates flat paper from containers: a ________",
        options_json: null,
        correct_answer: "trommel",
        explanation: "The speaker explains: 'uses a rotating drum screen—we call it a trommel—which separates flat items'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How are aluminium drink cans separated from other waste?",
        options_json: [
          "By manual pickers on the main belt",
          "By an eddy-current separator",
          "By infrared optical scanners",
          "By overhead steel magnets",
        ],
        correct_answer: "By an eddy-current separator",
        explanation: "The transcript states: 'an eddy-current separator uses a reversing magnetic field to flick aluminium drink cans into a separate chute.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Optical scanners use ________ light to identify plastic resin types.",
        options_json: null,
        correct_answer: "infrared",
        explanation: "Marcus explains: 'Using infrared light, these sensors identify the resin type in milliseconds'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Zone A to its open-day activity.",
        options_json: [
          "Compost workshop",
          "Glass-crushing bay",
          "Electrical repair café",
          "Textile baling press display",
          "Lorry weighbridge tour",
        ],
        correct_answer: "Compost workshop",
        explanation: "The speaker says: 'In Zone A, right beside the visitor car park, our education team is running a compost workshop'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Zone B to its open-day activity.",
        options_json: [
          "Compost workshop",
          "Glass-crushing bay",
          "Electrical repair café",
          "Textile baling press display",
          "Lorry weighbridge tour",
        ],
        correct_answer: "Glass-crushing bay",
        explanation: "The speaker notes: 'Zone B is the glass-crushing bay, where clear, green, and amber bottles are pulverised'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Zone C to its open-day activity.",
        options_json: [
          "Compost workshop",
          "Glass-crushing bay",
          "Electrical repair café",
          "Textile baling press display",
          "Lorry weighbridge tour",
        ],
        correct_answer: "Electrical repair café",
        explanation: "The transcript states: 'In Zone C, located in the north annexe, we have our electrical repair café.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Zone D to its open-day activity.",
        options_json: [
          "Compost workshop",
          "Glass-crushing bay",
          "Electrical repair café",
          "Textile baling press display",
          "Lorry weighbridge tour",
        ],
        correct_answer: "Textile baling press display",
        explanation: "Marcus explains: 'Zone D—the upstairs gallery—houses our textile baling press and an interactive display'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Example of a contaminant that causes sorting line shutdowns: greasy ________",
        options_json: null,
        correct_answer: "pizza boxes",
        explanation: "The speaker mentions 'why contaminated items, especially greasy pizza boxes and plastic film, still cause costly shutdowns'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Where are visitors NOT allowed to take photographs?",
        options_json: [
          "In the visitor courtyard",
          "In the upstairs gallery",
          "In the refreshment marquee",
          "Inside the main sorting hall",
        ],
        correct_answer: "Inside the main sorting hall",
        explanation: "Marcus warns: 'please keep cameras switched off inside the main sorting hall for safety reasons.'",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-07-p3",
    passage_title: "History Students Researching Industrial Canals",
    part_number: 3,
    difficulty: "medium",
    transcript_text: `Tutor: Come in, Priya and Liam. How is your dissertation research on eighteenth-century British industrial canals progressing?
Priya: Pretty well, Dr Patel. We spent Tuesday in the county archives looking at the Bridgewater Canal ledger books, and the level of detail on freight charges is astonishing.
Liam: Yes, though I have to admit I struggled at first with the old handwriting—especially the abbreviations for weights and tolls. Once Priya showed me the glossary at the back of the reference binder, it got much easier.
Tutor: Good tip. Now, what surprised you most about the economic impact of the early canal network?
Priya: For me, it was how rapidly coal prices dropped in Manchester once the waterway opened. Before 1761, packhorses had to haul coal over muddy tracks, which doubled the cost. The canal halved the retail price almost overnight.
Liam: True, but I think historians sometimes overlook the engineering risks. When James Brindley proposed carrying the canal over the River Irwell on a stone aqueduct, plenty of investors mocked the idea as reckless. Yet the Barton Aqueduct became a marvel of its time.
Tutor: That's a strong contrast. Have you decided how to structure the three main chapters of your joint presentation next week?
Priya: We're dividing it thematically. I'm taking Chapter One on financing—how aristocratic landowners partnered with local merchants through joint-stock subscriptions.
Liam: And I'm covering Chapter Two, which focuses on the navvies—the itinerant labourers who dug the cuttings and lined the beds with puddle clay to stop water leaking out.
Tutor: What about Chapter Three?
Priya: We thought we'd look at the decline of canal freight in the 1840s when railways arrived. Actually, Dr Patel, did canal companies collapse immediately, or did they adapt?
Tutor: They didn't vanish overnight. Many survived well into the twentieth century by carrying bulky, low-value goods like gravel and timber where speed didn't matter. Some even leased their towpaths for telegraph lines! You should definitely mention that nuance.
Liam: Great, we'll add a slide on railway competition versus niche survival. Oh, and Priya, remember we still need to verify the lock dimensions on the Grand Trunk section before Friday.
Priya: Right—I'll check the surveyor's map in the special collections room this afternoon.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "What difficulty did Liam initially face in the county archives?",
        options_json: [
          "Missing pages in the ledger books",
          "Understanding the old handwriting and abbreviations",
          "Restricted access to the special collections room",
          "Calculating eighteenth-century currency conversions",
        ],
        correct_answer: "Understanding the old handwriting and abbreviations",
        explanation: "Liam says: 'I struggled at first with the old handwriting—especially the abbreviations for weights and tolls.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Before the canal opened, coal was transported over muddy tracks by ________.",
        options_json: null,
        correct_answer: "packhorses",
        explanation: "Priya explains: 'Before 1761, packhorses had to haul coal over muddy tracks, which doubled the cost.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How did investors initially react to James Brindley's stone aqueduct proposal?",
        options_json: [
          "They enthusiastically funded it",
          "They insisted on a wooden bridge instead",
          "Many mocked it as reckless",
          "They demanded government guarantees",
        ],
        correct_answer: "Many mocked it as reckless",
        explanation: "Liam notes: 'plenty of investors mocked the idea as reckless.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Name of the famous stone aqueduct over the River Irwell: ________ Aqueduct",
        options_json: null,
        correct_answer: "Barton",
        explanation: "Liam states: 'Yet the Barton Aqueduct became a marvel of its time.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Who is responsible for Chapter One on canal financing?",
        options_json: [
          "Priya",
          "Liam",
          "Dr Patel",
          "Both Priya and Liam",
        ],
        correct_answer: "Priya",
        explanation: "Priya says: 'I'm taking Chapter One on financing—how aristocratic landowners partnered with local merchants'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Navvies lined canal beds with ________ to prevent water leakage.",
        options_json: null,
        correct_answer: "puddle clay",
        explanation: "Liam explains that navvies 'lined the beds with puddle clay to stop water leaking out.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "According to Dr Patel, how did some canal companies survive competition from railways?",
        options_json: [
          "By converting canals into toll roads",
          "By carrying bulky, low-value goods like gravel and timber",
          "By merging with steamship operators",
          "By increasing passenger boat speeds",
        ],
        correct_answer: "By carrying bulky, low-value goods like gravel and timber",
        explanation: "Dr Patel explains: 'Many survived well into the twentieth century by carrying bulky, low-value goods like gravel and timber'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Some canal companies generated extra income by leasing towpaths for ________.",
        options_json: null,
        correct_answer: "telegraph lines",
        explanation: "Dr Patel adds: 'Some even leased their towpaths for telegraph lines!'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What do Priya and Liam agree to add to Chapter Three?",
        options_json: [
          "A comparison of canal and railway ticket prices",
          "A map of eighteenth-century coal mines",
          "A slide on railway competition versus niche survival",
          "A biography of James Brindley",
        ],
        correct_answer: "A slide on railway competition versus niche survival",
        explanation: "Liam says: 'Great, we'll add a slide on railway competition versus niche survival.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Priya will check the surveyor's map to verify ________ on the Grand Trunk section.",
        options_json: null,
        correct_answer: "lock dimensions",
        explanation: "Liam reminds her: 'we still need to verify the lock dimensions on the Grand Trunk section before Friday.'",
        difficulty: "hard",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-07-p4",
    passage_title: "Lecture on Circadian Rhythms in Shift Workers",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Good afternoon. Today we're examining chronobiology—specifically, how night-shift work disrupts human circadian rhythms and what occupational health researchers are doing to mitigate those effects.

At the centre of our internal timing system sits a tiny cluster of roughly twenty thousand neurons in the hypothalamus known as the suprachiasmatic nucleus, or SCN. The SCN acts as the body's master clock, synchronising peripheral clocks found in the liver, heart, and digestive tract. Its primary external cue—called a zeitgeber in chronobiology—is ambient light entering specialised retinal ganglion cells, which signal whether it is day or night.

When a hospital nurse or factory technician works from eleven p.m. to seven a.m., a fundamental conflict arises. Bright artificial lighting in the workplace tells the SCN to suppress melatonin, the hormone that promotes sleepiness, while raising core body temperature. Yet as soon as the worker steps outside into morning sunlight on the commute home, that blue-wavelength light triggers an alerting response, making it remarkably difficult to fall asleep during the day.

Epidemiological studies show that chronic circadian misalignment does far more than cause simple fatigue. Over several years, rotating-shift workers exhibit a measurable rise in insulin resistance, partly because eating heavy meals at three in the morning forces the pancreas to process glucose when metabolic enzymes are programmed for fasting. Long-term data also link prolonged night work to elevated blood pressure and a higher incidence of gastrointestinal complaints.

So, how can employers and workers reduce this physiological strain? First, lighting design matters enormously. Installing tunable LED fixtures that emit warmer, amber-toned wavelengths toward the end of a night shift helps prevent premature alertness. Conversely, wearing wraparound sunglasses on the journey home blocks morning blue light from resetting the master clock.

Second, researchers have tested strategic scheduling. Contrary to traditional practice, rotating shifts forward—moving from morning to afternoon to night—aligns far better with the natural human tendency for a slightly longer than twenty-four-hour cycle, compared with backward rotation. Finally, timed meal windows, often called time-restricted eating, show promising results in recent trials: confining caloric intake to daytime and early evening hours appears to keep liver metabolism synchronised even when sleep patterns are inverted.

To conclude, while society relies on round-the-clock services, understanding the biology of the SCN allows us to design smarter schedules, smarter lighting, and healthier nutritional habits for shift workers.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The body's master clock is a cluster of neurons in the ________.",
        options_json: null,
        correct_answer: "hypothalamus",
        explanation: "The lecturer states: 'a tiny cluster of roughly twenty thousand neurons in the hypothalamus known as the suprachiasmatic nucleus'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "External timing cues such as ambient light are known as a ________.",
        options_json: null,
        correct_answer: "zeitgeber",
        explanation: "The speaker defines it: 'Its primary external cue—called a zeitgeber in chronobiology—is ambient light'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Bright workplace lighting suppresses ________, the hormone that promotes sleepiness.",
        options_json: null,
        correct_answer: "melatonin",
        explanation: "The lecture notes: 'Bright artificial lighting in the workplace tells the SCN to suppress melatonin'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why do night-shift workers struggle to sleep after arriving home in the morning?",
        options_json: [
          "Their core body temperature drops too suddenly",
          "Morning sunlight triggers an alerting response",
          "Peripheral clocks in the liver shut down",
          "Caffeine remains active in the bloodstream for twelve hours",
        ],
        correct_answer: "Morning sunlight triggers an alerting response",
        explanation: "The lecturer explains that on the commute home, 'blue-wavelength light triggers an alerting response, making it remarkably difficult to fall asleep'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Eating heavy meals at 3 a.m. contributes to higher ________ in rotating-shift workers.",
        options_json: null,
        correct_answer: "insulin resistance",
        explanation: "The speaker says: 'rotating-shift workers exhibit a measurable rise in insulin resistance, partly because eating heavy meals at three in the morning'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Long-term night work is also linked to elevated ________ and digestive issues.",
        options_json: null,
        correct_answer: "blood pressure",
        explanation: "The transcript states: 'Long-term data also link prolonged night work to elevated blood pressure'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Tunable LEDs at the end of a shift should emit warmer, ________ wavelengths.",
        options_json: null,
        correct_answer: "amber-toned",
        explanation: "The lecturer recommends: 'tunable LED fixtures that emit warmer, amber-toned wavelengths toward the end of a night shift'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Wearing ________ on the commute home blocks morning blue light.",
        options_json: null,
        correct_answer: "wraparound sunglasses",
        explanation: "The speaker advises: 'wearing wraparound sunglasses on the journey home blocks morning blue light'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Which shift-rotation pattern aligns best with natural human biology?",
        options_json: [
          "Permanent night shifts without rotation",
          "Backward rotation from night to afternoon to morning",
          "Forward rotation from morning to afternoon to night",
          "Random weekly rotation based on staff preference",
        ],
        correct_answer: "Forward rotation from morning to afternoon to night",
        explanation: "The lecturer states: 'rotating shifts forward—moving from morning to afternoon to night—aligns far better with the natural human tendency'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Confining calories to daytime and early evening helps keep ________ synchronised.",
        options_json: null,
        correct_answer: "liver metabolism",
        explanation: "The speaker concludes that time-restricted eating 'appears to keep liver metabolism synchronised even when sleep patterns are inverted.'",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 8
  // =========================================================================
  {
    passage_group_id: "ielts-l-08-p1",
    passage_title: "Fitness and Swimming Pool Membership Inquiry",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I've just moved into the neighbourhood and I'd like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I'm afraid.
Caller: That's plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that's clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What's your name, please?
Caller: It's Owen Gallagher. That's G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what's your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it's 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you're using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Pool length at Harbourside Leisure Centre: ________ metres",
        options_json: null,
        correct_answer: "twenty-five",
        explanation: "The advisor mentions 'the gym and the twenty-five-metre pool from six thirty in the morning'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "When are off-peak members NOT allowed to use the facilities?",
        options_json: [
          "Weekday mornings",
          "Weekday early afternoons",
          "Saturdays",
          "Sundays",
        ],
        correct_answer: "Saturdays",
        explanation: "Samira states: 'Saturdays are peak-only, I'm afraid.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Off-peak monthly membership fee: £________",
        options_json: null,
        correct_answer: "thirty-nine",
        explanation: "The advisor confirms: 'whereas the off-peak plan is thirty-nine pounds per month.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "One-off joining fee (includes induction): £________",
        options_json: null,
        correct_answer: "twenty-five",
        explanation: "Samira explains: 'There is also a one-off joining fee of twenty-five pounds, which covers your induction session'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Which class requires an additional £6 payment per session?",
        options_json: [
          "Aqua aerobics",
          "Circuit training",
          "Specialist pilates",
          "Spin cycling",
        ],
        correct_answer: "Specialist pilates",
        explanation: "The advisor says: 'Specialist pilates classes cost an extra six pounds per session.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Caller's surname: Owen ________",
        options_json: null,
        correct_answer: "Gallagher",
        explanation: "The caller gives and spells his surname: 'Owen Gallagher. That's G-A-L-L-A-G-H-E-R.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Caller's address: Flat 4, 17 ________ Grove",
        options_json: null,
        correct_answer: "Chestnut",
        explanation: "Owen provides his address: 'Flat four, seventeen Chestnut Grove.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Contact telephone number: ________",
        options_json: null,
        correct_answer: "07700 900412",
        explanation: "Owen states his phone number: 'Yes, it's 07700 900412.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Booked induction appointment: ________ at 10:30",
        options_json: null,
        correct_answer: "Thursday",
        explanation: "Owen selects the slot: 'Thursday at ten thirty works well.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What is compulsory for swimmers using the lap lanes?",
        options_json: [
          "Goggles",
          "Swimming caps",
          "Flip-flops",
          "Nose clips",
        ],
        correct_answer: "Swimming caps",
        explanation: "Samira reminds him: 'remember that swimming caps are compulsory in the lap lanes.'",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-08-p2",
    passage_title: "Botanical Seed Bank Public Exhibition",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Hello and welcome to the Meadowbrook Botanical Seed Bank. I'm Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won't rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let's look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The Meadowbrook Seed Bank was founded in ________.",
        options_json: null,
        correct_answer: "1998",
        explanation: "Dr Cho states: 'Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How does Meadowbrook differ from commercial agricultural seed banks?",
        options_json: [
          "It only stores seeds from tropical rainforests",
          "It focuses on native wildflowers, herbs, and endangered trees",
          "It sells hybrid wheat and maize to local farmers",
          "It freezes seeds without drying them first",
        ],
        correct_answer: "It focuses on native wildflowers, herbs, and endangered trees",
        explanation: "Dr Cho explains: 'Unlike commercial agricultural banks that focus on staple crops... our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Seeds are dehydrated at ________ percent relative humidity before freezing.",
        options_json: null,
        correct_answer: "fifteen",
        explanation: "The speaker says: 'Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won't rupture their cells'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why are seeds X-rayed during processing?",
        options_json: [
          "To sterilise the outer seed coat",
          "To measure moisture content accurately",
          "To check that embryos are intact",
          "To separate seeds by weight",
        ],
        correct_answer: "To check that embryos are intact",
        explanation: "Dr Cho states that seeds are 'X-rayed to check that embryos are intact'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Temperature inside the underground cold vaults: minus ________ degrees Celsius",
        options_json: null,
        correct_answer: "twenty",
        explanation: "The transcript notes: 'entering our underground cold vaults at minus twenty degrees Celsius.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Gallery One ('The Cryogenic Vault') to its main feature.",
        options_json: [
          "Observation window into the working freezer store",
          "Wind-tunnel models of spinning and parachute seeds",
          "Archaeological barley and medicinal plant touchscreens",
          "Drone footage of rewilded quarries",
          "Live germination lab demonstration",
        ],
        correct_answer: "Observation window into the working freezer store",
        explanation: "Dr Cho explains: 'Gallery One... Here you can peer through a triple-glazed observation window directly into our working freezer store'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Gallery Two ('Seeds in Motion') to its main feature.",
        options_json: [
          "Observation window into the working freezer store",
          "Wind-tunnel models of spinning and parachute seeds",
          "Archaeological barley and medicinal plant touchscreens",
          "Drone footage of rewilded quarries",
          "Live germination lab demonstration",
        ],
        correct_answer: "Wind-tunnel models of spinning and parachute seeds",
        explanation: "The speaker notes: 'Gallery Two, \"Seeds in Motion,\" features high-speed photography and wind-tunnel models... parachute-seed launcher'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Gallery Three ('Ancient Grains and Remedies') to its main feature.",
        options_json: [
          "Observation window into the working freezer store",
          "Wind-tunnel models of spinning and parachute seeds",
          "Archaeological barley and medicinal plant touchscreens",
          "Drone footage of rewilded quarries",
          "Live germination lab demonstration",
        ],
        correct_answer: "Archaeological barley and medicinal plant touchscreens",
        explanation: "Dr Cho states: 'Gallery Three... displays three-thousand-year-old barley seeds... alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Gallery Four ('Restoration in Action') to its main feature.",
        options_json: [
          "Observation window into the working freezer store",
          "Wind-tunnel models of spinning and parachute seeds",
          "Archaeological barley and medicinal plant touchscreens",
          "Drone footage of rewilded quarries",
          "Live germination lab demonstration",
        ],
        correct_answer: "Drone footage of rewilded quarries",
        explanation: "The speaker says: 'Gallery Four... You can see before-and-after drone footage of disused quarries transformed into orchid meadows'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Audio guides are available free in ________ languages at the information kiosk.",
        options_json: null,
        correct_answer: "five",
        explanation: "Dr Cho concludes: 'audio guides in five languages are available free from the information kiosk.'",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-08-p3",
    passage_title: "Computer Science Tutorial on Voice Recognition Bias",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let's unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That's a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model's vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren't failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn't help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla's Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We'll add a subsection on dataset provenance and consent auditing.
Theo: And I'll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Total number of speakers in the balanced test corpus: ________",
        options_json: null,
        correct_answer: "four hundred",
        explanation: "Maya states: 'We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Average word error rate for Glaswegian or West African English accents: ________ percent",
        options_json: null,
        correct_answer: "nineteen",
        explanation: "Theo reports: 'For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "According to Maya, what caused most of the recognition errors?",
        options_json: [
          "Poor microphone hardware in test recordings",
          "Unfamiliarity with rare technical vocabulary",
          "Mishearing everyday vowels and consonant clusters due to acoustic training data",
          "Excessive background traffic noise in the corpus",
        ],
        correct_answer: "Mishearing everyday vowels and consonant clusters due to acoustic training data",
        explanation: "Maya explains: 'Mostly the acoustic training data... they were mishearing everyday vowels and consonant clusters'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In medical dictation tests, language models replaced regional idioms with common ________.",
        options_json: null,
        correct_answer: "corporate phrases",
        explanation: "Theo notes: 'the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why does Maya recommend fine-tuning open-weight models instead of training from scratch?",
        options_json: [
          "Open-weight models have zero licensing restrictions",
          "Training from scratch requires enormous GPU clusters",
          "Fine-tuning eliminates the need for any accent datasets",
          "Open-weight models already support every regional dialect",
        ],
        correct_answer: "Training from scratch requires enormous GPU clusters",
        explanation: "Maya says fine-tuning is 'far more realistic than training a transformer from scratch, which requires enormous GPU clusters.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Example of a targeted accent dataset mentioned by Maya: Mozilla's ________",
        options_json: null,
        correct_answer: "Common Voice",
        explanation: "Maya refers to 'targeted accent datasets—such as Mozilla's Common Voice'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What parameters did Theo's team vary during data augmentation?",
        options_json: [
          "Sentence length, punctuation, and spelling",
          "Pitch, speaking rate, and background noise",
          "Audio file format and compression bitrate",
          "Speaker gender and microphone distance",
        ],
        correct_answer: "Pitch, speaking rate, and background noise",
        explanation: "Theo explains: 'By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Professor Evans warns them to address ________ in their ethics paragraph.",
        options_json: null,
        correct_answer: "speaker consent",
        explanation: "The lecturer cautions: 'make sure your ethics paragraph addresses speaker consent.'",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Who will add a subsection on dataset provenance and consent auditing?",
        options_json: [
          "Maya",
          "Theo",
          "Professor Evans",
          "Both Maya and Theo",
        ],
        correct_answer: "Maya",
        explanation: "Maya responds: 'Good catch. We'll add a subsection on dataset provenance and consent auditing.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Who will re-run statistical significance tests on the elderly speaker subset?",
        options_json: [
          "Maya",
          "Theo",
          "Professor Evans",
          "Both Maya and Theo",
        ],
        correct_answer: "Theo",
        explanation: "Theo says: 'And I'll re-run the statistical significance tests on the elderly speaker subset tonight'.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-08-p4",
    passage_title: "Lecture on Pollinator Co-evolution with Orchids",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Welcome to today's evolutionary biology lecture. We're exploring one of nature's most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect's thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee's abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male's head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect's population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Approximate number of described orchid species worldwide: over ________",
        options_json: null,
        correct_answer: "twenty-eight thousand",
        explanation: "The lecturer states: 'With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Darwin predicted a Madagascan moth with a thirty-centimetre ________.",
        options_json: null,
        correct_answer: "proboscis",
        explanation: "The speaker mentions Darwin 'famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Proportion of orchid species that offer no nectar reward: roughly ________",
        options_json: null,
        correct_answer: "one-third",
        explanation: "The lecturer explains: 'roughly one-third of all species offer no nectar reward whatsoever.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Sticky pollen packets attached to visiting insects are called ________.",
        options_json: null,
        correct_answer: "pollinia",
        explanation: "The speaker defines them: 'luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect's thorax.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How do Ophrys bee orchids attract male solitary bees?",
        options_json: [
          "By producing unusually high volumes of sugary nectar",
          "By emitting waxy compounds that mimic female mating pheromones",
          "By vibrating their petals to imitate bee wingbeats",
          "By providing shelter inside hollow stems overnight",
        ],
        correct_answer: "By emitting waxy compounds that mimic female mating pheromones",
        explanation: "The lecturer explains that Ophrys orchids 'produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Male bees are tricked into attempting ________ with the orchid lip.",
        options_json: null,
        correct_answer: "pseudocopulation",
        explanation: "The transcript states: 'the flower tricks male bees into attempting pseudocopulation.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What is 'phenological mismatch' as described in the lecture?",
        options_json: [
          "Two orchid species competing for the same soil nutrients",
          "Pollinators emerging out of sync with orchid flowering times",
          "Insects developing resistance to plant chemical scents",
          "Orchids hybridising with unrelated wildflower species",
        ],
        correct_answer: "Pollinators emerging out of sync with orchid flowering times",
        explanation: "The lecturer defines phenological mismatch: 'if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Conservationists are moving from single-species protection to ________ restoration.",
        options_json: null,
        correct_answer: "network-based",
        explanation: "The speaker notes: 'Conservationists are therefore shifting from single-species protection to network-based restoration.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Managers plant supporting ________ around reserves to sustain pollinators.",
        options_json: null,
        correct_answer: "nectar flora",
        explanation: "The lecturer explains that 'planting supporting nectar flora around orchid reserves' ensures pollinators have reliable food.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What is the main takeaway of the lecture's conclusion?",
        options_json: [
          "Orchids will soon evolve to self-pollinate without insects",
          "Hyper-specialised mutualisms are both remarkable and ecologically fragile",
          "Artificial hand-pollination is the only way to save European orchids",
          "Darwin's original 1862 predictions have largely been disproven",
        ],
        correct_answer: "Hyper-specialised mutualisms are both remarkable and ecologically fragile",
        explanation: "The lecturer concludes that orchid co-evolution 'illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.'",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 9
  // =========================================================================
  {
    passage_group_id: "ielts-l-09-p1",
    passage_title: "Local Theatre Group Audition Registration",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Coordinator: Hello, Alderwood Community Theatre, Rachel speaking. How can I help?
Caller: Hi Rachel. I saw your poster at the library about auditions for the winter play, and I'd love to register for a slot.
Coordinator: Wonderful! We're staging a comedy called "A Storm in the Attic" this December, and we're welcoming both experienced actors and newcomers. Let me take your details for the audition sheet. What's your full name?
Caller: It's Nadia Mansour. That's M-A-N-S-O-U-R.
Coordinator: Thank you, Nadia. And what's your email address so we can send you the rehearsal schedule?
Caller: It's nadia.mansour@mailbox.org.
Coordinator: Great. Now, we're holding auditions in the upstairs studio at the Civic Hall on two evenings: Tuesday the seventh of November and Wednesday the eighth. Which evening suits you?
Caller: I have an evening French class on Tuesdays, so Wednesday the eighth would be much better. What time slots are left?
Coordinator: Let's see... six thirty is taken, seven fifteen is open, and eight o'clock is open.
Caller: Seven fifteen sounds ideal. Should I prepare a monologue?
Coordinator: No need to memorise anything in advance—we'll give you a short scene from the script to read with another candidate. However, please bring a passport-sized photo to attach to your registration card.
Caller: Sure, I can bring one. Is there an age bracket or specific role you're trying to fill?
Coordinator: Well, we have four speaking parts left: the eccentric aunt, the estate agent, the next-door neighbour, and the detective. Which character appeals to you most?
Caller: Probably the detective—I love dry, deadpan humour.
Coordinator: Brilliant, I'll note "detective" as your first preference. Oh, and if you aren't cast in a speaking role, would you be interested in helping backstage with props or lighting?
Caller: Actually, I've painted stage scenery before, so I'd be happy to help with set design if needed.
Coordinator: That's very generous—we always need extra hands in the workshop! One last thing: if you are cast, rehearsals run every Thursday evening and Sunday afternoon, and there's a small membership contribution of fifteen pounds for the season to cover script printing and insurance.
Caller: Fifteen pounds is totally reasonable. See you on Wednesday the eighth!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Title of the winter play: 'A Storm in the ________'",
        options_json: null,
        correct_answer: "Attic",
        explanation: "Rachel announces: 'We're staging a comedy called \"A Storm in the Attic\" this December'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Applicant surname: Nadia ________",
        options_json: null,
        correct_answer: "Mansour",
        explanation: "The caller spells her surname: 'Nadia Mansour. That's M-A-N-S-O-U-R.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Applicant email: ________",
        options_json: null,
        correct_answer: "nadia.mansour@mailbox.org",
        explanation: "Nadia gives her email address: 'It's nadia.mansour@mailbox.org.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Audition venue: upstairs studio at the ________",
        options_json: null,
        correct_answer: "Civic Hall",
        explanation: "Rachel states: 'we're holding auditions in the upstairs studio at the Civic Hall'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Chosen audition date: Wednesday the ________ of November",
        options_json: null,
        correct_answer: "eighth",
        explanation: "Nadia chooses the second option: 'so Wednesday the eighth would be much better.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Booked audition time: ________",
        options_json: null,
        correct_answer: "Seven fifteen",
        explanation: "Nadia picks from the available slots: 'Seven fifteen sounds ideal.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What must Nadia bring to the audition?",
        options_json: [
          "A memorised comic monologue",
          "A passport-sized photo",
          "A copy of her CV",
          "A pair of black rehearsal shoes",
        ],
        correct_answer: "A passport-sized photo",
        explanation: "Rachel instructs: 'please bring a passport-sized photo to attach to your registration card.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Which role does Nadia choose as her first preference?",
        options_json: [
          "The eccentric aunt",
          "The estate agent",
          "The next-door neighbour",
          "The detective",
        ],
        correct_answer: "The detective",
        explanation: "Nadia says: 'Probably the detective—I love dry, deadpan humour.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Backstage area Nadia is willing to help with: ________",
        options_json: null,
        correct_answer: "set design",
        explanation: "Nadia offers: 'so I'd be happy to help with set design if needed.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Seasonal membership contribution: £________",
        options_json: null,
        correct_answer: "fifteen",
        explanation: "Rachel mentions 'a small membership contribution of fifteen pounds for the season'.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-09-p2",
    passage_title: "Mountain Rescue Safety Briefing",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Good morning, everyone. Before your hiking club heads up onto the Blackridge Plateau this weekend, I'd like to run through a few essential safety protocols. I'm Gareth Hughes, deputy team leader with the Cairn Valley Mountain Rescue Team.

First, let's talk about why callouts spike in autumn. Daylight shrinks rapidly after four p.m., and temperatures at ridge level—around nine hundred metres—are routinely eight to ten degrees colder than in the valley car park. Last October alone, we responded to thirty-two incidents, and nearly three-quarters of those involved walkers who had simply lost the path in sudden hill fog rather than suffering a fall.

Navigation is your first line of defence. Smartphones are handy, of course, but cold weather drains lithium batteries fast, and mobile reception vanishes behind the northern crags. Every pair of walkers must carry a waterproof paper map and a baseplate compass—and know how to take a grid bearing before setting off.

Equally important is your emergency kit. Alongside spare thermal layers and a windproof shell, please pack a bright orange survival bag, which retains body heat far better than a thin foil blanket in high winds. A whistle is also vital: the international distress signal is six sharp blasts in one minute, followed by a one-minute pause, repeated until help arrives.

Now let's review the four shelter points marked on your route map so you know your options if conditions deteriorate. Point One, at Tarn Crossing, is a stone bothy with an unlocked porch and a solar-powered emergency radio. Point Two, on the East Spur, is simply a wind-shelter wall—no roof, but it blocks westerly gales. Point Three, beside Pine Gap, is our forestry depot where a locked first-aid cabinet can be opened using the code printed on your club permit. Finally, Point Four, at Lower Bridge, is the main trailhead car park with a landline telephone box.

If someone in your group is injured and cannot walk, do not split up if it leaves the casualty alone. Call 999, ask for Police and then Mountain Rescue, and stay put while keeping the casualty insulated off the cold ground using rucksacks or spare jackets. Have a safe, memorable hike!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Number of mountain rescue incidents last October: ________",
        options_json: null,
        correct_answer: "thirty-two",
        explanation: "Gareth states: 'Last October alone, we responded to thirty-two incidents'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What caused nearly three-quarters of last October's callouts?",
        options_json: [
          "Slippery ice on steep rock faces",
          "Walkers losing the path in sudden hill fog",
          "Exhaustion from carrying heavy packs",
          "Sudden flash floods in valley streams",
        ],
        correct_answer: "Walkers losing the path in sudden hill fog",
        explanation: "The speaker explains: 'nearly three-quarters of those involved walkers who had simply lost the path in sudden hill fog'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Every pair of walkers must carry a waterproof paper map and a ________.",
        options_json: null,
        correct_answer: "baseplate compass",
        explanation: "Gareth instructs: 'Every pair of walkers must carry a waterproof paper map and a baseplate compass'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why does Gareth recommend an orange survival bag over a thin foil blanket?",
        options_json: [
          "It can be used as a rain poncho while walking",
          "It is lighter to pack in a small rucksack",
          "It retains body heat far better in high winds",
          "It has built-in reflective strips for night searchers",
        ],
        correct_answer: "It retains body heat far better in high winds",
        explanation: "Gareth notes that a bright orange survival bag 'retains body heat far better than a thin foil blanket in high winds.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "International whistle distress signal: ________ sharp blasts in one minute, then a pause.",
        options_json: null,
        correct_answer: "six",
        explanation: "The speaker specifies: 'the international distress signal is six sharp blasts in one minute, followed by a one-minute pause'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Point One (Tarn Crossing) to its facility.",
        options_json: [
          "Stone bothy with solar emergency radio",
          "Unroofed wind-shelter wall",
          "Forestry depot with coded first-aid cabinet",
          "Trailhead car park with landline phone box",
          "Mountain café with hot drinks",
        ],
        correct_answer: "Stone bothy with solar emergency radio",
        explanation: "Gareth says: 'Point One, at Tarn Crossing, is a stone bothy with an unlocked porch and a solar-powered emergency radio.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Point Two (East Spur) to its facility.",
        options_json: [
          "Stone bothy with solar emergency radio",
          "Unroofed wind-shelter wall",
          "Forestry depot with coded first-aid cabinet",
          "Trailhead car park with landline phone box",
          "Mountain café with hot drinks",
        ],
        correct_answer: "Unroofed wind-shelter wall",
        explanation: "Gareth explains: 'Point Two, on the East Spur, is simply a wind-shelter wall—no roof, but it blocks westerly gales.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Point Three (Pine Gap) to its facility.",
        options_json: [
          "Stone bothy with solar emergency radio",
          "Unroofed wind-shelter wall",
          "Forestry depot with coded first-aid cabinet",
          "Trailhead car park with landline phone box",
          "Mountain café with hot drinks",
        ],
        correct_answer: "Forestry depot with coded first-aid cabinet",
        explanation: "The speaker notes: 'Point Three, beside Pine Gap, is our forestry depot where a locked first-aid cabinet can be opened using the code'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Point Four (Lower Bridge) to its facility.",
        options_json: [
          "Stone bothy with solar emergency radio",
          "Unroofed wind-shelter wall",
          "Forestry depot with coded first-aid cabinet",
          "Trailhead car park with landline phone box",
          "Mountain café with hot drinks",
        ],
        correct_answer: "Trailhead car park with landline phone box",
        explanation: "Gareth says: 'Point Four, at Lower Bridge, is the main trailhead car park with a landline telephone box.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Keep an injured casualty insulated off the cold ground using ________ or spare jackets.",
        options_json: null,
        correct_answer: "rucksacks",
        explanation: "The speaker advises 'keeping the casualty insulated off the cold ground using rucksacks or spare jackets.'",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-09-p3",
    passage_title: "Sociology Students Discussing Remote Work Hubs",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Tutor: Come on in, Elena and Tariq. You've just finished your fieldwork interviews on suburban remote work hubs—those shared coworking spaces opening up in commuter towns. What were your main impressions?
Elena: Honestly, Dr Novak, I expected most users to be freelance designers or tech startups. Instead, nearly sixty percent of the members we interviewed were salaried corporate employees whose companies still had city-centre headquarters.
Tariq: Yes, and their primary motivation wasn't avoiding their colleagues—it was escaping domestic distractions and reclaiming the boundary between home and office. Several parents told us that walking fifteen minutes to a local hub restored a psychological transition they'd lost when working from their kitchen table.
Tutor: That's a compelling finding. Did you notice any downsides or tensions inside the hubs themselves?
Elena: A lack of acoustic privacy came up repeatedly. Because many hubs occupy converted high-street shops with bare brick walls, having four people on simultaneous video calls creates a tiring hum, even when acoustic booths are available.
Tariq: Also, there's an interesting class divide in who benefits. While municipal councils praise hubs for revitalising local cafés and bakeries, membership fees average two hundred pounds a month—meaning lower-paid retail and care workers can't access them, and some local landlords have raised commercial rents as a result.
Tutor: Very sharp. Now, let's look at how you're going to code and present this data for your seminar paper. Have you chosen an analytical framework?
Elena: We initially considered Ray Oldenburg's "third place" theory, which describes informal social spaces outside home and work. However, Tariq pointed out that coworking hubs aren't purely leisure spaces—people are still performing paid labour under employer surveillance.
Tariq: So we're using a hybrid framework instead, combining spatial sociology with labour-process theory. That lets us examine both community-building and productivity monitoring.
Tutor: Much stronger. Before you submit the draft next Monday, what remains to be done?
Elena: I need to transcribe the last four interviews with hub managers so our sample includes operator perspectives.
Tariq: And I'll generate the demographic breakdown charts and double-check our anonymity pseudonyms.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Percentage of interviewed hub users who were salaried corporate employees: nearly ________ percent",
        options_json: null,
        correct_answer: "sixty",
        explanation: "Elena reports: 'nearly sixty percent of the members we interviewed were salaried corporate employees'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "According to Tariq, what was the main reason employees used local work hubs?",
        options_json: [
          "To network with freelance tech startups",
          "To escape home distractions and restore a work-home boundary",
          "To save money on home heating and electricity",
          "To avoid attending in-person meetings at headquarters",
        ],
        correct_answer: "To escape home distractions and restore a work-home boundary",
        explanation: "Tariq states their primary motivation 'was escaping domestic distractions and reclaiming the boundary between home and office.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "A major complaint inside converted shop hubs was lack of ________ during simultaneous video calls.",
        options_json: null,
        correct_answer: "acoustic privacy",
        explanation: "Elena notes: 'Acoustic privacy came up repeatedly' due to bare brick walls and simultaneous video calls.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Average monthly membership fee for a suburban work hub: £________",
        options_json: null,
        correct_answer: "two hundred",
        explanation: "Tariq mentions that 'membership fees average two hundred pounds a month'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What unintended economic effect of hubs does Tariq identify?",
        options_json: [
          "Local cafés and bakeries losing lunchtime customers",
          "Corporate headquarters closing down entirely",
          "Local landlords raising commercial rents",
          "Municipal councils cutting public transport routes",
        ],
        correct_answer: "Local landlords raising commercial rents",
        explanation: "Tariq points out that 'some local landlords have raised commercial rents as a result.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why did Elena and Tariq reject relying solely on Oldenburg's 'third place' theory?",
        options_json: [
          "It only applies to rural agricultural communities",
          "Hubs involve paid labour under employer surveillance, not pure leisure",
          "It was published too recently to have peer-reviewed support",
          "It focuses exclusively on digital online communities",
        ],
        correct_answer: "Hubs involve paid labour under employer surveillance, not pure leisure",
        explanation: "Elena explains: 'Tariq pointed out that coworking hubs aren't purely leisure spaces—people are still performing paid labour under employer surveillance.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Their chosen hybrid framework combines spatial sociology with ________ theory.",
        options_json: null,
        correct_answer: "labour-process",
        explanation: "Tariq states: 'we're using a hybrid framework instead, combining spatial sociology with labour-process theory.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Deadline for submitting the seminar paper draft: next ________",
        options_json: null,
        correct_answer: "Monday",
        explanation: "Dr Novak asks: 'Before you submit the draft next Monday, what remains to be done?'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Who will transcribe the last four interviews with hub managers?",
        options_json: [
          "Elena",
          "Tariq",
          "Dr Novak",
          "Both Elena and Tariq",
        ],
        correct_answer: "Elena",
        explanation: "Elena says: 'I need to transcribe the last four interviews with hub managers'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Who will generate the demographic breakdown charts and check pseudonyms?",
        options_json: [
          "Elena",
          "Tariq",
          "Dr Novak",
          "Both Elena and Tariq",
        ],
        correct_answer: "Tariq",
        explanation: "Tariq says: 'And I'll generate the demographic breakdown charts and double-check our anonymity pseudonyms.'",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-09-p4",
    passage_title: "Lecture on Roman Concrete Durability",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Good morning. In today's civil engineering seminar, we're investigating an enduring materials-science puzzle: why Roman marine concrete structures—such as the two-thousand-year-old breakwaters in the Bay of Naples—remain intact today, whereas modern Portland cement often begins to crumble after just a few decades in seawater.

Modern reinforced concrete relies on steel rebar for tensile strength. When saltwater penetrates microscopic pores, it corrodes the steel, causing it to expand and crack the surrounding concrete from within. Roman builders used no steel reinforcement, of course, but their chemical recipe was also fundamentally different.

As the Roman architect Vitruvius documented in the first century BCE, builders mixed slaked lime with a volcanic ash called pozzolana, sourced near Mount Vesuvius, along with coarse rubble aggregate. For decades, engineers assumed this pozzolanic reaction simply produced a dense binder. Yet recent synchrotron X-ray studies of ancient harbour cores have revealed something far more dynamic.

When seawater percolates into Roman concrete, it reacts with volcanic ash and lime to crystallise a rare mineral called aluminium tobermorite, alongside porous phillipsite crystals. Rather than weakening the structure, these interlocking mineral fibres actually reinforce the mortar, making it stronger over centuries of wave exposure.

Even more recently, researchers at MIT examined tiny white mineral inclusions—known as lime clasts—found throughout Roman masonry. Previously dismissed as evidence of sloppy mixing, these clasts are now understood as a deliberate self-healing mechanism. Because the Romans used hot mixing—combining quicklime directly with dry volcanic ash and water at high temperatures—reactive calcium-rich clasts were preserved inside the matrix. Whenever a hairline fracture forms and rainwater or seawater enters, those clasts dissolve and recrystallise as calcium carbonate, sealing the crack before it can spread.

Why does this matter for modern construction? Today, the manufacture of Portland cement accounts for roughly eight percent of global carbon dioxide emissions, largely because limestone must be heated in kilns to over fourteen hundred degrees Celsius. By adapting Roman hot-mixing techniques and incorporating industrial by-products like fly ash or ground volcanic tuff as pozzolans, materials scientists hope to engineer marine seawalls and bridge piers that last far longer while carrying a substantially lower carbon footprint.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Location of two-thousand-year-old Roman breakwaters mentioned: Bay of ________",
        options_json: null,
        correct_answer: "Naples",
        explanation: "The lecturer cites 'the two-thousand-year-old breakwaters in the Bay of Naples'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why does modern reinforced concrete deteriorate rapidly in seawater?",
        options_json: [
          "Portland cement dissolves immediately on contact with salt",
          "Saltwater corrodes internal steel rebar, causing expansion and cracking",
          "Modern aggregate stones are too soft for coastal wave action",
          "Marine algae break down calcium carbonate in the binder",
        ],
        correct_answer: "Saltwater corrodes internal steel rebar, causing expansion and cracking",
        explanation: "The speaker explains: 'When saltwater penetrates microscopic pores, it corrodes the steel, causing it to expand and crack the surrounding concrete from within.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Volcanic ash mixed with slaked lime by Roman builders is called ________.",
        options_json: null,
        correct_answer: "pozzolana",
        explanation: "The lecturer notes: 'builders mixed slaked lime with a volcanic ash called pozzolana'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Seawater reacting with Roman mortar forms interlocking fibres of ________.",
        options_json: null,
        correct_answer: "aluminium tobermorite",
        explanation: "The transcript states: 'it reacts with volcanic ash and lime to crystallise a rare mineral called aluminium tobermorite'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Tiny white inclusions previously dismissed as sloppy mixing are called ________.",
        options_json: null,
        correct_answer: "lime clasts",
        explanation: "The speaker refers to 'tiny white mineral inclusions—known as lime clasts—found throughout Roman masonry.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How did Roman 'hot mixing' preserve reactive calcium inside the concrete?",
        options_json: [
          "By baking finished blocks in volcanic steam ovens",
          "By combining quicklime directly with dry volcanic ash and water at high temperatures",
          "By adding seawater only after the mortar had cooled for a week",
          "By coating the outside of piers with molten lead",
        ],
        correct_answer: "By combining quicklime directly with dry volcanic ash and water at high temperatures",
        explanation: "The lecturer explains: 'hot mixing—combining quicklime directly with dry volcanic ash and water at high temperatures—reactive calcium-rich clasts were preserved'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "When water enters a hairline fracture, clasts dissolve and recrystallise as ________.",
        options_json: null,
        correct_answer: "calcium carbonate",
        explanation: "The speaker says: 'those clasts dissolve and recrystallise as calcium carbonate, sealing the crack'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Share of global carbon dioxide emissions from Portland cement manufacturing: roughly ________ percent",
        options_json: null,
        correct_answer: "eight",
        explanation: "The lecturer notes: 'the manufacture of Portland cement accounts for roughly eight percent of global carbon dioxide emissions'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Limestone must be heated in kilns to over ________ degrees Celsius for modern cement.",
        options_json: null,
        correct_answer: "fourteen hundred",
        explanation: "The transcript states: 'limestone must be heated in kilns to over fourteen hundred degrees Celsius.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What modern by-product is mentioned as a potential pozzolan for lower-carbon marine concrete?",
        options_json: [
          "Crushed recycled glass",
          "Fly ash",
          "Steel slag wool",
          "Processed timber ash",
        ],
        correct_answer: "Fly ash",
        explanation: "The lecturer concludes by mentioning 'incorporating industrial by-products like fly ash or ground volcanic tuff as pozzolans'.",
        difficulty: "hard",
      },
    ],
  },
];
