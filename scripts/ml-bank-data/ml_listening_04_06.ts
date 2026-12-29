import type { MlListeningPart } from "./types.ts";

export const ML_LISTENING_04_06: MlListeningPart[] = [
  // =========================================================================
  // PAPER 4: CITY LIBRARY & ECO-PARK (ml-l-04-p1 .. ml-l-04-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-04-p1",
    passage_title: "Everyday Situations at the City Library & Eco-Park",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Visitor: Excuse me, I'd like to borrow this architecture book, but the self-checkout screen says my library card is blocked.
Librarian: Let me look up your account. Ah, you have two overdue history magazines from last month, which automatically pauses borrowing until they're returned—there's no fine, though, since we abolished late fees in January.

Extract 2
Man: Hi, I reserved a quiet study pod for three o'clock, under the name Alimov. Is it ready?
Woman: Pod Four on the second floor is free, yes, though the power socket in that booth is being repaired this afternoon. If you need to charge a laptop, I can move you to Pod Seven instead.
Man: Pod Seven would be great, thanks.

Extract 3
Announcement: Visitors to the Eco-Park are advised that the wooden boardwalk around Heron Marsh will be closed until four o'clock today while rangers clear fallen willow branches after last night's windstorm. The lakeside gravel path remains fully open.

Extract 4
Woman: Good morning, how much is it to hire a tandem bicycle for two hours?
Man: Tandem bikes are twelve pounds for the first hour and eight pounds for each additional hour. You'll also need to leave a twenty-pound refundable key deposit, which we return when you bring the bike back before dusk.

Extract 5
Man: Hey Laylo, are we still meeting at the library's rooftop reading garden at five?
Woman: Actually, it's started drizzling, and they lock the terrace doors whenever the tiles get slippery. Let's meet in the ground-floor periodical lounge by the coffee machine instead.
Man: Good idea—see you there in ten minutes.

Extract 6
Librarian: City Library archives desk, how can I help?
Caller: Hello, I'd like to view the 1920s city tramway photographs on Thursday morning.
Librarian: Archival boxes must be requested at least twenty-four hours in advance. Since Thursday is two days away, I can have them waiting in the Reading Room from nine-thirty if you email your reader number.

Extract 7
Woman: Excuse me, where can I refill my reusable water bottle inside the Eco-Park?
Man: There used to be a fountain beside the bike shed, but it's disconnected for winter. Walk past the visitor center toward the butterfly meadow, and you'll see a blue hydration station next to the picnic tables.

Extract 8
Man: Please remember to switch your phone to silent before entering the third-floor silent study hall. Even vibrating alerts carry across the wooden desks, and staff will ask anyone taking calls inside to step out into the stairwell.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why is the visitor's library card currently blocked?",
        options_json: [
          "He owes an unpaid late fee.",
          "His annual membership has expired.",
          "He has not returned two magazines.",
          "He reached the maximum book limit.",
        ],
        correct_answer: "He has not returned two magazines.",
        explanation: "The librarian explains that two overdue history magazines automatically pause borrowing until they are returned.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why does the man accept Pod Seven?",
        options_json: [
          "Pod Four is already occupied.",
          "Pod Four has a faulty power socket.",
          "Pod Seven is on a quieter floor.",
          "Pod Seven has a larger desk.",
        ],
        correct_answer: "Pod Four has a faulty power socket.",
        explanation: "The power socket in Pod Four is being repaired, so the man moves to Pod Seven to charge his laptop.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why is the wooden boardwalk around Heron Marsh closed?",
        options_json: [
          "Rangers are clearing storm debris.",
          "The marsh water level is too high.",
          "New wooden planks are being painted.",
          "Migrating birds are nesting nearby.",
        ],
        correct_answer: "Rangers are clearing storm debris.",
        explanation: "The announcement states rangers are clearing fallen willow branches after last night's windstorm.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much does the rental itself cost for two hours, excluding the deposit?",
        options_json: [
          "Twelve pounds",
          "Sixteen pounds",
          "Twenty pounds",
          "Twenty-four pounds",
        ],
        correct_answer: "Twenty pounds",
        explanation: "Twelve pounds for the first hour plus eight pounds for the second hour equals twenty pounds.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why do the speakers change their meeting place?",
        options_json: [
          "The rooftop garden closes at five.",
          "Rain has made the terrace unsafe.",
          "The coffee machine upstairs is broken.",
          "A book club booked the rooftop.",
        ],
        correct_answer: "Rain has made the terrace unsafe.",
        explanation: "Laylo says it started drizzling and staff lock the terrace doors whenever the tiles get slippery.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: What must the caller do to view the 1920s photographs on Thursday?",
        options_json: [
          "Pay an archive handling fee",
          "Bring a letter of introduction",
          "Email their reader number",
          "Arrive before nine o'clock",
        ],
        correct_answer: "Email their reader number",
        explanation: "The librarian says the boxes can be waiting from 9:30 if the caller emails their reader number.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where is the working water refill station located?",
        options_json: [
          "Beside the bicycle shed",
          "Inside the visitor center",
          "Next to the picnic tables",
          "At the main park gate",
        ],
        correct_answer: "Next to the picnic tables",
        explanation: "The man directs her past the visitor center toward the butterfly meadow to a blue station next to the picnic tables.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: What are visitors asked to do in the third-floor silent study hall?",
        options_json: [
          "Leave their bags in lockers",
          "Turn off phone vibration as well",
          "Book desks at the reception",
          "Use headphones for laptops",
        ],
        correct_answer: "Turn off phone vibration as well",
        explanation: "The speaker says to switch phones to silent because even vibrating alerts carry across the wooden desks.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-04-p2",
    passage_title: "Eco-Park Autumn Volunteering Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning, everyone, and welcome to the Eco-Park's annual Autumn Clean-Up and Planting Day. Before we hand out tools, please listen carefully to a few practical updates so everything runs smoothly.

First, our schedule has shifted slightly because of the morning mist. We had planned to start the tree-planting session at nine o'clock, but the soil is still a little frosty, so we'll begin at ten instead. In the meantime, hot tea and biscuits are waiting inside the wooden barn.

Second, every volunteer must sign the attendance clipboard and collect a pair of waterproof gloves from the supply table. Earlier brochures mentioned bringing your own boots, which is helpful if you have them, though we also have spare sizes in the shed.

Third, our main planting area has changed. Originally we were going to plant young oak saplings along the eastern ridge, but that slope is waterlogged after Tuesday's rain. Instead, we'll be working in the south meadow, right behind the duck pond.

Fourth, at one-thirty, Dr. Karimova will lead a short wildlife talk on native hedgehogs. Previously this talk was held in the greenhouse, which only fits twenty people, so we have moved it to the pavilion, where up to forty-five guests can sit comfortably.

Finally, if you drove here today, please note that the North Gate closes promptly at five. All tools should be rinsed at the outdoor tap and returned to the blue trailer before you leave.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Because of frost, the tree-planting session will now start at ______ a.m. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ten",
        explanation: "The speaker says they will begin at ten instead of nine o'clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Every volunteer should pick up a pair of waterproof ______ from the supply table. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "gloves",
        explanation: "Volunteers must collect a pair of waterproof gloves from the supply table.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The oak saplings will now be planted in the ______ meadow. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "south",
        explanation: "Instead of the eastern ridge, planting will take place in the south meadow.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Dr. Karimova's afternoon talk will focus on native ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "hedgehogs",
        explanation: "Dr. Karimova will lead a short wildlife talk on native hedgehogs.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The wildlife talk has been relocated to the ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "pavilion",
        explanation: "They moved the talk from the greenhouse to the pavilion.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Volunteers must return rinsed tools to the ______ trailer before leaving. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "blue",
        explanation: "All tools should be rinsed and returned to the blue trailer.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-04-p3",
    passage_title: "Residents' Views on the Renovated City Library",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I used to avoid the city library when I was writing reports because it felt dark and cramped, with only a handful of power outlets near the entrance. After the renovation, though, the new skylights and long oak tables make it my favourite place to work. I can spend four hours there without getting eye strain, and there's a socket at every single seat.

Speaker 2: Everyone talks about the shiny new café, which is nice enough, I suppose, yet I'm genuinely disappointed by what happened to the fiction shelves. Half of the classic novels I used to browse have been moved to off-site storage to make room for seminar rooms. Having to wait three days for a staff member to fetch a paperback takes away the joy of wandering the aisles.

Speaker 3: As a parent of twins, the biggest improvement for me is the soundproofing around the children's storytelling corner. Before the remodel, I was constantly whispering and shushing my kids so we wouldn't disturb adults reading newspapers nearby. Now the glass partition keeps all the laughter inside, so families can relax and enjoy weekend puppet shows guilt-free.

Speaker 4: I'm retired and rely on the library mostly for local history journals and community notices. Honestly, I wish they hadn't replaced the printed monthly events booklet with QR codes taped to the pillars. Not everyone wants to wave a phone camera around just to find out when the gardening club meets, and the touchscreens by the door are often frozen.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Moving physical books off-site has spoiled spontaneous browsing.
B. Separating noisy family areas has made visits much less stressful.
C. Better lighting and power access have improved the library as a workspace.
D. Replacing printed schedules with digital signs excludes some visitors.
E. Extended evening opening hours have helped shift workers.
F. The new café prices are too high for regular students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 1 praises the new skylights, oak tables, and power sockets at every seat for working.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Moving physical books off-site has spoiled spontaneous browsing.
B. Separating noisy family areas has made visits much less stressful.
C. Better lighting and power access have improved the library as a workspace.
D. Replacing printed schedules with digital signs excludes some visitors.
E. Extended evening opening hours have helped shift workers.
F. The new café prices are too high for regular students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 2 is disappointed that classic novels were moved to off-site storage, ruining the joy of wandering the aisles.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Moving physical books off-site has spoiled spontaneous browsing.
B. Separating noisy family areas has made visits much less stressful.
C. Better lighting and power access have improved the library as a workspace.
D. Replacing printed schedules with digital signs excludes some visitors.
E. Extended evening opening hours have helped shift workers.
F. The new café prices are too high for regular students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 3 appreciates the soundproofing and glass partition around the children's corner so families can relax.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Moving physical books off-site has spoiled spontaneous browsing.
B. Separating noisy family areas has made visits much less stressful.
C. Better lighting and power access have improved the library as a workspace.
D. Replacing printed schedules with digital signs excludes some visitors.
E. Extended evening opening hours have helped shift workers.
F. The new café prices are too high for regular students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 4 dislikes replacing printed booklets with QR codes and touchscreens that often freeze.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-04-p4",
    passage_title: "Riverside Eco-Park Visitor Grounds Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Riverside Eco-Park — Visitor Grounds Map",
      entrance: "South Gate (Bottom Center)",
      landmarks: [
        "Ticket & Info Kiosk (just inside South Gate)",
        "Willow Pond (center-bottom)",
        "Riverfront Promenade (along the top edge)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "North-west corner beside the Riverfront Promenade" },
        { label: "B", position: "top-center", hint: "Directly north of the central lawn" },
        { label: "C", position: "top-right", hint: "North-east corner overlooking the river" },
        { label: "D", position: "middle-left", hint: "West path, left of the Willow Pond" },
        { label: "E", position: "center", hint: "Central lawn, directly north of Willow Pond" },
        { label: "F", position: "middle-right", hint: "East path, right of the Willow Pond" },
        { label: "G", position: "bottom-right", hint: "East of the South Gate" },
      ],
    },
    transcript_text: `Welcome to the Riverside Eco-Park! Please unfold your park map so we can orient ourselves before you explore the trails.

You enter through the South Gate at the bottom center of the map, right next to the Ticket and Information Kiosk. Directly ahead of the kiosk lies Willow Pond, and running along the very top of the park is the Riverfront Promenade.

If you're travelling with young children, turn right immediately after passing the kiosk. In the bottom-right corner, just east of the South Gate, you'll find the Adventure Playground, built entirely from fallen cedar logs.

Now, walk back past the kiosk and take the western path to the left of Willow Pond. In the middle-left clearing sits the Butterfly Dome, a heated glasshouse filled with native wildflowers. If you continue straight north from the Butterfly Dome all the way to the top-left corner beside the Riverfront Promenade, you'll reach the Birdwatching Tower, which has binoculars mounted on the upper deck.

Moving back toward the middle of the grounds, directly north of Willow Pond on the open central lawn is the Solar Pavilion, where our afternoon workshops take place. Directly behind the Solar Pavilion at the top-center edge of the map is the Herb & Pollinator Garden, famous for its lavender beds.

Finally, head over to the eastern side of the park. In the middle-right area, to the right of Willow Pond, stands the Compost & Recycling Demo Yard. And if you follow that path up into the top-right corner overlooking the river, you'll find the Wooden Boat Jetty, where electric canoes depart every hour.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Adventure Playground located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning right immediately after the kiosk into the bottom-right corner leads to Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Butterfly Dome?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "On the western path to the left of Willow Pond in the middle-left clearing is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Birdwatching Tower?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing straight north from the Butterfly Dome to the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Solar Pavilion?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "E",
        explanation: "Directly north of Willow Pond on the open central lawn is Zone E.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Wooden Boat Jetty situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "C",
        explanation: "Following the eastern path up into the top-right corner overlooking the river leads to Zone C.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-04-p5",
    passage_title: "Conversations on Library Digitization & Urban Ecology",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Archivist: I've just finished scanning the first batch of nineteenth-century municipal maps, David, and we have a small dilemma.
David: Don't tell me the flatbed scanner damaged the paper?
Archivist: No, the originals are completely safe. The issue is file size: at ultra-high resolution, each map takes up nearly two gigabytes, which will fill our public web server within a month if we upload raw files.
David: Right, so we should keep the uncompressed master files on our offline backup drive for researchers, and publish lightweight compressed versions online for general visitors.
Archivist: Exactly—that gives everyone fast loading times without sacrificing preservation quality, and we can still generate custom high-res exports whenever a historian submits a formal request.

Extract 2
Ranger: Thanks for joining the Eco-Park committee meeting, Nadia. Residents have been asking why we stopped mowing the northern meadow twice a month.
Nadia: Well, short grass looks tidy from the footpath, yet frequent mowing destroys the seed heads that finches and beetles depend on through autumn. Since we switched to cutting only once in late October, wildflower variety has doubled.
Ranger: That makes total ecological sense, though some walkers still complain that the tall grass looks neglected.
Nadia: We can solve that easily by mowing a neat one-metre border along the path edges and putting up small wooden signs explaining that the inner meadow is a managed wildlife habitat.

Extract 3
Student: Excuse me, I'm writing a thesis on community seed libraries, and I heard the City Library launched one last spring. How does it work?
Coordinator: Borrowers pick up up to five packets of vegetable or flower seeds in March, grow them at home, and—if the harvest goes well—return dried seeds from their healthiest plants in autumn.
Student: What happens if a beginner's crop fails and they have nothing to bring back?
Coordinator: There's no penalty at all. Experienced local gardeners usually donate surplus seeds each season, which keeps the cabinet stocked for newcomers, and we also label each drawer by sunlight needs and planting depth.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: What problem do the speakers face with the scanned maps?",
        options_json: [
          "The scanner tore several fragile pages.",
          "The high-resolution files are too large for the web server.",
          "Researchers cannot read the faded ink.",
          "The offline backup drive has stopped working.",
        ],
        correct_answer: "The high-resolution files are too large for the web server.",
        explanation: "Each map takes up nearly two gigabytes, which would fill the public web server within a month.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: What solution do they agree on?",
        options_json: [
          "Scan fewer maps each month",
          "Delete the uncompressed files after uploading",
          "Store master files offline and post smaller files online",
          "Restrict web access to university researchers",
        ],
        correct_answer: "Store master files offline and post smaller files online",
        explanation: "David suggests keeping uncompressed master files on the offline backup drive and publishing compressed versions online.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why did the Eco-Park reduce mowing in the northern meadow?",
        options_json: [
          "To save fuel and staff overtime",
          "To protect seed heads for birds and insects",
          "Because the mowing tractor broke down",
          "To prevent soil erosion near the river",
        ],
        correct_answer: "To protect seed heads for birds and insects",
        explanation: "Nadia explains frequent mowing destroys seed heads that finches and beetles depend on.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How does Nadia propose addressing visitors' complaints?",
        options_json: [
          "Close the northern footpath during summer",
          "Return to mowing the whole meadow monthly",
          "Trim path edges and add explanatory signs",
          "Plant bright ornamental flowers by the gate",
        ],
        correct_answer: "Trim path edges and add explanatory signs",
        explanation: "She suggests mowing a one-metre border along the path and adding signs explaining the wildlife habitat.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What are borrowers expected to do in autumn if their plants succeed?",
        options_json: [
          "Pay a small fee for next spring's packets",
          "Bring back dried seeds from their best plants",
          "Donate fresh vegetables to the library café",
          "Write a short report on soil conditions",
        ],
        correct_answer: "Bring back dried seeds from their best plants",
        explanation: "Borrowers return dried seeds from their healthiest plants in autumn.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: How does the seed library stay stocked when beginners' crops fail?",
        options_json: [
          "The city council buys commercial packets.",
          "Borrowers must pay a replacement deposit.",
          "Experienced gardeners contribute extra seeds.",
          "The library limits loans to returning members.",
        ],
        correct_answer: "Experienced gardeners contribute extra seeds.",
        explanation: "Experienced local gardeners donate surplus seeds each season, keeping the cabinet stocked.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-04-p6",
    passage_title: "Lecture: The Evolution of Public Libraries as Civic Anchors",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good morning, everyone. Today's lecture traces how public libraries have transformed over the past century—from tightly guarded repositories of printed books into flexible civic anchors that support digital literacy, ecological awareness, and neighbourhood resilience.

In the late nineteenth century, municipal libraries were often designed like classical temples. Heavy stone staircases led up to hushed halls where librarians acted primarily as gatekeepers, fetching volumes from closed stacks that the public was not permitted to browse directly. Borrowing privileges were frequently restricted to ratepayers or residents who could afford a guarantor, meaning working-class families often felt intimidated before they even crossed the threshold.

During the twentieth century, the introduction of open shelving revolutionized how readers interacted with knowledge. Allowing visitors to pull books directly from the shelves encouraged serendipity—the pleasant accident of discovering an unexpected subject while searching for something else. At the same time, dedicated children's rooms with low furniture and colourful storybooks signaled that libraries belonged to the entire community, not merely scholars.

Over the last two decades, pessimists repeatedly predicted that smartphones and search engines would render physical libraries obsolete. Yet visitor statistics tell a far more nuanced story. While routine reference queries have largely migrated online, demand for shared physical space has surged. Remote workers, students from crowded apartments, and job seekers rely on libraries for reliable broadband, quiet concentration, and face-to-face assistance with complex government forms.

Equally striking is the rise of what urban sociologists call the "library of things." Rather than lending only novels and journals, progressive branches now circulate thermal imaging cameras for checking home insulation, sewing machines, musical instruments, and gardening tools. By enabling dozens of households to share equipment that might otherwise sit unused in a cupboard for eleven months of the year, libraries actively reduce domestic waste and household expenses.

Architecturally, modern branches are also embracing ecological design. Rainwater harvested from green roofs is filtered to irrigate adjacent community gardens, while passive ventilation chimneys draw cool night air through reading rooms, cutting summer electricity demand. Furthermore, emergency planners increasingly designate central libraries as cooling shelters during extreme heatwaves, because they offer air-conditioned seating, drinking water, and trusted staff without requiring anyone to buy a coffee or show an admission ticket. In short, the library remains one of the rare indoor spaces where citizenship, rather than consumption, is the only requirement for entry. As cities confront rising living costs and social isolation, investing in welcoming, adaptable public libraries is not an outdated luxury—it is essential civic infrastructure that strengthens everyday neighbourhood life for every generation.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "In the late 19th century, readers could not browse directly because books were kept in closed ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "stacks",
        explanation: "The lecture states librarians fetched volumes from closed stacks that the public could not browse directly.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Open shelving encouraged ______, helping readers discover unexpected topics. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "serendipity",
        explanation: "Pulling books directly from shelves 'encouraged serendipity.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Although reference questions moved online, demand for reliable ______ and quiet study space has grown. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "broadband",
        explanation: "Remote workers, students, and job seekers rely on libraries for reliable broadband.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Some libraries lend thermal cameras so residents can inspect home ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "insulation",
        explanation: "Branches circulate thermal imaging cameras for checking home insulation.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Green roofs collect ______ that is filtered to water nearby community gardens. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "Rainwater",
        explanation: "The lecture mentions 'Rainwater harvested from green roofs is filtered to irrigate adjacent community gardens.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "During severe heatwaves, central libraries frequently serve as public cooling ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "shelters",
        explanation: "Emergency planners designate central libraries as cooling shelters during extreme heatwaves.",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // PAPER 5: UNIVERSITY ORIENTATION & ART GALLERY (ml-l-05-p1 .. ml-l-05-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-05-p1",
    passage_title: "Everyday Situations at University Orientation & the Art Gallery",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Student: Excuse me, is this the queue for collecting new student ID cards?
Staff: This line is only for international students whose visas still need checking. Domestic undergraduates should go to Desk Three in the marquee outside, where cards are printed on the spot.

Extract 2
Woman: Hi, I bought a ticket for the two o'clock Impressionist exhibition tour, but my train was delayed and I just got here at two-fifteen. Can I join the group?
Man: The two o'clock tour is already inside Gallery Four, and we don't allow late entry once the doors shut. However, I can transfer your ticket free of charge to the three-thirty tour.

Extract 3
Announcement: Attention first-year students. The campus bookshop will extend its hours until seven o'clock tonight so everyone can pick up laboratory coats and chemistry manuals. Remember to bring your course registration email to claim the ten percent orientation discount.

Extract 4
Man: Hello, how much is the audio guide for the sculpture exhibition?
Woman: The handheld guide is four pounds for adults, or two pounds fifty with a student card. If you'd rather use your own smartphone and headphones, you can download our gallery app for free using the lobby Wi-Fi.

Extract 5
Woman: Hey Timur, are you coming to the photography society's welcome talk at six?
Man: I'd love to, except my academic advisor scheduled a compulsory course-planning meeting at five-forty-five. I'll drop by the society's stall at tomorrow's clubs fair instead to put my name down.

Extract 6
Receptionist: University Health Center, how may I help you?
Caller: Hi, I'm a new postgraduate student and I need to register with a campus doctor. Should I walk in this afternoon?
Receptionist: You don't need to queue in person. Just upload a photo of your passport and accommodation letter through the student portal, and we'll confirm your registration by email within two days.

Extract 7
Man: Excuse me, where is the cloakroom for large backpacks? The gallery guard asked me to check mine in.
Woman: Take the stairs down to the basement, turn left past the gift shop, and you'll see the staffed lockers beside the restrooms. It doesn't cost anything—just keep the numbered token safe.

Extract 8
Woman: Before we begin the campus walking tour, please note that photography is welcome in the courtyards and café, though we ask you not to take pictures inside the medical research wing out of respect for ongoing laboratory work.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Where should domestic undergraduate students go to get their ID cards?",
        options_json: [
          "To the end of the current queue",
          "To the international visa office",
          "To Desk Three in the outside marquee",
          "To the main library reception",
        ],
        correct_answer: "To Desk Three in the outside marquee",
        explanation: "Staff direct domestic undergraduates to Desk Three in the marquee outside.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What will the woman do after missing the start of the 2:00 p.m. tour?",
        options_json: [
          "Join the group quietly in Gallery Four",
          "Buy a new ticket at half price",
          "Wait for the 3:30 p.m. tour instead",
          "Request a full refund at the desk",
        ],
        correct_answer: "Wait for the 3:30 p.m. tour instead",
        explanation: "The attendant offers to transfer her ticket free of charge to the three-thirty tour.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What must students show at the campus bookshop to get a discount?",
        options_json: [
          "Their chemistry manual",
          "Their course registration email",
          "A paper orientation flyer",
          "Their accommodation key",
        ],
        correct_answer: "Their course registration email",
        explanation: "Students must bring their course registration email to claim the ten percent orientation discount.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How can visitors listen to the audio guide without paying?",
        options_json: [
          "By showing a student card",
          "By downloading the gallery app",
          "By borrowing headphones at the exit",
          "By joining a volunteer-led group",
        ],
        correct_answer: "By downloading the gallery app",
        explanation: "Visitors can use their own smartphone and headphones to download the gallery app for free.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why can't Timur attend the photography society's welcome talk?",
        options_json: [
          "He lost his camera charger.",
          "He has a mandatory advisor meeting.",
          "He is working a part-time shift.",
          "He already joined another club.",
        ],
        correct_answer: "He has a mandatory advisor meeting.",
        explanation: "Timur's academic advisor scheduled a compulsory course-planning meeting at 5:45.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: How should the caller register with the campus doctor?",
        options_json: [
          "Visit the clinic before four o'clock",
          "Call back tomorrow morning",
          "Upload documents on the student portal",
          "Bring paper forms to the accommodation office",
        ],
        correct_answer: "Upload documents on the student portal",
        explanation: "The receptionist advises uploading a passport photo and accommodation letter through the student portal.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where are the staffed lockers for backpacks located?",
        options_json: [
          "Next to the main entrance",
          "Inside the gift shop",
          "In the basement beside the restrooms",
          "On the second-floor landing",
        ],
        correct_answer: "In the basement beside the restrooms",
        explanation: "Visitors go down to the basement, turn left past the gift shop, and find staffed lockers beside the restrooms.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: Where are tour participants asked NOT to take photographs?",
        options_json: [
          "In the main courtyard",
          "Inside the campus café",
          "In the medical research wing",
          "Outside the university gates",
        ],
        correct_answer: "In the medical research wing",
        explanation: "The guide asks visitors not to take pictures inside the medical research wing.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-05-p2",
    passage_title: "Art Gallery Student Open Night Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good afternoon, everyone, and thank you for helping host tonight's University Art Gallery Student Open Night. We expect over four hundred freshers to visit between six and nine, so let's review a few last-minute changes.

First, the welcoming speech by the Dean of Arts was originally listed on the posters for six-fifteen, but her flight was delayed, so we have pushed it back to six-forty-five on the grand staircase. Please let early arrivals know that refreshments are already being served.

Second, at the front desk, we usually hand out glossy printed programmes, yet the delivery van only dropped off half our order. To save paper copies for older guests, encourage students to scan the QR poster for the digital map, and make sure every student receives a silver wristband upon entry so they can access the studio rooms.

Third, the live pottery demonstration has moved. Room Twelve has a ventilation issue today, so the ceramicists have set up their wheels in the courtyard, right under the covered walkway.

Fourth, at seven-thirty, curator Elena Vance will give a twenty-minute talk on modern Central Asian textiles. Entry is free, though seating in the lecture theatre is capped at sixty people, so advise students to arrive ten minutes early.

Finally, remind visitors that coats and umbrellas must be left in the cloakroom, and no flash photography is allowed near the oil paintings. Any lost items handed in tonight should be placed in the locked cabinet behind Reception.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The Dean of Arts will now give her welcoming speech at ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "six-forty-five",
        explanation: "The speech was pushed back from 6:15 to six-forty-five.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Every student should be given a ______ wristband at the entrance. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "silver",
        explanation: "Staff must make sure every student receives a silver wristband upon entry.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The live pottery demonstration has been moved to the ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "courtyard",
        explanation: "Because Room Twelve has a ventilation issue, the ceramicists set up in the courtyard.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Curator Elena Vance will speak about modern Central Asian ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "textiles",
        explanation: "Elena Vance will give a twenty-minute talk on modern Central Asian textiles.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "A maximum of ______ people can sit in the lecture theatre for the curator's talk. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "sixty",
        explanation: "Seating in the lecture theatre is capped at sixty people.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Found property should be stored in the locked ______ behind Reception. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "cabinet",
        explanation: "Lost items should be placed in the locked cabinet behind Reception.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-05-p3",
    passage_title: "First-Year Reflections on University Orientation Week",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I arrived on campus feeling pretty nervous because I didn't know a single person in my faculty. What really broke the ice for me wasn't the big evening concerts—it was the small peer-mentor coffee mornings. Being paired with a third-year engineering student who walked us to our first lab and explained which textbooks were actually worth buying took away so much anxiety.

Speaker 2: To be honest, the orientation timetable felt exhausting. Every day was packed with back-to-back campus tours, library briefings, and club fairs from nine in the morning until late at night. By Thursday I was so worn out that I skipped the academic writing workshop, which I actually needed, just to catch up on sleep in my dorm room.

Speaker 3: My favourite part of the week was the city museum and gallery pass included in our welcome pack. Having free entry during orientation encouraged a few of us from my corridor to explore downtown together on Saturday afternoon. It helped us see the city as our new home rather than just staying trapped inside the university bubble.

Speaker 4: I think the IT setup session could have been organized far better. Two hundred of us were crammed into one lecture hall trying to connect to the campus Wi-Fi at the exact same time, so the network crashed for forty minutes. A simple step-by-step video sent before we arrived would have saved everyone an hour of frustration.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Overcrowded technical sessions caused unnecessary delays.
B. Guidance from older students eased early worries.
C. Exploring local culture off-campus helped new students settle in.
D. Too many scheduled events left students overly tired.
E. Dining hall meals during orientation lacked variety.
F. Sports trials were poorly advertised to first-years.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 1 says being paired with a third-year peer mentor took away so much anxiety.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Overcrowded technical sessions caused unnecessary delays.
B. Guidance from older students eased early worries.
C. Exploring local culture off-campus helped new students settle in.
D. Too many scheduled events left students overly tired.
E. Dining hall meals during orientation lacked variety.
F. Sports trials were poorly advertised to first-years.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 2 found the packed timetable exhausting and skipped a useful workshop to sleep.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Overcrowded technical sessions caused unnecessary delays.
B. Guidance from older students eased early worries.
C. Exploring local culture off-campus helped new students settle in.
D. Too many scheduled events left students overly tired.
E. Dining hall meals during orientation lacked variety.
F. Sports trials were poorly advertised to first-years.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 3 loved using the museum and gallery pass to explore downtown with corridor mates.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Overcrowded technical sessions caused unnecessary delays.
B. Guidance from older students eased early worries.
C. Exploring local culture off-campus helped new students settle in.
D. Too many scheduled events left students overly tired.
E. Dining hall meals during orientation lacked variety.
F. Sports trials were poorly advertised to first-years.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 4 says cramming 200 students into one hall for IT setup crashed the Wi-Fi for forty minutes.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-05-p4",
    passage_title: "University Art Gallery Main Wing Floor Plan",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "University Art Gallery — Main Wing Floor Plan",
      entrance: "Grand Foyer Entrance (Bottom Center)",
      landmarks: [
        "Information & Ticket Desk (just inside Grand Foyer)",
        "Sculpture Atrium (center-bottom)",
        "Museum Shop (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "North-west corner gallery beyond the West Wing" },
        { label: "B", position: "top-center", hint: "North gallery directly behind the center hall" },
        { label: "C", position: "top-right", hint: "North-east corner room" },
        { label: "D", position: "middle-left", hint: "West Wing, directly above the Museum Shop" },
        { label: "E", position: "center", hint: "Central hall north of the Sculpture Atrium" },
        { label: "F", position: "middle-right", hint: "East Wing, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of the Grand Foyer Entrance" },
      ],
    },
    transcript_text: `Welcome to the University Art Gallery! Let's trace the layout of our Main Wing on your floor plan so you can find every collection easily.

