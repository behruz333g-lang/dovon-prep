import type { IeltsListeningPart } from "./types.ts";

export const LISTENING_13_15: IeltsListeningPart[] = [
  // =========================================================================
  // SET 13
  // =========================================================================
  {
    passage_group_id: "ielts-l-13-p1",
    passage_title: "Car Repair Garage Booking & Quote",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Receptionist: Good morning, Westbridge Motor Works, Maya speaking. How can I help you today?
Customer: Hi Maya. I'd like to book my car in for a service and have a strange noise checked out.
Receptionist: Of course. Could I take your full name first?
Customer: Yes, it's Daniel Brooks. That's B-R-O-O-K-S.
Receptionist: Thank you, Mr Brooks. And what's the best phone number to reach you on?
Customer: My mobile is 07742 819 305. Actually, signal is weak at my office, so please use my landline if you call before five: 01632 490 218.
Receptionist: Got it, 01632 490 218 for daytime calls. Now, what make and model is the vehicle?
Customer: It's a 2019 silver hatchback—a Ford Focus, 1.5 litre petrol.
Receptionist: And what's the approximate mileage on the clock?
Customer: Let me think. It passed fifty-four thousand last month, so roughly 54,600 miles now.
Receptionist: Okay. You mentioned a strange noise. Could you describe what you're hearing and when it happens?
Customer: Well, whenever I brake gently at low speeds, there's a high-pitched squeal coming from the front left wheel. It doesn't pull to one side, though.
Receptionist: That sounds like worn brake pads, though we'll inspect the discs too just in case. Would you like a full annual service alongside the brake check, or just an interim oil and filter service?
Customer: Let's go for the interim service. I had the spark plugs and air filter replaced in January, so I don't need the full package.
Receptionist: Fair enough. That keeps the cost down. An interim service is £115, and a front brake pad replacement—if needed—is £95 including labour. If the discs also need changing, that adds £130, so we'll ring you before doing any extra work.
Customer: That sounds reasonable. Would I be able to get a courtesy car while mine is in the workshop?
Receptionist: We do have a small manual hatchback available, though there is a £15 daily insurance fee. Alternatively, we offer a free shuttle drop-off to the town centre or the railway station.
Customer: Oh, the railway station shuttle would be ideal—I can just take the train straight to work.
Receptionist: Great. Which day suits you? We have an opening this Thursday, the fourteenth of November, or next Monday, the eighteenth.
Customer: Thursday the fourteenth works best. What time should I drop the car off?
Receptionist: Our mechanics start at eight, and the shuttle leaves at eight-thirty. If you arrive by 8:15, we'll get you checked in smoothly.
Customer: 8:15 on Thursday it is. Oh, where is your entrance? Is it still off Mill Lane?
Receptionist: We actually moved our customer reception last spring. You'll need to turn onto Station Approach, right beside the old timber yard. Look for the blue gate.
Customer: Station Approach, next to the timber yard—got it. Do I need to bring my service logbook?
Receptionist: Yes, please bring the logbook so we can stamp it, and your wheel locking nut key if your alloys have one. Let me give you a booking reference: it's WB-409.
Customer: WB-409. Thanks very much, Maya. See you Thursday.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Customer surname: Daniel _______",
        options_json: null,
        correct_answer: "Brooks",
        explanation: "The customer states: \"it's Daniel Brooks. That's B-R-O-O-K-S.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Daytime landline number: 01632 _______",
        options_json: null,
        correct_answer: "490 218",
        explanation: "The customer says: \"please use my landline if you call before five: 01632 490 218.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Current mileage: approximately _______ miles",
        options_json: null,
        correct_answer: "54,600",
        explanation: "The customer estimates: \"so roughly 54,600 miles now.\"",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "When does the customer hear the squealing noise?",
        options_json: [
          "When accelerating on the motorway",
          "When braking gently at low speeds",
          "When turning sharply to the right",
          "When starting the engine in the morning",
        ],
        correct_answer: "When braking gently at low speeds",
        explanation: "The customer explains: \"whenever I brake gently at low speeds, there's a high-pitched squeal coming from the front left wheel.\"",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why does the customer choose the interim service instead of the full service?",
        options_json: [
          "He plans to sell the car next month.",
          "He already had key parts replaced earlier in the year.",
          "The full service is unavailable on Thursdays.",
          "He only wants the tyres rotated.",
        ],
        correct_answer: "He already had key parts replaced earlier in the year.",
        explanation: "The customer notes: \"I had the spark plugs and air filter replaced in January, so I don't need the full package.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Quoted price for the interim service: £_______",
        options_json: null,
        correct_answer: "115",
        explanation: "The receptionist quotes: \"An interim service is £115\".",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How will the customer travel to work after dropping off his car?",
        options_json: [
          "In a manual courtesy car",
          "By walking to the town centre",
          "Using the garage's free shuttle to the station",
          "Getting a lift from a colleague",
        ],
        correct_answer: "Using the garage's free shuttle to the station",
        explanation: "The customer chooses: \"Oh, the railway station shuttle would be ideal—I can just take the train straight to work.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Arrival time on Thursday 14 November: _______",
        options_json: null,
        correct_answer: "8:15",
        explanation: "The receptionist advises: \"If you arrive by 8:15, we'll get you checked in smoothly.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "New customer reception entrance: turn onto _______",
        options_json: null,
        correct_answer: "Station Approach",
        explanation: "The receptionist directs him: \"You'll need to turn onto Station Approach, right beside the old timber yard.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Booking reference code: _______",
        options_json: null,
        correct_answer: "WB-409",
        explanation: "The receptionist confirms: \"Let me give you a booking reference: it's WB-409.\"",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-13-p2",
    passage_title: "Regional Observatory Night-Sky Program",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Good evening, everyone, and welcome to the Ridgeway Regional Observatory for the opening night of our Autumn Night-Sky Program. My name is Claire Vance, and I'm the outreach coordinator here. Before we head up to the domes, I'd like to run through tonight's layout, safety rules, and what each viewing station offers.

First, a quick note about lighting. Our eyes take around twenty minutes to adjust fully to darkness, so once you step outside onto the viewing terrace, please switch off mobile phone screens and avoid using standard white-light torches. If you need to see where you're walking, use the red-light torches we handed out at reception—red wavelengths don't disrupt night vision.

Now, let's look at the four main activity zones on your map. Starting at the North Dome, we have our historic 16-inch refractor telescope, built in 1938. Because of its long focal length, it gives razor-sharp views of lunar craters and Saturn's rings, so it's the best stop if you're hoping to sketch planetary details. Over in the East Meadow, our local astronomy club has set up six wide-field Dobsonian telescopes. These are ideal for sweeping across faint deep-sky clusters like the Pleiades and the Andromeda Galaxy.

If you prefer staying indoors, the South Hall houses our newly upgraded planetarium theatre. Tonight at 8:30, Dr. Patel will present a forty-minute live simulation tracking how ancient mariners navigated by the stars. Please note that seating is limited to eighty people, so collect a free timed ticket from the desk before 8:10. Finally, on the West Deck, we've arranged a guided astrophotography workshop where staff will show you how to mount a standard DSLR camera onto a tracking tripod and capture long-exposure shots of the Milky Way.

We've been lucky with clear skies so far, though a band of high cloud is forecast after 10:30. If cloud cover thickens earlier than expected, we won't cancel the evening—instead, we'll move the telescope talks into the Exhibition Gallery, where you can handle real iron meteorites and view high-resolution images from space telescopes.

One practical reminder: the hillside gets chilly after sunset, so feel free to pop into the Crater Café on the ground floor for hot soup or herbal tea. It stays open until 10:15, fifteen minutes before the observatory gates lock. If you have children with you, please keep them away from the steep concrete steps behind the North Dome, as those are for staff maintenance access only. Enjoy the stars tonight, and let's head out in groups of ten.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Why are visitors asked to use red-light torches on the viewing terrace?",
        options_json: [
          "They last longer in cold weather.",
          "They preserve the eyes' adaptation to darkness.",
          "They help staff count visitors in the dark.",
          "They prevent interference with telescope motors.",
        ],
        correct_answer: "They preserve the eyes' adaptation to darkness.",
        explanation: "Claire explains: \"red wavelengths don't disrupt night vision\" after noting eyes take twenty minutes to adjust.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Time needed for eyes to adjust fully to darkness: around _______ minutes",
        options_json: null,
        correct_answer: "twenty",
        explanation: "Claire states: \"Our eyes take around twenty minutes to adjust fully to darkness\".",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the North Dome to its main highlight.",
        options_json: [
          "Viewing lunar craters and Saturn's rings",
          "Sweeping across faint deep-sky clusters",
          "Watching a live simulation of ancient navigation",
          "Learning long-exposure camera techniques",
          "Handling real iron meteorites",
        ],
        correct_answer: "Viewing lunar craters and Saturn's rings",
        explanation: "Claire says the North Dome's 16-inch refractor \"gives razor-sharp views of lunar craters and Saturn's rings\".",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the East Meadow to its main highlight.",
        options_json: [
          "Viewing lunar craters and Saturn's rings",
          "Sweeping across faint deep-sky clusters",
          "Watching a live simulation of ancient navigation",
          "Learning long-exposure camera techniques",
          "Handling real iron meteorites",
        ],
        correct_answer: "Sweeping across faint deep-sky clusters",
        explanation: "At the East Meadow, the Dobsonian telescopes \"are ideal for sweeping across faint deep-sky clusters\".",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the South Hall to its main highlight.",
        options_json: [
          "Viewing lunar craters and Saturn's rings",
          "Sweeping across faint deep-sky clusters",
          "Watching a live simulation of ancient navigation",
          "Learning long-exposure camera techniques",
          "Handling real iron meteorites",
        ],
        correct_answer: "Watching a live simulation of ancient navigation",
        explanation: "In the South Hall planetarium, Dr. Patel presents \"a forty-minute live simulation tracking how ancient mariners navigated by the stars.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the West Deck to its main highlight.",
        options_json: [
          "Viewing lunar craters and Saturn's rings",
          "Sweeping across faint deep-sky clusters",
          "Watching a live simulation of ancient navigation",
          "Learning long-exposure camera techniques",
          "Handling real iron meteorites",
        ],
        correct_answer: "Learning long-exposure camera techniques",
        explanation: "On the West Deck, staff run an astrophotography workshop on how to \"capture long-exposure shots of the Milky Way.\"",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What must visitors do to attend Dr. Patel's 8:30 talk?",
        options_json: [
          "Pay a small upgrade fee at the door",
          "Pick up a free timed ticket before 8:10",
          "Sign a waiver at the reception desk",
          "Bring their own star chart",
        ],
        correct_answer: "Pick up a free timed ticket before 8:10",
        explanation: "Claire advises: \"seating is limited to eighty people, so collect a free timed ticket from the desk before 8:10.\"",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What will happen if thick clouds arrive before 10:30?",
        options_json: [
          "The program will close early and issue vouchers.",
          "Visitors will be moved to the East Meadow.",
          "Telescope talks will relocate to the Exhibition Gallery.",
          "A second planetarium show will be cancelled.",
        ],
        correct_answer: "Telescope talks will relocate to the Exhibition Gallery.",
        explanation: "Claire says: \"we won't cancel the evening—instead, we'll move the telescope talks into the Exhibition Gallery\".",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The Crater Café closes at _______.",
        options_json: null,
        correct_answer: "10:15",
        explanation: "Claire notes: \"It stays open until 10:15, fifteen minutes before the observatory gates lock.\"",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Which area is off-limits to visitors?",
        options_json: [
          "The ground-floor café terrace",
          "The concrete steps behind the North Dome",
          "The lawn beside the Exhibition Gallery",
          "The astrophotography tripod platform",
        ],
        correct_answer: "The concrete steps behind the North Dome",
        explanation: "Claire warns: \"keep them away from the steep concrete steps behind the North Dome, as those are for staff maintenance access only.\"",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-13-p3",
    passage_title: "Chemistry Students Troubleshooting Titration Lab",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Priya: Sam, have you looked at our three titration runs? Our calculated molarity for the unknown acetic acid sample is all over the place—0.142, 0.168, and 0.151. Dr. Lin won't accept a spread that wide.
Sam: I know, it's frustrating. Let's trace every step we took from the beginning so we can figure out what threw off the volumes.
Priya: Okay. First, when we prepped the burette, we rinsed it with distilled water and then immediately poured in the sodium hydroxide solution. Wait—shouldn't we have rinsed it with a small amount of the sodium hydroxide itself?
Sam: Yes! Leaving distilled water droplets inside the burette dilutes the base slightly for the first run, which would explain why our first titre volume was higher than the rest. Still, that wouldn't explain why the second run jumped even higher.
Priya: What about the burette tip? Before we started run two, I noticed a tiny air bubble trapped just below the stopcock. I thought it wouldn't matter because it stayed there, or maybe it popped halfway through?
Sam: If an air bubble escapes during a titration, liquid fills that empty space instead of dripping into the flask, so the reading on the scale makes it look like you added more base than you actually did. That matches run two's inflated figure!
Priya: Right, so we definitely need to flush the tip properly next time. Now, what about the conical flask? I rinsed it with distilled water between runs, which is standard because extra water doesn't change the moles of acid already pipetted in.
Sam: True, rinsing the flask with water is fine. Wait—how much phenolphthalein indicator did you add in run three? It looked quite dark pink before we even hit the endpoint.
Priya: I put in six drops instead of three because I wanted to see the colour change more clearly.
Sam: Ah, phenolphthalein is itself a weak acid. Adding too much indicator actually consumes extra base and shifts the endpoint slightly. Two or three drops is plenty.
Priya: Good catch. Also, let's check our endpoint criterion. In run one, I stopped the moment I saw a flash of pink, even though it faded after five seconds. In run three, I waited until the pale pink persisted for a full thirty seconds while swirling.
Sam: Thirty seconds of faint pink is the textbook endpoint. Stopping at a temporary flash means you under-titrated.
Priya: So if we repeat the lab tomorrow morning, let's divide the prep cleanly. I'll condition the burette with base and clear any tip bubbles, and you can pipette the twenty-five millilitre acid aliquots using a clean pipette filler.
Sam: Deal. Should we also run a rough trial first without recording it as a precise value, just to locate the approximate endpoint?
Priya: Definitely. Once we know it's around twenty-two millilitres, we can add the last two millilitres drop by drop—and even split half-drops off the tip with a wash bottle.
Sam: That'll get our concordant titres within 0.1 millilitres easily. Let's email Dr. Lin to book a bench for nine o'clock.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Why are Priya and Sam concerned about their titration results?",
        options_json: [
          "The indicator failed to change colour.",
          "Their three calculated molarity values vary too widely.",
          "They ran out of sodium hydroxide before the third run.",
          "Dr. Lin lost their original lab notebook.",
        ],
        correct_answer: "Their three calculated molarity values vary too widely.",
        explanation: "Priya states: \"Our calculated molarity for the unknown acetic acid sample is all over the place—0.142, 0.168, and 0.151. Dr. Lin won't accept a spread that wide.\"",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What effect did rinsing the burette only with distilled water have on run one?",
        options_json: [
          "It contaminated the acetic acid in the flask.",
          "It diluted the sodium hydroxide, increasing the volume needed.",
          "It blocked the stopcock with mineral deposits.",
          "It caused the indicator to fade immediately.",
        ],
        correct_answer: "It diluted the sodium hydroxide, increasing the volume needed.",
        explanation: "Sam explains: \"Leaving distilled water droplets inside the burette dilutes the base slightly for the first run, which would explain why our first titre volume was higher than the rest.\"",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How did the air bubble in the burette tip distort run two?",
        options_json: [
          "It prevented the acid from mixing with the base.",
          "It made the recorded base volume appear larger than the actual amount delivered.",
          "It caused the glass tip to crack during swirling.",
          "It lowered the temperature of the solution.",
        ],
        correct_answer: "It made the recorded base volume appear larger than the actual amount delivered.",
        explanation: "Sam notes: \"liquid fills that empty space instead of dripping into the flask, so the reading on the scale makes it look like you added more base than you actually did.\"",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why does Sam say rinsing the conical flask with distilled water is acceptable?",
        options_json: [
          "It neutralizes excess sodium hydroxide.",
          "It helps the phenolphthalein dissolve faster.",
          "It does not alter the number of acid moles pipetted into the flask.",
          "It evaporates before the titration begins.",
        ],
        correct_answer: "It does not alter the number of acid moles pipetted into the flask.",
        explanation: "Priya notes and Sam confirms: \"extra water doesn't change the moles of acid already pipetted in.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the error 'Adding six drops of phenolphthalein' to its consequence.",
        options_json: [
          "Consumes extra base because the indicator is a weak acid",
          "Results in under-titration before the true equivalence point",
          "Dilutes the titrant inside the burette",
          "Creates a false volume reading when the pocket escapes",
          "Changes the concentration of the stock acid bottle",
        ],
        correct_answer: "Consumes extra base because the indicator is a weak acid",
        explanation: "Sam explains: \"phenolphthalein is itself a weak acid. Adding too much indicator actually consumes extra base and shifts the endpoint slightly.\"",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Match the error 'Stopping when pink fades after five seconds' to its consequence.",
        options_json: [
          "Consumes extra base because the indicator is a weak acid",
          "Results in under-titration before the true equivalence point",
          "Dilutes the titrant inside the burette",
          "Creates a false volume reading when the pocket escapes",
          "Changes the concentration of the stock acid bottle",
        ],
        correct_answer: "Results in under-titration before the true equivalence point",
        explanation: "Sam says: \"Stopping at a temporary flash means you under-titrated.\"",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Standard endpoint criterion: pale pink colour persists for _______ seconds",
        options_json: null,
        correct_answer: "thirty",
        explanation: "Priya mentions waiting until \"the pale pink persisted for a full thirty seconds while swirling\", which Sam confirms is the textbook endpoint.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Volume of each acid aliquot Sam will pipette tomorrow: _______ millilitres",
        options_json: null,
        correct_answer: "twenty-five",
        explanation: "Priya says: \"you can pipette the twenty-five millilitre acid aliquots using a clean pipette filler.\"",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How do the students plan to improve accuracy near the endpoint tomorrow?",
        options_json: [
          "By heating the flask gently on a hotplate",
          "By using a digital pH meter instead of indicator",
          "By running a rough trial first and adding the final drops slowly",
          "By doubling the concentration of sodium hydroxide",
        ],
        correct_answer: "By running a rough trial first and adding the final drops slowly",
        explanation: "Sam suggests a rough trial first, and Priya agrees: \"we can add the last two millilitres drop by drop—and even split half-drops off the tip with a wash bottle.\"",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Target agreement between concordant titres: within _______ millilitres",
        options_json: null,
        correct_answer: "0.1",
        explanation: "Sam concludes: \"That'll get our concordant titres within 0.1 millilitres easily.\"",
        difficulty: "hard",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-13-p4",
    passage_title: "Lecture on Silk Road Paper Manufacturing History",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Good afternoon, everyone. Today we're continuing our series on material technologies along the Silk Road by examining how paper manufacturing travelled westward from East Asia and transformed scholarship across Eurasia.

While early writing surfaces such as bamboo slips in China or papyrus in the Mediterranean served regional needs, both had serious drawbacks: bamboo was heavy and bulky, whereas papyrus grew brittle in humid climates. True paper—a felted sheet of beaten plant fibres suspended in water and drained through a fine screen—was standardized during the Han Dynasty, traditionally dated to the early second century CE. Early Chinese papermakers relied on inner mulberry bark, hemp waste, and worn fishnets, macerating these fibres into a smooth pulp.

For several centuries, papermaking spread gradually into Central Asian oasis towns such as Turpan and Khotan, where archaeological excavations have uncovered administrative documents written on local mulberry and hemp paper. However, the decisive turning point for westward diffusion occurred in the eighth century in Samarkand, located in modern-day Uzbekistan. According to medieval Arabic chroniclers, Chinese artisans captured after the Battle of Talas in 751 CE helped establish workshops in Samarkand, though recent scholarship suggests paper was already known there through Sogdian merchants.

What made Samarkand's workshops truly revolutionary was their adaptation to local resources and engineering. Because paper mulberry trees were scarce in arid Central Asia, craftsmen substituted recycled linen and cotton rags, producing a remarkably durable, bright white sheet. Equally important, Samarkand papermakers harnessed the region's fast-flowing irrigation canals to power water-driven trip hammers. These mechanical stamps pulverized rags far faster and more uniformly than manual wooden mallets, slashing labour costs.

To prevent ink from bleeding into the fibres—a crucial requirement for reed-pen calligraphy—Central Asian artisans perfected a surface treatment known as sizing. They coated dried sheets with a paste made from wheat starch and then burnished the surface with a smooth agate stone until it achieved a glossy finish. This innovation made Samarkand paper prized from Baghdad to Cordoba.

From Samarkand, the craft reached Baghdad around 793 CE, where the Abbasid administration adopted paper for official tax registers because ink could not easily be erased without leaving visible damage, unlike parchment. Paper mills soon proliferated in Damascus, Cairo, and eventually Moorish Spain by the twelfth century. By replacing scarce animal-skin parchment with an abundant agricultural by-product, Silk Road papermaking dramatically lowered the cost of books, laying the material foundation for both the Islamic Golden Age and, centuries later, the European printing revolution.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "What disadvantage of papyrus does the lecturer mention?",
        options_json: [
          "It was too heavy to transport across mountain passes.",
          "It became brittle when exposed to humid conditions.",
          "It could only be written on with metallic ink.",
          "It required expensive mulberry bark to produce.",
        ],
        correct_answer: "It became brittle when exposed to humid conditions.",
        explanation: "The lecturer states: \"bamboo was heavy and bulky, whereas papyrus grew brittle in humid climates.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Early Chinese papermakers used hemp waste, worn fishnets, and inner _______ bark.",
        options_json: null,
        correct_answer: "mulberry",
        explanation: "The lecturer lists: \"Early Chinese papermakers relied on inner mulberry bark, hemp waste, and worn fishnets\".",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What do modern historians suggest about the arrival of paper in Samarkand?",
        options_json: [
          "It was introduced solely by prisoners after 751 CE.",
          "It may have arrived earlier via Sogdian traders.",
          "It was imported exclusively from Baghdad workshops.",
          "It remained banned by local rulers until the tenth century.",
        ],
        correct_answer: "It may have arrived earlier via Sogdian traders.",
        explanation: "The lecturer notes: \"recent scholarship suggests paper was already known there through Sogdian merchants.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Samarkand artisans substituted recycled _______ and cotton rags for scarce tree bark.",
        options_json: null,
        correct_answer: "linen",
        explanation: "The lecturer explains: \"craftsmen substituted recycled linen and cotton rags, producing a remarkably durable, bright white sheet.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Fast-flowing irrigation canals powered water-driven _______ to pulverize rags.",
        options_json: null,
        correct_answer: "trip hammers",
        explanation: "The lecturer states: \"Samarkand papermakers harnessed the region's fast-flowing irrigation canals to power water-driven trip hammers.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Surface treatment called sizing used a paste made from _______.",
        options_json: null,
        correct_answer: "wheat starch",
        explanation: "The lecturer explains: \"They coated dried sheets with a paste made from wheat starch\".",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "After coating, sheets were burnished with a smooth _______ stone for a glossy finish.",
        options_json: null,
        correct_answer: "agate",
        explanation: "The lecturer says: \"burnished the surface with a smooth agate stone until it achieved a glossy finish.\"",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why did the Abbasid administration in Baghdad prefer paper for tax registers?",
        options_json: [
          "It resisted water damage during river floods.",
          "It was easier to fold into pocket-sized scrolls.",
          "Ink erasures left obvious damage, deterring fraud.",
          "It was produced inside the royal palace.",
        ],
        correct_answer: "Ink erasures left obvious damage, deterring fraud.",
        explanation: "The lecturer notes: \"adopted paper for official tax registers because ink could not easily be erased without leaving visible damage, unlike parchment.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Paper mills reached Moorish Spain by the _______ century.",
        options_json: null,
        correct_answer: "twelfth",
        explanation: "The lecturer states: \"Paper mills soon proliferated in Damascus, Cairo, and eventually Moorish Spain by the twelfth century.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Lower book costs helped lay the material foundation for the European _______ revolution.",
        options_json: null,
        correct_answer: "printing",
        explanation: "The lecturer concludes: \"laying the material foundation for both the Islamic Golden Age and, centuries later, the European printing revolution.\"",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 14
  // =========================================================================
  {
    passage_group_id: "ielts-l-14-p1",
    passage_title: "Pet Boarding Kennel Reservation Call",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Staff: Hello, Willowbrook Pet Retreat, Owen speaking. How can I assist you?
Caller: Hi Owen. I'm calling to book a boarding stay for my dog while we're away in December.
Staff: Certainly! Let me open a new reservation form. What's your name, please?
Caller: It's Hannah Patel. That's P-A-T-E-L.
Staff: Thanks, Hannah. And what dates are you looking at?
Caller: We fly out on Friday the nineteenth of December and return on Monday the twenty-ninth, so ten nights in total. Actually, we land late on the twenty-ninth, so could we pick her up on the morning of Tuesday the thirtieth instead?
Staff: Yes, that makes it eleven nights—from the nineteenth to the thirtieth. Let's get your dog's details. What's her name and breed?
Caller: Her name is Pepper, and she's a four-year-old Border Collie.
Staff: Lovely. Is Pepper up to date with her vaccinations, including kennel cough?
Caller: Yes, our vet at Oakwood Clinic updated everything last month. I have the certificate ready to email.
Staff: Perfect. Now, we offer two suite tiers. Our Standard Garden Kennel is £28 per night and includes two group play sessions. Our Quiet Woodland Suite is £36 per night—it's slightly larger, has underfloor heating, and includes solo walks for dogs that prefer their own space.
Caller: Pepper gets a bit overwhelmed in big groups, so the Quiet Woodland Suite with solo walks sounds much better for her.
Staff: Great choice. Does she have any dietary requirements or medications?
Caller: No medication, thankfully, though she's on a grain-free kibble. I'll bring her own sealed bag so her stomach doesn't get upset. Also, she has a slight fear of loud thunder, so she sleeps best with a soft blanket from home.
Staff: That's very helpful to note—we encourage owners to bring one familiar blanket or toy. Would you like to add a grooming wash and nail trim before collection? That's £22 extra.
Caller: Yes, please! A wash before she comes home would be brilliant.
Staff: Let's check your address and emergency contact. What's your postcode?
Caller: It's RG4 7LP.
Staff: And an emergency contact number for someone local while you're abroad?
Caller: My brother, Vikram—his mobile is 07911 342 860.
Staff: Wonderful. To confirm the booking, we ask for a £50 deposit today, with the balance due when you drop Pepper off. Drop-off hours are between nine and eleven in the morning, or three to five in the afternoon.
Caller: We'll drop her off at 9:30 on the nineteenth. Can I pay the deposit by card over the phone?
Staff: Yes, I'll transfer you to our automated payment line right after I give you your booking code: WP-812.
Caller: WP-812. Thanks so much, Owen!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Owner's surname: Hannah _______",
        options_json: null,
        correct_answer: "Patel",
        explanation: "The caller states: \"It's Hannah Patel. That's P-A-T-E-L.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Total length of stay: _______ nights (19–30 December)",
        options_json: null,
        correct_answer: "eleven",
        explanation: "Owen confirms: \"Yes, that makes it eleven nights—from the nineteenth to the thirtieth.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Dog's breed: four-year-old _______",
        options_json: null,
        correct_answer: "Border Collie",
        explanation: "Hannah says: \"Her name is Pepper, and she's a four-year-old Border Collie.\"",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why does Hannah choose the Quiet Woodland Suite?",
        options_json: [
          "It is cheaper for stays longer than ten nights.",
          "Pepper prefers solo walks over large group play.",
          "It is located closest to the reception office.",
          "It includes free grooming at the end of the stay.",
        ],
        correct_answer: "Pepper prefers solo walks over large group play.",
        explanation: "Hannah explains: \"Pepper gets a bit overwhelmed in big groups, so the Quiet Woodland Suite with solo walks sounds much better for her.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Nightly rate for the Quiet Woodland Suite: £_______",
        options_json: null,
        correct_answer: "36",
        explanation: "Owen states: \"Our Quiet Woodland Suite is £36 per night\".",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What will Hannah bring from home for Pepper?",
        options_json: [
          "Prescription joint medicine and a harness",
          "Grain-free kibble and a soft blanket",
          "A stainless-steel water bowl and chew bone",
          "Her vaccination card and a raincoat",
        ],
        correct_answer: "Grain-free kibble and a soft blanket",
        explanation: "Hannah says she will bring \"her own sealed bag\" of grain-free kibble and mentions Pepper sleeps best with \"a soft blanket from home.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Optional wash and nail trim fee: £_______",
        options_json: null,
        correct_answer: "22",
        explanation: "Owen offers: \"Would you like to add a grooming wash and nail trim before collection? That's £22 extra.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Owner's postcode: _______",
        options_json: null,
        correct_answer: "RG4 7LP",
        explanation: "Hannah gives her postcode: \"It's RG4 7LP.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Emergency contact mobile (Vikram): 07911 _______",
        options_json: null,
        correct_answer: "342 860",
        explanation: "Hannah provides: \"his mobile is 07911 342 860.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Reservation booking code: _______",
        options_json: null,
        correct_answer: "WP-812",
        explanation: "Owen gives the reference: \"right after I give you your booking code: WP-812.\"",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-14-p2",
    passage_title: "Urban Wetland Birdwatching Reserve Guide",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Welcome, everyone, to the Heronshaw Urban Wetland Reserve. I'm Martin, the senior reserve warden, and I'm delighted to show you around our restored marshland right in the heart of the city. Twenty years ago, this entire hundred-acre site was a disused industrial gravel pit. Today, thanks to careful reedbed planting and water-level management, over a hundred and sixty bird species have been recorded here.

Before we set off along the boardwalk, please take note of a few reserve guidelines. First, stay strictly on the timber boardwalks and marked gravel paths—stepping onto the mudflats damages the fragile sedge roots and disturbs ground-nesting birds. Second, keep voices low inside the viewing hides, and please ensure your camera shutter sounds are muted. Dogs are welcome only on the perimeter towpath, never inside the wetland core.

Let's look at the four main hides along our circular trail so you can plan where to spend your time. Nearest the visitor centre is the Reedbed Hide. It's built low over shallow water and has wide horizontal slots, making it ideal for spotting secretive bitterns and water rails creeping between the stems. Further east is the Kingfisher Bank Hide, which faces a vertical sandy cliff where we installed artificial nesting tunnels—if you're patient, you'll see electric-blue kingfishers diving for sticklebacks.

At the northern edge sits the Osprey Tower, a two-storey timber platform overlooking the main lagoon. From here, you get panoramic views of migratory ducks and, in late summer, ospreys resting on the tall deadwood perches we anchored in the middle of the water. Finally, on the western side is the Saltmarsh Observation Deck. Unlike the enclosed hides, this open-air deck is wheelchair-accessible via a gentle ramp and looks out over tidal mudflats where avocets and redshanks feed at low tide.

If you forgot your binoculars, you can borrow a pair from the Visitor Centre desk—just leave a refundable £20 deposit. We also run a free guided dawn walk every first Saturday of the month at 6:30 a.m., though you must register online beforehand because spaces cap at fifteen people.

One last thing: we're currently carrying out bank reinforcement work near the South Sluice Gate, so that short link path is closed until Friday. To reach the Saltmarsh Deck, simply follow the yellow waymarkers around the willow grove instead. Enjoy your morning on the marsh!`,
    questions: [
      {
        question_type: "mcq",
        question_text: "What was the Heronshaw Reserve site used for twenty years ago?",
        options_json: [
          "A municipal landfill site",
          "An industrial gravel pit",
          "A commercial timber plantation",
          "A railway marshalling yard",
        ],
        correct_answer: "An industrial gravel pit",
        explanation: "Martin states: \"Twenty years ago, this entire hundred-acre site was a disused industrial gravel pit.\"",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why must visitors stay on the timber boardwalks and marked gravel paths?",
        options_json: [
          "The mudflats contain deep hidden sinkholes.",
          "To avoid damaging sedge roots and disturbing nesting birds.",
          "Ticks and biting insects live in the tall grass.",
          "The warden team is spraying herbicide off-trail.",
        ],
        correct_answer: "To avoid damaging sedge roots and disturbing nesting birds.",
        explanation: "Martin explains: \"stepping onto the mudflats damages the fragile sedge roots and disturbs ground-nesting birds.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Reedbed Hide to its main feature or wildlife.",
        options_json: [
          "Spotting secretive bitterns and water rails in shallow water",
          "Viewing kingfishers diving near artificial sandy tunnels",
          "Panoramic lagoon views of ducks and resting ospreys",
          "Wheelchair-accessible open deck overlooking tidal mudflats",
          "Perimeter towpath where dogs are permitted",
        ],
        correct_answer: "Spotting secretive bitterns and water rails in shallow water",
        explanation: "Martin says the Reedbed Hide is \"ideal for spotting secretive bitterns and water rails creeping between the stems.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Kingfisher Bank Hide to its main feature or wildlife.",
        options_json: [
          "Spotting secretive bitterns and water rails in shallow water",
          "Viewing kingfishers diving near artificial sandy tunnels",
          "Panoramic lagoon views of ducks and resting ospreys",
          "Wheelchair-accessible open deck overlooking tidal mudflats",
          "Perimeter towpath where dogs are permitted",
        ],
        correct_answer: "Viewing kingfishers diving near artificial sandy tunnels",
        explanation: "The Kingfisher Bank Hide \"faces a vertical sandy cliff where we installed artificial nesting tunnels\" to see kingfishers diving.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Osprey Tower to its main feature or wildlife.",
        options_json: [
          "Spotting secretive bitterns and water rails in shallow water",
          "Viewing kingfishers diving near artificial sandy tunnels",
          "Panoramic lagoon views of ducks and resting ospreys",
          "Wheelchair-accessible open deck overlooking tidal mudflats",
          "Perimeter towpath where dogs are permitted",
        ],
        correct_answer: "Panoramic lagoon views of ducks and resting ospreys",
        explanation: "The Osprey Tower gives \"panoramic views of migratory ducks and, in late summer, ospreys resting on the tall deadwood perches\".",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Saltmarsh Observation Deck to its main feature or wildlife.",
        options_json: [
          "Spotting secretive bitterns and water rails in shallow water",
          "Viewing kingfishers diving near artificial sandy tunnels",
          "Panoramic lagoon views of ducks and resting ospreys",
          "Wheelchair-accessible open deck overlooking tidal mudflats",
          "Perimeter towpath where dogs are permitted",
        ],
        correct_answer: "Wheelchair-accessible open deck overlooking tidal mudflats",
        explanation: "Martin notes this \"open-air deck is wheelchair-accessible via a gentle ramp and looks out over tidal mudflats\".",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Refundable deposit to borrow binoculars: £_______",
        options_json: null,
        correct_answer: "20",
        explanation: "Martin says: \"you can borrow a pair from the Visitor Centre desk—just leave a refundable £20 deposit.\"",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Maximum number of people on the monthly dawn walk: _______",
        options_json: null,
        correct_answer: "fifteen",
        explanation: "Martin notes: \"you must register online beforehand because spaces cap at fifteen people.\"",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why is the link path near the South Sluice Gate closed until Friday?",
        options_json: [
          "High tide has flooded the timber walkway.",
          "Bank reinforcement work is taking place.",
          "A rare bird species is nesting on the path.",
          "A fallen willow tree is blocking access.",
        ],
        correct_answer: "Bank reinforcement work is taking place.",
        explanation: "Martin announces: \"we're currently carrying out bank reinforcement work near the South Sluice Gate, so that short link path is closed until Friday.\"",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "To reach the Saltmarsh Deck during the closure, follow the _______ waymarkers.",
        options_json: null,
        correct_answer: "yellow",
        explanation: "Martin directs visitors: \"simply follow the yellow waymarkers around the willow grove instead.\"",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-14-p3",
    passage_title: "Media Studies Tutorial on Podcast Storytelling",
    part_number: 3,
    difficulty: "medium",
    transcript_text: `Tutor: Come in, Leo and Tessa. I've listened to the rough cut of your documentary podcast pilot, 'Lost Tramways of the North'. Overall, the archival research is impressive, though there are a few structural and audio issues we should refine before final submission.
Leo: Thanks, Dr. Nair. We knew the opening felt a bit slow, didn't we, Tessa?
Tessa: Yeah, we spent nearly four minutes reading out municipal transport dates from the 1920s before introducing any human voice.
Tutor: Exactly. In audio storytelling, listeners decide within the first sixty seconds whether to stay. Instead of a dry chronology, open with a vivid sensory scene—like the recording of the bell clanging on the 1954 heritage tram—and weave the dates in later.
Leo: That makes sense. What did you think of our interview with Mr. Whitaker, the retired tram driver?
Tutor: He's a fantastic interviewee—warm, specific, and full of anecdotes. However, you left in too many of your own filler questions and 'uh-huh' reactions. In print, those vanish, but in audio they break the spell. Edit out your own prompts wherever his answer stands on its own.
Tessa: I was worried cutting our questions might make it sound abrupt, so I added a continuous piano track underneath the whole interview.
Tutor: Ah, let's talk about that music bed. Having piano running nonstop for eight minutes actually desensitizes the listener—it loses emotional impact. Use music sparingly as a transition between scenes, or bring it in softly only when the speaker shifts into a reflective memory.
Leo: Got it. What about the field recording we did at the old depot? The wind noise was pretty fierce, so I ran a heavy noise-reduction filter over it.
Tutor: I noticed! Pushing noise reduction too hard gave the voices a metallic, underwater quality. Better to use a subtle high-pass filter to trim the lowest wind rumble and accept a bit of natural outdoor ambience—it sounds more authentic.
Tessa: We also struggled with pacing in the middle section where we explain why the tram network closed. We had three historians saying almost the same thing about rising car ownership.
Tutor: Yes, that's a classic editing trap—stacking redundant clips. Pick the single clearest clip from Dr. Bell about car ownership, and use your narration to summarize the other two points briskly in twenty seconds. That frees up time for your closing segment.
Leo: Speaking of the ending, should we end with a call to action asking listeners to subscribe, or leave it with Mr. Whitaker's final quote?
Tutor: Definitely end the story on Mr. Whitaker's quote—'You could hear the whole neighbourhood waking up when the first tram rolled past.' Put any credits or subscription reminders after a two-second pause at the very end, so the emotional resonance lands first.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "What problem did the first four minutes of the students' podcast pilot have?",
        options_json: [
          "The background music was too loud for the narration.",
          "It focused on dry dates before introducing a human voice.",
          "The microphone levels clipped during the introduction.",
          "It failed to mention the name of the city.",
        ],
        correct_answer: "It focused on dry dates before introducing a human voice.",
        explanation: "Tessa notes: \"we spent nearly four minutes reading out municipal transport dates from the 1920s before introducing any human voice.\"",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Listeners typically decide whether to keep listening within the first _______ seconds.",
        options_json: null,
        correct_answer: "sixty",
        explanation: "The tutor states: \"In audio storytelling, listeners decide within the first sixty seconds whether to stay.\"",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What does Dr. Nair advise regarding the interview with Mr. Whitaker?",
        options_json: [
          "Re-record it in a soundproof studio.",
          "Shorten his anecdotes to thirty seconds each.",
          "Remove unnecessary interviewer questions and verbal reactions.",
          "Add subtitles to the companion webpage.",
        ],
        correct_answer: "Remove unnecessary interviewer questions and verbal reactions.",
        explanation: "Dr. Nair advises: \"you left in too many of your own filler questions and 'uh-huh' reactions... Edit out your own prompts wherever his answer stands on its own.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the issue 'Continuous eight-minute piano track' to Dr. Nair's critique.",
        options_json: [
          "Desensitizes the listener and reduces emotional impact",
          "Gives voices an artificial metallic, underwater sound",
          "Creates redundant repetition in the middle section",
          "Breaks the listener's immersion during an interview",
          "Dilutes the emotional resonance of the closing quote",
        ],
        correct_answer: "Desensitizes the listener and reduces emotional impact",
        explanation: "Dr. Nair explains: \"Having piano running nonstop for eight minutes actually desensitizes the listener—it loses emotional impact.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the issue 'Heavy noise-reduction filter on depot audio' to Dr. Nair's critique.",
        options_json: [
          "Desensitizes the listener and reduces emotional impact",
          "Gives voices an artificial metallic, underwater sound",
          "Creates redundant repetition in the middle section",
          "Breaks the listener's immersion during an interview",
          "Dilutes the emotional resonance of the closing quote",
        ],
        correct_answer: "Gives voices an artificial metallic, underwater sound",
        explanation: "Dr. Nair says: \"Pushing noise reduction too hard gave the voices a metallic, underwater quality.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the issue 'Including three historians on car ownership' to Dr. Nair's critique.",
        options_json: [
          "Desensitizes the listener and reduces emotional impact",
          "Gives voices an artificial metallic, underwater sound",
          "Creates redundant repetition in the middle section",
          "Breaks the listener's immersion during an interview",
          "Dilutes the emotional resonance of the closing quote",
        ],
        correct_answer: "Creates redundant repetition in the middle section",
        explanation: "Dr. Nair calls it \"a classic editing trap—stacking redundant clips\" when three historians say almost the same thing.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How does Dr. Nair suggest fixing the wind noise in the depot recording?",
        options_json: [
          "Delete the field recording entirely and use studio sound effects.",
          "Apply a subtle high-pass filter and keep some natural ambience.",
          "Lower the overall master volume by half.",
          "Replace the depot scene with a narrated summary.",
        ],
        correct_answer: "Apply a subtle high-pass filter and keep some natural ambience.",
        explanation: "Dr. Nair recommends: \"Better to use a subtle high-pass filter to trim the lowest wind rumble and accept a bit of natural outdoor ambience\".",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Use narration to summarize the other two historians' points in _______ seconds.",
        options_json: null,
        correct_answer: "twenty",
        explanation: "Dr. Nair suggests: \"use your narration to summarize the other two points briskly in twenty seconds.\"",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Where should the students place credits and subscription reminders?",
        options_json: [
          "At the very beginning before the tram bell sound",
          "Immediately before Dr. Bell's clip",
          "After a brief pause following Mr. Whitaker's final quote",
          "Spoken softly over the closing piano solo",
        ],
        correct_answer: "After a brief pause following Mr. Whitaker's final quote",
        explanation: "Dr. Nair concludes: \"Put any credits or subscription reminders after a two-second pause at the very end, so the emotional resonance lands first.\"",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Length of pause before credits at the end: _______ seconds",
        options_json: null,
        correct_answer: "two-second",
        explanation: "Dr. Nair specifies: \"after a two-second pause at the very end\".",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-14-p4",
    passage_title: "Lecture on Vertical Wind Turbine Aerodynamics",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Good morning, everyone. In today's renewable energy engineering lecture, we're moving away from the familiar three-bladed horizontal-axis wind turbine to examine a less common but increasingly studied design: the vertical-axis wind turbine, or VAWT.

First, let's clarify the fundamental geometric difference. In a horizontal-axis machine, the rotor shaft points into the wind, requiring a heavy yaw mechanism at the top of the tower to swivel the nacelle whenever wind direction shifts. By contrast, a vertical-axis turbine spins around a shaft perpendicular to the ground. Because its blades encounter air from every compass point equally, a VAWT is inherently omnidirectional—it harvests wind from any direction without needing yaw motors or sensors.

Vertical-axis designs fall into two primary aerodynamic categories: drag-driven and lift-driven. The classic drag-driven model is the Savonius rotor, resembling an S-shaped scoop split in half. Wind pushes against the concave cup to generate torque. While Savonius turbines are simple to manufacture and self-start at very low wind speeds, their tip-speed ratio cannot exceed 1.0, capping their aerodynamic efficiency at roughly fifteen to twenty percent. Consequently, they are mainly restricted to small off-grid water pumps or rooftop anemometers.

For electrical power generation, engineers turn to lift-driven VAWTs, most notably the Darrieus turbine—nicknamed the 'eggbeater' for its curved blades—and its straight-bladed cousin, the H-rotor. Just like an aircraft wing, these airfoil blades generate lift perpendicular to the apparent wind, allowing the blade tips to travel three to four times faster than the ambient wind speed.

However, lift-driven VAWTs face a distinct aerodynamic challenge known as dynamic stall. Because a blade orbits a vertical axis, its angle of attack relative to the incoming wind changes continuously throughout every 360-degree rotation. On the upwind pass, the blade extracts significant energy, leaving a turbulent wake behind it. When that same blade swings around to the downwind side, it must slice through its own disturbed wake, causing cyclic fluctuations in torque and structural vibration.

To smooth out these torque pulsations, modern designers often twist straight blades into a helical shape—similar to a DNA strand—so that at any instant, some portion of the blade is at an optimal angle of attack. Another compelling advantage of VAWTs lies in offshore and urban wind farms. Because the heavy gearbox and generator can be housed at ground or sea level rather than perched eighty metres up in a nacelle, maintenance costs drop substantially. Moreover, recent wind-tunnel studies indicate that counter-rotating pairs of VAWTs placed close together actually accelerate airflow between them, raising power density per square kilometre compared with conventional horizontal farms.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Unlike horizontal turbines, VAWTs do not require a heavy _______ mechanism to face the wind.",
        options_json: null,
        correct_answer: "yaw",
        explanation: "The lecturer notes horizontal machines require \"a heavy yaw mechanism\", whereas a VAWT \"harvests wind from any direction without needing yaw motors or sensors.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Because they accept wind from every compass point, VAWTs are inherently _______.",
        options_json: null,
        correct_answer: "omnidirectional",
        explanation: "The lecturer states: \"a VAWT is inherently omnidirectional—it harvests wind from any direction\".",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What limits the efficiency of the drag-driven Savonius rotor?",
        options_json: [
          "It requires high wind speeds to start rotating.",
          "Its curved blades suffer from severe dynamic stall.",
          "Its tip-speed ratio cannot exceed 1.0.",
          "It can only operate in steady coastal winds.",
        ],
        correct_answer: "Its tip-speed ratio cannot exceed 1.0.",
        explanation: "The lecturer explains: \"their tip-speed ratio cannot exceed 1.0, capping their aerodynamic efficiency at roughly fifteen to twenty percent.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The Darrieus turbine is nicknamed the _______ because of its curved blades.",
        options_json: null,
        correct_answer: "eggbeater",
        explanation: "The lecturer mentions: \"the Darrieus turbine—nicknamed the 'eggbeater' for its curved blades\".",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "On lift-driven VAWTs, blade tips can move three to four times faster than the _______ wind speed.",
        options_json: null,
        correct_answer: "ambient",
        explanation: "The lecturer states: \"allowing the blade tips to travel three to four times faster than the ambient wind speed.\"",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What causes cyclic torque fluctuations on the downwind pass of a VAWT?",
        options_json: [
          "Ice accumulating on the vertical shaft",
          "The blade slicing through its own turbulent wake",
          "Friction inside the ground-level gearbox",
          "Sudden reversals in atmospheric pressure",
        ],
        correct_answer: "The blade slicing through its own turbulent wake",
        explanation: "The lecturer explains: \"When that same blade swings around to the downwind side, it must slice through its own disturbed wake, causing cyclic fluctuations in torque\".",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "To smooth out torque pulsations, modern blades are often twisted into a _______ shape.",
        options_json: null,
        correct_answer: "helical",
        explanation: "The lecturer says: \"modern designers often twist straight blades into a helical shape—similar to a DNA strand\".",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why are maintenance costs lower for vertical-axis turbines?",
        options_json: [
          "Their blades never need cleaning or repainting.",
          "The gearbox and generator can be placed at ground or sea level.",
          "They use plastic bearings instead of steel.",
          "They operate without any moving mechanical parts.",
        ],
        correct_answer: "The gearbox and generator can be placed at ground or sea level.",
        explanation: "The lecturer notes: \"Because the heavy gearbox and generator can be housed at ground or sea level rather than perched eighty metres up in a nacelle, maintenance costs drop substantially.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Horizontal turbines typically house heavy components _______ metres up in a nacelle.",
        options_json: null,
        correct_answer: "eighty",
        explanation: "The lecturer contrasts: \"rather than perched eighty metres up in a nacelle\".",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Wind-tunnel studies show counter-rotating VAWT pairs accelerate _______ between them.",
        options_json: null,
        correct_answer: "airflow",
        explanation: "The lecturer concludes: \"counter-rotating pairs of VAWTs placed close together actually accelerate airflow between them\".",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 15
  // =========================================================================
  {
    passage_group_id: "ielts-l-15-p1",
    passage_title: "Photography Evening Course Registration",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Coordinator: Good afternoon, Calder Adult Education Centre, Nadia speaking. How can I help you?
Caller: Hello Nadia. I'd like to enrol in one of your evening photography courses starting next month.
Coordinator: I'd be glad to help with that. Could I take your full name?
Caller: Yes, it's Benalloway—no, sorry, let me say that clearly: Ben Galloway. G-A-L-L-O-W-A-Y.
Coordinator: Thank you, Ben. And what's your email address so we can send the course welcome pack?
Caller: It's ben.galloway@brightmail.co.uk.
Coordinator: Got it. Now, we run two photography tracks on weekday evenings. There's 'Digital Foundations' on Tuesday nights, which covers exposure, shutter speed, and composition for beginners. Then on Thursday nights, we have 'Street and Portrait Lighting', aimed at people who already shoot in manual mode.
Caller: I've owned a mirrorless camera for a year, but I still leave it on automatic most of the time, so Digital Foundations on Tuesdays sounds right for me.
Coordinator: Perfect. That runs for eight weeks, from 6:30 to 8:30 p.m., starting on Tuesday the third of February. The standard tuition fee is £145, though if you hold a local library card or are a full-time student, there's a £20 discount.
Caller: Oh, I do have a Calder public library card—I use it every week!
Coordinator: Wonderful, so that brings your fee down to £125. Just bring your library card on the first evening so our tutor can verify it.
Caller: Will do. Do I need to buy any extra equipment before the first class, like a tripod or external flash?
Coordinator: Not at all for week one. Simply bring your camera with a fully charged battery and an empty memory card. In week three, we'll do a night-sky and long-exposure session, and the centre lends out sturdy tripods free of charge for that evening.
Caller: That's really convenient. Whereabouts in the building is the class held?
Coordinator: You'll be in Studio 4B on the second floor, right opposite the printmaking room. Note that the main front entrance locks at seven, so if you ever arrive slightly late, use the side courtyard door and press the buzzer for reception.
Caller: Studio 4B, and side courtyard door if after seven. Is there parking on site?
Coordinator: There's a small car park behind the building, which is free after six o'clock, though spaces fill up fast. Alternatively, the number 12 bus stops directly outside the library two minutes away.
Caller: I'll probably take the number 12 bus—saves hunting for a space. How do I pay the £125?
Coordinator: We can send a secure payment link to your email, and you just settle it within forty-eight hours to lock in your seat. Your registration reference is PG-274.
Caller: PG-274. Thanks very much, Nadia!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Applicant surname: Ben _______",
        options_json: null,
        correct_answer: "Galloway",
        explanation: "The caller spells out his name: \"Ben Galloway. G-A-L-L-O-W-A-Y.\"",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why does Ben choose the 'Digital Foundations' course?",
        options_json: [
          "Thursday nights clash with his work shifts.",
          "He still mostly uses his camera in automatic mode.",
          "He wants to learn advanced studio portrait lighting.",
          "His friend recommended the Thursday instructor.",
        ],
        correct_answer: "He still mostly uses his camera in automatic mode.",
        explanation: "Ben explains: \"I still leave it on automatic most of the time, so Digital Foundations on Tuesdays sounds right for me.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Course duration: _______ weeks (Tuesdays, 6:30–8:30 p.m.)",
        options_json: null,
        correct_answer: "eight",
        explanation: "Nadia states: \"That runs for eight weeks, from 6:30 to 8:30 p.m.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Start date: Tuesday, 3 _______",
        options_json: null,
        correct_answer: "February",
        explanation: "Nadia confirms: \"starting on Tuesday the third of February.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Discounted tuition fee with a local library card: £_______",
        options_json: null,
        correct_answer: "125",
        explanation: "Nadia calculates: \"so that brings your fee down to £125.\"",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What should Ben bring to the very first class?",
        options_json: [
          "A personal tripod and external flash",
          "His library card, charged camera, and empty memory card",
          "Printed samples of his previous photographs",
          "A laptop with photo-editing software installed",
        ],
        correct_answer: "His library card, charged camera, and empty memory card",
        explanation: "Nadia asks him to \"bring your library card on the first evening\" and \"bring your camera with a fully charged battery and an empty memory card.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Classroom location: _______ on the second floor",
        options_json: null,
        correct_answer: "Studio 4B",
        explanation: "Nadia tells him: \"You'll be in Studio 4B on the second floor, right opposite the printmaking room.\"",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How should latecomers enter the building after 7:00 p.m.?",
        options_json: [
          "Through the rear car park loading bay",
          "Via the side courtyard door using the buzzer",
          "By calling the tutor's mobile phone",
          "Through the main entrance security gate",
        ],
        correct_answer: "Via the side courtyard door using the buzzer",
        explanation: "Nadia explains: \"if you ever arrive slightly late, use the side courtyard door and press the buzzer for reception.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Bus route stopping near the library: number _______",
        options_json: null,
        correct_answer: "12",
        explanation: "Nadia notes: \"the number 12 bus stops directly outside the library two minutes away.\"",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Registration reference number: _______",
        options_json: null,
        correct_answer: "PG-274",
        explanation: "Nadia gives the code: \"Your registration reference is PG-274.\"",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-15-p2",
    passage_title: "Underground Metro Heritage Exhibition Tour",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Hello everyone, and welcome down to the Aldwych Subterranean Gallery for our Underground Metro Heritage Exhibition. I'm Graham, a retired station supervisor, and I'll be introducing the four historic platforms we've restored here before you explore at your own pace.

First, a quick safety briefing. Because this is a genuine 1907 station that closed to regular passenger traffic in 1994, the platform edges are uneven and there are no tactile warning strips. Please stay behind the brass handrails at all times, and watch your step over the cast-iron drainage grilles along the concourse. Flash photography is fine in the ticket hall, though we ask you to switch flash off inside the train carriages so the vintage upholstery isn't faded.

Let's walk through what you'll find on each section of the tour. Starting in the Upper Ticket Hall, we've recreated a 1920s booking office complete with wooden ticket racks and a working brass change-dispenser. Visitors love trying the mechanical ticket-dating press, which stamps a replica cardboard pass you can keep as a souvenir.

Descending the spiral staircase—or taking the original 1907 oak-panelled lift if you prefer—brings you to Platform One. Parked here is a 1938 Art Deco electric train carriage. Step inside to see the moquette seat fabric designed by modernist textile artists, and look up at the illuminated enamel route maps above the windows.

Across the footbridge on Platform Two, our exhibition shifts to wartime history. During the 1940s, this deep-level tunnel served as an air-raid shelter for nearly two thousand residents each night. We've preserved the triple-tiered steel bunk beds, medical aid post, and recorded oral histories from people who slept down here as children.

Finally, at the far end of the tunnel lies the Signalling & Poster Vault. Here, our curators display over sixty original lithograph travel posters from the 1930s alongside a hands-on mechanical lever frame where you can pull the iron levers to watch miniature track signals change from red to green.

Before you head off, note that the underground tunnels stay at a steady fourteen degrees Celsius year-round, so keep your coat on. Our small bookshop back in the Upper Ticket Hall closes at 4:45, fifteen minutes before the final lift ascends to street level. Enjoy stepping back in time!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Year the station closed to regular passenger traffic: _______",
        options_json: null,
        correct_answer: "1994",
        explanation: "Graham states: \"this is a genuine 1907 station that closed to regular passenger traffic in 1994\".",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why are visitors asked not to use flash photography inside the train carriages?",
        options_json: [
          "It can trigger the historic signalling sensors.",
          "It reflects off the platform mirrors and distracts guides.",
          "It could fade the vintage fabric upholstery.",
          "It is prohibited by underground fire regulations.",
        ],
        correct_answer: "It could fade the vintage fabric upholstery.",
        explanation: "Graham explains: \"we ask you to switch flash off inside the train carriages so the vintage upholstery isn't faded.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Upper Ticket Hall to its main visitor experience.",
        options_json: [
          "Stamping a replica cardboard pass with a mechanical press",
          "Exploring a 1938 Art Deco carriage with moquette seats",
          "Viewing 1940s steel bunk beds and wartime oral histories",
          "Operating an iron lever frame to change miniature signals",
          "Riding a modern high-speed escalator to street level",
        ],
        correct_answer: "Stamping a replica cardboard pass with a mechanical press",
        explanation: "In the Upper Ticket Hall, \"Visitors love trying the mechanical ticket-dating press, which stamps a replica cardboard pass you can keep as a souvenir.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Platform One to its main visitor experience.",
        options_json: [
          "Stamping a replica cardboard pass with a mechanical press",
          "Exploring a 1938 Art Deco carriage with moquette seats",
          "Viewing 1940s steel bunk beds and wartime oral histories",
          "Operating an iron lever frame to change miniature signals",
          "Riding a modern high-speed escalator to street level",
        ],
        correct_answer: "Exploring a 1938 Art Deco carriage with moquette seats",
        explanation: "On Platform One sits \"a 1938 Art Deco electric train carriage\" with \"moquette seat fabric designed by modernist textile artists\".",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Platform Two to its main visitor experience.",
        options_json: [
          "Stamping a replica cardboard pass with a mechanical press",
          "Exploring a 1938 Art Deco carriage with moquette seats",
          "Viewing 1940s steel bunk beds and wartime oral histories",
          "Operating an iron lever frame to change miniature signals",
          "Riding a modern high-speed escalator to street level",
        ],
        correct_answer: "Viewing 1940s steel bunk beds and wartime oral histories",
        explanation: "Platform Two covers wartime history, preserving \"the triple-tiered steel bunk beds, medical aid post, and recorded oral histories\".",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the Signalling & Poster Vault to its main visitor experience.",
        options_json: [
          "Stamping a replica cardboard pass with a mechanical press",
          "Exploring a 1938 Art Deco carriage with moquette seats",
          "Viewing 1940s steel bunk beds and wartime oral histories",
          "Operating an iron lever frame to change miniature signals",
          "Riding a modern high-speed escalator to street level",
        ],
        correct_answer: "Operating an iron lever frame to change miniature signals",
        explanation: "In the Signalling & Poster Vault, visitors can \"pull the iron levers to watch miniature track signals change from red to green.\"",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Number of residents sheltered nightly in the 1940s: nearly _______",
        options_json: null,
        correct_answer: "two thousand",
        explanation: "Graham says: \"this deep-level tunnel served as an air-raid shelter for nearly two thousand residents each night.\"",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Constant year-round tunnel temperature: _______ degrees Celsius",
        options_json: null,
        correct_answer: "fourteen",
        explanation: "Graham advises: \"the underground tunnels stay at a steady fourteen degrees Celsius year-round, so keep your coat on.\"",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Closing time for the Upper Ticket Hall bookshop: _______",
        options_json: null,
        correct_answer: "4:45",
        explanation: "Graham notes: \"Our small bookshop back in the Upper Ticket Hall closes at 4:45\".",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What alternative to the spiral staircase is available to reach Platform One?",
        options_json: [
          "A sloped pedestrian ramp",
          "An original 1907 oak-panelled lift",
          "A modern glass-walled escalator",
          "A shuttle cart along the service track",
        ],
        correct_answer: "An original 1907 oak-panelled lift",
        explanation: "Graham mentions: \"Descending the spiral staircase—or taking the original 1907 oak-panelled lift if you prefer—brings you to Platform One.\"",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-15-p3",
    passage_title: "Geography Students Evaluating Flood Barrier Models",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Callum: Farah, our physical geography seminar presentation on urban flood barriers is on Friday. Have we finished comparing the three scale models we tested in the hydrology flume?
Farah: Almost, Callum. Let's review the data from the flume runs so we agree on the strengths and drawbacks of each design before making our slides.
Callum: Sure. Let's start with Model A, the rigid concrete floodwall. When we simulated a standard ten-year storm surge, it held back every drop—zero overtopping.
Farah: Right, it performed brilliantly up to its crest height. The problem appeared when we increased the discharge by twenty percent to simulate a severe storm. Once water topped the wall, it scoured the soil behind the base and couldn't drain back out, turning the protected zone into a trapped pool.
Callum: Exactly—and aesthetically, residents in the survey hated the idea of a three-metre wall blocking riverfront views. Now, what about Model B, the gabion basket wall filled with loose granite cobbles?
Farah: I was surprised by how well the gabion absorbed wave energy. Because the stones have gaps between them, incoming surges didn't bounce back and erode the opposite riverbank like the concrete wall did.
Callum: True, though after four consecutive high-flow cycles, silt and twigs clogged the lower stone voids, reducing its permeability noticeably. Also, our cost sheet shows gabions need periodic manual clearing after major floods, which raises council maintenance budgets.
Farah: Good point. That leaves Model C, the vegetated terraced embankment—the 'sponge park' design with willow shrubs and stepped wetlands.
Callum: In our flume test, the vegetated terrace slowed peak runoff velocity by nearly forty percent compared with bare concrete. Even when the lower terrace flooded, the upper promenade stayed dry and usable.
Farah: Yes, though we must be honest about its limitation: it requires a wide strip of riverside land—almost thirty metres—which simply doesn't exist in dense historic town centres where buildings sit right on the quay.
Callum: Let's recommend a hybrid strategy in our conclusion. Dense historic districts could use demountable aluminium barriers that lock into ground sockets only when flood warnings are issued, preserving views the rest of the year.
Farah: I love that! And upstream of the town, where agricultural floodplain is available, the council can build vegetated terraces to shave off the peak flood wave before it ever reaches the centre.
Callum: Let's double-check our flume sensor calibration note before we finish. Remember Dr. Owen asked us to mention why our pressure transducer readings drifted slightly in run two?
Farah: Oh yes—water temperature in the recirculation tank warmed up by four degrees over the afternoon, which shifted the sensor baseline slightly until we re-zeroed it. Putting that in our methodology slide will show we caught the error.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "What happened when the students increased water discharge by twenty percent on Model A (the concrete floodwall)?",
        options_json: [
          "The wall slid backward along the flume floor.",
          "Overtopping water scoured the rear base and became trapped.",
          "The concrete cracked under hydrostatic pressure.",
          "Water drained harmlessly through relief pipes.",
        ],
        correct_answer: "Overtopping water scoured the rear base and became trapped.",
        explanation: "Farah notes: \"Once water topped the wall, it scoured the soil behind the base and couldn't drain back out, turning the protected zone into a trapped pool.\"",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What advantage did Model B (the gabion basket wall) show compared with Model A?",
        options_json: [
          "It completely prevented any water from passing through.",
          "It absorbed wave energy without bouncing surges onto the opposite bank.",
          "It required zero maintenance after major floods.",
          "It occupied less than half the width of a concrete wall.",
        ],
        correct_answer: "It absorbed wave energy without bouncing surges onto the opposite bank.",
        explanation: "Farah explains: \"Because the stones have gaps between them, incoming surges didn't bounce back and erode the opposite riverbank like the concrete wall did.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "After four high-flow cycles, silt and _______ clogged the lower voids of the gabion wall.",
        options_json: null,
        correct_answer: "twigs",
        explanation: "Callum observes: \"after four consecutive high-flow cycles, silt and twigs clogged the lower stone voids\".",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Model C (vegetated terrace) reduced peak runoff velocity by nearly _______ percent.",
        options_json: null,
        correct_answer: "forty",
        explanation: "Callum reports: \"the vegetated terrace slowed peak runoff velocity by nearly forty percent compared with bare concrete.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Model A (Rigid concrete floodwall) to its primary drawback.",
        options_json: [
          "Blocks riverfront views and traps water behind the wall if overtopped",
          "Pores clog with debris over repeated cycles, raising maintenance costs",
          "Needs nearly thirty metres of width, unsuitable for dense historic quays",
          "Requires manual assembly only after a flood warning is issued",
          "Reflects waves downstream without reducing peak velocity",
        ],
        correct_answer: "Blocks riverfront views and traps water behind the wall if overtopped",
        explanation: "Farah notes it traps overtopped water, and Callum adds: \"residents in the survey hated the idea of a three-metre wall blocking riverfront views.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Model B (Gabion basket wall) to its primary drawback.",
        options_json: [
          "Blocks riverfront views and traps water behind the wall if overtopped",
          "Pores clog with debris over repeated cycles, raising maintenance costs",
          "Needs nearly thirty metres of width, unsuitable for dense historic quays",
          "Requires manual assembly only after a flood warning is issued",
          "Reflects waves downstream without reducing peak velocity",
        ],
        correct_answer: "Pores clog with debris over repeated cycles, raising maintenance costs",
        explanation: "Callum notes silt and twigs clog the voids and \"gabions need periodic manual clearing after major floods, which raises council maintenance budgets.\"",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match Model C (Vegetated terraced embankment) to its primary drawback.",
        options_json: [
          "Blocks riverfront views and traps water behind the wall if overtopped",
          "Pores clog with debris over repeated cycles, raising maintenance costs",
          "Needs nearly thirty metres of width, unsuitable for dense historic quays",
          "Requires manual assembly only after a flood warning is issued",
          "Reflects waves downstream without reducing peak velocity",
        ],
        correct_answer: "Needs nearly thirty metres of width, unsuitable for dense historic quays",
        explanation: "Farah explains: \"it requires a wide strip of riverside land—almost thirty metres—which simply doesn't exist in dense historic town centres\".",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "For dense historic districts, Callum recommends demountable _______ barriers.",
        options_json: null,
        correct_answer: "aluminium",
        explanation: "Callum proposes: \"Dense historic districts could use demountable aluminium barriers that lock into ground sockets only when flood warnings are issued\".",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Where do the students propose building vegetated terraces in their hybrid plan?",
        options_json: [
          "Directly in front of historic quay buildings",
          "Upstream of the town on agricultural floodplain",
          "Around the mouth of the coastal harbour",
          "Along residential side streets",
        ],
        correct_answer: "Upstream of the town on agricultural floodplain",
        explanation: "Farah suggests: \"And upstream of the town, where agricultural floodplain is available, the council can build vegetated terraces\".",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What caused the pressure transducer readings to drift during run two?",
        options_json: [
          "Air bubbles trapped inside the flume pump",
          "A loose cable connection on the data logger",
          "Warming water in the recirculation tank shifting the baseline",
          "Fine granite dust settling on the sensor diaphragm",
        ],
        correct_answer: "Warming water in the recirculation tank shifting the baseline",
        explanation: "Farah explains: \"water temperature in the recirculation tank warmed up by four degrees over the afternoon, which shifted the sensor baseline slightly\".",
        difficulty: "hard",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-15-p4",
    passage_title: "Lecture on Cognitive Effects of Musical Training",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Good morning, everyone. Today in cognitive neuroscience, we're examining a question that has intrigued educators and brain researchers alike for decades: how does sustained musical training reshape the human brain, and do those changes transfer to non-musical skills?

First, let's distinguish passive listening from active performance. While listening to music briefly elevates arousal and mood, playing an instrument is a remarkably demanding multisensory workout. A violinist or pianist must simultaneously decode visual notation, execute fine bimanual motor sequences, monitor auditory feedback in real time, and adjust timing to the millisecond. Neuroimaging studies show that this intense coordination induces structural neuroplasticity—measurable physical changes in neural architecture.

One of the most consistent anatomical findings involves the corpus callosum, the thick bundle of nerve fibres connecting the left and right cerebral hemispheres. In musicians who begin training before age seven, the anterior portion of the corpus callosum is noticeably thicker than in non-musicians, enabling faster inter-hemispheric communication between motor and auditory regions. Similarly, functional MRI scans reveal an enlarged representation of the left-hand fingers in the somatosensory cortex of string players, reflecting years of rapid fingering practice.

Now, what about 'far transfer'—the idea that music lessons boost general intelligence, reading, or mathematics? Here, we need scientific caution. Early popular claims of a 'Mozart effect'—suggesting babies become smarter simply by listening to classical recordings—were largely overstated. In reality, many correlational studies showing higher academic grades among music students suffer from socioeconomic confounding: families who afford private lessons also tend to provide richer educational environments overall.

However, well-controlled longitudinal trials—where children are randomly assigned to music training or an active control group such as visual art—do reveal specific, genuine transfer effects. The strongest evidence appears in auditory processing and speech-in-noise perception. Musicians consistently outperform non-musicians when asked to pick out a single spoken voice inside a noisy café. Because musical training sharpens brainstem encoding of pitch harmonics and timing, that precision carries over to decoding consonants in degraded acoustic environments.

A second area of modest but reliable transfer is executive function—specifically working memory and inhibitory control, the mental ability to ignore distractions and switch between rules. Ensemble playing, in particular, forces young musicians to track their own part while suppressing the urge to copy a neighbouring instrument's rhythm. Crucially, these cognitive benefits are not locked to childhood: recent trials with adults over sixty-five who learned piano for six months showed measurable gains in processing speed and verbal memory, reminding us that the aging brain remains strikingly adaptable.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Playing an instrument triggers structural _______, meaning physical changes in brain architecture.",
        options_json: null,
        correct_answer: "neuroplasticity",
        explanation: "The lecturer states: \"this intense coordination induces structural neuroplasticity—measurable physical changes in neural architecture.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The _______ connects the left and right cerebral hemispheres and is thicker in early-trained musicians.",
        options_json: null,
        correct_answer: "corpus callosum",
        explanation: "The lecturer identifies: \"the corpus callosum, the thick bundle of nerve fibres connecting the left and right cerebral hemispheres.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Anatomical thickening is most pronounced in musicians who start training before age _______.",
        options_json: null,
        correct_answer: "seven",
        explanation: "The lecturer notes: \"In musicians who begin training before age seven, the anterior portion of the corpus callosum is noticeably thicker\".",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "String players show an enlarged representation of left-hand fingers in the _______ cortex.",
        options_json: null,
        correct_answer: "somatosensory",
        explanation: "The lecturer says: \"functional MRI scans reveal an enlarged representation of the left-hand fingers in the somatosensory cortex of string players\".",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why does the lecturer urge caution regarding early correlational studies linking music lessons to higher school grades?",
        options_json: [
          "The studies only tested professional concert soloists.",
          "Socioeconomic factors may explain both music lessons and academic success.",
          "The brain scans used outdated imaging resolution.",
          "Students dropped out of the studies before graduation.",
        ],
        correct_answer: "Socioeconomic factors may explain both music lessons and academic success.",
        explanation: "The lecturer explains: \"many correlational studies showing higher academic grades among music students suffer from socioeconomic confounding: families who afford private lessons also tend to provide richer educational environments overall.\"",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What do longitudinal trials often use as an active control group to compare against music training?",
        options_json: [
          "Competitive team sports",
          "Foreign language immersion",
          "Visual art classes",
          "Computer programming workshops",
        ],
        correct_answer: "Visual art classes",
        explanation: "The lecturer mentions: \"randomly assigned to music training or an active control group such as visual art\".",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why are musicians better at understanding speech in a noisy café?",
        options_json: [
          "They have larger eardrums that amplify low frequencies.",
          "Training sharpens brainstem encoding of pitch harmonics and timing.",
          "They rely more heavily on lip-reading than non-musicians.",
          "Their visual cortex blocks out background movement.",
        ],
        correct_answer: "Training sharpens brainstem encoding of pitch harmonics and timing.",
        explanation: "The lecturer states: \"Because musical training sharpens brainstem encoding of pitch harmonics and timing, that precision carries over to decoding consonants in degraded acoustic environments.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Musicians' auditory precision helps them decode _______ in noisy environments.",
        options_json: null,
        correct_answer: "consonants",
        explanation: "The lecturer specifies: \"that precision carries over to decoding consonants in degraded acoustic environments.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Ensemble playing strengthens working memory and _______ control by forcing players to ignore competing rhythms.",
        options_json: null,
        correct_answer: "inhibitory",
        explanation: "The lecturer notes: \"executive function—specifically working memory and inhibitory control, the mental ability to ignore distractions and switch between rules.\"",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Adults over sixty-five who learned piano for _______ months improved in processing speed and verbal memory.",
        options_json: null,
        correct_answer: "six",
        explanation: "The lecturer concludes: \"recent trials with adults over sixty-five who learned piano for six months showed measurable gains in processing speed and verbal memory\".",
        difficulty: "hard",
      },
    ],
  },
];
