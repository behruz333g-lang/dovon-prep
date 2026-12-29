import type { MlListeningPart } from "./types.ts";

export const ML_LISTENING_13_15: MlListeningPart[] = [
  // =========================================================================
  // PAPER 13: MUSIC CONSERVATORY & BOOK FAIR (ml-l-13-p1 .. ml-l-13-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-13-p1",
    passage_title: "Everyday Situations at the Music Conservatory & Book Fair",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Student: Excuse me, I'm hoping to book Practice Room Four for two hours this afternoon, but the touch-screen outside says it's reserved for tuning.
Attendant: Let me check the technician's schedule. Ah, he finished tuning the upright piano in Room Four an hour ahead of time, so it's free from three o'clock onward. I can unlock it for you now if you scan your student ID.
Student: That's great—here's my card.

Extract 2
Woman: Hello, is this the book fair information desk? I left my canvas tote bag by the poetry stage around midday.
Man: Someone did hand in a canvas tote a few minutes ago, though this one has a blue ribbon tied to the handle and three hardcover novels inside.
Woman: Oh, mine has a green leather pocket on the front and only a notebook and an umbrella. I'll check the café seating area instead.

Extract 3
Announcement: Attention conservatory visitors. Because of scheduled stage-lighting checks in the Grand Recital Hall, the afternoon chamber rehearsal will not take place there today. Audience members holding free passes are invited to attend the rehearsal in the Studio Theatre on the second floor at the same time.

Extract 4
Man: Good morning, I'd like to buy two tickets for the evening author talk and a copy of the festival anthology.
Woman: Certainly. Tickets for the talk are six pounds each, and the anthology is nine pounds. If you pay by card at this counter, you can collect the signed book directly from the author's table after the session.

Extract 5
Woman: Hey Tariq, are we still meeting at the jazz ensemble workshop at four?
Man: Actually, my violin teacher asked me to stay behind for an extra sight-reading run-through before tomorrow's jury exam. Could we meet at the book fair's coffee van at five-thirty instead?
Woman: Of course—good luck with the run-through, and see you at five-thirty.

Extract 6
Man: Conservatory box office, good afternoon.
Caller: Hi, I reserved two balcony seats for Friday's cello recital under the name Alimov. Could I move them to Saturday evening?
Man: Saturday's recital is completely sold out, I'm afraid, though we do have two front-row seats left for Sunday afternoon at three.
Caller: Sunday at three suits us even better, thank you.

Extract 7
Woman: Excuse me, is the rare-books pavilion inside the main conservatory building?
Man: No, they set it up outdoors this year because of the extra stalls. Walk out through the glass courtyard doors, turn left past the fountain, and you'll see the white marquee right beside the south lawn.

Extract 8
Announcement: Please remember to switch all mobile phones to silent mode before entering the recording studio corridor. Even vibration alerts can be picked up by the condenser microphones during live student auditions.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why can the student use Practice Room Four this afternoon?",
        options_json: [
          "Another student cancelled their booking.",
          "The piano technician finished early.",
          "The touch-screen system had a display error.",
          "An adjacent room is undergoing repairs.",
        ],
        correct_answer: "The piano technician finished early.",
        explanation: "The attendant says the technician finished tuning the upright piano an hour ahead of time.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why does the woman decide to look in the café seating area?",
        options_json: [
          "The information desk is closing soon.",
          "A staff member saw her bag near the café.",
          "The bag handed in does not belong to her.",
          "Her novels were already returned to the stage.",
        ],
        correct_answer: "The bag handed in does not belong to her.",
        explanation: "The handed-in bag has a blue ribbon and hardcover novels, whereas hers has a green pocket, a notebook, and an umbrella.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Where should pass holders go for the afternoon chamber rehearsal?",
        options_json: [
          "The Grand Recital Hall",
          "The main courtyard marquee",
          "The Studio Theatre on the second floor",
          "The basement practice rooms",
        ],
        correct_answer: "The Studio Theatre on the second floor",
        explanation: "Because of lighting checks in the Grand Recital Hall, the rehearsal has moved to the Studio Theatre on the second floor.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much will the man pay in total?",
        options_json: [
          "Fifteen pounds",
          "Eighteen pounds",
          "Twenty-one pounds",
          "Twenty-four pounds",
        ],
        correct_answer: "Twenty-one pounds",
        explanation: "Two tickets at six pounds each (12 pounds) plus the anthology (9 pounds) equals twenty-one pounds.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why does Tariq want to postpone meeting his friend?",
        options_json: [
          "He has an extra violin practice session.",
          "The jazz workshop was cancelled.",
          "He needs to buy a gift at the book fair.",
          "His jury exam was moved to four o'clock.",
        ],
        correct_answer: "He has an extra violin practice session.",
        explanation: "Tariq says his violin teacher asked him to stay for an extra sight-reading run-through.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: When will the caller attend the cello recital?",
        options_json: [
          "Friday evening",
          "Saturday evening",
          "Sunday afternoon",
          "Sunday evening",
        ],
        correct_answer: "Sunday afternoon",
        explanation: "Saturday is sold out, so the caller accepts two seats for Sunday afternoon at three.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where is the rare-books pavilion located?",
        options_json: [
          "Inside the main conservatory lobby",
          "In a white marquee beside the south lawn",
          "Directly across from the fountain",
          "On the upper floor of the conservatory",
        ],
        correct_answer: "In a white marquee beside the south lawn",
        explanation: "The man directs her past the fountain to the white marquee right beside the south lawn.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: Why must visitors silence their phones completely near the studio corridor?",
        options_json: [
          "Phones interfere with Wi-Fi signals.",
          "Audition judges forbid any electronic devices.",
          "Microphones can detect even phone vibrations.",
          "Recording equipment is damaged by mobile signals.",
        ],
        correct_answer: "Microphones can detect even phone vibrations.",
        explanation: "The announcement warns that even vibration alerts can be picked up by the condenser microphones.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-13-p2",
    passage_title: "Book Fair & Conservatory Open Day Volunteer Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning, everyone, and welcome to the joint briefing for our Music Conservatory Open Day and Annual Book Fair. Before the doors open to the public, please note a few late adjustments to the printed schedule.

First, the opening brass fanfare was listed on our posters for nine-fifteen, but the ensemble's percussionist is delayed on the morning train, so we have moved it to ten o'clock on the front steps. Visitors arriving early can browse the secondhand paperback tables right away.

Second, at the volunteer check-in desk, we initially planned to issue orange badges, yet the printing company delivered the wrong box. Instead, every steward should wear a silver badge so guests can spot you easily in the crowds.

Third, the children's storytelling hour has outgrown the small reading nook. Rather than hosting it in the conservatory library, we have relocated the session to the glasshouse, which offers plenty of cushions and shade.

Fourth, Professor Azizova's lecture on Central Asian folk melodies will take place at two-thirty in Room Twelve. Last year we charged a small admission fee, but thanks to a cultural foundation grant, attendance is completely free today, though seating is capped at forty guests.

Fifth, please remind authors and musicians who need to store heavy instrument cases or boxes of books that the supervised cloakroom stays open until seven in the evening. Items must be collected before then because the building alarm activates automatically.

Finally, if anyone asks about the charity book swap, tell them they can exchange up to five paperbacks at the gazebo near the north gate, provided every book is in clean condition.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The opening brass fanfare will now begin at ______ a.m. on the front steps. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ten",
        explanation: "Although posters say 9:15, the speaker explains it has been moved to ten o'clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Every steward is asked to wear a ______ badge for visibility. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "silver",
        explanation: "Instead of orange badges, every steward should wear a silver badge.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The children's storytelling hour has been moved to the ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "glasshouse",
        explanation: "The session has been relocated from the library to the glasshouse.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Professor Azizova's lecture will be held in Room ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Twelve",
        explanation: "The lecture takes place at 2:30 in Room Twelve.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Seating for the folk melodies lecture is limited to ______ guests. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "forty",
        explanation: "The speaker notes that seating is capped at forty guests.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Visitors may exchange up to ______ clean paperbacks at the charity book swap. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "five",
        explanation: "Guests can exchange up to five paperbacks at the gazebo near the north gate.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-13-p3",
    passage_title: "Visitor Reactions to the Evening Literary & Music Festival",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I came mainly for the independent publishers' stalls, and I was genuinely impressed by how thoughtfully the layout was planned. Instead of cramming every table into one noisy hall, they placed the poetry and translated-fiction stands in quieter alcoves near the courtyard. I could actually chat with editors about upcoming releases without shouting over a brass band, which made browsing far more enjoyable than at previous city fairs.

Speaker 2: To be honest, the ticketed evening concert left me a bit frustrated. The chamber orchestra itself played brilliantly, of course, but the programme started twenty-five minutes late with no explanation from the stage. Because of that delay, I missed my last commuter train home and had to pay for a taxi. A simple announcement or an earlier start time would have prevented the whole hassle.

Speaker 3: What stood out for me was the panel pairing a film composer with a historical novelist. I hadn't expected two people from such different fields to share so many habits, yet hearing them compare how they build tension—one through silence and chords, the other through pacing and dialogue—gave me fresh ideas for my own songwriting. I took three pages of notes during that single hour.

Speaker 4: I brought my nine-year-old nephew along, assuming there would be plenty of hands-on activities, since the flyer promised a family-friendly afternoon. While the instrument petting zoo was fun, almost every book-binding workshop required pre-registration weeks in advance, and there were no spare places on the day. We ended up wandering around for an hour before heading home earlier than planned.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Poor timekeeping caused an inconvenient journey home.
B. Hearing experts from different arts compare methods was inspiring.
C. Separating noisy events from book stalls improved the atmosphere.
D. Popular children's workshops lacked walk-in availability.
E. Acoustic problems ruined the sound quality in the main hall.
F. Food and drink prices inside the venue were unreasonably high.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 1 praises the layout that placed poetry and fiction stalls in quieter alcoves away from loud music.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Poor timekeeping caused an inconvenient journey home.
B. Hearing experts from different arts compare methods was inspiring.
C. Separating noisy events from book stalls improved the atmosphere.
D. Popular children's workshops lacked walk-in availability.
E. Acoustic problems ruined the sound quality in the main hall.
F. Food and drink prices inside the venue were unreasonably high.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 2 says the concert started 25 minutes late, causing them to miss their last train and pay for a taxi.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Poor timekeeping caused an inconvenient journey home.
B. Hearing experts from different arts compare methods was inspiring.
C. Separating noisy events from book stalls improved the atmosphere.
D. Popular children's workshops lacked walk-in availability.
E. Acoustic problems ruined the sound quality in the main hall.
F. Food and drink prices inside the venue were unreasonably high.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 3 found the discussion between a film composer and a historical novelist inspiring for songwriting.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Poor timekeeping caused an inconvenient journey home.
B. Hearing experts from different arts compare methods was inspiring.
C. Separating noisy events from book stalls improved the atmosphere.
D. Popular children's workshops lacked walk-in availability.
E. Acoustic problems ruined the sound quality in the main hall.
F. Food and drink prices inside the venue were unreasonably high.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 4 notes that book-binding workshops required advance booking and had no spare places on the day.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-13-p4",
    passage_title: "Conservatory Courtyard & Book Fair Grounds Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Conservatory Courtyard & Book Fair — Site Plan",
      entrance: "South Gate (Bottom Center)",
      landmarks: [
        "Information Kiosk (just inside South Gate)",
        "Fountain Plaza (center-bottom)",
        "Outdoor Reading Lawn (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "Far north-west corner beyond the lawn" },
        { label: "B", position: "top-center", hint: "Directly north of the central pavilion" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West walkway, just above the Outdoor Reading Lawn" },
        { label: "E", position: "center", hint: "Central space above Fountain Plaza" },
        { label: "F", position: "middle-right", hint: "East walkway, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of the South Gate" },
      ],
    },
    transcript_text: `Welcome to the Conservatory Courtyard for this weekend's Book Fair! Let's orient ourselves on your site map before the author signings begin.

You've entered through the South Gate at the bottom center of the plan, right beside the Information Kiosk. Directly ahead is the paved Fountain Plaza, and to your left in the bottom-left corner lies the shaded Outdoor Reading Lawn.

If you're dropping off coats or instrument cases, turn immediately right as you pass the Information Kiosk—the Cloakroom & Bag Check occupies the bottom-right space, convenient for visitors arriving from the tram stop.

Now walk back to the Fountain Plaza and follow the western walkway along your left. Just above the Outdoor Reading Lawn in the middle-left area is the Independent Press Pavilion, where twenty small publishers have set up tables. Keep walking straight north past that pavilion into the top-left corner, and you'll reach the Rare & Antiquarian Books Tent, which is climate-controlled.

Returning to the middle of the grounds, right in the center above the Fountain Plaza stands the Acoustic Stage, where folk musicians perform every hour. Directly behind the stage at the very top-center of the map is the Children's Storytelling Marquee, easily recognized by its colourful bunting.

Finally, head over to the eastern side on your right. In the middle-right space, directly opposite the Independent Press Pavilion across the plaza, you'll find the Author Signing Terrace. And if you continue up into the top-right corner, you'll reach the Sheet Music & Vinyl Stall, always popular with conservatory students.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Cloakroom & Bag Check located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right from the Information Kiosk leads to the bottom-right space, Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Independent Press Pavilion?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Just above the Outdoor Reading Lawn in the middle-left area is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Rare & Antiquarian Books Tent?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Walking north past the Independent Press Pavilion into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Children's Storytelling Marquee?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the central Acoustic Stage (E) at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Author Signing Terrace situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right space directly opposite the Independent Press Pavilion (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-13-p5",
    passage_title: "Conversations on Music Publishing & Conservatory Training",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Editor: Thanks for sending over the revised manuscript, Daniel. The chapters on nineteenth-century choral societies are much tighter now, though I'm still concerned about the opening section.
Daniel: Really? I thought readers would appreciate the detailed tour of European concert halls before we dive into the composers themselves.
Editor: The descriptions are vivid, certainly, yet thirty pages of architectural history before a single musical example appears may test a general reader's patience. What if we condense that into a brisk eight-page prologue and weave the remaining hall details into the composer chapters?
Daniel: That makes sense—it keeps the momentum going without losing the atmosphere.

Extract 2
Dean: Miriam, we need to review the budget for our conservatory's digital sheet-music archive. Licensing fees from major publishers rose fourteen percent this year, and the board wants us to avoid cutting student ensemble funding.
Miriam: I've analysed last semester's download logs. Nearly a third of our annual subscription budget goes to a bundle of contemporary orchestral scores that only two postgraduate students accessed all year. If we switch those specific titles to pay-per-use requests and keep the core subscription for chamber and solo repertoire, we save enough to cover the fee hike.
Dean: Would that delay students who need a score urgently for a masterclass?
Miriam: Not at all—single-title digital licences clear within two hours of library approval.

Extract 3
Student: Professor, I'm worried about my chamber trio's recital next Thursday. Our cellist insists on playing the finale at a much faster tempo than we practised last month, and it's throwing off my piano entries.
Professor: Have you discussed why he wants to push the pace? Sometimes string players speed up when they're nervous about sustaining long bow strokes.
Student: Actually, he says the faster tempo sounds more exciting for the audience, whereas I feel it blurs the inner harmonies.
Professor: Bring both recordings to tomorrow's coaching session. Hearing yourselves back side by side usually settles tempo disputes far faster than arguing across the music stand.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why does the editor want to shorten the opening section?",
        options_json: [
          "The architectural facts are inaccurate.",
          "It delays the introduction of musical content too long.",
          "The publisher cannot afford to print extra pages.",
          "Readers prefer illustrations to written descriptions.",
        ],
        correct_answer: "It delays the introduction of musical content too long.",
        explanation: "The editor says thirty pages of architectural history before a musical example may test a general reader's patience.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: What do Daniel and the editor agree to do with the hall descriptions?",
        options_json: [
          "Move them to an online appendix",
          "Delete them from the book entirely",
          "Condense them and spread them across later chapters",
          "Replace them with short composer biographies",
        ],
        correct_answer: "Condense them and spread them across later chapters",
        explanation: "They agree on an eight-page prologue and weaving the remaining details into the composer chapters.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What problem is the conservatory trying to solve?",
        options_json: [
          "Rising sheet-music licensing costs",
          "Low student attendance at ensemble rehearsals",
          "Outdated computers in the music library",
          "Slow internet speeds for downloading scores",
        ],
        correct_answer: "Rising sheet-music licensing costs",
        explanation: "The Dean notes that licensing fees rose fourteen percent and they must avoid cutting ensemble funding.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How does Miriam propose to reduce archive spending?",
        options_json: [
          "By cancelling all digital subscriptions",
          "By charging postgraduates for individual downloads",
          "By moving rarely used orchestral scores to pay-per-use",
          "By asking publishers for an academic discount",
        ],
        correct_answer: "By moving rarely used orchestral scores to pay-per-use",
        explanation: "Miriam proposes switching the rarely accessed orchestral bundle to pay-per-use requests while keeping core repertoire.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why is the cellist playing the finale faster?",
        options_json: [
          "He wants to finish the recital sooner.",
          "He feels a quicker pace is more thrilling for listeners.",
          "He is anxious about his bowing technique.",
          "He misread the tempo marking on the score.",
        ],
        correct_answer: "He feels a quicker pace is more thrilling for listeners.",
        explanation: "The student says the cellist believes the faster tempo sounds more exciting for the audience.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: What does the professor advise the student to do?",
        options_json: [
          "Let the cellist choose the final tempo",
          "Practise the piano part separately with a metronome",
          "Compare recorded versions of both tempos in coaching",
          "Postpone the recital until next month",
        ],
        correct_answer: "Compare recorded versions of both tempos in coaching",
        explanation: "The professor suggests bringing both recordings to tomorrow's coaching session to hear them side by side.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-13-p6",
    passage_title: "Lecture: How Pocket Scores Changed Musical Literacy",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon. Today we are tracing the remarkable history of the miniature pocket score—a modest publishing innovation that transformed how ordinary listeners, conservatory students, and conductors engaged with orchestral music from the late nineteenth century onward.

Before the eighteen-eighties, full orchestral scores were enormous, luxury folio volumes printed primarily for professional conductors and wealthy patrons. Because a single symphony score could be nearly half a metre tall and cost several weeks' wages, music students rarely owned one; instead, they relied on simplified piano transcriptions or hurried trips to a conservatory reading room. This scarcity meant that following the intricate interplay of woodwinds and strings during a live performance remained the privilege of a small elite.

Everything shifted when music publishers in Leipzig and Vienna began experimenting with photo-lithographic reduction. By shrinking engraved master plates onto compact, inexpensive paperbacks that slipped easily into a coat pocket, firms such as Eulenburg and Peters made complete symphonic scores affordable for students and amateur concertgoers alike. Suddenly, a listener sitting in the upper gallery could track a subtle clarinet motif or anticipate a brass entry in real time.

However, miniaturization introduced serious typographic challenges. Simply reducing a large conductor's score to a quarter of its original dimensions often turned dense violin passages and tiny dynamic markings into an unreadable smudge. Experienced engravers therefore had to redraw crowded staves, widen bar lines, and adopt a crisp, condensed typeface so that performers could still decipher accidentals under dim concert-hall lighting.

Beyond the concert hall, pocket scores reshaped classroom pedagogy and music criticism. Harmony professors could assign every student in a seminar the exact same edition, allowing classes to dissect orchestration choices bar by bar rather than relying on vague verbal summaries. Meanwhile, newspaper reviewers began citing specific rehearsal letters and instrument pairings in their columns, raising the analytical standard of public musical debate.

In the twentieth century, publishers added brief analytical prefaces at the front of each volume, summarizing the work's thematic structure and historical premiere. Yet even these compact companions faced new competition with the arrival of high-resolution digital tablets. Many contemporary musicians now read scores on backlit screens equipped with wireless foot pedals for hands-free page turns. Nevertheless, paper pocket scores remain cherished in conservatories worldwide—partly because pencil annotations stay visible without software updates, partly because two-page spreads let pianists and conductors glance ahead seamlessly, and partly because holding a physical score invites sustained, distraction-free concentration during long hours of private study.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Before the 1880s, full orchestral scores were expensive volumes meant mainly for conductors and wealthy ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "patrons",
        explanation: "The lecture states full scores were 'printed primarily for professional conductors and wealthy patrons.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Publishers in Leipzig and Vienna used photo-lithographic reduction to print compact scores on inexpensive ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "paperbacks",
        explanation: "They shrank engraved master plates onto 'compact, inexpensive paperbacks.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Engravers had to adopt a clear, condensed ______ so notes stayed legible in dim halls. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "typeface",
        explanation: "Experienced engravers adopted 'a crisp, condensed typeface' for legibility.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Uniform editions allowed harmony seminars to examine ______ decisions bar by bar. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "orchestration",
        explanation: "Uniform editions allowed classes 'to dissect orchestration choices bar by bar.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Twentieth-century pocket scores often included short analytical ______ outlining the piece's structure. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "prefaces",
        explanation: "Publishers added 'brief analytical prefaces at the front of each volume.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Many musicians still prefer printed pocket scores because their ______ notes do not depend on software. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "pencil",
        explanation: "Paper scores remain cherished partly because 'pencil annotations stay visible without software updates.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // PAPER 14: OUTDOOR ADVENTURE CAMP & ARBORETUM (ml-l-14-p1 .. ml-l-14-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-14-p1",
    passage_title: "Everyday Situations at the Outdoor Adventure Camp & Arboretum",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Visitor: Hi, I'd like to join the afternoon kayaking session on the lake, but the chalkboard outside says all single kayaks are booked.
Guide: Let me check our afternoon sheet. Someone in the two-o'clock group just switched to paddleboarding, so a single kayak opened up five minutes ago. If you've signed the safety waiver, you can grab a life jacket right now.
Visitor: Awesome, I signed it online this morning.

Extract 2
Man: Excuse me, is this the camp lost-and-found hut? I left my grey fleece jacket near the zip-line platform before lunch.
Woman: We had a grey fleece handed in half an hour ago, though it has a bright orange zipper and a ski pass clipped to the sleeve.
Man: Ah, mine has a black zipper and a compass in the pocket. I'll go check the picnic benches by the river.

Extract 3
Announcement: Attention arboretum visitors. Because of fallen pine branches along the Ridge Trail after last night's wind, the upper lookout path is closed until four o'clock for clearing. Guided tree walks are still running along the Lakeside Loop without any interruption.

Extract 4
Woman: Good morning, we'd like to hire two mountain bikes and two helmets for a half-day ride.
Man: Sure thing. Bikes are twelve pounds each for four hours, and helmets are three pounds each. Please leave a twenty-pound refundable deposit at the desk, and return everything before dusk.

Extract 5
Man: Hey Laylo, are we still doing the high-ropes course after lunch?
Woman: To be honest, my knee has been aching since yesterday's steep descent, so I'd rather take it easy today. Why don't we stroll through the maple grove in the arboretum instead?
Man: Good idea—let's head over there at two.

Extract 6
Woman: Adventure Camp reception, how can I help?
Caller: Hello, I booked a family archery slot for Sunday morning at nine-thirty under the name Rustamov. Could we move it to eleven?
Woman: Eleven is fully booked with a school group, I'm afraid, but we have targets free at two-thirty in the afternoon.
Caller: Two-thirty on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where does the electric shuttle cart to the redwood grove depart from?
Woman: It used to leave from the main car park, before they repaved the entrance lane. Now you walk past the timber visitor center to the wooden footbridge, where the green shelter sign is posted.

Extract 8
Announcement: Please remember to rinse all hiking boots at the brush station before entering the rare-fern conservatory. Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why is the visitor able to join the afternoon kayaking session?",
        options_json: [
          "The guide brought extra kayaks from storage.",
          "Another participant changed to a different activity.",
          "The chalkboard schedule had not been updated.",
          "The two-o'clock group was cancelled.",
        ],
        correct_answer: "Another participant changed to a different activity.",
        explanation: "The guide explains that someone in the two-o'clock group switched to paddleboarding, freeing a single kayak.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why does the man decide to check the picnic benches?",
        options_json: [
          "A ranger saw his jacket near the river.",
          "The lost-and-found hut is about to close.",
          "The fleece handed in has different details.",
          "His compass was already found by the benches.",
        ],
        correct_answer: "The fleece handed in has different details.",
        explanation: "The handed-in fleece has an orange zipper and a ski pass, whereas his has a black zipper and a compass.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Which trail remains open to visitors right now?",
        options_json: [
          "The Ridge Trail",
          "The upper lookout path",
          "The Lakeside Loop",
          "The pine canyon shortcut",
        ],
        correct_answer: "The Lakeside Loop",
        explanation: "The announcement states that guided tree walks are still running along the Lakeside Loop.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much will the bike and helmet hire cost, excluding the deposit?",
        options_json: [
          "Twenty pounds",
          "Twenty-four pounds",
          "Twenty-seven pounds",
          "Thirty pounds",
        ],
        correct_answer: "Thirty pounds",
        explanation: "Two bikes at twelve pounds each (24 pounds) plus two helmets at three pounds each (6 pounds) equals thirty pounds.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why does Laylo prefer visiting the maple grove?",
        options_json: [
          "Her knee hurts from the previous day's hike.",
          "The high-ropes course is closed for inspection.",
          "She wants to photograph autumn leaves.",
          "The weather is too windy for climbing.",
        ],
        correct_answer: "Her knee hurts from the previous day's hike.",
        explanation: "Laylo says her knee has been aching since yesterday's steep descent.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: When will the Rustamov family's archery session take place?",
        options_json: [
          "Sunday at 9:30 a.m.",
          "Sunday at 11:00 a.m.",
          "Sunday at 2:30 p.m.",
          "Saturday at 2:30 p.m.",
        ],
        correct_answer: "Sunday at 2:30 p.m.",
        explanation: "Eleven is booked, so the caller accepts Sunday afternoon at two-thirty.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where should the man go to catch the electric shuttle cart?",
        options_json: [
          "To the main car park",
          "Inside the timber visitor center",
          "By the wooden footbridge",
          "At the entrance lane",
        ],
        correct_answer: "By the wooden footbridge",
        explanation: "The woman directs him past the visitor center to the wooden footbridge with the green shelter sign.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: Why must visitors clean their boots before entering the conservatory?",
        options_json: [
          "To keep the wooden boardwalk clean",
          "To prevent invasive seeds and fungi from spreading",
          "To avoid slipping on wet stone tiles",
          "To protect their shoes from tree resin",
        ],
        correct_answer: "To prevent invasive seeds and fungi from spreading",
        explanation: "Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-14-p2",
    passage_title: "Autumn Camp & Arboretum Weekend Orientation",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning, campers and day guests, and welcome to our Autumn Adventure Weekend at Pinecrest Camp and Arboretum. Before you head off to your cabins or trails, please note a few important updates.

First, our morning campfire safety talk was printed in the welcome booklet as starting at eight-thirty, yet the ranger team is still clearing dew from the benches, so it will now start at nine o'clock beside the main flagpole. Tea and porridge are already available in the dining hall.

Second, every weekend camper needs to collect an identification wristband at check-in. We normally hand out blue bands for adults, though we ran short yesterday, so please ask for a purple wristband if you are staying in the oak cabins.

Third, the afternoon tree-identification walk has been rerouted because gardeners are pruning near the stone bridge. Instead of meeting at the orchard gate, the group will gather outside the greenhouse, where magnifying glasses will be provided.

Fourth, Dr. Novak's talk on alpine wildflowers takes place at three-fifteen in Cabin Seven. Earlier flyers mentioned a three-pound ticket price, but thanks to a conservation charity, entry is free today, with space capped at twenty-five visitors.

Fifth, if you plan to borrow binoculars from the nature desk, please return them before six in the evening, when the warden locks the equipment shed.

Finally, drivers who parked along the gravel lane must display a white pass on their windscreen so security staff know your vehicle belongs to an overnight guest.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The campfire safety talk will now begin at ______ a.m. by the flagpole. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "nine",
        explanation: "Although the booklet says 8:30, it will now start at nine o'clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Guests staying in the oak cabins should ask for a ______ wristband. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "purple",
        explanation: "They ran short of blue bands, so oak-cabin guests should ask for a purple wristband.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The tree-identification walk will now meet outside the ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "greenhouse",
        explanation: "Instead of the orchard gate, the group will gather outside the greenhouse.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Dr. Novak's talk on alpine wildflowers will be held in Cabin ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Seven",
        explanation: "The talk takes place at 3:15 in Cabin Seven.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Attendance at Dr. Novak's wildflower talk is limited to ______ visitors. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "twenty-five",
        explanation: "Space is capped at twenty-five visitors.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Overnight drivers must place a ______ pass on their windscreen. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "white",
        explanation: "Drivers along the gravel lane must display a white pass on their windscreen.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-14-p3",
    passage_title: "Camper Feedback on the Forest Navigation Course",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: I signed up for the compass-and-map navigation challenge thinking it would be a gentle stroll, so I was pleasantly surprised by how demanding it turned out to be. Having to locate markers without using a smartphone GPS really sharpened my focus. By the final checkpoint, I felt genuinely proud that my partner and I had read the contour lines accurately on our own.

Speaker 2: Look, the instructors were friendly enough, and the forest scenery is gorgeous, but the waterproof maps they handed out were printed at far too small a scale. Several narrow footpaths weren't marked at all, and two junction signs had faded in the rain. My group wasted nearly forty minutes backtracking through wet ferns just to confirm where we were.

Speaker 3: What made the course memorable for me wasn't the hiking—it was how well the mixed-age teams worked together. I'm sixty-two, and I was paired with two university students who rushed ahead at first. Once we slowed down and shared the pacing, they taught me quick tricks for estimating distance, while I spotted subtle tree-bark clues they'd walked right past.

Speaker 4: Honestly, the course itself looked well organized, yet the start times were poorly staggered. Instead of spacing teams ten minutes apart as promised, the marshals sent four groups onto the first trail simultaneously. We spent the first half-hour stuck behind a slow crowd, which completely ruined the sense of independent wilderness exploration.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Unclear maps and missing signs caused frustrating delays.
B. Working without digital devices made the achievement more rewarding.
C. Poorly spaced departure times created crowding on the trail.
D. Collaborating across generations brought unexpected benefits.
E. Heavy rain forced the organizers to shorten the route.
F. Equipment rental fees were too expensive for students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 1 felt genuinely proud of reading contour lines and finding markers without smartphone GPS.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Unclear maps and missing signs caused frustrating delays.
B. Working without digital devices made the achievement more rewarding.
C. Poorly spaced departure times created crowding on the trail.
D. Collaborating across generations brought unexpected benefits.
E. Heavy rain forced the organizers to shorten the route.
F. Equipment rental fees were too expensive for students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 2 says small-scale maps, unmarked footpaths, and faded signs caused them to waste forty minutes backtracking.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Unclear maps and missing signs caused frustrating delays.
B. Working without digital devices made the achievement more rewarding.
C. Poorly spaced departure times created crowding on the trail.
D. Collaborating across generations brought unexpected benefits.
E. Heavy rain forced the organizers to shorten the route.
F. Equipment rental fees were too expensive for students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 3 highlights how a 62-year-old and two university students learned from each other's strengths.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Unclear maps and missing signs caused frustrating delays.
B. Working without digital devices made the achievement more rewarding.
C. Poorly spaced departure times created crowding on the trail.
D. Collaborating across generations brought unexpected benefits.
E. Heavy rain forced the organizers to shorten the route.
F. Equipment rental fees were too expensive for students.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 4 complains that sending four groups off at once caused a bottleneck on the first trail.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-14-p4",
    passage_title: "Pinecrest Adventure Camp & Arboretum Trail Map",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "Pinecrest Adventure Camp & Arboretum — Grounds Map",
      entrance: "Main Ranger Gate (Bottom Center)",
      landmarks: [
        "Welcome Hut (just inside Main Ranger Gate)",
        "Campfire Meadow (center-bottom)",
        "Picnic Orchard (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "North-west corner above the western path" },
        { label: "B", position: "top-center", hint: "Directly north of the central tower" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West path, just above Picnic Orchard" },
        { label: "E", position: "center", hint: "Central area above Campfire Meadow" },
        { label: "F", position: "middle-right", hint: "East path, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of the Main Ranger Gate" },
      ],
    },
    transcript_text: `Welcome to Pinecrest Adventure Camp and Arboretum! Let's trace our main zones on your map so you can find every activity and botanical collection with ease.

You enter through the Main Ranger Gate at the bottom center of the map, right beside the Welcome Hut. Straight ahead lies the grassy Campfire Meadow, and to your left in the bottom-left corner is the shaded Picnic Orchard.

If you need to rent helmets, harnesses, or compasses, turn immediately right past the Welcome Hut—the Gear Shed occupies the bottom-right corner, right next to the gravel road for easy unloading.

Now return to the Campfire Meadow and take the western path on your left. Just above the Picnic Orchard in the middle-left section is the Archery Range, safely enclosed by earthen banks. Continue straight north past the Archery Range into the top-left corner, and you'll arrive at the Canoe Boathouse beside the reed beds.

Heading back to the heart of the grounds, right in the center above the Campfire Meadow stands the Climbing Tower, which rises above the birch trees. Directly behind it at the very top-center of the map is the Canopy Walkway, a suspended wooden bridge through the treetops.

Finally, walk over to the eastern side on your right. In the middle-right clearing, directly opposite the Archery Range across the meadow, lies the Rare Conifer Collection, where every cedar and fir is labelled with small brass plaques. And if you follow the gravel path up into the top-right corner, you'll reach the Birdwatching Hide overlooking the marshland reeds.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Gear Shed located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right past the Welcome Hut leads to the bottom-right corner, Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Archery Range?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Just above the Picnic Orchard in the middle-left section is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Canoe Boathouse?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Continuing north past the Archery Range into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Canopy Walkway?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the central Climbing Tower (E) at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Rare Conifer Collection situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right clearing directly opposite the Archery Range (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-14-p5",
    passage_title: "Discussions on Trail Conservation & Camp Operations",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Curator: Nadia, I've just inspected the oak woodland trail after the holiday weekend, and the soil around our oldest specimen trees is getting badly compacted by visitors stepping off the path for photos.
Nadia: I noticed that too. Wooden fences would spoil the natural look of the grove, though, wouldn't they?
Curator: Agreed—tall barriers look ugly in a botanical setting. Instead, let's lay low split-log borders along the path edges and plant prickly native ferns right beside them. People naturally stay on the gravel when the verge looks slightly wild.
Nadia: That's clever—it guides foot traffic subtly while boosting local biodiversity.

Extract 2
Camp Director: Tom, our kitchen food-waste bin was nearly overflowing after last week's youth camp, and hauling extra rubbish bags down the mountain road is costing us a fortune.
Tom: I tracked what was being thrown away each evening. Almost seventy percent of the leftovers came from oversized lunch portions on Tuesday and Wednesday, when campers were too tired after morning hikes to finish big plates of pasta.
Camp Director: So should we serve smaller meals across the board?
Tom: Not quite—let's keep the same total food budget, switch to self-serve buffet trays with smaller ladles, and allow second helpings. That way active teenagers still eat plenty without half-full plates going in the bin.

Extract 3
Volunteer: Excuse me, Ranger, a group of teenagers just asked if they can light a small portable stove near the cedar grove to boil water for noodles. The weather's been damp, so is that okay?
Ranger: Even after light rain, dry pine needles underneath the cedars stay tinder-dry and can catch fire from a single spark. Camp stoves are strictly restricted to the gravel pads beside the main shelter.
Volunteer: Got it—I'll walk them back to the shelter pads and show them where the water tap is.
Ranger: Thanks, and please remind them to douse any warm ashes thoroughly before packing up.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: What problem is affecting the oldest oak trees?",
        options_json: [
          "Visitors are carving initials into the bark.",
          "Foot traffic off the trail is compacting the soil.",
          "Heavy rainfall is washing away the gravel path.",
          "Native ferns are crowding out young saplings.",
        ],
        correct_answer: "Foot traffic off the trail is compacting the soil.",
        explanation: "The curator says the soil around the oldest trees is getting compacted by visitors stepping off the path.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: Why do they choose split-log borders and ferns over tall fences?",
        options_json: [
          "Fences are too expensive to install.",
          "Logs and ferns preserve the natural appearance.",
          "Rangers need quick access to the trees.",
          "Fences require frequent painting.",
        ],
        correct_answer: "Logs and ferns preserve the natural appearance.",
        explanation: "They agree tall barriers look ugly, whereas logs and ferns guide visitors subtly while looking natural.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What caused most of the kitchen food waste last week?",
        options_json: [
          "Spoiled ingredients delivered late",
          "Campers disliking the vegetarian menu",
          "Overly large lunch portions served to tired hikers",
          "Lack of refrigerated storage in the dining hall",
        ],
        correct_answer: "Overly large lunch portions served to tired hikers",
        explanation: "Tom found 70% of leftovers came from oversized lunch portions when campers were too tired to finish.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: How does Tom propose to cut food waste without leaving campers hungry?",
        options_json: [
          "Replace hot lunches with packed sandwiches",
          "Use self-serve trays with smaller ladles and allow seconds",
          "Reduce the weekly food budget by half",
          "Serve dinner earlier in the evening",
        ],
        correct_answer: "Use self-serve trays with smaller ladles and allow seconds",
        explanation: "Tom suggests self-serve buffet trays with smaller ladles while allowing second helpings.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why does the ranger forbid using a portable stove near the cedar grove?",
        options_json: [
          "The smoke disturbs nesting birds.",
          "Dry needles beneath the trees remain a fire hazard.",
          "The grove is reserved for guided tours.",
          "Gas canisters are banned anywhere in the park.",
        ],
        correct_answer: "Dry needles beneath the trees remain a fire hazard.",
        explanation: "The ranger explains that dry pine needles underneath the cedars stay tinder-dry even after light rain.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Where are campers permitted to use camp stoves?",
        options_json: [
          "Along the lakeside gravel beach",
          "On the gravel pads beside the main shelter",
          "Inside the timber visitor center",
          "At any marked picnic bench",
        ],
        correct_answer: "On the gravel pads beside the main shelter",
        explanation: "Camp stoves are strictly restricted to the gravel pads beside the main shelter.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-14-p6",
    passage_title: "Lecture: Assisted Migration in Modern Arboretums",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon. In today's forestry seminar, we are exploring how botanical gardens and arboretums are shifting from passive living museums into active laboratories for climate adaptation—specifically through a controversial strategy known as assisted migration.

Historically, arboretums were established to display exotic specimens collected from distant continents, arranged neatly by taxonomy or aesthetic appeal. Yet over the past two decades, rapidly warming summers and unpredictable spring frosts have pushed many native tree species beyond their physiological limits. Unlike birds or mammals, mature forests cannot simply pick up and walk northward when local temperatures rise; natural seed dispersal by wind or rodents moves a tree's range by only a few hundred metres per decade.

To bridge this gap, foresters are testing assisted migration: deliberately planting seedlings from warmer, drier southern populations into cooler northern sites where future climate models predict they will thrive over the coming century. Arboretums are uniquely suited for these long-term trials because their grounds already contain detailed soil maps, automated weather stations, and trained horticulturists who can monitor survival rates and root growth year by year.

However, the practice sparks heated ecological debate. Critics warn that moving a tree species—even a few hundred kilometres—risks introducing unfamiliar pests or fungal pathogens to vulnerable northern ecosystems. Furthermore, a tree that flourishes in warmer temperatures might still suffer severe damage from shorter winter daylengths or late-season freezes. Consequently, responsible arboretums quarantine incoming saplings in screened nurseries for at least twelve months before planting them in open woodland plots.

Another crucial factor is genetic diversity. Rather than cloning a single hardy parent tree, botanists gather acorns and cones from dozens of wild stands across varying elevations. Maintaining a broad genetic pool ensures that at least some young offspring possess the biological resilience needed to withstand sudden summer droughts, soil erosion, or seasonal bark-beetle outbreaks.

Equally important is public communication. When visitors walk past a newly planted trial plot, clear interpretive signs explain why familiar local species are being supplemented with southern cousins, and how long-term forestry data are collected. By inviting local school groups, university students, and amateur naturalists to log bud-burst dates and leaf-fall timing each spring and autumn, arboretums turn climate research into a shared civic project that builds public trust. Ultimately, while assisted migration cannot replace deep, immediate cuts in global carbon emissions, it offers our forest ecosystems valuable breathing room and practical resilience while the wider climate gradually stabilizes.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Natural seed dispersal by wind or rodents shifts a forest's range by only a few hundred ______ per decade. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "metres",
        explanation: "The lecture states natural dispersal moves a tree's range by 'only a few hundred metres per decade.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Arboretums are ideal for migration trials because they already have detailed soil maps and weather ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "stations",
        explanation: "Their grounds already contain detailed soil maps and 'automated weather stations.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Critics fear relocated trees could bring unfamiliar pests or fungal ______ into northern woods. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "pathogens",
        explanation: "Critics warn of 'introducing unfamiliar pests or fungal pathogens to vulnerable northern ecosystems.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "To prevent disease spread, incoming saplings are kept in screened ______ for a year. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "nurseries",
        explanation: "Arboretums 'quarantine incoming saplings in screened nurseries for at least twelve months.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Botanists collect seeds across different elevations to preserve a wide ______ pool. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "genetic",
        explanation: "Maintaining a broad 'genetic pool' ensures resilience against droughts and beetles.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Citizen volunteers help researchers by recording when tree buds open each ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "spring",
        explanation: "School groups and naturalists 'log bud-burst dates each spring.'",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // PAPER 15: UNIVERSITY RESEARCH PARK & CRAFT MARKET (ml-l-15-p1 .. ml-l-15-p6)
  // =========================================================================
  {
    passage_group_id: "ml-l-15-p1",
    passage_title: "Everyday Situations at the University Research Park & Craft Market",
    part_number: 1,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Extract 1
Visitor: Excuse me, I'm trying to book a hot-desk pod in the Innovation Hub for this afternoon, but the online calendar shows every pod as occupied.
Receptionist: Let me refresh the internal booking list. Oh, a visiting robotics team finished their sprint early and checked out of Pod Six ten minutes ago, so it's open now if you have your visitor badge.
Visitor: Great, here's my pass.

Extract 2
Woman: Hi, is this the craft market security office? I misplaced my leather satchel near the pottery stalls around eleven-thirty.
Man: A leather satchel was turned in a short while ago, though it has a brass buckle and a folded wool scarf tucked inside.
Woman: Hmm, mine has a silver zip and only a sketchbook and a thermos. I'll check by the artisan bakery stand then.

Extract 3
Announcement: Attention research park guests. Due to scheduled power-grid testing in the Engineering Wing, the afternoon robotics demonstration will not run in Lab B today. Visitors holding guest passes may watch the live demonstration in the Atrium Auditorium on the ground floor instead.

Extract 4
Man: Good morning, I'd like to buy two hand-painted ceramic mugs and a woven linen table runner.
Woman: Certainly. The mugs are eleven pounds each, and the linen runner is eighteen pounds. I can wrap them in recycled paper for you free of charge if you're taking the bus home.

Extract 5
Woman: Hey Jasur, are we still meeting at the 3D-printing showcase at three-thirty?
Man: Actually, my lab supervisor asked me to calibrate the optical sensors before the evening inspection, so I'll be tied up until four. Could we meet at the craft market's tea pavilion at four-fifteen instead?
Woman: Sure thing—take your time with the sensors, and I'll grab us a table at four-fifteen.

Extract 6
Man: Research Park conference desk, good afternoon.
Caller: Hi, I registered for Thursday's clean-energy seminar at ten o'clock under the name Tursunov. Could I switch to Friday's session?
Man: Friday morning is full, I'm afraid, but we have seats left for Friday afternoon at two-thirty in Lecture Room C.
Caller: Friday at two-thirty works well for me, thank you.

Extract 7
Woman: Excuse me, does the campus shuttle bus still pick up outside the Glass Atrium?
Man: Not this week, because they're laying new cycle lanes along that road. You need to walk past the sculpture garden to the corner of Maple Avenue, where the temporary bus pole is standing.

Extract 8
Announcement: Please remember to keep all food and open coffee cups out of the clean-room viewing gallery. Even tiny crumbs or liquid spills near the airlock doors can trigger the particle sensors.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why can the visitor use Pod Six this afternoon?",
        options_json: [
          "The online calendar had not been activated.",
          "A previous team checked out ahead of schedule.",
          "Extra hot-desk pods were opened today.",
          "The receptionist reserved a private room for them.",
        ],
        correct_answer: "A previous team checked out ahead of schedule.",
        explanation: "The receptionist says a visiting robotics team finished their sprint early and checked out ten minutes ago.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: Why does the woman decide to look near the artisan bakery stand?",
        options_json: [
          "The security office is closing for lunch.",
          "A stallholder saw her satchel by the bakery.",
          "The satchel handed in does not match hers.",
          "Her sketchbook was found at the pottery stalls.",
        ],
        correct_answer: "The satchel handed in does not match hers.",
        explanation: "The handed-in satchel has a brass buckle and scarf, whereas hers has a silver zip, a sketchbook, and a thermos.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Where will the afternoon robotics demonstration take place?",
        options_json: [
          "In Lab B of the Engineering Wing",
          "Outside the main craft marquee",
          "In the Atrium Auditorium on the ground floor",
          "On the second floor of the Innovation Hub",
        ],
        correct_answer: "In the Atrium Auditorium on the ground floor",
        explanation: "Because of power-grid testing in the Engineering Wing, the demonstration moved to the Atrium Auditorium.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 4: How much will the man pay in total?",
        options_json: [
          "Twenty-nine pounds",
          "Thirty-six pounds",
          "Forty pounds",
          "Forty-two pounds",
        ],
        correct_answer: "Forty pounds",
        explanation: "Two ceramic mugs at eleven pounds each (22 pounds) plus the linen runner (18 pounds) equals forty pounds.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 5: Why does Jasur ask to meet at four-fifteen instead?",
        options_json: [
          "He needs to calibrate lab equipment first.",
          "The 3D-printing showcase was delayed.",
          "He wants to buy tea before the market closes.",
          "His supervisor scheduled an unscheduled meeting.",
        ],
        correct_answer: "He needs to calibrate lab equipment first.",
        explanation: "Jasur says his lab supervisor asked him to calibrate the optical sensors before the evening inspection.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 6: When will the caller attend the clean-energy seminar?",
        options_json: [
          "Thursday at 10:00 a.m.",
          "Friday at 10:00 a.m.",
          "Friday at 2:30 p.m.",
          "Thursday at 2:30 p.m.",
        ],
        correct_answer: "Friday at 2:30 p.m.",
        explanation: "Friday morning is full, so the caller accepts seats for Friday afternoon at two-thirty.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 7: Where must the woman go to catch the campus shuttle bus?",
        options_json: [
          "Outside the Glass Atrium",
          "Inside the sculpture garden",
          "To the corner of Maple Avenue",
          "Behind the Engineering Wing",
        ],
        correct_answer: "To the corner of Maple Avenue",
        explanation: "Due to cycle-lane roadworks, the temporary bus pole is at the corner of Maple Avenue past the sculpture garden.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Extract 8: Why are food and drinks banned from the viewing gallery?",
        options_json: [
          "There are no rubbish bins inside the gallery.",
          "Crumbs or spills can set off particle sensors.",
          "Visitors might damage the glass viewing windows.",
          "Researchers require total silence near the airlock.",
        ],
        correct_answer: "Crumbs or spills can set off particle sensors.",
        explanation: "The announcement warns that even tiny crumbs or spills near the airlock doors can trigger the particle sensors.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-15-p2",
    passage_title: "Research Park Open House & Craft Market Briefing",
    part_number: 2,
    difficulty: "easy",
    visual_map_json: null,
    transcript_text: `Good morning, everyone, and thank you for helping host today's University Research Park Open House and Artisan Craft Market. Before we welcome visitors at the gates, let's run through a few final updates.

First, our welcome keynote by the Vice-Chancellor was printed in the programme for nine-forty-five, but the solar-car demonstration ran slightly long during setup, so the keynote will now begin at ten o'clock on the central terrace. Early arrivals can already browse the handmade jewellery stalls.

Second, every volunteer guide needs to wear a clear lanyard from the logistics tent. We originally ordered blue straps for the park team, yet only gold straps arrived in time, so please wear a gold lanyard when answering questions.

Third, the youth woodworking workshop has moved because the courtyard awning is being repaired. Instead of setting up beside the fountain, instructors will host the carving tables inside the pavilion, which has plenty of natural light.

Fourth, Dr. Lin's talk on biodegradable packaging materials is scheduled for one-thirty in Lab Eight. While external guests normally pay four pounds for industry briefings, today's talk is completely free, though seating is capped at thirty-five people.

Fifth, please remind craft stallholders that the loading bay gates lock promptly at six in the evening, so vans must be cleared before then.

Finally, visitors who parked in the north gravel lot should place a green ticket on their dashboard so campus patrols know they are attending the open house.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "The Vice-Chancellor's welcome keynote will now start at ______ a.m. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "ten",
        explanation: "Although the programme says 9:45, the keynote will now begin at ten o'clock.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Volunteer guides are asked to wear a ______ lanyard for identification. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "gold",
        explanation: "Only gold straps arrived in time, so volunteers should wear a gold lanyard.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The youth woodworking workshop has been relocated inside the ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "pavilion",
        explanation: "Instead of beside the fountain, instructors will host the tables inside the pavilion.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Dr. Lin's talk on biodegradable packaging will take place in Lab ______. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "Eight",
        explanation: "Dr. Lin's talk is scheduled for 1:30 in Lab Eight.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Seating for Dr. Lin's briefing is limited to ______ people. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "thirty-five",
        explanation: "Seating is capped at thirty-five people.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Drivers in the north gravel lot must display a ______ ticket on their dashboard. (ONE WORD AND/OR A NUMBER)",
        options_json: null,
        correct_answer: "green",
        explanation: "Visitors in the north gravel lot should place a green ticket on their dashboard.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-l-15-p3",
    passage_title: "Visitor Impressions of the Research Park & Craft Market",
    part_number: 3,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Speaker 1: Pairing a university science showcase with a weekend craft market sounded odd on paper, yet it worked brilliantly in practice. I came to buy hand-thrown ceramics for my kitchen, and while waiting for my friend, I wandered into the materials-science tent. Watching researchers explain how recycled glass is turned into insulating tiles gave me a fresh appreciation for everyday design.

Speaker 2: I'm a postgraduate student here, and honestly, the signage between the two zones was really confusing. Visitors kept stopping me near the chemistry block asking where the textile weavers and food stalls were hidden, because the arrows on the lampposts stopped halfway down the lane. Adding a couple of large colour-coded maps at the crossroads would have saved everyone a lot of wandering.

Speaker 3: What disappointed me most was the payment setup at the craft stalls. Nearly half the independent makers only accepted cash because the park's outdoor Wi-Fi kept dropping out behind the brick labs. Since the nearest cash machine is a fifteen-minute walk back toward the main campus, I ended up leaving empty-handed even though I'd found three gifts I wanted to buy.

Speaker 4: As a local woodturner, I've exhibited at dozens of city markets, and this was easily the smoothest setup I've experienced. Organizers assigned each van a specific fifteen-minute unloading slot right beside our marquee, and student helpers brought trolleys to carry heavy timber bowls. That kind of logistical planning makes a huge difference when you're working solo.`,
    questions: [
      {
        question_type: "matching",
        question_text: `Speaker 1 — Choose the statement (A–F) that best matches Speaker 1's view:
A. Unreliable connectivity prevented card purchases at several stalls.
B. Combining science exhibits with artisan crafts created an enriching visit.
C. Incomplete directional signs left visitors unsure where to go.
D. Well-scheduled unloading arrangements made setting up effortless.
E. Live music near the labs made it hard to hear researchers speak.
F. Parking fees for weekend visitors were unexpectedly high.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "B",
        explanation: "Speaker 1 came for ceramics and enjoyed discovering how researchers turn recycled glass into insulating tiles.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 2 — Choose the statement (A–F) that best matches Speaker 2's view:
A. Unreliable connectivity prevented card purchases at several stalls.
B. Combining science exhibits with artisan crafts created an enriching visit.
C. Incomplete directional signs left visitors unsure where to go.
D. Well-scheduled unloading arrangements made setting up effortless.
E. Live music near the labs made it hard to hear researchers speak.
F. Parking fees for weekend visitors were unexpectedly high.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Speaker 2 says arrows on lampposts stopped halfway down the lane and colour-coded maps were needed.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 3 — Choose the statement (A–F) that best matches Speaker 3's view:
A. Unreliable connectivity prevented card purchases at several stalls.
B. Combining science exhibits with artisan crafts created an enriching visit.
C. Incomplete directional signs left visitors unsure where to go.
D. Well-scheduled unloading arrangements made setting up effortless.
E. Live music near the labs made it hard to hear researchers speak.
F. Parking fees for weekend visitors were unexpectedly high.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "A",
        explanation: "Speaker 3 explains that dropping outdoor Wi-Fi forced stalls to take cash only, leaving them unable to buy gifts.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: `Speaker 4 — Choose the statement (A–F) that best matches Speaker 4's view:
A. Unreliable connectivity prevented card purchases at several stalls.
B. Combining science exhibits with artisan crafts created an enriching visit.
C. Incomplete directional signs left visitors unsure where to go.
D. Well-scheduled unloading arrangements made setting up effortless.
E. Live music near the labs made it hard to hear researchers speak.
F. Parking fees for weekend visitors were unexpectedly high.`,
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Speaker 4 praises the timed fifteen-minute unloading slots and student helpers with trolleys.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-15-p4",
    passage_title: "University Research Park & Craft Market Layout",
    part_number: 4,
    difficulty: "medium",
    visual_map_json: {
      title: "University Research Park & Craft Market — Campus Map",
      entrance: "East Boulevard Gate (Bottom Center)",
      landmarks: [
        "Security Lodge (just inside East Boulevard Gate)",
        "Sculpture Courtyard (center-bottom)",
        "Artisan Bakery Lawn (bottom-left)",
      ],
      zones: [
        { label: "A", position: "top-left", hint: "North-west corner above the western path" },
        { label: "B", position: "top-center", hint: "Directly north of the central dome" },
        { label: "C", position: "top-right", hint: "Far north-east corner" },
        { label: "D", position: "middle-left", hint: "West lane, just above Artisan Bakery Lawn" },
        { label: "E", position: "center", hint: "Central building above Sculpture Courtyard" },
        { label: "F", position: "middle-right", hint: "East lane, opposite Zone D" },
        { label: "G", position: "bottom-right", hint: "To the right of East Boulevard Gate" },
      ],
    },
    transcript_text: `Welcome to the University Research Park and Weekend Craft Market! Let's walk through your campus map so you can locate both the research labs and the artisan stalls smoothly.

You've entered through the East Boulevard Gate at the bottom center of the map, right beside the Security Lodge. Straight ahead lies the paved Sculpture Courtyard, and to your left in the bottom-left corner is the Artisan Bakery Lawn, where you'll smell fresh sourdough.

If you need to pick up a visitor pass or drop off heavy parcels, turn immediately right as you pass the Security Lodge—the Parcel & Badge Desk occupies the bottom-right corner, convenient for guests arriving from the tram stop.

Now return to the Sculpture Courtyard and follow the western lane on your left. Just above the Artisan Bakery Lawn in the middle-left section is the Pottery & Glassware Row, sheltered under white canvas awnings. Keep walking straight north past those stalls into the top-left corner, and you'll find the Textile & Weaving Hall, housed in a converted brick studio.

Heading back to the middle of the campus, right in the center above the Sculpture Courtyard stands the Robotics & Drone Dome, recognizable by its curved glass roof. Directly behind it at the very top-center of the map is the Clean-Energy Exhibition, featuring solar-powered vehicles.

Finally, stroll over to the eastern lane on your right. In the middle-right space, directly opposite the Pottery & Glassware Row across the courtyard, sits the Woodwork & Leathercraft Pavilion. And if you continue up into the top-right corner, you'll reach the Botanical Dye Garden, where textile artists grow indigo and madder.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Where is the Parcel & Badge Desk located on the map?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "G",
        explanation: "Turning immediately right past the Security Lodge leads to the bottom-right corner, Zone G.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone represents the Pottery & Glassware Row?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "D",
        explanation: "Just above the Artisan Bakery Lawn in the middle-left section is Zone D.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where can visitors find the Textile & Weaving Hall?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Walking north past Pottery & Glassware Row into the top-left corner leads to Zone A.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which zone is the Clean-Energy Exhibition?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "B",
        explanation: "Directly behind the central Robotics & Drone Dome (E) at the top-center is Zone B.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Where is the Woodwork & Leathercraft Pavilion situated?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "In the middle-right space directly opposite Pottery & Glassware Row (D) is Zone F.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-15-p5",
    passage_title: "Conversations on Research Commercialization & Craft Business",
    part_number: 5,
    difficulty: "medium",
    visual_map_json: null,
    transcript_text: `Extract 1
Advisor: Farhod, your team's prototype water filter performed well in lab tests, yet the university's commercialization panel hesitated to fund a full patent application. Did you see their written feedback?
Farhod: Yes, they felt our membrane cost too much to manufacture for rural clinics. Honestly, I'm tempted to scrap the current filter design and start over with cheaper paper cartridges.
Advisor: Before throwing away two years of careful chemistry, check whether the high cost comes from the membrane material itself or from ordering small lab-grade batches. Often, switching to bulk industrial suppliers cuts unit costs by sixty percent.
Farhod: Good point—I'll request wholesale quotes this week before changing the core design.

Extract 2
Market Organizer: Elena, several ceramicists at last month's craft fair complained that foot traffic dropped sharply after two o'clock, even though the market stays open until five.
Elena: I reviewed the hourly counter data from the main gate. Visitors arrive early for coffee and browsing, then leave around lunchtime because our site only has two small pastry carts and nowhere shaded to sit and eat a proper meal.
Market Organizer: Should we shorten the market hours and close at two-thirty?
Elena: Actually, if we invite three savoury street-food vans and place folding picnic tables under the oak trees, shoppers will stay for lunch and keep browsing through the afternoon.

Extract 3
Researcher: Excuse me, Professor, a local furniture maker approached me at the open house asking if he can test our lab's bio-resin varnish on his walnut tables. Can I hand him a sample bottle tomorrow?
Professor: Hold on—because that formula was developed under a joint university grant, we have to log any external trial through the technology-transfer office first.
Researcher: Oh, I didn't realize a simple wood-varnish sample needed paperwork. Does that take weeks?
Professor: Not for a non-commercial trial—just email them a one-page material-transfer form today, and they'll clear it within forty-eight hours.`,
    questions: [
      {
        question_type: "mcq",
        question_text: "Extract 1: Why did the commercialization panel hesitate to fund Farhod's patent?",
        options_json: [
          "The filter failed basic lab safety checks.",
          "The prototype appeared too expensive to produce for rural clinics.",
          "A competing university already patented a similar filter.",
          "Rural clinics preferred boiling water over using filters.",
        ],
        correct_answer: "The prototype appeared too expensive to produce for rural clinics.",
        explanation: "Farhod notes the panel felt their membrane cost too much to manufacture for rural clinics.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 1: What does the advisor suggest Farhod do before redesigning the filter?",
        options_json: [
          "Switch immediately to paper cartridges",
          "Apply for a government rural-health grant",
          "Check wholesale pricing from bulk industrial suppliers",
          "Partner with another chemistry research group",
        ],
        correct_answer: "Check wholesale pricing from bulk industrial suppliers",
        explanation: "The advisor advises requesting wholesale quotes to see if small lab-grade batches caused the high cost.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: According to Elena, why do shoppers leave the craft market early?",
        options_json: [
          "Most stalls run out of popular items by noon.",
          "Afternoon parking charges increase sharply.",
          "There is a lack of substantial food and shaded seating.",
          "Live demonstrations end before two o'clock.",
        ],
        correct_answer: "There is a lack of substantial food and shaded seating.",
        explanation: "Elena says visitors leave around lunchtime because there are only two small pastry carts and nowhere shaded to eat a proper meal.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 2: What solution does Elena propose?",
        options_json: [
          "Close the market earlier at two-thirty",
          "Add savoury food vans and shaded picnic tables",
          "Offer afternoon discount vouchers at the gate",
          "Move the ceramicists closer to the pastry carts",
        ],
        correct_answer: "Add savoury food vans and shaded picnic tables",
        explanation: "Elena suggests inviting three savoury street-food vans and placing folding picnic tables under the oak trees.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: Why cannot the researcher hand over the bio-resin sample immediately?",
        options_json: [
          "The varnish has not been tested for wood safety.",
          "The lab has run out of sample bottles.",
          "Grant rules require logging external trials with the tech-transfer office.",
          "The furniture maker must pay a licensing deposit first.",
        ],
        correct_answer: "Grant rules require logging external trials with the tech-transfer office.",
        explanation: "The professor explains that because it was developed under a joint grant, external trials must be logged through the technology-transfer office.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Extract 3: How long will approval for the non-commercial trial take?",
        options_json: [
          "Two hours",
          "Forty-eight hours",
          "Two weeks",
          "One month",
        ],
        correct_answer: "Forty-eight hours",
        explanation: "The professor says the technology-transfer office will clear the one-page form within forty-eight hours.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-l-15-p6",
    passage_title: "Lecture: Why Craft Guilds and Research Parks Cluster Together",
    part_number: 6,
    difficulty: "hard",
    visual_map_json: null,
    transcript_text: `Good afternoon. Today we are examining a striking economic pattern that spans centuries: why both medieval craft guilds and twenty-first-century university research parks thrive when competing specialists cluster in the exact same neighbourhood.

At first glance, clustering seems counterintuitive. Why would a skilled potter set up a brick kiln next door to five rival ceramicists, or why would a young biotechnology start-up lease expensive office space beside three competing research laboratories? Economic geographers point to three enduring advantages—often called agglomeration effects—that outweigh the fear of local rivalry.

The first advantage is a shared pool of specialized labour. In a Renaissance textile quarter, master weavers, dyers, and loom carpenters lived within walking distance of one another, so an expanding workshop could hire trained apprentices at short notice. Similarly, a modern university research park gives start-ups immediate access to postdoctoral engineers, patent attorneys, and laboratory technicians without forcing workers to uproot their families when switching jobs.

The second advantage involves specialized suppliers and shared infrastructure. A lone glassblower in an isolated village must ship silica sand and furnace bricks from afar at steep expense. Within a craft district, however, multiple workshops buy raw materials in bulk and share expensive equipment such as high-temperature annealing ovens. In a research park, the equivalent is shared core facilities: electron microscopes, clean rooms, and supercomputing clusters that no single young firm could afford to build alone.

The third—and perhaps most subtle—advantage is the rapid circulation of tacit knowledge. Textbooks and academic journals capture formal equations, yet much practical expertise is learned only by watching someone's hands or chatting informally over coffee. In both craft markets and campus cafés, casual conversations reveal which glazes crack in humid weather, or which sensor adhesive fails under vibration. Economists refer to these unplanned, everyday exchanges as knowledge spillovers.

Of course, clustering also carries real economic and spatial risks. Overcrowded districts can drive up commercial rents, pricing out emerging artisans or early-stage researchers who need affordable studio space and flexible workshop leases. Furthermore, if an entire cluster depends on a single narrow industry, a sudden technological shift or supply-chain disruption can leave the whole district economically vulnerable. To guard against stagnation, forward-thinking research parks actively reserve low-cost incubator benches for experimental projects, offer shared legal clinics for first-time founders, and host regular cross-disciplinary showcases alongside local craftspeople—ensuring fresh ideas, practical skills, and creative energy continue to flow freely across traditional boundaries.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Economic geographers refer to the shared benefits of geographic clustering as ______ effects. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "agglomeration",
        explanation: "The lecture identifies these three advantages as 'agglomeration effects.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Clustering creates a local pool of specialized ______, making it easier for firms to recruit. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "labour",
        explanation: "The first advantage is 'a shared pool of specialized labour.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Isolated artisans face high costs when shipping raw materials such as silica ______ and bricks. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "sand",
        explanation: "An isolated glassblower 'must ship silica sand and furnace bricks from afar at steep expense.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Research parks offer shared core facilities like clean rooms and electron ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "microscopes",
        explanation: "Shared core facilities include 'electron microscopes, clean rooms, and supercomputing clusters.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Unplanned, informal exchanges of practical expertise are called knowledge ______. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "spillovers",
        explanation: "Economists refer to these unplanned exchanges as 'knowledge spillovers.'",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "To prevent rising rents from excluding newcomers, progressive parks reserve low-cost ______ space. (ONE WORD ONLY)",
        options_json: null,
        correct_answer: "incubator",
        explanation: "Forward-thinking parks 'actively reserve low-cost incubator benches for experimental projects.'",
        difficulty: "hard",
      },
    ],
  },
];