You enter through the Grand Foyer at the bottom center, where the Information and Ticket Desk faces you. To your left in the bottom-left corner is the Museum Shop, and straight ahead opens the sunlit Sculpture Atrium.

If you need to leave a coat or umbrella before looking around, turn right immediately inside the Grand Foyer. The Cloakroom & Lockers occupy the bottom-right space, right beside the entrance doors.

Now, return to the Sculpture Atrium and walk into the West Wing on your left. Directly above the Museum Shop in the middle-left room is the Landscape Painting Hall, famous for its nineteenth-century mountain scenes. Continue straight north into the top-left corner, and you'll enter the Ceramic & Pottery Studio, where our live demonstrations are held.

Stepping back to the middle of the building, directly north of the Sculpture Atrium in the very center sits the Modern Photography Room, which has dimmed lighting to protect vintage prints. Directly behind it at the top-center of the plan is the Central Asian Textiles Gallery.

Finally, cross over to the East Wing on your right. In the middle-right room, directly opposite the Landscape Painting Hall, is the Student Exhibition Space, showcasing final-year degree projects. And if you continue up into the top-right corner, you'll find the Quiet Sketching Lounge, where stools and drawing boards are provided free for anyone wishing to draw.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Cloakroom & Lockers area located?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning right immediately inside the Grand Foyer leads to the bottom-right space, Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Landscape Painting Hall?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Directly above the Museum Shop in the middle-left room is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Ceramic & Pottery Studio situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing straight north from the Landscape Painting Hall into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Central Asian Textiles Gallery?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the central Modern Photography Room (E) at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Student Exhibition Space?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right room of the East Wing, opposite Zone D, is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-05-p5",
    passage_title: "Conversations on Curating Exhibitions & Student Support",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Curator: Have you seen the visitor feedback cards from our contemporary sculpture show, Samira?
