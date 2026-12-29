import type { MlReadingPart } from "./types.ts";

export const ML_READING_01_03: MlReadingPart[] = [
  // =========================================================================
  // PAPER 1: Urban Cycling, Evening Courses, History of Salt,
  //          Renewable Microgrids, Sleep & Memory
  // =========================================================================
  {
    passage_group_id: "ml-r-01-p1",
    passage_title: "Two Wheels in the City: The Rise of Urban Cycling",
    part_number: 1,
    difficulty: "easy",
    passage_text:
      "Over the past decade, municipal planners across Europe and Central Asia have redesigned city centres to make cycling a practical alternative to private cars. In many congested capitals, commuters spend hours stuck in traffic, [1] ______ those who travel by bicycle often arrive at work faster and in better spirits. Creating a genuinely safe cycling network, however, requires far more than painting a white stripe along the edge of a busy road. Planners must separate bike lanes [2] ______ motorised traffic using physical kerbs or planted medians so that riders of all ages feel confident. Weather is frequently cited as a barrier, yet cities with harsh winters have demonstrated that regular snow clearance keeps ridership steady [3] ______ the coldest months. Employers also play a vital role by installing secure indoor bike racks and shower facilities [4] ______ staff who commute from distant suburbs. In addition to reducing carbon emissions, everyday cycling lowers healthcare costs by encouraging moderate physical activity. When local governments invest [5] ______ connected cycleways and affordable bike-sharing schemes, residents quickly discover that short trips are easier on two wheels. As a [6] ______, urban cycling is no longer viewed merely as a weekend hobby, but as an essential pillar of modern public transport.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Blank [1]: Write ONE WORD ONLY that best completes the contrast between drivers and cyclists.",
        options_json: null,
        correct_answer: "whereas",
        explanation:
          "'Whereas' introduces a direct contrast between drivers stuck in traffic and cyclists arriving faster ('while' would also fit, but 'whereas' is the standard formal contrast linker here).",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [2]: Write ONE WORD ONLY that collocates with 'separate' to show division.",
        options_json: null,
        correct_answer: "from",
        explanation:
          "The verb 'separate' takes the preposition 'from' when indicating that two things are kept apart ('separate bike lanes from motorised traffic').",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [3]: Write ONE WORD ONLY meaning 'from the beginning to the end of' the coldest months.",
        options_json: null,
        correct_answer: "throughout",
        explanation:
          "'Throughout' means during the entire period of the coldest months, matching the idea of steady ridership despite winter.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [4]: Write ONE WORD ONLY that indicates who the shower facilities are intended to benefit.",
        options_json: null,
        correct_answer: "for",
        explanation:
          "'For' indicates the intended beneficiaries of the indoor bike racks and shower facilities ('facilities for staff').",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [5]: Write ONE WORD ONLY that completes the phrasal/prepositional verb 'invest ______'.",
        options_json: null,
        correct_answer: "in",
        explanation:
          "The verb 'invest' collocates with the preposition 'in' when referring to putting money or resources into infrastructure ('invest in connected cycleways').",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [6]: Write ONE WORD ONLY that completes the fixed concluding phrase 'As a ______'.",
        options_json: null,
        correct_answer: "result",
        explanation:
          "'As a result' is a fixed discourse marker introducing the consequence of local government investment and commuter adoption.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-01-p2",
    passage_title: "Autumn Evening & Weekend Courses Directory",
    part_number: 2,
    difficulty: "easy",
    passage_text:
      "Read the ten course descriptions (A–J) and match each person (Questions 7–14) to the single course that meets all three of their requirements.\n\n" +
      "A. Culinary Foundations: Mediterranean Kitchen\nTuesdays 18:30–21:00 (8 weeks) | Central Culinary Studio | £140 (all ingredients included). Beginner-friendly, hands-on cooking classes in a group of up to 12 students.\n\n" +
      "B. Practical Bookkeeping & Small Business Tax\nMondays & Wednesdays 19:00–20:30 (6 weeks) | Online via live Zoom | £95. Designed for newcomers with no prior accounting background; includes a formal certificate of completion.\n\n" +
      "C. Conversational Spanish for Travellers\nThursdays 18:00–20:00 (10 weeks) | Westgate Adult College | £110. Focuses on small-group speaking practice for holidays and includes free digital audio flashcards.\n\n" +
      "D. Digital Photography & Lightroom Editing\nSaturdays 10:00–13:00 (5 weeks) | Riverside Arts Centre | £130. Participants must bring their own DSLR or mirrorless camera; includes a guided outdoor field walk.\n\n" +
      "E. Urban Sketching & Watercolour Journaling\nWednesdays 18:30–20:30 (6 weeks) | Botanical Conservatory | £85. All paints, brushes, and sketchbooks are provided. No previous drawing experience is required.\n\n" +
      "F. Python Programming for Data Analysis\nTuesdays & Thursdays 19:00–21:00 (8 weeks) | TechHub East | £190. Requires basic spreadsheet familiarity and your own laptop; graduates complete a practical portfolio project.\n\n" +
      "G. Public Speaking & Executive Presence\nMondays 18:00–20:00 (6 weeks) | Central Business Annex | £150. Build workplace confidence through video-recorded practice speeches and personalised written feedback.\n\n" +
      "H. Acoustic Guitar for Absolute Beginners\nThursdays 19:00–20:30 (8 weeks) | Harmony Music Rooms | £100. Learn essential chords and strumming patterns; loaner guitars are available for use during class.\n\n" +
      "I. Restorative Yoga & Mindfulness\nSundays 17:30–19:00 (8 weeks) | Lotus Wellness Studio | £90. Gentle stress-relief sessions with mats provided and no tests or formal assessments.\n\n" +
      "J. Furniture Upcycling & Basic Carpentry\nSaturdays 14:00–17:00 (4 weeks) | Millworks Makerspace | £160. Safety goggles and woodworking tools are supplied, and every student takes home a restored wooden piece.",
    questions: [
      {
        question_type: "matching",
        question_text:
          "Question 7: Nadia wants a weekday evening course in a visual art, needs all materials supplied so she does not have to buy anything, and has never drawn before.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "Course E meets on Wednesday evenings, supplies all paints and sketchbooks, and requires no prior drawing experience.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 8: Tariq cannot commute to a classroom so he needs an online course, is happy to study twice a week, and wants a certificate when he finishes.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "Course B is delivered online via live Zoom, runs twice a week (Mondays and Wednesdays), and awards a certificate of completion.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 9: Elena is only free at the weekend, wants to learn hands-on skills using woodworking tools, and would like to take a finished item home.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "Course J runs on Saturday afternoons, supplies woodworking tools, and lets every student take home a restored wooden piece.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 10: Marcus is only available on Monday evenings, wants to boost his confidence speaking at work, and wants video-recorded practice with written feedback.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "Course G takes place on Mondays, focuses on workplace executive presence, and includes video-recorded practice plus personalised written feedback.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 11: Sora already knows how to use spreadsheets, can attend classes two evenings a week, and wants to build a coding portfolio project.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "Course F meets on Tuesdays and Thursdays, requires basic spreadsheet familiarity, and ends with a practical Python portfolio project.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 12: David is free on Thursday evenings, wants to learn a musical instrument from scratch, and needs to borrow an instrument during lessons.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "H",
        explanation:
          "Course H runs on Thursdays for absolute beginners and provides loaner acoustic guitars for class use.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 13: Claire is planning a trip abroad, wants small-group speaking practice rather than grammar lectures, and wants free audio study materials.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "Course C is tailored for travellers, focuses on small-group speaking practice, and includes free digital audio flashcards.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 14: Amir wants a relaxing Sunday evening activity with no exams or assessments, and needs mats to be provided at the venue.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "Course I is held on Sunday evenings for stress relief, provides mats, and has no tests or formal assessments.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-01-p3",
    passage_title: "White Gold: A Brief History of Salt",
    part_number: 3,
    difficulty: "medium",
    passage_text:
      "Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.\n\n" +
      "Headings:\n" +
      "A. How salt shaped ancient trade routes and urban settlements\n" +
      "B. Modern industrial uses beyond the kitchen\n" +
      "C. Biological necessity in human and animal diets\n" +
      "D. The environmental cost of road de-icing\n" +
      "E. Taxation, monopolies, and political unrest\n" +
      "F. Preserving food before mechanical refrigeration\n" +
      "G. Traditional methods of harvesting salt from water and earth\n" +
      "H. Medical myths surrounding low-sodium diets\n\n" +
      "Paragraph I\n" +
      "Long before salt became an inexpensive pantry staple, its ability to draw moisture out of meat and fish made it indispensable for survival. In eras without electricity or chilled warehouses, fresh harvests spoiled within days. By packing pork, herring, or cabbage in coarse crystals, coastal communities and inland farmers alike could store protein and vegetables through harsh winters and long sea voyages. Naval powers routinely stockpiled barrels of salted provisions before launching expeditions, knowing that a reliable food supply was often more decisive than weaponry.\n\n" +
      "Paragraph II\n" +
      "Because salt deposits were unevenly distributed across the globe, controlling their movement generated immense wealth. Caravan trails across the Sahara carried slabs of rock salt from desert mines to West African kingdoms, where it was exchanged weight-for-weight for gold. Similarly, in Europe, the Via Salaria—literally the 'Salt Road'—linked coastal evaporation pans to Rome. Towns situated at river crossings or mountain passes along these corridors prospered by charging tolls, turning mineral scarcity into the foundation of lasting civic power.\n\n" +
      "Paragraph III\n" +
      "Rulers quickly realised that an essential commodity everyone needed was an ideal source of state revenue. From imperial China to eighteenth-century France, governments established strict monopolies over salt production and imposed heavy taxes on every household. The French gabelle forced citizens to purchase a fixed annual quota of taxed salt regardless of need, breeding deep resentment among the peasantry. Unsurprisingly, opposition to unfair salt levies became a rallying cry in several historic revolutions, including Mahatma Gandhi's famous 1930 Salt March in India.\n\n" +
      "Paragraph IV\n" +
      "Extracting usable crystals has always depended on local geography and climate. In warm, arid coastlines, producers channelled seawater into shallow, terraced ponds and allowed the sun and wind to evaporate the liquid, leaving behind clean white crusts. Cooler, wetter regions could not rely on solar drying; instead, workers pumped underground brine into vast iron pans and boiled it over wood or coal fires. Meanwhile, in landlocked areas sitting atop ancient dried seabeds, miners carved deep shafts to chisel solid rock salt directly from subterranean seams.\n\n" +
      "Paragraph V\n" +
      "Today, only a small fraction of global salt output ever reaches a dining table. Chemical manufacturers consume millions of tonnes annually to produce chlorine, caustic soda, and plastics such as PVC. During winter storms in temperate countries, municipal crews spread vast quantities of rock salt across highways to lower the freezing point of water and prevent ice from bonding to asphalt. Water-treatment plants, textile dyers, and paper mills also depend on sodium chloride as a low-cost industrial reagent.\n\n" +
      "Paragraph VI\n" +
      "Salt's enduring importance is rooted in basic physiology rather than culinary fashion. Sodium ions regulate fluid balance inside and outside cells, transmit electrical impulses along nerves, and enable muscle fibres to contract properly. Without adequate intake, humans experience fatigue, dizziness, and dangerous drops in blood pressure. Grazing herbivores such as deer and cattle face the same biological demand, instinctively travelling miles to lick exposed mineral outcrops whenever their plant-based diets fall short of sodium.",
    questions: [
      {
        question_type: "matching",
        question_text: "Question 15: Choose the best heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation:
          "Paragraph I explains how salt prevented meat, fish, and vegetables from spoiling before electricity or refrigeration existed.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 16: Choose the best heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph II describes Saharan caravans, the Via Salaria, and how towns along salt trade corridors grew wealthy.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 17: Choose the best heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph III focuses on state salt monopolies, heavy taxes like the French gabelle, and political protests such as Gandhi's Salt March.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 18: Choose the best heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation:
          "Paragraph IV compares solar evaporation ponds, boiled brine pans, and underground rock-salt mining.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 19: Choose the best heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "B",
        explanation:
          "Paragraph V outlines non-culinary industrial applications including chemicals, plastics, highway de-icing, and textile dyeing.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 20: Choose the best heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph VI details why sodium is biologically essential for nerve impulses, muscle contraction, and fluid balance in humans and animals.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-01-p4",
    passage_title: "Powering the Neighbourhood: The Promise of Renewable Microgrids",
    part_number: 4,
    difficulty: "medium",
    passage_text:
      "For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.\n\n" +
      "A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is 'islanding'. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid's smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.\n\n" +
      "Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.\n\n" +
      "Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn's community microgrid—adoption has accelerated noticeably.\n\n" +
      "Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.",
    questions: [
      {
        question_type: "mcq",
        question_text:
          "Question 21: According to the first paragraph, what is the main weakness of traditional centralised electricity grids?",
        options_json: [
          "They cannot use renewable sources such as solar or wind power.",
          "Damage to a single distant line can cause widespread blackouts.",
          "They require consumers to manage their own voltage levels.",
          "Coal and natural gas stations are too expensive to build.",
        ],
        correct_answer:
          "Damage to a single distant line can cause widespread blackouts.",
        explanation:
          "Paragraph 1 states that a single fallen transmission tower or wildfire can leave hundreds of thousands of homes without power for days.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 22: What does the term 'islanding' refer to in the second paragraph?",
        options_json: [
          "Building solar power stations exclusively on coastal islands",
          "Exporting surplus electricity to neighbouring countries",
          "Automatically disconnecting from the main grid to run on local reserves",
          "Replacing lithium-ion batteries with micro-hydro generators",
        ],
        correct_answer:
          "Automatically disconnecting from the main grid to run on local reserves",
        explanation:
          "Paragraph 2 defines islanding as the smart switch disconnecting within milliseconds during a main-line fault so local buildings run on local reserves.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 23: Why are microgrids especially attractive for isolated rural villages?",
        options_json: [
          "They avoid the high cost and energy loss of long transmission lines.",
          "Rural residents use far more electricity than city dwellers.",
          "Copper wiring is banned in mountainous and steppe regions.",
          "National substations refuse to supply agricultural areas.",
        ],
        correct_answer:
          "They avoid the high cost and energy loss of long transmission lines.",
        explanation:
          "Paragraph 3 explains that stringing long transmission lines is expensive and loses energy as heat, whereas local generation avoids both issues.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 24: What concern do critics raise in the final paragraph?",
        options_json: [
          "Batteries will overheat when neighbourhoods trade electricity.",
          "Lower-income households could end up paying a higher share of grid upkeep.",
          "National utility companies will stop building wind turbines altogether.",
          "Two-way energy systems are technically impossible to regulate.",
        ],
        correct_answer:
          "Lower-income households could end up paying a higher share of grid upkeep.",
        explanation:
          "Paragraph 5 warns that if wealthier areas buy less utility power, fixed maintenance costs could fall disproportionately on lower-income households.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 25: Under normal operating conditions, a microgrid stays completely separated from the national electricity network.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 2 states that under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus power and drawing backup.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 26: Lithium-ion batteries are significantly cheaper to manufacture than flow batteries.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage mentions both lithium-ion and flow batteries in Paragraph 2, but never compares their manufacturing costs.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 27: In some countries, existing laws prevent neighbours from selling excess solar power directly to each other.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 explicitly notes that legacy utility laws in many countries prohibit neighbours from selling surplus rooftop electricity directly to one another.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 28: Brooklyn's community microgrid was funded entirely by federal emergency grants.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "Paragraph 4 mentions Brooklyn's community microgrid as an example of peer-to-peer energy trading, without stating how it was funded.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 29: Grid planners generally believe microgrids should work alongside national grids rather than abolish them.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "The final sentence states that grid planners argue microgrids should complement rather than replace national networks.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-01-p5",
    passage_title: "The Architecture of Night: How Sleep Consolidates Memory",
    part_number: 5,
    difficulty: "hard",
    passage_text:
      "For much of the twentieth century, neuroscientists regarded sleep as a passive state of neural shutdown—little more than an energy-saving pause between periods of waking activity. Over the past three decades, however, high-density electroencephalography and functional neuroimaging have overturned that assumption. Far from resting idly, the sleeping brain executes an intricate, multi-stage maintenance programme that is indispensable for converting fragile daily experiences into durable long-term memories.\n\n" +
      "This transformation, known as memory consolidation, relies on a precisely timed dialogue between two brain regions: the hippocampus and the neocortex. During waking hours, the hippocampus acts as a rapid-capture buffer, encoding new facts, faces, and spatial routes without overwriting older knowledge stored elsewhere. Yet the hippocampus has limited capacity. Once we enter deep slow-wave sleep, the brain generates synchronised electrical rhythms—specifically slow oscillations, thalamocortical spindles, and sharp-wave ripples—that repeatedly replay the day's neural firing patterns at accelerated speed. Through this nocturnal rehearsal, information is gradually transferred from the temporary hippocampal store to distributed networks across the neocortex, where it becomes integrated with existing schemas.\n\n" +
      "Sleep does not treat all memories equally; it actively curates what is worth keeping. According to the synaptic homeostasis hypothesis, waking learning strengthens thousands of connections between neurons, pushing the brain toward metabolic saturation. During deep sleep, weaker, incidental synapses are selectively pruned back, while pathways tagged by emotional salience or deliberate effort are preserved and sharpened. This selective downscaling explains why a good night's rest improves signal-to-noise ratio in recall, helping students retrieve core concepts without being distracted by trivial details.\n\n" +
      "Later in the night, rapid eye movement (REM) sleep takes centre stage, bringing vivid dreaming and a markedly different neurochemical environment. While slow-wave sleep excels at stabilising declarative facts and motor sequences, REM sleep appears specialised for associative integration—linking newly acquired ideas to distant, seemingly unrelated memories. In laboratory experiments, participants woken from REM sleep solve creative word-association puzzles significantly faster than those woken from deep non-REM sleep. Depriving volunteers of sleep on the night immediately following study impairs retention even if they are allowed two full recovery nights afterwards, demonstrating that the consolidation window is time-sensitive.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q30: Modern brain imaging has shown that sleep is not a passive shutdown, but an active process that turns fragile experiences into ______ memories.",
        options_json: null,
        correct_answer: "durable",
        explanation:
          "Paragraph 1 states that the sleeping brain converts fragile daily experiences into 'durable' long-term memories.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q31: During deep slow-wave sleep, coordinated electrical rhythms replay recent neural patterns, moving information from the hippocampus into networks in the ______.",
        options_json: null,
        correct_answer: "neocortex",
        explanation:
          "Paragraph 2 explains that information is transferred from the temporary hippocampal store to distributed networks across the 'neocortex'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q32: To prevent metabolic overload, weaker connections formed during the day are ______ back during deep sleep, leaving important pathways sharper.",
        options_json: null,
        correct_answer: "pruned",
        explanation:
          "Paragraph 3 states that weaker, incidental synapses are selectively 'pruned' back during deep sleep.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q33: Missing sleep on the first night after studying impairs ______, even if two recovery nights follow.",
        options_json: null,
        correct_answer: "retention",
        explanation:
          "Paragraph 4 states that depriving volunteers of sleep on the night immediately following study impairs 'retention' even after recovery nights.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 34: Why does the author compare the hippocampus to a 'rapid-capture buffer' in Paragraph 2?",
        options_json: [
          "It permanently stores every sensory detail a person encounters.",
          "It holds new information temporarily so older neocortical memories are not overwritten.",
          "It blocks electrical oscillations from reaching the neocortex during sleep.",
          "It only functions during rapid eye movement dreaming.",
        ],
        correct_answer:
          "It holds new information temporarily so older neocortical memories are not overwritten.",
        explanation:
          "Paragraph 2 explains that the hippocampus encodes new facts without overwriting older knowledge and has limited capacity before transferring them.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 35: What does the laboratory puzzle experiment in Paragraph 4 suggest about REM sleep?",
        options_json: [
          "It is less useful than slow-wave sleep for all cognitive tasks.",
          "It helps the brain form creative links between new and distant ideas.",
          "It prevents volunteers from recalling declarative facts learned earlier.",
          "It can be fully replaced by two nights of recovery sleep.",
        ],
        correct_answer:
          "It helps the brain form creative links between new and distant ideas.",
        explanation:
          "Paragraph 4 links REM sleep to associative integration and notes that participants woken from REM solve creative word-association puzzles faster.",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // PAPER 2: Botanical Volunteering, Summer Internships, Silk Road Textiles,
  //          Remote Work Psychology, Coral Symbiosis
  // =========================================================================
  {
    passage_group_id: "ml-r-02-p1",
    passage_title: "Rooted Together: Volunteering at the Botanical Gardens",
    part_number: 1,
    difficulty: "easy",
    passage_text:
      "Every Saturday morning, dozens of local residents gather at the municipal botanical gardens, trading laptops and office desks for trowels and wheelbarrows. While professional horticulturists oversee rare greenhouse specimens, volunteers carry [1] ______ essential seasonal tasks such as weeding flowerbeds, mulching footpaths, and sowing native wildflowers. You do not need a background in botany to take [2] ______; new recruits receive a brief orientation on tool safety and plant identification before joining a team. Most participants say they initially signed up to spend more time outdoors, [3] ______ they soon discovered that working side by side with neighbours was equally rewarding. Regular gardening also offers measurable health benefits, [4] ______ gentle physical exercise to lower stress levels after a demanding workweek. In addition to maintaining the grounds, experienced volunteers help lead weekend tours for visiting schoolchildren, explaining [5] ______ pollinators like bees and butterflies depend on diverse urban habitats. Whether someone commits to two hours a month or every weekend, every pair of hands makes a visible difference [6] ______ the park's living collection.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Blank [1]: Write ONE WORD ONLY that completes the phrasal verb 'carry ______' (meaning 'perform').",
        options_json: null,
        correct_answer: "out",
        explanation:
          "'Carry out' is a standard phrasal verb meaning to perform or complete tasks ('carry out essential seasonal tasks').",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [2]: Write ONE WORD ONLY that completes the fixed expression 'take ______' (meaning 'participate').",
        options_json: null,
        correct_answer: "part",
        explanation:
          "'Take part' is a fixed collocation meaning to participate in an activity.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [3]: Write ONE WORD ONLY that introduces an unexpected contrast or addition.",
        options_json: null,
        correct_answer: "yet",
        explanation:
          "'Yet' (or 'but') links the initial motivation (being outdoors) with the additional discovery (social connection).",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [4]: Write ONE WORD ONLY that pairs with 'to' in the range expression '______ ... to ...'.",
        options_json: null,
        correct_answer: "from",
        explanation:
          "The preposition 'from' pairs with 'to' to show a range of benefits ('from gentle physical exercise to lower stress levels').",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [5]: Write ONE WORD ONLY that introduces the reason/manner in 'explaining ______ pollinators depend on habitats'.",
        options_json: null,
        correct_answer: "why",
        explanation:
          "'Why' introduces the explanation of the reason pollinators rely on diverse urban habitats.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [6]: Write ONE WORD ONLY that collocates with 'difference' ('make a difference ______ something').",
        options_json: null,
        correct_answer: "to",
        explanation:
          "The phrase 'make a difference to' takes the preposition 'to' when specifying what is positively affected.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-02-p2",
    passage_title: "University Summer Internships & Placements Board",
    part_number: 2,
    difficulty: "easy",
    passage_text:
      "Read the ten internship advertisements (A–J) and match each student (Questions 7–14) to the single placement that satisfies all three of their requirements.\n\n" +
      "A. GreenGrid Energy\n8-week paid internship (£380/week) | Bristol (on-site). Open to engineering or physics undergraduates; focus on solar battery modelling.\n\n" +
      "B. CivicPress Media\n6-week unpaid journalism placement (travel expenses covered) | London or hybrid (2 days in office). Open to any degree; write local politics articles and edit podcasts.\n\n" +
      "C. Heritage Museums Trust\n10-week paid curatorial internship (£350/week) | Edinburgh (on-site). Requires a history or archaeology background; catalogue medieval manuscripts and assist with exhibition lighting.\n\n" +
      "D. FreshHarvest AgriTech\n8-week paid placement (£400/week) | Fully remote. For computer science or data students; build Python dashboards for greenhouse climate sensors.\n\n" +
      "E. BlueWave Marine Conservation\n4-week unpaid field placement (free shared cottage accommodation included) | Cornwall coast. Open to biology or environmental science students; conduct rocky-shore species surveys.\n\n" +
      "F. FinTrack Advisory\n12-week paid internship (£450/week) | Manchester (on-site). For economics or finance students; assist analysts with quarterly retail sector reports.\n\n" +
      "G. BrightStart Youth Charity\n6-week paid placement (£320/week) | Birmingham (on-site). Open to all degree disciplines; organise summer literacy workshops for primary schoolchildren.\n\n" +
      "H. AeroCraft Design Studio\n10-week paid industrial design internship (£410/week) | Coventry (on-site). Requires a CAD portfolio submission; prototype lightweight drone casings.\n\n" +
      "I. MedLink Clinical Research\n8-week paid placement (£390/week) | Oxford (hybrid: 3 days office, 2 days home). For pharmacy or life sciences students; review patient trial datasets.\n\n" +
      "J. PolyglotEd Tech\n6-week paid internship (£360/week) | Fully remote. Open to modern languages or linguistics students; test adaptive vocabulary exercises and record native-speaker audio prompts.",
    questions: [
      {
        question_type: "matching",
        question_text:
          "Question 7: Layla is studying linguistics, needs a fully remote role so she can stay at home, and must be paid.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "PolyglotEd Tech (J) is open to linguistics students, is fully remote, and pays £360/week.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 8: Kenji is a computer science student looking for a paid, fully remote placement involving sensor data dashboards.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "FreshHarvest AgriTech (D) is for computer science students, pays £400/week, is fully remote, and involves greenhouse sensor dashboards.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 9: Amara is studying history, wants a paid 10-week internship, and hopes to work with historical manuscripts.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "Heritage Museums Trust (C) requires a history background, lasts 10 weeks (paid £350/week), and involves cataloguing medieval manuscripts.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 10: Tom studies environmental science, can accept an unpaid role if accommodation is provided, and wants coastal fieldwork.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "BlueWave Marine Conservation (E) accepts environmental science students, includes free cottage accommodation, and runs rocky-shore surveys on the Cornwall coast.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 11: Priya is a pharmacy student who wants a hybrid work pattern and experience reviewing clinical trial datasets.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "MedLink Clinical Research (I) is for pharmacy students, offers a hybrid schedule (3 days office, 2 days home), and involves reviewing patient trial datasets.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 12: Owen is studying sociology, needs a paid summer role, and wants to run literacy activities for young children.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "BrightStart Youth Charity (G) is open to all disciplines (including sociology), pays £320/week, and focuses on primary school literacy workshops.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 13: Zara is an industrial design student with a CAD portfolio who wants a paid 10-week role building prototypes.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "H",
        explanation:
          "AeroCraft Design Studio (H) is a 10-week paid industrial design internship requiring a CAD portfolio to prototype drone casings.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 14: Sam is studying economics, wants a 12-week paid placement, and is looking for financial analysis work in Manchester.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "FinTrack Advisory (F) is a 12-week paid (£450/week) placement in Manchester for economics students assisting with retail sector reports.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-02-p3",
    passage_title: "Threads Across the Steppe: Silk Road Textiles",
    part_number: 3,
    difficulty: "medium",
    passage_text:
      "Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.\n\n" +
      "Headings:\n" +
      "A. How Central Asian weavers blended foreign motifs into local cloth\n" +
      "B. Synthetic dyes replacing natural pigments in the nineteenth century\n" +
      "C. Silk as currency, diplomatic gift, and status symbol\n" +
      "D. Archaeological preservation in arid desert tombs\n" +
      "E. The secret of sericulture and its gradual spread westward\n" +
      "F. Maritime shipping routes overtaking overland camel caravans\n" +
      "G. Natural sources behind the Silk Road's vivid colours\n" +
      "H. The revival of ikat dyeing in modern fashion houses\n\n" +
      "Paragraph I\n" +
      "For centuries, Chinese artisans guarded the biological secret behind silk production: the cultivation of mulberry-eating Bombyx mori silkworms and the delicate unravelling of their cocoons into continuous filaments. Imperial edicts forbade the export of silkworm eggs or mulberry seeds on pain of death. Nevertheless, by the fifth and sixth centuries CE, knowledge of sericulture had quietly travelled westward along oasis towns into Sogdiana, Persia, and the Byzantine Empire—carried, according to legend, inside hollow bamboo walking sticks.\n\n" +
      "Paragraph II\n" +
      "Along the caravan routes, bolts of woven silk functioned as far more than luxury apparel. In oasis cities such as Turpan and Samarkand, standardised lengths of plain silk served as a trusted medium of exchange when silver coins were scarce, paying soldiers' wages and settling tax bills. Rulers also dispatched diplomatic embassies laden with brocade robes to cement alliances with nomadic confederations, using fine textiles to project authority and reward loyalty across vast distances.\n\n" +
      "Paragraph III\n" +
      "Textiles excavated from Silk Road sites reveal an astonishing palette achieved entirely from plants, minerals, and insects. Dyers coaxed deep blues from fermented indigo leaves, fiery reds from madder roots and crushed cochineal-like scale insects, and luminous yellows from saffron stigmas or pomegranate rinds. Achieving colourfast shades required mordants—metallic salts such as alum—that chemically bound the dye molecules to silk and wool fibres so garments would not fade in harsh desert sunlight.\n\n" +
      "Paragraph IV\n" +
      "Weavers in Central Asia rarely copied imported patterns passively; instead, they fused artistic traditions from China, Sassanian Persia, and the Mediterranean into distinctive hybrids. Sogdian workshops, for instance, produced silk roundels framing winged horses, hunting monarchs, and lotus blossoms—combining Persian royal iconography with Chinese cloud scrolls and Hellenistic symmetry. These vibrant cloths travelled both east and west, influencing cathedral vestments in Europe and court robes in Nara, Japan.\n\n" +
      "Paragraph V\n" +
      "Remarkably, historians can study these fragile fabrics today thanks to the extreme climate of the Tarim Basin and surrounding deserts. In damp soils, organic proteins like silk and wool decompose within decades. Yet in dry desert cemeteries such as Astana, desiccated air and salty sand halted bacterial decay, preserving tunics, embroidered slippers, and woven banners for over a millennium with their stitches and dyes still legible.\n\n" +
      "Paragraph VI\n" +
      "In recent decades, traditional Central Asian resist-dyeing—known locally as abrbandi or ikat, in which warp threads are bound and dyed before weaving—has experienced a creative renaissance. Contemporary designers in Tashkent, Paris, and Milan collaborate with master artisans in Margilan to adapt bold, feathered geometric patterns for modern coats and interiors, ensuring that hand-loomed silk craftsmanship remains economically viable for younger generations.",
    questions: [
      {
        question_type: "matching",
        question_text: "Question 15: Choose the best heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph I describes how silkworm cultivation (sericulture) was guarded in China and gradually spread westward.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 16: Choose the best heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph II explains that silk bolts were used as currency for wages and taxes, as well as diplomatic gifts signalling status.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 17: Choose the best heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation:
          "Paragraph III details the natural plant, mineral, and insect sources used to dye Silk Road textiles.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 18: Choose the best heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph IV shows how Central Asian weavers combined Persian, Chinese, and Mediterranean motifs into hybrid designs.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 19: Choose the best heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph V explains how dry, salty desert burial sites in the Tarim Basin preserved fragile textiles for over a thousand years.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 20: Choose the best heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "H",
        explanation:
          "Paragraph VI focuses on the modern revival of traditional ikat (abrbandi) dyeing through collaborations with contemporary fashion designers.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-02-p4",
    passage_title: "The Invisible Office: Psychological Realities of Remote Work",
    part_number: 4,
    difficulty: "hard",
    passage_text:
      "When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.\n\n" +
      "At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to 'telepressure': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.\n\n" +
      "Equally significant is the loss of 'ambient awareness'—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.\n\n" +
      "This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from 'proximity bias', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.\n\n" +
      "Leading organisations have therefore moved beyond simplistic 'return-to-office' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.",
    questions: [
      {
        question_type: "mcq",
        question_text:
          "Question 21: According to Paragraph 2, what useful psychological function did the daily commute traditionally perform?",
        options_json: [
          "It allowed employees to catch up on emails before arriving.",
          "It acted as a mental boundary separating work from home life.",
          "It reduced the amount of open-plan noise in offices.",
          "It prevented managers from monitoring response times.",
        ],
        correct_answer:
          "It acted as a mental boundary separating work from home life.",
        explanation:
          "Paragraph 2 describes the physical commute as a 'psychological decompression chamber' signalling when work began or ended.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 22: What does research on distributed software teams in Paragraph 3 show?",
        options_json: [
          "Individual analytical work suffers severely when done from home.",
          "Close teammates stop communicating altogether in remote settings.",
          "Informal connections between different departments tend to weaken.",
          "Video calls are more effective than coffee-machine chats for mentoring.",
        ],
        correct_answer:
          "Informal connections between different departments tend to weaken.",
        explanation:
          "Paragraph 3 notes that cross-departmental collaboration becomes more siloed and 'weak ties across different divisions quietly atrophy'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 23: Why are recent graduates more vulnerable in remote-only workplaces than senior staff?",
        options_json: [
          "They lack the technical skills needed for video-conferencing tools.",
          "They miss observational learning and may be disadvantaged by proximity bias.",
          "They are legally barred from working flexible hours in most firms.",
          "They prefer open-plan offices to quiet home environments.",
        ],
        correct_answer:
          "They miss observational learning and may be disadvantaged by proximity bias.",
        explanation:
          "Paragraph 4 explains that recent graduates miss watching experienced managers in action and risk losing out to in-person staff due to proximity bias.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 24: What do psychologists recommend in the final paragraph for building a healthy remote culture?",
        options_json: [
          "Installing activity-tracking software to ensure fair hours",
          "Requiring all employees to return to the office five days a week",
          "Setting clear expectations for response times and fair evaluation",
          "Banning all written chat messages in favour of phone calls",
        ],
        correct_answer:
          "Setting clear expectations for response times and fair evaluation",
        explanation:
          "Paragraph 5 states that healthy remote culture depends on explicit norms around response times and transparent evaluation criteria rather than surveillance software.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 25: Early surveys during the initial shift to remote work mostly highlighted negative psychological effects.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 1 states that early surveys 'painted an overwhelmingly rosy picture', with workers reporting higher satisfaction.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 26: Employees who have high autonomy over their remote schedules sometimes end up working more hours than office staff.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 2 explicitly notes that workers with the greatest scheduling autonomy 'often log longer hours than their office-bound peers'.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 27: Most software companies have permanently closed their physical headquarters since 2023.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage discusses distributed software teams and hybrid models, but gives no statistic or claim about most software companies closing headquarters.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 28: Senior employees can rely on professional relationships they formed before remote work became common.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 states that senior employees who built strong reputations before going remote 'can coast on established social capital'.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 29: Surveillance software has been proven to double productivity among entry-level remote workers.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 5 states that surveillance software 'reliably breeds resentment and burnout', contradicting any claim of beneficial productivity.",
        difficulty: "hard",
      },
    ],
  },
  {
    passage_group_id: "ml-r-02-p5",
    passage_title: "Solar-Powered Reefs: The Fragile Mechanics of Coral Symbiosis",
    part_number: 5,
    difficulty: "hard",
    passage_text:
      "Tropical coral reefs occupy less than one percent of the ocean floor, yet they shelter roughly a quarter of all marine species. This biological abundance is particularly astonishing because tropical surface waters are notoriously nutrient-poor—often compared to marine deserts. The secret to the reef's productivity lies in an ancient, tightly regulated partnership between stony coral animals and microscopic single-celled algae known as dinoflagellates, or zooxanthellae, which reside inside the coral's translucent tissues.\n\n" +
      "Within this mutualistic exchange, both partners supply resources the other cannot easily obtain alone. The coral polyp provides a sunlit, sheltered habitat and delivers metabolic waste products—chiefly carbon dioxide, ammonium, and phosphorus—directly to its algal tenants. In return, the zooxanthellae harness sunlight through photosynthesis to manufacture sugars, glycerol, and amino acids, transferring up to ninety percent of their fixed carbon to the coral host. This steady stream of solar-derived energy fuels the coral's rapid secretion of calcium carbonate skeletons, constructing the vast limestone architecture that protects coastlines from storm waves.\n\n" +
      "However, this partnership operates near its upper thermal threshold. When sea-surface temperatures rise even one to two degrees Celsius above normal summer maxima for several weeks, the photosynthetic machinery inside the algae begins to malfunction. Excess light energy overwhelms the algal chloroplasts, generating reactive oxygen species—chemically unstable molecules that damage cellular membranes and proteins in both symbionts. Faced with acute oxidative stress, the coral host expels the compromised algae from its tissues, leaving the underlying white skeleton visible through transparent flesh—a phenomenon termed coral bleaching.\n\n" +
      "A bleached coral is not immediately dead; rather, it is starving. Without its internal solar factories, the polyp must rely solely on catching passing plankton with its stinging tentacles, an energy intake rarely sufficient to sustain growth or reproduction. If ocean temperatures cool quickly, corals can reabsorb surviving algae and recover. Prolonged heatwaves, however, lead to widespread mortality. Intriguingly, marine biologists have discovered that certain coral colonies harbouring heat-tolerant algal strains—particularly members of the genus Durusdinium—resist bleaching better than neighbours hosting other clades, though often at the cost of slower skeletal growth under normal temperatures.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q30: Although tropical waters are low in nutrients, coral reefs thrive because microscopic ______ live inside coral tissues and share photosynthetic energy.",
        options_json: null,
        correct_answer: "algae",
        explanation:
          "Paragraph 1 identifies the microscopic partners living inside coral tissues as single-celled 'algae' (zooxanthellae).",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q31: Using up to ninety percent of the carbon supplied by their partners, corals build calcium carbonate ______ that form the reef structure.",
        options_json: null,
        correct_answer: "skeletons",
        explanation:
          "Paragraph 2 states that solar-derived energy fuels the coral's rapid secretion of calcium carbonate 'skeletons'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q32: Sustained ocean warming disrupts photosynthesis and creates reactive molecules that trigger oxidative ______, causing corals to expel their symbionts.",
        options_json: null,
        correct_answer: "stress",
        explanation:
          "Paragraph 3 states that faced with acute oxidative 'stress', the coral host expels the compromised algae.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q33: While bleached corals can still capture ______ with their tentacles, this food source is rarely enough for long-term survival.",
        options_json: null,
        correct_answer: "plankton",
        explanation:
          "Paragraph 4 notes that without its algae, the polyp must rely solely on catching passing 'plankton' with its tentacles.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 34: Why does the author refer to tropical surface waters as 'marine deserts' in Paragraph 1?",
        options_json: [
          "To emphasise that very little sunlight reaches tropical reefs",
          "To highlight the paradox of rich ecosystems thriving in nutrient-scarce seas",
          "To explain why coral reefs are mostly found near sandy coastlines",
          "To show that marine species avoid living near the ocean surface",
        ],
        correct_answer:
          "To highlight the paradox of rich ecosystems thriving in nutrient-scarce seas",
        explanation:
          "Paragraph 1 contrasts the quarter of marine species sheltered by reefs with the notoriously nutrient-poor waters around them.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 35: What trade-off is associated with corals hosting heat-tolerant Durusdinium algae?",
        options_json: [
          "They lose the ability to catch plankton during heatwaves.",
          "They survive warming better, but tend to grow skeletons more slowly in normal conditions.",
          "They expel their algae permanently even when temperatures drop.",
          "They release toxic ammonium that harms nearby marine species.",
        ],
        correct_answer:
          "They survive warming better, but tend to grow skeletons more slowly in normal conditions.",
        explanation:
          "Paragraph 4 states that Durusdinium resists bleaching better, 'though often at the cost of slower skeletal growth under normal temperatures'.",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // PAPER 3: Community Libraries, Photography Workshops, Mountain Glaciers,
  //          Digital Minimalism, Bioplastics
  // =========================================================================
  {
    passage_group_id: "ml-r-03-p1",
    passage_title: "More Than Books: The Changing Role of Community Libraries",
    part_number: 1,
    difficulty: "easy",
    passage_text:
      "Walk into a modern public library on a weekday afternoon, and you are unlikely to find complete silence. While quiet reading rooms remain protected for students and researchers, the main floor often hums [1] ______ conversation, workshops, and community activity. Facing tight municipal budgets and competition from digital entertainment, librarians have reinvented their spaces to stay relevant [2] ______ residents of all ages. Today, many neighbourhood branches lend far more than novels and encyclopaedias; patrons can borrow sewing machines, musical instruments, and even energy-saving meters free of [3] ______. Free high-speed internet and public computers are equally vital, particularly for older adults or jobseekers who lack reliable access [4] ______ home. In addition, weekly language-exchange clubs and children's storytelling hours transform libraries into welcoming civic hubs [5] ______ newcomers can build friendships without needing to spend money. Far from becoming obsolete in the smartphone era, well-funded community libraries continue to prove that shared public spaces are essential [6] ______ a healthy, connected neighbourhood.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Blank [1]: Write ONE WORD ONLY that collocates with 'hum' to show what fills the space.",
        options_json: null,
        correct_answer: "with",
        explanation:
          "The verb 'hum' collocates with 'with' to describe a place filled with lively sound or activity ('hums with conversation').",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [2]: Write ONE WORD ONLY that follows 'relevant' to indicate the target group.",
        options_json: null,
        correct_answer: "to",
        explanation:
          "The adjective 'relevant' takes the preposition 'to' when specifying who something matters to ('relevant to residents').",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [3]: Write ONE WORD ONLY that completes the fixed expression 'free of ______'.",
        options_json: null,
        correct_answer: "charge",
        explanation:
          "'Free of charge' is a standard fixed phrase meaning at no cost.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [4]: Write ONE WORD ONLY that forms the standard location phrase '______ home'.",
        options_json: null,
        correct_answer: "at",
        explanation:
          "'At home' is the standard prepositional phrase indicating where someone lacks internet access.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [5]: Write ONE WORD ONLY that introduces a relative clause of place ('hubs ______ newcomers...').",
        options_json: null,
        correct_answer: "where",
        explanation:
          "'Where' is the relative adverb referring back to 'welcoming civic hubs' as a place.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Blank [6]: Write ONE WORD ONLY that follows 'essential' to show who or what benefits.",
        options_json: null,
        correct_answer: "for",
        explanation:
          "'Essential for' (or 'essential to') indicates necessity; 'essential for a healthy, connected neighbourhood' is the natural collocation.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-03-p2",
    passage_title: "Seasonal Photography Workshops Guide",
    part_number: 2,
    difficulty: "easy",
    passage_text:
      "Read the ten workshop descriptions (A–J) and match each participant (Questions 7–14) to the single workshop that meets all three of their requirements.\n\n" +
      "A. Street Portraits & Candid Light\nSunday 10:00–17:00 | Old Market District | £95. Any camera or smartphone welcome; covers ethical street approaches and framing with natural light.\n\n" +
      "B. Night Sky & Astrophotography\nFriday 20:30–01:00 | Dark Sky Reserve (return coach transport from city centre included) | £140. Requires your own tripod and manual-mode camera; learn Milky Way long exposures.\n\n" +
      "C. Macro Worlds: Insects & Flora\nSaturday 09:00–12:30 | University Botanical Glasshouse (sheltered indoor venue) | £80. Macro lenses are available to borrow free of charge.\n\n" +
      "D. Black-and-White Film Darkroom\nTwo consecutive Saturdays 13:00–17:00 | Old Printworks Studio | £165. 35mm film rolls and developing chemicals are included; learn silver-gelatin printing.\n\n" +
      "E. Smartphone Travel Storytelling\nWednesday 18:30–21:00 | Central Library Media Lab | £45. Smartphone only (no DSLR needed); focus on mobile editing apps and visual sequencing.\n\n" +
      "F. Wildlife & Bird Behaviour in Motion\nSunday 06:00–11:00 | Marshland Nature Reserve | £120. Requires a telephoto lens (200mm or longer); guided by a conservation photographer from wooden hides.\n\n" +
      "G. Architectural Geometry & Perspectives\nSaturday 13:30–17:30 | Civic Quarter | £90. Intermediate level (participants must already understand aperture and shutter speed); covers building symmetry and perspective correction.\n\n" +
      "H. Studio Flash & Product Lighting\nThursday 18:00–21:00 | Beacon Commercial Studio | £135. All studio strobes and softboxes are provided; tailored for small business owners photographing products.\n\n" +
      "I. Drone Aerial Landscapes\nSunday 13:00–17:00 | Coastal Cliffs Park | £180. Bring your own registered camera drone; covers wind safety and panoramic stitching.\n\n" +
      "J. Documentary Photo-Essay Critique\nTuesdays 19:00–21:00 (4 weeks) | Online via live video | £110. Bring a work-in-progress series of 15–20 images for structured peer and tutor feedback.",
    questions: [
      {
        question_type: "matching",
        question_text:
          "Question 7: Hana is only free on Wednesday evenings, wants to shoot with her smartphone because she has no DSLR, and has a budget of £60 or less.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "Workshop E runs on Wednesday evening, uses smartphones only, and costs £45.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 8: Liam owns a tripod and manual camera, wants to photograph stars at night, and needs transport to a dark rural site.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "Workshop B is a Friday night Milky Way course requiring a tripod and manual camera, with return coach transport to the Dark Sky Reserve included.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 9: Mei is only free on Saturday afternoons, wants to learn traditional film developing, and wants film and chemicals included in the fee.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "Workshop D runs on Saturday afternoons, teaches silver-gelatin darkroom printing, and includes 35mm film rolls and chemicals.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 10: Victor runs an online ceramics business, can only attend on a weekday evening, and needs studio lighting equipment provided.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "H",
        explanation:
          "Workshop H meets on Thursday evenings, supplies all studio strobes and softboxes, and is tailored for photographing products.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 11: Aisha wants an indoor Saturday morning session, hopes to photograph close-ups of plants and insects, and needs to borrow a specialist lens.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "Workshop C is held indoors at the Botanical Glasshouse on Saturday morning and lends macro lenses free of charge.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 12: Carlos already knows how to control aperture and shutter speed, wants a Saturday afternoon session in the city, and wants to focus on buildings.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "Workshop G runs on Saturday afternoon in the Civic Quarter for intermediate photographers and focuses on architectural geometry.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 13: Nora has already taken 18 documentary photos, wants an online Tuesday evening class, and wants feedback from a tutor and classmates.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "Workshop J is an online Tuesday evening seminar where participants bring 15–20 images for peer and tutor critique.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "Question 14: Jonas owns a 250mm telephoto lens, is willing to start at dawn on a Sunday, and wants to photograph wild birds from hides.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "Workshop F starts at 06:00 on Sunday, requires a 200mm+ telephoto lens, and guides participants photographing birds from wooden hides.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-03-p3",
    passage_title: "Rivers of Ice: Understanding Mountain Glaciers",
    part_number: 3,
    difficulty: "medium",
    passage_text:
      "Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.\n\n" +
      "Headings:\n" +
      "A. How glaciers carve valleys and shape mountain landscapes\n" +
      "B. Why dark dust particles accelerate ice melt\n" +
      "C. The slow transformation of winter snow into dense glacial ice\n" +
      "D. Seasonal water security for downstream farming communities\n" +
      "E. Sudden hazards when meltwater lakes burst their natural dams\n" +
      "F. Commercial tourism inside artificial ice caves\n" +
      "G. Climate archives trapped inside ancient frozen layers\n" +
      "H. Techniques for building artificial glaciers in deserts\n\n" +
      "Paragraph I\n" +
      "A glacier does not form from a single winter storm; it is born over decades wherever annual snowfall exceeds summer melting. Freshly fallen snowflakes are light and airy, full of trapped pockets of oxygen. As successive seasons pile new layers on top, the underlying crystals are compressed into granular, sugary ice called firn. Under mounting pressure—often tens of metres deep—the air spaces narrow until the ice recrystallises into a dense, bluish mass capable of flowing slowly downhill under its own immense weight.\n\n" +
      "Paragraph II\n" +
      "Though glacial ice appears rigid, its steady creep exerts extraordinary erosive power. As a glacier advances, it plucks fractured boulders from the bedrock beneath it and drags them along its base like giant teeth in a rasp. Over millennia, this relentless grinding widens narrow V-shaped river gorges into broad, steep-walled U-shaped troughs. When the ice eventually retreats, it leaves behind polished rock domes, knife-edged ridges, and long mounds of unsorted gravel known as moraines.\n\n" +
      "Paragraph III\n" +
      "In arid mountain basins—from the Andes to Central Asia's Tian Shan and Pamir ranges—glaciers function as natural water towers. During cool, wet winters, they lock precipitation away as solid ice; during scorching, rainless summers, when lowland rivers would otherwise run dry, glacial meltwater feeds irrigation canals and hydroelectric turbines. Hundreds of millions of farmers depend on this predictable summer pulse, which buffers crops against drought in years when spring rainfall fails.\n\n" +
      "Paragraph IV\n" +
      "Yet rapid warming is altering the balance of alpine ice. As glaciers shrink, meltwater frequently pools behind unstable ridges of loose rock and mud left by the retreating ice front. If an avalanche, earthquake, or heavy rainstorm breaches this fragile moraine barrier, the lake can empty catastrophically within minutes—a phenomenon known as a glacial lake outburst flood. Travelling down narrow valleys as a wall of water and boulders, such floods pose severe risks to bridges, villages, and power stations miles downstream.\n\n" +
      "Paragraph V\n" +
      "Warm air is not the only driver of glacial retreat. Clean white snow reflects up to eighty percent of incoming solar radiation back into space, keeping the surface cool. However, windblown soot from diesel engines, wildfires, and coal plants increasingly settles on high-altitude glaciers. Even a thin coating of dark particles lowers the ice's reflectivity—its albedo—causing it to absorb far more solar heat and melt significantly faster than pristine ice at the same elevation.\n\n" +
      "Paragraph VI\n" +
      "Beyond supplying water, high-altitude glaciers act as priceless libraries of Earth's atmospheric past. As snow compacts into ice, tiny bubbles of ancient air are sealed inside each annual layer alongside traces of volcanic ash, desert dust, and pollen. By drilling cylindrical ice cores from deep within mountain ice caps, glaciologists can reconstruct temperature shifts, greenhouse gas concentrations, and regional droughts stretching back thousands of years.",
    questions: [
      {
        question_type: "matching",
        question_text: "Question 15: Choose the best heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph I explains how fluffy winter snow is compressed over decades into firn and finally dense, flowing glacial ice.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 16: Choose the best heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph II describes how glaciers erode bedrock, carve U-shaped valleys, and deposit moraines.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 17: Choose the best heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph III highlights how summer glacial meltwater sustains irrigation and crops for downstream farming communities.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 18: Choose the best heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph IV focuses on glacial lake outburst floods when unstable moraine dams suddenly give way.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 19: Choose the best heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "B",
        explanation:
          "Paragraph V explains how dark soot and particles lower ice reflectivity (albedo) and speed up melting.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Question 20: Choose the best heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation:
          "Paragraph VI explains how ice cores preserve ancient air bubbles, ash, and pollen, serving as climate archives.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-03-p4",
    passage_title: "Reclaiming Attention: The Case for Digital Minimalism",
    part_number: 4,
    difficulty: "medium",
    passage_text:
      "Over the past fifteen years, smartphones have evolved from convenient communication tools into ubiquitous companions that mediate everything from banking and navigation to casual conversation. Yet as screen-time trackers routinely reveal that many adults spend four or more hours a day scrolling on their phones, a growing counter-movement—often termed digital minimalism—is urging people to rethink their relationship with connected devices. Crucially, digital minimalists are not anti-technology Luddites who advocate throwing away laptops; rather, they argue that every digital tool should earn its place in a person's life by serving a clear, deeply held value.\n\n" +
      "The problem, cognitive scientists explain, is rarely a lack of personal willpower. Modern social platforms and news apps are engineered using variable-reward schedules—the same psychological mechanism found in slot machines. When you pull down to refresh a feed, you never know whether you will encounter a dull advertisement or an exciting message from a friend. This unpredictability triggers small bursts of dopamine that keep users checking their screens dozens of times an hour. Even when a phone lies face-down on a desk, studies show that its mere presence within reach reduces available working memory, as a sliver of mental effort is spent resisting the urge to check it.\n\n" +
      "Constant micro-interruptions carry a steep cognitive cost. Research on task-switching demonstrates that it takes an average of fifteen to twenty minutes to regain deep concentration after a brief glance at an incoming notification. Students who study with chat alerts enabled may believe they are efficiently multitasking, yet their comprehension scores and long-term recall consistently trail those of peers who silence their devices. Beyond productivity, heavy passive scrolling—watching strangers' curated highlight reels without genuine interaction—is repeatedly linked in longitudinal studies to higher rates of anxiety and social comparison.\n\n" +
      "To break this cycle, advocates recommend a structured thirty-day 'digital declutter'. Instead of deleting one app at a time—which usually fails because boredom drives users straight to another screen—participants step back from all optional apps and streaming services for a month. During that pause, they deliberately fill their evenings with analogue activities: repairing a bicycle, cooking with friends, reading print books, or joining a local sports club. At the end of the thirty days, they reintroduce only the specific digital tools that pass a strict test: does this platform offer something irreplaceable, and can I use it on my own terms rather than whenever an algorithm demands?\n\n" +
      "Early evidence from university trials and workplace wellness programmes suggests that even modest boundaries—such as leaving phones outside the bedroom overnight or turning off non-human notifications—yield rapid improvements in sleep quality and sustained focus. Ultimately, digital minimalism reframes convenience: true freedom is not having instant access to every feed, but owning your own attention.",
    questions: [
      {
        question_type: "mcq",
        question_text:
          "Question 21: How does Paragraph 1 define digital minimalism?",
        options_json: [
          "Completely abandoning smartphones and laptops in daily life",
          "Allowing only digital tools that clearly support a person's core values",
          "Spending less than four hours a week on banking and navigation",
          "Replacing all workplace computers with printed books",
        ],
        correct_answer:
          "Allowing only digital tools that clearly support a person's core values",
        explanation:
          "Paragraph 1 states that digital minimalists are not anti-technology; they argue every tool should serve a clear, deeply held value.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 22: Why does the author compare refreshing a social media feed to using a slot machine in Paragraph 2?",
        options_json: [
          "Both cost users large amounts of money every month.",
          "Both rely on unpredictable rewards that encourage repeated checking.",
          "Both require high levels of working memory to operate.",
          "Both are illegal for university students to use.",
        ],
        correct_answer:
          "Both rely on unpredictable rewards that encourage repeated checking.",
        explanation:
          "Paragraph 2 explains that variable-reward schedules create unpredictability, triggering dopamine bursts that keep users checking.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 23: According to Paragraph 3, what happens when students study with chat alerts turned on?",
        options_json: [
          "They finish their assignments twenty minutes faster.",
          "Their comprehension and long-term recall are lower than peers without alerts.",
          "They remember visual details better than text.",
          "They experience fewer feelings of social comparison.",
        ],
        correct_answer:
          "Their comprehension and long-term recall are lower than peers without alerts.",
        explanation:
          "Paragraph 3 states that students with chat alerts enabled have comprehension scores and long-term recall that 'consistently trail' peers who silence devices.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 24: What is the purpose of replacing optional apps with analogue hobbies during the 30-day digital declutter?",
        options_json: [
          "To prevent boredom from pushing participants onto other screens",
          "To train participants to code their own smartphone applications",
          "To prove that print books are cheaper than digital subscriptions",
          "To eliminate all communication with friends for a month",
        ],
        correct_answer:
          "To prevent boredom from pushing participants onto other screens",
        explanation:
          "Paragraph 4 notes that deleting one app usually fails because boredom drives users to another screen, so analogue activities fill that gap.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 25: Simply having a phone sitting face-down within reach can reduce a person's available working memory.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 2 cites studies showing that a phone's mere presence within reach reduces available working memory.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 26: After glancing at a notification, people usually regain full concentration within two or three minutes.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 3 states it takes an average of fifteen to twenty minutes to regain deep concentration after a brief glance.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 27: Most European governments now require schools to ban smartphones during lunch breaks.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage makes no mention of European government laws or school lunch-break bans.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 28: During a digital declutter, participants permanently delete all digital tools and never reinstall any of them.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 4 explains that after 30 days, participants reintroduce specific digital tools that pass a strict value test.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Question 29: Keeping phones out of the bedroom at night has been linked to better sleep quality.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 5 mentions leaving phones outside the bedroom overnight as a boundary that yields rapid improvements in sleep quality.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-03-p5",
    passage_title: "Beyond Petroleum: The Promise and Limits of Bioplastics",
    part_number: 5,
    difficulty: "hard",
    passage_text:
      "Every year, global industry manufactures more than four hundred million tonnes of conventional plastics—overwhelmingly derived from refined petroleum and natural gas. Because synthetic polymers such as polyethylene and polypropylene resist microbial enzymes, discarded packaging can persist in landfills and oceans for centuries. Seeking a cleaner alternative, materials chemists have developed a diverse family of 'bioplastics' produced partly or wholly from renewable biomass, including maize starch, sugarcane, and agricultural waste.\n\n" +
      "Confusion often surrounds the term 'bioplastic', however, because it conflates two distinct properties: origin and end-of-life behaviour. A polymer can be bio-based—synthesised from plant sugars rather than crude oil—yet remain chemically identical to conventional plastic and completely non-biodegradable. Bio-PET, for instance, used in some beverage bottles, is made from sugarcane ethanol, but behaves no differently in the environment than fossil-derived PET. Conversely, certain biodegradable plastics, such as polybutylene adipate terephthalate (PBAT), can be manufactured from petrochemical feedstocks while still breaking down under microbial action.\n\n" +
      "Among the most widely adopted bioplastics is polylactic acid (PLA), fermented from corn starch or cassava into lactic acid and then polymerised into clear cups, food trays, and 3D-printing filaments. While PLA is technically compostable, it rarely decomposes in a backyard compost heap or an open marine environment. Its rigid molecular chains require sustained temperatures above fifty-eight degrees Celsius, high humidity, and specialised thermophilic bacteria found almost exclusively in industrial composting facilities. If PLA items are mistakenly tossed into standard recycling bins, they can contaminate batches of conventional PET, forcing waste operators to send the entire load to incineration.\n\n" +
      "Environmental life-cycle assessments also reveal subtle trade-offs. Replacing fossil plastics with starch-based polymers reduces dependence on crude oil, yet large-scale cultivation of maize or sugarcane demands arable land, synthetic fertilisers, and freshwater—raising concerns about deforestation and competition with food crops. To bypass these agricultural pressures, next-generation researchers are engineering marine bacteria to synthesise polyhydroxyalkanoates (PHAs) from industrial wastewater, captured methane, or forestry residues. Unlike PLA, PHAs biodegrade reliably in ambient soil and seawater, offering a genuinely circular pathway if production costs can be brought down to match petroleum resins.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q30: Conventional plastics persist for centuries because they resist microbial ______, prompting chemists to explore plant-derived alternatives.",
        options_json: null,
        correct_answer: "enzymes",
        explanation:
          "Paragraph 1 states that synthetic polymers such as polyethylene resist microbial 'enzymes'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q31: Some plant-based plastics like Bio-PET are made from sugarcane ______ yet do not biodegrade any faster than conventional bottles.",
        options_json: null,
        correct_answer: "ethanol",
        explanation:
          "Paragraph 2 explains that Bio-PET is made from sugarcane 'ethanol' but behaves identically to fossil-derived PET.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q32: Although PLA is compostable, placing it in ordinary recycling bins can ______ batches of standard PET.",
        options_json: null,
        correct_answer: "contaminate",
        explanation:
          "Paragraph 3 warns that PLA items tossed into standard recycling bins can 'contaminate' batches of conventional PET.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Summary Completion (ONE WORD ONLY from the passage) — Q33: Newer research uses bacteria to produce PHAs from waste streams such as captured ______ or forestry residues, avoiding competition for farmland.",
        options_json: null,
        correct_answer: "methane",
        explanation:
          "Paragraph 4 states that researchers are engineering bacteria to synthesise PHAs from wastewater, captured 'methane', or forestry residues.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 34: Why does the author say the term 'bioplastic' often causes confusion in Paragraph 2?",
        options_json: [
          "Consumers assume all plant-based plastics will safely biodegrade in nature.",
          "Chemists cannot agree on whether maize or sugarcane is cheaper.",
          "Bioplastics are always banned from industrial composting plants.",
          "Petrochemical plastics are actually made from agricultural waste.",
        ],
        correct_answer:
          "Consumers assume all plant-based plastics will safely biodegrade in nature.",
        explanation:
          "Paragraph 2 explains that 'bioplastic' conflates origin (bio-based) with end-of-life behaviour (biodegradability), as shown by non-biodegradable Bio-PET.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Question 35: What advantage do PHAs have over PLA according to the final paragraph?",
        options_json: [
          "PHAs are already much cheaper to manufacture than petroleum plastics.",
          "PHAs can break down naturally in ordinary soil and seawater without industrial heat.",
          "PHAs require large amounts of maize starch and synthetic fertilisers.",
          "PHAs can be mixed directly into standard PET recycling streams without sorting.",
        ],
        correct_answer:
          "PHAs can break down naturally in ordinary soil and seawater without industrial heat.",
        explanation:
          "Paragraph 4 states that unlike PLA (which needs >58°C industrial composting), PHAs 'biodegrade reliably in ambient soil and seawater'.",
        difficulty: "hard",
      },
    ],
  },
];
