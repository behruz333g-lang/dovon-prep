import type { MlListeningPart } from "./types.ts";

export const ML_LISTENING_01_03: MlListeningPart[] = [
  // =========================================================================
  // PAPER 1: COMMUNITY SPORTS CENTER (ml-l-01-p1 .. ml-l-01-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-01-p1",
    passage_title: "Everyday Situations Around the Community Sports Center",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Woman: Excuse me, I'm trying to sign up for the evening yoga class, but the online portal says it's full.
Man: Let me check the live roster for you. Ah, someone cancelled their Tuesday spot ten minutes ago, so I can put you down right now if you have your membership card.
Woman: Brilliant, here it is.

Extract 2
Man: Hi, is this the lost property desk? I left my navy gym bag near the squash courts around noon.
Woman: We did have a navy bag handed in, though it has a bright yellow luggage tag on the handle and a pair of running shoes inside.
Man: Oh, mine has a red strap and only a towel and water bottle. I'll check the changing rooms then.

Extract 3
Announcement: Attention swimmers. Due to routine filter maintenance in the Olympic pool, lanes one through four will remain closed until two o'clock this afternoon. Lap swimmers are welcome to use the leisure pool at no extra charge during this period.

Extract 4
Woman: Good morning, I'd like to rent two badminton rackets and a tube of shuttlecocks for an hour.
Man: Sure. Rackets are three pounds each, and shuttlecocks are two pounds for a pack of three. Just leave a refundable ten-pound deposit at the counter, and bring everything back before five.

Extract 5
Man: Hey Maya, are we still meeting at the climbing wall after work?
Woman: Actually, I twisted my ankle slightly on the treadmill this morning, so I'd rather skip climbing today. How about we grab a smoothie at the center café instead?
Man: Sounds sensible—let's do that at six.

Extract 6
Woman: Receptionist speaking. How can I help?
Caller: Hi, I booked a tennis court for Saturday at ten, under the name Karimov. Could I push it back to eleven-thirty?
Woman: Saturday at eleven-thirty is already taken, I'm afraid, but we have an indoor court free at one o'clock.
Caller: One o'clock works fine, thank you.

Extract 7
Man: Excuse me, does the number fourteen bus stop right outside the sports center?
Woman: It used to, before the roadworks started last month. Now you need to walk past the car park to the corner of Oak Street, where the temporary shelter is set up.

Extract 8
Woman: Remember to bring a padlock if you're using the lockers downstairs. The coin-operated ones were replaced last week, and the new digital ones aren't active until next Monday, so personal padlocks are required for now.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why is the woman able to join the evening yoga class?",
        options_json: [
          "The instructor added extra spaces.",
          "Another member recently withdrew.",
          "The online portal had a technical error.",
          "She is registering for a morning session instead.",
        ],
        correct_answer: "Another member recently withdrew.",
        explanation: "The man explains that someone cancelled their Tuesday spot ten minutes ago, creating an opening.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why does the man decide to check the changing rooms?",
        options_json: [
          "The lost property desk is closed.",
          "His bag was seen near the showers.",
          "The handed-in bag does not match his.",
          "His running shoes were stolen.",
        ],
        correct_answer: "The handed-in bag does not match his.",
        explanation: "The handed-in navy bag has a yellow tag and running shoes, whereas his has a red strap, a towel, and a water bottle.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What should lap swimmers do until two o'clock?",
        options_json: [
          "Wait in the spectator gallery",
          "Use the leisure pool instead",
          "Pay an extra fee for lane five",
          "Return after five o'clock",
        ],
        correct_answer: "Use the leisure pool instead",
        explanation: "The announcement states lap swimmers may use the leisure pool at no extra charge until 2:00 p.m.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much will the woman pay for the rental itself, excluding the deposit?",
        options_json: [
          "Five pounds",
          "Six pounds",
          "Eight pounds",
          "Ten pounds",
        ],
        correct_answer: "Eight pounds",
        explanation: "Two rackets at three pounds each (6 pounds) plus one tube of shuttlecocks (2 pounds) equals eight pounds.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why does Maya suggest meeting at the café?",
        options_json: [
          "She injured her ankle earlier.",
          "The climbing wall is under repair.",
          "She has to finish work late.",
          "She forgot her climbing shoes.",
        ],
        correct_answer: "She injured her ankle earlier.",
        explanation: "Maya says she twisted her ankle slightly on the treadmill that morning and prefers to skip climbing.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: When will the caller's tennis court booking now take place?",
        options_json: [
          "At 10:00 a.m. on Saturday",
          "At 11:30 a.m. on Saturday",
          "At 1:00 p.m. on Saturday",
          "At 1:00 p.m. on Sunday",
        ],
        correct_answer: "At 1:00 p.m. on Saturday",
        explanation: "11:30 on Saturday is taken, so the caller accepts the indoor court at 1:00 p.m. on Saturday.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where must the man go to catch the number fourteen bus?",
        options_json: [
          "Directly outside the main doors",
          "To the corner of Oak Street",
          "Inside the underground car park",
          "Across from the train station",
        ],
        correct_answer: "To the corner of Oak Street",
        explanation: "Because of roadworks, the temporary bus shelter is at the corner of Oak Street past the car park.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: What do visitors currently need in order to use the downstairs lockers?",
        options_json: [
          "A digital access code",
          "Small coins",
          "Their own padlock",
          "A reception key",
        ],
        correct_answer: "Their own padlock",
        explanation: "Coin-operated locks were removed and digital ones are not active until Monday, so personal padlocks are required.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-01-p2",
    passage_title: "Summer Fitness Festival Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning everyone, and thank you for volunteering at the Community Sports Center's annual Summer Fitness Festival. Before we open the gates, let's go through a few key updates so everyone gives visitors accurate information.

First, the opening ceremony was originally printed on the flyers as starting at nine-thirty, but the mayor's office asked us to push it back slightly, so it will now begin at ten o'clock on the main lawn. Please make sure guests heading to the registration tent know that the welcome packs are ready right away.

Second, regarding the charity five-kilometer fun run: participants do not need to wear their own trainers if they want to test the sponsor's demo shoes, though they must bring a valid passport or driving licence—actually, sorry, a student card is not accepted, only a government photo ID—no, wait, let me check the memo. Yes, just a standard wristband is enough for the run itself, while a deposit is only for shoe trials. Actually, for the volunteer check-in, every helper should collect a green lanyard from the office.

Third, the outdoor basketball tournament has moved because the south courts are being resurfaced. Instead of Court B, all matches will take place in the indoor arena, which has air conditioning and seating for two hundred spectators.

Fourth, our nutrition workshop with Dr. Patel is scheduled for two-fifteen in Studio Three. Previously we charged five pounds for non-members, but thanks to a local grant, entry is completely free today, though seats are limited to thirty people.

Finally, if anyone asks about parking, the overflow field behind the stadium is open until eight in the evening. Remind drivers not to leave valuables in sight and to display the yellow permit on their dashboard.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The opening ceremony will now start at ______ a.m. on the main lawn. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ten",
        explanation: "Although flyers say 9:30, the speaker corrects this to ten o'clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Every volunteer needs to pick up a green ______ from the office. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "lanyard",
        explanation: "The briefing states: 'every helper should collect a green lanyard from the office.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The basketball matches have been relocated to the ______ arena. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "indoor",
        explanation: "Instead of Court B, all matches will take place in the indoor arena.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The nutrition workshop with Dr. Patel will be held in Studio ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Three",
        explanation: "The workshop is scheduled for 2:15 in Studio Three.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The nutrition workshop can accommodate a maximum of ______ participants. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "thirty",
        explanation: "Seats for the workshop are limited to thirty people.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Drivers using the overflow field must put a ______ permit on their dashboard. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "yellow",
        explanation: "Drivers are reminded to display the yellow permit on their dashboard.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-01-p3",
    passage_title: "Member Views on the New Sports Center App",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I've been using the sports center's new mobile app for about a month, and honestly, the biggest win for me is how quickly I can reserve a squash court. Before, I had to call reception and wait on hold during my lunch break. Now I tap twice on my phone and get an instant confirmation. I haven't bothered with the workout tracking features yet, because booking slots was all I really wanted.

Speaker 2: To be fair, the design looks modern, but I find the notification system exhausting. Every single time a spin class has a cancellation or a trainer posts a tip, my phone buzzes. I tried turning off alerts in the settings menu, yet promotional messages still slip through. Until they fix that, I'd rather just check the timetable on the website.

Speaker 3: What surprised me most wasn't the booking calendar—it's the community challenge board. Seeing neighbours log their weekly swimming distances actually motivated me to add an extra twenty laps on Fridays. I'm not usually competitive, so I didn't expect a digital leaderboard to push me, yet here I am, swimming further than I have in years.

Speaker 4: I think the developers forgot that not everyone has the latest smartphone. On my older handset, the interactive floor plan freezes whenever I try to pick a specific treadmill or bike. Reception staff are always polite when I ask them to book for me in person, of course, but it defeats the purpose of launching an app if half the screens won't load properly.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Excessive alerts make the app annoying to use.
B. Friendly competition on the app increased their exercise output.
C. The app saves time when reserving sports facilities.
D. Technical lag on older devices limits the app's usefulness.
E. The personal training videos are worth the subscription fee.
F. Customer support inside the app responds very slowly.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 1 praises how quickly they can reserve a squash court compared to calling reception.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Excessive alerts make the app annoying to use.
B. Friendly competition on the app increased their exercise output.
C. The app saves time when reserving sports facilities.
D. Technical lag on older devices limits the app's usefulness.
E. The personal training videos are worth the subscription fee.
F. Customer support inside the app responds very slowly.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 2 finds the constant notifications exhausting and says promotional messages still slip through.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Excessive alerts make the app annoying to use.
B. Friendly competition on the app increased their exercise output.
C. The app saves time when reserving sports facilities.
D. Technical lag on older devices limits the app's usefulness.
E. The personal training videos are worth the subscription fee.
F. Customer support inside the app responds very slowly.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 3 says the community challenge board motivated them to swim an extra twenty laps on Fridays.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Excessive alerts make the app annoying to use.
B. Friendly competition on the app increased their exercise output.
C. The app saves time when reserving sports facilities.
D. Technical lag on older devices limits the app's usefulness.
E. The personal training videos are worth the subscription fee.
F. Customer support inside the app responds very slowly.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 4 notes that the interactive floor plan freezes on an older handset.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-01-p4",
    passage_title: "Westside Sports Complex Ground-Floor Orientation",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Westside Sports Complex — Ground Floor Plan",
      entrance: "Main Entrance (Bottom Center)",
      landmarks: [
        "Reception Desk (just inside Main Entrance)",
        "Central Atrium (center-bottom)",
        "Café Terrace (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "Corner room beyond the Café Terrace" },
        { label: "B", position: "top-center", hint: "Directly north of the Central Atrium" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West corridor, above the Café Terrace" },
        { label: "E", position: "center", hint: "Between the Atrium and top-center" },
        { label: "F", position: "middle-right", hint: "East corridor, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of the Main Entrance" },
      ],
    },
    transcript_text: `Welcome to the Westside Sports Complex! Let's take a quick walk through the ground floor using your orientation map so you never get lost between sessions.

You'll enter through the Main Entrance at the bottom center of the plan, where the Reception Desk sits right in front of you. To your left is the Café Terrace in the bottom-left corner, and straight ahead lies the open Central Atrium.

If you're looking for the First Aid & Physiotherapy Suite, turn immediately right as you pass the Reception Desk—it occupies the bottom-right space, right beside the entrance doors so emergency crews have direct access.

Now, walk back into the Central Atrium and head toward the western corridor on your left. Just above the Café Terrace in the middle-left section is the Cycling Spin Studio, easily spotted by its glass wall. Continue straight north past the Spin Studio into the top-left corner, and you'll find the Equipment Hire Counter, where you can borrow mats and rackets.

Returning to the middle of the building, right in the center above the Atrium sits the Weightlifting Zone, which is padded with heavy rubber flooring. Directly behind it at the very top-center of the map is the Indoor Running Track—you can't miss the blue surface.

Finally, head over to the eastern side on your right. In the middle-right room, directly opposite the Spin Studio across the hall, we have the Boxing & Martial Arts Room. And if you continue up into the top-right corner, you'll reach the Sauna & Recovery Lounge, perfect after a tough workout.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the First Aid & Physiotherapy Suite located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right from Reception leads to the bottom-right space, which is Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Cycling Spin Studio?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Just above the Café Terrace in the middle-left section is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Equipment Hire Counter?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing north past the Spin Studio into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Indoor Running Track?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the central Weightlifting Zone (E) at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Boxing & Martial Arts Room situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right room directly opposite the Spin Studio (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-01-p5",
    passage_title: "Conversations on Sports Coaching & Facility Management",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Coach: Sam, I noticed you've been cutting your warm-ups short before sprint drills all week. Is everything alright, or are you feeling rushed before evening sessions?
Athlete: Honestly, Coach, I feel like ten minutes of slow jogging eats into the time we could spend on explosive block starts. My legs already feel loose and warm from cycling twenty minutes to the center.
Coach: I understand why it feels that way, yet cycling uses a completely different range of motion in your hips and calves. Skip dynamic stretches now, and by November you'll be nursing a tight hamstring pull. Let's compromise: keep the light jog to four minutes, then do six minutes of targeted drills and lunges.
Athlete: Fair enough—I definitely don't want another winter watching meets from the sidelines.

Extract 2
Manager: Thanks for meeting, Priya. Our evening electricity bill jumped eighteen percent last quarter, and the council wants us to trim operating costs without reducing public opening hours.
Priya: I've audited the main hall over the past fortnight. Right now, half the overhead floodlights stay blazing at full power even when only two badminton courts are booked at nine o'clock. If we install ceiling motion sensors per court, we'll cut lighting waste immediately.
Manager: That sounds promising, though what about the upfront installation cost and disruption to evening leagues?
Priya: The contractor can fit them on Sunday morning before we open, and energy savings mean the system pays for itself in seven months, without disturbing players at all.

Extract 3
Parent: Excuse me, my daughter joined the junior swimming squad last month, and she's suddenly quite nervous about Saturday's gala. She thinks everyone else in her lane has been competing for years.
Instructor: That's completely normal at nine years old, especially before a first event. Saturday's meet is actually an informal time-trial—there are no podium medals or elimination heats, just young swimmers racing their own personal bests in a friendly setting.
Parent: Oh, that's a huge relief. Should I tell her not to worry about touching the wall first?
Instructor: Exactly. Remind her to focus on smooth turns and steady breathing, and she'll genuinely enjoy the atmosphere alongside her teammates.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why has Sam been shortening his warm-up?",
        options_json: [
          "He arrives late to practice.",
          "He believes his commute already warms him up.",
          "He finds dynamic stretches too painful.",
          "He wants to leave training earlier.",
        ],
        correct_answer: "He believes his commute already warms him up.",
        explanation: "Sam says his legs already feel loose from cycling to the center and wants more time for sprint starts.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: What do the coach and Sam agree to do?",
        options_json: [
          "Replace jogging with extra cycling",
          "Shorten the jog and focus on targeted drills",
          "Cancel sprint drills until November",
          "Extend the total training session by ten minutes",
        ],
        correct_answer: "Shorten the jog and focus on targeted drills",
        explanation: "They compromise on a four-minute jog followed by six minutes of targeted drills.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What constraint must the sports center respect while cutting energy costs?",
        options_json: [
          "It cannot close earlier or open later.",
          "It cannot increase membership prices.",
          "It must replace all badminton courts.",
          "It must reduce staff shifts.",
        ],
        correct_answer: "It cannot close earlier or open later.",
        explanation: "The manager states the council wants to trim costs without reducing opening hours.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How does Priya justify the upfront cost of motion sensors?",
        options_json: [
          "The council offered a full subsidy.",
          "Players will pay a small lighting fee.",
          "Energy savings will recover the cost within seven months.",
          "The sensors can be installed by existing staff.",
        ],
        correct_answer: "Energy savings will recover the cost within seven months.",
        explanation: "Priya states that the installation 'pays for itself in seven months.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why is the parent's daughter anxious about Saturday's event?",
        options_json: [
          "She has never swum in a deep pool.",
          "She assumes the other swimmers are far more experienced.",
          "She forgot to practice her breathing technique.",
          "She dislikes competing in front of her parents.",
        ],
        correct_answer: "She assumes the other swimmers are far more experienced.",
        explanation: "The parent explains she thinks everyone else has been competing for years.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What makes Saturday's gala suitable for beginners?",
        options_json: [
          "Participants are grouped by age and height.",
          "Every swimmer receives a participation medal.",
          "It is a relaxed time-trial with no eliminations.",
          "Coaches swim alongside the junior squad.",
        ],
        correct_answer: "It is a relaxed time-trial with no eliminations.",
        explanation: "The instructor clarifies it is an informal time-trial with no medals or elimination heats.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-01-p6",
    passage_title: "Lecture: Designing Inclusive Public Sports Architecture",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon. Today we are examining how municipal sports architecture has evolved over the past century, shifting from monumental stadiums built primarily for passive spectators toward welcoming neighbourhood hubs designed for everyday community participation.

In the early twentieth century, urban planners frequently treated athletics as a grand civic spectacle. Massive concrete arenas were erected on the outskirts of industrial cities, surrounded by vast expanses of asphalt parking lots and linked only by infrequent tram lines. While impressive in newsreels or on television, these rigid structures often sat locked and empty for weeks between major regional tournaments, offering little practical value to ordinary residents seeking daily exercise.

By the nineteen-seventies, a markedly different design philosophy emerged in Scandinavia and gradually spread across Europe. Architects began integrating athletic halls directly into dense residential districts, placing public swimming pools and multi-use gymnasiums alongside branch libraries, youth clubs, and health clinics. Crucially, they realized that natural daylight dramatically improves how people feel during exercise. Replacing windowless brick walls with tall, north-facing glazing reduced harsh glare on court surfaces while lowering daytime heating and lighting bills.

Another major breakthrough involved acoustic engineering. Anyone who has visited an old municipal pool knows how deafening the echo of splashing water, echoing voices, and sharp whistles can be. Modern facilities incorporate perforated timber panels along the ceiling to absorb excess reverberation, making it far easier for coaches to instruct beginners—and far less overwhelming for older adults or visitors with sensory sensitivities.

Accessibility has also moved from a reluctant afterthought to a core structural principle. Rather than adding steep, awkward ramps at side entrances, contemporary centers use gentle, continuous slopes that guide wheelchair users and parents with pushchairs seamlessly from the lobby to the poolside. Changing villages now feature height-adjustable benches, contrasting door frames, and tactile floor tiles to assist guests with visual impairments.

Looking ahead, environmental sustainability is the defining metric for civic planners. The excess heat generated by ice rinks or gym ventilation systems is increasingly captured and redirected to warm nearby swimming pools, creating a closed-loop thermal network that slashes carbon emissions and annual utility expenses. In addition, modular steel frames allow interior partitions to be reconfigured as local tastes change—meaning a hall used for indoor football today can become a bouldering and climbing arena twenty years from now without demolishing the building. Ultimately, the most successful sports center is not the largest, but the most adaptable.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Early 20th-century stadiums were often built on city outskirts and surrounded by ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "asphalt",
        explanation: "The lecture notes these arenas were 'surrounded by vast expanses of asphalt.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Planners discovered that natural ______ significantly improves mood during workouts. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "daylight",
        explanation: "The speaker states: 'natural daylight dramatically improves how people feel during exercise.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Ceiling panels made of perforated ______ help reduce echo inside swimming halls. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "timber",
        explanation: "Modern facilities use 'perforated timber panels along the ceiling to absorb excess reverberation.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "To aid visitors with visual impairments, modern changing areas use ______ floor tiles. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "tactile",
        explanation: "Changing villages feature 'tactile floor tiles to assist guests with visual impairments.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Waste heat from ice rinks can be captured to warm adjacent ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "pools",
        explanation: "Captured heat is redirected 'to warm nearby swimming pools.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Modular steel frames enable interior ______ to be moved as sports trends shift. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "partitions",
        explanation: "Modular frames allow 'interior partitions to be reconfigured as local tastes change.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // PAPER 2: BOTANICAL GARDEN & SCIENCE FAIR (ml-l-02-p1 .. ml-l-02-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-02-p1",
    passage_title: "Everyday Situations at the Botanical Garden & Science Fair",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Visitor: Excuse me, is the tropical conservatory open today? The sign by the gate looked a bit unclear.
Guide: The main palm dome is open as usual, yes, though the fern gallery on the upper level is closed for misting-pipe repairs until tomorrow morning.

Extract 2
Student: Hi, I'm exhibiting a solar-powered water filter at the science fair. Where do I plug in my display monitor?
Coordinator: Each booth in Hall A has a power strip under the table. If you need an extension lead, grab one from the blue crate behind the stage, not the red one—those are for audio technicians.

Extract 3
Woman: Are you coming to the orchid photography walk at three?
Man: I'd love to, except my camera battery died on the train. I brought a spare, though it's in my backpack at the cloakroom. Give me five minutes to fetch it and I'll meet you by the lily pond.

Extract 4
Announcement: Parents and school groups, please note that the robotics demonstration originally scheduled for the courtyard has been moved inside the lecture theatre due to sudden wind gusts. Seats are available on a first-come, first-served basis.

Extract 5
Boy: Look at these carnivorous plants! Can we touch the leaves to see them snap shut?
Volunteer: Better not, actually. Triggering the traps without an insect inside wastes the plant's energy and can damage the leaf. You can watch a slow-motion video on the tablet right next to the glass case, though.

Extract 6
Customer: Two herbal teas and a slice of lemon cake, please.
Cashier: That'll be nine pounds fifty. Oh, if you're wearing a science fair visitor badge, you get ten percent off hot drinks—let me just apply that discount for you.

Extract 7
Woman: Hi, I bought a potted rosemary plant at the garden shop an hour ago, and I think I left it on a bench near the rose arbour.
Staff: Let's see... someone brought in a lavender pot and a small rosemary plant. Yours is the one in a terracotta pot, right? It's right here behind the counter.

Extract 8
Man: Excuse me, which exit leads fastest to the metro station?
Woman: Don't go back through the main south gate—that path loops around the lake. Take the narrow east turnstile beside the herb garden; you'll reach the station in four minutes.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Which part of the tropical conservatory is currently closed?",
        options_json: [
          "The main palm dome",
          "The upper fern gallery",
          "The entrance gift shop",
          "The cactus pavilion",
        ],
        correct_answer: "The upper fern gallery",
        explanation: "The guide says the main palm dome is open, but the fern gallery on the upper level is closed for repairs.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Where should the student get an extension lead?",
        options_json: [
          "From the red crate",
          "From the blue crate",
          "From the registration desk",
          "From an audio technician",
        ],
        correct_answer: "From the blue crate",
        explanation: "The coordinator tells the student to take an extension lead from the blue crate behind the stage.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why does the man ask the woman to wait five minutes?",
        options_json: [
          "He needs to buy a new memory card.",
          "He wants to get his spare battery from the cloakroom.",
          "He is waiting for a train to arrive.",
          "He needs to clean his camera lens.",
        ],
        correct_answer: "He wants to get his spare battery from the cloakroom.",
        explanation: "His camera battery died, and his spare is in his backpack at the cloakroom.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: Why was the robotics demonstration moved indoors?",
        options_json: [
          "The courtyard speakers broke.",
          "The crowd was too large.",
          "Strong winds made outdoor setup unsafe.",
          "The robots needed darker lighting.",
        ],
        correct_answer: "Strong winds made outdoor setup unsafe.",
        explanation: "The announcement cites 'sudden wind gusts' as the reason for moving inside.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why shouldn't visitors touch the carnivorous plants?",
        options_json: [
          "The leaves have sharp thorns.",
          "False triggers drain the plant's energy.",
          "The glass case is locked for cleaning.",
          "The plants release a strong odour.",
        ],
        correct_answer: "False triggers drain the plant's energy.",
        explanation: "The volunteer explains that triggering traps without an insect wastes energy and can harm the leaf.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: Why does the cashier adjust the price?",
        options_json: [
          "The lemon cake is on clearance.",
          "The customer has a science fair badge.",
          "One of the herbal teas was out of stock.",
          "The customer is a garden member.",
        ],
        correct_answer: "The customer has a science fair badge.",
        explanation: "Science fair visitor badges qualify for a ten percent discount on hot drinks.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: What did the woman leave on a bench?",
        options_json: [
          "A lavender plant",
          "A watering can",
          "A potted rosemary plant",
          "A gardening book",
        ],
        correct_answer: "A potted rosemary plant",
        explanation: "She left a potted rosemary plant near the rose arbour, and staff confirm it is behind the counter.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: How should the man walk to the metro station?",
        options_json: [
          "Through the main south gate",
          "Around the ornamental lake",
          "Via the east turnstile by the herb garden",
          "Along the north car park road",
        ],
        correct_answer: "Via the east turnstile by the herb garden",
        explanation: "The woman advises taking the narrow east turnstile beside the herb garden for a four-minute walk.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-02-p2",
    passage_title: "Regional Science Fair Exhibitor Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Welcome, young scientists and teachers, to the Greenwood Botanical Garden for this year's Regional Science Fair. Before the judges begin their rounds, please listen carefully to these final arrangements.

First, all project posters must be mounted by eight-forty-five. We initially announced nine o'clock, but the opening keynote ran slightly early on the schedule, so please have everything pinned up fifteen minutes before nine.

Second, if your experiment involves liquids or soil samples, make sure you place a plastic tray underneath your equipment. The garden's historic Pavilion has polished oak floors—well, actually, the side wings are stone, it's the central hall that has oak—and any spills must be contained immediately.

Third, judges will visit each stand in pairs. Each team will have exactly seven minutes to present, followed by three minutes for questions. Please do not hand out printed booklets; judges prefer a single summary sheet—sorry, not even paper sheets this year, just display your QR code on the corner card so they can read your data digitally.

Fourth, lunch vouchers are included in your welcome envelope. Hot meals are served in the Glasshouse Café between twelve and two, and vegetarian options are clearly marked with a green leaf symbol.

Fifth, at three-thirty, everyone is invited to the Seed Vault Tour. Normally tickets cost twelve dollars, though exhibitors enter free if they show their name tag at the gate.

Finally, the awards ceremony will take place in the Auditorium at four-fifteen. Winning teams in each category will receive a telescope and a year-long pass to the botanical garden.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Exhibitors must finish mounting their posters by ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "eight-forty-five",
        explanation: "Though 9:00 was initially announced, the speaker updates the deadline to eight-forty-five.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Projects with liquids or soil must sit on a ______ tray to protect the floor. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "plastic",
        explanation: "Exhibitors are instructed to place a plastic tray underneath equipment with liquids or soil.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Teams are given ______ minutes to deliver their main presentation to the judges. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "seven",
        explanation: "Each team has 'exactly seven minutes to present, followed by three minutes for questions.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Vegetarian meals at the Glasshouse Café are indicated by a green ______ icon. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "leaf",
        explanation: "Vegetarian options are marked with a green leaf symbol.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Exhibitors can join the Seed Vault Tour at three-thirty without paying the usual ______-dollar fee. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "twelve",
        explanation: "Normally tickets cost twelve dollars, but exhibitors enter free with their name tag.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Category winners will receive a garden pass and a ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "telescope",
        explanation: "Winning teams receive 'a telescope and a year-long pass to the botanical garden.'",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-02-p3",
    passage_title: "Opinions on Citizen Science Projects in Botanical Gardens",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: Last spring I joined the garden's pollinator count, where volunteers spend twenty minutes noting which bees visit lavender beds. Before I started, I assumed all bumblebees looked alike, yet within two weekends I could distinguish four local species just by their stripes. It completely changed how I look at my own backyard, because I suddenly noticed what kind of flowers were missing from my street.

Speaker 2: I appreciate the idea of inviting the public to record plant flowering dates, but I'm sceptical about how clean the data is. Last month I watched a group of teenagers guess the height of an oak sapling instead of using the measuring tape provided. Unless staff double-check every submission, researchers might end up building climate models on sloppy estimates.

Speaker 3: For me, the real value of citizen science isn't the spreadsheet at the end—it's getting my eight-year-old daughter away from screens on a Sunday morning. Counting ladybirds and logging leaf shapes makes her feel like a real biologist. Even if our notes only add a tiny drop to a huge database, the curiosity it sparks in kids is priceless.

Speaker 4: I volunteered to photograph invasive weeds along the riverbank, and honestly, the training workshop beforehand was far too brief. They handed us a laminated sheet and sent us out after ten minutes. Half the time I wasn't sure whether I was looking at an invasive species or a harmless native lookalike, so I ended up skipping dozens of plants.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Inadequate preparation left them unsure how to identify specimens.
B. Participating sharpened their observation skills in daily life.
C. Doubtful about data accuracy when volunteers take shortcuts.
D. The main benefit is inspiring young children's interest in nature.
E. Smartphone apps make uploading plant photos effortless.
F. Volunteer shifts are scheduled too early on weekends.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 1 learned to distinguish four bee species and started noticing what flowers were missing in their own street.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Inadequate preparation left them unsure how to identify specimens.
B. Participating sharpened their observation skills in daily life.
C. Doubtful about data accuracy when volunteers take shortcuts.
D. The main benefit is inspiring young children's interest in nature.
E. Smartphone apps make uploading plant photos effortless.
F. Volunteer shifts are scheduled too early on weekends.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 2 worries that volunteers guessing measurements could lead to inaccurate research data.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Inadequate preparation left them unsure how to identify specimens.
B. Participating sharpened their observation skills in daily life.
C. Doubtful about data accuracy when volunteers take shortcuts.
D. The main benefit is inspiring young children's interest in nature.
E. Smartphone apps make uploading plant photos effortless.
F. Volunteer shifts are scheduled too early on weekends.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 3 values how counting ladybirds sparks curiosity in their eight-year-old daughter.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Inadequate preparation left them unsure how to identify specimens.
B. Participating sharpened their observation skills in daily life.
C. Doubtful about data accuracy when volunteers take shortcuts.
D. The main benefit is inspiring young children's interest in nature.
E. Smartphone apps make uploading plant photos effortless.
F. Volunteer shifts are scheduled too early on weekends.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 4 says the ten-minute training was too brief, leaving them unsure about invasive versus native lookalikes.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-02-p4",
    passage_title: "Greenwood Botanical Garden & Science Fair Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Greenwood Botanical Garden — Science Fair Grounds",
      entrance: "Visitor Gate (Bottom Center)",
      landmarks: [
        "Ticket Booth (just inside Visitor Gate)",
        "Ornamental Fountain (center)",
        "Rose Arbour (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "North-west corner behind the Desert Dome" },
        { label: "B", position: "top-center", hint: "Directly north of the Ornamental Fountain" },
        { label: "C", position: "top-right", hint: "North-east corner" },
        { label: "D", position: "middle-left", hint: "West path above the Rose Arbour" },
        { label: "E", position: "middle-right", hint: "East path opposite Zone D" },
        { label: "F", position: "bottom-right", hint: "East of the Visitor Gate" },
        { label: "G", position: "center-left", hint: "Between Rose Arbour and Ornamental Fountain" },
      ],
    },
    transcript_text: `Hello everyone! Let's orient ourselves on the Greenwood Botanical Garden map before you explore the Science Fair stalls.

You've come through the Visitor Gate at the bottom center, right past the Ticket Booth. Looking straight ahead into the heart of the garden, you'll see the Ornamental Fountain in the center, and over in the bottom-left corner sits the Rose Arbour.

If you're eager to see the Solar Energy Demos first, turn right immediately after the Ticket Booth—they're set up in the bottom-right lawn, where there's plenty of direct sunlight.

Now, walk back toward the Rose Arbour on the left and take the western path heading north. Just above the Rose Arbour in the middle-left section is the Desert Cactus Dome, easy to spot by its glass pyramid roof. Keep walking north past the Cactus Dome into the top-left corner, and you'll reach the Seed Bank Lab, where botanists store rare alpine seeds at freezing temperatures.

Heading east along the northern border, directly above the Ornamental Fountain at the top-center of the map, stands the Main Science Tent, hosting the robotics and chemistry booths. Continue further east into the top-right corner to find the Butterfly House—please remember to close the double mesh doors behind you.

Finally, walk south down the eastern path. In the middle-right area, directly across the Ornamental Fountain from the Desert Cactus Dome, is the Compost & Soil Workshop. And if you need a quiet break, the Herbal Tea Pavilion sits just between the Rose Arbour and the Ornamental Fountain in the center-left.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where are the Solar Energy Demos located?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "Turning right immediately after the Ticket Booth leads to the bottom-right lawn, which is Zone F.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone marks the Desert Cactus Dome?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Just above the Rose Arbour in the middle-left section is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Seed Bank Lab situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Walking north past the Cactus Dome into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Main Science Tent?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly north of the Ornamental Fountain at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Compost & Soil Workshop?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "E",
        explanation: "In the middle-right area across from the Desert Cactus Dome is Zone E.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-02-p5",
    passage_title: "Discussions on Botanical Research & Science Communication",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Botanist: Look closely at these two trays of basil seedlings in the research greenhouse, Leo. Both trays received the exact same amount of water and liquid fertilizer over three weeks, yet the ones under the blue-tinted LEDs are noticeably shorter, thicker, and sturdier.
Leo: That's fascinating—I always assumed red light was better for growing leafy culinary greens quickly on commercial farms.
Botanist: Red light certainly stretches the stems upward, which is fine if you want tall herbs for a kitchen windowsill, but commercial growers actually prefer compact plants that won't snap or bruise during refrigerated transport to supermarkets. That's why we're testing different light ratios this summer.

Extract 2
Presenter: Dr. Chen, your science fair exhibit explains how underground fungi help forest trees communicate with one another. How do you make such an invisible biological process exciting for twelve-year-old students visiting the botanical garden today?
Dr. Chen: If I start my talk with complex Latin names for microscopic fungal threads, their eyes glaze over within ten seconds flat. Instead, I compare the dark forest floor to a bustling underground internet where older, sunlit trees send tiny sugar packets to shaded young saplings. Once they grasp the metaphor, they ask brilliant questions about how trees share vital resources during severe summer droughts.

Extract 3
Gardener: We're planning to replace the thirsty ornamental lawn near the south entrance with native meadow grasses and wildflowers next month, once the spring festival finishes and visitor foot traffic drops slightly.
Director: I support the long-term water savings, of course, though some long-time donors worry it might look untidy—almost like we've simply stopped mowing the grounds regularly or neglected the main entrance.
Gardener: That's a fair concern, and we've seen that exact reaction elsewhere. If we keep a neat, closely mown border along the main footpath and place a small brass plaque explaining the pollinator benefits, visitors immediately see it's intentional rather than neglected.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why might commercial growers prefer the seedlings grown under blue-tinted LEDs?",
        options_json: [
          "They require less water each day.",
          "They are more compact and less likely to break in transit.",
          "They produce larger leaves for cooking.",
          "They grow twice as fast as red-light seedlings.",
        ],
        correct_answer: "They are more compact and less likely to break in transit.",
        explanation: "The botanist explains that compact plants won't snap during transport.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: What happens when basil seedlings are exposed to red light?",
        options_json: [
          "Their roots grow deeper.",
          "Their stems become longer.",
          "Their leaves turn darker.",
          "They stop absorbing nutrients.",
        ],
        correct_answer: "Their stems become longer.",
        explanation: "The botanist notes that 'Red light stretches the stems.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What mistake does Dr. Chen avoid when speaking to young students?",
        options_json: [
          "Showing microscope slides",
          "Opening with technical Latin terminology",
          "Asking too many quiz questions",
          "Using food metaphors",
        ],
        correct_answer: "Opening with technical Latin terminology",
        explanation: "Dr. Chen says starting with Latin names makes students lose interest within ten seconds.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What do students usually ask about after hearing Dr. Chen's analogy?",
        options_json: [
          "How fast fungi grow in winter",
          "How trees exchange resources in dry weather",
          "Why mushrooms are different colours",
          "How underground cables are laid",
        ],
        correct_answer: "How trees exchange resources in dry weather",
        explanation: "Once they grasp the metaphor, students ask how trees share resources during droughts.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why is the director hesitant about replacing the lawn with meadow grasses?",
        options_json: [
          "Native seeds are expensive to buy.",
          "Donors might think the garden looks unmaintained.",
          "Meadow grasses attract unwanted insects.",
          "The soil near the entrance is too rocky.",
        ],
        correct_answer: "Donors might think the garden looks unmaintained.",
        explanation: "The director says donors worry it might look untidy, as if staff stopped mowing.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: How does the gardener propose to show the meadow is intentional?",
        options_json: [
          "By planting bright tulips around the edges",
          "By installing a tall wooden fence",
          "By mowing a neat edge and adding an informative sign",
          "By watering the grass only at night",
        ],
        correct_answer: "By mowing a neat edge and adding an informative sign",
        explanation: "The gardener suggests keeping a mown border along the path and placing an explanatory plaque.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-02-p6",
    passage_title: "Lecture: The Science and History of Seed Banks",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good morning. In today's seminar we turn to one of humanity's quietest yet most vital insurance policies: the modern seed bank. While public botanical gardens display living plants for education and enjoyment, their hidden cold vaults safeguard agricultural and wild biodiversity against war, crop disease, and accelerating climate disruption.

The systematic collection of crop varieties began in earnest during the nineteen-twenties, pioneered by the Russian agronomist Nikolai Vavilov. Travelling across five continents by train, mule, and steamship, Vavilov recognized that industrial farming was rapidly replacing thousands of locally adapted traditional landraces with a handful of uniform, high-yield hybrids. If a new fungal blight struck a single dominant wheat strain, entire nations could face devastating famine unless older, naturally resistant genetics were carefully preserved.

Preserving seeds, however, is far more complex than simply locking glass jars in a cool basement. Most staple crop seeds—known as orthodox seeds—must first be dried slowly in humidity-controlled chambers until their internal moisture content drops below five percent. Once thoroughly desiccated, they are weighed, sealed in airtight aluminium foil packets, and stored at minus twenty degrees Celsius. Under these sub-zero conditions, metabolic activity slows to a near standstill, allowing wheat, rice, or barley grains to remain viable for centuries.

Yet not every plant cooperates with freezing. Roughly eight percent of flowering species—including prized tropical fruits such as avocado, mango, and cacao—produce what botanists call recalcitrant seeds. Because these large, fleshy seeds die almost immediately if they are dried or frozen, traditional cold vaults are completely useless for them. Instead, researchers rely on cryopreservation, plunging tiny excised shoot tips into liquid nitrogen so they freeze almost instantaneously without forming damaging ice crystals inside the cells.

Even with advanced freezers and backup generators, a seed bank cannot simply lock its steel doors and walk away. Curators must periodically test germination rates by sprouting a small sample on damp filter paper inside warm incubators. Whenever viability falls below an eighty-five percent threshold, the remaining seeds are planted out in protected field plots to harvest a fresh generation—a labour-intensive cycle known as regeneration.

In recent decades, international cooperation has culminated in monumental backup facilities like the Svalbard Global Seed Vault, carved deep into Arctic permafrost on a remote Norwegian island. Even if external power fails during an extreme storm, the surrounding frozen rock keeps the storage chamber safely cold. Ultimately, seed banks remind us that global food security depends as much on conserving forgotten biodiversity as on inventing new biotechnology.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Nikolai Vavilov warned that industrial agriculture was replacing diverse traditional crops with uniform ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "hybrids",
        explanation: "Vavilov saw industrial farming replacing traditional landraces with 'a handful of uniform, high-yield hybrids.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Before freezing, orthodox seeds are dried until their ______ drops below five percent. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "moisture",
        explanation: "Seeds are dried until 'their moisture content drops below five percent.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Cold storage slows ______ activity in dried seeds, keeping them viable for centuries. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "metabolic",
        explanation: "The lecture states 'metabolic activity slows to a near standstill.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Tropical species like cacao and mango produce ______ seeds that cannot survive drying. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "recalcitrant",
        explanation: "Botanists call these 'recalcitrant seeds.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In cryopreservation, rapid freezing in liquid nitrogen prevents the formation of ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "crystals",
        explanation: "Plunging shoot tips into liquid nitrogen freezes them 'without forming damaging ice crystals.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The Svalbard vault is built inside Arctic ______ so it stays cold even without electricity. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "permafrost",
        explanation: "Svalbard Global Seed Vault is 'carved deep into Arctic permafrost.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // PAPER 3: REGIONAL HISTORY MUSEUM & CAMPUS (ml-l-03-p1 .. ml-l-03-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-03-p1",
    passage_title: "Everyday Situations at the Regional History Museum & Campus",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Visitor: Hello, can I take photos inside the Silk Road textile gallery?
Attendant: You're welcome to use your phone without flash, sir. Tripods and camera flashes aren't allowed because bright light fades the natural dyes on the older robes.

Extract 2
Student: Excuse me, is Professor Alimov's office hours session still in Room 204?
Secretary: He moved to Room 312 on the third floor this semester. Actually, he's in a faculty meeting until three, so you can leave your essay in the tray outside 312 or come back at three-fifteen.

Extract 3
Announcement: Visitors to the Regional History Museum, please note that the rooftop terrace café will close early at four o'clock today for a private university reception. The ground-floor espresso bar remains open until six as normal.

Extract 4
Man: Hi, I'm looking for the campus bookshop. Is it inside the library building?
Woman: Not anymore—they relocated it last autumn to the ground floor of the Student Union, right next to the pharmacy. Just cross the main quad and turn left at the clock tower.

Extract 5
Girl: Did you enjoy the pottery workshop at the museum?
Boy: It was fun, though my clay bowl cracked slightly in the kiln. The instructor said it's still fine for holding keys or coins, just not hot soup! I'm glad I didn't try to make a teapot.

Extract 6
Receptionist: Regional History Museum, how may I direct your call?
Caller: Hi, I'm bringing a school group of twenty-five students next Thursday. Do we need to book the audio guides in advance?
Receptionist: For groups over fifteen, yes, please reserve them at least forty-eight hours ahead so we can charge enough headsets.

Extract 7
Man: Excuse me, I think I dropped my museum ticket somewhere in the courtyard, and I need it to re-enter the coin exhibition.
Guard: No problem—if you paid by card at the desk, just show the cashier your confirmation email or the last four digits of your card and they'll print a replacement.

Extract 8
Woman: Are you taking the campus shuttle bus back to the dorms?
Man: I missed the five-thirty one by two minutes. The next shuttle isn't until six-fifteen, so I'm going to walk through the park—it only takes twenty minutes anyway.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Under what condition may the visitor take photos in the textile gallery?",
        options_json: [
          "Only with a museum pass",
          "Without using a flash or tripod",
          "Only of the modern displays",
          "After paying a photography fee",
        ],
        correct_answer: "Without using a flash or tripod",
        explanation: "The attendant allows phone photos without flash, as flash and tripods are prohibited.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: When can the student speak to Professor Alimov in person?",
        options_json: [
          "Right now in Room 204",
          "At 3:00 p.m. in the faculty lounge",
          "At 3:15 p.m. in Room 312",
          "Tomorrow morning",
        ],
        correct_answer: "At 3:15 p.m. in Room 312",
        explanation: "His office is now Room 312, and he is in a meeting until 3:00, so the student can return at 3:15.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why is the rooftop terrace café closing at four o'clock?",
        options_json: [
          "Staff are cleaning the kitchen.",
          "A private university event is being held there.",
          "The weather forecast predicts rain.",
          "The museum closes early on Wednesdays.",
        ],
        correct_answer: "A private university event is being held there.",
        explanation: "It closes early at four for a private university reception.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: Where is the campus bookshop located now?",
        options_json: [
          "Inside the main library",
          "On the top floor of the clock tower",
          "In the Student Union next to the pharmacy",
          "Behind the main quad",
        ],
        correct_answer: "In the Student Union next to the pharmacy",
        explanation: "It relocated to the ground floor of the Student Union, right next to the pharmacy.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: What happened to the boy's clay bowl?",
        options_json: [
          "He dropped it on the way home.",
          "It developed a small crack during firing.",
          "The instructor kept it for an exhibition.",
          "The glaze turned the wrong colour.",
        ],
        correct_answer: "It developed a small crack during firing.",
        explanation: "The boy says his clay bowl cracked slightly in the kiln, though it can still hold keys or coins.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: Why must the caller reserve audio guides in advance?",
        options_json: [
          "The museum only owns twenty headsets.",
          "The school group exceeds fifteen people.",
          "Audio guides are being updated next week.",
          "School groups get a discount only if booked online.",
        ],
        correct_answer: "The school group exceeds fifteen people.",
        explanation: "Groups over fifteen must reserve at least 48 hours ahead so staff can charge enough headsets.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: How can the man get a replacement museum ticket?",
        options_json: [
          "By buying a half-price pass",
          "By showing his email or card digits at the desk",
          "By asking the courtyard attendant",
          "By waiting for lost property to open",
        ],
        correct_answer: "By showing his email or card digits at the desk",
        explanation: "The guard says if he paid by card, showing the confirmation email or last four card digits will get a replacement.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: Why does the man decide to walk back to the dorms?",
        options_json: [
          "The shuttle bus is out of service.",
          "He wants to buy coffee in the park.",
          "Walking is faster than waiting for the next bus.",
          "The 5:30 bus was completely full.",
        ],
        correct_answer: "Walking is faster than waiting for the next bus.",
        explanation: "He missed the 5:30 bus, the next is at 6:15 (45 minutes away), and walking takes only 20 minutes.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-03-p2",
    passage_title: "University Orientation & Museum Archive Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning, first-year history students, and welcome to the Regional History Museum, which partners closely with our university department. Before we tour the storage rooms, I'd like to share some practical details about using the archive this term.

First, to request rare manuscripts, you'll need to activate your archive pass. On the registration form, please enter your student number—not your library barcode, we switched systems in August—so your university ID number is what grants access.

Second, the reading room is open Monday through Friday from nine until six. We used to open on Saturdays as well, but due to budget adjustments, weekend access has been suspended until further notice.

Third, when handling nineteenth-century maps or letters, pens are strictly prohibited. You may bring a laptop and a soft pencil, and you must store coats and umbrellas in the lockers outside. Oh, and please silence your phone, though you are allowed to take reference photos if you turn off the flash.

Fourth, we are hosting a guest lecture series on Central Asian architecture every Wednesday afternoon. The first talk takes place in Lecture Hall Four—sorry, that hall is being painted this week, so we've moved it to the Seminar Room on the second floor.

Fifth, students interested in a paid summer internship helping digitize glass-plate negatives should submit a one-page cover letter by the fifteenth of March. Last year the deadline was the end of February, so you have a bit more breathing room this spring.

Finally, if you have questions about citations, our senior archivist, Mrs. Rakhimova, holds drop-in hours every Thursday morning from ten to twelve.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Students must enter their university ______ number to activate an archive pass. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ID",
        explanation: "The speaker clarifies: 'your university ID number is what grants access.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The archive reading room is currently closed on ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Saturdays",
        explanation: "The room is open Monday through Friday; weekend access on Saturdays has been suspended.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Inside the reading room, researchers may only write with a soft ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "pencil",
        explanation: "Pens are strictly prohibited; students may bring a laptop and a soft pencil.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Wednesday's architecture lecture has been relocated to the ______ Room. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Seminar",
        explanation: "Because Lecture Hall Four is being painted, the talk moved to the Seminar Room.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Applications for the summer internship are due on the fifteenth of ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "March",
        explanation: "Unlike last year's February deadline, cover letters are due on the fifteenth of March.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Mrs. Rakhimova offers drop-in citation help every ______ morning. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Thursday",
        explanation: "The senior archivist holds drop-in hours every Thursday morning from ten to twelve.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-03-p3",
    passage_title: "Student Views on Virtual Museum Tours",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I used the Regional History Museum's new 3D virtual tour while writing my term paper on medieval ceramics, and it saved me hours. Being able to zoom right in on a glaze crack or read a museum label from my desk at midnight was brilliant. Of course it doesn't replace seeing the real thing, yet for detailed essay research, having high-resolution access at home is unbeatable.

Speaker 2: Honestly, I tried the virtual walkthrough for ten minutes and gave up. The controls felt clumsy—every time I clicked an arrow to turn down a corridor, the camera spun too far and I lost my bearings. If they offered a simple clickable floor plan instead of trying to mimic a video game, I'd probably use it much more often.

Speaker 3: What impressed me was the audio commentary option built into the online tour. My grandmother lives two hundred kilometres away and struggles to walk long distances, so we sat together on the sofa and explored the entire Silk Road wing on a tablet. It gave her the chance to experience an exhibition she'd never otherwise visit.

Speaker 4: I think the museum spent a fortune on fancy graphics while neglecting basic accuracy. On the virtual Bronze Age display, two spearheads had their labels swapped, and one timeline date contradicted the textbook we use in class. Until curators proofread the digital captions properly, I wouldn't trust it for exam revision.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Navigation controls make moving through the virtual rooms frustrating.
B. High-resolution zoom makes the online tour very practical for academic research.
C. Virtual tours allow people with limited mobility to enjoy exhibitions.
D. Errors in the written descriptions make the resource unreliable.
E. Interactive quizzes for children are the best feature.
F. Slow internet speeds prevent the 3D models from loading.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 1 highlights zooming in on ceramics at midnight for detailed essay research.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Navigation controls make moving through the virtual rooms frustrating.
B. High-resolution zoom makes the online tour very practical for academic research.
C. Virtual tours allow people with limited mobility to enjoy exhibitions.
D. Errors in the written descriptions make the resource unreliable.
E. Interactive quizzes for children are the best feature.
F. Slow internet speeds prevent the 3D models from loading.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 2 found the controls clumsy, saying the camera spun too far and made them lose their bearings.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Navigation controls make moving through the virtual rooms frustrating.
B. High-resolution zoom makes the online tour very practical for academic research.
C. Virtual tours allow people with limited mobility to enjoy exhibitions.
D. Errors in the written descriptions make the resource unreliable.
E. Interactive quizzes for children are the best feature.
F. Slow internet speeds prevent the 3D models from loading.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 3 explored the wing with their grandmother, who struggles to walk long distances.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Navigation controls make moving through the virtual rooms frustrating.
B. High-resolution zoom makes the online tour very practical for academic research.
C. Virtual tours allow people with limited mobility to enjoy exhibitions.
D. Errors in the written descriptions make the resource unreliable.
E. Interactive quizzes for children are the best feature.
F. Slow internet speeds prevent the 3D models from loading.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 4 spotted swapped labels and a wrong timeline date, saying they wouldn't trust it for revision.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-03-p4",
    passage_title: "Regional History Museum Main Wing Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Regional History Museum — Main Wing",
      entrance: "Museum Foyer (Bottom Center)",
      landmarks: [
        "Information Desk (just inside Museum Foyer)",
        "Sculpture Courtyard (center)",
        "Museum Shop (bottom-right)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "North-west corner" },
        { label: "B", position: "top-center", hint: "North of the Sculpture Courtyard" },
        { label: "C", position: "top-right", hint: "North-east corner" },
        { label: "D", position: "middle-left", hint: "West gallery beside the Courtyard" },
        { label: "E", position: "middle-right", hint: "East gallery opposite Zone D" },
        { label: "F", position: "bottom-left", hint: "To the left of the Museum Foyer" },
        { label: "G", position: "center-right", hint: "Between the Courtyard and Museum Shop" },
      ],
    },
    transcript_text: `Welcome to the Regional History Museum! Let's trace the layout of our Main Wing on your printed map before you begin your self-guided tour this afternoon.

You start your visit in the Museum Foyer at the bottom center of the plan, where the Information Desk stands directly ahead of the main doors. To your right in the bottom-right corner is the Museum Shop, where you can pick up postcards and history guides, and beyond the glass doors in the very center of the building lies the open-air Sculpture Courtyard.

If you'd like to inspect the Bronze Age Tools first, turn immediately left as you enter the Foyer—the Bronze Age Gallery occupies the bottom-left corner, featuring stone axes and early copper ornaments.

From there, walk north along the western corridor beside the Sculpture Courtyard. In the middle-left room, you'll step into the Silk Road Textiles Gallery, which is kept dimly lit to protect the delicate natural dyes on the fabrics. Continue straight up to the top-left corner, and you'll find the Ancient Coin Vault, housed behind a thick steel security door.

Turning east along the northern side of the courtyard, directly above the Sculpture Courtyard at the top-center of your map is the Medieval Ceramics Hall, famous for its turquoise-glazed bowls. Keep walking into the top-right corner to reach the Temporary Photography Exhibition, which changes its theme every three months.

Finally, head south down the eastern corridor. In the middle-right gallery, directly opposite the Silk Road Textiles across the courtyard, is the Cartography & Old Maps Room. And tucked neatly between the Sculpture Courtyard and the Museum Shop in the center-right is our quiet Reading Alcove.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Bronze Age Gallery located?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "Turning immediately left from the Foyer leads to the bottom-left corner, which is Zone F.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Silk Road Textiles Gallery?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Walking north along the western corridor beside the Courtyard leads to the middle-left room, Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Ancient Coin Vault?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing north from the textiles gallery into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Medieval Ceramics Hall?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly above the Sculpture Courtyard at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Cartography & Old Maps Room situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "E",
        explanation: "In the middle-right gallery opposite the Silk Road Textiles (D) is Zone E.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-03-p5",
    passage_title: "Academic & Curatorial Conversations on Campus",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Tutor: Anvar, your dissertation proposal on nineteenth-century irrigation canals is clearly written and shows real enthusiasm for archival work, though the geographical scope feels far too wide for an undergraduate thesis.
Anvar: I wanted to compare three separate river valleys to highlight regional engineering differences across the entire province and see how local communities managed water rights.
Tutor: That's an admirable ambition, yet you only have twelve weeks to complete the archival fieldwork and write fifteen thousand words. Narrow it down to a single valley—say, the Zarafshan basin—and you'll produce a much sharper historical analysis without burning out before May.

Extract 2
Curator: Have you noticed how weekend visitors keep walking straight past the early twentieth-century radio sets without even pausing to read the brass plaque beside them?
Assistant: Yes, I saw that happen three times this morning alone. Maybe the tall oak glass case is positioned too far from the main pathway through the central gallery.
Curator: Actually, it's not the position in the room—it's that silent, motionless objects behind glass rarely grab modern visitors' attention for very long. If we add a small listening post with headphones playing an original nineteen-thirty weather broadcast, people will pause and connect with the historical display immediately.

Extract 3
Librarian: Good afternoon, you're looking for the regional census records from 1897 for your history seminar paper, aren't you? I pulled the folder reference for you earlier this morning.
Researcher: Yes, I need to check household population figures and listed occupations for two remote mountain villages in the eastern district. Are those heavy leather-bound volumes still stored on microfilm reels in the basement?
Librarian: They used to be, though our digitization team finished scanning every single page last winter. You can browse the searchable PDFs on any reading-room terminal here, and I'd also recommend checking the handwritten margin notes—they often record local crop failures that the official summary tables leave out.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: What problem does the tutor identify in Anvar's dissertation proposal?",
        options_json: [
          "His writing style is too informal.",
          "His topic covers too large a geographic area.",
          "His chosen river valley lacks historical records.",
          "His word count estimate is too short.",
        ],
        correct_answer: "His topic covers too large a geographic area.",
        explanation: "The tutor says 'the geographical scope feels far too wide' for twelve weeks of work.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: What does the tutor advise Anvar to do?",
        options_json: [
          "Request a four-week extension",
          "Focus his research on a single valley",
          "Work with another student on the fieldwork",
          "Switch to a twentieth-century topic",
        ],
        correct_answer: "Focus his research on a single valley",
        explanation: "The tutor recommends narrowing it down to a single valley like the Zarafshan basin.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why does the curator think visitors ignore the radio display?",
        options_json: [
          "The glass case is placed in a dark corner.",
          "The labels are printed in small text.",
          "Static silent objects fail to capture interest.",
          "Visitors are not interested in twentieth-century history.",
        ],
        correct_answer: "Static silent objects fail to capture interest.",
        explanation: "The curator says 'silent objects behind glass rarely grab attention.'",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How does the curator plan to improve the radio exhibition?",
        options_json: [
          "Move the case closer to the entrance",
          "Add an audio station playing an old broadcast",
          "Remove the glass so visitors can touch the dials",
          "Replace the radios with television sets",
        ],
        correct_answer: "Add an audio station playing an old broadcast",
        explanation: "The curator suggests adding a listening post playing a 1930 weather broadcast.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: In what format are the 1897 census records now available?",
        options_json: [
          "Original paper bound volumes",
          "Microfilm reels",
          "Scanned digital PDFs",
          "Printed summary booklets",
        ],
        correct_answer: "Scanned digital PDFs",
        explanation: "The librarian explains they finished scanning them last winter and researchers can browse the PDFs.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why does the librarian recommend reading the margin notes?",
        options_json: [
          "They list the names of the census collectors.",
          "They contain details omitted from the main tables.",
          "They correct arithmetic mistakes in the totals.",
          "They are easier to read than the printed columns.",
        ],
        correct_answer: "They contain details omitted from the main tables.",
        explanation: "Margin notes often record local crop failures that official summary tables leave out.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-03-p6",
    passage_title: "Lecture: Conservation of Ancient Textiles and Manuscripts",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Welcome to today's afternoon lecture on museum conservation. When visitors admire a centuries-old silk robe or an illuminated manuscript behind thick glass, they rarely pause to consider the invisible chemical battle taking place inside that display case. Every organic material—whether cotton, wool, animal parchment, or rag paper—begins to deteriorate the moment it is created, and a conservator's primary job is to slow that natural decay as gracefully as possible.

The single most destructive agent in any historical gallery is light, particularly high-energy ultraviolet radiation. Even brief exposure to unfiltered sunlight triggers photochemical reactions that break down protein fibres in silk and fade delicate botanical dyes beyond any possibility of recovery. For this reason, historic textile galleries operate at remarkably low illumination levels, often no brighter than fifty lux—roughly the soft glow of a dim candlelit corridor. Motion sensors are increasingly installed so that gallery spotlights switch on only when a visitor steps into the room.

Equally critical to long-term preservation is climate stability. Organic artefacts continuously absorb and release moisture in response to the surrounding air. If relative humidity swings sharply between a damp rainy morning and a dry, heated afternoon, painted wooden panels warp and brittle parchment pages buckle. Worse still, excessive dampness encourages mould growth, which stains paper permanently and weakens woven threads. Modern museums therefore rely on tightly sealed, buffered display cases containing conditioned silica gel to keep humidity steady year-round.

When a fragile artefact arrives at the conservation studio in poor condition, any physical intervention follows a strict ethical rule: reversibility. Any adhesive, stitching thread, or backing fabric applied by a modern specialist must be safely removable in the future without harming the original historical piece. Rather than using rigid synthetic glues that turn yellow and brittle over decades, textile conservators often stitch delicate garments onto sheer nylon netting using fine silk thread, providing gentle physical support while leaving every historical seam clearly visible.

Finally, modern conservation is no longer confined to physical repair in a quiet workshop. High-resolution multispectral imaging allows scholars to read faded iron-gall ink on damaged medieval manuscripts without ever touching the fragile pages or risking further tearing. By capturing narrow light wavelengths invisible to the human eye, specialized overhead cameras can reveal faded or erased text hidden beneath later writing, turning damaged archival fragments into newly legible historical evidence for future generations of researchers, students, and museum visitors around the world.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Organic museum artefacts begin to ______ from the moment they are produced. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "deteriorate",
        explanation: "The lecturer states that every organic material 'begins to deteriorate the moment it is created.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Unfiltered sunlight breaks down ______ fibres inside historic silk garments. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "protein",
        explanation: "Chemical reactions 'break down protein fibres in silk and fade botanical dyes.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Sudden changes in relative humidity can cause parchment pages to ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "buckle",
        explanation: "If humidity swings sharply, 'wooden panels warp and parchment pages buckle.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "High dampness promotes ______ growth that permanently stains historic paper. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "mould",
        explanation: "Excessive dampness 'encourages mould growth, which stains paper permanently.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Modern conservation treatments must follow the ethical principle of ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "reversibility",
        explanation: "Intervention follows 'a strict ethical rule: reversibility.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Multispectral cameras can uncover ______ text hidden beneath newer writing on manuscripts. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "erased",
        explanation: "Cameras can 'reveal erased text beneath later writing.'",
        difficulty: "hard",
      },
    ],
  },
];