Samira: Yes—people love the metalwork pieces, though nearly half the comments say the wall labels are hard to follow. Several visitors thought the technical terms sounded like they were written for art-history professors rather than undergraduates.
Curator: Fair point. We shouldn't dumb down the concepts, of course, but we can rewrite the labels in plain language and add a short "look closer" question on each card to spark curiosity.
Samira: That's a great balance—accessible without losing depth, and it should help first-time visitors feel much more confident engaging with contemporary sculpture throughout the gallery.

Extract 2
Advisor: Come in, Jasur. How are you finding your first three weeks in the architecture department?
Jasur: I'm enjoying the design studio, honestly, though I'm falling behind on the structural maths module. In high school I didn't cover calculus in much detail, and the lectures move really fast.
Advisor: You're definitely not the only one. Rather than struggling alone until midterms, I'd recommend booking two weekly drop-in sessions at the Maths Support Hub in Building B. The postgraduate tutors there specialize in bridging that exact gap.
Jasur: I didn't know that existed—I'll sign up this afternoon before my evening studio critique, and hopefully a couple of my classmates can join as well.

Extract 3
Director: Before we finalize the gallery's spring loan request, we need to check the insurance conditions for the antique silk tapestries.
Assistant: The lender's conservation team inspected our East Wing last week. They're happy with our security cameras and humidity controls, yet they flagged the tall windows facing the courtyard—even with blinds, afternoon ultraviolet light could fade the dyes.
Director: Can we install UV-filtering film on the glass before March?
Assistant: Yes, a specialist glazier quoted two days' work, which satisfies their condition completely, and the film is virtually invisible so natural gallery colours remain unchanged.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: What criticism did visitors make about the sculpture exhibition?",
        options_json: [
          "The lighting in the gallery was too dim.",
          "The wall labels used overly academic language.",
          "There were too few metalwork sculptures.",
          "The exhibition route was poorly signposted.",
        ],
        correct_answer: "The wall labels used overly academic language.",
        explanation: "Samira notes nearly half the comments say the wall labels used technical terms suited to professors.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: How do the speakers decide to improve the labels?",
        options_json: [
          "Replace all text with audio QR codes",
          "Use clearer wording and add a reflective prompt",
          "Shorten each label to a single sentence",
          "Ask undergraduate students to write them",
        ],
        correct_answer: "Use clearer wording and add a reflective prompt",
        explanation: "The curator suggests plain language plus a short 'look closer' question on each card.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why is Jasur struggling with the structural maths module?",
        options_json: [
          "He missed the first two weeks of lectures.",
          "He lacks a strong background in calculus.",
          "The studio timetable clashes with his maths class.",
          "The recommended textbook is out of print.",
        ],
        correct_answer: "He lacks a strong background in calculus.",
        explanation: "Jasur explains he did not cover calculus in much detail in high school.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What does the advisor suggest Jasur do?",
        options_json: [
          "Switch to an easier elective module",
          "Form a study group with studio classmates",
          "Attend weekly sessions at the Maths Support Hub",
          "Ask the lecturer to slow down the pace",
        ],
        correct_answer: "Attend weekly sessions at the Maths Support Hub",
        explanation: "The advisor recommends booking two weekly drop-in sessions at the Maths Support Hub in Building B.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What concern did the lender's conservation team raise about the East Wing?",
        options_json: [
          "The humidity levels fluctuate too much.",
          "Security cameras have blind spots near the door.",
          "Afternoon sunlight could damage the tapestry dyes.",
          "The display cases are not airtight.",
        ],
        correct_answer: "Afternoon sunlight could damage the tapestry dyes.",
        explanation: "They flagged the tall windows because afternoon ultraviolet light could fade the dyes.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: How will the gallery meet the lender's requirement?",
        options_json: [
          "By moving the tapestries to a windowless basement",
          "By applying UV-filtering film to the windows",
          "By keeping the courtyard blinds permanently shut",
          "By reducing the exhibition length to two weeks",
        ],
        correct_answer: "By applying UV-filtering film to the windows",
        explanation: "A specialist glazier will install UV-filtering film on the glass in two days' work.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-05-p6",
    passage_title: "Lecture: Why Campus Museums Matter in Higher Education",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon, everyone. Today we are exploring a distinctive institution that sits at the intersection of research, teaching, and public culture: the university art gallery and campus museum.

