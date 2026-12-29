import type { MlWritingPrompt } from "./types.ts";

export const ML_WRITING_T1: MlWritingPrompt[] = [
  // =========================================================================
  // Task 1.1 — Informal (30 prompts, min_words: 50, sample_answer: 50–85 words)
  // =========================================================================
  {
    id: "f1010000-0000-4000-8000-000000000001",
    task_type: "ml_t1_1",
    title: "Photography Club: Rescheduled Sunrise Walk",
    prompt_text:
      "You are a member of your local Photography Club. You just received a notice saying the Saturday sunrise photo walk has been postponed to Sunday because of expected rain. Write an informal email to your club friend, Timur, sharing how you feel about the change and suggesting what you both could do.",
    min_words: 50,
    sample_answer:
      "Hey Timur,\n\nDid you see the club notice about pushing our sunrise walk to Sunday? Honestly, it’s a bit of a relief—shooting in pouring rain wouldn't have been much fun, and the light should be way crisper after the storm clears. Are you still free on Sunday morning? If so, let’s grab a quick coffee at the corner bakery at 5:30 before meeting the others. Let me know!\n\nBest,\nAziz",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Natural informal greeting, contractions, and conversational tone",
        "Direct reaction to the postponed sunrise walk",
        "Clear practical suggestion for meeting on Sunday",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000002",
    task_type: "ml_t1_1",
    title: "Book Club: Next Month's Novel Pick",
    prompt_text:
      "Your university Book Club posted a newsletter asking members to vote on next month's reading list, with a new translated Uzbek classic added to the options. Write a short informal message to your classmate, Madina, saying which book you're leaning toward and why.",
    min_words: 50,
    sample_answer:
      "Hi Madina,\n\nHave you checked the Book Club newsletter yet? I’m really glad they added that newly translated classic to the poll—I’ve been meaning to read it for ages, and discussing it together would be brilliant. The sci-fi thriller looks decent too, though it feels a bit heavy for midterms week. Which one are you voting for? Let’s team up and get everyone else on board!\n\nCheers,\nLaylo",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Friendly, peer-to-peer register with idiomatic phrasing",
        "Clear preference expressed with brief justification",
        "Engaging closing question inviting a reply",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000003",
    task_type: "ml_t1_1",
    title: "Cycling Club: New Foothills Route",
    prompt_text:
      "Your weekend Cycling Club announced a brand-new 40 km route through the foothills instead of the usual flat canal path. Write an informal email to your cycling buddy, Sardor, giving your opinion on the new route and asking about his plans.",
    min_words: 50,
    sample_answer:
      "Hey Sardor,\n\nJust saw the club update about switching to the 40 km foothills route this Saturday. To be honest, I’m thrilled—the canal path was getting pretty monotonous, and those climbs will be a great test for our legs. Just make sure you check your brakes beforehand! Are you up for it, or would you rather stick to a shorter spin? Text me tonight.\n\nSee you,\nBekzod",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Enthusiastic informal tone suitable for a hobby partner",
        "Evaluation of the new route compared to the old one",
        "Practical tip and direct question about attendance",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000004",
    task_type: "ml_t1_1",
    title: "Coding Club: Peer-Mentoring Workshop",
    prompt_text:
      "The Campus Coding Club sent a notice looking for second-year students to volunteer as peer mentors for Saturday's Python workshop for beginners. Write an informal message to your classmate, Jasur, telling him what you think and suggesting you sign up together.",
    min_words: 50,
    sample_answer:
      "Hey Jasur,\n\nDid you catch the Coding Club’s call for Python mentors this Saturday? I reckon we should both put our names down. Explaining loops and functions to beginners actually sharpens our own basics, plus it’ll look solid on our CVs. We could split the morning session and grab lunch afterwards. What do you say—fancy signing up together before spots fill up?\n\nTalk soon,\nKamola",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Colloquial expressions ('catch', 'reckon', 'put our names down')",
        "Persuasive reasons for volunteering together",
        "Clear call to action before the deadline",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000005",
    task_type: "ml_t1_1",
    title: "Hiking Club: Carpooling & Gear for Chimgan",
    prompt_text:
      "Your Hiking Club posted a reminder about next weekend's day trip to Chimgan, asking members to coordinate carpooling and spare trekking poles. Write an informal email to your club friend, Dilnoza, about transport and gear.",
    min_words: 50,
    sample_answer:
      "Hi Dilnoza,\n\nI’m super excited about the Chimgan hike next weekend! My older brother offered to drop us at the trailhead if we chip in for fuel, so we’ve got two spare seats in his car. Also, I have an extra pair of trekking poles if you still need some—those steep gravel paths can be tricky. Let me know by Thursday so I can pack them.\n\nWarmly,\nNilufar",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Warm, helpful tone appropriate for a close club friend",
        "Clear offer regarding both carpooling and spare gear",
        "Specific deadline to confirm arrangements",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000006",
    task_type: "ml_t1_1",
    title: "Culinary Club: Street Food Potluck",
    prompt_text:
      "Your Cooking & Culinary Club newsletter announced a 'Global Street Food' potluck night next Friday and asked members to avoid bringing duplicate dishes. Write an informal message to your neighbor and clubmate, Farrukh, to coordinate what you're each making.",
    min_words: 50,
    sample_answer:
      "Hey Farrukh,\n\nAre you going to Friday’s street food potluck? I’m planning to whip up a batch of crispy vegetable samosas with mint chutney, so I wanted to make sure we don’t accidentally bring the same thing. Knowing you, those spicy tacos you made last month would be an instant hit! Let me know what you decide—I can lend you my big serving tray if needed.\n\nCheers,\nMalika",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Friendly neighborly tone with natural food vocabulary",
        "Clear statement of own dish to prevent duplication",
        "Helpful offer and encouraging suggestion",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000007",
    task_type: "ml_t1_1",
    title: "Film Society: Outdoor Courtyard Screening",
    prompt_text:
      "The Film Society sent out a notice that Friday's movie night will move outdoors to the university courtyard, and attendees should bring blankets. Write an informal email to your friend, Otabek, sharing your thoughts and planning where to meet.",
    min_words: 50,
    sample_answer:
      "Hi Otabek,\n\nAn outdoor screening in the courtyard sounds like such a vibe! I’m really glad the Film Society finally pulled this off before it gets too chilly. I’ll bring a couple of thick fleece blankets and a thermos of hot tea so we don’t freeze halfway through. Shall we meet by the main fountain around 7:15 to grab decent seats near the front?\n\nSee you Friday,\nDiyor",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Relaxed student register with natural contractions",
        "Positive reaction to the outdoor venue change",
        "Concrete plan for blankets, snacks, and meeting time",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000008",
    task_type: "ml_t1_1",
    title: "Chess Club: Friday Knockout Tournament",
    prompt_text:
      "Your Chess & Board Games Club posted a notice about a friendly blitz knockout tournament this Friday evening with a small entry fee for snacks. Write an informal message to your classmate, Rustam, encouraging him to join.",
    min_words: 50,
    sample_answer:
      "Hey Rustam,\n\nYou’ve got to sign up for Friday’s blitz tournament! It’s only a tiny fee for pizza and drinks, and since it’s a friendly knockout, there’s zero pressure—even if we both crash out in round one. Honestly, you’ve been beating me all semester, so it’s high time you tested those openings against someone new. Come on, let’s register tonight!\n\nBest,\nSherzod",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Playful, encouraging tone suited to a friend",
        "Reassurance about the low-stakes format and fee",
        "Lighthearted banter that motivates participation",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000009",
    task_type: "ml_t1_1",
    title: "Drama Group: Rehearsal Schedule Change",
    prompt_text:
      "The Drama Group director sent an email moving Wednesday's rehearsal to Thursday evening because the auditorium is booked for a guest lecture. Write an informal email to your fellow cast member, Sevara, checking if the new slot works for her.",
    min_words: 50,
    sample_answer:
      "Hi Sevara,\n\nDid you get the director’s email about shifting rehearsal to Thursday at 6 p.m.? It actually works out nicely for me since my Wednesday lab always runs late anyway. How about you—does Thursday clash with your violin class? If you’re free, we could run through our Act Two dialogue together beforehand so we’re completely off-book. Let me know!\n\nBest,\nZarina",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Conversational phrasing and natural topic transitions",
        "Clear explanation of personal availability",
        "Thoughtful check-in and offer to rehearse lines together",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000010",
    task_type: "ml_t1_1",
    title: "Community Gardening: Herb Bed Planting",
    prompt_text:
      "Your neighborhood Gardening Club put up a notice asking residents to bring seedlings or spare trowels for Sunday's herb-bed planting. Write an informal message to your neighbor, Bobur, coordinating what you can each bring.",
    min_words: 50,
    sample_answer:
      "Hi Bobur,\n\nI saw the Gardening Club notice on the lobby board about planting the herb beds this Sunday. I’ve got plenty of basil and mint seedlings ready on my balcony, plus an extra watering can. Do you happen to have a spare pair of gardening gloves or a hand trowel I could borrow? Let’s head down together around 9 a.m. before it gets too hot.\n\nThanks,\nUmida",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Polite yet informal neighborly tone",
        "Specific list of items offered and needed",
        "Practical suggestion for timing",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000011",
    task_type: "ml_t1_1",
    title: "Language Exchange: Speed-Chatting Evening",
    prompt_text:
      "Your Language Exchange Club sent a newsletter announcing a 'speed-chatting' evening with visiting exchange students next Tuesday. Write an informal email to your classmate, Nodira, telling her why you're excited and suggesting you go together.",
    min_words: 50,
    sample_answer:
      "Hey Nodira,\n\nHave you seen the Language Exchange Club’s plan for Tuesday? A speed-chatting night with the new exchange students sounds like a brilliant way to practice speaking without feeling awkward. Five-minute rounds mean we’ll get to meet loads of people and pick up natural phrases fast. Want to walk over together right after our afternoon seminar? It’ll be fun!\n\nCheers,\nGulnora",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Upbeat, natural student tone",
        "Clear explanation of why the format is appealing",
        "Concrete meetup suggestion after class",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000012",
    task_type: "ml_t1_1",
    title: "Debate Society: Choosing the Match Motion",
    prompt_text:
      "The Debate Society coordinator emailed members asking for topic suggestions for next month's friendly match against a neighboring university. Write an informal message to your teammate, Alisher, pitching an idea and asking for his view.",
    min_words: 50,
    sample_answer:
      "Hey Alisher,\n\nI’m brainstorming topics for the Debate Society’s friendly match, and I thought a motion on banning smartphones in high schools could spark a really lively clash—there are strong arguments on both sides. Or would you prefer something tech-focused, like regulating AI in creative industries? Drop me your thoughts before tonight’s deadline so we can submit a solid pitch.\n\nBest,\nShohruh",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Collaborative, informal teammate tone",
        "Two concrete, debatable motion ideas",
        "Reminder of the submission deadline",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000013",
    task_type: "ml_t1_1",
    title: "Eco Club: Park Clean-Up & Recycling Drive",
    prompt_text:
      "Your Eco Club shared a notice about a Saturday morning clean-up at the local river park, followed by a recycling drop-off. Write an informal email to your neighbor, Shahlo, inviting her to join you and explaining what to wear.",
    min_words: 50,
    sample_answer:
      "Hi Shahlo,\n\nAre you free this Saturday morning? Our Eco Club is doing a two-hour clean-up along the river park starting at 8:30, and it’d be great to have you along. The club provides gloves and sacks, though I’d wear sturdy sneakers and an old jacket just in case it’s muddy. Afterward, we’re grabbing smoothies nearby—fancy joining me?\n\nWarmly,\nFeruza",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Friendly invitation with clear time and place",
        "Helpful practical advice on clothing",
        "Social incentive to make the event appealing",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000014",
    task_type: "ml_t1_1",
    title: "Acoustic Music Club: Open-Mic Night",
    prompt_text:
      "The Campus Acoustic Music Club posted a flyer for an open-mic night at the student café next Thursday. Write an informal message to your friend, Sanjar, suggesting you perform a duet together.",
    min_words: 50,
    sample_answer:
      "Hey Sanjar,\n\nJust spotted the poster for Thursday’s open-mic night at the campus café! What do you think about dusting off that acoustic cover we jammed on last month? The crowd there is super supportive, and performing a three-minute duet would be way less nerve-racking than going solo. Let’s meet tomorrow afternoon to run through the chords if you’re game.\n\nCheers,\nUmid",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Casual, enthusiastic musician-to-musician tone",
        "Reassuring argument for performing as a duet",
        "Immediate next step to practice together",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000015",
    task_type: "ml_t1_1",
    title: "Running Group: New 5K Pace Groups",
    prompt_text:
      "Your morning Running Group sent a message saying they are splitting into three pace groups for Tuesday's 5K run. Write an informal email to your running partner, Iroda, saying which group you're joining and why.",
    min_words: 50,
    sample_answer:
      "Hi Iroda,\n\nDid you see the update about splitting into pace groups on Tuesday? I think I’ll stick with the middle 6-minute-per-kilometer group for now. I’ve been nursing a slightly tight calf all week, so pushing for a personal best probably isn’t smart. Are you aiming for the fast pack, or do you want to cruise along in the middle with me?\n\nSee you at 6:30,\nNigora",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Natural, supportive tone with fitness vocabulary",
        "Clear choice of pace group with a sensible reason",
        "Open question about the friend's plan",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000016",
    task_type: "ml_t1_1",
    title: "Pottery Circle: Extra Kiln Session",
    prompt_text:
      "Your Pottery & Crafts Circle announced an extra kiln firing session on Wednesday so members can finish pieces before the spring craft fair. Write an informal message to your club friend, Lola, about your plans for the session.",
    min_words: 50,
    sample_answer:
      "Hey Lola,\n\nGreat news about the extra kiln session on Wednesday! I was worried my ceramic mugs wouldn’t be glazed in time for the spring fair, so this is a total lifesaver. I’m planning to drop by the studio around 4 p.m. to finish the blue trim. Will you be there too? Bring your bowls along and we can grab bubble tea afterwards!\n\nBest,\nAsal",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Expressive informal tone ('total lifesaver')",
        "Clear mention of personal craft project and timing",
        "Friendly invitation to hang out afterwards",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000017",
    task_type: "ml_t1_1",
    title: "Astronomy Club: Stargazing Trip",
    prompt_text:
      "The Astronomy Club newsletter announced a late-night stargazing trip outside the city next Friday to view a meteor shower. Write an informal email to your classmate, Jamshid, sharing your excitement and reminding him what to pack.",
    min_words: 50,
    sample_answer:
      "Hey Jamshid,\n\nNext Friday’s stargazing trip sounds epic—getting away from the city lights for a meteor shower doesn’t happen every day! Just a heads-up: it gets surprisingly freezing out in the hills after midnight, so definitely layer up with a warm hoodie and bring a reclining camp chair if you have one. Shall we sit together on the club bus?\n\nCheers,\nTemur",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Energetic, informal student tone",
        "Practical packing reminder based on weather conditions",
        "Friendly travel arrangement question",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000018",
    task_type: "ml_t1_1",
    title: "Volunteering Group: Book & Coat Drive",
    prompt_text:
      "Your Volunteering Group posted a notice asking for volunteers to sort donated books and winter coats this Saturday afternoon. Write an informal message to your neighbor, Barno, asking if she'd like to help out for a couple of hours.",
    min_words: 50,
    sample_answer:
      "Hi Barno,\n\nI’m heading over to the community hall this Saturday from 2 to 4 p.m. to help the Volunteering Group sort donated coats and children’s books. They’re a bit short-handed this week, so I wondered if you’d fancy coming along? It’s relaxed, good-natured work, and we’ll be done in two hours flat. Plus, I’ve got two bags of old novels to drop off too!\n\nWarmly,\nSaida",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Warm, low-pressure invitation",
        "Clear time commitment and task description",
        "Natural idiomatic phrasing ('short-handed', 'two hours flat')",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000019",
    task_type: "ml_t1_1",
    title: "Zine & Journalism Club: End-of-Term Issue",
    prompt_text:
      "The Campus Journalism Club sent out a call for short reviews and illustrations for the final issue of the semester. Write an informal email to your classmate, Behzod, suggesting you both contribute something.",
    min_words: 50,
    sample_answer:
      "Hey Behzod,\n\nDid you see the Journalism Club’s call for pitches for the end-of-term zine? I’m thinking of writing a snappy review of the new indie bookstore downtown, and your sketches would make the layout look amazing. Why don’t you submit a couple of illustrations to go with it? The editor needs drafts by Monday, so let’s brainstorm over lunch tomorrow.\n\nBest,\nDildora",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Complimentary, collaborative peer tone",
        "Specific creative pairing idea (review + illustrations)",
        "Clear mention of the Monday deadline",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000020",
    task_type: "ml_t1_1",
    title: "Yoga Club: Rooftop Morning Sessions",
    prompt_text:
      "Your Yoga & Mindfulness Club announced that morning classes are moving from the basement studio to the rooftop terrace for the rest of spring. Write an informal message to your club friend, Munira, reacting to the news.",
    min_words: 50,
    sample_answer:
      "Hi Munira,\n\nMoving our morning yoga to the rooftop terrace is the best news all week! Practicing in fresh air with the morning sun instead of that stuffy basement will feel amazing. Just remember to bring sunglasses and a water bottle now that we’re outside. Are you still coming to the 7:30 class tomorrow? Save me a spot near the shade!\n\nSee you,\nRano",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Bright, upbeat informal register",
        "Contrast between old and new venues",
        "Friendly reminder and request to save a spot",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000021",
    task_type: "ml_t1_1",
    title: "Badminton Club: Extra Doubles Courts",
    prompt_text:
      "The Badminton Club noticeboard says two extra courts have been booked on Thursday evenings specifically for doubles practice. Write an informal email to your classmate, Javohir, asking to pair up.",
    min_words: 50,
    sample_answer:
      "Hey Javohir,\n\nGood news—the Badminton Club just grabbed two extra courts on Thursdays for doubles! Since our singles footwork is decent, pairing up could be really fun, and we’d actually get to practice proper net rotations without waiting around. I’ve got spare shuttlecocks in my locker too. Are you free from 6 to 7:30 this Thursday? Let’s claim a court early!\n\nCheers,\nShavkat",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Sporty, enthusiastic informal tone",
        "Clear benefit of practicing doubles together",
        "Specific time check and equipment mention",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000022",
    task_type: "ml_t1_1",
    title: "Heritage Society: Old Quarter Walking Tour",
    prompt_text:
      "Your History & Heritage Society emailed members about a guided walking tour through the old quarter led by a local architect this Sunday. Write an informal message to your friend, Komil, persuading him to come along.",
    min_words: 50,
    sample_answer:
      "Hi Komil,\n\nI know you usually sleep in on Sundays, but you shouldn’t miss this Heritage Society walking tour! A local architect is showing us hidden courtyards and restored madrasahs in the old quarter that aren’t even on regular tourist maps. It’s only two hours, and we can grab warm somsa at the bazaar right after. Come on—it’ll beat scrolling on your phone all morning!\n\nBest,\nAnvar",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Friendly, persuasive banter with a close friend",
        "Appealing details about the exclusive tour",
        "Fun post-event food plan as a hook",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000023",
    task_type: "ml_t1_1",
    title: "Maker Lab: Weekend Arduino Hackathon",
    prompt_text:
      "The Robotics & Maker Lab posted a notice inviting small teams to a relaxed weekend Arduino mini-hackathon. Write an informal email to your classmate, Farhod, proposing a simple project idea.",
    min_words: 50,
    sample_answer:
      "Hey Farhod,\n\nFancy teaming up for the Maker Lab’s Arduino mini-hackathon this weekend? We don’t need anything overly ambitious—I was thinking we could build an automated plant-watering sensor using spare parts from the lab. It’s super practical, and we’d actually finish it by Sunday afternoon without pulling an all-nighter. Let me know if you’re in so I can register our team!\n\nTalk soon,\nMurod",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Realistic, encouraging tone for a tech project",
        "Clear, achievable project proposal",
        "Reassurance about avoiding burnout",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000024",
    task_type: "ml_t1_1",
    title: "Coffee & Tea Group: New Roastery Visit",
    prompt_text:
      "Your Coffee & Tea Tasting Group sent a notice about visiting a newly opened neighborhood roastery on Saturday afternoon instead of meeting on campus. Write an informal message to your neighbor, Shahzoda, about going together.",
    min_words: 50,
    sample_answer:
      "Hi Shahzoda,\n\nDid you see that our tasting group is heading to that new roastery on Navoi Street this Saturday? I walked past it yesterday and the place smells incredible—apparently they’re letting us sample three different pour-overs plus herbal teas. Since it’s only ten minutes from our building, want to walk over together around 3:15? Text me when you’re free!\n\nCheers,\nSabina",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Warm, conversational neighborly tone",
        "Sensory details building excitement for the venue",
        "Convenient meetup plan based on proximity",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000025",
    task_type: "ml_t1_1",
    title: "Kayaking Club: Beginner Safety Briefing",
    prompt_text:
      "The Rowing & Kayaking Club posted a mandatory safety briefing for beginners this Wednesday before anyone can take boats out on the lake. Write an informal email to your friend, Islom, reminding him not to miss it.",
    min_words: 50,
    sample_answer:
      "Hey Islom,\n\nQuick heads-up—don’t forget the Kayaking Club’s safety briefing this Wednesday at 5 p.m.! The coach was super clear in the notice: if you skip it, you won’t be allowed on the water at all this month. It’s only forty minutes long, and they’re pairing up boat partners right afterwards. I’ll wait for you by the boathouse gate—don’t be late!\n\nBest,\nDavron",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Direct, friendly reminder ('Quick heads-up')",
        "Clear consequence of missing the briefing",
        "Supportive offer to wait at the gate",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000026",
    task_type: "ml_t1_1",
    title: "Calligraphy Workshop: Sharing Supplies",
    prompt_text:
      "Your Calligraphy & Typography Workshop sent a reminder to bring brush pens and thick practice paper for Friday's session. Write an informal message to your classmate, Mohira, offering to share supplies.",
    min_words: 50,
    sample_answer:
      "Hi Mohira,\n\nI just read Friday’s Calligraphy Workshop reminder about bringing brush pens and heavy paper. Don’t worry if you haven’t had time to hit the stationery shop yet—I bought a huge pad of practice sheets and a spare set of medium-tip pens last week. We can easily share mine during class! Just bring yourself and maybe a pencil for sketching.\n\nSee you Friday,\nGuzal",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Kind, reassuring tone toward a classmate",
        "Generous offer to share specific supplies",
        "Light, helpful instruction on what to bring",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000027",
    task_type: "ml_t1_1",
    title: "Birdwatching Group: Dawn Walk at Reservoir",
    prompt_text:
      "Your Birdwatching Group posted a notice about a 6 a.m. dawn walk by the reservoir this Sunday to spot migrating herons. Write an informal email to your neighbor, Ravshan, asking if he wants to join and offering a spare pair of binoculars.",
    min_words: 50,
    sample_answer:
      "Hi Ravshan,\n\nI know 6 a.m. on a Sunday sounds brutal, but the Birdwatching Group’s dawn walk at the reservoir is supposed to be magical right now with the migrating herons stopping over. If you’re tempted to come, I’ve got a spare pair of binoculars you’re welcome to use—no need to buy anything. Let me know by Saturday evening so we can share a cab!\n\nBest,\nErkin",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Humorous acknowledgment of the early hour",
        "Compelling reason to attend plus gear offer",
        "Practical suggestion to split transport",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000028",
    task_type: "ml_t1_1",
    title: "Public Speaking Club: Impromptu Speech Night",
    prompt_text:
      "The Public Speaking Club announced an impromptu 'two-minute mystery topic' night next Monday with snacks provided. Write an informal message to your friend, Zilola, sharing how you feel about it and encouraging her to try.",
    min_words: 50,
    sample_answer:
      "Hey Zilola,\n\nHave you seen Monday’s Public Speaking Club theme? Picking random two-minute topics out of a hat sounds mildly terrifying, yet kind of hilarious too! Honestly, it’s the best way to stop overthinking before presentations, and everyone’s in the same boat. Plus, free samosas are involved. Come along with me—we’ll cheer each other on from the front row!\n\nCheers,\nCharos",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Honest, relatable mix of nerves and humor",
        "Encouraging perspective on skill-building",
        "Supportive solidarity ('in the same boat')",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000029",
    task_type: "ml_t1_1",
    title: "Study Group: Reserving Quiet Exam Rooms",
    prompt_text:
      "Your Neighborhood Study Group coordinator posted a message asking who needs quiet study rooms booked at the community library during exam week. Write an informal email to your classmate, Ulugbek, to coordinate your study slots.",
    min_words: 50,
    sample_answer:
      "Hey Ulugbek,\n\nThe Study Group coordinator is booking library rooms for finals week, and slots are going fast. I’m hoping to grab Room 3 from 2 to 5 p.m. on Tuesday and Thursday so we can drill past economics papers without distractions. Does that window suit your schedule? Reply ASAP so I can put both our names down before noon!\n\nThanks,\nJahongir",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Focused yet informal classmate tone",
        "Specific days, times, and study goal",
        "Urgent call to reply before booking closes",
      ],
    },
  },
  {
    id: "f1010000-0000-4000-8000-000000000030",
    task_type: "ml_t1_1",
    title: "Folk Dance Club: Festival Routine",
    prompt_text:
      "Your Cultural & Folk Dance Club sent a notice saying rehearsals for the spring festival routine start next week, and beginners are welcome. Write an informal message to your friend, Durdona, inviting her to join.",
    min_words: 50,
    sample_answer:
      "Hi Durdona,\n\nRemember how you said you wanted to try something active this semester? Our Folk Dance Club is starting a brand-new routine for the spring festival next Tuesday, and the instructor said total beginners are more than welcome. The music is super lively, and nobody takes themselves too seriously. Come try the first session with me—no pressure to perform if you’re busy!\n\nWarmly,\nYulduz",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.1 (Informal)",
      key_features: [
        "Personal callback to a past conversation",
        "Welcoming, low-pressure invitation for a beginner",
        "Positive description of the club atmosphere",
      ],
    },
  },

  // =========================================================================
  // Task 1.2 — Formal (30 prompts, min_words: 120, sample_answer: 120–165 words)
  // =========================================================================
  {
    id: "f1020000-0000-4000-8000-000000000001",
    task_type: "ml_t1_2",
    title: "Sports Club: Complaint About Locker Room Maintenance",
    prompt_text:
      "You have been a paying member of a local fitness and sports club for over a year. Recently, several changing-room lockers have been broken and the shower facilities have not been properly maintained. Write a formal email to the Club Manager explaining the issues and requesting prompt action.",
    min_words: 120,
    sample_answer:
      "Dear Club Manager,\n\nI am writing to express my concern regarding the deteriorating condition of the men’s changing facilities at your branch. As a loyal member for over fourteen months, I have consistently appreciated the quality of your gym equipment; however, the locker room standards have declined noticeably in recent weeks.\n\nSpecifically, at least eight lockers in Row B have faulty electronic locks, leaving members unable to secure personal belongings safely. Furthermore, two shower cubicles have had poor drainage and lukewarm water since last Tuesday, creating an unhygienic environment during peak evening hours.\n\nCould you please arrange for a maintenance technician to inspect and repair these fixtures as a matter of priority? Additionally, posting a temporary notice indicating which lockers are out of service would prevent unnecessary inconvenience. I look forward to your prompt response and seeing these standards restored.\n\nYours faithfully,\nAlisher Karimov",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Formal salutation and sign-off ('Dear Club Manager' / 'Yours faithfully')",
        "Specific, factual description of both locker and shower problems",
        "Constructive, polite request for repair and interim signage",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000002",
    task_type: "ml_t1_2",
    title: "City Council: Proposal for Dedicated Bike Lanes",
    prompt_text:
      "You commute daily along a busy central avenue where cyclists currently have to share narrow lanes with fast-moving traffic. Write a formal letter to the City Council proposing the installation of dedicated bike lanes and explaining the benefits.",
    min_words: 120,
    sample_answer:
      "Dear Members of the City Council,\n\nI am writing as a daily commuter to propose the introduction of dedicated bicycle lanes along Amir Temur Avenue, particularly between the central square and the university district. At present, cyclists are forced to ride alongside heavy motorized traffic, which creates hazardous conditions for both riders and drivers.\n\nEstablishing clearly marked, separated bike lanes would significantly reduce the risk of traffic collisions and encourage more residents to adopt eco-friendly commuting habits. In turn, fewer short-distance car journeys would ease morning rush-hour congestion and improve local air quality. Similar initiatives in neighboring districts have already demonstrated higher commuter satisfaction.\n\nI respectfully urge the Council’s transport committee to conduct a feasibility assessment for this corridor during the upcoming urban planning cycle. Thank you for considering this proposal, and I would welcome any updates on your plans.\n\nYours sincerely,\nMadina Tursunova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear statement of purpose and specific location",
        "Well-developed arguments covering safety, congestion, and air quality",
        "Respectful, actionable recommendation to the transport committee",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000003",
    task_type: "ml_t1_2",
    title: "University Library: Request to Extend Exam-Period Hours",
    prompt_text:
      "Final exams are approaching, and the university library currently closes at 7:00 p.m., which leaves many students without a quiet place to study in the evening. Write a formal email to the Head Librarian requesting extended opening hours during the exam period.",
    min_words: 120,
    sample_answer:
      "Dear Head Librarian,\n\nI am writing on behalf of several final-year undergraduates to request a temporary extension of the Main Library’s opening hours during the upcoming examination period. Currently, the building closes at 7:00 p.m., which poses a significant challenge for students whose afternoon lectures finish at 5:30 p.m.\n\nMany students live in shared dormitories or noisy households where focused evening revision is difficult. Extending access until 10:30 p.m. for the three weeks leading up to finals would provide an essential, quiet academic environment. To minimize staffing costs, only the main reading hall on the second floor would need to remain open, while book-borrowing desks could still close at the usual time.\n\nWe would be grateful if you could consider this modest adjustment for the benefit of the student body. Thank you for your time and continued support.\n\nYours sincerely,\nJasur Rakhimov",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Polite, persuasive academic register",
        "Clear explanation of student need and scheduling conflict",
        "Practical compromise to limit staffing and operational costs",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000004",
    task_type: "ml_t1_2",
    title: "HR Department: Proposal for Hybrid Work Pilot",
    prompt_text:
      "Your company currently requires all administrative staff to work on-site five days a week, despite most tasks being fully digital. Write a formal email to the HR Director proposing a three-month hybrid work pilot program.",
    min_words: 120,
    sample_answer:
      "Dear HR Director,\n\nI am writing to propose a structured three-month pilot program for hybrid working arrangements within our administrative and operations teams. As the majority of our daily workflows rely on cloud-based platforms, allowing staff to work remotely two days per week is both technically feasible and strategically beneficial.\n\nResearch and industry benchmarks consistently show that hybrid flexibility reduces employee burnout, lowers daily commuting stress, and improves overall retention without compromising productivity. During the pilot, clear performance metrics, core collaboration hours, and mandatory on-site team days could be maintained to ensure seamless communication.\n\nAt the conclusion of the ninety-day trial, management could review output data and employee feedback before making any permanent policy decisions. I would appreciate the opportunity to discuss this proposal with you at your convenience.\n\nYours sincerely,\nDilnoza Yusupova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Professional corporate tone with precise business vocabulary",
        "Balanced rationale addressing both employee wellbeing and productivity",
        "Structured trial design with measurable evaluation criteria",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000005",
    task_type: "ml_t1_2",
    title: "Tennis Club: Feedback on New Online Booking System",
    prompt_text:
      "Your tennis club recently replaced its phone reservation system with a new online booking portal. While the portal is convenient, it has a few frustrating glitches. Write a formal email to the Club Manager offering balanced feedback and suggestions.",
    min_words: 120,
    sample_answer:
      "Dear Club Manager,\n\nI am writing to share constructive feedback regarding the new online court-booking portal introduced earlier this month. Overall, transitioning away from telephone reservations is a welcome improvement, as members can now view court availability instantaneously at any hour.\n\nHowever, I have noticed two recurring technical issues that affect usability. First, the calendar interface fails to display evening slots accurately on mobile browsers, often forcing users to scroll horizontally. Second, members do not receive an automated email confirmation after cancelling a booking, which creates uncertainty about whether cancellation fees have been avoided.\n\nUpdating the mobile layout and enabling instant confirmation emails would make the platform far more reliable. Thank you for continually modernizing our club services, and I hope these observations prove helpful to your technical team.\n\nYours faithfully,\nSardor Abdullaev",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Balanced structure: praise for the initiative followed by specific critiques",
        "Clear, actionable technical issues explained without exaggeration",
        "Courteous, collaborative closing",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000006",
    task_type: "ml_t1_2",
    title: "City Council: Streetlighting Outages Complaint",
    prompt_text:
      "Several streetlights along your residential street have been out of order for three weeks, making the area unsafe for pedestrians after dark. Write a formal letter to the Municipal Maintenance Office reporting the problem and requesting urgent repair.",
    min_words: 120,
    sample_answer:
      "Dear Municipal Maintenance Manager,\n\nI am writing to formally report a prolonged streetlighting outage along Bobur Street, between Buildings 12 and 24 in the Chilonzor district. Six consecutive lampposts on the eastern pavement have been completely non-functional for the past three weeks.\n\nBecause this stretch serves as a primary walking route from the metro station to local apartment blocks and a secondary school, the lack of illumination poses a serious safety hazard after sunset. Elderly residents and students returning from evening classes are particularly vulnerable to tripping on uneven paving or facing poor visibility near parked vehicles.\n\nAlthough an initial report was logged via the municipal hotline ten days ago, no repair crew has attended the site. I kindly request that an electrical team be dispatched urgently to restore lighting and confirm an estimated completion date.\n\nYours faithfully,\nKamola Nazarova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Exact location and duration of the infrastructure failure",
        "Clear explanation of public safety risks for vulnerable groups",
        "Firm yet polite request for urgent dispatch and confirmation",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000007",
    task_type: "ml_t1_2",
    title: "University Registrar: Request for Official Transcript",
    prompt_text:
      "You have been shortlisted for a competitive international summer internship and need an official stamped academic transcript and syllabus summary by next Friday. Write a formal email to the University Registrar's Office making this request.",
    min_words: 120,
    sample_answer:
      "Dear Registrar’s Office,\n\nI am a third-year Economics student (Student ID: 2024-0842), and I am writing to request an official English-language academic transcript along with brief course descriptions for my completed core modules. I have recently been shortlisted for an international summer internship, and the host organization requires these verified documents by Friday, 15 May.\n\nPlease confirm whether both an electronic PDF copy bearing the university seal and a stamped physical copy can be issued within five working days. If there is an administrative processing fee, I would be happy to settle it at the finance desk immediately upon confirmation.\n\nI appreciate your assistance in meeting this tight deadline and remain available should you require any additional details from my student file.\n\nYours faithfully,\nBekzod Sharipov",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Essential identifying details (year, major, student ID)",
        "Clear specification of document format, language, and deadline",
        "Proactive willingness to pay any applicable fee",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000008",
    task_type: "ml_t1_2",
    title: "HR Department: Conference Training Funding Request",
    prompt_text:
      "An annual regional conference in your field is taking place next month, and you would like your employer to cover the registration fee under the company's professional development budget. Write a formal email to your HR Manager explaining the value of attending.",
    min_words: 120,
    sample_answer:
      "Dear HR Manager,\n\nI am writing to formally request sponsorship from our annual professional development budget to attend the Central Asia Data Analytics Summit on 18–19 June. The registration fee for the two-day pass is 280 USD, and my line manager has already confirmed that my project deadlines can be accommodated.\n\nThe summit features practical workshops on automated reporting and predictive modeling—skills directly relevant to our upcoming client-dashboard upgrade. Attending these sessions would enable me to introduce more efficient workflows and reduce manual data-cleaning hours across our department. Furthermore, I would be pleased to prepare a concise summary presentation for my colleagues upon returning so the wider team benefits from the insights.\n\nThank you for considering this request. Please let me know if you require the official conference brochure or invoice.\n\nYours sincerely,\nNilufar Akhmedova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear cost, dates, and prior line-manager approval mentioned",
        "Direct link between conference topics and company goals",
        "Offer to share knowledge with the wider team afterward",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000009",
    task_type: "ml_t1_2",
    title: "Cultural Center: Youth Art Exhibition Proposal",
    prompt_text:
      "Your local Cultural Center has an unused ground-floor gallery corridor. Write a formal letter to the Center Director proposing a monthly youth art and photography exhibition to showcase local talent.",
    min_words: 120,
    sample_answer:
      "Dear Director,\n\nI am writing on behalf of a collective of local art and photography students to propose hosting a monthly youth exhibition in the Cultural Center’s currently vacant ground-floor corridor. Transforming this accessible space into a rotating showcase would bring fresh energy to the building while supporting emerging regional artists.\n\nUnder our proposal, a different theme—such as urban architecture or traditional crafts—would be curated each month, with participating students responsible for framing, installation, and promotional flyers. Because all works would be mounted using existing picture rails, there would be no structural alterations or additional cost to the Center. In return, the exhibition would attract younger visitors and families to your weekend workshops.\n\nWe would be delighted to meet with you next week to present sample portfolios and discuss scheduling. Thank you for considering this community initiative.\n\nYours faithfully,\nMalika Saidova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear, mutually beneficial proposal for an underused space",
        "Practical logistics showing zero cost or damage risk",
        "Polite invitation to a follow-up meeting with samples",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000010",
    task_type: "ml_t1_2",
    title: "Public Transport Authority: Bus Route 14 Complaint",
    prompt_text:
      "Bus Route 14 has been consistently delayed and severely overcrowded during morning peak hours over the past month. Write a formal complaint to the City Public Transport Authority describing the problem and suggesting a solution.",
    min_words: 120,
    sample_answer:
      "Dear Customer Relations Manager,\n\nI am writing to lodge a formal complaint regarding the reliability and capacity of Bus Route 14 during morning peak hours between 7:30 a.m. and 9:00 a.m. Over the past four weeks, scheduled departures from the Yunusobod terminal have frequently arrived twenty to twenty-five minutes late.\n\nConsequently, buses become dangerously overcrowded within the first three stops, forcing commuters—including schoolchildren and elderly passengers—to wait through multiple passing vehicles before boarding. While I recognize that city traffic contributes to delays, the current twenty-minute interval between buses is clearly insufficient for morning demand.\n\nAdding two extra express buses during the 7:30–9:00 a.m. window or adjusting dispatch intervals to ten minutes would dramatically improve service quality. I trust the Authority will review the route data promptly and take corrective measures.\n\nYours faithfully,\nOtabek Mirzayev",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Objective tone with specific times, route number, and delay figures",
        "Clear impact on daily passengers",
        "Realistic, constructive scheduling recommendations",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000011",
    task_type: "ml_t1_2",
    title: "University Housing: Dormitory Quiet Hours Request",
    prompt_text:
      "Students in Dormitory Block B have been struggling to sleep and study because quiet hours after 11:00 p.m. are rarely enforced. Write a formal email to the University Housing Office requesting better enforcement and designated quiet zones.",
    min_words: 120,
    sample_answer:
      "Dear University Housing Office,\n\nI am a resident of Dormitory Block B (Room 314) writing to request stricter enforcement of the official quiet-hours policy after 11:00 p.m. Although dormitory regulations clearly prohibit loud music and corridor gatherings late at night, these rules are currently disregarded on the third floor.\n\nRepeated noise disturbances until 2:00 a.m. have severely disrupted residents’ sleep and academic focus, particularly for students with 8:00 a.m. laboratory classes. While we value the vibrant social atmosphere of campus life, basic rest is essential for academic performance.\n\nI respectfully suggest that resident advisors conduct brief nightly checks on each floor and that the fourth-floor lounge be designated as an all-hours quiet study zone. Clearer reminders posted in common areas would also help. Thank you for addressing this matter promptly.\n\nYours sincerely,\nZarina Alimova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Respectful, measured tone without personal accusations",
        "Specific reference to existing policy and affected schedule",
        "Practical, low-conflict solutions (advisor checks + study zone)",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000012",
    task_type: "ml_t1_2",
    title: "Aquatics Club: Beginner Swimming Clinics Proposal",
    prompt_text:
      "Your local Aquatics Club offers advanced lap-swimming sessions and children's lessons, but no structured classes for adult beginners. Write a formal email to the Club Manager proposing weekend beginner clinics for adults.",
    min_words: 120,
    sample_answer:
      "Dear Club Manager,\n\nI am writing to propose the introduction of structured weekend swimming clinics specifically designed for adult beginners. At present, your timetable caters well to experienced lap swimmers and young children, yet adults seeking to learn proper breathing and stroke technique have no dedicated group option.\n\nIn conversations with several fellow gym members, it is clear that strong demand exists for a supportive, small-group course on Saturday or Sunday mornings. Dedicating a single lane for one hour per weekend would not disrupt regular lap swimmers, while generating steady additional revenue through six-week course enrollments.\n\nI would be grateful if you could consider trialing an introductory cohort next month. Please let me know if a member interest survey would be helpful in gauging exact numbers.\n\nYours faithfully,\nRustam Kholmatov",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Identification of a clear gap in current programming",
        "Commercial and community rationale (demand + revenue)",
        "Minimal disruption to existing members and offer to help",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000013",
    task_type: "ml_t1_2",
    title: "City Parks Department: Accessibility & Seating Feedback",
    prompt_text:
      "Central Park was recently renovated with attractive flowerbeds and walking paths, but visitors with mobility challenges and elderly residents have noticed a lack of shaded benches and step-free ramps. Write a formal letter to the City Parks Department giving feedback.",
    min_words: 120,
    sample_answer:
      "Dear Parks Department Director,\n\nI am writing to commend your team on the recent landscaping renovations in Central Park, which have made the gardens far more inviting for the community. However, during several recent visits with my elderly relatives, I observed two accessibility gaps that limit how comfortably everyone can enjoy the space.\n\nFirst, the newly paved southern promenade stretches nearly four hundred meters without a single shaded bench, leaving older visitors nowhere to rest during warm afternoons. Second, the northern entrance still relies on three steep stone steps without an adjacent ramp, making access difficult for wheelchair users and parents with strollers.\n\nInstalling wooden benches under existing trees and adding a gentle, handrail-equipped ramp at the northern gate would make the park genuinely inclusive. Thank you for your dedication to our city’s green spaces.\n\nYours sincerely,\nUmida Ismoilova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Appreciative opening acknowledging recent improvements",
        "Specific, measurable accessibility gaps",
        "Clear, inclusive recommendations",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000014",
    task_type: "ml_t1_2",
    title: "HR Department: Onboarding Process Feedback",
    prompt_text:
      "You recently joined a company and completed its two-week onboarding program. HR has invited new hires to share honest feedback. Write a formal email to the HR Specialist highlighting what worked well and what could be improved.",
    min_words: 120,
    sample_answer:
      "Dear HR Specialist,\n\nThank you for inviting new employees to share feedback on the recent onboarding program. Overall, I found the welcome orientation and the buddy system exceptionally helpful; being paired with an experienced colleague made navigating internal tools far less daunting during my first week.\n\nThat said, there are two areas where the process could be streamlined. First, receiving IT login credentials only on day three delayed access to essential project folders, leaving several new hires idle. Second, the compliance training modules would be much easier to digest if spread across two weeks rather than scheduled back-to-back on the second afternoon.\n\nIssuing software access prior to day one and spacing out mandatory trainings would significantly enhance future cohorts’ productivity. Thank you again for a warm welcome to the company.\n\nYours sincerely,\nDiyorbek Ergashev",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Constructive, professional tone suitable for a new employee",
        "Specific praise (buddy system) paired with concrete friction points",
        "Actionable suggestions for future cohorts",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000015",
    task_type: "ml_t1_2",
    title: "University IT Services: Lecture Hall Wi-Fi Complaint",
    prompt_text:
      "For the past two weeks, the wireless internet in Main Building Lecture Halls 1–4 has repeatedly dropped during classes, disrupting online quizzes and digital note-taking. Write a formal email to University IT Services reporting the issue.",
    min_words: 120,
    sample_answer:
      "Dear IT Services Team,\n\nI am writing to report persistent wireless network instability in Main Building Lecture Halls 1 through 4 over the past two weeks. Whenever more than forty students connect simultaneously during morning lectures, the campus Wi-Fi signal drops repeatedly or fails to load basic academic portals.\n\nThis disruption has become particularly problematic because several lecturers now conduct timed in-class quizzes and live polls through the university learning platform. Yesterday morning, nearly half of my Economics cohort lost connection mid-assessment, causing unnecessary stress and lost teaching time.\n\nCould your network engineers inspect the access points in that wing and check whether bandwidth allocation can be increased during peak lecture hours? Please let us know if temporary wired connections or alternative networks are available in the meantime. Thank you for your prompt attention.\n\nYours faithfully,\nGulnora Khamidova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear technical symptom (drops under high concurrent load)",
        "Concrete academic impact on assessments",
        "Specific request for inspection and interim workaround",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000016",
    task_type: "ml_t1_2",
    title: "Waste Management: Request for Recycling Bins",
    prompt_text:
      "Your apartment complex currently has only general waste dumpsters, meaning recyclable plastic, paper, and glass end up in the same bin. Write a formal letter to the Municipal Waste Management Office requesting separated recycling containers.",
    min_words: 120,
    sample_answer:
      "Dear Municipal Waste Management Office,\n\nI am writing on behalf of residents in the Mirzo Ulugbek Residential Complex (Block 7) to request the installation of color-coded recycling containers alongside our existing general waste dumpsters. At present, households have no local facility for separating plastic, paper, and glass, forcing recyclable materials into standard landfill bins.\n\nOver forty families in our courtyard have expressed strong willingness to sort their household waste if dedicated bins and regular collection schedules are provided. Introducing separated containers would not only reduce overall landfill volume but also keep the courtyard cleaner by preventing overflowing general bins.\n\nWe have already identified a paved, accessible corner next to the current waste enclosure that could accommodate three recycling units. Please let us know the procedure and timeline for submitting a formal resident petition if required.\n\nYours faithfully,\nShohruh Pulatov",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear community backing and specific block location",
        "Environmental and practical cleanliness benefits",
        "Proactive site identification and inquiry about next steps",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000017",
    task_type: "ml_t1_2",
    title: "Community Center: Coding Bootcamp Hall Request",
    prompt_text:
      "You and a group of university volunteers want to run a free weekend web-design bootcamp for local teenagers. Write a formal email to the Community Center Manager requesting permission to reserve the main seminar room.",
    min_words: 120,
    sample_answer:
      "Dear Community Center Manager,\n\nI am writing to request permission to reserve Seminar Room A at your center for four consecutive Saturday mornings next month, from 10:00 a.m. to 1:00 p.m. Together with three fellow Computer Science undergraduates, I am organizing a free introductory web-design bootcamp for local teenagers aged fourteen to seventeen.\n\nOur goal is to equip neighborhood youth with practical digital skills in a safe, supportive environment. Participants will bring their own laptops or share six loaner devices provided by our university club, so we would only require access to tables, chairs, a projector, and standard power outlets. All volunteers will ensure the room is left spotless after each session.\n\nIf you are open to hosting this community initiative, I would be happy to provide a detailed syllabus and volunteer contact list. Thank you for considering our request.\n\nYours sincerely,\nFeruza Mamatova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Exact dates, hours, and room requested",
        "Clear community benefit and target audience",
        "Reassurance on equipment needs and room upkeep",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000018",
    task_type: "ml_t1_2",
    title: "University Career Center: Alumni Mentorship Proposal",
    prompt_text:
      "Many graduating students feel unprepared for technical and behavioral job interviews. Write a formal email to the University Career Center Director proposing an alumni mentorship and mock-interview series.",
    min_words: 120,
    sample_answer:
      "Dear Career Center Director,\n\nI am writing to propose launching an Alumni Mentorship and Mock-Interview Series ahead of the spring graduate recruitment season. While our Career Center’s CV workshops are highly informative, many final-year students still lack realistic practice in handling live behavioral and technical interview questions.\n\nInviting recent graduates working in finance, engineering, and education to conduct thirty-minute virtual mock interviews once a month would bridge this gap effectively. Because sessions could run online via video call, alumni based abroad or in other cities could participate without travel costs, and students would receive candid, industry-specific feedback.\n\nAs president of the Economics Student Society, I would gladly help coordinate student sign-ups and match candidates by field. I would welcome the chance to discuss this idea with your team soon.\n\nYours sincerely,\nSanjar Olimov",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear identification of student preparation gap",
        "Cost-free, scalable virtual format involving alumni",
        "Offer of student-society administrative support",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000019",
    task_type: "ml_t1_2",
    title: "Fitness Club: Temporary Membership Freeze Request",
    prompt_text:
      "You recently suffered a minor knee injury and your doctor advised you to avoid gym workouts for two months. Write a formal email to your Fitness Club Director requesting a temporary freeze on your annual membership.",
    min_words: 120,
    sample_answer:
      "Dear Fitness Club Director,\n\nI am writing to request a temporary two-month freeze on my annual gym membership (Membership ID: FC-4829), effective from 1 June to 31 July. Unfortunately, I sustained a minor knee ligament sprain last week, and my physician has advised me to refrain from high-impact exercise and weight training until full recovery.\n\nUnder Section 4 of your membership agreement, medical freezes are permitted upon submission of supporting documentation. Accordingly, I have attached a signed medical certificate from my orthopedic clinic confirming the recommended rest period. I thoroughly enjoy training at your facility and intend to resume my regular schedule as soon as I am medically cleared.\n\nCould you please confirm in writing once the pause has been applied to my billing cycle? Thank you very much for your understanding and assistance.\n\nYours faithfully,\nNigora Rasulova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear membership ID, dates, and medical reason",
        "Reference to club policy and attached documentation",
        "Polite request for written billing confirmation",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000020",
    task_type: "ml_t1_2",
    title: "Traffic Office: School Crosswalk Proposal",
    prompt_text:
      "Parents and students crossing the street outside Primary School No. 42 currently face fast-moving traffic with no zebra crossing or traffic signs. Write a formal letter to the City Traffic Safety Office proposing a pedestrian crosswalk.",
    min_words: 120,
    sample_answer:
      "Dear Traffic Safety Office Director,\n\nI am writing as a concerned parent to urge the installation of a clearly marked pedestrian crosswalk and warning signage directly outside Primary School No. 42 on Navruz Avenue. Every weekday morning between 7:45 a.m. and 8:30 a.m., dozens of young children must cross this four-lane road without any designated crossing point.\n\nBecause vehicles frequently exceed the urban speed limit along this straight stretch, families face considerable danger even when crossing in groups. Painting a high-visibility zebra crossing, accompanied by flashing school-zone signs and speed humps, would compel drivers to slow down and greatly reduce accident risks.\n\nGiven the daily volume of young pedestrians, I respectfully request that your engineering team prioritize an on-site safety inspection this month. Thank you for your commitment to protecting schoolchildren in our district.\n\nYours faithfully,\nAsal Toshmatova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Specific school location and peak hazard hours",
        "Concrete engineering measures (zebra crossing, signs, speed humps)",
        "Urgent yet respectful call for an on-site inspection",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000021",
    task_type: "ml_t1_2",
    title: "HR Department: Overtime Policy Clarification Complaint",
    prompt_text:
      "Staff in your regional branch have worked extra weekend hours during a busy quarterly audit, but there has been no clear communication on overtime pay or time off in lieu. Write a formal email to the HR Department raising this concern.",
    min_words: 120,
    sample_answer:
      "Dear HR Department,\n\nI am writing to seek formal clarification—and express concern—regarding the handling of overtime compensation for staff in our Samarkand regional branch. During the recent quarterly audit, several team members, myself included, worked an additional twelve to fifteen hours across two consecutive weekends to meet corporate deadlines.\n\nDespite submitting our timesheets promptly, we have received neither overtime pay nor written confirmation of compensatory time off in lieu. Moreover, local supervisors appear uncertain about whether regional staff follow the same overtime guidelines outlined in the headquarters employee handbook.\n\nTransparent communication on this matter is vital for maintaining team morale and trust. Could HR please review our branch’s April timesheets and circulate a clear, written policy on how approved weekend hours will be compensated? Thank you for your prompt attention to this issue.\n\nYours sincerely,\nTemur Kadirov",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Diplomatic, professional tone on a sensitive pay issue",
        "Factual account of hours worked and policy ambiguity",
        "Clear request for review and written policy clarification",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000022",
    task_type: "ml_t1_2",
    title: "University Cafeteria: Meal Variety & Allergen Feedback",
    prompt_text:
      "The university cafeteria offers good prices, but students with food allergies or vegetarian diets have very few labeled options. Write a formal email to the Cafeteria Management Team giving constructive feedback.",
    min_words: 120,
    sample_answer:
      "Dear Cafeteria Management Team,\n\nI am writing to share constructive feedback on the current menu offerings at the central campus canteen. While students greatly appreciate the affordable pricing and generous portions, those with dietary restrictions face considerable difficulty finding suitable daily meals.\n\nAt present, hot main courses rarely include a dedicated vegetarian protein option beyond plain side salads, and dishes containing nuts, dairy, or gluten are not clearly labeled at the serving counter. Consequently, students with allergies must either question busy kitchen staff during rush hour or skip lunch altogether.\n\nAdding one rotating plant-based hot dish each day and placing simple allergen-icon cards beside every tray would make the canteen far more inclusive without increasing overhead costs. Thank you for considering these practical improvements for our campus community.\n\nYours sincerely,\nSaida Juraeva",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Balanced opening acknowledging affordability and quality",
        "Clear explanation of safety and dietary challenges",
        "Simple, low-cost solutions (one rotating dish + allergen cards)",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000023",
    task_type: "ml_t1_2",
    title: "Language Academy: Request to Transfer Cohort",
    prompt_text:
      "You are enrolled in an afternoon C1 English preparation course, but a new part-time job clashes with your class times. Write a formal email to the Language Academy Director requesting a transfer to the evening cohort.",
    min_words: 120,
    sample_answer:
      "Dear Academy Director,\n\nI am currently enrolled in the Tuesday/Thursday 2:00 p.m. C1 Exam Preparation group (Cohort C1-B), and I am writing to request a transfer to the 6:30 p.m. evening cohort starting next week. Earlier this week, I accepted a part-time office internship whose shifts run until 5:30 p.m., creating an unavoidable scheduling conflict.\n\nI am eager to continue my studies at your academy, as I have found the curriculum and instructor feedback invaluable in preparing for my upcoming examination. Having checked the academy portal, I understand that both groups follow the exact same syllabus and are currently on Unit 5.\n\nIf a seat is available in the evening class, I would be very grateful for your approval to switch without interrupting my progress. Thank you for your time and flexibility.\n\nYours sincerely,\nDildora Khodjaeva",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Specific current and target cohort details",
        "Valid, clearly explained scheduling reason",
        "Reassurance of syllabus alignment for a smooth transition",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000024",
    task_type: "ml_t1_2",
    title: "Utilities Office: Morning Water Pressure Complaint",
    prompt_text:
      "For the past ten days, residents on the upper floors of your apartment building have experienced severe drops in water pressure every morning without any prior notice. Write a formal letter to the Municipal Water & Utilities Office.",
    min_words: 120,
    sample_answer:
      "Dear Customer Service Manager,\n\nI am writing to report recurring drops in cold-water pressure affecting apartments on the fifth through ninth floors of Building 18, Mustaqillik Street. Over the past ten days, water flow has slowed to a trickle every morning between 6:30 a.m. and 9:30 a.m., without any prior maintenance announcement.\n\nThis disruption makes basic household routines—such as showering, cooking, and running washing machines—nearly impossible before work and school. Because ground-floor residents report normal pressure, the issue appears to stem from either the neighborhood booster pump or a partially closed main valve.\n\nI kindly ask that your technical crew inspect the local supply line promptly and notify residents via SMS or building notices if scheduled maintenance is planned. I look forward to your swift response and resolution.\n\nYours faithfully,\nRano Vakhidova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Precise building address, affected floors, and time window",
        "Logical diagnostic detail comparing lower and upper floors",
        "Request for both technical repair and advance resident notices",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000025",
    task_type: "ml_t1_2",
    title: "History Museum: Bilingual Audio Guides Proposal",
    prompt_text:
      "You recently visited the Regional History Museum and noticed that most exhibit plaques lack detailed explanations for international guests and students. Write a formal letter to the Museum Director proposing QR-code bilingual audio guides.",
    min_words: 120,
    sample_answer:
      "Dear Museum Director,\n\nI recently visited the Regional History Museum with a group of visiting exchange students and was deeply impressed by the breadth of your archaeological collection. However, we noticed that many display cases contain only brief title labels, leaving visitors without the rich historical context behind key artifacts.\n\nI would like to propose introducing low-cost, QR-code-activated audio guides in Uzbek, Russian, and English across the main galleries. Rather than purchasing expensive handheld devices, visitors could simply scan wall plaques with their own smartphones to hear concise two-minute narratives recorded by your curators or university history volunteers.\n\nThis modern approach would significantly deepen engagement for both school groups and international tourists at minimal expense. I would be delighted to connect your team with our university’s media club if you wish to explore a pilot gallery.\n\nYours sincerely,\nJavohir Sultanov",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Complimentary opening paired with a clear visitor need",
        "Cost-effective smartphone QR solution avoiding hardware expense",
        "Offer of university volunteer collaboration",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000026",
    task_type: "ml_t1_2",
    title: "University Sports Complex: Badminton Equipment Request",
    prompt_text:
      "The campus badminton hall is heavily used by students, but most of the loaner rackets are warped and two court nets are torn. Write a formal email to the Sports Complex Coordinator requesting equipment replacement.",
    min_words: 120,
    sample_answer:
      "Dear Sports Complex Coordinator,\n\nI am writing on behalf of regular student players to request the replacement of worn-out badminton equipment in Hall 2. Badminton remains one of the most popular evening activities on campus, with all four courts fully booked nearly every weekday.\n\nUnfortunately, the condition of the shared gear has deteriorated significantly this semester. More than half of the loaner rackets have loose strings or bent frames, and the nets on Courts 1 and 3 are torn at the center, making fair scoring difficult during intramural matches. Upgrading these items would immediately improve safety and match quality for dozens of students.\n\nWe would be very grateful if the department could allocate funds for twelve new mid-range rackets and two replacement nets before next month’s inter-faculty tournament. Thank you for supporting campus athletics.\n\nYours sincerely,\nKomiljon Azimov",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Evidence of high student demand justifying investment",
        "Specific inventory of damaged items",
        "Clear, reasonable replacement quantity and timeline",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000027",
    task_type: "ml_t1_2",
    title: "HR Department: Ergonomics & Wellness Stipend Proposal",
    prompt_text:
      "Many office staff spend eight hours a day at desks with outdated chairs and non-adjustable monitors, leading to frequent back and neck strain. Write a formal email to the HR Manager proposing a modest annual ergonomics and wellness stipend.",
    min_words: 120,
    sample_answer:
      "Dear HR Manager,\n\nI am writing to propose introducing a modest annual ergonomics and wellness stipend for full-time office staff. Over the past year, several colleagues across the finance and marketing teams have reported recurring neck and lower-back discomfort due to prolonged computer work on non-adjustable furniture.\n\nProviding an annual allowance of 150 USD per employee—reimbursable against receipts for laptop stands, ergonomic mice, lumbar cushions, or gym memberships—would offer a flexible, cost-effective solution. Investing proactively in workplace ergonomics typically reduces sick-leave absences and boosts daily concentration, delivering measurable returns for the company.\n\nIf full implementation is not feasible immediately, perhaps HR could pilot the stipend with a single department or offer an optional workstation assessment first. Thank you for considering this employee-wellbeing initiative.\n\nYours sincerely,\nShahzoda Ikramova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear link between workplace setup and staff health",
        "Accountable reimbursement structure with a realistic cap",
        "Fallback pilot option showing business awareness",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000028",
    task_type: "ml_t1_2",
    title: "City Library: Feedback on E-Book Lending Platform",
    prompt_text:
      "The City Library Network recently launched a digital e-book lending app. Write a formal email to the Digital Services Librarian sharing feedback on its strengths and recommending two key improvements.",
    min_words: 120,
    sample_answer:
      "Dear Digital Services Librarian,\n\nI am writing to commend the City Library Network on launching its new e-book lending application, which I have used extensively over the past month. Having instant access to contemporary fiction and academic reference titles from home has been a tremendous convenience for busy readers.\n\nTo make the platform even more user-friendly, I would like to suggest two enhancements. First, the search filter currently lacks an option to sort titles by language or publication year, making it tedious to locate recent releases. Second, adding a simple three-day renewal button when no other patron is on the waitlist would prevent readers from losing access mid-chapter.\n\nI hope these observations are useful as your team prepares the next software update. Thank you for expanding digital literacy resources across our city.\n\nYours sincerely,\nAnvarbek Turdiev",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Warm appreciation for the digital initiative",
        "Two concrete, well-explained UX improvements",
        "Constructive closing aligned with the library's mission",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000029",
    task_type: "ml_t1_2",
    title: "Residential Management: Unauthorized Parking Complaint",
    prompt_text:
      "Delivery vans and customers from a nearby commercial plaza have been parking in your apartment building's private resident spaces, leaving residents with nowhere to park. Write a formal complaint to the Building Management Company.",
    min_words: 120,
    sample_answer:
      "Dear Building Management Team,\n\nI am writing on behalf of residents in Building 5, Oybek Street, to complain about ongoing unauthorized parking in our private residential courtyard. Over the past month, commercial delivery vans and customers visiting the adjacent retail plaza have routinely occupied resident-designated bays throughout the day.\n\nAs a result, paying tenants returning home from work or school runs are frequently forced to park several blocks away, despite monthly maintenance fees covering courtyard upkeep and security. Furthermore, large delivery vehicles occasionally block emergency access lanes near the main entrance.\n\nInstalling a simple barrier gate operated by resident keycards—or hiring a part-time attendant to issue warning notices—would resolve this issue swiftly. Please let us know what enforcement steps your office plans to take this week.\n\nYours faithfully,\nDavronbek Khojaev",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear distinction between paying residents and external vehicles",
        "Safety concern regarding blocked emergency access",
        "Practical access-control solutions requested promptly",
      ],
    },
  },
  {
    id: "f1020000-0000-4000-8000-000000000030",
    task_type: "ml_t1_2",
    title: "International Office: Exchange Student Buddy Request",
    prompt_text:
      "Last semester, incoming exchange students struggled with local SIM cards, bank accounts, and course registration during their first week. Write a formal email to the University International Office proposing a student-buddy orientation program.",
    min_words: 120,
    sample_answer:
      "Dear International Office Coordinator,\n\nI am writing to propose establishing a volunteer Student-Buddy Orientation Program ahead of next semester’s intake of international exchange students. Feedback from last term’s visiting cohort indicated that many newcomers struggled during their first week with practical tasks such as obtaining local SIM cards, navigating public transport, and completing course registration.\n\nPairing each incoming student with a trained local undergraduate before arrival would ease their transition considerably. Buddies could greet students at the airport or dormitory, assist with initial errands, and host an informal campus tour during orientation week. This initiative would require virtually no additional university funding while fostering stronger cross-cultural friendships.\n\nAs an active member of our Language Exchange Club, I can already confirm fifteen bilingual volunteers eager to participate. I would welcome the opportunity to help organize this program.\n\nYours sincerely,\nYulduz Rahmonova",
    rubric_json: {
      cefr_target: "B2–C1",
      task_label: "Task 1.2 (Formal)",
      key_features: [
        "Clear evidence of past orientation gaps",
        "Zero-cost, high-impact buddy structure",
        "Ready pool of fifteen bilingual volunteers offered",
      ],
    },
  },
];
