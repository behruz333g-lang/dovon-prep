import type { MlListeningPart } from "./types.ts";

export const ML_LISTENING_07_09: MlListeningPart[] = [
  // =========================================================================
  // PAPER 7: AQUARIUM & MARITIME CENTER (ml-l-07-p1 .. ml-l-07-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-07-p1",
    passage_title: "Everyday Situations at the Aquarium & Maritime Center",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Visitor: Excuse me, does the underwater glass tunnel open at nine with the rest of the aquarium?
Staff: Normally it does, yes, though our divers are cleaning the acrylic panels this morning, so it won't open to visitors until ten-thirty. In the meantime, the coral reef gallery upstairs is already open.

Extract 2
Woman: Hi, I booked two family tickets online for the harbour boat tour, under the name Alimova. Can I collect the boarding passes here?
Man: Let me check. Yes, I see your booking for the two o'clock sailing. Just take this receipt to the kiosk on Pier Four twenty minutes before departure.

Extract 3
Announcement: Attention visitors. The scheduled sea lion feeding at the outdoor pool has been moved from eleven-fifteen to twelve noon due to a routine veterinary check. Guests holding morning seats may keep the same wristbands for the midday session.

Extract 4
Boy: Excuse me, how much is the audio guide for the historic ship exhibition?
Clerk: Standard guides are four pounds each, or six pounds if you'd like the family pack with two headsets. We also require a five-pound refundable deposit, which you get back when you return the device at the exit.

Extract 5
Woman: Hey Timur, are we still meeting inside the jellyfish room at three?
Man: Actually, my bus got stuck behind roadworks near the bridge, so I'm running about twenty minutes late. Why don't you grab a coffee in the harbour café, and I'll text you as soon as I'm through the ticket barrier?

Extract 6
Man: Reception speaking, how can I help?
Caller: Hello, I'm calling about the children's rockpool workshop on Saturday. My son is six—is he old enough to join?
Man: The workshop is designed for ages seven to eleven, I'm afraid. However, we run a sensory touch-tank session for five- and six-year-olds every Sunday morning at ten.

Extract 7
Woman: Could you tell me where the lockers are? My backpack is too heavy to carry around the maritime museum.
Man: Certainly. Walk past the gift shop toward the main lifts, and you'll see the blue lockers tucked behind the staircase on your left. They take a one-pound coin, which is returned when you unlock them.

Extract 8
Staff: Just a quick reminder before you enter the deep-ocean cinema. Flash photography is strictly prohibited during the screening because it disturbs the light sensors, and please keep phones on silent until the house lights come back on.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why is the underwater glass tunnel currently closed?",
        options_json: [
          "The coral reef gallery is being repaired.",
          "Divers are cleaning the tunnel panels.",
          "A private school group booked the morning.",
          "The water pumps failed overnight.",
        ],
        correct_answer: "Divers are cleaning the tunnel panels.",
        explanation: "The staff member explains that divers are cleaning the acrylic panels, so the tunnel opens at 10:30.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What should the woman do with her receipt?",
        options_json: [
          "Show it at the Pier Four kiosk before boarding",
          "Exchange it at the main aquarium entrance",
          "Scan it at the harbour café counter",
          "Keep it until the boat returns to shore",
        ],
        correct_answer: "Show it at the Pier Four kiosk before boarding",
        explanation: "The man tells her to take the receipt to the kiosk on Pier Four twenty minutes before departure.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What has changed about the sea lion feeding?",
        options_json: [
          "It has been moved to an indoor tank.",
          "Visitors need to buy new wristbands.",
          "It will take place at twelve noon instead.",
          "It has been cancelled for the whole day.",
        ],
        correct_answer: "It will take place at twelve noon instead.",
        explanation: "The announcement states the feeding has been moved from 11:15 to 12:00 noon.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much does a single audio guide cost, excluding the deposit?",
        options_json: [
          "Two pounds",
          "Four pounds",
          "Five pounds",
          "Six pounds",
        ],
        correct_answer: "Four pounds",
        explanation: "Standard guides are four pounds each, while the five-pound deposit is refundable.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why does Timur suggest meeting at the harbour café?",
        options_json: [
          "The jellyfish room is closed for cleaning.",
          "He is delayed by traffic on his bus route.",
          "He forgot his ticket at home.",
          "He wants to have lunch before entering.",
        ],
        correct_answer: "He is delayed by traffic on his bus route.",
        explanation: "Timur says his bus got stuck behind roadworks near the bridge and he is running twenty minutes late.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: What option is available for the caller's six-year-old son?",
        options_json: [
          "Joining the Saturday workshop with a parent",
          "Attending a Sunday morning touch-tank session",
          "Booking a private tour on Friday afternoon",
          "Waiting until he turns eight next month",
        ],
        correct_answer: "Attending a Sunday morning touch-tank session",
        explanation: "The receptionist offers a sensory touch-tank session for five- and six-year-olds on Sunday at ten.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where are the visitor lockers located?",
        options_json: [
          "Inside the gift shop",
          "Outside the main entrance",
          "Behind the staircase near the lifts",
          "Next to the harbour café",
        ],
        correct_answer: "Behind the staircase near the lifts",
        explanation: "The man directs her past the gift shop toward the lifts, behind the staircase on the left.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: Why are visitors asked not to use flash photography in the cinema?",
        options_json: [
          "It frightens the fish in nearby tanks.",
          "It interferes with the light sensors.",
          "It damages the historic ship models.",
          "It violates copyright rules for the film.",
        ],
        correct_answer: "It interferes with the light sensors.",
        explanation: "The staff member says flash photography disturbs the light sensors during the screening.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-07-p2",
    passage_title: "World Oceans Day Volunteer Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning everyone, and thank you for joining our volunteer team for World Oceans Day at the Aquarium and Maritime Center. Before the doors open to the public, let's go over a few practical details so you can guide our guests smoothly.

First, our guest speaker, marine biologist Dr. Karimova, was originally scheduled to give her talk at ten-thirty in the main auditorium. However, her ferry was slightly delayed by fog, so the lecture will now begin at eleven o'clock. Please reassure early arrivals that the lobby exhibition is already open.

Second, at the welcome desk, children can pick up a free activity booklet. Last year we handed out blue stickers to mark completed stations, whereas this year every child receives a silver stamp at each marine gallery. Also, make sure you remind parents that pushchairs must be parked in the covered bay beside the ticket office before entering the narrow submarine exhibit.

Third, our outdoor coastal cleanup demonstration has been moved. Because of gusty winds along the pier, we are setting up the sorting tables inside the North Pavilion rather than on the open boardwalk. That space holds up to forty visitors at a time.

Fourth, if anyone asks about the historic lighthouse model workshop, it costs three pounds per person for materials—actually, sorry, that was last month's weekend rate; today's festival workshop is funded by the city council, so entry is completely free, though participants need to sign up at the desk by two-fifteen.

Finally, volunteers taking a lunch break can use the staff canteen on the second floor. Please wear your orange badge at all times so security staff recognize you immediately.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Dr. Karimova's lecture will now begin at ______ o'clock. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "eleven",
        explanation: "Although originally scheduled for 10:30, her lecture will now begin at eleven o'clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Children completing gallery stations this year will collect a silver ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "stamp",
        explanation: "The briefing states: 'this year every child receives a silver stamp at each marine gallery.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Parents should leave their ______ in the covered bay before visiting the submarine exhibit. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "pushchairs",
        explanation: "Pushchairs must be parked in the covered bay beside the ticket office.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The coastal cleanup demonstration has been relocated to the ______ Pavilion. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "North",
        explanation: "Because of gusty winds, the sorting tables are set up inside the North Pavilion.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The indoor demonstration space can hold a maximum of ______ visitors at once. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "forty",
        explanation: "The speaker notes: 'That space holds up to forty visitors at a time.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Volunteers must wear their ______ badge throughout the day. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "orange",
        explanation: "Volunteers are asked to 'wear your orange badge at all times.'",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-07-p3",
    passage_title: "Visitor Opinions on the New Maritime Audio-Visual Tour",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I've visited quite a few maritime museums over the years, and usually the wall plaques are so dense with dates that you stop reading after twenty minutes. What made this new audio-visual tour stand out for me was how clearly the narration explained the life of ordinary sailors. Hearing short diary excerpts read aloud while standing beside the wooden hull really brought the nineteenth century to life without overwhelming me with technical jargon.

Speaker 2: Honestly, I found the tablet interface more distracting than helpful. Every time I walked near a display case, the sensor triggered a pop-up video automatically, even when I just wanted to look at the brass compasses in peace. When I tried to switch off the auto-play feature, the menu froze for half a minute. I ended up turning the volume down completely and relying on the printed map.

Speaker 3: My favourite part wasn't the main shipwreck hall—it was the interactive depth-sonar game in the oceanography wing. My ten-year-old daughter and I spent nearly forty minutes mapping underwater ridges together on the touch screen. Neither of us expected to stay that long, yet it sparked a whole conversation on the train home about how research vessels chart the seabed.

Speaker 4: I think the museum team put real effort into the visuals, though the background soundscape in the storm gallery is far too loud. With thunder effects booming from overhead speakers, I could barely hear the narrator on my headset, and my elderly father had to step out early because the noise gave him a headache. Lowering the ambient volume would make the whole wing much more comfortable.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Automatic triggers and software freezes made the device frustrating.
B. The human stories in the narration made history feel vivid and accessible.
C. Excessive room volume interfered with hearing the commentary.
D. A hands-on mapping activity kept both parent and child engaged.
E. The ticket price for the audio-visual tour was unreasonably high.
F. There were not enough seating areas along the exhibition route.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 1 praises how diary excerpts brought ordinary sailors' lives to life without technical jargon.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Automatic triggers and software freezes made the device frustrating.
B. The human stories in the narration made history feel vivid and accessible.
C. Excessive room volume interfered with hearing the commentary.
D. A hands-on mapping activity kept both parent and child engaged.
E. The ticket price for the audio-visual tour was unreasonably high.
F. There were not enough seating areas along the exhibition route.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 2 complains about pop-up videos triggering automatically and the menu freezing when trying to turn auto-play off.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Automatic triggers and software freezes made the device frustrating.
B. The human stories in the narration made history feel vivid and accessible.
C. Excessive room volume interfered with hearing the commentary.
D. A hands-on mapping activity kept both parent and child engaged.
E. The ticket price for the audio-visual tour was unreasonably high.
F. There were not enough seating areas along the exhibition route.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 3 and their daughter spent nearly forty minutes on the interactive depth-sonar mapping game.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Automatic triggers and software freezes made the device frustrating.
B. The human stories in the narration made history feel vivid and accessible.
C. Excessive room volume interfered with hearing the commentary.
D. A hands-on mapping activity kept both parent and child engaged.
E. The ticket price for the audio-visual tour was unreasonably high.
F. There were not enough seating areas along the exhibition route.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 4 says the booming storm soundscape drowned out the narrator and gave their father a headache.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-07-p4",
    passage_title: "Aquarium & Maritime Center Ground-Floor Orientation",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Aquarium & Maritime Center — Ground Floor Plan",
      entrance: "Main Entrance (Bottom Center)",
      landmarks: [
        "Ticket Desk (just inside Main Entrance)",
        "Harbour Rotunda (center-bottom)",
        "Gift Shop (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "Far north-west corner above the Touch Pool" },
        { label: "B", position: "top-center", hint: "Directly north of the Central Kelp Tank" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West wing, just above the Gift Shop" },
        { label: "E", position: "center", hint: "Middle of the building above Harbour Rotunda" },
        { label: "F", position: "middle-right", hint: "East wing, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of the Ticket Desk" },
      ],
    },
    transcript_text: `Welcome to the Aquarium and Maritime Center! Please unfold your ground-floor orientation map so we can trace the main galleries before you begin exploring.

You enter through the Main Entrance at the bottom center of the plan, right beside the Ticket Desk. Just ahead of you is the bright Harbour Rotunda, and tucked into the bottom-left corner is our Gift Shop.

If you'd like to drop off coats or check in a school group first, turn immediately right as you pass the Ticket Desk. That bottom-right room is the Group Cloakroom & Briefing Hall, conveniently placed near the doors so classes don't crowd the main lobby.

Now walk back to the Harbour Rotunda and head left into the western wing. Directly above the Gift Shop in the middle-left section is the Coastal Touch Pool, where children can gently feel starfish under staff supervision. Continue straight north past the Touch Pool into the top-left corner, and you'll reach the Jellyfish Glow Gallery, which is kept darkened so the tanks shine clearly.

Returning to the heart of the building, right in the center above the Harbour Rotunda stands our giant Central Kelp Tank, stretching two storeys high. Directly behind it at the very top-center of the map is the Deep-Ocean Cinema, where our twenty-minute documentary screens every half hour.

Finally, head across to the eastern wing on your right. In the middle-right hall, directly opposite the Coastal Touch Pool, we have the Historic Shipwrecks Exhibition, featuring recovered anchors and navigation instruments. And if you continue up into the top-right corner, you'll find the Sea Turtle Rehabilitation Bay, where our vets care for rescued coastal turtles.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Group Cloakroom & Briefing Hall located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right past the Ticket Desk leads to the bottom-right room, which is Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Coastal Touch Pool?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Directly above the Gift Shop in the middle-left section is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Jellyfish Glow Gallery?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing north past the Touch Pool into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Deep-Ocean Cinema?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the Central Kelp Tank (E) at the top-center of the map is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Historic Shipwrecks Exhibition situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right hall directly opposite the Coastal Touch Pool (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-07-p5",
    passage_title: "Conversations on Marine Conservation & Aquarium Operations",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Curator: Nadia, I've reviewed the draft labels for the new Baltic estuary tank, and I'm worried visitors—especially families with younger children—might skim right past the salinity chart without taking anything in.
Nadia: I see what you mean—the numbers look like a dense textbook table right now. Instead of listing percentages in small print, what if we place a simple colour-coded dial next to the glass showing how freshwater rivers mix with salty seawater?
Curator: That's much more intuitive, especially for younger students visiting on school trips. Keep the scientific data on the QR code link for university groups, though, so we don't lose depth or academic accuracy.
Nadia: Agreed—I'll revise the graphic panel and send you a proof before Friday's print deadline.

Extract 2
Technician: Excuse me, Mr. Davis, the chiller unit on Tank Four has been drawing twenty percent more power than usual all this week, and the condenser fans are running almost nonstop.
Manager: Is the compressor failing, or is warm air leaking into the basement plant room from the loading bay?
Technician: Neither, actually. When contractors repainted the outer corridor on Monday, they stacked empty paint crates right against the rear intake grille, blocking airflow. Once we cleared the crates, the temperature stabilized immediately, though I'd like to paint yellow floor markings so nobody blocks that vent again.
Manager: Good catch—go ahead and order the floor tape today and log the incident in the maintenance book.

Extract 3
Student: Dr. Bekov, I'm applying for the summer aquarist internship, and I'm quite nervous because I've never worked in a large public aquarium before.
Dr. Bekov: That's completely fine—we don't expect undergraduates to have commercial tank experience. What really separates strong applicants is reliability during early-morning water-quality testing and clear, consistent note-taking when fish behaviour changes.
Student: I've kept freshwater aquariums at home for four years and logged water chemistry every week in a notebook. Should I mention that on my application?
Dr. Bekov: Definitely—concrete habits like daily logging matter far more to us than flashy coursework or memorized Latin names.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why does the curator dislike the current salinity chart?",
        options_json: [
          "The numbers are scientifically inaccurate.",
          "Visitors are likely to ignore it because it looks too dense.",
          "The print deadline has already passed.",
          "It is placed too high for children to read.",
        ],
        correct_answer: "Visitors are likely to ignore it because it looks too dense.",
        explanation: "The curator worries visitors might skim past it, and Nadia agrees the numbers look like a textbook table.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: Where will the detailed scientific data be placed?",
        options_json: [
          "On a separate printed leaflet",
          "Inside the gift shop guidebook",
          "Behind a QR code link",
          "On the main lobby screen",
        ],
        correct_answer: "Behind a QR code link",
        explanation: "The curator asks Nadia to keep the scientific data on the QR code link for university groups.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What caused Tank Four's chiller unit to use extra power?",
        options_json: [
          "A worn-out compressor inside the unit",
          "Stacked crates obstructing the air intake",
          "A broken thermostat in the plant room",
          "Warm weather outside the building",
        ],
        correct_answer: "Stacked crates obstructing the air intake",
        explanation: "Painters stacked empty paint crates against the rear intake grille, blocking airflow.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What preventive measure does the technician propose?",
        options_json: [
          "Moving the chiller unit to the roof",
          "Installing a louder temperature alarm",
          "Adding yellow floor markings near the vent",
          "Locking the corridor during maintenance",
        ],
        correct_answer: "Adding yellow floor markings near the vent",
        explanation: "The technician wants to paint yellow floor markings so nobody blocks the vent again.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What quality does Dr. Bekov value most in summer interns?",
        options_json: [
          "Prior employment at a large aquarium",
          "Advanced university coursework in biology",
          "Dependability with routine testing and careful records",
          "Confidence speaking to large tour groups",
        ],
        correct_answer: "Dependability with routine testing and careful records",
        explanation: "Dr. Bekov emphasizes reliability during early-morning water-quality testing and clear note-taking.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why does Dr. Bekov encourage the student to mention their home aquariums?",
        options_json: [
          "It shows consistent practical habits like weekly logging.",
          "The center needs help designing a new freshwater tank.",
          "It proves the student can repair filtration pumps.",
          "Few applicants have ever owned pets.",
        ],
        correct_answer: "It shows consistent practical habits like weekly logging.",
        explanation: "Dr. Bekov says concrete habits like daily logging matter far more than flashy coursework.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-07-p6",
    passage_title: "Lecture: Engineering Modern Oceanarium Habitats",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good morning. In today's marine engineering seminar, we are looking behind the scenes at how modern oceanariums design, build, and maintain massive underwater habitats that keep delicate sea creatures healthy while offering visitors an unobstructed view.

When public aquariums first became popular in the mid-nineteenth century, exhibition tanks were built with thick plate glass set into heavy cast-iron frames. While iron was strong, it corroded rapidly in saltwater, and plate glass shattered easily if water pressure spiked—limiting tanks to shallow depths of just one or two metres. Moreover, thick glass distorted light, making fish appear warped or blurred from certain angles.

Everything changed in the nineteen-seventies with the widespread adoption of cast acrylic. Unlike conventional glass, acrylic has nearly the same refractive index as water, meaning visitors can peer into a ten-metre-deep shark lagoon with almost zero visual distortion. Even more remarkably, acrylic panels can be chemically bonded on site, creating seamless curved tunnels that allow guests to walk directly beneath swimming rays and reef sharks.

Yet the viewing window is only a tiny fraction of an aquarium's engineering. Behind every public gallery lies a vast network of pipes, pumps, and filtration chambers known as the life-support system. In coastal cities, engineers once pumped raw seawater straight from nearby harbours, only to discover that passing ships, industrial runoff, and seasonal algae blooms made coastal water dangerously unpredictable. Today, most major facilities operate closed-loop systems that manufacture artificial seawater from purified freshwater and mineral salts, recirculating and cleaning ninety-five percent of the water continuously.

Biological filtration is the silent hero of this closed loop. Fish waste produces toxic ammonia, which must be neutralized before it harms sensitive species. Water is therefore pumped through giant towers packed with porous ceramic beads coated in beneficial bacteria. These microscopic organisms convert harmful ammonia into relatively harmless compounds, mimicking the natural nitrogen cycle of an open coral reef.

Lighting design has undergone a similar revolution. Corals rely on microscopic algae living inside their tissues, which require very specific wavelengths of blue and ultraviolet light to photosynthesize. Early metal-halide lamps generated intense heat that warmed the water and consumed huge amounts of electricity. Modern aquariums use programmable LED arrays that simulate natural sunrise, passing clouds, and even lunar cycles—triggering seasonal spawning in captive corals for the first time in history.

Finally, contemporary marine centers must balance public spectacle with ethical stewardship. Rather than capturing wild adults from fragile reefs, leading institutions collaborate on captive breeding programs and rescue operations, turning every tank into a living laboratory for ocean conservation.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Nineteenth-century tanks used cast-iron frames that ______ quickly when exposed to saltwater. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "corroded",
        explanation: "The lecture notes that cast-iron frames 'corroded rapidly in saltwater.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Cast acrylic allows visitors to view deep tanks with almost no visual ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "distortion",
        explanation: "Acrylic has nearly the same refractive index as water, giving 'almost zero visual distortion.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Pumping seawater directly from harbours proved risky due to ships, runoff, and ______ blooms. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "algae",
        explanation: "The speaker mentions 'passing ships, industrial runoff, and seasonal algae blooms.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Biological filter towers use porous ceramic ______ to house helpful bacteria. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "beads",
        explanation: "Water is pumped through towers packed with 'porous ceramic beads coated in beneficial bacteria.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Programmable LED lights can even mimic ______ cycles to encourage corals to reproduce. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "lunar",
        explanation: "Modern LED arrays simulate sunrise, passing clouds, and 'even lunar cycles.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Leading aquariums prioritize captive ______ and rescue work over taking fish from the wild. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "breeding",
        explanation: "Institutions collaborate on 'captive breeding programs and rescue operations.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // PAPER 8: YOUTH CULTURAL CENTER & OBSERVATORY (ml-l-08-p1 .. ml-l-08-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-08-p1",
    passage_title: "Everyday Situations at the Youth Cultural Center & Observatory",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Student: Excuse me, is the rooftop telescope dome open for public stargazing tonight?
Attendant: Unfortunately, thick cloud cover is rolling in from the west, so we've cancelled tonight's live viewing. However, the indoor planetarium show at eight o'clock still has plenty of seats left.

Extract 2
Girl: Hi, I'd like to sign up for the Saturday pottery workshop. Do I need to bring my own clay or tools?
Coordinator: Everything is supplied in the studio, including aprons. Just avoid wearing long sleeves that might drag through the wet clay, and tie back long hair before class starts.

Extract 3
Announcement: Attention visitors. The youth photography exhibition in Gallery Two will close thirty minutes early today—at four-thirty instead of five—so our technicians can set up lighting for tonight's acoustic concert.

Extract 4
Man: Hello, how much are tickets for the evening planetarium screening?
Clerk: Adult tickets are seven pounds, and students with a valid ID pay four pounds. If you're coming with a group of five or more, there's a flat rate of three pounds fifty per person.

Extract 5
Boy: Hey Laylo, are you still coming to the robotics club meeting at four?
Girl: I won't make it to the start, I'm afraid—our orchestra rehearsal ran overtime because we're preparing for Friday's festival. Save me a seat near the back, and I'll join you around four-thirty.

Extract 6
Woman: Cultural center reception, good afternoon.
Caller: Hi, I left a black sketchbook in the reading lounge yesterday afternoon. Has anyone handed it in?
Woman: Let's see—we have a black spiral notebook with astronomy stickers on the cover, and a plain grey sketchbook. Neither matches a plain black sketchbook, I'm afraid.

Extract 7
Man: Excuse me, where do I drop off my entry form for the annual short-story competition?
Woman: The online portal closed at noon, so paper forms now go in the silver postbox outside the director's office on the second floor—not the reception desk downstairs.

Extract 8
Librarian: Just a reminder before you borrow a telescope kit for the weekend. Please check that the tripod legs and star chart are inside the carrying case before leaving, and return the kit by Monday at five to avoid a late fee.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why is tonight's rooftop stargazing cancelled?",
        options_json: [
          "The main telescope is undergoing repairs.",
          "Heavy clouds are expected to block the sky.",
          "All seats for the evening have sold out.",
          "The rooftop terrace is closed for a concert.",
        ],
        correct_answer: "Heavy clouds are expected to block the sky.",
        explanation: "The attendant says thick cloud cover is rolling in from the west, so live viewing is cancelled.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What are pottery participants advised to do before class?",
        options_json: [
          "Bring their own apron and clay",
          "Pay a small fee for studio tools",
          "Avoid loose sleeves and tie back long hair",
          "Arrive thirty minutes early to clean tables",
        ],
        correct_answer: "Avoid loose sleeves and tie back long hair",
        explanation: "The coordinator advises avoiding long sleeves that might drag in wet clay and tying back long hair.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why is Gallery Two closing early today?",
        options_json: [
          "The photography exhibition has ended.",
          "Staff are preparing lighting for an evening concert.",
          "A power cut affected the second floor.",
          "The gallery is being repainted tomorrow.",
        ],
        correct_answer: "Staff are preparing lighting for an evening concert.",
        explanation: "Technicians need to set up lighting for tonight's acoustic concert.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much does a single student ticket cost?",
        options_json: [
          "Three pounds fifty",
          "Four pounds",
          "Five pounds",
          "Seven pounds",
        ],
        correct_answer: "Four pounds",
        explanation: "The clerk states that students with a valid ID pay four pounds.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why will Laylo arrive late to the robotics club?",
        options_json: [
          "She missed her afternoon bus.",
          "She had to finish a science project.",
          "Her orchestra practice lasted longer than planned.",
          "She went home to pick up her laptop.",
        ],
        correct_answer: "Her orchestra practice lasted longer than planned.",
        explanation: "Laylo explains that orchestra rehearsal ran overtime ahead of Friday's festival.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: What has been handed in to lost property?",
        options_json: [
          "A plain black sketchbook",
          "A black spiral notebook with stickers",
          "A grey folder with astronomy notes",
          "A blue backpack from the reading lounge",
        ],
        correct_answer: "A black spiral notebook with stickers",
        explanation: "The receptionist has a black spiral notebook with astronomy stickers and a plain grey sketchbook.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where should the man submit his paper competition form?",
        options_json: [
          "At the downstairs reception desk",
          "Through the online portal",
          "In the silver postbox on the second floor",
          "Inside the reading lounge",
        ],
        correct_answer: "In the silver postbox on the second floor",
        explanation: "Paper forms go in the silver postbox outside the director's office on the second floor.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: When must weekend telescope kits be returned?",
        options_json: [
          "By Sunday at noon",
          "By Monday at five",
          "By Tuesday morning",
          "Within twenty-four hours",
        ],
        correct_answer: "By Monday at five",
        explanation: "Borrowers must return the kit by Monday at five to avoid a late fee.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-08-p2",
    passage_title: "Autumn Astronomy & Arts Festival Orientation",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Welcome everyone to our student steward briefing for the Autumn Astronomy and Arts Festival at the Youth Cultural Center. We're expecting over six hundred young visitors this weekend, so let's confirm the latest schedule changes before doors open.

First, our keynote talk by astrophysicist Professor Aliev was advertised on the posters for six-thirty, but his flight from Tashkent arrived ahead of schedule—no, sorry, his train was delayed slightly—so the talk will start at seven o'clock in the main hall.

Second, visitors attending the evening sky-watch on the observatory terrace should dress warmly. We're providing free herbal tea at the rooftop kiosk, and every guest who checks in receives a red torch so they can read star maps without ruining their night vision.

Third, the youth theatre group's rehearsal has been moved out of Studio One because the soundboard is being upgraded. All drama warm-ups will take place in the basement cellar—actually, let's call it by its proper name on the signs: the Garden Pavilion, which seats up to eighty students comfortably.

Fourth, regarding the digital illustration contest: participants don't need to bring their own drawing tablets, as the media lab has twenty workstations ready. However, everyone must save their final artwork as a single image file before five-fifteen so the judges can review entries on time.

Finally, if anyone asks about bike security, the indoor racks near the side gate lock automatically at nine. Remind cyclists to collect a numbered ticket from the security guard before heading upstairs.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Professor Aliev's keynote talk will now begin at ______ o'clock. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "seven",
        explanation: "Although advertised for 6:30, the talk will start at seven o'clock due to a train delay.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Guests at the evening sky-watch are given a red ______ to read star maps safely. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "torch",
        explanation: "Every guest who checks in receives a red torch to preserve their night vision.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Drama warm-ups have been relocated to the ______ Pavilion. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Garden",
        explanation: "The speaker clarifies the proper name on the signs is the Garden Pavilion.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The relocated drama space can seat up to ______ students. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "eighty",
        explanation: "The Garden Pavilion seats up to eighty students comfortably.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Contestants must save their digital illustration as a single ______ file before 5:15. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "image",
        explanation: "Everyone must save their final artwork as a single image file before five-fifteen.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Cyclists should pick up a numbered ______ from the security guard. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ticket",
        explanation: "Cyclists are reminded to collect a numbered ticket from the security guard.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-08-p3",
    passage_title: "Student Feedback on the Youth Cultural Center's Evening Clubs",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I joined the astrophotography club back in September, and what really kept me coming every Thursday wasn't the fancy camera gear—it was how patient the older students were. Whenever I struggled to focus my lens on Saturn, two of the senior members stayed behind after the session to walk me through manual exposure settings step by step. That welcoming atmosphere made a huge difference for a complete beginner.

Speaker 2: To be honest, I was disappointed by the creative writing circle this term. The room is lovely and quiet, yet almost every week the same two outspoken members dominated the discussion for forty minutes while quieter writers barely got five minutes of feedback on their drafts. Without a strict timer from the moderator, the sessions felt quite unbalanced.

Speaker 3: I signed up for the acoustic guitar workshop mainly to learn a few folk songs, but the surprise highlight for me was performing at the monthly open-mic night in the courtyard. Playing in front of forty peers terrified me at first, yet getting through a whole song without stopping gave me a massive boost of confidence that carried over into my school presentations.

Speaker 4: I love the variety of evening clubs here, though the timetable clashes are getting annoying. Both the astronomy lecture and the digital film editing class run at six-thirty on Wednesdays, which forces students interested in both science and media to choose one and miss the other. Spreading popular workshops across different evenings would solve the problem overnight.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Live performance opportunities helped build personal confidence.
B. Supportive peer mentoring made beginners feel included.
C. Scheduling overlaps prevent students from attending two favourite clubs.
D. A few dominant voices left others with little feedback time.
E. Equipment in the media lab is too outdated for video editing.
F. Membership fees are too expensive for high-school students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 1 highlights how senior members stayed behind to patiently guide beginners step by step.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Live performance opportunities helped build personal confidence.
B. Supportive peer mentoring made beginners feel included.
C. Scheduling overlaps prevent students from attending two favourite clubs.
D. A few dominant voices left others with little feedback time.
E. Equipment in the media lab is too outdated for video editing.
F. Membership fees are too expensive for high-school students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 2 says two outspoken members dominated discussions while quieter writers got almost no feedback time.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Live performance opportunities helped build personal confidence.
B. Supportive peer mentoring made beginners feel included.
C. Scheduling overlaps prevent students from attending two favourite clubs.
D. A few dominant voices left others with little feedback time.
E. Equipment in the media lab is too outdated for video editing.
F. Membership fees are too expensive for high-school students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 3 says playing at the open-mic night gave them confidence that carried over into school presentations.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Live performance opportunities helped build personal confidence.
B. Supportive peer mentoring made beginners feel included.
C. Scheduling overlaps prevent students from attending two favourite clubs.
D. A few dominant voices left others with little feedback time.
E. Equipment in the media lab is too outdated for video editing.
F. Membership fees are too expensive for high-school students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 4 complains that two popular classes run at the exact same time on Wednesdays.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-08-p4",
    passage_title: "Youth Cultural Center & Observatory Campus Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Youth Cultural Center & Observatory — Ground & Dome Access",
      entrance: "Main Gate (Bottom Center)",
      landmarks: [
        "Information Booth (just inside Main Gate)",
        "Sculpture Courtyard (center-bottom)",
        "Book Café (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "North-west corner above the Art Studios" },
        { label: "B", position: "top-center", hint: "Directly north of the Planetarium Dome" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West path, directly above the Book Café" },
        { label: "E", position: "center", hint: "Middle of the campus above Sculpture Courtyard" },
        { label: "F", position: "middle-right", hint: "East path, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of the Information Booth" },
      ],
    },
    transcript_text: `Welcome to the Youth Cultural Center and Observatory! Let's look at your campus map so you can find every studio and viewing area easily.

You arrive through the Main Gate at the bottom center, right in front of the Information Booth. Ahead of you lies the open Sculpture Courtyard, and over in the bottom-left corner is our popular Book Café.

If you've brought instruments or heavy camera tripods, turn immediately right past the Information Booth into the bottom-right building. That's the Equipment Locker & Check-In Desk, where stewards store bags safely during evening events.

Now walk back to the Sculpture Courtyard and follow the western path on your left. Directly above the Book Café in the middle-left wing are the Ceramic & Painting Studios, recognizable by their wide skylights. Continue north past the studios into the top-left corner, and you'll reach the Media & Podcast Lab, where students edit films and record audio.

Returning to the center of the campus, directly above the Sculpture Courtyard sits the silver Planetarium Dome, our largest circular building. Just behind it at the very top-center of the map, on slightly higher ground, is the Rooftop Telescope Terrace, reached by an outdoor spiral staircase.

Finally, walk over to the eastern side on your right. In the middle-right space, directly opposite the Ceramic & Painting Studios across the courtyard, we have the Acoustic Rehearsal Hall for music bands. And up in the top-right corner sits the Quiet Study Garden, a peaceful spot with wooden benches and solar lanterns for evening reading.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Equipment Locker & Check-In Desk located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right past the Information Booth leads to the bottom-right building, Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Ceramic & Painting Studios?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Directly above the Book Café in the middle-left wing is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Media & Podcast Lab?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing north past the studios into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Rooftop Telescope Terrace?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Just behind the central Planetarium Dome (E) at the top-center of the map is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Acoustic Rehearsal Hall situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right space directly opposite the Ceramic & Painting Studios (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-08-p5",
    passage_title: "Conversations on Astronomy Outreach & Youth Arts",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Director: Samir, our Friday night planetarium shows have been half-empty all month, even though our weekend daytime workshops are completely packed. Any idea why attendance has dropped off?
Samir: I asked a few local high-schoolers yesterday after school. Most of them thought the seven-thirty show was still the same pre-recorded documentary we've been running since January. They didn't realize our astronomers now host a live Q&A about recent Mars rover discoveries right afterward.
Director: Ah, so it's clearly a publicity issue rather than ticket pricing or evening timing. Let's update the street banners near the main boulevard and all our social posts this week to highlight the live Q&A segment prominently.

Extract 2
Teacher: Excuse me, Ms. Kim, my tenth-grade physics class is visiting the observatory next Tuesday morning, and two students in the group use wheelchairs. Will they be able to reach the main telescope?
Ms. Kim: Yes, definitely. Our new lift reaches the main observation deck directly, and we keep a specially adapted refractor telescope on a lower mount so wheelchair users can look through the eyepiece comfortably without standing up.
Teacher: That's wonderful to hear—they'll be thrilled. Should I let your team know in advance?
Ms. Kim: Please do—just email us their names by Friday afternoon so we have the lower mount aligned and ready before your school bus arrives.

Extract 3
Producer: Maya, the sound engineer noticed a persistent hum on the courtyard microphones during last night's poetry slam. Did you spot what caused it when you packed up?
Maya: I checked all the cables carefully this morning. One of the outdoor extension reels was lying right next to the floodlight transformer, which created strong electrical interference. Moving the audio cable two metres away completely cleared the hum.
Producer: Great detective work. Let's run the audio lines along the brick wall from now on so they stay well clear of the lighting power boxes.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why have Friday planetarium audiences been smaller recently?",
        options_json: [
          "Ticket prices increased in January.",
          "Students assumed the show had not changed.",
          "The seven-thirty time slot is too late.",
          "Weekend workshops replaced the Friday screening.",
        ],
        correct_answer: "Students assumed the show had not changed.",
        explanation: "High-schoolers thought it was the same pre-recorded documentary and didn't know about the live Q&A.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: What do the director and Samir decide to do?",
        options_json: [
          "Lower Friday ticket prices for students",
          "Replace the documentary with a Mars film",
          "Promote the live Q&A in banners and online posts",
          "Move the Friday show to Saturday afternoon",
        ],
        correct_answer: "Promote the live Q&A in banners and online posts",
        explanation: "They agree to update street banners and social posts to highlight the live Q&A segment.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How does the observatory accommodate wheelchair users at the telescope?",
        options_json: [
          "By projecting the view onto a lobby screen",
          "By providing a telescope on a lowered mount",
          "By offering a virtual-reality headset tour",
          "By assigning a staff member to hold binoculars",
        ],
        correct_answer: "By providing a telescope on a lowered mount",
        explanation: "Ms. Kim explains they keep an adapted refractor telescope on a lower mount on the main deck.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why should the teacher email the observatory by Friday?",
        options_json: [
          "To reserve free bus parking near the gate",
          "To confirm the students' lunch preferences",
          "So staff can prepare and align the special mount",
          "To pay for the group tickets in advance",
        ],
        correct_answer: "So staff can prepare and align the special mount",
        explanation: "Ms. Kim asks for an email by Friday so the lower mount is aligned and ready before the bus arrives.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What caused the humming noise on the courtyard microphones?",
        options_json: [
          "A damaged microphone capsule",
          "Wind blowing across the courtyard",
          "An audio cable placed near a lighting transformer",
          "A faulty battery inside the wireless receiver",
        ],
        correct_answer: "An audio cable placed near a lighting transformer",
        explanation: "Maya found an outdoor extension reel next to the floodlight transformer, causing electrical interference.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: How will the team prevent this audio issue in future events?",
        options_json: [
          "By switching off the courtyard floodlights",
          "By routing audio cables along the brick wall",
          "By buying brand-new wireless microphones",
          "By moving the poetry slam indoors",
        ],
        correct_answer: "By routing audio cables along the brick wall",
        explanation: "The producer decides to run audio lines along the brick wall, well clear of the lighting power boxes.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-08-p6",
    passage_title: "Lecture: Light Pollution and the Architecture of Urban Observatories",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good evening, and welcome to our lecture on how public observatories have adapted to the growth of modern cities. Two centuries ago, astronomers could erect a domed observatory on a grassy hill just outside town and enjoy ink-black skies every clear night. Today, urban sprawl and bright streetlighting have transformed the night sky into a glowing orange haze—forcing scientists and cultural centers to rethink both telescope technology and city planning.

The primary culprit behind this artificial glow is unshielded outdoor lighting. Traditional globe streetlamps scatter a large percentage of their output sideways and upward into the atmosphere, where dust and moisture bounce that light back toward the ground. Ironically, much of this wasted energy does nothing to illuminate pavements; instead, it washes out faint starlight and makes galaxies invisible to the naked eye.

To combat this, many municipalities have begun installing full-cutoff fixtures that direct light strictly downward onto roads and footpaths. Equally important is colour temperature. Early white LEDs emitted intense blue wavelengths that scatter far more easily in the upper atmosphere than warm amber tones. By shifting urban streetlights toward warmer spectra and dimming commercial billboards after midnight, cities can dramatically restore sky visibility without compromising pedestrian safety.

Meanwhile, urban observatories themselves have adopted clever optical and digital solutions. Rather than relying solely on human eyesight at the eyepiece, modern youth observatories attach sensitive digital cameras equipped with narrowband filters. These precision glass filters block the specific wavelengths produced by sodium and LED streetlights while letting through the faint crimson glow of hydrogen gas in distant nebulae. As a result, students standing in the middle of a bustling city can capture crisp, detailed photographs of star-forming regions that were once observable only from remote mountain peaks.

Architecture also plays a vital role inside the cultural center. A telescope's mirror is extraordinarily sensitive to heat: even a warm breeze rising from a heated lobby below can distort starlight, making stars shimmer like pebbles under a stream. Consequently, observatory domes are painted bright white to reflect daytime sunlight, and automated vents open an hour before sunset so the interior air matches the cooler outdoor temperature.

Beyond technical fixes, public observatories serve an irreplaceable cultural purpose. When young people step onto a terrace and see the rings of Saturn or the craters of the Moon with their own eyes, astronomy stops feeling like abstract mathematics in a textbook. Protecting dark skies—through thoughtful lighting and accessible neighborhood domes—ensures that future generations never lose their direct connection to the cosmos.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Traditional globe streetlamps scatter light upward, where dust and ______ reflect it back down. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "moisture",
        explanation: "The lecture notes that 'dust and moisture bounce that light back toward the ground.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Early white LEDs produced strong ______ wavelengths that scatter easily in the atmosphere. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "blue",
        explanation: "Early white LEDs 'emitted intense blue wavelengths that scatter far more easily.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Narrowband filters allow cameras to capture the faint glow of ______ gas in distant nebulae. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "hydrogen",
        explanation: "The filters let through 'the faint crimson glow of hydrogen gas in distant nebulae.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Warm air rising from a heated ______ can distort starlight inside a telescope. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "lobby",
        explanation: "The speaker explains that 'a warm breeze rising from a heated lobby below can distort starlight.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Observatory domes are painted white to reflect daytime ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "sunlight",
        explanation: "Domes are painted bright white 'to reflect daytime sunlight.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Automated vents open before sunset so indoor air matches the cooler outdoor ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "temperature",
        explanation: "Automated vents open so 'the interior air matches the cooler outdoor temperature.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // PAPER 9: AGRICULTURAL EXPO & INNOVATION HALL (ml-l-09-p1 .. ml-l-09-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-09-p1",
    passage_title: "Everyday Situations at the Agricultural Expo & Innovation Hall",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Visitor: Excuse me, where can I watch the autonomous drone demonstration? The flyer says the north field, right?
Marshal: It was supposed to be outdoors, yes, but steady rain started twenty minutes ago, so the flight team moved the demo inside Hall B where there's a netted safety cage.

Extract 2
Woman: Hi, I'm a fruit grower from Fergana, and I'd like to register for the afternoon drip-irrigation seminar.
Clerk: Welcome! That seminar is free for registered farmers, though you'll need to scan your visitor pass at Door Three by one-forty-five to guarantee a headset for the translation channel.

Extract 3
Announcement: Attention exhibitors and guests. The regional honey and dried-fruit tasting counter in the Central Atrium will pause between twelve-thirty and one-fifteen while judges score the annual quality awards.

Extract 4
Man: Hello, how much is a day pass for the Agricultural Expo if I'm buying at the gate?
Cashier: A standard adult pass is nine pounds at the gate, or six pounds for agricultural college students with an ID card. Parking in the west meadow is included in both tickets.

Extract 5
Woman: Hey Jasur, are you coming over to the vertical-farming booth with us?
Man: Give me ten minutes—I'm waiting for my phone to charge at the solar bench outside. As soon as it hits thirty percent, I'll meet you right by the hydroponic lettuce tower.

Extract 6
Man: Expo information desk, how can I help?
Caller: Good morning, I'm bringing a group of twelve high-school students tomorrow. Can we book a guided tour of the Innovation Hall?
Man: Groups of ten or more can certainly book a free forty-minute tour, provided you email us before four o'clock today so we can assign a guide.

Extract 7
Woman: Excuse me, is there somewhere quiet I can take a short video call with my supplier?
Man: Sure. Walk past the machinery stands toward the glass corridor, and you'll find four soundproofed meeting pods on the right. They're free to use for up to thirty minutes.

Extract 8
Coordinator: Quick reminder for anyone testing the electric compact tractor on the outdoor track: please wear the high-visibility vest provided at the gate, and keep your speed below ten kilometres per hour around the corners.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why has the drone demonstration been moved to Hall B?",
        options_json: [
          "The north field is being used for tractor tests.",
          "Rainy weather forced the team indoors.",
          "The outdoor safety fence broke earlier.",
          "More spectators arrived than expected.",
        ],
        correct_answer: "Rainy weather forced the team indoors.",
        explanation: "The marshal explains that steady rain started twenty minutes ago, so the demo moved inside Hall B.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why should the woman scan her pass by one-forty-five?",
        options_json: [
          "To pay the farmer registration fee",
          "To collect a printed irrigation manual",
          "To secure a translation headset",
          "To reserve a front-row seat",
        ],
        correct_answer: "To secure a translation headset",
        explanation: "The clerk says she needs to scan her visitor pass by 1:45 to guarantee a translation headset.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why will the honey tasting counter close temporarily at twelve-thirty?",
        options_json: [
          "Staff are restocking fresh samples.",
          "Judges are evaluating entries for awards.",
          "The Central Atrium is being cleaned.",
          "The afternoon seminar is starting nearby.",
        ],
        correct_answer: "Judges are evaluating entries for awards.",
        explanation: "The counter pauses from 12:30 to 1:15 while judges score the annual quality awards.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much does an agricultural college student pay at the gate?",
        options_json: [
          "Six pounds",
          "Seven pounds",
          "Nine pounds",
          "Twelve pounds",
        ],
        correct_answer: "Six pounds",
        explanation: "The cashier states that agricultural college students with an ID card pay six pounds.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why is Jasur delaying joining the group at the vertical-farming booth?",
        options_json: [
          "He is buying lunch at the atrium.",
          "He is waiting for his phone to charge.",
          "He is speaking with a machinery exhibitor.",
          "He lost his expo map outside.",
        ],
        correct_answer: "He is waiting for his phone to charge.",
        explanation: "Jasur says he is waiting at the solar bench until his phone charges to thirty percent.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: What must the caller do to arrange a free guided tour for tomorrow?",
        options_json: [
          "Arrive thirty minutes before the expo opens",
          "Pay a refundable deposit at the gate",
          "Send an email before four o'clock today",
          "Reduce the group size to ten students",
        ],
        correct_answer: "Send an email before four o'clock today",
        explanation: "The staff member says groups of ten or more can book a free tour if they email before 4:00 p.m. today.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where can the woman make a quiet video call?",
        options_json: [
          "Inside the machinery exhibition hall",
          "At the outdoor solar benches",
          "In the soundproofed pods off the glass corridor",
          "Behind the main information desk",
        ],
        correct_answer: "In the soundproofed pods off the glass corridor",
        explanation: "The man directs her past the machinery stands to four soundproofed meeting pods on the right.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: What safety rule applies to drivers testing the electric tractor?",
        options_json: [
          "They must hold a commercial lorry licence.",
          "They must wear a high-visibility vest.",
          "They must drive only in straight lines.",
          "They must complete a written test first.",
        ],
        correct_answer: "They must wear a high-visibility vest.",
        explanation: "Drivers must wear the high-visibility vest provided at the gate and keep below 10 km/h on corners.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-09-p2",
    passage_title: "Agricultural Expo Exhibitor & Steward Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning everyone, and welcome to the opening-day briefing for stewards and exhibitors at the Agricultural Expo and Innovation Hall. Before the gates open to regional growers and students, let's check a few last-minute updates.

First, the opening speech by the Deputy Minister of Agriculture was printed in the programme for nine-thirty, but his convoy is arriving slightly earlier—no, actually, they asked for an extra fifteen minutes for press photos—so the ceremony will start at nine forty-five on the main stage.

Second, at the soil-testing clinic in Hall A, farmers can bring up to two samples from their fields for free rapid analysis. Please remind visitors that samples must be packed in a sealed plastic bag rather than paper envelopes, which tear easily when damp.

Third, the live greenhouse automation demo has been shifted. Because technicians are still calibrating the misting valves in Pavilion One, all morning sessions will run in Pavilion Three instead, which has stepped seating for fifty observers.

Fourth, regarding the Youth Agritech Pitch Competition at three o'clock: finalists originally had seven minutes each to present their prototypes, but because two extra university teams qualified yesterday, each speaker is now limited to five minutes so the awards finish before six.

Finally, exhibitors unloading heavy seed sacks or machinery parts must clear all delivery vans from the service lane by eight-thirty. Any vehicle left after that time will be directed to the gravel car park behind the grain silos, where a free shuttle runs every ten minutes.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The opening ceremony will now begin at nine ______ on the main stage. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "forty-five",
        explanation: "Although printed for 9:30, the ceremony will start at nine forty-five.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Farmers bringing soil samples must pack them in a sealed ______ bag. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "plastic",
        explanation: "Samples must be packed in a sealed plastic bag rather than paper envelopes.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Morning greenhouse automation demos will take place in Pavilion ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Three",
        explanation: "All morning sessions will run in Pavilion Three instead of Pavilion One.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The alternative pavilion provides stepped seating for ______ observers. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "fifty",
        explanation: "Pavilion Three has stepped seating for fifty observers.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Each finalist in the Youth Agritech Pitch Competition now has ______ minutes to present. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "five",
        explanation: "Because two extra teams qualified, each speaker is now limited to five minutes.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Late delivery vans will be moved to the ______ car park behind the silos. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "gravel",
        explanation: "Vehicles left after 8:30 will be directed to the gravel car park behind the grain silos.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-09-p3",
    passage_title: "Farmer Perspectives on the New Smart-Irrigation Exhibits",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I came to the Innovation Hall mainly to compare soil-moisture sensors for my apple orchard, and what impressed me most wasn't the sensors themselves—it was seeing actual water-saving figures from a local farm just twenty kilometres away. Having a real grower walk through his electricity and pump bills before and after installation convinced me far more than any glossy brochure ever could.

Speaker 2: Honestly, I left the drone-mapping booth feeling a bit misled. The presenter spent fifteen minutes showing stunning three-dimensional crop maps on a giant screen, yet refused to give a clear price for the annual software subscription until we handed over our phone numbers for a sales follow-up. Farmers need transparent costs up front, not a sales pitch.

Speaker 3: My favourite discovery today was a low-tech solar drying rack designed by three engineering students. Unlike most expensive equipment here that depends on constant internet access and cloud dashboards, this unit uses simple thermal vents that any village mechanic can easily repair with basic tools. Practicality like that matters hugely in rural districts.

Speaker 4: I think the exhibitors know their technology inside out, though the live demonstrations were hard to follow because of the terrible hall acoustics. Every time two machinery booths ran noisy generators simultaneously, the presenter's voice echoed off the high concrete ceiling until you missed half the technical instructions. Adding small wireless earpieces for attendees would make the technical talks much clearer.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Simple, easily repairable designs are more practical for rural areas.
B. Real-world cost data from a nearby grower was the most persuasive evidence.
C. Background noise in the hall made technical explanations difficult to hear.
D. Exhibitors avoided giving clear pricing during demonstrations.
E. Government subsidies for new machinery are too slow to arrive.
F. Online registration for the expo took longer than expected.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 1 was convinced by seeing real water-saving figures and utility bills from a local farm.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Simple, easily repairable designs are more practical for rural areas.
B. Real-world cost data from a nearby grower was the most persuasive evidence.
C. Background noise in the hall made technical explanations difficult to hear.
D. Exhibitors avoided giving clear pricing during demonstrations.
E. Government subsidies for new machinery are too slow to arrive.
F. Online registration for the expo took longer than expected.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 2 felt misled because the presenter refused to give a clear software price without taking phone numbers.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Simple, easily repairable designs are more practical for rural areas.
B. Real-world cost data from a nearby grower was the most persuasive evidence.
C. Background noise in the hall made technical explanations difficult to hear.
D. Exhibitors avoided giving clear pricing during demonstrations.
E. Government subsidies for new machinery are too slow to arrive.
F. Online registration for the expo took longer than expected.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 3 praised the solar drying rack because any village mechanic can repair it with basic tools.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Simple, easily repairable designs are more practical for rural areas.
B. Real-world cost data from a nearby grower was the most persuasive evidence.
C. Background noise in the hall made technical explanations difficult to hear.
D. Exhibitors avoided giving clear pricing during demonstrations.
E. Government subsidies for new machinery are too slow to arrive.
F. Online registration for the expo took longer than expected.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 4 notes that generator noise and concrete echoes made it hard to hear presenters.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-09-p4",
    passage_title: "Agricultural Expo & Innovation Hall Floor Plan",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Agricultural Expo & Innovation Hall — Main Floor Plan",
      entrance: "South Entrance (Bottom Center)",
      landmarks: [
        "Badge Check-In (just inside South Entrance)",
        "Central Produce Atrium (center-bottom)",
        "Farmers' Tea Lounge (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "North-west corner above Soil Lab" },
        { label: "B", position: "top-center", hint: "Directly north of the Vertical Farming Tower" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West aisle, directly above Farmers' Tea Lounge" },
        { label: "E", position: "center", hint: "Middle of the hall above Central Produce Atrium" },
        { label: "F", position: "middle-right", hint: "East aisle, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of Badge Check-In" },
      ],
    },
    transcript_text: `Welcome to the Agricultural Expo and Innovation Hall! Take a moment to look at your floor plan so you can navigate all seven exhibition zones with ease.

You enter through the South Entrance at the bottom center, right beside Badge Check-In. Straight ahead is the lively Central Produce Atrium, and tucked into the bottom-left corner is the Farmers' Tea Lounge, where complimentary green tea is served all day.

If you're attending a private supplier meeting or need translation headsets, turn immediately right as you pass Badge Check-In. That bottom-right space is the Business & Press Hub, conveniently located right by the entrance.

Now walk back to the Central Produce Atrium and take the western aisle on your left. Directly above the Farmers' Tea Lounge in the middle-left section is the Soil & Water Testing Lab, where specialists demonstrate rapid nutrient kits. Continue straight north past the lab into the top-left corner, and you'll find the Drone & Robotics Arena, enclosed by high safety netting.

Returning to the center of the hall, standing directly above the Produce Atrium is our showpiece Vertical Farming Tower, glowing with pink and blue grow lights. Directly behind it at the very top-center of the map is the Innovation Pitch Stage, where student teams present new prototypes every hour.

Finally, cross over to the eastern aisle on your right. In the middle-right bay, directly opposite the Soil & Water Testing Lab, we have the Electric Machinery & Tractors Display. And if you continue up into the top-right corner, you'll reach the Seed Bank & Heritage Crops Vault, showcasing drought-tolerant regional varieties.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Business & Press Hub located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right past Badge Check-In leads to the bottom-right space, Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Soil & Water Testing Lab?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Directly above the Farmers' Tea Lounge in the middle-left section is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Drone & Robotics Arena?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing north past the Soil Lab into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Innovation Pitch Stage?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the central Vertical Farming Tower (E) at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Electric Machinery & Tractors Display situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right bay directly opposite the Soil & Water Testing Lab (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-09-p5",
    passage_title: "Conversations on Sustainable Farming & Agritech Trials",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Agronomist: Dilnoza, I looked closely at the harvest trial data from your greenhouse tomato rows, and the fruit yield jumped fifteen percent after switching to subsurface drip lines.
Dilnoza: Yes, and what surprised me even more was how much weed growth dropped between the rows. Because water goes straight to the roots underground, the surface soil stays dry, so weeds never get a chance to sprout in the aisles.
Agronomist: That saves both irrigation water and manual weeding labour every single week during peak growing season. Are you planning to expand the system to your sweet pepper tunnels next spring?
Dilnoza: Definitely—we're ordering the extra tubing and pressure regulators this month before winter prices rise.

Extract 2
Investor: I really like your solar-powered cold-storage unit for small orchards, Aziz, but the battery pack looks quite expensive for small village cooperatives on tight budgets.
Aziz: That's a fair point, and we heard the same feedback during regional field trials. Instead of using oversized lithium batteries to run the compressor all night, we freeze blocks of salt-water gel during sunny afternoon hours. Those frozen thermal packs keep the insulated chamber at four degrees Celsius until morning at less than half the battery cost.
Investor: Clever—using thermal storage instead of pure electricity makes the routine maintenance far simpler for rural technicians and local farm mechanics too.

Extract 3
Coordinator: Dr. Umarov, several visiting growers asked why our printed expo booklet didn't list chemical pesticide brands this year. Are we banning those companies from the exhibition hall?
Dr. Umarov: Not banning them, no—we simply reserved the main Innovation Hall this season for biological pest-control exhibits, like beneficial insects and pheromone traps. Growers who still want conventional chemical advice can easily visit the licensed advisory desk in the outer courtyard.
Coordinator: Got it—I'll make sure our floor stewards direct anyone asking straight out to the courtyard desk without any unnecessary confusion or delay.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: What unexpected benefit did Dilnoza notice from subsurface drip irrigation?",
        options_json: [
          "Tomatoes ripened three weeks earlier.",
          "Fewer weeds grew between the plant rows.",
          "Greenhouse humidity rose significantly.",
          "Fertilizer costs were cut in half.",
        ],
        correct_answer: "Fewer weeds grew between the plant rows.",
        explanation: "Dilnoza says keeping the surface soil dry meant weeds never got a chance to sprout.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: Why is Dilnoza ordering extra tubing before winter?",
        options_json: [
          "To replace damaged tomato lines",
          "To avoid higher seasonal prices later",
          "To qualify for a government grant",
          "To test a new greenhouse roof",
        ],
        correct_answer: "To avoid higher seasonal prices later",
        explanation: "She says they are ordering extra tubing for the pepper tunnels before winter prices rise.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How does Aziz keep his cold-storage unit cool overnight without huge batteries?",
        options_json: [
          "By connecting the unit to a diesel generator",
          "By burying the storage chamber underground",
          "By freezing salt-water gel blocks during the day",
          "By opening rooftop vents after sunset",
        ],
        correct_answer: "By freezing salt-water gel blocks during the day",
        explanation: "Aziz freezes blocks of salt-water gel during sunny afternoon hours to keep the chamber at 4°C overnight.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What extra advantage does the investor see in Aziz's design?",
        options_json: [
          "It can fit onto the back of a pickup truck.",
          "Rural technicians can maintain it more easily.",
          "It generates surplus electricity for nearby homes.",
          "It works even during weeks of cloudy weather.",
        ],
        correct_answer: "Rural technicians can maintain it more easily.",
        explanation: "The investor notes that thermal storage makes maintenance far simpler for rural technicians.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why are chemical pesticide brands absent from the main Innovation Hall?",
        options_json: [
          "Chemical companies declined to attend the expo.",
          "The main hall is dedicated to biological pest-control methods.",
          "New regulations prohibited all pesticide advertising.",
          "There was not enough floor space indoors.",
        ],
        correct_answer: "The main hall is dedicated to biological pest-control methods.",
        explanation: "Dr. Umarov explains the main Innovation Hall is reserved for biological pest-control exhibits.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Where can farmers still get conventional chemical advice at the expo?",
        options_json: [
          "At the licensed advisory desk in the courtyard",
          "Inside the Farmers' Tea Lounge",
          "On the Innovation Pitch Stage",
          "In the expo printed booklet",
        ],
        correct_answer: "At the licensed advisory desk in the courtyard",
        explanation: "Growers seeking conventional chemical advice can visit the licensed advisory desk in the outer courtyard.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-09-p6",
    passage_title: "Lecture: Precision Agriculture and Climate-Resilient Water Management",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon, and thank you for attending today's keynote lecture at the Innovation Hall. As global temperatures rise and river flows become less predictable, agriculture faces a defining challenge: producing more nutritious food while using dramatically less freshwater. Fortunately, a wave of practical engineering known as precision agriculture is transforming how farmers manage every drop of water and every kilogram of fertilizer.

For centuries, irrigation operated largely by guesswork and fixed calendars. Farmers flooded entire fields on set days of the week, regardless of whether the soil beneath was already saturated or parched. Much of that water evaporated under intense midday sun or drained deep below the root zone, carrying expensive nutrients into nearby streams and leaving patches of salt behind on the surface.

Precision agriculture replaces blanket schedules with targeted measurement. Modern systems begin with small capacitive probes buried at multiple depths inside the root zone. Rather than guessing when crops are thirsty, these sensors transmit real-time moisture readings to a farmer's smartphone, triggering drip valves only when soil tension crosses a precise threshold. Combined with weather forecasts that pause watering ahead of approaching rainstorms, farms routinely cut water consumption by thirty to forty percent without sacrificing harvest weight.

Aerial imaging adds a second layer of insight. Lightweight multispectral cameras mounted on small drones—or aboard orbiting satellites—measure how strongly plant leaves reflect near-infrared light. Healthy crops with vigorous photosynthesis reflect infrared wavelengths brightly, whereas stressed plants suffering from clogged drip emitters or early fungal infections appear noticeably dimmer days before any wilting becomes visible to the human eye. Armed with these maps, a grower can walk straight to a single malfunctioning row instead of spraying chemicals across an entire valley.

Equally promising is the revival of covered and vertical farming for high-value leafy greens. Inside climate-controlled halls, plants grow in stacked trays bathed in tailored LED light while misting nozzles spray nutrient-rich water directly onto suspended roots. Because moisture cannot escape into open air, indoor farms capture condensation from the atmosphere and recirculate up to ninety-five percent of their water—allowing fresh herbs and salads to flourish in arid regions or even on former industrial warehouses.

Yet technology alone never guarantees success. The most transformative innovations are those co-designed with local growers, built from durable components that withstand dust and heat, and supported by fair, transparent pricing. When engineering meets practical field experience, sustainable farming becomes both ecologically sound and economically rewarding.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Traditional flood irrigation often caused excess water to evaporate or leave ______ on the soil surface. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "salt",
        explanation: "The lecture notes that flood irrigation left 'patches of salt behind on the surface.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Buried capacitive ______ measure soil moisture at different depths in the root zone. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "probes",
        explanation: "Modern systems use 'small capacitive probes buried at multiple depths inside the root zone.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Smart controllers can pause irrigation automatically when ______ are predicted. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "rainstorms",
        explanation: "Weather forecasts 'pause watering ahead of approaching rainstorms.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Multispectral cameras detect plant stress days before ______ becomes visible to farmers. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "wilting",
        explanation: "Stressed plants appear dimmer 'days before any wilting becomes visible to the human eye.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Indoor vertical farms capture ______ from the air to recycle nearly all their water. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "condensation",
        explanation: "Indoor farms 'capture condensation from the atmosphere and recirculate up to ninety-five percent of their water.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Lasting agricultural tools must use ______ parts capable of handling dust and heat. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "durable",
        explanation: "The speaker emphasizes 'durable components that withstand dust and heat.'",
        difficulty: "hard",
      },
    ],
  },
];