Long before public municipal museums existed in many cities, universities assembled teaching collections of paintings, coins, botanical specimens, and ethnographic objects. In the eighteenth and nineteenth centuries, however, these collections were often treated as private cabinets reserved for senior professors and visiting dignitaries. Undergraduate students rarely handled the objects, and local townspeople were seldom invited through the doors.

That model began to shift dramatically in the mid-twentieth century as educators recognized the power of object-based learning. Rather than memorizing dates from a textbook or staring at flat slides on a projector, students in history, chemistry, and design could examine brushstrokes, mineral pigments, and tool marks at close range. Today, a conservation student might analyse a sixteenth-century ceramic glaze under a microscope, while a literature class studies illuminated manuscripts to understand how books were physically produced.

Beyond formal coursework, campus galleries play a vital psychological role during the transition to university life. Orientation surveys consistently show that new students—especially those relocating from rural towns or abroad—experience intense loneliness during their first semester. Unlike noisy cafeterias or competitive sports clubs, an art gallery offers a calm, contemplative environment where visitors can spend time alone without feeling awkward, or strike up low-pressure conversations around a shared artwork.

Equally important is the gallery's function as a bridge between academia and the wider city. Many residents view university campuses as intimidating gated worlds of jargon and exams. By hosting free weekend workshops, late-night openings, and school tours, campus museums invite neighbours inside, demystifying what happens in lecture halls and laboratories.

