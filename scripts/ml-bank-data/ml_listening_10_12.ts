import type { MlListeningPart } from "./types.ts";

export const ML_LISTENING_10_12: MlListeningPart[] = [
  // =========================================================================
  // PAPER 10: RAILWAY HERITAGE STATION & FILM FESTIVAL (ml-l-10-p1 .. ml-l-10-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-10-p1",
    passage_title: "Everyday Situations at the Railway Heritage Station & Film Festival",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Woman: Excuse me, is this the queue for the heritage steam train to Oakridge?
Man: This line is for the afternoon diesel excursion. The steam train departs from Platform Three on the far side of the footbridge, and boarding starts in ten minutes.
Woman: Thanks for catching that—I would have stood here for ages!

Extract 2
Man: Hi, I booked two tickets online for the seven o'clock silent film screening in the Old Waiting Room, under the name Tursunov.
Woman: Let me pull up your booking. Yes, I see two seats in Row D. Just scan this paper pass at the velvet rope, and remember that hot food isn't permitted inside the historic hall.

Extract 3
Announcement: Attention festival visitors. Due to a brief power check in the Signal Box Gallery, the railway photography exhibition will open thirty minutes later than advertised, at eleven-thirty. Meanwhile, the outdoor locomotive turntable demonstration is running right on schedule in the North Yard.

Extract 4
Woman: Good morning. How much are the festival day passes for two adults and one twelve-year-old?
Man: Adult passes are twelve pounds each, and children under fourteen pay half price, so six pounds for your son. That comes to thirty pounds altogether, which includes all screenings and platform tours.

Extract 5
Man: Hey Nadia, are we still meeting at the Carriage Café before the director's Q&A?
Woman: Actually, the café has a forty-minute wait for tables because of the midday tour group. Let's grab sandwiches from the kiosk near the ticket office and sit on the platform benches instead.
Man: Good call—we'll get to the hall in plenty of time that way.

Extract 6
Woman: Festival box office, how may I help?
Caller: Hello, I reserved a seat for Saturday's documentary on vintage sleepers, but my train into town is delayed. Could I switch to Sunday's matinee?
Woman: Sunday's matinee is sold out, I'm afraid, though we still have a few seats left for Sunday evening at six-fifteen.
Caller: Six-fifteen on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where can I pick up the audio guide for the locomotive shed?
Woman: We used to hand them out at the main gate, but since the restoration of the brick archway started, the desk moved inside the Gift Shop next to the clock tower.

Extract 8
Woman: Please keep hold of your stamped festival wristband if you step outside the station gates for lunch. Security staff check wristbands at the turnstiles on re-entry, and paper receipts alone won't get you back onto the concourse.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why does the woman leave the queue?",
        options_json: [
          "The steam train has been cancelled.",
          "She was waiting for the wrong train.",
          "Boarding for her train has already closed.",
          "She needs to buy a ticket at the bridge.",
        ],
        correct_answer: "She was waiting for the wrong train.",
        explanation: "The man tells her this line is for the diesel excursion, whereas the steam train leaves from Platform Three.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What restriction applies to the Old Waiting Room?",
        options_json: [
          "Paper passes are not accepted.",
          "Seats in Row D are reserved for staff.",
          "Hot food cannot be brought inside.",
          "Photography is banned during the film.",
        ],
        correct_answer: "Hot food cannot be brought inside.",
        explanation: "The woman reminds the visitor that hot food isn't permitted inside the historic hall.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What can visitors do immediately according to the announcement?",
        options_json: [
          "Visit the railway photography exhibition",
          "Watch the locomotive turntable demonstration",
          "Tour the Signal Box Gallery",
          "Collect a revised festival timetable",
        ],
        correct_answer: "Watch the locomotive turntable demonstration",
        explanation: "The photography exhibition is delayed by 30 minutes, while the turntable demonstration is running on schedule.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much does a child's festival day pass cost?",
        options_json: [
          "Six pounds",
          "Twelve pounds",
          "Eighteen pounds",
          "Thirty pounds",
        ],
        correct_answer: "Six pounds",
        explanation: "Adult passes are 12 pounds and children under 14 pay half price, which is six pounds.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why does Nadia suggest eating on the platform benches?",
        options_json: [
          "The Carriage Café is closed for a private event.",
          "The director's Q&A was moved to the platform.",
          "The café has a long wait for tables.",
          "She prefers the kiosk's hot meals.",
        ],
        correct_answer: "The café has a long wait for tables.",
        explanation: "Nadia says the Carriage Café has a forty-minute wait for tables because of a midday tour group.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: When will the caller attend the documentary screening?",
        options_json: [
          "Saturday evening",
          "Sunday morning",
          "Sunday afternoon matinee",
          "Sunday at 6:15 p.m.",
        ],
        correct_answer: "Sunday at 6:15 p.m.",
        explanation: "Sunday's matinee is sold out, so the caller accepts seats for Sunday evening at six-fifteen.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where are audio guides currently distributed?",
        options_json: [
          "At the main gate",
          "Inside the Gift Shop",
          "At the brick archway",
          "Inside the locomotive shed",
        ],
        correct_answer: "Inside the Gift Shop",
        explanation: "Because of restoration work, the audio guide desk moved inside the Gift Shop next to the clock tower.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: What is required to re-enter the station concourse after lunch?",
        options_json: [
          "A stamped wristband",
          "A printed paper receipt",
          "A photo identity card",
          "A platform ticket",
        ],
        correct_answer: "A stamped wristband",
        explanation: "Security staff check stamped wristbands at the turnstiles, and paper receipts alone are not enough.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-10-p2",
    passage_title: "Heritage Film Festival Volunteer Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning, everyone, and welcome to the volunteer briefing for the Heritage Station Film Festival. Before our first guests arrive off the morning train, let's review a few last-minute programme changes so you can give accurate directions.

First, the opening parade of vintage station uniforms was originally listed on the poster for ten-fifteen, but the brass band is arriving slightly later, so it will now begin at eleven o'clock on the main concourse. Please make sure visitors know the costume display in the booking hall is already open.

Second, for anyone asking about the children's animation workshop: participants do not need to bring their own pencils or paper, as all materials are provided by the local art college. However, every volunteer working in the children's tent must wear a blue badge—sorry, not the red lanyard we used at the spring fair, this time it's a blue badge from the steward's desk.

Third, the afternoon screening of restored railway newsreels has changed venue. Instead of the Goods Shed, which had a leaky skylight overnight, all three showings will take place in the Victorian Ballroom above the ticket hall. It seats one hundred and forty people comfortably.

Fourth, our guest lecture on railway poster design with Professor Malik starts at three-thirty in Room Four. Entry was initially advertised as eight pounds, yet thanks to a museum sponsorship, tickets are now free—though guests must collect a timed voucher first, as capacity is strictly limited to forty attendees.

Finally, if visitors ask about evening transport, the shuttle bus back to the city center departs every twenty minutes from the forecourt until midnight. Remind passengers to look for the silver sign beside the old postbox.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The opening parade will now start at ______ a.m. on the main concourse. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "eleven",
        explanation: "Although the poster says 10:15, the speaker states it will now begin at eleven o'clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Volunteers helping at the children's tent must wear a blue ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "badge",
        explanation: "The speaker corrects the spring fair lanyard rule and specifies a blue badge.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The restored railway newsreels have been moved to the Victorian ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Ballroom",
        explanation: "Instead of the Goods Shed, all showings will take place in the Victorian Ballroom.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Professor Malik's lecture on poster design will be held in Room ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Four",
        explanation: "The guest lecture starts at 3:30 in Room Four.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Attendance at Professor Malik's lecture is capped at ______ people. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "forty",
        explanation: "Capacity for the lecture is strictly limited to forty attendees.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Evening shuttle buses leave from beside the ______ sign near the old postbox. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "silver",
        explanation: "Passengers should look for the silver sign beside the old postbox.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-10-p3",
    passage_title: "Visitor Reactions to the Station Film Festival",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: Watching a 1920s railway adventure inside a restored waiting room with real timber benches was unforgettable. Honestly, the projection quality was crisp, yet what truly made the evening was hearing a live pianist improvise right beside the screen. Every whistle and chugging rhythm matched the action on film. I've seen classic cinema at modern multiplexes before, and nothing comes close to that atmosphere.

Speaker 2: I came mostly for the short documentaries about regional rail workers, which were brilliantly researched. My only frustration was the booking website—it crashed twice when I tried to select seats, and the confirmation email landed without a QR code. Fortunately, the staff at the station kiosk sorted it out in two minutes with my surname, though the online system definitely needs an upgrade before next year.

Speaker 3: To be honest, I wasn't expecting much from the outdoor midnight screening on Platform Two, because October evenings can be chilly. Still, the organisers handed out thick woollen blankets and hot spiced apple juice before the credits rolled. Sitting under the iron canopy while a distant freight train rumbled past made the whole thriller feel strangely real. I'll be bringing friends next autumn.

Speaker 4: I think the festival tries to squeeze too many events into a single weekend. Between the locomotive tours, the poster talks, and five overlapping film blocks, I spent half my Saturday sprinting from one end of the yard to the other and still missed two Q&As I'd circled in the programme. Fewer screenings with longer gaps between them would let people actually talk about what they've seen.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. The online ticketing system was unreliable.
B. Live musical accompaniment elevated the screening experience.
C. Too many overlapping events made scheduling stressful.
D. Thoughtful comforts made an outdoor screening memorable.
E. Ticket prices were too high for short documentaries.
F. Poor sound insulation ruined the quiet scenes.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 1 says hearing a live pianist improvise beside the screen truly made the evening.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. The online ticketing system was unreliable.
B. Live musical accompaniment elevated the screening experience.
C. Too many overlapping events made scheduling stressful.
D. Thoughtful comforts made an outdoor screening memorable.
E. Ticket prices were too high for short documentaries.
F. Poor sound insulation ruined the quiet scenes.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 2 mentions the booking website crashed twice and the confirmation email lacked a QR code.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. The online ticketing system was unreliable.
B. Live musical accompaniment elevated the screening experience.
C. Too many overlapping events made scheduling stressful.
D. Thoughtful comforts made an outdoor screening memorable.
E. Ticket prices were too high for short documentaries.
F. Poor sound insulation ruined the quiet scenes.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 3 highlights the woollen blankets and hot spiced apple juice that made the chilly outdoor screening special.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. The online ticketing system was unreliable.
B. Live musical accompaniment elevated the screening experience.
C. Too many overlapping events made scheduling stressful.
D. Thoughtful comforts made an outdoor screening memorable.
E. Ticket prices were too high for short documentaries.
F. Poor sound insulation ruined the quiet scenes.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 4 felt the festival squeezed too many overlapping events into one weekend, causing them to rush and miss Q&As.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-10-p4",
    passage_title: "Grand Junction Heritage Station & Festival Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Grand Junction Heritage Station — Festival Site Plan",
      entrance: "Main Ticket Arch (Bottom Center)",
      landmarks: [
        "Clock Tower (just inside Main Ticket Arch)",
        "Central Concourse (center-bottom)",
        "Carriage Café (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "Far north-west corner beyond the café" },
        { label: "B", position: "top-center", hint: "Directly north of the Central Concourse" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West side, directly above the Carriage Café" },
        { label: "E", position: "center", hint: "Middle of the site, above the Central Concourse" },
        { label: "F", position: "middle-right", hint: "East side, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of the Main Ticket Arch" },
      ],
    },
    transcript_text: `Welcome to Grand Junction Heritage Station! Let's orient ourselves on the festival site plan so you can move smoothly between the trains and the cinema halls.

You enter through the Main Ticket Arch at the bottom center of the map, right underneath the historic Clock Tower. Immediately ahead is the open Central Concourse, and to your left in the bottom-left corner sits the Carriage Café.

If you'd like to drop off heavy coats or camera bags first, turn immediately right as you pass the Ticket Arch. The Cloakroom & Bag Check occupies the bottom-right space, right beside the entrance gates.

Now walk back to the Central Concourse and head toward the western wing on your left. Directly above the Carriage Café, in the middle-left section, is the Silent Film Theatre, housed inside the old parcels depot. Continue straight north past the theatre into the top-left corner, and you'll find the Vintage Poster Gallery, where original travel lithographs are on display.

Returning to the middle of the station, right in the center above the Concourse stands the Steam Engine Shed, easily recognized by its tall brick chimneys. Directly behind it at the very top-center of the map is the Outdoor Turntable Lawn, where live locomotive demonstrations happen every two hours.

Finally, walk across to the eastern wing on your right. In the middle-right hall, directly opposite the Silent Film Theatre, we've set up the Director's Q&A Lounge. And if you continue up into the top-right corner, you'll reach the Children's Animation Tent, tucked safely away from the main tracks.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Cloakroom & Bag Check located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right after the Main Ticket Arch leads to the bottom-right space, Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Silent Film Theatre?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Directly above the Carriage Café in the middle-left section is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors view the Vintage Poster Gallery?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing north past the Silent Film Theatre into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Outdoor Turntable Lawn?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the central Steam Engine Shed (E) at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Director's Q&A Lounge situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right hall directly opposite the Silent Film Theatre (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-10-p5",
    passage_title: "Conversations on Film Preservation & Heritage Rail Operations",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Curator: Leila, I saw your restoration notes on the 1934 mountain-railway reel. Are we ready to screen the original print on Saturday?
Archivist: Not the physical print, no. The nitrate base has become too brittle along the sprocket holes, so running it through a mechanical projector risks tearing fifty feet of irreplaceable footage.
Curator: That's a shame—audiences love seeing genuine celluloid flicker. What's our alternative?
Archivist: I've scanned every frame at high resolution and cleaned up the worst dust scratches digitally, while leaving the natural film grain intact. We can project the digital master on Saturday and display the original metal canisters in a glass case outside.

Extract 2
Director: Thanks for coming in, Tariq. Our station festival attendance doubled last year, yet coal prices for the heritage locomotives jumped by a third. The board wants to cut fuel expenses without cancelling our weekend steam trips.
Tariq: I've reviewed the timetable. Right now, we fire up two separate steam engines on Saturday mornings, even though the ten o'clock train only runs half-full. If we run a heritage diesel railcar for the early slot and save steam for midday and afternoon, we'll cut coal burn significantly.
Director: Won't morning passengers complain if they booked expecting steam?
Tariq: Not if we clearly label the early trip as a vintage diesel run and reduce its fare by twenty percent—families on a budget will actually welcome the cheaper ticket.

Extract 3
Volunteer: Excuse me, one of the visiting filmmakers asked whether she can fly a small camera drone over the turntable during the afternoon demonstration.
Manager: Absolutely not while visitors are standing around the yard. Even a lightweight drone can lose signal near overhead steel gantries, and we can't risk a collision above a crowd.
Volunteer: She mentioned she only needs thirty seconds of aerial footage for a festival promo. Is there any safe way to accommodate her?
Manager: Tell her she's welcome to film from the roof terrace of the signal box with a handheld stabilizer, or she can apply for a closed-yard slot on Monday morning before we open to the public.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why does Leila refuse to screen the original 1934 film print?",
        options_json: [
          "The sound track is missing.",
          "The film material is too fragile for a projector.",
          "The festival lacks a 1930s projector.",
          "The digital copy has better colour.",
        ],
        correct_answer: "The film material is too fragile for a projector.",
        explanation: "Leila explains the nitrate base is too brittle along the sprocket holes and could tear in a mechanical projector.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: How will Saturday's audience experience the 1934 footage?",
        options_json: [
          "Through a restored digital scan that keeps the film grain",
          "Via short still photographs in the lobby",
          "As a heavily re-coloured modern remake",
          "On handheld tablets inside the gallery",
        ],
        correct_answer: "Through a restored digital scan that keeps the film grain",
        explanation: "She scanned every frame at high resolution and cleaned dust scratches while keeping the natural film grain intact.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What problem is Tariq trying to solve for the railway board?",
        options_json: [
          "Declining passenger numbers on weekends",
          "A shortage of qualified steam drivers",
          "Rising coal costs without cutting weekend services",
          "Complaints about smoke in the waiting room",
        ],
        correct_answer: "Rising coal costs without cutting weekend services",
        explanation: "Coal prices jumped by a third, and the board wants to cut fuel expenses without cancelling weekend steam trips.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How does Tariq propose to keep morning passengers satisfied?",
        options_json: [
          "Offer free coffee on the early train",
          "Label the trip honestly and lower the ticket price",
          "Allow morning riders to tour the engine cab",
          "Switch all Sunday trains to electric traction",
        ],
        correct_answer: "Label the trip honestly and lower the ticket price",
        explanation: "He suggests clearly labelling the early trip as a vintage diesel run and reducing its fare by twenty percent.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why does the manager reject drone filming during the demonstration?",
        options_json: [
          "The noise would ruin the audio recording.",
          "Steel structures could interfere with signals above a crowd.",
          "The festival does not own a drone licence.",
          "Drone footage is banned in commercial promos.",
        ],
        correct_answer: "Steel structures could interfere with signals above a crowd.",
        explanation: "The manager warns that a drone can lose signal near overhead steel gantries and risk colliding above visitors.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What alternative does the manager offer for aerial-style shots?",
        options_json: [
          "Filming from the signal box terrace or booking Monday morning",
          "Hiring the station's insured drone operator",
          "Using archival footage from last year's festival",
          "Flying the drone only at the end of the afternoon",
        ],
        correct_answer: "Filming from the signal box terrace or booking Monday morning",
        explanation: "She can film from the signal box roof terrace with a stabilizer or apply for a closed-yard slot on Monday morning.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-10-p6",
    passage_title: "Lecture: Adaptive Reuse of Historic Railway Terminals",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon. Today we are exploring how nineteenth-century railway terminals—once celebrated as the grand cathedrals of industrial transport—are being thoughtfully transformed into vibrant cultural venues, local history museums, and independent cinema hubs without erasing their architectural heritage or structural character.

When high-speed electric lines bypassed older urban termini in the mid-twentieth century, dozens of grand brick and cast-iron train sheds fell silent. For decades, municipal authorities viewed these cavernous halls as expensive liabilities. Because their soaring glass roofs leaked rainwater and trapped winter drafts, several historic stations were demolished to make way for office blocks or surface parking.

By the nineteen-eighties, however, preservationists and urban economists began demonstrating that demolition wasted both cultural identity and embodied carbon. The first breakthrough lay in understanding thermal zoning. Rather than attempting to heat an entire forty-meter-high iron canopy to living-room temperatures, architects inserted freestanding acoustic pods—constructed from steel and laminated glass—directly beneath the historic trusses. This "building-within-a-building" approach allows a cinema auditorium or lecture theatre to maintain precise climate control while leaving the original masonry walls completely untouched.

Lighting and acoustics posed equally subtle challenges. Film festivals and art exhibitions require near-total darkness, yet heritage boards rightly forbid boarding up iconic arched windows permanently. Designers solved this paradox using motorized fabric blinds hidden inside slim aluminium tracks, which can be lowered in seconds for a matinee screening and retracted afterward to flood the concourse with natural light. Meanwhile, because hard stone platforms bounce sound unpredictably, engineers suspend discrete felt baffles beneath the roof ribs to tame echoes without altering the visual silhouette of the hall.

Equally important is preserving the sensory memory of travel. Rather than ripping out weathered cast-iron columns or sunken rail tracks, successful conversions lay flush timber decking across the trackbeds, leaving narrow strips of polished steel visible as subtle pathways guiding visitors from the ticket hall to the screening rooms. Original departure boards are often reprogrammed to display film times and workshop locations, turning functional nostalgia into an intuitive wayfinding system.

Finally, economic resilience depends on diverse daily footfall. A heritage station that relies solely on an annual weekend festival will struggle to fund ongoing slate roof repairs, masonry repointing, and specialized climate-control maintenance. By pairing occasional cultural showcases and regional film retrospectives with everyday tenants—such as independent bookshops, artisan bakeries, evening music venues, and shared co-working studios—these historic junctions remain financially self-sustaining, welcoming to all generations, and deeply woven into the fabric of neighbourhood life.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Mid-20th-century authorities often demolished old terminals because their glass roofs leaked ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "rainwater",
        explanation: "The lecture notes their soaring glass roofs 'leaked rainwater and trapped winter drafts.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Instead of heating the whole hall, architects place freestanding acoustic ______ under the trusses. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "pods",
        explanation: "Architects inserted 'freestanding acoustic pods' directly beneath the historic trusses.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Motorized ______ blinds darken the hall for screenings without permanently blocking windows. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "fabric",
        explanation: "Designers solved the lighting paradox using 'motorized fabric blinds' hidden in slim tracks.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Engineers hang ______ baffles below the roof ribs to control echoes on stone platforms. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "felt",
        explanation: "Engineers 'suspend discrete felt baffles beneath the roof ribs to tame echoes.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Flush ______ decking is laid over sunken trackbeds while keeping strips of steel visible. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "timber",
        explanation: "Successful conversions 'lay flush timber decking across the trackbeds.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Repurposed ______ boards help visitors navigate by showing film times and workshop rooms. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "departure",
        explanation: "Original 'departure boards are often reprogrammed to display film times and workshop locations.'",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // PAPER 11: CIVIC RECREATION COMPLEX & WETLAND (ml-l-11-p1 .. ml-l-11-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-11-p1",
    passage_title: "Everyday Situations at the Civic Recreation Complex & Wetland",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Woman: Excuse me, I'd like to book a pair of binoculars for the dawn birdwatching walk tomorrow.
Man: Let me check our reserve cabinet. We have two pairs left, and you can borrow them free of charge if you leave your membership card at the desk until noon.
Woman: Perfect, I'll bring my card first thing in the morning.

Extract 2
Man: Hi, I think I dropped my silver thermos along the wooden boardwalk near the reed beds. Has anyone brought it in?
Woman: We had a flask handed in an hour ago, though it's dark green with a carabiner clipped to the lid.
Man: Oh, mine is plain silver with a dent near the base. I'll retrace my steps toward the heron hide.

Extract 3
Announcement: Attention wetland visitors. Because of high water levels following last night's rain, the lower gravel path beside the south pond is closed until further notice. Please follow the yellow-arrow signs onto the raised timber boardwalk instead.

Extract 4
Woman: Good afternoon. Could we rent a family rowing boat for an hour on the main lagoon?
Man: Certainly. Boat hire is fourteen pounds for the hour, plus a three-pound fee for each waterproof life jacket if you need them—though children's jackets are included free. You'll just need to be back at the jetty by four-thirty.

Extract 5
Man: Hey Layla, are we still meeting at the wetland observation tower at five?
Woman: Actually, the top deck is being repainted today and smells strongly of varnish. Let's meet at the Willow Tea Hut by the car park instead—they have outdoor tables overlooking the pond.
Man: Sounds much nicer—see you there at five.

Extract 6
Woman: Civic Complex reception, how can I help?
Caller: Hello, I signed up for Saturday's guided wetland photography walk at nine, under the name Alimov. Could I move to Sunday's session?
Woman: Sunday's nine o'clock walk is already full, I'm afraid, but we have space on Sunday afternoon at two-thirty.
Caller: Two-thirty on Sunday suits me well, thank you.

Extract 7
Man: Excuse me, where do we catch the electric shuttle back to the Civic Complex main building?
Woman: It used to pick up outside the Visitor Kiosk, before they repaved the turning circle last week. Now you'll find the shuttle stop beside the bicycle racks at the east gate.

Extract 8
Woman: Remember to wipe muddy boots on the bristle mats before stepping into the Glass Conservatory. The automated floor scrubbers are out for servicing until Thursday, so staff are asking everyone to keep the tiled walkways clean.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: What must the woman leave at the desk to borrow binoculars?",
        options_json: [
          "A refundable cash deposit",
          "Her membership card",
          "Her driving licence",
          "A signed booking form",
        ],
        correct_answer: "Her membership card",
        explanation: "The man says she can borrow binoculars free if she leaves her membership card at the desk until noon.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why does the man walk back toward the heron hide?",
        options_json: [
          "The lost property desk is closed.",
          "His thermos was spotted by a ranger.",
          "The handed-in flask is not his.",
          "He also left his camera there.",
        ],
        correct_answer: "The handed-in flask is not his.",
        explanation: "The handed-in flask is dark green with a carabiner, whereas his is plain silver with a dent near the base.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why should visitors use the raised timber boardwalk?",
        options_json: [
          "The gravel path is flooded.",
          "Bird nesting season has begun.",
          "Rangers are repairing the jetty.",
          "The south pond is being drained.",
        ],
        correct_answer: "The gravel path is flooded.",
        explanation: "High water levels after overnight rain closed the lower gravel path, so visitors must use the raised boardwalk.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: Which items are provided at no extra cost for the boat rental?",
        options_json: [
          "Adult life jackets",
          "Waterproof maps",
          "Children's life jackets",
          "Extra wooden oars",
        ],
        correct_answer: "Children's life jackets",
        explanation: "The man states there is a three-pound fee for life jackets, 'though children's jackets are included free.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why does Layla suggest meeting at the Willow Tea Hut?",
        options_json: [
          "The observation tower is closed for rain.",
          "Fresh paint fumes make the tower unpleasant.",
          "The car park beside the tower is full.",
          "She wants to buy tickets at the tea hut.",
        ],
        correct_answer: "Fresh paint fumes make the tower unpleasant.",
        explanation: "Layla says the top deck of the observation tower is being repainted and smells strongly of varnish.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: When will the caller attend the guided photography walk?",
        options_json: [
          "Saturday at 9:00 a.m.",
          "Sunday at 9:00 a.m.",
          "Saturday at 2:30 p.m.",
          "Sunday at 2:30 p.m.",
        ],
        correct_answer: "Sunday at 2:30 p.m.",
        explanation: "Sunday at 9:00 is full, so the caller takes the available space on Sunday afternoon at 2:30.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where is the electric shuttle stop currently located?",
        options_json: [
          "Outside the Visitor Kiosk",
          "At the turning circle",
          "Beside the bicycle racks at the east gate",
          "Inside the underground car park",
        ],
        correct_answer: "Beside the bicycle racks at the east gate",
        explanation: "Since repaving the turning circle, the shuttle stop moved beside the bicycle racks at the east gate.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: Why are visitors asked to wipe their boots before entering the Glass Conservatory?",
        options_json: [
          "New carpets were laid yesterday.",
          "Floor-cleaning machines are under repair.",
          "Mud damages the rare plant roots.",
          "Staff are filming a promotional video.",
        ],
        correct_answer: "Floor-cleaning machines are under repair.",
        explanation: "The automated floor scrubbers are out for servicing until Thursday.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-11-p2",
    passage_title: "Civic Wetland & Recreation Day Volunteer Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning everyone, and thank you for helping out at the Civic Recreation Complex's annual Wetland Awareness Day. Before the school buses pull in, let's go over a few updated arrangements so our visitors get the right details.

First, the guided reed-bed walk was printed in last month's leaflet as leaving at nine-fifteen, but the chief ecologist is delayed on the motorway, so it will now depart at ten o'clock from the wooden bridge. Please let early arrivals know that the indoor aquarium gallery is already open.

Second, regarding the family pond-dipping station: children do not need to bring their own nets or buckets, as the ranger team provides sanitized kits. However, every volunteer stationed near the water must wear an orange vest—not the green cap we issued for the park clean-up, we need high-visibility orange vests on the bank today.

Third, the afternoon wildlife illustration class has been relocated because the Lakeside Pavilion is hosting a civic council meeting. Instead of the Pavilion, the class will take place in the Orchard Classroom behind the conservatory, which has large north windows and space for twenty-five easels.

Fourth, our wetland water-quality talk with Dr. Hassan starts at one-forty-five in Hall Two. Tickets were originally priced at four pounds, yet a regional environmental charity covered the cost, so admission is free—just remind guests to pick up a coloured token, since seating is capped at fifty people.

Finally, for drivers asking about overflow parking, the gravel meadow opposite the cricket pitch stays open until seven in the evening. Please remind them to follow the white flag markers when exiting onto the main road.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The guided reed-bed walk will now depart at ______ a.m. from the wooden bridge. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ten",
        explanation: "Although the leaflet says 9:15, the speaker states it will now depart at ten o'clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Volunteers working near the water must wear an orange ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "vest",
        explanation: "Every volunteer stationed near the water must wear an orange vest.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The wildlife illustration class has moved to the ______ Classroom. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Orchard",
        explanation: "Instead of the Lakeside Pavilion, the class will take place in the Orchard Classroom.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Dr. Hassan's water-quality talk will take place in Hall ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Two",
        explanation: "The talk starts at 1:45 in Hall Two.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Seating for Dr. Hassan's talk is limited to ______ guests. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "fifty",
        explanation: "Seating for the talk is capped at fifty people.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Drivers leaving the overflow meadow should follow the ______ flag markers. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "white",
        explanation: "Drivers are reminded to follow the white flag markers when exiting.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-11-p3",
    passage_title: "Resident Opinions on the Restored Civic Wetland",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I live two streets away from the Civic Recreation Complex, and turning that boggy wasteland into a managed wetland has transformed my daily routine. Before the restoration, I used to drive twenty minutes out of town just to find a quiet jogging loop. Now I run three laps around the perimeter boardwalk before breakfast, listening to reed warblers instead of traffic. Honestly, having clean, well-lit trails right on our doorstep is priceless.

Speaker 2: Don't get me wrong, the ponds look lovely in photographs, yet the signage around the reserve is genuinely confusing for first-timers. Last Sunday I tried to reach the north bird hide, followed two arrows pointing across a meadow, and ended up back at the car park. Unless you download the PDF map before leaving home, it's far too easy to take a wrong turn where the paths fork.

Speaker 3: What impressed me most wasn't the scenery—it's how thoughtfully the wetland handles heavy storms. During November's downpour, our neighbourhood streets used to flood up to the kerbs every single year. This winter, the newly dug retention basins absorbed the runoff seamlessly, and not a single cellar on Elm Avenue got damp. Residents often overlook that engineering side, though it's probably the park's greatest achievement.

Speaker 4: I bring my eight-year-old twins here every Saturday, and while they adore the pond-dipping platforms, the café seating area is simply too small for weekend crowds. By eleven o'clock, every table is taken, and families end up balancing hot drinks on damp grass banks. Adding a covered picnic shelter near the playground would make a huge difference for parents.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Trail signs need improvement to prevent visitors getting lost.
B. The wetland's drainage design protected nearby homes from flooding.
C. Refreshment seating is insufficient during busy weekends.
D. Convenient local trails improved their daily exercise habits.
E. Entry fees for the glass conservatory are unreasonable.
F. Dog walkers frequently disturb nesting birds.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 1 now jogs three laps around the wetland boardwalk before breakfast instead of driving out of town.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Trail signs need improvement to prevent visitors getting lost.
B. The wetland's drainage design protected nearby homes from flooding.
C. Refreshment seating is insufficient during busy weekends.
D. Convenient local trails improved their daily exercise habits.
E. Entry fees for the glass conservatory are unreasonable.
F. Dog walkers frequently disturb nesting birds.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 2 says the signage is confusing and they ended up back at the car park after following arrows.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Trail signs need improvement to prevent visitors getting lost.
B. The wetland's drainage design protected nearby homes from flooding.
C. Refreshment seating is insufficient during busy weekends.
D. Convenient local trails improved their daily exercise habits.
E. Entry fees for the glass conservatory are unreasonable.
F. Dog walkers frequently disturb nesting birds.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 3 praises the retention basins for absorbing storm runoff and keeping Elm Avenue cellars dry.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Trail signs need improvement to prevent visitors getting lost.
B. The wetland's drainage design protected nearby homes from flooding.
C. Refreshment seating is insufficient during busy weekends.
D. Convenient local trails improved their daily exercise habits.
E. Entry fees for the glass conservatory are unreasonable.
F. Dog walkers frequently disturb nesting birds.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 4 notes that the café seating area is too small for weekend crowds and suggests a covered picnic shelter.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-11-p4",
    passage_title: "Civic Recreation Complex & Wetland Reserve Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Civic Recreation Complex & Wetland — Site Plan",
      entrance: "South Gatehouse (Bottom Center)",
      landmarks: [
        "Visitor Kiosk (just inside South Gatehouse)",
        "Main Lagoon (center-bottom)",
        "Willow Tea Hut (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "Far north-west corner beyond the tea hut" },
        { label: "B", position: "top-center", hint: "Directly north of the Main Lagoon" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West bank, above the Willow Tea Hut" },
        { label: "E", position: "center", hint: "Central island/peninsula above the Main Lagoon" },
        { label: "F", position: "middle-right", hint: "East bank, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of the South Gatehouse" },
      ],
    },
    transcript_text: `Welcome to the Civic Recreation Complex and Wetland Reserve! Please take a look at your site plan so we can trace the main facilities before you head out onto the trails.

You'll arrive at the South Gatehouse at the bottom center of the map, where our Visitor Kiosk stands ready with trail maps. Straight ahead shimmers the Main Lagoon, and over to your left in the bottom-left corner is the Willow Tea Hut.

If you've brought bicycles or want to rent a family cruiser, turn immediately right just inside the South Gatehouse. The Cycle Hire & Repair Shed sits in the bottom-right corner, right next to the perimeter fence.

Now, walk past the Visitor Kiosk and follow the western bank on your left. Directly above the Willow Tea Hut, in the middle-left section overlooking the reeds, you'll find the Timber Heron Hide—bring binoculars for this quiet spot. Keep walking straight north past the hide into the top-left corner, and you'll reach the Outdoor Amphitheatre, where ranger talks are held in summer.

Returning to the center of the reserve, right in the middle of the map above the Main Lagoon sits the Glass Conservatory, linked by two arched footbridges. Directly behind it at the very top-center of the site is the Woodland Picnic Meadow, shaded by mature oaks.

Finally, head over to the eastern bank on your right. In the middle-right area, directly opposite the Heron Hide across the water, is the Boathouse & Rowing Jetty. And if you continue north into the top-right corner, you'll discover the Children's Nature Playground, built from fallen logs and rope bridges.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Cycle Hire & Repair Shed located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right inside the South Gatehouse leads to the bottom-right corner, Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Timber Heron Hide?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Directly above the Willow Tea Hut in the middle-left section is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Outdoor Amphitheatre?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Walking north past the Heron Hide into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Woodland Picnic Meadow?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the central Glass Conservatory (E) at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Boathouse & Rowing Jetty situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right area directly opposite the Heron Hide (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-11-p5",
    passage_title: "Conversations on Wetland Ecology & Park Maintenance",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Ranger: David, I noticed the reed-cutting crew cleared almost half the western bank yesterday. Did we mean to take out that much vegetation before April?
Ecologist: Actually, yes—we deliberately alternated thirty-meter strips along the west bank. When old reeds collapse into the water every winter, they slowly turn the shallow pond into dry mud. Cutting half each season keeps open water for diving ducks while leaving dense stalks standing for nesting warblers.
Ranger: That makes sense. Should we leave the cut bundles piled near the footpath?
Ecologist: Better to haul them to the composting yard behind the depot; otherwise, nutrients wash straight back into the lagoon and trigger summer algae blooms.

Extract 2
Manager: Thanks for meeting, Sofia. Our summer kayaking lessons are hugely popular, yet parents keep asking why we don't allow motorized rescue boats on the main lagoon during busy weekends.
Sofia: A petrol outboard motor stirs up bottom silt, clouds the water, and frightens wading birds off the mudflats. What we need is a quiet electric-trolling launch kept on standby at the jetty—it gives instructors fast emergency reach with zero exhaust and almost no wake.
Manager: Is the battery range enough for a full eight-hour weekend shift?
Sofia: Easily. We only launch it for rescues or towing tired beginners, and it recharges overnight from the solar panels on the boathouse roof.

Extract 3
Teacher: Excuse me, I'm bringing thirty primary pupils next Tuesday for the wetland science trail. Is there any chance we can eat packed lunches inside the Glass Conservatory if it rains?
Coordinator: Unfortunately, we can't host school lunches inside the Conservatory because dropped crumbs attract mice that nibble our rare orchid seedlings.
Teacher: Oh, I completely understand. Where should we go if there's a downpour?
Coordinator: We'll reserve the heated Orchard Classroom for your group between twelve and one—it has long wooden tables, sink access for handwashing, and direct cover from the coach drop-off bay.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why does the ecologist cut reeds in alternating strips?",
        options_json: [
          "To widen the footpath for joggers",
          "To maintain open water without removing all nesting cover",
          "To collect roofing material for the hides",
          "To stop frogs from entering the main lagoon",
        ],
        correct_answer: "To maintain open water without removing all nesting cover",
        explanation: "Cutting half prevents the pond from silting into mud while leaving dense stalks for nesting warblers.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: Why must cut reeds be moved to the composting yard?",
        options_json: [
          "They block emergency vehicle access.",
          "Visitors complained about the smell.",
          "Leaving them beside the water can cause algae blooms.",
          "Dry reeds create a summer fire hazard.",
        ],
        correct_answer: "Leaving them beside the water can cause algae blooms.",
        explanation: "Nutrients from rotting bundles wash back into the lagoon and trigger summer algae blooms.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why does Sofia oppose using a petrol rescue boat on the lagoon?",
        options_json: [
          "Fuel costs exceed the kayaking budget.",
          "It disturbs sediment, water clarity, and birds.",
          "The jetty is too narrow for petrol engines.",
          "Instructors lack the required boat licence.",
        ],
        correct_answer: "It disturbs sediment, water clarity, and birds.",
        explanation: "Sofia explains a petrol motor stirs up bottom silt, clouds the water, and frightens wading birds.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How will the proposed electric launch be powered?",
        options_json: [
          "By swappable batteries carried from reception",
          "By a diesel generator behind the sheds",
          "By solar panels mounted on the boathouse roof",
          "By wind turbines near the cricket pitch",
        ],
        correct_answer: "By solar panels mounted on the boathouse roof",
        explanation: "Sofia states it recharges overnight from the solar panels on the boathouse roof.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why are school lunches prohibited inside the Glass Conservatory?",
        options_json: [
          "There are no tables or chairs inside.",
          "High humidity spoils packed food.",
          "Food crumbs attract pests that damage orchids.",
          "The space is reserved for adult art classes.",
        ],
        correct_answer: "Food crumbs attract pests that damage orchids.",
        explanation: "Dropped crumbs attract mice that nibble the rare orchid seedlings.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What solution does the coordinator offer in case of rain?",
        options_json: [
          "Setting up gazebos beside the lagoon",
          "Reserving the Orchard Classroom at lunchtime",
          "Opening the Visitor Kiosk staff room",
          "Allowing pupils to eat on the coach",
        ],
        correct_answer: "Reserving the Orchard Classroom at lunchtime",
        explanation: "The coordinator offers to reserve the heated Orchard Classroom between twelve and one.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-11-p6",
    passage_title: "Lecture: Designing Urban Sponge Parks & Civic Wetlands",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon. Today we are examining a quiet but far-reaching revolution in municipal landscape design: the deliberate shift from manicured, concrete-edged city parks toward multifunctional "sponge parks" and constructed civic wetlands that actively manage urban stormwater while enriching local biodiversity and community wellbeing.

For much of the twentieth century, urban engineers treated rainwater as a nuisance to be expelled from streets as rapidly as possible. Roadways were graded steeply toward storm drains, and natural rivers were confined within rigid concrete channels. Whenever an unusually intense cloudburst struck, however, those narrow pipes overwhelmed downstream treatment plants, sending untreated urban runoff directly into local streams and estuaries.

Contemporary landscape architects invert that logic entirely. Instead of rushing water off the land, a civic wetland slows, spreads, and naturally filters it. At the top of a catchment, permeable pavements and sunken bioswales capture street runoff before it ever reaches a municipal sewer. As water enters the park, it passes first through a deep sediment forebay—a rocky basin that traps heavy grit, tyre dust, and fallen leaves so finer marsh zones downstream do not gradually clog.

From the forebay, water meanders gently through shallow planted terraces known as reed beds. Here, the submerged roots of cattails, irises, and sedges host dense colonies of microscopic bacteria that break down dissolved nitrates and urban oils naturally. Because the water moves slowly across broad, sunlit shelves, suspended clay particles settle out, leaving the outflow remarkably clear by the time it reaches the central recreation lagoon.

Designing such an ecological machine for public use requires balancing wildlife protection with human curiosity. Rather than erecting tall chain-link fences that alienate visitors, planners use natural moats and dense thorny shrubs to keep dogs and footsteps away from sensitive heron rookeries. Meanwhile, elevated timber boardwalks allow schoolchildren and joggers to cross right over the marsh without compacting the delicate peat soil underneath.

Even seasonal extremes are built into the blueprint. During dry summer weeks, when rapid evaporation lowers pond levels, wide stepping-stone terraces emerge as informal amphitheatres for outdoor concerts, community yoga, or evening sketching classes. During heavy autumn storms, those exact same stone terraces submerge safely to hold thousands of cubic meters of excess floodwater without damaging nearby pathways. By uniting hydraulic engineering, long-term ecological restoration, and everyday neighbourhood recreation in a single living landscape, civic wetlands prove that essential urban infrastructure can be simultaneously resilient, educational, and deeply restorative.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Traditional 20th-century engineering treated urban rainwater as a ______ to be removed quickly. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "nuisance",
        explanation: "The lecture states that urban engineers 'treated rainwater as a nuisance to be expelled as rapidly as possible.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "At the park entrance, a rocky sediment ______ traps heavy grit and fallen leaves. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "forebay",
        explanation: "Water passes first through 'a deep sediment forebay' that traps heavy grit and leaves.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Microscopic ______ living on submerged plant roots break down dissolved nitrates and oils. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "bacteria",
        explanation: "Submerged roots 'host dense colonies of microscopic bacteria that break down dissolved nitrates.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Planners protect bird rookeries using natural moats and thorny ______ instead of chain-link fences. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "shrubs",
        explanation: "Planners use 'natural moats and dense thorny shrubs' to keep dogs and footsteps away.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Elevated boardwalks let visitors cross the marsh without compacting the ______ soil. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "peat",
        explanation: "Elevated boardwalks let people cross 'without compacting the delicate peat soil underneath.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In dry summers, exposed stepping-stone ______ double as seating for outdoor classes. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "terraces",
        explanation: "During dry weeks, 'wide stepping-stone terraces emerge as informal amphitheatres.'",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // PAPER 12: STUDENT UNION BUILDING & DESIGN FAIR (ml-l-12-p1 .. ml-l-12-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-12-p1",
    passage_title: "Everyday Situations at the Student Union Building & Design Fair",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Woman: Excuse me, is this the queue for the industrial design portfolio reviews?
Man: This line is for printing exhibition badges. Portfolio reviews are taking place upstairs on the mezzanine, just past the glass staircase, and sign-in closes at ten-fifteen.
Woman: Oh, thank goodness I asked—I'll head straight up!

Extract 2
Man: Hi, I left a black sketchpad on one of the tables near the 3D-printing booths about an hour ago. Has it been turned in?
Woman: Someone brought in a black sketchbook, though it has a bright orange elastic band around it and a silver sticker on the cover.
Man: Ah, mine has a plain black cover with my initials stamped in the corner. I'll check the café seating area then.

Extract 3
Announcement: Attention Design Fair guests. Because of a brief audio calibration in the Main Auditorium, the keynote talk on sustainable packaging will start fifteen minutes later than scheduled, at one-fifteen. Meanwhile, the student furniture showcase is open right now in the West Atrium.

Extract 4
Woman: Hello, I'd like to buy two day passes for the Design Fair—one for myself and one for my brother, who's a university student.
Man: General visitor passes are ten pounds, and students with a valid campus ID pay half price, so five pounds for your brother. That's fifteen pounds in total, including access to all workshops.

Extract 5
Man: Hey Zara, are we still meeting at the Union Coffee Bar before the ceramics demo?
Woman: Actually, the espresso machine broke down an hour ago, so they're only serving bottled cold drinks and there's a huge queue. Let's grab herbal tea from the rooftop kiosk instead.
Man: Good idea—the view up there is nicer anyway.

Extract 6
Woman: Student Union events desk, how can I help?
Caller: Hi, I booked a seat for Friday's typography workshop at two, under the name Rustamov. Could I switch to Saturday morning?
Woman: Saturday morning's typography session is completely full, I'm afraid, but we have two spots left on Saturday afternoon at three-thirty.
Caller: Saturday at three-thirty is fine, please move my booking there.

Extract 7
Man: Excuse me, where do we collect the printed exhibition catalogues?
Woman: We were handing them out by the south revolving doors earlier, until the delivery crates blocked the hallway. Now there's a dedicated table inside the Bookstore opposite the lifts.

Extract 8
Woman: Please keep your student lanyard visible whenever you enter the Fabrication Lab during the fair. Technicians are checking passes at the double doors, and visitors without a lanyard have to wait for an escorted group tour.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Where should the woman go for portfolio reviews?",
        options_json: [
          "To the badge printing desk",
          "Upstairs to the mezzanine",
          "Outside the glass staircase",
          "To the ground-floor atrium",
        ],
        correct_answer: "Upstairs to the mezzanine",
        explanation: "The man directs her upstairs to the mezzanine, just past the glass staircase.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why does the man decide to check the café seating area?",
        options_json: [
          "The lost property desk is closed.",
          "His friend saw the pad near the café.",
          "The handed-in sketchbook does not match his.",
          "The 3D-printing booths have been cleared.",
        ],
        correct_answer: "The handed-in sketchbook does not match his.",
        explanation: "The handed-in sketchbook has an orange elastic band and silver sticker, whereas his is plain black with initials.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What can visitors attend immediately according to the announcement?",
        options_json: [
          "The keynote talk on sustainable packaging",
          "The student furniture showcase",
          "An audio calibration demonstration",
          "A panel in the Main Auditorium",
        ],
        correct_answer: "The student furniture showcase",
        explanation: "The keynote talk is delayed by 15 minutes, while the student furniture showcase is open right now in the West Atrium.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much will the woman pay in total for both passes?",
        options_json: [
          "Five pounds",
          "Ten pounds",
          "Fifteen pounds",
          "Twenty pounds",
        ],
        correct_answer: "Fifteen pounds",
        explanation: "One general pass (10 pounds) plus one student pass at half price (5 pounds) equals fifteen pounds.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why does Zara suggest going to the rooftop kiosk?",
        options_json: [
          "The Union Coffee Bar is closed for cleaning.",
          "The ceramics demo was moved to the roof.",
          "The coffee bar's espresso machine is broken.",
          "The rooftop kiosk gives free tea to students.",
        ],
        correct_answer: "The coffee bar's espresso machine is broken.",
        explanation: "Zara explains the espresso machine broke down an hour ago and there is a huge queue.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: When will the caller attend the typography workshop?",
        options_json: [
          "Friday at 2:00 p.m.",
          "Saturday morning",
          "Saturday at 3:30 p.m.",
          "Sunday afternoon",
        ],
        correct_answer: "Saturday at 3:30 p.m.",
        explanation: "Saturday morning is full, so the caller moves the booking to Saturday afternoon at 3:30.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where are exhibition catalogues currently handed out?",
        options_json: [
          "By the south revolving doors",
          "Inside the Bookstore",
          "Next to the delivery crates",
          "At the main reception desk",
        ],
        correct_answer: "Inside the Bookstore",
        explanation: "Because delivery crates blocked the hallway, the catalogue table moved inside the Bookstore opposite the lifts.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: What happens if a visitor arrives at the Fabrication Lab without a lanyard?",
        options_json: [
          "They must buy a replacement at reception.",
          "They cannot enter the building at all.",
          "They must wait for an escorted group tour.",
          "They can show a digital receipt instead.",
        ],
        correct_answer: "They must wait for an escorted group tour.",
        explanation: "Visitors without a lanyard have to wait for an escorted group tour.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-12-p2",
    passage_title: "Annual Student Design Fair Steward Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning everyone, and welcome to the steward briefing for the Student Union's Annual Design Fair. Before the industry guests arrive at the main doors, let's check a few updated details so everyone gives consistent answers.

First, the opening ribbon-cutting was listed on the digital schedule for nine-thirty, but the Dean of Architecture is still in transit from the airport, so it will now take place at ten o'clock in the central foyer. Please remind early visitors that the textile exhibition upstairs is already open to browse.

Second, for anyone asking about the hands-on screen-printing booth: guests do not need to bring their own tote bags, as blank cotton bags are donated by the alumni association. However, every student steward working near the ink tables should wear a grey apron—not the white lab coat from engineering week, today we're using grey aprons from the studio cupboard.

Third, the afternoon panel on sustainable footwear has changed rooms. Instead of Seminar Room B, where the projector bulb blew this morning, the panel will be held in the Council Chamber on the second floor. It has tiered seating for eighty guests.

Fourth, our guest workshop on packaging prototypes with Elena Novak begins at two-thirty in Studio Six. Entry was originally advertised at six pounds, yet a local design agency sponsored the materials, so admission is free—though attendees need a paper pass, as places are limited to twenty people.

Finally, if visitors ask about late-evening transport, the campus loop minibus runs every fifteen minutes from the north courtyard until eleven. Tell passengers to wait beside the red sculpture near the bike shelter.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The opening ceremony will now take place at ______ a.m. in the central foyer. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ten",
        explanation: "Although the digital schedule says 9:30, the speaker confirms it will now take place at ten o'clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Stewards stationed near the ink tables must wear a grey ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "apron",
        explanation: "The speaker specifies that stewards near the ink tables should wear a grey apron.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The sustainable footwear panel has been moved to the ______ Chamber. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Council",
        explanation: "Instead of Seminar Room B, the panel will be held in the Council Chamber.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Elena Novak's packaging prototype workshop is in Studio ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Six",
        explanation: "The workshop begins at 2:30 in Studio Six.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Elena Novak's workshop is restricted to a maximum of ______ participants. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "twenty",
        explanation: "Places for the workshop are limited to twenty people.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Passengers for the campus loop minibus should wait beside the ______ sculpture. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "red",
        explanation: "Passengers are told to wait beside the red sculpture near the bike shelter.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-12-p3",
    passage_title: "Exhibitor & Visitor Feedback on the Student Design Fair",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: As a final-year product design student, exhibiting my folding desk lamp in the Student Union atrium was nerve-wracking at first, yet the fair's layout made chatting with visitors effortless. Because the booths were arranged in wide, open clusters instead of narrow rows, three different studio recruiters stopped to test my prototype switch and asked for my portfolio link. That single afternoon led to two summer internship interviews.

Speaker 2: I loved the creativity on display—especially the recycled-paper chairs—but the acoustics in the central hall made holding a normal conversation almost impossible. Whenever the DJ near the entrance turned up the background music, sound bounced straight off the concrete ceiling and drowned out the student presenters. Moving live music outside to the courtyard would let people actually hear the design pitches.

Speaker 3: Honestly, what stood out for me was the zero-waste setup across the entire building. Usually, trade fairs leave mountains of single-use foam boards and plastic banners in skips by Sunday night. Here, every exhibitor used modular cardboard display walls that folded flat for reuse, and even the café switched to returnable ceramic mugs. It felt refreshing to see sustainability practised, not just printed on posters.

Speaker 4: I travelled ninety minutes by train specifically to attend the afternoon woodworking and laser-cutting demos, only to find out at the door that all workshop slots had been booked out three days earlier on an internal university portal. Non-students weren't warned about that on the public flyer, so I ended up wandering the stalls for an hour and heading home early.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Loud background music made it hard to hear exhibitors.
B. Unclear booking rules left external visitors disappointed.
C. The open booth layout helped generate real career opportunities.
D. Practical waste-reduction measures matched the event's values.
E. Lighting inside the exhibition hall distorted fabric colours.
F. Food prices at the Student Union café were unreasonable.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 1 says the wide, open booth clusters made chatting effortless and led to two summer internship interviews.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Loud background music made it hard to hear exhibitors.
B. Unclear booking rules left external visitors disappointed.
C. The open booth layout helped generate real career opportunities.
D. Practical waste-reduction measures matched the event's values.
E. Lighting inside the exhibition hall distorted fabric colours.
F. Food prices at the Student Union café were unreasonable.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 2 complains that DJ music bounced off the concrete ceiling and drowned out student presenters.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Loud background music made it hard to hear exhibitors.
B. Unclear booking rules left external visitors disappointed.
C. The open booth layout helped generate real career opportunities.
D. Practical waste-reduction measures matched the event's values.
E. Lighting inside the exhibition hall distorted fabric colours.
F. Food prices at the Student Union café were unreasonable.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 3 praises the modular cardboard walls and returnable ceramic mugs as real sustainability in practice.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Loud background music made it hard to hear exhibitors.
B. Unclear booking rules left external visitors disappointed.
C. The open booth layout helped generate real career opportunities.
D. Practical waste-reduction measures matched the event's values.
E. Lighting inside the exhibition hall distorted fabric colours.
F. Food prices at the Student Union café were unreasonable.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 4 travelled 90 minutes only to learn workshops were pre-booked on an internal portal without warning on the flyer.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-12-p4",
    passage_title: "Student Union Building & Design Fair Ground-Floor Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Student Union Building — Design Fair Ground Floor",
      entrance: "South Revolving Doors (Bottom Center)",
      landmarks: [
        "Welcome Desk (just inside South Revolving Doors)",
        "Central Foyer (center-bottom)",
        "Union Coffee Bar (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "Far north-west corner beyond the coffee bar" },
        { label: "B", position: "top-center", hint: "Directly north of the Central Foyer" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West corridor, above the Union Coffee Bar" },
        { label: "E", position: "center", hint: "Middle of the floor, above the Central Foyer" },
        { label: "F", position: "middle-right", hint: "East corridor, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of the South Revolving Doors" },
      ],
    },
    transcript_text: `Welcome to the Student Union Building for our Annual Design Fair! Let's take a quick look at the ground-floor plan so you can find every studio and exhibition zone with ease.

You enter through the South Revolving Doors at the bottom center of the map, right in front of the Welcome Desk. Straight ahead opens the Central Foyer, and to your left in the bottom-left corner sits the Union Coffee Bar.

If you need to pick up a printed exhibition catalogue before exploring, turn immediately right as you pass the Welcome Desk. The Campus Bookstore occupies the bottom-right corner, right next to the main entrance.

Now walk back to the Central Foyer and head down the western corridor on your left. Directly above the Union Coffee Bar, in the middle-left section, is the Ceramics & Glass Studio, where live wheel-throwing demos run every hour. Continue straight north past the studio into the top-left corner, and you'll find the Screen-Printing Workshop, equipped with long ink tables.

Returning to the heart of the building, right in the center above the Foyer stands the Student Furniture Showcase, arranged on low birch platforms. Directly behind it at the very top-center of the map is the Main Auditorium, where all keynote lectures take place.

Finally, cross over to the eastern wing on your right. In the middle-right hall, directly opposite the Ceramics Studio, we've placed the 3D-Printing & Fabrication Lab. And if you continue north into the top-right corner, you'll reach the Career & Portfolio Lounge, where visiting studios meet graduating students.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Campus Bookstore located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right past the Welcome Desk leads to the bottom-right corner, Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Ceramics & Glass Studio?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Directly above the Union Coffee Bar in the middle-left section is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Screen-Printing Workshop?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing north past the Ceramics Studio into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Main Auditorium?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the central Student Furniture Showcase (E) at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the 3D-Printing & Fabrication Lab situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right hall directly opposite the Ceramics Studio (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-12-p5",
    passage_title: "Conversations on Student Union Spaces & Design Education",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Tutor: Amir, I've reviewed your prototype chair for the Design Fair. The steam-bent ash backrest looks remarkably clean, though I'm slightly concerned about how it behaves when someone leans back sharply.
Student: Really? I tested it with forty-kilogram weights on the seat pan yesterday, and the joints didn't creak at all.
Tutor: Static downward weight isn't the issue—it's lateral twisting when a visitor shifts sideways. Before Friday's public opening, add a slim brass cross-brace beneath the seat frame. It won't spoil your minimalist silhouette, and it'll stop any wobble during heavy fair traffic.
Student: Good catch—I'll machine the brace in the workshop this afternoon.

Extract 2
President: Thanks for joining me, Hannah. Our Student Union building stays open until midnight during exam season, yet energy bills tripled over winter because students leave empty club rooms lit up with heaters running.
Hannah: We checked the booking logs last week. Half the time, a society books a seminar room for two hours, finishes in forty minutes, and forgets to switch off the wall panel. If we link room keycards to occupancy sensors, lights and radiators automatically drop to standby ten minutes after the last person leaves.
President: Won't students get annoyed if the lights snap off while they're quietly reading?
Hannah: Not if we use dual-sensor units that detect tiny movements—plus a gentle five-second dim warning before power-down.

Extract 3
Exhibitor: Excuse me, I'm displaying delicate hand-painted porcelain tableware at Stall Twelve, and I'm a little worried about leaving everything out on the display table overnight before Sunday's second day. Does the Union lock the main atrium securely?
Coordinator: Yes, campus security locks all exterior doors promptly at nine, and night-shift porters patrol every floor every hour. However, because cleaning crews vacuum the foyer early in the morning before exhibitors arrive, we strongly advise anyone with fragile pieces to pack them into labelled crates and store them inside the locked cloakroom behind reception overnight.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: What weakness does the tutor identify in Amir's chair prototype?",
        options_json: [
          "The backrest wood is poorly finished.",
          "It may wobble under sideways twisting forces.",
          "The seat pan cannot support forty kilograms.",
          "The brass frame looks overly complicated.",
        ],
        correct_answer: "It may wobble under sideways twisting forces.",
        explanation: "The tutor warns that lateral twisting when someone shifts sideways is the issue, not static downward weight.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: What does the tutor advise Amir to do before Friday?",
        options_json: [
          "Replace the ash backrest with metal",
          "Fit a slim brass cross-brace under the seat",
          "Put a 'do not sit' sign on the prototype",
          "Re-test the chair with heavier weights",
        ],
        correct_answer: "Fit a slim brass cross-brace under the seat",
        explanation: "The tutor recommends adding a slim brass cross-brace beneath the seat frame.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why have Student Union winter energy bills risen sharply?",
        options_json: [
          "Exam season hours were extended past midnight.",
          "Old radiators cannot be turned down manually.",
          "Empty club rooms are left with lights and heating on.",
          "Too many societies host late-night concerts.",
        ],
        correct_answer: "Empty club rooms are left with lights and heating on.",
        explanation: "Societies often finish early and forget to switch off wall panels, leaving empty rooms lit and heated.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How does Hannah's proposal avoid startling quiet readers?",
        options_json: [
          "By keeping desk lamps permanently powered",
          "By using sensitive motion detectors and a dim warning",
          "By asking security guards to check rooms first",
          "By disabling sensors during exam weeks",
        ],
        correct_answer: "By using sensitive motion detectors and a dim warning",
        explanation: "Dual-sensor units detect tiny movements and give a gentle five-second dim warning before powering down.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why does the coordinator advise packing away fragile porcelain overnight?",
        options_json: [
          "The main atrium doors are not locked at night.",
          "Security porters do not patrol Stall Twelve.",
          "Early-morning cleaning crews vacuum near the stalls.",
          "Damp air in the atrium can crack porcelain.",
        ],
        correct_answer: "Early-morning cleaning crews vacuum near the stalls.",
        explanation: "Even though the building is locked and patrolled, cleaning crews vacuum the foyer early in the morning.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Where should the exhibitor store packed crates overnight?",
        options_json: [
          "Underneath Stall Twelve's table",
          "In the locked cloakroom behind reception",
          "Inside the Main Auditorium backstage",
          "In the basement car park",
        ],
        correct_answer: "In the locked cloakroom behind reception",
        explanation: "The coordinator advises storing labelled crates inside the locked cloakroom behind reception.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-12-p6",
    passage_title: "Lecture: Designing Adaptable Student Union Architecture",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon. Today we are examining how university student union buildings have evolved over recent decades from rigid, single-purpose administrative blocks into highly adaptable social hubs and creative laboratories capable of hosting everything from quiet exam revision to full-scale public design fairs.

In the nineteen-sixties, campus unions were frequently designed around fixed, heavy partitions. A debating chamber, a darkroom, and a canteen were walled off with solid concrete masonry, reflecting a predictable calendar of student clubs and societies. Within two decades, however, those rigid floor plans became functionally obsolete. Digital photography replaced chemical darkrooms, acoustic coffeehouses gave way to robotics societies, and universities found themselves paying exorbitant sums to knock down load-bearing walls every time student culture shifted unexpectedly.

Contemporary campus architects avoid that trap by embracing structural clarity. Rather than scattering heavy support columns across the interior, modern student unions place primary steel trusses along the outer perimeter, creating vast, column-free floor plates inside. Interior dividers are constructed as lightweight, track-mounted screens that two staff members can slide aside in just a few minutes—turning four small seminar rooms into a single open exhibition hall for a weekend design fair.

Equally critical is the infrastructure hidden underfoot. Anyone organizing an industrial design showcase knows the hazard of trailing extension cords taped across walkways. Today's union buildings incorporate a raised access floor system—essentially a grid of removable steel tiles resting thirty centimeters above the concrete slab. Power outlets, high-speed fibre cables, and compressed-air lines for workshop tools can be popped up at any meter-square grid point, then tucked neatly away when the exhibition ends.

Acoustic management in such open, multi-use spaces requires careful material choices. A bustling student union needs energetic buzz in its ground-floor atrium, yet quiet concentration on the mezzanine study balconies above. Architects achieve this gradient by wrapping upper balcony soffits in micro-perforated timber slats backed by mineral wool, while leaving the lower social stairwells exposed. Sound energy is absorbed as it rises, preventing café chatter from spilling into reading zones without sealing students behind isolating glass walls.

Finally, the best student unions treat the building itself as a living teaching tool. Exposed steel structural joints, visible rainwater harvesting pipes, and colour-coded ventilation ducts allow architecture, sustainability, and engineering undergraduates to study how their own campus works in real time—measuring airflow, tracking energy meters, and turning everyday student life into an ongoing, hands-on lesson in thoughtful, adaptable design.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "1960s student unions became costly to remodel because rooms were divided by solid ______ walls. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "concrete",
        explanation: "The lecture notes rooms were 'walled off with solid concrete masonry,' making remodelling expensive.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Placing steel trusses on the outer ______ creates wide, column-free interiors. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "perimeter",
        explanation: "Modern unions 'place primary steel trusses along the outer perimeter.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Lightweight, track-mounted ______ allow staff to merge seminar rooms into an exhibition hall. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "screens",
        explanation: "Interior dividers are 'lightweight, track-mounted screens' that slide aside in minutes.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "A raised floor grid of removable ______ lets organizers place power outlets anywhere without trailing cords. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "tiles",
        explanation: "A raised access floor system uses 'a grid of removable steel tiles.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Upper study balconies absorb rising café noise using perforated timber slats backed by mineral ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "wool",
        explanation: "Balcony soffits are wrapped in 'micro-perforated timber slats backed by mineral wool.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Visible structural joints and colour-coded ______ ducts turn the building into a live learning tool. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "ventilation",
        explanation: "The lecture mentions 'colour-coded ventilation ducts' for students to study in real time.",
        difficulty: "hard",
      },
    ],
  },
];
