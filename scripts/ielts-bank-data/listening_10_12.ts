import type { IeltsListeningPart } from "./types.ts";

export const LISTENING_10_12: IeltsListeningPart[] = [
  // =========================================================================
  // SET 10
  // =========================================================================
  {
    passage_group_id: "ielts-l-10-p1",
    passage_title: "Apartment Lease and Utilities Inquiry",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Agent: Good morning, Harborview Lettings, this is Clara speaking. How can I help you today?
Caller: Hi Clara. My name is Daniel Brooks. I'm calling about the two-bedroom flat on Elmwood Terrace that's listed on your website. Is it still available?
Agent: Let me check our system. Yes, Apartment 4B on Elmwood Terrace is still on the market. It's on the third floor, facing the courtyard rather than the main road, so it's remarkably quiet.
Caller: That sounds ideal. Could you confirm the monthly rent? The listing said 1,450 pounds, or was that before the recent update?
Agent: It was originally advertised at 1,450, but the landlord reduced it yesterday to 1,380 pounds per calendar month because he's keen to have someone move in before November.
Caller: Oh, 1,380 is even better. What about the security deposit?
Agent: We require five weeks' rent, which comes to 1,590 pounds, held in a government-approved protection scheme. You'll also need to provide a reference from your current employer and one from your previous landlord.
Caller: No problem. Now, I'm trying to budget for utilities. Which bills are included in the rent?
Agent: Water is included in the monthly rent, as is the building's communal cleaning fee. However, electricity, gas heating, and broadband are all the tenant's responsibility.
Caller: Got it. Is the heating electric or gas? I've had expensive electric storage heaters before.
Agent: It's a modern gas combi boiler, which was serviced in August, so running costs are quite reasonable. There's also a smart meter in the hallway cupboard so you can track daily usage.
Caller: That's reassuring. What about parking? I commute by car three days a week.
Agent: There isn't a private garage, I'm afraid, but residents can apply for a street permit through the local council. That costs 65 pounds a year, and there's usually plenty of space after six in the evening.
Caller: And is the flat furnished or unfurnished?
Agent: It's part-furnished. The kitchen has a fridge-freezer, washing machine, and dishwasher, and the living room includes a sofa and dining table. You'll need to bring your own beds and wardrobes, though.
Caller: Okay, that actually suits me because I already own a double bed. What's the minimum lease length?
Agent: The landlord prefers a twelve-month tenancy, with a six-month break clause if your circumstances change.
Caller: Could I book a viewing for this Thursday afternoon? Say around three o'clock?
Agent: Let me look at the diary. Three is already taken, unfortunately, but I have a slot at four fifteen if you can make that.
Caller: Four fifteen works fine. Where should I meet you?
Agent: Just outside the main blue entrance door on Elmwood Terrace. Look for the brass intercom panel. Could I take your mobile number in case I'm delayed in traffic?
Caller: Sure, it's 07700 900482.
Agent: Lovely. I'll send a confirmation text shortly, Daniel. See you Thursday at four fifteen.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The available apartment is Flat _____ on Elmwood Terrace.",
        options_json: null,
        correct_answer: "4B",
        explanation: "The agent states: 'Yes, Apartment 4B on Elmwood Terrace is still on the market.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The apartment overlooks the _____ instead of the street.",
        options_json: null,
        correct_answer: "courtyard",
        explanation: "The agent explains it is 'on the third floor, facing the courtyard rather than the main road'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The revised monthly rent is _____ pounds.",
        options_json: null,
        correct_answer: "1,380",
        explanation: "The agent clarifies that 'the landlord reduced it yesterday to 1,380 pounds per calendar month'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Along with an employer reference, the applicant needs one from a _____.",
        options_json: null,
        correct_answer: "previous landlord",
        explanation: "The agent says: 'provide a reference from your current employer and one from your previous landlord.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Which utility is covered by the monthly rent?",
        options_json: ["Electricity", "Water", "Broadband", "Gas heating"],
        correct_answer: "Water",
        explanation: "The agent confirms: 'Water is included in the monthly rent, as is the building's communal cleaning fee.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "A _____ inside the hallway cupboard allows tenants to monitor energy use.",
        options_json: null,
        correct_answer: "smart meter",
        explanation: "The agent notes: 'There's also a smart meter in the hallway cupboard so you can track daily usage.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "An annual council parking permit for residents costs _____ pounds.",
        options_json: null,
        correct_answer: "65",
        explanation: "The agent explains that a street permit 'costs 65 pounds a year'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What furniture will Daniel need to supply himself?",
        options_json: [
          "A sofa and dining table",
          "Kitchen white goods",
          "Beds and wardrobes",
          "Curtains and rugs",
        ],
        correct_answer: "Beds and wardrobes",
        explanation: "The agent says: 'You'll need to bring your own beds and wardrobes, though.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The viewing is scheduled for Thursday at _____.",
        options_json: null,
        correct_answer: "four fifteen",
        explanation: "The agent offers 'a slot at four fifteen', which Daniel accepts.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Daniel should wait by the _____ entrance door.",
        options_json: null,
        correct_answer: "blue",
        explanation: "The agent instructs: 'Just outside the main blue entrance door on Elmwood Terrace.'",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-10-p2",
    passage_title: "Science Museum Space Wing Audio Guide",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Welcome to the Meridian Science Museum's newly refurbished Space Wing. Before you begin exploring the galleries, please take a moment to check your audio handset. Press the green button to pause at any time, and use the dial on the side to adjust the volume.
We're starting here in the Launch Atrium, directly beneath the full-scale replica of the Vega-4 booster rocket. Notice the charred heat shield panels suspended to your left; those aren't replicas—they were recovered from an unmanned orbital test flight in 2018 and still show the scorch marks from atmospheric re-entry.
As you move clockwise into Gallery One, called Living in Orbit, you'll see how astronauts manage everyday routines in microgravity. On the central plinth is a sleep pod lined with acoustic foam, alongside a vacuum-sealed dining tray. Many visitors assume freeze-dried ice cream is standard fare on space stations, but in fact, crews rarely eat it because crumbs can float into sensitive ventilation filters. Instead, tortillas are favoured because they don't crumble.
Next, step through the curved archway into Gallery Two, Planetary Cartography. Here, a four-metre suspended globe projects real-time radar imagery of Mars and Venus. If you're visiting with children, there's an interactive rover console along the far wall where you can steer a model vehicle across simulated basalt terrain. Please note that the planetarium dome at the end of this corridor is closed for projector calibration until two o'clock this afternoon, though the three-thirty screening is going ahead as planned.
Finally, Gallery Three, Deep Space Observatories, houses a gold-coated mirror segment from an infrared telescope. Look closely at the hexagonal frame: the coating is thinner than a human hair, yet it reflects ninety-eight percent of incoming infrared light. Before you exit through the gift shop, don't miss the meteorite touchstone near the east staircase—it's an iron-nickel fragment that fell in Namibia centuries ago, and it's noticeably heavier than ordinary Earth rock of the same size.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Visitors should press the _____ button to pause the audio guide.",
        options_json: null,
        correct_answer: "green",
        explanation: "The guide says: 'Press the green button to pause at any time'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is authentic rather than a replica in the Launch Atrium?",
        options_json: [
          "The Vega-4 booster rocket",
          "The charred heat shield panels",
          "The launchpad gantry",
          "The astronaut flight suit",
        ],
        correct_answer: "The charred heat shield panels",
        explanation: "The guide explains: 'Notice the charred heat shield panels suspended to your left; those aren't replicas'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The heat shield panels were retrieved from a test flight in _____.",
        options_json: null,
        correct_answer: "2018",
        explanation: "The guide states they 'were recovered from an unmanned orbital test flight in 2018'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why do astronauts prefer tortillas over freeze-dried ice cream?",
        options_json: [
          "Tortillas provide more calories per gram",
          "Ice cream melts too quickly in warm cabins",
          "Tortillas do not produce floating crumbs",
          "Ice cream requires complex refrigeration",
        ],
        correct_answer: "Tortillas do not produce floating crumbs",
        explanation: "The guide notes that 'crumbs can float into sensitive ventilation filters. Instead, tortillas are favoured because they don't crumble.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the gallery to its main feature: Gallery One (Living in Orbit)",
        options_json: [
          "Acoustic-foam sleep pod",
          "Four-metre suspended globe",
          "Gold-coated mirror segment",
          "Vega-4 booster replica",
        ],
        correct_answer: "Acoustic-foam sleep pod",
        explanation: "In Gallery One, 'On the central plinth is a sleep pod lined with acoustic foam'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the gallery to its main feature: Gallery Two (Planetary Cartography)",
        options_json: [
          "Acoustic-foam sleep pod",
          "Four-metre suspended globe",
          "Gold-coated mirror segment",
          "Vega-4 booster replica",
        ],
        correct_answer: "Four-metre suspended globe",
        explanation: "In Gallery Two, 'a four-metre suspended globe projects real-time radar imagery of Mars and Venus.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the gallery to its main feature: Gallery Three (Deep Space Observatories)",
        options_json: [
          "Acoustic-foam sleep pod",
          "Four-metre suspended globe",
          "Gold-coated mirror segment",
          "Vega-4 booster replica",
        ],
        correct_answer: "Gold-coated mirror segment",
        explanation: "Gallery Three 'houses a gold-coated mirror segment from an infrared telescope.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The interactive console lets visitors drive a rover across simulated _____ terrain.",
        options_json: null,
        correct_answer: "basalt",
        explanation: "The guide mentions 'an interactive rover console... where you can steer a model vehicle across simulated basalt terrain.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is the current status of the planetarium dome?",
        options_json: [
          "It is permanently closed for refurbishment",
          "It is closed until 2:00 p.m. for calibration",
          "All afternoon screenings have been cancelled",
          "It is open only to school groups today",
        ],
        correct_answer: "It is closed until 2:00 p.m. for calibration",
        explanation: "The guide announces it 'is closed for projector calibration until two o'clock this afternoon'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Near the east staircase, visitors can touch an _____ meteorite from Namibia.",
        options_json: null,
        correct_answer: "iron-nickel",
        explanation: "The guide says: 'it's an iron-nickel fragment that fell in Namibia centuries ago'.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-10-p3",
    passage_title: "Marine Biology Students Planning Tidepool Survey",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Liam: Maya, have you finished checking the tide tables for Saturday's fieldwork at St. Ives Cove?
Maya: Yes, I have. Low tide is at ten forty-five in the morning, which means we should aim to arrive by nine fifteen so we can set up our transect lines before the lower rock pools start refilling.
Liam: Good thinking. Dr. Patel said we need at least ninety minutes of uninterrupted sampling. Are we still using the one-metre square quadrats?
Maya: Actually, she emailed last night to say the one-metre frames are too awkward on the steep basalt ledges. She's lent us four half-metre quadrats instead, which will fit into the crevices much better.
Liam: That makes sense. What about the species checklist? Last year's cohort focused on barnacles and limpets, didn't they?
Maya: They did, and their data on limpet density was really thorough. But Dr. Patel wants us to compare upper-shore and lower-shore crab populations, plus record any invasive Pacific oysters we spot.
Liam: Right, so we'll need callipers to measure carapace width, and waterproof clipboards. Do you have the refractometer for salinity readings?
Maya: I picked it up from the lab this morning, along with spare distilled water to calibrate it between pools. Oh, and Liam, remember we shouldn't use plastic specimen jars to take anything back to the lab—our permit only covers non-destructive observation and photography.
Liam: Good catch, I'll leave the jars behind. How should we divide the zones?
Maya: I thought I'd take the splash zone and upper shore, since I'm wearing the high-grip neoprene boots, and you could cover the mid-shore pools. Then we'll team up for the lower shore right at dead low water because the kelp makes those rocks treacherous.
Liam: Agreed. Safety first. Should we also log water temperature in each pool?
Maya: Definitely. Shallow upper pools warm up fast in direct sun, which might explain why fewer juvenile crabs stay there. We'll enter everything into the shared spreadsheet on Sunday evening before Monday's seminar.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Low tide on Saturday occurs at _____ in the morning.",
        options_json: null,
        correct_answer: "ten forty-five",
        explanation: "Maya states: 'Low tide is at ten forty-five in the morning'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why did Dr. Patel switch the students to half-metre quadrats?",
        options_json: [
          "The larger frames were damaged in storage",
          "Smaller frames fit better on steep rock ledges",
          "The university ran out of one-metre frames",
          "Half-metre frames are quicker to photograph",
        ],
        correct_answer: "Smaller frames fit better on steep rock ledges",
        explanation: "Maya explains that 'the one-metre frames are too awkward on the steep basalt ledges' and half-metre ones 'fit into the crevices much better.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Which organisms are the students primarily targeting in their survey?",
        options_json: [
          "Barnacles and limpets",
          "Kelp and sea anemones",
          "Crabs and invasive Pacific oysters",
          "Mussels and starfish",
        ],
        correct_answer: "Crabs and invasive Pacific oysters",
        explanation: "Maya says: 'Dr. Patel wants us to compare upper-shore and lower-shore crab populations, plus record any invasive Pacific oysters'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The students will measure crab shell width using _____.",
        options_json: null,
        correct_answer: "callipers",
        explanation: "Liam says: 'so we'll need callipers to measure carapace width'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Maya collected _____ to calibrate the refractometer between pools.",
        options_json: null,
        correct_answer: "distilled water",
        explanation: "Maya says she picked up 'spare distilled water to calibrate it between pools.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why must Liam leave the plastic specimen jars behind?",
        options_json: [
          "They are too heavy to carry across the rocks",
          "Their permit prohibits removing organisms",
          "The lab has no space to store live specimens",
          "Plastic containers contaminate salinity readings",
        ],
        correct_answer: "Their permit prohibits removing organisms",
        explanation: "Maya warns that 'our permit only covers non-destructive observation and photography.'",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Who is assigned to survey the splash zone and upper shore?",
        options_json: ["Maya only", "Liam only", "Both Maya and Liam", "Dr. Patel"],
        correct_answer: "Maya only",
        explanation: "Maya says: 'I thought I'd take the splash zone and upper shore'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Who is assigned to survey the mid-shore pools?",
        options_json: ["Maya only", "Liam only", "Both Maya and Liam", "Dr. Patel"],
        correct_answer: "Liam only",
        explanation: "Maya suggests to Liam: 'and you could cover the mid-shore pools.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Who will survey the lower shore at dead low water?",
        options_json: ["Maya only", "Liam only", "Both Maya and Liam", "Dr. Patel"],
        correct_answer: "Both Maya and Liam",
        explanation: "Maya proposes: 'Then we'll team up for the lower shore right at dead low water'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The students will upload their data to the shared spreadsheet on _____.",
        options_json: null,
        correct_answer: "Sunday evening",
        explanation: "Maya concludes: 'We'll enter everything into the shared spreadsheet on Sunday evening'.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-10-p4",
    passage_title: "Lecture on Urban Acoustic Design and Soundscapes",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Good afternoon, everyone. Today we're examining urban acoustic design—specifically, how planners are shifting from merely blocking unwanted noise to actively curating city soundscapes.
For most of the twentieth century, municipal policy treated sound purely as a pollutant. Engineers measured decibel levels along highways and erected concrete barriers to deflect traffic roar. While barriers reduce overall volume, they often create sterile, echo-prone corridors and do little to improve how residents actually feel in a public square.
In the late 1960s, Canadian composer R. Murray Schafer coined the term "soundscape" to describe the total acoustic environment perceived by humans. Crucially, acoustic researchers distinguish between sound level—an objective physical measurement—and soundscape quality, which is subjective and shaped by context. For example, a fountain generating sixty-five decibels of splashing water is usually rated as pleasant, whereas a diesel generator at the exact same volume triggers annoyance and stress.
Modern acoustic architects use a technique called auditory masking. Rather than trying to achieve total silence—which is virtually impossible in dense cities—they introduce natural sounds, such as rustling foliage or cascading water, to draw attention away from mechanical hums. A landmark study in Sheffield's Peace Gardens demonstrated that strategically placed water features reduced listeners' perception of nearby bus traffic by nearly thirty percent, even though actual decibel readings barely changed.
Material selection also plays a decisive role. Smooth glass facades and asphalt streets reflect high-frequency sounds, causing clatter and fatigue. By contrast, porous paving blocks, vertical moss walls, and timber pergolas absorb harsh reflections and shorten reverberation time.
Finally, urban planners are beginning to map "tranquil zones" using smartphone crowd-sensing apps. Citizens record brief audio clips and tag their emotional response, allowing municipalities to identify pocket parks, waterfront walkways, and quiet residential courtyards that deserve formal acoustic protection. In cities like Copenhagen and Singapore, these community sound maps already guide where new benches and street trees are installed. As cities densify, designing for the ear is becoming just as vital as designing for the eye.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Historically, city authorities treated urban sound strictly as a _____.",
        options_json: null,
        correct_answer: "pollutant",
        explanation: "The lecturer states: 'For most of the twentieth century, municipal policy treated sound purely as a pollutant.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What drawback of concrete highway barriers does the lecturer mention?",
        options_json: [
          "They are prohibitively expensive to maintain",
          "They create echo-prone spaces without improving comfort",
          "They fail to lower objective decibel measurements",
          "They block natural sunlight from nearby pavements",
        ],
        correct_answer: "They create echo-prone spaces without improving comfort",
        explanation: "The lecturer notes barriers 'create sterile, echo-prone corridors and do little to improve how residents actually feel'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The term 'soundscape' was introduced in the late 1960s by composer R. _____.",
        options_json: null,
        correct_answer: "Murray Schafer",
        explanation: "The lecturer says: 'Canadian composer R. Murray Schafer coined the term \"soundscape\"'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why does the lecturer compare a fountain and a diesel generator at 65 decibels?",
        options_json: [
          "To show that water features are louder than expected",
          "To prove that decibel meters are unreliable outdoors",
          "To illustrate that perceived quality depends on context",
          "To argue that industrial noise is easier to mask",
        ],
        correct_answer: "To illustrate that perceived quality depends on context",
        explanation: "The lecturer contrasts objective sound level with subjective soundscape quality 'shaped by context', using the 65-decibel fountain vs. generator.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Introducing natural sounds to distract from mechanical noise is called _____.",
        options_json: null,
        correct_answer: "auditory masking",
        explanation: "The lecturer explains: 'Modern acoustic architects use a technique called auditory masking.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In Sheffield's Peace Gardens, water features lowered perceived bus noise by almost _____.",
        options_json: null,
        correct_answer: "thirty percent",
        explanation: "The lecturer cites that water features 'reduced listeners' perception of nearby bus traffic by nearly thirty percent'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What acoustic problem is associated with smooth glass facades and asphalt?",
        options_json: [
          "They amplify low-frequency vibrations",
          "They reflect high-frequency sounds",
          "They trap moisture and distort speech",
          "They deteriorate rapidly under sound pressure",
        ],
        correct_answer: "They reflect high-frequency sounds",
        explanation: "The lecturer states: 'Smooth glass facades and asphalt streets reflect high-frequency sounds, causing clatter and fatigue.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Vertical moss walls and timber pergolas help shorten _____.",
        options_json: null,
        correct_answer: "reverberation time",
        explanation: "The lecturer notes these materials 'absorb harsh reflections and shorten reverberation time.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Planners identify 'tranquil zones' using _____ apps.",
        options_json: null,
        correct_answer: "crowd-sensing",
        explanation: "The lecturer mentions mapping tranquil zones 'using smartphone crowd-sensing apps.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What do citizens record in the smartphone acoustic mapping projects?",
        options_json: [
          "Traffic counts and vehicle speeds",
          "Short audio clips and emotional tags",
          "Hourly decibel averages at home",
          "Complaints about night-time construction",
        ],
        correct_answer: "Short audio clips and emotional tags",
        explanation: "The lecturer explains: 'Citizens record brief audio clips and tag their emotional response'.",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 11
  // =========================================================================
  {
    passage_group_id: "ielts-l-11-p1",
    passage_title: "Language Exchange Club Registration",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Coordinator: Hello, Polyglot Corner Language Exchange! My name is Tariq. Are you calling to sign up for our autumn term?
Caller: Hi Tariq, yes please. My name is Hannah Lindqvist. I saw your poster at the central library and wanted to join the Wednesday evening sessions.
Coordinator: Wonderful! Let me get your details into our registration form. Could you spell your surname for me, Hannah?
Caller: Sure, it's L-I-N-D-Q-U-I-S-T.
Coordinator: Got it. And what's your email address?
Caller: It's hannah.lind@fastmail.org.
Coordinator: Thanks. Now, how does our exchange work for you—which language are you offering as a native or fluent speaker, and which one are you hoping to practise?
Caller: I'm a native Swedish speaker, and I'm also completely fluent in English, so I can help with either. What I really want to improve is my Spanish—I'm at a lower-intermediate level right now.
Coordinator: That's great, we actually have several Spanish speakers looking for English conversation partners. Our Wednesday sessions run from six thirty to eight thirty p.m. at the Maple Street Community Centre, in Room 12 on the second floor.
Caller: Wait, the poster at the library said Thursday evenings, didn't it?
Coordinator: Oh, that was our summer schedule! We moved the main European languages group to Wednesdays starting this October, while Thursdays are now reserved for East Asian languages.
Caller: Good thing I called to check! Is there a membership fee?
Coordinator: Yes, there's a small termly fee of 25 pounds to cover room hire and tea or coffee. If you're a full-time student, it's reduced to 18 pounds with a valid student card.
Caller: I'm working full-time, so the standard 25 pounds applies. Can I pay by bank transfer?
Coordinator: We actually prefer cash on your first night, or you can pay by card at the reception desk when you arrive.
Caller: Card at reception sounds easiest. Do I need to bring any textbooks or notebooks?
Coordinator: No textbooks needed—we provide conversation prompt cards every week. Just bring a pen if you like jotting down new vocabulary. Also, we pair people up for forty-five minutes speaking one language, then switch for the second forty-five minutes.
Caller: That sounds very well structured. Are there any social events outside the weekly meetings?
Coordinator: Yes, on the last Saturday of each month we host an international film night with subtitles, followed by a casual discussion at a nearby cafe.
Caller: Count me in! I'll see you next Wednesday at six thirty.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The caller's surname is Hannah _____.",
        options_json: null,
        correct_answer: "Lindqvist",
        explanation: "The caller gives her name as 'Hannah Lindqvist' and spells out L-I-N-D-Q-U-I-S-T.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Hannah wants to practise speaking _____ at a lower-intermediate level.",
        options_json: null,
        correct_answer: "Spanish",
        explanation: "Hannah says: 'What I really want to improve is my Spanish—I'm at a lower-intermediate level'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Wednesday sessions take place at the _____ Community Centre.",
        options_json: null,
        correct_answer: "Maple Street",
        explanation: "Tariq specifies 'at the Maple Street Community Centre, in Room 12 on the second floor.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The club meets in Room _____ on the second floor.",
        options_json: null,
        correct_answer: "12",
        explanation: "Tariq says the sessions are 'in Room 12 on the second floor.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why did the schedule change from Thursday to Wednesday?",
        options_json: [
          "The community centre closed on Thursdays",
          "Thursdays are now dedicated to East Asian languages",
          "Most Spanish tutors preferred Wednesdays",
          "The library poster contained a printing error",
        ],
        correct_answer: "Thursdays are now dedicated to East Asian languages",
        explanation: "Tariq explains: 'We moved the main European languages group to Wednesdays... while Thursdays are now reserved for East Asian languages.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The standard termly membership fee is _____ pounds.",
        options_json: null,
        correct_answer: "25",
        explanation: "Tariq says: 'there's a small termly fee of 25 pounds to cover room hire and tea or coffee.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How will Hannah pay her membership fee?",
        options_json: [
          "By bank transfer before Wednesday",
          "In cash to Tariq directly",
          "By card at the reception desk",
          "Through the library website",
        ],
        correct_answer: "By card at the reception desk",
        explanation: "Tariq suggests paying 'by card at the reception desk when you arrive', and Hannah replies 'Card at reception sounds easiest.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The club supplies weekly _____ so no textbooks are required.",
        options_json: null,
        correct_answer: "prompt cards",
        explanation: "Tariq notes: 'we provide conversation prompt cards every week.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Each language is spoken for _____ minutes before partners switch.",
        options_json: null,
        correct_answer: "forty-five",
        explanation: "Tariq explains: 'we pair people up for forty-five minutes speaking one language, then switch'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "On the last Saturday of each month, the club holds an international _____.",
        options_json: null,
        correct_answer: "film night",
        explanation: "Tariq says: 'on the last Saturday of each month we host an international film night with subtitles'.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-11-p2",
    passage_title: "Historic Castle Grounds Tour Orientation",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Good morning, everyone, and welcome to Ravenscroft Castle. I'm Eleanor, the head grounds keeper, and before you head off on the self-guided trail, I'd like to give you a quick orientation of the estate.
We're standing in the Outer Bailey, just beside the ticket kiosk. Please note that while the main stone keep is open until five o'clock, the wooden walkway along the north rampart is closed today because our stonemasons are repointing the medieval mortar. You can still get panoramic views of the valley from the south watchtower, which has a freshly installed brass telescope at the top.
If you follow the gravel path eastwards, you'll enter the Walled Kitchen Garden. In the sixteenth century, this plot supplied herbs and winter vegetables for the castle garrison. Today, our volunteers grow heritage apple varieties—over forty types—trained along the red-brick walls. Right in the centre is the restored Victorian glasshouse, where we're currently displaying botanical illustrations painted by a former lady of the manor in 1894.
Beyond the garden gate lies the Deer Park. A quick word of caution: the fallow deer are wild animals, so please keep at least twenty metres away and do not feed them, even though they may approach the footpath. Dogs are welcome on the estate, provided they remain on a short lead at all times.
For those interested in refreshments, the Stableyard Cafe is located behind the old carriage house. They serve hot soup, toasted sandwiches, and scones until four p.m., and there are sheltered picnic benches in the orchard if you brought your own lunch. Drinking water refill stations are positioned beside the main courtyard arch and near the orchard gate. Finally, if you need accessible step-free routes, please pick up a blue-coded map from the kiosk; the woodland loop has steep stone steps and exposed tree roots, whereas the lakeside promenade is completely paved and level, with resting benches every hundred metres. Please enjoy your visit, and feel free to ask any steward in a green jacket if you lose your bearings.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The north rampart walkway is closed while stonemasons repair the medieval _____.",
        options_json: null,
        correct_answer: "mortar",
        explanation: "Eleanor explains the walkway is closed 'because our stonemasons are repointing the medieval mortar.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Visitors can use a new brass _____ at the top of the south watchtower.",
        options_json: null,
        correct_answer: "telescope",
        explanation: "Eleanor mentions 'the south watchtower, which has a freshly installed brass telescope at the top.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is currently grown along the walls of the Walled Kitchen Garden?",
        options_json: [
          "Sixteenth-century medicinal herbs",
          "Over forty heritage apple varieties",
          "Rare tropical orchids",
          "Traditional winter root vegetables",
        ],
        correct_answer: "Over forty heritage apple varieties",
        explanation: "Eleanor says: 'Today, our volunteers grow heritage apple varieties—over forty types—trained along the red-brick walls.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The Victorian glasshouse exhibits botanical illustrations dated _____.",
        options_json: null,
        correct_answer: "1894",
        explanation: "Eleanor notes the illustrations were 'painted by a former lady of the manor in 1894.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Visitors must stay at least _____ metres away from the fallow deer.",
        options_json: null,
        correct_answer: "twenty",
        explanation: "Eleanor warns: 'please keep at least twenty metres away and do not feed them'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What is the rule regarding dogs on the castle grounds?",
        options_json: [
          "Dogs are prohibited inside the Deer Park",
          "Only assistance dogs may enter the estate",
          "Dogs must be kept on a short lead everywhere",
          "Dogs may run off-lead in the orchard area",
        ],
        correct_answer: "Dogs must be kept on a short lead everywhere",
        explanation: "Eleanor states: 'Dogs are welcome on the estate, provided they remain on a short lead at all times.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the estate area to its description: Outer Bailey",
        options_json: [
          "Location of the ticket kiosk",
          "Home to the Victorian glasshouse",
          "Behind the old carriage house",
          "Paved and level accessible route",
        ],
        correct_answer: "Location of the ticket kiosk",
        explanation: "Eleanor says: 'We're standing in the Outer Bailey, just beside the ticket kiosk.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the estate area to its description: Stableyard Cafe",
        options_json: [
          "Location of the ticket kiosk",
          "Home to the Victorian glasshouse",
          "Behind the old carriage house",
          "Paved and level accessible route",
        ],
        correct_answer: "Behind the old carriage house",
        explanation: "Eleanor says: 'the Stableyard Cafe is located behind the old carriage house.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the estate area to its description: Lakeside promenade",
        options_json: [
          "Location of the ticket kiosk",
          "Home to the Victorian glasshouse",
          "Behind the old carriage house",
          "Paved and level accessible route",
        ],
        correct_answer: "Paved and level accessible route",
        explanation: "Eleanor concludes: 'whereas the lakeside promenade is completely paved and level.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Step-free routes are marked on a _____ map available at the kiosk.",
        options_json: null,
        correct_answer: "blue-coded",
        explanation: "Eleanor advises: 'please pick up a blue-coded map from the kiosk'.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-11-p3",
    passage_title: "Economics Tutorial on Microfinance Impact Studies",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Tutor: Come in, Sofia and Ben. Have you had a chance to compare the two empirical papers on rural microfinance for this week's seminar?
Sofia: Yes, Dr. Chen. I focused on the 2015 randomised controlled trial in Morocco, while Ben looked at the longitudinal study from Bangladesh. Honestly, I was surprised by how modest the income gains were in the Moroccan trial.
Ben: Same here, Sofia. Early microfinance advocates claimed small loans would rapidly lift households out of poverty, yet the Morocco data showed almost no rise in average household consumption after two years.
Tutor: Why do you think that happened? Look closely at how borrowers actually used the credit.
Sofia: Well, many households didn't launch new enterprises—they used the loans to smooth seasonal cash flow or pay off informal moneylenders who charged exorbitant interest. That's still beneficial, of course, because it reduces vulnerability, even if it doesn't show up as higher profit.
Tutor: Exactly. Now Ben, what stood out in the Bangladesh study?
Ben: The methodology was very different. Instead of a short-term randomised trial, they tracked the same three thousand villages over twelve years. They found that women's participation in microcredit led to higher school enrolment for daughters, though business expansion was mostly concentrated among borrowers who already owned some land.
Sofia: That connects to a critique I read: rigid weekly repayment schedules. When borrowers have to start repaying a loan just seven days after receiving it, they avoid riskier, higher-return investments—like buying a dairy cow or planting fruit trees—and stick to quick-turnover petty trading.
Tutor: Spot on. Researchers call that "risk aversion induced by inflexible contracts." For your joint presentation next Tuesday, I'd like you to avoid simply summarising both papers. Instead, evaluate why the two studies reached different conclusions about long-term asset accumulation.
Ben: Should we include a slide on digital mobile-money microloans, or keep it strictly to traditional group lending?
Tutor: Keep the core comparison on traditional group lending, since that's what both datasets measure, though you can mention mobile credit briefly in your conclusion as an area for future research.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "What surprised Sofia about the 2015 Morocco microfinance trial?",
        options_json: [
          "The high rate of loan defaults among farmers",
          "The minimal increase in average household consumption",
          "The refusal of local banks to participate",
          "The rapid expansion of rural manufacturing",
        ],
        correct_answer: "The minimal increase in average household consumption",
        explanation: "Sofia is surprised by 'how modest the income gains were', and Ben adds it 'showed almost no rise in average household consumption'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Many Moroccan borrowers used microloans to repay informal _____.",
        options_json: null,
        correct_answer: "moneylenders",
        explanation: "Sofia explains they used loans to 'pay off informal moneylenders who charged exorbitant interest.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The Bangladesh study monitored three thousand villages across _____ years.",
        options_json: null,
        correct_answer: "twelve",
        explanation: "Ben states: 'they tracked the same three thousand villages over twelve years.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "In the Bangladesh study, who benefited most from business expansion?",
        options_json: [
          "Unmarried young men in coastal towns",
          "Borrowers who already possessed some land",
          "Families with no prior access to schooling",
          "Artisans selling goods in urban markets",
        ],
        correct_answer: "Borrowers who already possessed some land",
        explanation: "Ben notes that 'business expansion was mostly concentrated among borrowers who already owned some land.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Women's access to microcredit in Bangladesh was linked to greater school _____ for girls.",
        options_json: null,
        correct_answer: "enrolment",
        explanation: "Ben reports: 'women's participation in microcredit led to higher school enrolment for daughters'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How do weekly repayment schedules affect borrower behaviour, according to Sofia?",
        options_json: [
          "They encourage borrowers to take out multiple loans",
          "They deter borrowers from higher-return, longer-term investments",
          "They force borrowers to sell off existing livestock",
          "They improve group solidarity among neighbours",
        ],
        correct_answer: "They deter borrowers from higher-return, longer-term investments",
        explanation: "Sofia says when repayments start in seven days, borrowers 'avoid riskier, higher-return investments... and stick to quick-turnover petty trading.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Dr. Chen refers to this cautious behaviour as _____ induced by inflexible contracts.",
        options_json: null,
        correct_answer: "risk aversion",
        explanation: "The tutor says: 'Researchers call that \"risk aversion induced by inflexible contracts.\"'",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Match the aspect of the presentation to Dr. Chen's instruction: Summary of both papers",
        options_json: [
          "Avoid making this the main focus",
          "Use as the central comparative analysis",
          "Mention briefly only in the conclusion",
          "Omit completely from the slides",
        ],
        correct_answer: "Avoid making this the main focus",
        explanation: "Dr. Chen instructs: 'I'd like you to avoid simply summarising both papers.'",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Match the aspect of the presentation to Dr. Chen's instruction: Traditional group lending datasets",
        options_json: [
          "Avoid making this the main focus",
          "Use as the central comparative analysis",
          "Mention briefly only in the conclusion",
          "Omit completely from the slides",
        ],
        correct_answer: "Use as the central comparative analysis",
        explanation: "Dr. Chen advises: 'Keep the core comparison on traditional group lending, since that's what both datasets measure'.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Match the aspect of the presentation to Dr. Chen's instruction: Digital mobile-money microloans",
        options_json: [
          "Avoid making this the main focus",
          "Use as the central comparative analysis",
          "Mention briefly only in the conclusion",
          "Omit completely from the slides",
        ],
        correct_answer: "Mention briefly only in the conclusion",
        explanation: "Dr. Chen says: 'you can mention mobile credit briefly in your conclusion as an area for future research.'",
        difficulty: "hard",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-11-p4",
    passage_title: "Lecture on Fungal Mycelium in Packaging Materials",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `In today's materials science lecture, we're turning to a biological alternative to expanded polystyrene—commonly known as Styrofoam—namely, fungal mycelium composites.
Every year, millions of tonnes of petroleum-based foam are discarded after a single use in protective shipping. Because polystyrene is non-biodegradable and bulky to transport for recycling, most of it ends up in landfill or fragments into microplastics. Mycelium—the vegetative root-like network of microscopic threads called hyphae that fungi grow underground—offers a remarkably circular substitute.
Here is how industrial fabrication works. Manufacturers take agricultural by-products that would otherwise be burned or composted, such as hemp hurds, rice husks, or sawdust. These lignocellulosic wastes are pasteurised to eliminate competing microbes and then inoculated with fungal spores. Over five to seven days in darkness at room temperature, the mycelium secretes enzymes that partially digest the plant fibres and bind them into a dense, sponge-like matrix inside custom moulds.
Once the composite reaches the desired density, it is placed in a low-temperature convection oven at around seventy degrees Celsius. This heat-curing step deactivates the fungus so it cannot sprout mushrooms during shipping, while driving out residual moisture. The resulting material is lightweight, water-resistant, and possesses impressive compressive strength—comparable to standard polystyrene foam used for electronics packaging.
Unlike synthetic foams, mycelium packaging can be broken up and added to a garden compost heap, where soil bacteria decompose it within roughly forty-five days. Moreover, because it is grown rather than synthesised in high-pressure chemical reactors, its embodied carbon footprint is a fraction of conventional plastics.
Of course, commercial scaling still faces hurdles. Growth cycles of nearly a week are far slower than injection moulding, which takes seconds. Maintaining stable humidity during cultivation is also critical; minor fluctuations can cause uneven density or surface cracking. In addition, manufacturers must sterilise growth chambers thoroughly between batches to prevent airborne mould contamination. Nevertheless, major furniture and electronics firms have begun adopting mycelium corner-protectors, signalling that bio-fabrication is moving from laboratory curiosity to mainstream logistics.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Mycelium consists of microscopic fungal threads known as _____.",
        options_json: null,
        correct_answer: "hyphae",
        explanation: "The lecturer defines mycelium as 'the vegetative root-like network of microscopic threads called hyphae'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why are agricultural wastes pasteurised before adding fungal spores?",
        options_json: [
          "To soften the plant fibres for faster moulding",
          "To remove rival microorganisms",
          "To increase the moisture content of the husks",
          "To bleach the fibres to a uniform colour",
        ],
        correct_answer: "To remove rival microorganisms",
        explanation: "The lecturer states: 'These lignocellulosic wastes are pasteurised to eliminate competing microbes'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The inoculated mixture grows inside custom moulds for five to _____ days.",
        options_json: null,
        correct_answer: "seven",
        explanation: "The lecturer explains: 'Over five to seven days in darkness at room temperature, the mycelium secretes enzymes'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What is the primary purpose of heat-curing the composite at 70°C?",
        options_json: [
          "To melt the plant lignin into a waterproof glaze",
          "To sterilise the outer surface for food contact",
          "To halt fungal growth and remove remaining moisture",
          "To expand the foam to twice its original volume",
        ],
        correct_answer: "To halt fungal growth and remove remaining moisture",
        explanation: "The lecturer says: 'This heat-curing step deactivates the fungus so it cannot sprout mushrooms during shipping, while driving out residual moisture.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Mycelium composites have a _____ strength similar to standard polystyrene foam.",
        options_json: null,
        correct_answer: "compressive",
        explanation: "The lecturer notes it 'possesses impressive compressive strength—comparable to standard polystyrene foam'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In a garden compost heap, mycelium packaging breaks down in approximately _____ days.",
        options_json: null,
        correct_answer: "forty-five",
        explanation: "The lecturer states that 'soil bacteria decompose it within roughly forty-five days.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why is mycelium's carbon footprint much lower than conventional plastics?",
        options_json: [
          "It is grown biologically rather than produced in high-pressure reactors",
          "It can be transported without any protective outer wrapping",
          "It absorbs carbon dioxide from the atmosphere after curing",
          "It is recycled infinitely without losing structural integrity",
        ],
        correct_answer: "It is grown biologically rather than produced in high-pressure reactors",
        explanation: "The lecturer explains: 'because it is grown rather than synthesised in high-pressure chemical reactors, its embodied carbon footprint is a fraction of conventional plastics.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "One commercial barrier is that biological growth is much slower than _____.",
        options_json: null,
        correct_answer: "injection moulding",
        explanation: "The lecturer contrasts growth cycles of a week with 'injection moulding, which takes seconds.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Uncontrolled _____ during cultivation can lead to inconsistent material density.",
        options_json: null,
        correct_answer: "humidity",
        explanation: "The lecturer warns: 'Maintaining stable humidity during cultivation is also critical; minor fluctuations can cause uneven density'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Which companies are currently adopting mycelium corner-protectors?",
        options_json: [
          "Pharmaceutical and cold-chain food suppliers",
          "Major furniture and electronics businesses",
          "Automotive parts manufacturers",
          "Boutique cosmetics retailers",
        ],
        correct_answer: "Major furniture and electronics businesses",
        explanation: "The lecturer concludes: 'major furniture and electronics firms have begun adopting mycelium corner-protectors'.",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 12
  // =========================================================================
  {
    passage_group_id: "ielts-l-12-p1",
    passage_title: "Catering Order for University Conference",
    part_number: 1,
    difficulty: "easy",
    transcript_text: `Caterer: Good afternoon, Willowbrook Catering, Sam speaking. How can I help you?
Organiser: Hi Sam. I'm Priya Nair from the university's Economics Department. We're hosting a one-day symposium on Friday the fourteenth of November and need to arrange catering for our delegates.
Caterer: Certainly, Priya. Roughly how many guests are you expecting?
Organiser: We've had ninety-five people register so far, though we'd like to cater for one hundred and ten in case of late sign-ups.
Caterer: One hundred and ten—got it. Which campus building is the event in?
Organiser: The Chadwick Pavilion, specifically in the ground-floor foyer outside the main lecture theatre.
Caterer: Lovely, we know Chadwick Pavilion well—there's convenient loading access at the rear. Now, what kind of service are you looking for?
Organiser: We'd like three things: morning coffee with pastries at nine thirty, a working buffet lunch at twelve forty-five, and afternoon tea with fruit at three fifteen.
Caterer: For the buffet lunch, our Standard Conference Package is 19 pounds per person, which includes assorted artisan sandwiches, two seasonal salads, and savoury tarts. Or there's the Hot Bowl Menu at 24 pounds per head.
Organiser: Our budget is tight this semester, so let's go with the Standard Conference Package at 19 pounds.
Caterer: No problem. Do you have any dietary requirements we should prepare separately?
Organiser: Yes, we have eight vegetarian delegates, four vegans, and three guests who require strictly gluten-free meals. Also, could we make sure the entire buffet is completely nut-free? One of our keynote speakers has a severe allergy.
Caterer: Absolutely, our kitchen has a dedicated nut-free prep zone, and we'll label every platter clearly with allergen cards. What about beverages with lunch? Would you like bottled still and sparkling water, or pitchers of tap water with mint and lemon?
Organiser: Pitchers with mint and lemon, please—we're trying to cut down on single-use plastic.
Caterer: Great choice. We'll also bring biodegradable bamboo napkins and ceramic mugs rather than paper cups. Lastly, how would you like to settle the invoice?
Organiser: The university finance office will pay by purchase order. I'll email you the reference code PO-4489 this afternoon.
Caterer: Perfect. I'll send over the formal quote and allergen checklist within the hour.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The university symposium will be held on Friday the fourteenth of _____.",
        options_json: null,
        correct_answer: "November",
        explanation: "Priya states: 'We're hosting a one-day symposium on Friday the fourteenth of November'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Priya asks for catering to cover one hundred and _____ delegates.",
        options_json: null,
        correct_answer: "ten",
        explanation: "Priya says: 'we'd like to cater for one hundred and ten in case of late sign-ups.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Food will be served in the ground-floor _____ of the Chadwick Pavilion.",
        options_json: null,
        correct_answer: "foyer",
        explanation: "Priya specifies: 'in the ground-floor foyer outside the main lecture theatre.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The working buffet lunch is scheduled for _____.",
        options_json: null,
        correct_answer: "twelve forty-five",
        explanation: "Priya requests 'a working buffet lunch at twelve forty-five'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Which lunch option does Priya choose?",
        options_json: [
          "The Hot Bowl Menu at 24 pounds per person",
          "The Standard Conference Package at 19 pounds per person",
          "A custom three-course seated meal",
          "Sandwiches and soup only without salads",
        ],
        correct_answer: "The Standard Conference Package at 19 pounds per person",
        explanation: "Priya says: 'Our budget is tight this semester, so let's go with the Standard Conference Package at 19 pounds.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "There are _____ guests who need strictly gluten-free meals.",
        options_json: null,
        correct_answer: "three",
        explanation: "Priya lists 'three guests who require strictly gluten-free meals.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why must the entire buffet be nut-free?",
        options_json: [
          "University catering policy bans all nuts",
          "A keynote speaker has a severe nut allergy",
          "The caterer's kitchen cannot process nuts",
          "Several student volunteers requested it",
        ],
        correct_answer: "A keynote speaker has a severe nut allergy",
        explanation: "Priya explains: 'One of our keynote speakers has a severe allergy.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Instead of bottled water, Priya orders pitchers with _____ and lemon.",
        options_json: null,
        correct_answer: "mint",
        explanation: "Priya chooses 'Pitchers with mint and lemon, please—we're trying to cut down on single-use plastic.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The caterer will supply ceramic mugs and biodegradable _____ napkins.",
        options_json: null,
        correct_answer: "bamboo",
        explanation: "Sam mentions: 'We'll also bring biodegradable bamboo napkins and ceramic mugs'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The purchase order reference code is _____.",
        options_json: null,
        correct_answer: "PO-4489",
        explanation: "Priya says: 'I'll email you the reference code PO-4489 this afternoon.'",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-12-p2",
    passage_title: "City Arboretum Autumn Festival Briefing",
    part_number: 2,
    difficulty: "medium",
    transcript_text: `Hello, volunteers, and thank you for giving up your Saturday morning to help run the City Arboretum Autumn Festival. I'm Marcus, the events coordinator, and I'll walk you through today's layout and key responsibilities.
First, let's check our main entrance at the West Gate. That's where our shuttle buses from the downtown rail station will drop off visitors every twenty minutes. Because the central car park is reserved exclusively for stallholders and blue-badge holders, please politely direct any general drivers who arrive by car to the overflow meadow on Elm Lane.
Inside the grounds, we've divided the festival into three zones. Zone A, around the Ornamental Pond, is the Craft and Seed Exchange. Local gardeners will be swapping heirloom flower seeds, and there's a willow-weaving workshop at eleven a.m. If visitors ask for the first-aid tent, it's pitched right beside the wooden boathouse in Zone A.
Zone B covers the Maple Avenue. The trees are at peak crimson foliage right now, so we expect heavy foot traffic for photography. Your main job there is to keep the narrow gravel path clear of tripods and picnic blankets so wheelchairs and pushchairs can pass safely.
Finally, Zone C is the Amphitheatre Lawn, where acoustic folk bands will perform from noon until four p.m. That's also where the hot-food vans are parked. Please remind guests that glass bottles are not permitted on the lawn, though reusable metal or plastic flasks are fine.
Before you head to your posts, collect a high-visibility vest, a waterproof lanyard, and a two-way radio from the marquee behind me. Remember to switch your radio to Channel 3—Channel 1 is for security and Channel 2 is for site maintenance. If a visitor reports lost property, log the item at the marquee desk before the four-thirty closing announcement. If it starts to rain this afternoon, the willow-weaving workshop will relocate inside the Conservatory, while all outdoor music sets will pause until the weather clears. Have a brilliant shift!`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Shuttle buses from the rail station arrive at the West Gate every _____ minutes.",
        options_json: null,
        correct_answer: "twenty",
        explanation: "Marcus states: 'shuttle buses from the downtown rail station will drop off visitors every twenty minutes.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "General drivers should be directed to the overflow meadow on _____.",
        options_json: null,
        correct_answer: "Elm Lane",
        explanation: "Marcus instructs volunteers to 'direct any general drivers who arrive by car to the overflow meadow on Elm Lane.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the festival zone to its primary activity: Zone A (Ornamental Pond)",
        options_json: [
          "Craft and Seed Exchange",
          "Foliage photography walkway",
          "Acoustic music and food vans",
          "Overflow visitor parking",
        ],
        correct_answer: "Craft and Seed Exchange",
        explanation: "Marcus explains: 'Zone A, around the Ornamental Pond, is the Craft and Seed Exchange.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the festival zone to its primary activity: Zone B (Maple Avenue)",
        options_json: [
          "Craft and Seed Exchange",
          "Foliage photography walkway",
          "Acoustic music and food vans",
          "Overflow visitor parking",
        ],
        correct_answer: "Foliage photography walkway",
        explanation: "In Zone B, 'The trees are at peak crimson foliage right now, so we expect heavy foot traffic for photography.'",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Match the festival zone to its primary activity: Zone C (Amphitheatre Lawn)",
        options_json: [
          "Craft and Seed Exchange",
          "Foliage photography walkway",
          "Acoustic music and food vans",
          "Overflow visitor parking",
        ],
        correct_answer: "Acoustic music and food vans",
        explanation: "In Zone C, 'acoustic folk bands will perform from noon until four p.m. That's also where the hot-food vans are parked.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The first-aid tent is located next to the wooden _____ in Zone A.",
        options_json: null,
        correct_answer: "boathouse",
        explanation: "Marcus says the first-aid tent 'is pitched right beside the wooden boathouse in Zone A.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What must volunteers prevent on the Maple Avenue gravel path?",
        options_json: [
          "Visitors picking fallen maple leaves",
          "Obstructions from tripods and picnic blankets",
          "Cyclists riding through the crowd",
          "Food vendors setting up unlicensed stalls",
        ],
        correct_answer: "Obstructions from tripods and picnic blankets",
        explanation: "Marcus says: 'keep the narrow gravel path clear of tripods and picnic blankets so wheelchairs and pushchairs can pass safely.'",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Visitors are not allowed to bring _____ bottles onto the Amphitheatre Lawn.",
        options_json: null,
        correct_answer: "glass",
        explanation: "Marcus warns: 'remind guests that glass bottles are not permitted on the lawn'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Volunteers should tune their two-way radios to Channel _____.",
        options_json: null,
        correct_answer: "3",
        explanation: "Marcus instructs: 'Remember to switch your radio to Channel 3'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What happens if it rains during the afternoon?",
        options_json: [
          "The entire festival closes immediately",
          "The willow-weaving workshop moves into the Conservatory",
          "Folk bands move inside the wooden boathouse",
          "Shuttle buses switch to a ten-minute schedule",
        ],
        correct_answer: "The willow-weaving workshop moves into the Conservatory",
        explanation: "Marcus states: 'if it starts to rain this afternoon, the willow-weaving workshop will relocate inside the Conservatory'.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-12-p3",
    passage_title: "Education Students Reviewing Phonics Interventions",
    part_number: 3,
    difficulty: "hard",
    transcript_text: `Nadia: Oliver, before we draft our literature review on early-years phonics interventions, let's compare the three classroom programmes we observed during our school placements.
Oliver: Sure, Nadia. I spent six weeks in Year One at Oakwood Primary, where they use synthetic phonics—teaching children to convert individual letters and digraphs into sounds, then blending them sequentially to read whole words.
Nadia: Right, that's the government-recommended approach. At St. Jude's, though, I observed an analytic phonics group. Instead of sounding out every phoneme from scratch, pupils learned whole sight words first and then analysed shared patterns, like the "-ight" ending in "night", "light", and "bright".
Oliver: How did the struggling readers respond to analytic phonics compared with synthetic?
Nadia: Honestly, the results were mixed. Pupils with strong visual memories picked up familiar word families quickly, yet when they encountered an unfamiliar word outside those families, they often guessed from the first letter or the picture on the page rather than decoding it.
Oliver: That matches what the 2021 national evaluation found: systematic synthetic phonics produced steeper gains in decoding accuracy for children from lower-literacy households, precisely because it removes guesswork.
Nadia: True, though my mentor at St. Jude's raised an interesting caveat. She noticed that some synthetic phonics schemes rely heavily on "decodable" readers with rather unnatural sentences—things like "The fat cat sat on a mat"—which can dampen enthusiasm for storytelling if teachers don't balance them with rich picture books read aloud.
Oliver: That's a really fair point. Decoding fluency and reading comprehension aren't identical skills. Speaking of which, did you look at the third intervention—embedded phonics during shared storytime?
Nadia: Yes, that was used as a catch-up session for three pupils in Year Two. It worked nicely for vocabulary, but without explicit daily drills, those pupils still confused vowel digraphs like "ea" and "ee".
Oliver: So in our conclusion, we shouldn't frame it as an all-or-nothing debate. Systematic synthetic phonics is clearly the strongest foundation for decoding, provided teachers pair it with authentic literature for comprehension and motivation.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Oliver spent _____ observing Year One at Oakwood Primary.",
        options_json: null,
        correct_answer: "six weeks",
        explanation: "Oliver says: 'I spent six weeks in Year One at Oakwood Primary'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How does analytic phonics differ from synthetic phonics in Nadia's observation?",
        options_json: [
          "It teaches letter names before letter sounds",
          "It starts with whole sight words and analyses shared patterns",
          "It avoids using any printed storybooks in Year One",
          "It focuses exclusively on irregular spelling exceptions",
        ],
        correct_answer: "It starts with whole sight words and analyses shared patterns",
        explanation: "Nadia explains: 'pupils learned whole sight words first and then analysed shared patterns, like the \"-ight\" ending'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "When facing unfamiliar words, analytic phonics pupils tended to guess from the first letter or the _____.",
        options_json: null,
        correct_answer: "picture",
        explanation: "Nadia notes they 'often guessed from the first letter or the picture on the page rather than decoding it.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "According to the 2021 national evaluation, why did synthetic phonics particularly help children from lower-literacy households?",
        options_json: [
          "It requires less homework support from parents",
          "It eliminates guessing and boosts decoding accuracy",
          "It pairs every pupil with an older reading buddy",
          "It uses digital tablets that adapt to reading speed",
        ],
        correct_answer: "It eliminates guessing and boosts decoding accuracy",
        explanation: "Oliver says it 'produced steeper gains in decoding accuracy... precisely because it removes guesswork.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Nadia's mentor warned that unnatural sentences in _____ readers can reduce pupils' enthusiasm.",
        options_json: null,
        correct_answer: "decodable",
        explanation: "Nadia says: 'some synthetic phonics schemes rely heavily on \"decodable\" readers with rather unnatural sentences'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Embedded phonics during shared storytime was used as a catch-up session for _____ pupils.",
        options_json: null,
        correct_answer: "Year Two",
        explanation: "Nadia states: 'that was used as a catch-up session for three pupils in Year Two.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What limitation did Nadia observe in the embedded phonics catch-up group?",
        options_json: [
          "Pupils refused to participate in group discussions",
          "Pupils continued to mix up vowel digraphs",
          "Sessions ran too long for young attention spans",
          "Teachers lacked sufficient copies of the storybooks",
        ],
        correct_answer: "Pupils continued to mix up vowel digraphs",
        explanation: "Nadia reports: 'without explicit daily drills, those pupils still confused vowel digraphs like \"ea\" and \"ee\".'",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Match the phonics approach to its primary strength noted by the students: Synthetic phonics",
        options_json: [
          "Strongest foundation for decoding accuracy",
          "Rapid recognition of familiar word families",
          "Effective for building story vocabulary",
          "Best for teaching cursive handwriting",
        ],
        correct_answer: "Strongest foundation for decoding accuracy",
        explanation: "Oliver concludes: 'Systematic synthetic phonics is clearly the strongest foundation for decoding'.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Match the phonics approach to its primary strength noted by the students: Analytic phonics",
        options_json: [
          "Strongest foundation for decoding accuracy",
          "Rapid recognition of familiar word families",
          "Effective for building story vocabulary",
          "Best for teaching cursive handwriting",
        ],
        correct_answer: "Rapid recognition of familiar word families",
        explanation: "Nadia notes: 'Pupils with strong visual memories picked up familiar word families quickly'.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Match the phonics approach to its primary strength noted by the students: Embedded phonics",
        options_json: [
          "Strongest foundation for decoding accuracy",
          "Rapid recognition of familiar word families",
          "Effective for building story vocabulary",
          "Best for teaching cursive handwriting",
        ],
        correct_answer: "Effective for building story vocabulary",
        explanation: "Nadia says of embedded phonics: 'It worked nicely for vocabulary'.",
        difficulty: "hard",
      },
    ],
  },
  {
    passage_group_id: "ielts-l-12-p4",
    passage_title: "Lecture on Deep-Ocean Mineral Nodules",
    part_number: 4,
    difficulty: "hard",
    transcript_text: `Today's marine geology lecture examines polymetallic nodules—potato-sized mineral concretions scattered across the abyssal plains of the deep ocean, four to six thousand metres below sea level.
First discovered during the Challenger expedition in the 1870s, these dark, porous nodules are rich in manganese, nickel, copper, and cobalt—metals that are essential for electric-vehicle batteries and wind-turbine generators. What makes them extraordinary is their astonishingly slow growth rate: minerals precipitate from seawater and sediment pore fluids at roughly two to ten millimetres per million years. A nodule the size of a clenched fist may therefore be older than the entire human species.
The richest known deposit lies in the Clarion-Clipperton Zone, a vast stretch of the central Pacific Ocean spanning over four million square kilometres between Hawaii and Mexico. Because this region lies in international waters, exploration contracts are regulated by the International Seabed Authority, an intergovernmental body headquartered in Jamaica.
Mining companies propose using remotely operated tracked harvesters to vacuum the top few centimetres of sediment, pumping nodules up a vertical riser pipe to a support vessel. Proponents argue that harvesting nodules has a smaller carbon and deforestation footprint than open-pit mining on land, where ore grades are declining.
However, deep-sea ecologists urge extreme caution. Even though the abyssal plain appears barren, recent surveys have revealed surprising biodiversity: stalked sponges, brittle stars, and octopuses that actually anchor their eggs onto the hard surface of the nodules themselves. Because nodules take millions of years to reform, removing them permanently eliminates the only solid substrate in an otherwise muddy desert.
Furthermore, collector vehicles kick up dense sediment plumes. Unlike shallow coastal waters where currents disperse silt rapidly, deep-ocean currents are sluggish, meaning fine clay particles can remain suspended for weeks and smother filter-feeding organisms kilometres away. Underwater acoustic noise from support vessels and pumps may also disrupt marine mammals migrating overhead. Until baseline ecological data are far more complete, several nations have called for a precautionary moratorium on commercial extraction.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Polymetallic nodules are found on abyssal plains at depths of four to _____ metres.",
        options_json: null,
        correct_answer: "six thousand",
        explanation: "The lecturer states they lie 'four to six thousand metres below sea level.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "These nodules were initially discovered in the 1870s during the _____ expedition.",
        options_json: null,
        correct_answer: "Challenger",
        explanation: "The lecturer says they were 'First discovered during the Challenger expedition in the 1870s'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why are polymetallic nodules attracting renewed commercial interest?",
        options_json: [
          "They contain rare isotopes for nuclear fusion",
          "They supply metals needed for batteries and wind turbines",
          "They can be harvested using existing oil-drilling rigs",
          "They regenerate within a few decades after harvesting",
        ],
        correct_answer: "They supply metals needed for batteries and wind turbines",
        explanation: "The lecturer notes they are rich in metals 'essential for electric-vehicle batteries and wind-turbine generators.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Nodules grow at an average rate of two to ten _____ per million years.",
        options_json: null,
        correct_answer: "millimetres",
        explanation: "The lecturer explains minerals precipitate 'at roughly two to ten millimetres per million years.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The International Seabed Authority is based in _____.",
        options_json: null,
        correct_answer: "Jamaica",
        explanation: "The lecturer mentions 'the International Seabed Authority, an intergovernmental body headquartered in Jamaica.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What environmental advantage do mining proponents claim for seabed harvesting?",
        options_json: [
          "It avoids the deforestation and high carbon impact of land mining",
          "It enriches abyssal waters with dissolved oxygen",
          "It requires zero fuel for ocean transport vessels",
          "It leaves the seafloor sediment completely undisturbed",
        ],
        correct_answer: "It avoids the deforestation and high carbon impact of land mining",
        explanation: "The lecturer says: 'Proponents argue that harvesting nodules has a smaller carbon and deforestation footprint than open-pit mining on land'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Deep-sea _____ attach their eggs directly onto the hard surface of nodules.",
        options_json: null,
        correct_answer: "octopuses",
        explanation: "The lecturer highlights 'octopuses that actually anchor their eggs onto the hard surface of the nodules themselves.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Removing nodules destroys the only solid _____ in a predominantly muddy environment.",
        options_json: null,
        correct_answer: "substrate",
        explanation: "The lecturer explains: 'removing them permanently eliminates the only solid substrate in an otherwise muddy desert.'",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why are sediment plumes especially damaging in the deep ocean?",
        options_json: [
          "Toxic volcanic gases are released from the clay",
          "Slow currents keep fine particles suspended for weeks, smothering organisms",
          "Plumes block sunlight needed by abyssal seaweeds",
          "Suspended clay corrodes the metal riser pipes",
        ],
        correct_answer: "Slow currents keep fine particles suspended for weeks, smothering organisms",
        explanation: "The lecturer notes: 'deep-ocean currents are sluggish, meaning fine clay particles can remain suspended for weeks and smother filter-feeding organisms'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Several countries have proposed a precautionary _____ until more ecological data are gathered.",
        options_json: null,
        correct_answer: "moratorium",
        explanation: "The lecturer concludes: 'several nations have called for a precautionary moratorium on commercial extraction.'",
        difficulty: "hard",
      },
    ],
  },
];