Looking ahead, university collections face urgent questions about provenance and digital access. Curators are increasingly publishing high-resolution catalogues online so scholars across the globe can inspect fragile drawings without risking damage during transit. Simultaneously, galleries are collaborating with descendant communities to research where historical artefacts originated, ensuring transparent storytelling and ethical stewardship. Far from being dusty attics of the past, campus museums are becoming dynamic laboratories for empathy, curiosity, and civic dialogue. Whether a first-year engineering student is sketching a bronze vessel for the first time or a retired resident is attending a Sunday afternoon lecture on textile preservation, these shared galleries demonstrate that university knowledge thrives brightest when it remains open, tactile, and deeply connected to the surrounding community.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Historically, university collections were often closed to townspeople and treated as private ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "cabinets",
        explanation: "The lecture notes these collections were often treated as private cabinets reserved for professors and dignitaries.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Object-based learning lets chemistry and art students inspect mineral ______ up close. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "pigments",
        explanation: "Students could examine brushstrokes, mineral pigments, and tool marks at close range.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Surveys reveal that many first-semester students relocating from afar struggle with ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "loneliness",
        explanation: "Orientation surveys show new students experience intense loneliness during their first semester.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Campus museums help break down barriers between academia and local ______ by offering free events. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "neighbours",
        explanation: "By hosting free workshops and openings, campus museums invite neighbours inside.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Publishing digital catalogues protects fragile drawings from damage during ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "transit",
        explanation: "Scholars can inspect fragile drawings online without risking damage during transit.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Galleries work with communities to investigate artefact ______ and ensure ethical stewardship. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "provenance",
        explanation: "University collections face urgent questions about provenance and digital access.",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // PAPER 6: MOUNTAIN RESERVE & TECH HUB (ml-l-06-p1 .. ml-l-06-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-06-p1",
    passage_title: "Everyday Situations at the Mountain Reserve & Tech Hub",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Hiker: Excuse me, is the Ridge Trail to Eagle Peak open this morning?
Ranger: The lower section up to the waterfall is clear, yes, though we've closed the upper ridge above two thousand metres because of loose scree after yesterday's heavy rain.

Extract 2
Man: Hi, I booked a hot-desk in the Tech Hub for today, under the name Rustamov. Could I get the Wi-Fi password?
Receptionist: Welcome! Your pass actually gives you access to the quiet mezzanine on the second floor today, since the ground-floor coworking hall is hosting a robotics demo. Here's your badge with the network code printed on the back.

Extract 3
Announcement: Attention mountain reserve visitors. The shuttle minibus back to the valley train station will depart from the Lower Car Park at five-fifteen instead of five o'clock today to allow hikers extra time down from the lookout.

Extract 4
Woman: Good morning, I'd like to rent a pair of trekking poles and a trail map for the day.
Man: Trekking poles are five pounds a pair, and waterproof maps are three pounds to buy—though if you just want to borrow a laminated map, that's free with a five-pound deposit.

Extract 5
Man: Hey Dilnoza, are we still testing our prototype drone in the Tech Hub's outdoor courtyard at four?
Woman: Actually, the wind gusts just picked up above twenty knots, so outdoor flights are paused for safety. Let's book the indoor testing cage in Basement Two instead.
Man: Smart call—I'll reserve it on the app now.

Extract 6
Coordinator: Tech Hub events desk, how can I help?
Caller: Hi, I registered for Saturday's Python workshop, but my colleague wants to join as well. Are there any seats left?
Coordinator: Saturday's session is completely booked out, I'm afraid, though we added a repeat workshop on Sunday afternoon at two if your colleague can make that.

Extract 7
Woman: Excuse me, where can I charge my electric mountain bike at the reserve base?
Man: There used to be two sockets by the picnic shelter, but they've been upgraded. Walk behind the ranger station toward the timber barn, and you'll find four fast-charging posts under the solar canopy.

Extract 8
Man: Please remember to carry out all fruit peels and food wrappers from the alpine trails. Even biodegradable scraps attract foxes toward the footpaths and take months to break down in cold mountain air.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why is the upper section of the Ridge Trail closed?",
        options_json: [
          "Thick fog has reduced visibility.",
          "Heavy rain caused loose rocks.",
          "Snowploughs are clearing the path.",
          "A wooden bridge is being replaced.",
        ],
        correct_answer: "Heavy rain caused loose rocks.",
        explanation: "The ranger says the upper ridge is closed because of loose scree after yesterday's heavy rain.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why will the man work on the second-floor mezzanine today?",
        options_json: [
          "The ground-floor Wi-Fi is down.",
          "He requested a private meeting room.",
          "A robotics event is using the ground floor.",
          "The mezzanine has faster monitors.",
        ],
        correct_answer: "A robotics event is using the ground floor.",
        explanation: "The ground-floor coworking hall is hosting a robotics demo, so hot-desk users are on the mezzanine.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What change has been made to the shuttle minibus?",
        options_json: [
          "It will leave from the Upper Gate.",
          "It will depart fifteen minutes later.",
          "It requires advance seat booking.",
          "It will stop at an extra village.",
        ],
        correct_answer: "It will depart fifteen minutes later.",
        explanation: "The shuttle will depart at 5:15 instead of 5:00 to give hikers extra time.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much will the woman pay if she rents trekking poles and borrows a laminated map (excluding deposit)?",
        options_json: [
          "Three pounds",
          "Five pounds",
          "Eight pounds",
          "Ten pounds",
        ],
        correct_answer: "Five pounds",
        explanation: "Trekking poles cost five pounds, and borrowing a laminated map is free with a refundable deposit.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why do the speakers move their drone test indoors?",
        options_json: [
          "The outdoor courtyard is locked.",
          "Strong winds make outdoor flying unsafe.",
          "Their drone battery needs wall power.",
          "Another team reserved the courtyard.",
        ],
        correct_answer: "Strong winds make outdoor flying unsafe.",
        explanation: "Dilnoza says wind gusts picked up above twenty knots, pausing outdoor flights for safety.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: When can the caller's colleague attend the Python workshop?",
        options_json: [
          "Saturday morning",
          "Saturday afternoon",
          "Sunday at 2:00 p.m.",
          "Monday evening",
        ],
        correct_answer: "Sunday at 2:00 p.m.",
        explanation: "Saturday is booked out, so the coordinator offers a repeat workshop on Sunday afternoon at two.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where are the new electric bike charging posts located?",
        options_json: [
          "Next to the picnic shelter",
          "Inside the ranger station",
          "Under the solar canopy behind the station",
          "At the Lower Car Park entrance",
        ],
        correct_answer: "Under the solar canopy behind the station",
        explanation: "The man directs her behind the ranger station toward the timber barn to four posts under the solar canopy.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: Why should hikers pack out fruit peels?",
        options_json: [
          "They stain the limestone paths.",
          "They attract wild animals to trails.",
          "Rangers fine anyone carrying food.",
          "They block drainage ditches.",
        ],
        correct_answer: "They attract wild animals to trails.",
        explanation: "Even biodegradable scraps attract foxes toward the footpaths and break down slowly in cold air.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-06-p2",
    passage_title: "Mountain Reserve Citizen-Science Weekend Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning, everyone, and welcome to our annual Mountain Reserve Citizen-Science Weekend, co-hosted with the Valley Tech Hub. Before we head up the trail, let's go through a few key logistical updates.

First, the morning departure time has changed slightly. We originally listed eight-thirty on the website, but the valley fog is slow to lift, so our minibus convoy will leave at nine o'clock sharp from the visitor center.

Second, each survey team needs to collect a waterproof tablet from the equipment table so you can log bird sightings and stream temperatures offline. Please check that the battery is fully charged and take a spare orange whistle in case mist rolls across the valley.

Third, our main acoustic-sensor installation has been relocated. We planned to mount microphones along Pine Creek, yet snowmelt has made that bank slippery. Instead, teams will install sensors in Cedar Gorge, where the footbridge is dry and stable.

Fourth, at three-thirty back at the Tech Hub, ecologist Dr. Mansurov will host a data-mapping clinic. Originally it was limited to engineering students in Lab Two, but due to high interest we've moved it to the auditorium, which seats eighty participants comfortably.

Finally, remember to upload your field photos before six in the evening, and return all waterproof tablets to the charging trolley in the lobby. Hot soup and freshly baked bread will be served in the cafeteria once every team checks back in safely from the trails.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Because of valley fog, the minibus convoy will now depart at ______ a.m. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "nine",
        explanation: "The convoy will leave at nine o'clock sharp instead of 8:30.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Each survey team must pick up a waterproof ______ to record field data offline. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "tablet",
        explanation: "Teams need to collect a waterproof tablet from the equipment table.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "For safety in mist, teams should also carry a spare ______ whistle. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "orange",
        explanation: "The speaker advises taking a spare orange whistle.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Acoustic sensors will now be installed in ______ Gorge instead of Pine Creek. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Cedar",
        explanation: "Teams will install sensors in Cedar Gorge, where the footbridge is dry.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Dr. Mansurov's afternoon data-mapping clinic will take place in the ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "auditorium",
        explanation: "Due to high interest, the clinic moved from Lab Two to the auditorium.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The auditorium can accommodate up to ______ participants. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "eighty",
        explanation: "The auditorium seats eighty participants comfortably.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-06-p3",
    passage_title: "Startup Founders' Views on the Regional Tech Hub",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: Before we moved our three-person team into the Tech Hub, we were working out of noisy cafés and spending half our week chasing reliable internet. Here, having gigabit fibre and soundproof call booths already included in one monthly fee lets us focus entirely on shipping our software. Honestly, the predictable infrastructure alone is worth every penny.

Speaker 2: I appreciate the modern glass offices, yet I feel the hub's networking events have lost their spark. Every Friday mixer seems to attract the exact same dozen founders pitching the same ideas, while local manufacturers and hospital buyers rarely show up. Without potential customers in the room, those evenings start feeling like an echo chamber.

Speaker 3: What surprised me most wasn't the office space—it was the hardware prototyping workshop downstairs. Access to industrial 3D printers and laser cutters saved our agritech startup at least fifteen thousand dollars in upfront machinery costs. We tested four sensor casings in two weeks instead of waiting months for an overseas factory.

Speaker 4: The hub is fantastic if you're building software during standard nine-to-five hours, but our small robotics team often tests late into the evening. After eight o'clock, the heating shuts off automatically and the security turnstile locks out delivery couriers, which makes overnight sprints pretty uncomfortable in winter. If management wants hardware startups to thrive here, they really need to offer twenty-four-hour climate control and a simple keypad entry for late-shift deliveries.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Shared fabrication tools dramatically reduced early hardware expenses.
B. Networking events lack diverse industry buyers and clients.
C. Reliable internet and private booths let teams concentrate on work.
D. Evening building restrictions make late-night work difficult.
E. Mentorship sessions are too short for complex legal questions.
F. Parking fees around the hub discourage daily commuting.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 1 highlights gigabit fibre and soundproof call booths allowing the team to focus on shipping software.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Shared fabrication tools dramatically reduced early hardware expenses.
B. Networking events lack diverse industry buyers and clients.
C. Reliable internet and private booths let teams concentrate on work.
D. Evening building restrictions make late-night work difficult.
E. Mentorship sessions are too short for complex legal questions.
F. Parking fees around the hub discourage daily commuting.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 2 says Friday mixers attract the same founders without local manufacturers or buyers.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Shared fabrication tools dramatically reduced early hardware expenses.
B. Networking events lack diverse industry buyers and clients.
C. Reliable internet and private booths let teams concentrate on work.
D. Evening building restrictions make late-night work difficult.
E. Mentorship sessions are too short for complex legal questions.
F. Parking fees around the hub discourage daily commuting.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 3 explains that shared 3D printers and laser cutters saved at least $15,000 in machinery costs.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Shared fabrication tools dramatically reduced early hardware expenses.
B. Networking events lack diverse industry buyers and clients.
C. Reliable internet and private booths let teams concentrate on work.
D. Evening building restrictions make late-night work difficult.
E. Mentorship sessions are too short for complex legal questions.
F. Parking fees around the hub discourage daily commuting.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 4 notes that heating shuts off and turnstiles lock out couriers after eight o'clock.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-06-p4",
    passage_title: "Alpine Reserve Base Camp & Tech Hub Campus Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Alpine Reserve Base Camp — Site Map",
      entrance: "Valley Road Gate (Bottom Center)",
      landmarks: [
        "Ranger Check-In Hut (just inside Valley Road Gate)",
        "Stone Courtyard (center-bottom)",
        "Trailhead Café (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "North-west corner above the West Path" },
        { label: "B", position: "top-center", hint: "North ridge edge behind the central building" },
        { label: "C", position: "top-right", hint: "North-east corner near the pine forest" },
        { label: "D", position: "middle-left", hint: "West Path, directly above the Trailhead Café" },
        { label: "E", position: "center", hint: "Central building directly north of Stone Courtyard" },
        { label: "F", position: "middle-right", hint: "East Path, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of Valley Road Gate" },
      ],
    },
    transcript_text: `Welcome to the Alpine Reserve Base Camp! Before you set off with your survey gear, let's walk through the site map so everyone knows where each facility sits.

You arrive through the Valley Road Gate at the bottom center of the map, with the Ranger Check-In Hut directly in front of you. To your left in the bottom-left corner is the Trailhead Café, and straight ahead lies the open Stone Courtyard.

If you arrived by electric bike or need emergency gear, turn immediately right inside the Valley Road Gate. In the bottom-right corner sits the E-Bike Charging Canopy, equipped with four fast-charging posts.

Now, head back to the Stone Courtyard and take the West Path on your left. Directly above the Trailhead Café in the middle-left building is the Gear Rental Barn, where trekking poles and waterproof tablets are stored. Continue straight north along the West Path into the top-left corner, and you'll reach the Weather Monitoring Station, marked by its tall wind mast.

Returning to the middle of the camp, directly north of the Stone Courtyard in the very center stands the Tech Hub Field Lab, where researchers analyse satellite imagery. Directly behind the Field Lab along the top-center edge is the Panoramic Viewing Deck overlooking the gorge.

Finally, cross over to the East Path on your right. In the middle-right building, directly opposite the Gear Rental Barn, is the Mountain Rescue Clinic. And if you continue up into the top-right corner near the pine forest, you'll find the Timber Lecture Lodge, where Dr. Mansurov's workshops are held.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the E-Bike Charging Canopy located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning right inside the Valley Road Gate into the bottom-right corner leads to Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Gear Rental Barn?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Directly above the Trailhead Café in the middle-left building is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Weather Monitoring Station situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing north along the West Path into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Tech Hub Field Lab?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "E",
        explanation: "Directly north of the Stone Courtyard in the very center is Zone E.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Mountain Rescue Clinic?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right building on the East Path, opposite the Gear Rental Barn, is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-06-p5",
    passage_title: "Conversations on Alpine Conservation & Sensor Networks",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Engineer: Farhod, we've run into a battery snag with the remote weather sensors we mounted near the glacier last month.
Farhod: Don't tell me the solar panels got buried under early snow?
Engineer: Actually, the panels are clear, but sub-zero nights are draining the standard lithium cells twice as fast as lab tests predicted. Half the nodes went offline before sunrise yesterday.
Farhod: Let's swap them for cold-rated batteries wrapped in foam insulation sleeves, and set the sensors to transmit data every two hours instead of every fifteen minutes. That should stretch charge life through January without losing any critical temperature trends across the glacier ridge.

Extract 2
Ranger: Thanks for meeting, Malika. Visitor numbers to the alpine lakes jumped thirty percent this summer, and the gravel shoreline is starting to erode.
Malika: That's tough—we don't want to ban hikers, yet hundreds of boots trampling the bank every weekend wash mud straight into fish spawning beds.
Ranger: What if we build a raised timber walkway along the wettest fifty metres and install low rope barriers on either side?
Malika: That works well: hikers still get the lake view, while the shoreline grasses can recover undisturbed, and we can post a trail map showing why the barriers are there to protect young trout.

Extract 3
Mentor: So, Anvar, your team's wildlife-camera app won second prize at the hackathon! Are you planning to launch it for rangers next month?
Anvar: Not quite yet. Right now our image model identifies snow leopards accurately in bright daylight, yet it struggles with blurry night-vision frames and often mistakes mountain goats for wolves when mist drifts past the lens.
Mentor: Wise to hold back. Gather another thousand tagged night-time images from the reserve's archive and retrain the classifier before rolling it out in the field, because rangers need dependable alerts rather than false alarms during winter patrols, and we can run a shadow test next month.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why did half of the weather sensors go offline before sunrise?",
        options_json: [
          "Snow covered the solar panels.",
          "Freezing temperatures drained the batteries rapidly.",
          "Wild animals chewed through the cables.",
          "The wireless transmitter lost signal.",
        ],
        correct_answer: "Freezing temperatures drained the batteries rapidly.",
        explanation: "The engineer explains that sub-zero nights are draining the standard lithium cells twice as fast as predicted.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: Besides insulating cold-rated batteries, what will the speakers change?",
        options_json: [
          "Move the sensors to a lower altitude",
          "Install larger wind turbines",
          "Reduce how often the sensors send data",
          "Collect data manually once a week",
        ],
        correct_answer: "Reduce how often the sensors send data",
        explanation: "Farhod suggests setting sensors to transmit every two hours instead of every fifteen minutes.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What problem has increased tourism caused at the alpine lakes?",
        options_json: [
          "Litter has blocked the outlet stream.",
          "Trampled banks are washing mud into fish habitats.",
          "Campers have cut down young pine trees.",
          "Boats are disturbing nesting waterbirds.",
        ],
        correct_answer: "Trampled banks are washing mud into fish habitats.",
        explanation: "Malika notes hundreds of boots trampling the bank wash mud straight into fish spawning beds.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How do they plan to protect the shoreline without banning visitors?",
        options_json: [
          "Charge a higher entry fee on weekends",
          "Add a raised walkway and rope barriers",
          "Close the lake trail until next autumn",
          "Require hikers to join guided groups",
        ],
        correct_answer: "Add a raised walkway and rope barriers",
        explanation: "The ranger proposes a raised timber walkway along the wettest fifty metres with low rope barriers.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why is Anvar delaying the release of the wildlife-camera app?",
        options_json: [
          "The reserve lacks cellular coverage.",
          "Rangers prefer paper sighting logs.",
          "The model misidentifies animals in night footage.",
          "The hackathon rules forbid commercial use.",
        ],
        correct_answer: "The model misidentifies animals in night footage.",
        explanation: "Anvar says it struggles with blurry night-vision frames and mistakes mountain goats for wolves.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What does the mentor advise Anvar to do next?",
        options_json: [
          "Retrain the model using archived night photos",
          "Upgrade the reserve's trail cameras",
          "Focus only on daytime bird species",
          "Hire a professional software firm",
        ],
        correct_answer: "Retrain the model using archived night photos",
        explanation: "The mentor advises gathering another thousand tagged night-time images from the archive to retrain the classifier.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-06-p6",
    passage_title: "Lecture: Conservation Technology in High-Altitude Reserves",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon, everyone. Today we are examining how modern conservation technology is transforming wildlife monitoring and trail management in high-altitude mountain reserves.

Historically, studying elusive alpine species such as snow leopards or ibex required months of arduous fieldwork. Biologists had to hike steep ridges in harsh weather, checking plaster footprints in mud or setting up heavy film cameras that could hold only thirty-six exposures before needing a manual roll change. Because rugged terrain limited where researchers could travel, vast valleys remained ecological blind spots for decades.

Over the past fifteen years, rugged digital camera traps and acoustic recorders have dramatically widened that observational window. Motion-triggered infrared cameras can now sit strapped to a boulder for six months, silently capturing thousands of images without disturbing shy predators. Paired with solar-powered acoustic sensors, these networks also record bird calls and detect illegal chainsaw noise or gunfire across remote canyons in real time.

However, collecting millions of images creates a new bottleneck: human fatigue. Reviewing tens of thousands of photographs triggered by swaying grass or passing clouds used to consume months of graduate-student labour. Here, machine-learning software developed at regional tech hubs has proven transformative. Automated classifiers filter out empty frames in seconds, flagging only verified animal sightings for biologists to inspect.

Beyond wildlife tracking, satellite imagery and drone mapping help park managers protect fragile alpine meadows from erosion. By comparing high-resolution elevation models year after year, rangers can spot where spring snowmelt is carving deep gullies across popular footpaths and reroute hikers onto durable bedrock before permanent damage occurs.

Yet technology is never a standalone cure. Remote sensors still fail in blizzards, and algorithms trained in one mountain range often stumble when deployed in another with different vegetation or lighting. Most importantly, conservationists emphasize that local shepherds and mountain villagers remain indispensable partners. Combining satellite alerts with indigenous knowledge of seasonal grazing routes produces far better outcomes than software alone—proving that the smartest reserve blends high-tech sensors with human stewardship. When engineers at valley tech hubs sit down beside park rangers, village elders, and university ecologists to co-design field tools, conservation becomes both scientifically rigorous and culturally grounded. Ultimately, protecting fragile alpine ecosystems demands not only sharper algorithms and sturdier batteries, but also sustained trust between the laboratories that build the instruments and the communities who call the mountains home, ensuring technology serves both nature and local livelihoods for decades to come.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Early researchers tracked alpine animals by inspecting plaster ______ left in mud. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "footprints",
        explanation: "The lecture mentions biologists checked plaster footprints in mud.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Modern infrared cameras can remain attached to a ______ for months without disturbing wildlife. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "boulder",
        explanation: "Motion-triggered infrared cameras sit strapped to a boulder for six months.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Solar acoustic sensors help rangers detect bird songs as well as illegal ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "gunfire",
        explanation: "Sensors record bird calls and detect illegal chainsaw noise or gunfire.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Automated classifiers save researchers time by removing ______ frames triggered by wind or clouds. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "empty",
        explanation: "Automated classifiers filter out empty frames in seconds.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Comparing elevation models lets rangers spot gullies carved by spring ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "snowmelt",
        explanation: "Rangers spot where spring snowmelt is carving deep gullies across footpaths.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Effective mountain conservation pairs sensor alerts with local knowledge of grazing ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "routes",
        explanation: "Combining satellite alerts with indigenous knowledge of seasonal grazing routes produces better outcomes.",
        difficulty: "hard",
      },
    ],
  },
];
