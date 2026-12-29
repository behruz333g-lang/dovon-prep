-- Multilevel Writing Bank (30 Task 1.1 + 30 Task 1.2 + 30 Task 2 = 90 prompts)
INSERT INTO public.writing_prompts (
  id, exam_type, task_type, title, prompt_text,
  visual_data_json, min_words, sample_answer, rubric_json
) VALUES
('f1010000-0000-4000-8000-000000000001'::uuid, 'multilevel', 'ml_t1_1', 'Photography Club: Rescheduled Sunrise Walk', 'You are a member of your local Photography Club. You just received a notice saying the Saturday sunrise photo walk has been postponed to Sunday because of expected rain. Write an informal email to your club friend, Timur, sharing how you feel about the change and suggesting what you both could do.', NULL, 50, 'Hey Timur,

Did you see the club notice about pushing our sunrise walk to Sunday? Honestly, it’s a bit of a relief—shooting in pouring rain wouldn''t have been much fun, and the light should be way crisper after the storm clears. Are you still free on Sunday morning? If so, let’s grab a quick coffee at the corner bakery at 5:30 before meeting the others. Let me know!

Best,
Aziz', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Natural informal greeting, contractions, and conversational tone","Direct reaction to the postponed sunrise walk","Clear practical suggestion for meeting on Sunday"]}'::jsonb),
('f1010000-0000-4000-8000-000000000002'::uuid, 'multilevel', 'ml_t1_1', 'Book Club: Next Month''s Novel Pick', 'Your university Book Club posted a newsletter asking members to vote on next month''s reading list, with a new translated Uzbek classic added to the options. Write a short informal message to your classmate, Madina, saying which book you''re leaning toward and why.', NULL, 50, 'Hi Madina,

Have you checked the Book Club newsletter yet? I’m really glad they added that newly translated classic to the poll—I’ve been meaning to read it for ages, and discussing it together would be brilliant. The sci-fi thriller looks decent too, though it feels a bit heavy for midterms week. Which one are you voting for? Let’s team up and get everyone else on board!

Cheers,
Laylo', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Friendly, peer-to-peer register with idiomatic phrasing","Clear preference expressed with brief justification","Engaging closing question inviting a reply"]}'::jsonb),
('f1010000-0000-4000-8000-000000000003'::uuid, 'multilevel', 'ml_t1_1', 'Cycling Club: New Foothills Route', 'Your weekend Cycling Club announced a brand-new 40 km route through the foothills instead of the usual flat canal path. Write an informal email to your cycling buddy, Sardor, giving your opinion on the new route and asking about his plans.', NULL, 50, 'Hey Sardor,

Just saw the club update about switching to the 40 km foothills route this Saturday. To be honest, I’m thrilled—the canal path was getting pretty monotonous, and those climbs will be a great test for our legs. Just make sure you check your brakes beforehand! Are you up for it, or would you rather stick to a shorter spin? Text me tonight.

See you,
Bekzod', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Enthusiastic informal tone suitable for a hobby partner","Evaluation of the new route compared to the old one","Practical tip and direct question about attendance"]}'::jsonb),
('f1010000-0000-4000-8000-000000000004'::uuid, 'multilevel', 'ml_t1_1', 'Coding Club: Peer-Mentoring Workshop', 'The Campus Coding Club sent a notice looking for second-year students to volunteer as peer mentors for Saturday''s Python workshop for beginners. Write an informal message to your classmate, Jasur, telling him what you think and suggesting you sign up together.', NULL, 50, 'Hey Jasur,

Did you catch the Coding Club’s call for Python mentors this Saturday? I reckon we should both put our names down. Explaining loops and functions to beginners actually sharpens our own basics, plus it’ll look solid on our CVs. We could split the morning session and grab lunch afterwards. What do you say—fancy signing up together before spots fill up?

Talk soon,
Kamola', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Colloquial expressions (''catch'', ''reckon'', ''put our names down'')","Persuasive reasons for volunteering together","Clear call to action before the deadline"]}'::jsonb),
('f1010000-0000-4000-8000-000000000005'::uuid, 'multilevel', 'ml_t1_1', 'Hiking Club: Carpooling & Gear for Chimgan', 'Your Hiking Club posted a reminder about next weekend''s day trip to Chimgan, asking members to coordinate carpooling and spare trekking poles. Write an informal email to your club friend, Dilnoza, about transport and gear.', NULL, 50, 'Hi Dilnoza,

I’m super excited about the Chimgan hike next weekend! My older brother offered to drop us at the trailhead if we chip in for fuel, so we’ve got two spare seats in his car. Also, I have an extra pair of trekking poles if you still need some—those steep gravel paths can be tricky. Let me know by Thursday so I can pack them.

Warmly,
Nilufar', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Warm, helpful tone appropriate for a close club friend","Clear offer regarding both carpooling and spare gear","Specific deadline to confirm arrangements"]}'::jsonb),
('f1010000-0000-4000-8000-000000000006'::uuid, 'multilevel', 'ml_t1_1', 'Culinary Club: Street Food Potluck', 'Your Cooking & Culinary Club newsletter announced a ''Global Street Food'' potluck night next Friday and asked members to avoid bringing duplicate dishes. Write an informal message to your neighbor and clubmate, Farrukh, to coordinate what you''re each making.', NULL, 50, 'Hey Farrukh,

Are you going to Friday’s street food potluck? I’m planning to whip up a batch of crispy vegetable samosas with mint chutney, so I wanted to make sure we don’t accidentally bring the same thing. Knowing you, those spicy tacos you made last month would be an instant hit! Let me know what you decide—I can lend you my big serving tray if needed.

Cheers,
Malika', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Friendly neighborly tone with natural food vocabulary","Clear statement of own dish to prevent duplication","Helpful offer and encouraging suggestion"]}'::jsonb),
('f1010000-0000-4000-8000-000000000007'::uuid, 'multilevel', 'ml_t1_1', 'Film Society: Outdoor Courtyard Screening', 'The Film Society sent out a notice that Friday''s movie night will move outdoors to the university courtyard, and attendees should bring blankets. Write an informal email to your friend, Otabek, sharing your thoughts and planning where to meet.', NULL, 50, 'Hi Otabek,

An outdoor screening in the courtyard sounds like such a vibe! I’m really glad the Film Society finally pulled this off before it gets too chilly. I’ll bring a couple of thick fleece blankets and a thermos of hot tea so we don’t freeze halfway through. Shall we meet by the main fountain around 7:15 to grab decent seats near the front?

See you Friday,
Diyor', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Relaxed student register with natural contractions","Positive reaction to the outdoor venue change","Concrete plan for blankets, snacks, and meeting time"]}'::jsonb),
('f1010000-0000-4000-8000-000000000008'::uuid, 'multilevel', 'ml_t1_1', 'Chess Club: Friday Knockout Tournament', 'Your Chess & Board Games Club posted a notice about a friendly blitz knockout tournament this Friday evening with a small entry fee for snacks. Write an informal message to your classmate, Rustam, encouraging him to join.', NULL, 50, 'Hey Rustam,

You’ve got to sign up for Friday’s blitz tournament! It’s only a tiny fee for pizza and drinks, and since it’s a friendly knockout, there’s zero pressure—even if we both crash out in round one. Honestly, you’ve been beating me all semester, so it’s high time you tested those openings against someone new. Come on, let’s register tonight!

Best,
Sherzod', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Playful, encouraging tone suited to a friend","Reassurance about the low-stakes format and fee","Lighthearted banter that motivates participation"]}'::jsonb),
('f1010000-0000-4000-8000-000000000009'::uuid, 'multilevel', 'ml_t1_1', 'Drama Group: Rehearsal Schedule Change', 'The Drama Group director sent an email moving Wednesday''s rehearsal to Thursday evening because the auditorium is booked for a guest lecture. Write an informal email to your fellow cast member, Sevara, checking if the new slot works for her.', NULL, 50, 'Hi Sevara,

Did you get the director’s email about shifting rehearsal to Thursday at 6 p.m.? It actually works out nicely for me since my Wednesday lab always runs late anyway. How about you—does Thursday clash with your violin class? If you’re free, we could run through our Act Two dialogue together beforehand so we’re completely off-book. Let me know!

Best,
Zarina', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Conversational phrasing and natural topic transitions","Clear explanation of personal availability","Thoughtful check-in and offer to rehearse lines together"]}'::jsonb),
('f1010000-0000-4000-8000-000000000010'::uuid, 'multilevel', 'ml_t1_1', 'Community Gardening: Herb Bed Planting', 'Your neighborhood Gardening Club put up a notice asking residents to bring seedlings or spare trowels for Sunday''s herb-bed planting. Write an informal message to your neighbor, Bobur, coordinating what you can each bring.', NULL, 50, 'Hi Bobur,

I saw the Gardening Club notice on the lobby board about planting the herb beds this Sunday. I’ve got plenty of basil and mint seedlings ready on my balcony, plus an extra watering can. Do you happen to have a spare pair of gardening gloves or a hand trowel I could borrow? Let’s head down together around 9 a.m. before it gets too hot.

Thanks,
Umida', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Polite yet informal neighborly tone","Specific list of items offered and needed","Practical suggestion for timing"]}'::jsonb),
('f1010000-0000-4000-8000-000000000011'::uuid, 'multilevel', 'ml_t1_1', 'Language Exchange: Speed-Chatting Evening', 'Your Language Exchange Club sent a newsletter announcing a ''speed-chatting'' evening with visiting exchange students next Tuesday. Write an informal email to your classmate, Nodira, telling her why you''re excited and suggesting you go together.', NULL, 50, 'Hey Nodira,

Have you seen the Language Exchange Club’s plan for Tuesday? A speed-chatting night with the new exchange students sounds like a brilliant way to practice speaking without feeling awkward. Five-minute rounds mean we’ll get to meet loads of people and pick up natural phrases fast. Want to walk over together right after our afternoon seminar? It’ll be fun!

Cheers,
Gulnora', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Upbeat, natural student tone","Clear explanation of why the format is appealing","Concrete meetup suggestion after class"]}'::jsonb),
('f1010000-0000-4000-8000-000000000012'::uuid, 'multilevel', 'ml_t1_1', 'Debate Society: Choosing the Match Motion', 'The Debate Society coordinator emailed members asking for topic suggestions for next month''s friendly match against a neighboring university. Write an informal message to your teammate, Alisher, pitching an idea and asking for his view.', NULL, 50, 'Hey Alisher,

I’m brainstorming topics for the Debate Society’s friendly match, and I thought a motion on banning smartphones in high schools could spark a really lively clash—there are strong arguments on both sides. Or would you prefer something tech-focused, like regulating AI in creative industries? Drop me your thoughts before tonight’s deadline so we can submit a solid pitch.

Best,
Shohruh', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Collaborative, informal teammate tone","Two concrete, debatable motion ideas","Reminder of the submission deadline"]}'::jsonb),
('f1010000-0000-4000-8000-000000000013'::uuid, 'multilevel', 'ml_t1_1', 'Eco Club: Park Clean-Up & Recycling Drive', 'Your Eco Club shared a notice about a Saturday morning clean-up at the local river park, followed by a recycling drop-off. Write an informal email to your neighbor, Shahlo, inviting her to join you and explaining what to wear.', NULL, 50, 'Hi Shahlo,

Are you free this Saturday morning? Our Eco Club is doing a two-hour clean-up along the river park starting at 8:30, and it’d be great to have you along. The club provides gloves and sacks, though I’d wear sturdy sneakers and an old jacket just in case it’s muddy. Afterward, we’re grabbing smoothies nearby—fancy joining me?

Warmly,
Feruza', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Friendly invitation with clear time and place","Helpful practical advice on clothing","Social incentive to make the event appealing"]}'::jsonb),
('f1010000-0000-4000-8000-000000000014'::uuid, 'multilevel', 'ml_t1_1', 'Acoustic Music Club: Open-Mic Night', 'The Campus Acoustic Music Club posted a flyer for an open-mic night at the student café next Thursday. Write an informal message to your friend, Sanjar, suggesting you perform a duet together.', NULL, 50, 'Hey Sanjar,

Just spotted the poster for Thursday’s open-mic night at the campus café! What do you think about dusting off that acoustic cover we jammed on last month? The crowd there is super supportive, and performing a three-minute duet would be way less nerve-racking than going solo. Let’s meet tomorrow afternoon to run through the chords if you’re game.

Cheers,
Umid', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Casual, enthusiastic musician-to-musician tone","Reassuring argument for performing as a duet","Immediate next step to practice together"]}'::jsonb),
('f1010000-0000-4000-8000-000000000015'::uuid, 'multilevel', 'ml_t1_1', 'Running Group: New 5K Pace Groups', 'Your morning Running Group sent a message saying they are splitting into three pace groups for Tuesday''s 5K run. Write an informal email to your running partner, Iroda, saying which group you''re joining and why.', NULL, 50, 'Hi Iroda,

Did you see the update about splitting into pace groups on Tuesday? I think I’ll stick with the middle 6-minute-per-kilometer group for now. I’ve been nursing a slightly tight calf all week, so pushing for a personal best probably isn’t smart. Are you aiming for the fast pack, or do you want to cruise along in the middle with me?

See you at 6:30,
Nigora', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Natural, supportive tone with fitness vocabulary","Clear choice of pace group with a sensible reason","Open question about the friend''s plan"]}'::jsonb),
('f1010000-0000-4000-8000-000000000016'::uuid, 'multilevel', 'ml_t1_1', 'Pottery Circle: Extra Kiln Session', 'Your Pottery & Crafts Circle announced an extra kiln firing session on Wednesday so members can finish pieces before the spring craft fair. Write an informal message to your club friend, Lola, about your plans for the session.', NULL, 50, 'Hey Lola,

Great news about the extra kiln session on Wednesday! I was worried my ceramic mugs wouldn’t be glazed in time for the spring fair, so this is a total lifesaver. I’m planning to drop by the studio around 4 p.m. to finish the blue trim. Will you be there too? Bring your bowls along and we can grab bubble tea afterwards!

Best,
Asal', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Expressive informal tone (''total lifesaver'')","Clear mention of personal craft project and timing","Friendly invitation to hang out afterwards"]}'::jsonb),
('f1010000-0000-4000-8000-000000000017'::uuid, 'multilevel', 'ml_t1_1', 'Astronomy Club: Stargazing Trip', 'The Astronomy Club newsletter announced a late-night stargazing trip outside the city next Friday to view a meteor shower. Write an informal email to your classmate, Jamshid, sharing your excitement and reminding him what to pack.', NULL, 50, 'Hey Jamshid,

Next Friday’s stargazing trip sounds epic—getting away from the city lights for a meteor shower doesn’t happen every day! Just a heads-up: it gets surprisingly freezing out in the hills after midnight, so definitely layer up with a warm hoodie and bring a reclining camp chair if you have one. Shall we sit together on the club bus?

Cheers,
Temur', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Energetic, informal student tone","Practical packing reminder based on weather conditions","Friendly travel arrangement question"]}'::jsonb),
('f1010000-0000-4000-8000-000000000018'::uuid, 'multilevel', 'ml_t1_1', 'Volunteering Group: Book & Coat Drive', 'Your Volunteering Group posted a notice asking for volunteers to sort donated books and winter coats this Saturday afternoon. Write an informal message to your neighbor, Barno, asking if she''d like to help out for a couple of hours.', NULL, 50, 'Hi Barno,

I’m heading over to the community hall this Saturday from 2 to 4 p.m. to help the Volunteering Group sort donated coats and children’s books. They’re a bit short-handed this week, so I wondered if you’d fancy coming along? It’s relaxed, good-natured work, and we’ll be done in two hours flat. Plus, I’ve got two bags of old novels to drop off too!

Warmly,
Saida', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Warm, low-pressure invitation","Clear time commitment and task description","Natural idiomatic phrasing (''short-handed'', ''two hours flat'')"]}'::jsonb),
('f1010000-0000-4000-8000-000000000019'::uuid, 'multilevel', 'ml_t1_1', 'Zine & Journalism Club: End-of-Term Issue', 'The Campus Journalism Club sent out a call for short reviews and illustrations for the final issue of the semester. Write an informal email to your classmate, Behzod, suggesting you both contribute something.', NULL, 50, 'Hey Behzod,

Did you see the Journalism Club’s call for pitches for the end-of-term zine? I’m thinking of writing a snappy review of the new indie bookstore downtown, and your sketches would make the layout look amazing. Why don’t you submit a couple of illustrations to go with it? The editor needs drafts by Monday, so let’s brainstorm over lunch tomorrow.

Best,
Dildora', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Complimentary, collaborative peer tone","Specific creative pairing idea (review + illustrations)","Clear mention of the Monday deadline"]}'::jsonb),
('f1010000-0000-4000-8000-000000000020'::uuid, 'multilevel', 'ml_t1_1', 'Yoga Club: Rooftop Morning Sessions', 'Your Yoga & Mindfulness Club announced that morning classes are moving from the basement studio to the rooftop terrace for the rest of spring. Write an informal message to your club friend, Munira, reacting to the news.', NULL, 50, 'Hi Munira,

Moving our morning yoga to the rooftop terrace is the best news all week! Practicing in fresh air with the morning sun instead of that stuffy basement will feel amazing. Just remember to bring sunglasses and a water bottle now that we’re outside. Are you still coming to the 7:30 class tomorrow? Save me a spot near the shade!

See you,
Rano', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Bright, upbeat informal register","Contrast between old and new venues","Friendly reminder and request to save a spot"]}'::jsonb),
('f1010000-0000-4000-8000-000000000021'::uuid, 'multilevel', 'ml_t1_1', 'Badminton Club: Extra Doubles Courts', 'The Badminton Club noticeboard says two extra courts have been booked on Thursday evenings specifically for doubles practice. Write an informal email to your classmate, Javohir, asking to pair up.', NULL, 50, 'Hey Javohir,

Good news—the Badminton Club just grabbed two extra courts on Thursdays for doubles! Since our singles footwork is decent, pairing up could be really fun, and we’d actually get to practice proper net rotations without waiting around. I’ve got spare shuttlecocks in my locker too. Are you free from 6 to 7:30 this Thursday? Let’s claim a court early!

Cheers,
Shavkat', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Sporty, enthusiastic informal tone","Clear benefit of practicing doubles together","Specific time check and equipment mention"]}'::jsonb),
('f1010000-0000-4000-8000-000000000022'::uuid, 'multilevel', 'ml_t1_1', 'Heritage Society: Old Quarter Walking Tour', 'Your History & Heritage Society emailed members about a guided walking tour through the old quarter led by a local architect this Sunday. Write an informal message to your friend, Komil, persuading him to come along.', NULL, 50, 'Hi Komil,

I know you usually sleep in on Sundays, but you shouldn’t miss this Heritage Society walking tour! A local architect is showing us hidden courtyards and restored madrasahs in the old quarter that aren’t even on regular tourist maps. It’s only two hours, and we can grab warm somsa at the bazaar right after. Come on—it’ll beat scrolling on your phone all morning!

Best,
Anvar', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Friendly, persuasive banter with a close friend","Appealing details about the exclusive tour","Fun post-event food plan as a hook"]}'::jsonb),
('f1010000-0000-4000-8000-000000000023'::uuid, 'multilevel', 'ml_t1_1', 'Maker Lab: Weekend Arduino Hackathon', 'The Robotics & Maker Lab posted a notice inviting small teams to a relaxed weekend Arduino mini-hackathon. Write an informal email to your classmate, Farhod, proposing a simple project idea.', NULL, 50, 'Hey Farhod,

Fancy teaming up for the Maker Lab’s Arduino mini-hackathon this weekend? We don’t need anything overly ambitious—I was thinking we could build an automated plant-watering sensor using spare parts from the lab. It’s super practical, and we’d actually finish it by Sunday afternoon without pulling an all-nighter. Let me know if you’re in so I can register our team!

Talk soon,
Murod', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Realistic, encouraging tone for a tech project","Clear, achievable project proposal","Reassurance about avoiding burnout"]}'::jsonb),
('f1010000-0000-4000-8000-000000000024'::uuid, 'multilevel', 'ml_t1_1', 'Coffee & Tea Group: New Roastery Visit', 'Your Coffee & Tea Tasting Group sent a notice about visiting a newly opened neighborhood roastery on Saturday afternoon instead of meeting on campus. Write an informal message to your neighbor, Shahzoda, about going together.', NULL, 50, 'Hi Shahzoda,

Did you see that our tasting group is heading to that new roastery on Navoi Street this Saturday? I walked past it yesterday and the place smells incredible—apparently they’re letting us sample three different pour-overs plus herbal teas. Since it’s only ten minutes from our building, want to walk over together around 3:15? Text me when you’re free!

Cheers,
Sabina', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Warm, conversational neighborly tone","Sensory details building excitement for the venue","Convenient meetup plan based on proximity"]}'::jsonb),
('f1010000-0000-4000-8000-000000000025'::uuid, 'multilevel', 'ml_t1_1', 'Kayaking Club: Beginner Safety Briefing', 'The Rowing & Kayaking Club posted a mandatory safety briefing for beginners this Wednesday before anyone can take boats out on the lake. Write an informal email to your friend, Islom, reminding him not to miss it.', NULL, 50, 'Hey Islom,

Quick heads-up—don’t forget the Kayaking Club’s safety briefing this Wednesday at 5 p.m.! The coach was super clear in the notice: if you skip it, you won’t be allowed on the water at all this month. It’s only forty minutes long, and they’re pairing up boat partners right afterwards. I’ll wait for you by the boathouse gate—don’t be late!

Best,
Davron', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Direct, friendly reminder (''Quick heads-up'')","Clear consequence of missing the briefing","Supportive offer to wait at the gate"]}'::jsonb),
('f1010000-0000-4000-8000-000000000026'::uuid, 'multilevel', 'ml_t1_1', 'Calligraphy Workshop: Sharing Supplies', 'Your Calligraphy & Typography Workshop sent a reminder to bring brush pens and thick practice paper for Friday''s session. Write an informal message to your classmate, Mohira, offering to share supplies.', NULL, 50, 'Hi Mohira,

I just read Friday’s Calligraphy Workshop reminder about bringing brush pens and heavy paper. Don’t worry if you haven’t had time to hit the stationery shop yet—I bought a huge pad of practice sheets and a spare set of medium-tip pens last week. We can easily share mine during class! Just bring yourself and maybe a pencil for sketching.

See you Friday,
Guzal', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Kind, reassuring tone toward a classmate","Generous offer to share specific supplies","Light, helpful instruction on what to bring"]}'::jsonb),
('f1010000-0000-4000-8000-000000000027'::uuid, 'multilevel', 'ml_t1_1', 'Birdwatching Group: Dawn Walk at Reservoir', 'Your Birdwatching Group posted a notice about a 6 a.m. dawn walk by the reservoir this Sunday to spot migrating herons. Write an informal email to your neighbor, Ravshan, asking if he wants to join and offering a spare pair of binoculars.', NULL, 50, 'Hi Ravshan,

I know 6 a.m. on a Sunday sounds brutal, but the Birdwatching Group’s dawn walk at the reservoir is supposed to be magical right now with the migrating herons stopping over. If you’re tempted to come, I’ve got a spare pair of binoculars you’re welcome to use—no need to buy anything. Let me know by Saturday evening so we can share a cab!

Best,
Erkin', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Humorous acknowledgment of the early hour","Compelling reason to attend plus gear offer","Practical suggestion to split transport"]}'::jsonb),
('f1010000-0000-4000-8000-000000000028'::uuid, 'multilevel', 'ml_t1_1', 'Public Speaking Club: Impromptu Speech Night', 'The Public Speaking Club announced an impromptu ''two-minute mystery topic'' night next Monday with snacks provided. Write an informal message to your friend, Zilola, sharing how you feel about it and encouraging her to try.', NULL, 50, 'Hey Zilola,

Have you seen Monday’s Public Speaking Club theme? Picking random two-minute topics out of a hat sounds mildly terrifying, yet kind of hilarious too! Honestly, it’s the best way to stop overthinking before presentations, and everyone’s in the same boat. Plus, free samosas are involved. Come along with me—we’ll cheer each other on from the front row!

Cheers,
Charos', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Honest, relatable mix of nerves and humor","Encouraging perspective on skill-building","Supportive solidarity (''in the same boat'')"]}'::jsonb),
('f1010000-0000-4000-8000-000000000029'::uuid, 'multilevel', 'ml_t1_1', 'Study Group: Reserving Quiet Exam Rooms', 'Your Neighborhood Study Group coordinator posted a message asking who needs quiet study rooms booked at the community library during exam week. Write an informal email to your classmate, Ulugbek, to coordinate your study slots.', NULL, 50, 'Hey Ulugbek,

The Study Group coordinator is booking library rooms for finals week, and slots are going fast. I’m hoping to grab Room 3 from 2 to 5 p.m. on Tuesday and Thursday so we can drill past economics papers without distractions. Does that window suit your schedule? Reply ASAP so I can put both our names down before noon!

Thanks,
Jahongir', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Focused yet informal classmate tone","Specific days, times, and study goal","Urgent call to reply before booking closes"]}'::jsonb),
('f1010000-0000-4000-8000-000000000030'::uuid, 'multilevel', 'ml_t1_1', 'Folk Dance Club: Festival Routine', 'Your Cultural & Folk Dance Club sent a notice saying rehearsals for the spring festival routine start next week, and beginners are welcome. Write an informal message to your friend, Durdona, inviting her to join.', NULL, 50, 'Hi Durdona,

Remember how you said you wanted to try something active this semester? Our Folk Dance Club is starting a brand-new routine for the spring festival next Tuesday, and the instructor said total beginners are more than welcome. The music is super lively, and nobody takes themselves too seriously. Come try the first session with me—no pressure to perform if you’re busy!

Warmly,
Yulduz', '{"cefr_target":"B2–C1","task_label":"Task 1.1 (Informal)","key_features":["Personal callback to a past conversation","Welcoming, low-pressure invitation for a beginner","Positive description of the club atmosphere"]}'::jsonb),
('f1020000-0000-4000-8000-000000000001'::uuid, 'multilevel', 'ml_t1_2', 'Sports Club: Complaint About Locker Room Maintenance', 'You have been a paying member of a local fitness and sports club for over a year. Recently, several changing-room lockers have been broken and the shower facilities have not been properly maintained. Write a formal email to the Club Manager explaining the issues and requesting prompt action.', NULL, 120, 'Dear Club Manager,

I am writing to express my concern regarding the deteriorating condition of the men’s changing facilities at your branch. As a loyal member for over fourteen months, I have consistently appreciated the quality of your gym equipment; however, the locker room standards have declined noticeably in recent weeks.

Specifically, at least eight lockers in Row B have faulty electronic locks, leaving members unable to secure personal belongings safely. Furthermore, two shower cubicles have had poor drainage and lukewarm water since last Tuesday, creating an unhygienic environment during peak evening hours.

Could you please arrange for a maintenance technician to inspect and repair these fixtures as a matter of priority? Additionally, posting a temporary notice indicating which lockers are out of service would prevent unnecessary inconvenience. I look forward to your prompt response and seeing these standards restored.

Yours faithfully,
Alisher Karimov', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Formal salutation and sign-off (''Dear Club Manager'' / ''Yours faithfully'')","Specific, factual description of both locker and shower problems","Constructive, polite request for repair and interim signage"]}'::jsonb),
('f1020000-0000-4000-8000-000000000002'::uuid, 'multilevel', 'ml_t1_2', 'City Council: Proposal for Dedicated Bike Lanes', 'You commute daily along a busy central avenue where cyclists currently have to share narrow lanes with fast-moving traffic. Write a formal letter to the City Council proposing the installation of dedicated bike lanes and explaining the benefits.', NULL, 120, 'Dear Members of the City Council,

I am writing as a daily commuter to propose the introduction of dedicated bicycle lanes along Amir Temur Avenue, particularly between the central square and the university district. At present, cyclists are forced to ride alongside heavy motorized traffic, which creates hazardous conditions for both riders and drivers.

Establishing clearly marked, separated bike lanes would significantly reduce the risk of traffic collisions and encourage more residents to adopt eco-friendly commuting habits. In turn, fewer short-distance car journeys would ease morning rush-hour congestion and improve local air quality. Similar initiatives in neighboring districts have already demonstrated higher commuter satisfaction.

I respectfully urge the Council’s transport committee to conduct a feasibility assessment for this corridor during the upcoming urban planning cycle. Thank you for considering this proposal, and I would welcome any updates on your plans.

Yours sincerely,
Madina Tursunova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear statement of purpose and specific location","Well-developed arguments covering safety, congestion, and air quality","Respectful, actionable recommendation to the transport committee"]}'::jsonb),
('f1020000-0000-4000-8000-000000000003'::uuid, 'multilevel', 'ml_t1_2', 'University Library: Request to Extend Exam-Period Hours', 'Final exams are approaching, and the university library currently closes at 7:00 p.m., which leaves many students without a quiet place to study in the evening. Write a formal email to the Head Librarian requesting extended opening hours during the exam period.', NULL, 120, 'Dear Head Librarian,

I am writing on behalf of several final-year undergraduates to request a temporary extension of the Main Library’s opening hours during the upcoming examination period. Currently, the building closes at 7:00 p.m., which poses a significant challenge for students whose afternoon lectures finish at 5:30 p.m.

Many students live in shared dormitories or noisy households where focused evening revision is difficult. Extending access until 10:30 p.m. for the three weeks leading up to finals would provide an essential, quiet academic environment. To minimize staffing costs, only the main reading hall on the second floor would need to remain open, while book-borrowing desks could still close at the usual time.

We would be grateful if you could consider this modest adjustment for the benefit of the student body. Thank you for your time and continued support.

Yours sincerely,
Jasur Rakhimov', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Polite, persuasive academic register","Clear explanation of student need and scheduling conflict","Practical compromise to limit staffing and operational costs"]}'::jsonb),
('f1020000-0000-4000-8000-000000000004'::uuid, 'multilevel', 'ml_t1_2', 'HR Department: Proposal for Hybrid Work Pilot', 'Your company currently requires all administrative staff to work on-site five days a week, despite most tasks being fully digital. Write a formal email to the HR Director proposing a three-month hybrid work pilot program.', NULL, 120, 'Dear HR Director,

I am writing to propose a structured three-month pilot program for hybrid working arrangements within our administrative and operations teams. As the majority of our daily workflows rely on cloud-based platforms, allowing staff to work remotely two days per week is both technically feasible and strategically beneficial.

Research and industry benchmarks consistently show that hybrid flexibility reduces employee burnout, lowers daily commuting stress, and improves overall retention without compromising productivity. During the pilot, clear performance metrics, core collaboration hours, and mandatory on-site team days could be maintained to ensure seamless communication.

At the conclusion of the ninety-day trial, management could review output data and employee feedback before making any permanent policy decisions. I would appreciate the opportunity to discuss this proposal with you at your convenience.

Yours sincerely,
Dilnoza Yusupova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Professional corporate tone with precise business vocabulary","Balanced rationale addressing both employee wellbeing and productivity","Structured trial design with measurable evaluation criteria"]}'::jsonb),
('f1020000-0000-4000-8000-000000000005'::uuid, 'multilevel', 'ml_t1_2', 'Tennis Club: Feedback on New Online Booking System', 'Your tennis club recently replaced its phone reservation system with a new online booking portal. While the portal is convenient, it has a few frustrating glitches. Write a formal email to the Club Manager offering balanced feedback and suggestions.', NULL, 120, 'Dear Club Manager,

I am writing to share constructive feedback regarding the new online court-booking portal introduced earlier this month. Overall, transitioning away from telephone reservations is a welcome improvement, as members can now view court availability instantaneously at any hour.

However, I have noticed two recurring technical issues that affect usability. First, the calendar interface fails to display evening slots accurately on mobile browsers, often forcing users to scroll horizontally. Second, members do not receive an automated email confirmation after cancelling a booking, which creates uncertainty about whether cancellation fees have been avoided.

Updating the mobile layout and enabling instant confirmation emails would make the platform far more reliable. Thank you for continually modernizing our club services, and I hope these observations prove helpful to your technical team.

Yours faithfully,
Sardor Abdullaev', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Balanced structure: praise for the initiative followed by specific critiques","Clear, actionable technical issues explained without exaggeration","Courteous, collaborative closing"]}'::jsonb),
('f1020000-0000-4000-8000-000000000006'::uuid, 'multilevel', 'ml_t1_2', 'City Council: Streetlighting Outages Complaint', 'Several streetlights along your residential street have been out of order for three weeks, making the area unsafe for pedestrians after dark. Write a formal letter to the Municipal Maintenance Office reporting the problem and requesting urgent repair.', NULL, 120, 'Dear Municipal Maintenance Manager,

I am writing to formally report a prolonged streetlighting outage along Bobur Street, between Buildings 12 and 24 in the Chilonzor district. Six consecutive lampposts on the eastern pavement have been completely non-functional for the past three weeks.

Because this stretch serves as a primary walking route from the metro station to local apartment blocks and a secondary school, the lack of illumination poses a serious safety hazard after sunset. Elderly residents and students returning from evening classes are particularly vulnerable to tripping on uneven paving or facing poor visibility near parked vehicles.

Although an initial report was logged via the municipal hotline ten days ago, no repair crew has attended the site. I kindly request that an electrical team be dispatched urgently to restore lighting and confirm an estimated completion date.

Yours faithfully,
Kamola Nazarova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Exact location and duration of the infrastructure failure","Clear explanation of public safety risks for vulnerable groups","Firm yet polite request for urgent dispatch and confirmation"]}'::jsonb),
('f1020000-0000-4000-8000-000000000007'::uuid, 'multilevel', 'ml_t1_2', 'University Registrar: Request for Official Transcript', 'You have been shortlisted for a competitive international summer internship and need an official stamped academic transcript and syllabus summary by next Friday. Write a formal email to the University Registrar''s Office making this request.', NULL, 120, 'Dear Registrar’s Office,

I am a third-year Economics student (Student ID: 2024-0842), and I am writing to request an official English-language academic transcript along with brief course descriptions for my completed core modules. I have recently been shortlisted for an international summer internship, and the host organization requires these verified documents by Friday, 15 May.

Please confirm whether both an electronic PDF copy bearing the university seal and a stamped physical copy can be issued within five working days. If there is an administrative processing fee, I would be happy to settle it at the finance desk immediately upon confirmation.

I appreciate your assistance in meeting this tight deadline and remain available should you require any additional details from my student file.

Yours faithfully,
Bekzod Sharipov', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Essential identifying details (year, major, student ID)","Clear specification of document format, language, and deadline","Proactive willingness to pay any applicable fee"]}'::jsonb),
('f1020000-0000-4000-8000-000000000008'::uuid, 'multilevel', 'ml_t1_2', 'HR Department: Conference Training Funding Request', 'An annual regional conference in your field is taking place next month, and you would like your employer to cover the registration fee under the company''s professional development budget. Write a formal email to your HR Manager explaining the value of attending.', NULL, 120, 'Dear HR Manager,

I am writing to formally request sponsorship from our annual professional development budget to attend the Central Asia Data Analytics Summit on 18–19 June. The registration fee for the two-day pass is 280 USD, and my line manager has already confirmed that my project deadlines can be accommodated.

The summit features practical workshops on automated reporting and predictive modeling—skills directly relevant to our upcoming client-dashboard upgrade. Attending these sessions would enable me to introduce more efficient workflows and reduce manual data-cleaning hours across our department. Furthermore, I would be pleased to prepare a concise summary presentation for my colleagues upon returning so the wider team benefits from the insights.

Thank you for considering this request. Please let me know if you require the official conference brochure or invoice.

Yours sincerely,
Nilufar Akhmedova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear cost, dates, and prior line-manager approval mentioned","Direct link between conference topics and company goals","Offer to share knowledge with the wider team afterward"]}'::jsonb),
('f1020000-0000-4000-8000-000000000009'::uuid, 'multilevel', 'ml_t1_2', 'Cultural Center: Youth Art Exhibition Proposal', 'Your local Cultural Center has an unused ground-floor gallery corridor. Write a formal letter to the Center Director proposing a monthly youth art and photography exhibition to showcase local talent.', NULL, 120, 'Dear Director,

I am writing on behalf of a collective of local art and photography students to propose hosting a monthly youth exhibition in the Cultural Center’s currently vacant ground-floor corridor. Transforming this accessible space into a rotating showcase would bring fresh energy to the building while supporting emerging regional artists.

Under our proposal, a different theme—such as urban architecture or traditional crafts—would be curated each month, with participating students responsible for framing, installation, and promotional flyers. Because all works would be mounted using existing picture rails, there would be no structural alterations or additional cost to the Center. In return, the exhibition would attract younger visitors and families to your weekend workshops.

We would be delighted to meet with you next week to present sample portfolios and discuss scheduling. Thank you for considering this community initiative.

Yours faithfully,
Malika Saidova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear, mutually beneficial proposal for an underused space","Practical logistics showing zero cost or damage risk","Polite invitation to a follow-up meeting with samples"]}'::jsonb),
('f1020000-0000-4000-8000-000000000010'::uuid, 'multilevel', 'ml_t1_2', 'Public Transport Authority: Bus Route 14 Complaint', 'Bus Route 14 has been consistently delayed and severely overcrowded during morning peak hours over the past month. Write a formal complaint to the City Public Transport Authority describing the problem and suggesting a solution.', NULL, 120, 'Dear Customer Relations Manager,

I am writing to lodge a formal complaint regarding the reliability and capacity of Bus Route 14 during morning peak hours between 7:30 a.m. and 9:00 a.m. Over the past four weeks, scheduled departures from the Yunusobod terminal have frequently arrived twenty to twenty-five minutes late.

Consequently, buses become dangerously overcrowded within the first three stops, forcing commuters—including schoolchildren and elderly passengers—to wait through multiple passing vehicles before boarding. While I recognize that city traffic contributes to delays, the current twenty-minute interval between buses is clearly insufficient for morning demand.

Adding two extra express buses during the 7:30–9:00 a.m. window or adjusting dispatch intervals to ten minutes would dramatically improve service quality. I trust the Authority will review the route data promptly and take corrective measures.

Yours faithfully,
Otabek Mirzayev', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Objective tone with specific times, route number, and delay figures","Clear impact on daily passengers","Realistic, constructive scheduling recommendations"]}'::jsonb),
('f1020000-0000-4000-8000-000000000011'::uuid, 'multilevel', 'ml_t1_2', 'University Housing: Dormitory Quiet Hours Request', 'Students in Dormitory Block B have been struggling to sleep and study because quiet hours after 11:00 p.m. are rarely enforced. Write a formal email to the University Housing Office requesting better enforcement and designated quiet zones.', NULL, 120, 'Dear University Housing Office,

I am a resident of Dormitory Block B (Room 314) writing to request stricter enforcement of the official quiet-hours policy after 11:00 p.m. Although dormitory regulations clearly prohibit loud music and corridor gatherings late at night, these rules are currently disregarded on the third floor.

Repeated noise disturbances until 2:00 a.m. have severely disrupted residents’ sleep and academic focus, particularly for students with 8:00 a.m. laboratory classes. While we value the vibrant social atmosphere of campus life, basic rest is essential for academic performance.

I respectfully suggest that resident advisors conduct brief nightly checks on each floor and that the fourth-floor lounge be designated as an all-hours quiet study zone. Clearer reminders posted in common areas would also help. Thank you for addressing this matter promptly.

Yours sincerely,
Zarina Alimova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Respectful, measured tone without personal accusations","Specific reference to existing policy and affected schedule","Practical, low-conflict solutions (advisor checks + study zone)"]}'::jsonb),
('f1020000-0000-4000-8000-000000000012'::uuid, 'multilevel', 'ml_t1_2', 'Aquatics Club: Beginner Swimming Clinics Proposal', 'Your local Aquatics Club offers advanced lap-swimming sessions and children''s lessons, but no structured classes for adult beginners. Write a formal email to the Club Manager proposing weekend beginner clinics for adults.', NULL, 120, 'Dear Club Manager,

I am writing to propose the introduction of structured weekend swimming clinics specifically designed for adult beginners. At present, your timetable caters well to experienced lap swimmers and young children, yet adults seeking to learn proper breathing and stroke technique have no dedicated group option.

In conversations with several fellow gym members, it is clear that strong demand exists for a supportive, small-group course on Saturday or Sunday mornings. Dedicating a single lane for one hour per weekend would not disrupt regular lap swimmers, while generating steady additional revenue through six-week course enrollments.

I would be grateful if you could consider trialing an introductory cohort next month. Please let me know if a member interest survey would be helpful in gauging exact numbers.

Yours faithfully,
Rustam Kholmatov', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Identification of a clear gap in current programming","Commercial and community rationale (demand + revenue)","Minimal disruption to existing members and offer to help"]}'::jsonb),
('f1020000-0000-4000-8000-000000000013'::uuid, 'multilevel', 'ml_t1_2', 'City Parks Department: Accessibility & Seating Feedback', 'Central Park was recently renovated with attractive flowerbeds and walking paths, but visitors with mobility challenges and elderly residents have noticed a lack of shaded benches and step-free ramps. Write a formal letter to the City Parks Department giving feedback.', NULL, 120, 'Dear Parks Department Director,

I am writing to commend your team on the recent landscaping renovations in Central Park, which have made the gardens far more inviting for the community. However, during several recent visits with my elderly relatives, I observed two accessibility gaps that limit how comfortably everyone can enjoy the space.

First, the newly paved southern promenade stretches nearly four hundred meters without a single shaded bench, leaving older visitors nowhere to rest during warm afternoons. Second, the northern entrance still relies on three steep stone steps without an adjacent ramp, making access difficult for wheelchair users and parents with strollers.

Installing wooden benches under existing trees and adding a gentle, handrail-equipped ramp at the northern gate would make the park genuinely inclusive. Thank you for your dedication to our city’s green spaces.

Yours sincerely,
Umida Ismoilova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Appreciative opening acknowledging recent improvements","Specific, measurable accessibility gaps","Clear, inclusive recommendations"]}'::jsonb),
('f1020000-0000-4000-8000-000000000014'::uuid, 'multilevel', 'ml_t1_2', 'HR Department: Onboarding Process Feedback', 'You recently joined a company and completed its two-week onboarding program. HR has invited new hires to share honest feedback. Write a formal email to the HR Specialist highlighting what worked well and what could be improved.', NULL, 120, 'Dear HR Specialist,

Thank you for inviting new employees to share feedback on the recent onboarding program. Overall, I found the welcome orientation and the buddy system exceptionally helpful; being paired with an experienced colleague made navigating internal tools far less daunting during my first week.

That said, there are two areas where the process could be streamlined. First, receiving IT login credentials only on day three delayed access to essential project folders, leaving several new hires idle. Second, the compliance training modules would be much easier to digest if spread across two weeks rather than scheduled back-to-back on the second afternoon.

Issuing software access prior to day one and spacing out mandatory trainings would significantly enhance future cohorts’ productivity. Thank you again for a warm welcome to the company.

Yours sincerely,
Diyorbek Ergashev', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Constructive, professional tone suitable for a new employee","Specific praise (buddy system) paired with concrete friction points","Actionable suggestions for future cohorts"]}'::jsonb),
('f1020000-0000-4000-8000-000000000015'::uuid, 'multilevel', 'ml_t1_2', 'University IT Services: Lecture Hall Wi-Fi Complaint', 'For the past two weeks, the wireless internet in Main Building Lecture Halls 1–4 has repeatedly dropped during classes, disrupting online quizzes and digital note-taking. Write a formal email to University IT Services reporting the issue.', NULL, 120, 'Dear IT Services Team,

I am writing to report persistent wireless network instability in Main Building Lecture Halls 1 through 4 over the past two weeks. Whenever more than forty students connect simultaneously during morning lectures, the campus Wi-Fi signal drops repeatedly or fails to load basic academic portals.

This disruption has become particularly problematic because several lecturers now conduct timed in-class quizzes and live polls through the university learning platform. Yesterday morning, nearly half of my Economics cohort lost connection mid-assessment, causing unnecessary stress and lost teaching time.

Could your network engineers inspect the access points in that wing and check whether bandwidth allocation can be increased during peak lecture hours? Please let us know if temporary wired connections or alternative networks are available in the meantime. Thank you for your prompt attention.

Yours faithfully,
Gulnora Khamidova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear technical symptom (drops under high concurrent load)","Concrete academic impact on assessments","Specific request for inspection and interim workaround"]}'::jsonb),
('f1020000-0000-4000-8000-000000000016'::uuid, 'multilevel', 'ml_t1_2', 'Waste Management: Request for Recycling Bins', 'Your apartment complex currently has only general waste dumpsters, meaning recyclable plastic, paper, and glass end up in the same bin. Write a formal letter to the Municipal Waste Management Office requesting separated recycling containers.', NULL, 120, 'Dear Municipal Waste Management Office,

I am writing on behalf of residents in the Mirzo Ulugbek Residential Complex (Block 7) to request the installation of color-coded recycling containers alongside our existing general waste dumpsters. At present, households have no local facility for separating plastic, paper, and glass, forcing recyclable materials into standard landfill bins.

Over forty families in our courtyard have expressed strong willingness to sort their household waste if dedicated bins and regular collection schedules are provided. Introducing separated containers would not only reduce overall landfill volume but also keep the courtyard cleaner by preventing overflowing general bins.

We have already identified a paved, accessible corner next to the current waste enclosure that could accommodate three recycling units. Please let us know the procedure and timeline for submitting a formal resident petition if required.

Yours faithfully,
Shohruh Pulatov', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear community backing and specific block location","Environmental and practical cleanliness benefits","Proactive site identification and inquiry about next steps"]}'::jsonb),
('f1020000-0000-4000-8000-000000000017'::uuid, 'multilevel', 'ml_t1_2', 'Community Center: Coding Bootcamp Hall Request', 'You and a group of university volunteers want to run a free weekend web-design bootcamp for local teenagers. Write a formal email to the Community Center Manager requesting permission to reserve the main seminar room.', NULL, 120, 'Dear Community Center Manager,

I am writing to request permission to reserve Seminar Room A at your center for four consecutive Saturday mornings next month, from 10:00 a.m. to 1:00 p.m. Together with three fellow Computer Science undergraduates, I am organizing a free introductory web-design bootcamp for local teenagers aged fourteen to seventeen.

Our goal is to equip neighborhood youth with practical digital skills in a safe, supportive environment. Participants will bring their own laptops or share six loaner devices provided by our university club, so we would only require access to tables, chairs, a projector, and standard power outlets. All volunteers will ensure the room is left spotless after each session.

If you are open to hosting this community initiative, I would be happy to provide a detailed syllabus and volunteer contact list. Thank you for considering our request.

Yours sincerely,
Feruza Mamatova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Exact dates, hours, and room requested","Clear community benefit and target audience","Reassurance on equipment needs and room upkeep"]}'::jsonb),
('f1020000-0000-4000-8000-000000000018'::uuid, 'multilevel', 'ml_t1_2', 'University Career Center: Alumni Mentorship Proposal', 'Many graduating students feel unprepared for technical and behavioral job interviews. Write a formal email to the University Career Center Director proposing an alumni mentorship and mock-interview series.', NULL, 120, 'Dear Career Center Director,

I am writing to propose launching an Alumni Mentorship and Mock-Interview Series ahead of the spring graduate recruitment season. While our Career Center’s CV workshops are highly informative, many final-year students still lack realistic practice in handling live behavioral and technical interview questions.

Inviting recent graduates working in finance, engineering, and education to conduct thirty-minute virtual mock interviews once a month would bridge this gap effectively. Because sessions could run online via video call, alumni based abroad or in other cities could participate without travel costs, and students would receive candid, industry-specific feedback.

As president of the Economics Student Society, I would gladly help coordinate student sign-ups and match candidates by field. I would welcome the chance to discuss this idea with your team soon.

Yours sincerely,
Sanjar Olimov', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear identification of student preparation gap","Cost-free, scalable virtual format involving alumni","Offer of student-society administrative support"]}'::jsonb),
('f1020000-0000-4000-8000-000000000019'::uuid, 'multilevel', 'ml_t1_2', 'Fitness Club: Temporary Membership Freeze Request', 'You recently suffered a minor knee injury and your doctor advised you to avoid gym workouts for two months. Write a formal email to your Fitness Club Director requesting a temporary freeze on your annual membership.', NULL, 120, 'Dear Fitness Club Director,

I am writing to request a temporary two-month freeze on my annual gym membership (Membership ID: FC-4829), effective from 1 June to 31 July. Unfortunately, I sustained a minor knee ligament sprain last week, and my physician has advised me to refrain from high-impact exercise and weight training until full recovery.

Under Section 4 of your membership agreement, medical freezes are permitted upon submission of supporting documentation. Accordingly, I have attached a signed medical certificate from my orthopedic clinic confirming the recommended rest period. I thoroughly enjoy training at your facility and intend to resume my regular schedule as soon as I am medically cleared.

Could you please confirm in writing once the pause has been applied to my billing cycle? Thank you very much for your understanding and assistance.

Yours faithfully,
Nigora Rasulova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear membership ID, dates, and medical reason","Reference to club policy and attached documentation","Polite request for written billing confirmation"]}'::jsonb),
('f1020000-0000-4000-8000-000000000020'::uuid, 'multilevel', 'ml_t1_2', 'Traffic Office: School Crosswalk Proposal', 'Parents and students crossing the street outside Primary School No. 42 currently face fast-moving traffic with no zebra crossing or traffic signs. Write a formal letter to the City Traffic Safety Office proposing a pedestrian crosswalk.', NULL, 120, 'Dear Traffic Safety Office Director,

I am writing as a concerned parent to urge the installation of a clearly marked pedestrian crosswalk and warning signage directly outside Primary School No. 42 on Navruz Avenue. Every weekday morning between 7:45 a.m. and 8:30 a.m., dozens of young children must cross this four-lane road without any designated crossing point.

Because vehicles frequently exceed the urban speed limit along this straight stretch, families face considerable danger even when crossing in groups. Painting a high-visibility zebra crossing, accompanied by flashing school-zone signs and speed humps, would compel drivers to slow down and greatly reduce accident risks.

Given the daily volume of young pedestrians, I respectfully request that your engineering team prioritize an on-site safety inspection this month. Thank you for your commitment to protecting schoolchildren in our district.

Yours faithfully,
Asal Toshmatova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Specific school location and peak hazard hours","Concrete engineering measures (zebra crossing, signs, speed humps)","Urgent yet respectful call for an on-site inspection"]}'::jsonb),
('f1020000-0000-4000-8000-000000000021'::uuid, 'multilevel', 'ml_t1_2', 'HR Department: Overtime Policy Clarification Complaint', 'Staff in your regional branch have worked extra weekend hours during a busy quarterly audit, but there has been no clear communication on overtime pay or time off in lieu. Write a formal email to the HR Department raising this concern.', NULL, 120, 'Dear HR Department,

I am writing to seek formal clarification—and express concern—regarding the handling of overtime compensation for staff in our Samarkand regional branch. During the recent quarterly audit, several team members, myself included, worked an additional twelve to fifteen hours across two consecutive weekends to meet corporate deadlines.

Despite submitting our timesheets promptly, we have received neither overtime pay nor written confirmation of compensatory time off in lieu. Moreover, local supervisors appear uncertain about whether regional staff follow the same overtime guidelines outlined in the headquarters employee handbook.

Transparent communication on this matter is vital for maintaining team morale and trust. Could HR please review our branch’s April timesheets and circulate a clear, written policy on how approved weekend hours will be compensated? Thank you for your prompt attention to this issue.

Yours sincerely,
Temur Kadirov', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Diplomatic, professional tone on a sensitive pay issue","Factual account of hours worked and policy ambiguity","Clear request for review and written policy clarification"]}'::jsonb),
('f1020000-0000-4000-8000-000000000022'::uuid, 'multilevel', 'ml_t1_2', 'University Cafeteria: Meal Variety & Allergen Feedback', 'The university cafeteria offers good prices, but students with food allergies or vegetarian diets have very few labeled options. Write a formal email to the Cafeteria Management Team giving constructive feedback.', NULL, 120, 'Dear Cafeteria Management Team,

I am writing to share constructive feedback on the current menu offerings at the central campus canteen. While students greatly appreciate the affordable pricing and generous portions, those with dietary restrictions face considerable difficulty finding suitable daily meals.

At present, hot main courses rarely include a dedicated vegetarian protein option beyond plain side salads, and dishes containing nuts, dairy, or gluten are not clearly labeled at the serving counter. Consequently, students with allergies must either question busy kitchen staff during rush hour or skip lunch altogether.

Adding one rotating plant-based hot dish each day and placing simple allergen-icon cards beside every tray would make the canteen far more inclusive without increasing overhead costs. Thank you for considering these practical improvements for our campus community.

Yours sincerely,
Saida Juraeva', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Balanced opening acknowledging affordability and quality","Clear explanation of safety and dietary challenges","Simple, low-cost solutions (one rotating dish + allergen cards)"]}'::jsonb),
('f1020000-0000-4000-8000-000000000023'::uuid, 'multilevel', 'ml_t1_2', 'Language Academy: Request to Transfer Cohort', 'You are enrolled in an afternoon C1 English preparation course, but a new part-time job clashes with your class times. Write a formal email to the Language Academy Director requesting a transfer to the evening cohort.', NULL, 120, 'Dear Academy Director,

I am currently enrolled in the Tuesday/Thursday 2:00 p.m. C1 Exam Preparation group (Cohort C1-B), and I am writing to request a transfer to the 6:30 p.m. evening cohort starting next week. Earlier this week, I accepted a part-time office internship whose shifts run until 5:30 p.m., creating an unavoidable scheduling conflict.

I am eager to continue my studies at your academy, as I have found the curriculum and instructor feedback invaluable in preparing for my upcoming examination. Having checked the academy portal, I understand that both groups follow the exact same syllabus and are currently on Unit 5.

If a seat is available in the evening class, I would be very grateful for your approval to switch without interrupting my progress. Thank you for your time and flexibility.

Yours sincerely,
Dildora Khodjaeva', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Specific current and target cohort details","Valid, clearly explained scheduling reason","Reassurance of syllabus alignment for a smooth transition"]}'::jsonb),
('f1020000-0000-4000-8000-000000000024'::uuid, 'multilevel', 'ml_t1_2', 'Utilities Office: Morning Water Pressure Complaint', 'For the past ten days, residents on the upper floors of your apartment building have experienced severe drops in water pressure every morning without any prior notice. Write a formal letter to the Municipal Water & Utilities Office.', NULL, 120, 'Dear Customer Service Manager,

I am writing to report recurring drops in cold-water pressure affecting apartments on the fifth through ninth floors of Building 18, Mustaqillik Street. Over the past ten days, water flow has slowed to a trickle every morning between 6:30 a.m. and 9:30 a.m., without any prior maintenance announcement.

This disruption makes basic household routines—such as showering, cooking, and running washing machines—nearly impossible before work and school. Because ground-floor residents report normal pressure, the issue appears to stem from either the neighborhood booster pump or a partially closed main valve.

I kindly ask that your technical crew inspect the local supply line promptly and notify residents via SMS or building notices if scheduled maintenance is planned. I look forward to your swift response and resolution.

Yours faithfully,
Rano Vakhidova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Precise building address, affected floors, and time window","Logical diagnostic detail comparing lower and upper floors","Request for both technical repair and advance resident notices"]}'::jsonb),
('f1020000-0000-4000-8000-000000000025'::uuid, 'multilevel', 'ml_t1_2', 'History Museum: Bilingual Audio Guides Proposal', 'You recently visited the Regional History Museum and noticed that most exhibit plaques lack detailed explanations for international guests and students. Write a formal letter to the Museum Director proposing QR-code bilingual audio guides.', NULL, 120, 'Dear Museum Director,

I recently visited the Regional History Museum with a group of visiting exchange students and was deeply impressed by the breadth of your archaeological collection. However, we noticed that many display cases contain only brief title labels, leaving visitors without the rich historical context behind key artifacts.

I would like to propose introducing low-cost, QR-code-activated audio guides in Uzbek, Russian, and English across the main galleries. Rather than purchasing expensive handheld devices, visitors could simply scan wall plaques with their own smartphones to hear concise two-minute narratives recorded by your curators or university history volunteers.

This modern approach would significantly deepen engagement for both school groups and international tourists at minimal expense. I would be delighted to connect your team with our university’s media club if you wish to explore a pilot gallery.

Yours sincerely,
Javohir Sultanov', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Complimentary opening paired with a clear visitor need","Cost-effective smartphone QR solution avoiding hardware expense","Offer of university volunteer collaboration"]}'::jsonb),
('f1020000-0000-4000-8000-000000000026'::uuid, 'multilevel', 'ml_t1_2', 'University Sports Complex: Badminton Equipment Request', 'The campus badminton hall is heavily used by students, but most of the loaner rackets are warped and two court nets are torn. Write a formal email to the Sports Complex Coordinator requesting equipment replacement.', NULL, 120, 'Dear Sports Complex Coordinator,

I am writing on behalf of regular student players to request the replacement of worn-out badminton equipment in Hall 2. Badminton remains one of the most popular evening activities on campus, with all four courts fully booked nearly every weekday.

Unfortunately, the condition of the shared gear has deteriorated significantly this semester. More than half of the loaner rackets have loose strings or bent frames, and the nets on Courts 1 and 3 are torn at the center, making fair scoring difficult during intramural matches. Upgrading these items would immediately improve safety and match quality for dozens of students.

We would be very grateful if the department could allocate funds for twelve new mid-range rackets and two replacement nets before next month’s inter-faculty tournament. Thank you for supporting campus athletics.

Yours sincerely,
Komiljon Azimov', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Evidence of high student demand justifying investment","Specific inventory of damaged items","Clear, reasonable replacement quantity and timeline"]}'::jsonb),
('f1020000-0000-4000-8000-000000000027'::uuid, 'multilevel', 'ml_t1_2', 'HR Department: Ergonomics & Wellness Stipend Proposal', 'Many office staff spend eight hours a day at desks with outdated chairs and non-adjustable monitors, leading to frequent back and neck strain. Write a formal email to the HR Manager proposing a modest annual ergonomics and wellness stipend.', NULL, 120, 'Dear HR Manager,

I am writing to propose introducing a modest annual ergonomics and wellness stipend for full-time office staff. Over the past year, several colleagues across the finance and marketing teams have reported recurring neck and lower-back discomfort due to prolonged computer work on non-adjustable furniture.

Providing an annual allowance of 150 USD per employee—reimbursable against receipts for laptop stands, ergonomic mice, lumbar cushions, or gym memberships—would offer a flexible, cost-effective solution. Investing proactively in workplace ergonomics typically reduces sick-leave absences and boosts daily concentration, delivering measurable returns for the company.

If full implementation is not feasible immediately, perhaps HR could pilot the stipend with a single department or offer an optional workstation assessment first. Thank you for considering this employee-wellbeing initiative.

Yours sincerely,
Shahzoda Ikramova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear link between workplace setup and staff health","Accountable reimbursement structure with a realistic cap","Fallback pilot option showing business awareness"]}'::jsonb),
('f1020000-0000-4000-8000-000000000028'::uuid, 'multilevel', 'ml_t1_2', 'City Library: Feedback on E-Book Lending Platform', 'The City Library Network recently launched a digital e-book lending app. Write a formal email to the Digital Services Librarian sharing feedback on its strengths and recommending two key improvements.', NULL, 120, 'Dear Digital Services Librarian,

I am writing to commend the City Library Network on launching its new e-book lending application, which I have used extensively over the past month. Having instant access to contemporary fiction and academic reference titles from home has been a tremendous convenience for busy readers.

To make the platform even more user-friendly, I would like to suggest two enhancements. First, the search filter currently lacks an option to sort titles by language or publication year, making it tedious to locate recent releases. Second, adding a simple three-day renewal button when no other patron is on the waitlist would prevent readers from losing access mid-chapter.

I hope these observations are useful as your team prepares the next software update. Thank you for expanding digital literacy resources across our city.

Yours sincerely,
Anvarbek Turdiev', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Warm appreciation for the digital initiative","Two concrete, well-explained UX improvements","Constructive closing aligned with the library''s mission"]}'::jsonb),
('f1020000-0000-4000-8000-000000000029'::uuid, 'multilevel', 'ml_t1_2', 'Residential Management: Unauthorized Parking Complaint', 'Delivery vans and customers from a nearby commercial plaza have been parking in your apartment building''s private resident spaces, leaving residents with nowhere to park. Write a formal complaint to the Building Management Company.', NULL, 120, 'Dear Building Management Team,

I am writing on behalf of residents in Building 5, Oybek Street, to complain about ongoing unauthorized parking in our private residential courtyard. Over the past month, commercial delivery vans and customers visiting the adjacent retail plaza have routinely occupied resident-designated bays throughout the day.

As a result, paying tenants returning home from work or school runs are frequently forced to park several blocks away, despite monthly maintenance fees covering courtyard upkeep and security. Furthermore, large delivery vehicles occasionally block emergency access lanes near the main entrance.

Installing a simple barrier gate operated by resident keycards—or hiring a part-time attendant to issue warning notices—would resolve this issue swiftly. Please let us know what enforcement steps your office plans to take this week.

Yours faithfully,
Davronbek Khojaev', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear distinction between paying residents and external vehicles","Safety concern regarding blocked emergency access","Practical access-control solutions requested promptly"]}'::jsonb),
('f1020000-0000-4000-8000-000000000030'::uuid, 'multilevel', 'ml_t1_2', 'International Office: Exchange Student Buddy Request', 'Last semester, incoming exchange students struggled with local SIM cards, bank accounts, and course registration during their first week. Write a formal email to the University International Office proposing a student-buddy orientation program.', NULL, 120, 'Dear International Office Coordinator,

I am writing to propose establishing a volunteer Student-Buddy Orientation Program ahead of next semester’s intake of international exchange students. Feedback from last term’s visiting cohort indicated that many newcomers struggled during their first week with practical tasks such as obtaining local SIM cards, navigating public transport, and completing course registration.

Pairing each incoming student with a trained local undergraduate before arrival would ease their transition considerably. Buddies could greet students at the airport or dormitory, assist with initial errands, and host an informal campus tour during orientation week. This initiative would require virtually no additional university funding while fostering stronger cross-cultural friendships.

As an active member of our Language Exchange Club, I can already confirm fifteen bilingual volunteers eager to participate. I would welcome the opportunity to help organize this program.

Yours sincerely,
Yulduz Rahmonova', '{"cefr_target":"B2–C1","task_label":"Task 1.2 (Formal)","key_features":["Clear evidence of past orientation gaps","Zero-cost, high-impact buddy structure","Ready pool of fifteen bilingual volunteers offered"]}'::jsonb),
('f1030000-0000-4000-8000-000000000001'::uuid, 'multilevel', 'ml_t2', 'AI Tools in Secondary Schools', 'You are participating in an online education forum. A recent post asks: ''Many high school students now rely on generative AI tools to draft essays and solve homework problems. Should schools ban these tools completely, or teach students how to use them responsibly?'' Write an opinion essay for the forum giving your views and supporting reasons.', NULL, 180, 'The rapid rise of generative artificial intelligence has sparked fierce debate in education. While some educators advocate an outright ban to protect academic integrity, I firmly believe schools should integrate AI literacy into the curriculum rather than prohibit it.

Banning AI tools is both impractical and shortsighted. Students already have unrestricted access to these technologies on their personal devices outside school hours, making enforcement nearly impossible. More importantly, future workplaces will expect graduates to collaborate effectively with automated systems. Denying young people supervised exposure at school leaves them unprepared for modern professional realities.

Instead, teachers should redesign assessments to emphasize critical thinking, oral defense, and process-based writing. When students learn how to fact-check AI outputs, identify algorithmic bias, and refine prompts ethically, technology becomes a catalyst for deeper learning rather than a shortcut. Schools can also establish clear citation rules so that AI functions like a digital tutor or brainstorming partner rather than an uncredited ghostwriter.

In conclusion, prohibition only drives misuse underground. By teaching responsible, transparent engagement with AI, schools can uphold rigorous academic standards while equipping students with essential skills for an evolving digital economy.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear thesis statement addressing whether to ban or integrate AI","Two developed body paragraphs with practical educational reasoning","Cohesive C1 linking devices and formal-to-neutral blog register"]}'::jsonb),
('f1030000-0000-4000-8000-000000000002'::uuid, 'multilevel', 'ml_t2', 'Remote Work vs. Office Attendance', 'On a career discussion blog, a reader wrote: ''Even though remote work proved successful for many companies, employers are increasingly demanding a full return to the office. Is in-person attendance necessary for productivity and team spirit, or should hybrid work become the permanent standard?'' Write an essay sharing your opinion for the blog.', NULL, 180, 'The debate over whether employees belong in traditional offices or can thrive remotely remains one of the defining workplace questions of our era. In my view, a structured hybrid model offers far greater benefits than either rigid office mandates or permanent isolation.

Admittedly, physical workplaces foster spontaneous collaboration and mentorship that video calls struggle to replicate. Junior staff, in particular, often absorb unwritten professional norms by observing experienced colleagues in person. Periodic face-to-face meetings also strengthen trust and prevent misunderstandings across departments.

However, forcing employees to commute five days a week ignores substantial gains in autonomy and focus. Many knowledge workers report higher productivity at home, where open-plan office noise and frequent interruptions are absent. Eliminating daily transit also saves hours of personal time, reduces urban traffic congestion, and allows companies to recruit talent beyond their immediate geographic area. A balanced schedule—such as three collaborative office days and two remote focus days—captures the strengths of both environments.

Ultimately, effective management relies on measurable outcomes rather than physical presence. By adopting flexible hybrid policies, organizations can sustain strong team culture while respecting employee well-being and modern work realities.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Balanced concession acknowledging office mentorship benefits","Clear preference for a structured hybrid model with concrete examples","Consistent paragraphing and advanced workplace vocabulary"]}'::jsonb),
('f1030000-0000-4000-8000-000000000003'::uuid, 'multilevel', 'ml_t2', 'Investing in Public Transport', 'A city lifestyle forum recently posted this question: ''Traffic congestion and air pollution are worsening in major cities. Some argue that governments should make public transport completely free, while others say ticket revenue is needed to improve service quality. What is your opinion?'' Write a well-structured essay for the forum.', NULL, 180, 'Urban gridlock and deteriorating air quality have prompted many municipalities to rethink how public transit is funded. Although fare-free transport sounds appealing as a way to attract drivers out of private cars, I believe heavily subsidized, reliable service is more effective than eliminating fares altogether.

Zero-fare policies can inadvertently strain municipal budgets without solving the core reasons people avoid buses and trains. Commuters rarely abandon their cars merely to save a modest ticket price; instead, they prioritize punctuality, safety, and route coverage. If removing ticket revenue forces transit agencies to delay fleet upgrades or cut off-peak routes, overall ridership may actually stagnate or decline.

By contrast, keeping fares affordable while investing ticket income into faster metro lines, dedicated bus lanes, and electric vehicles delivers tangible improvements. Targeted discounts or free passes can still be reserved for students, pensioners, and low-income residents, ensuring social equity without depriving the system of vital maintenance funds. When public transit becomes cleaner and faster than driving, car owners switch willingly.

In summary, quality and convenience matter more than zero cost. Strategic subsidies combined with modest, reinvested fares offer the most sustainable path toward greener, less congested cities.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Direct evaluation of both free fares and service-quality investment","Nuanced policy compromise for vulnerable groups","Precise urban-planning lexis and logical progression"]}'::jsonb),
('f1030000-0000-4000-8000-000000000004'::uuid, 'multilevel', 'ml_t2', 'Youth Entrepreneurship Before University', 'You saw the following prompt on a youth entrepreneurship blog: ''More young people are launching small online businesses straight after school instead of entering university immediately. Do you think starting a business early is a wise alternative to higher education, or is a degree still essential?'' Write an opinion essay responding to this post.', NULL, 180, 'With e-commerce platforms and digital marketing tools widely accessible, launching a startup straight out of high school has never been easier. While early entrepreneurship offers invaluable hands-on experience, I contend that higher education remains a crucial foundation for long-term resilience.

Running a small venture at eighteen certainly accelerates practical maturity. Young founders learn budgeting, customer negotiation, and time management far faster than students who only study theory. Even if an early business fails, the lessons gained from real market feedback often build confidence and adaptability.

Nevertheless, bypassing university entirely carries significant risks. Rapidly growing businesses eventually demand deeper expertise in finance, law, data analysis, or engineering—areas where structured academic training provides a decisive edge. Moreover, university campuses offer more than lectures; they connect aspiring entrepreneurs with mentors, research laboratories, and diverse peers who often become future co-founders. Without formal credentials, young people whose ventures stall may also face limited fallback options in competitive job markets.

Therefore, the wisest path is not an either-or choice. Young people can test small entrepreneurial ideas while pursuing a degree, combining academic depth with real-world initiative to secure sustainable success.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear stance weighing hands-on startup skills against degree value","Well-illustrated arguments covering both opportunity and risk","Cohesive conclusion synthesizing a practical middle ground"]}'::jsonb),
('f1030000-0000-4000-8000-000000000005'::uuid, 'multilevel', 'ml_t2', 'Regulating Teen Social Media Use', 'An online parenting and technology forum asks: ''Several countries are considering strict age limits and algorithm restrictions on social media for teenagers under sixteen. Should governments regulate teen social media use, or should families alone set digital boundaries?'' Write an opinion essay for the forum.', NULL, 180, 'Growing evidence linking excessive social media use to adolescent anxiety and sleep deprivation has intensified calls for state intervention. Although parents undoubtedly play the primary role in guiding children, I believe government regulation of platform design is both justified and necessary.

Relying solely on household rules places an unfair burden on families. Modern social media platforms employ sophisticated algorithms engineered to maximize screen time through endless scrolling and targeted notifications. Even attentive parents struggle to monitor devices constantly, especially when peer pressure makes opting out socially isolating for teenagers.

Targeted legislation can address these structural pressures without censoring healthy online expression. Governments can require platforms to disable addictive autoplay features for minors, enforce stricter data-privacy defaults, and verify age more reliably. Similar to safety standards for toys or nutritional labeling on food, such rules create a safer baseline environment. Families can then focus on meaningful conversations about digital citizenship, empathy, and balanced daily routines.

In conclusion, protecting young minds in the digital age requires shared responsibility. Sensible regulation of tech companies empowers parents rather than replacing them, ensuring teenagers enjoy online connection without sacrificing mental well-being.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Persuasive argument distinguishing platform design from family discipline","Effective analogy supporting regulatory standards","Accurate C1 vocabulary related to digital well-being"]}'::jsonb),
('f1030000-0000-4000-8000-000000000006'::uuid, 'multilevel', 'ml_t2', 'Banning Single-Use Plastics', 'A sustainability blog posted the following topic: ''Supermarkets and cafes still rely heavily on disposable plastic packaging. Should governments ban single-use plastics immediately, or focus on consumer education and recycling incentives?'' Share your opinion in a forum essay.', NULL, 180, 'Plastic waste continues to clog waterways and threaten marine wildlife, prompting fierce debate over the fastest way to curb disposable packaging. In my opinion, phased legal bans on unnecessary single-use plastics are far more effective than relying on voluntary recycling alone.

Decades of awareness campaigns have shown that goodwill rarely changes convenience-driven habits at scale. Moreover, municipal recycling systems cannot process most thin films, mixed-material cups, and contaminated food wrappers, meaning much of what consumers sort diligently still ends up in landfills or incinerators. Placing the entire responsibility on individual shoppers ignores how retail supply chains shape everyday choices.

By contrast, clear legislation compels manufacturers and supermarkets to innovate quickly. When plastic bags, straws, and foam containers are restricted, businesses rapidly adopt reusable containers, sturdy paper alternatives, or deposit-return schemes. Of course, bans should be introduced gradually alongside affordable substitutes so small neighborhood vendors are not penalized unfairly. Essential medical plastics must also remain exempt for strict hygiene reasons.

Ultimately, structural problems demand structural solutions. Combining decisive bans on non-essential disposables with ongoing public education will reduce environmental waste far more reliably than recycling appeals alone.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear critique of relying solely on consumer recycling","Practical caveats regarding phased bans and medical exemptions","Strong cause-and-effect linking and formal tone"]}'::jsonb),
('f1030000-0000-4000-8000-000000000007'::uuid, 'multilevel', 'ml_t2', 'Urban Parks vs. Housing Development', 'On a local community forum, residents are discussing: ''As our city population grows, developers want to build apartment blocks on underused green spaces. Should cities protect every urban park, or sacrifice some parkland to ease the housing shortage?'' Write an opinion essay for the discussion.', NULL, 180, 'Rapid urbanization has created a painful dilemma in many growing cities: how to house newcomers affordably without eroding the green spaces that make neighborhoods livable. While expanding housing supply is urgent, I strongly believe cities must protect existing parks and build upward on previously developed land instead.

Sacrificing urban parkland offers only temporary relief at a permanent ecological cost. Trees and open lawns absorb stormwater, cool densely paved streets during heatwaves, and provide free recreational spaces for families who cannot afford private gardens. Once a park is paved over for apartments, it is almost impossible to restore, leaving future generations with hotter, more crowded neighborhoods.

Fortunately, housing shortages can be addressed without destroying nature. Municipalities can rezone underused industrial sites, vacant parking lots, and low-rise commercial corridors for medium- and high-density residential buildings. Encouraging mixed-use development near transit stations accommodates far more residents per hectare while preserving vital green lungs across the city.

In short, housing and nature need not be treated as enemies. By prioritizing smart urban infill over parkland conversion, cities can grow sustainably and safeguard residents'' long-term physical and mental health.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear position defending urban parks with ecological and social reasons","Constructive alternative solutions such as brownfield infill","Natural C1 collocations and cohesive paragraph transitions"]}'::jsonb),
('f1030000-0000-4000-8000-000000000008'::uuid, 'multilevel', 'ml_t2', 'Digital E-Books vs. Printed Books', 'A book lovers'' blog asks: ''With e-readers, tablets, and audiobooks becoming cheaper and more convenient, some predict printed books will soon disappear from schools and homes. Do digital formats offer a better reading experience, or do printed books still hold irreplaceable value?'' Write an opinion essay.', NULL, 180, 'Digital reading formats have transformed how people access literature, sparking widespread speculation about the future of traditional print. Although e-books and audiobooks offer unmatched portability, I believe printed books retain distinct cognitive and cultural advantages that ensure their long-term survival.

Digital formats undeniably excel in everyday convenience. Travelers can carry hundreds of novels on a single lightweight device, university students can search dense textbooks instantaneously, and adjustable fonts make reading more accessible for people with visual impairments. Audiobooks also enable busy commuters to enjoy complex stories while exercising or riding public transit.

Nevertheless, research consistently suggests that paper fosters deeper comprehension, especially for demanding academic texts. Turning physical pages creates spatial memory cues that help readers recall key arguments and locate passages effortlessly. Furthermore, printed books eliminate harsh screen glare and distracting pop-up notifications, encouraging sustained concentration. Beyond cognition, physical books carry genuine emotional warmth—lined shelves invite curiosity at home, and handwritten margins preserve personal reflections across decades.

In conclusion, digital and printed media complement rather than replace each other. While screens serve speed and convenience brilliantly, paper remains irreplaceable for deep focus, reflection, and tactile enjoyment.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Fair recognition of digital accessibility and portability","Evidence-based defense of print for comprehension and focus","Expressive yet controlled blog-essay style"]}'::jsonb),
('f1030000-0000-4000-8000-000000000009'::uuid, 'multilevel', 'ml_t2', 'Taking a Gap Year Before University', 'On a student advice forum, a school leaver asks: ''I am considering taking a gap year to work and travel before starting university, but my parents worry I will lose academic momentum. Is a gap year beneficial for young adults, or is it better to enter university straight away?'' Write an essay sharing your view.', NULL, 180, 'Deciding whether to transition directly from secondary school to university or pause for a gap year is a pivotal choice for many young adults. Provided the year is thoughtfully structured, I believe taking time off before higher education brings substantial personal and academic rewards.

Many students enter university exhausted from years of exam preparation and uncertain about their career direction. A purposeful gap year—spent working, volunteering, or learning a language abroad—allows young people to recover from burnout and gain financial independence. Experiencing real workplace expectations often clarifies which degree genuinely aligns with their interests, reducing costly major switches later on.

Critics rightly warn that an aimless year spent drifting online can erode study habits. However, this risk is easily avoided by setting concrete goals before leaving school, such as securing an internship, saving a set amount of money, or completing a community project. Admissions officers frequently note that gap-year students arrive on campus more focused, self-reliant, and engaged in class discussions.

Ultimately, a gap year is neither a delay nor a guaranteed advantage on its own. When planned with clear purpose, it transforms hesitant school leavers into motivated, mature university students.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Conditional thesis emphasizing structured planning","Direct rebuttal of the ''lost momentum'' concern","Smooth transitions and natural academic-advisory tone"]}'::jsonb),
('f1030000-0000-4000-8000-000000000010'::uuid, 'multilevel', 'ml_t2', 'Moving Toward a Cashless Society', 'A personal finance blog posted this debate: ''Mobile wallets and contactless cards are rapidly replacing banknotes and coins. Would a completely cashless society make life safer and more efficient, or does eliminating physical cash create serious risks?'' Write an opinion essay for the blog.', NULL, 180, 'Digital payment systems have revolutionized everyday commerce, leading some economists to envision a future entirely free of banknotes. While electronic transactions offer undeniable speed and transparency, I argue that abolishing physical cash altogether would create unacceptable social and technical vulnerabilities.

Admittedly, cashless economies streamline daily life. Shoppers avoid counting change, small merchants spend less time managing safes, and electronic records make tax evasion and money laundering harder to conceal. In urban centers with reliable internet, mobile payments have become second nature for younger generations.

However, eliminating cash completely would marginalize vulnerable citizens. Elderly residents, low-income households without bank accounts, and rural communities with unstable connectivity still depend on physical currency for basic purchases. Moreover, a fully digital system is fragile: power blackouts, cyberattacks, or banking software outages could instantly halt commerce across an entire region. Cash also preserves privacy in lawful everyday transactions and helps many people budget tangibly when money feels real in their hands.

In conclusion, societies should embrace digital convenience without outlawing banknotes. Maintaining cash as a reliable backup ensures financial inclusion, personal privacy, and resilience during technological disruptions.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear distinction between digital efficiency and total cash abolition","Strong points on inclusion, privacy, and infrastructure resilience","Cohesive C1 sentence variety"]}'::jsonb),
('f1030000-0000-4000-8000-000000000011'::uuid, 'multilevel', 'ml_t2', 'Bilingual Education in Primary Schools', 'An educational policy forum asks: ''Some educators advocate teaching core subjects like science and mathematics in two languages from primary school, while others worry this slows down subject mastery in the mother tongue. Should primary schools adopt bilingual education?'' Write an opinion essay.', NULL, 180, 'In an increasingly interconnected world, parents and policymakers frequently debate the ideal age to introduce bilingual instruction. Although teaching complex subjects in a second language requires careful pacing, I believe well-designed bilingual primary programs deliver lasting cognitive and economic advantages.

Young children possess remarkable linguistic flexibility, enabling them to absorb pronunciation and grammar naturally without the self-consciousness that often hinders older learners. Beyond communication skills, bilingualism strengthens executive functions such as attention control, problem-solving, and mental adaptability. When pupils encounter concepts in two languages, they often develop a deeper grasp of meaning rather than merely memorizing fixed terms.

Nevertheless, poorly implemented programs can indeed confuse children if teachers lack fluency or if the native language is neglected. To prevent academic gaps, schools should ensure strong literacy in the mother tongue during the earliest grades while gradually introducing a second language through interactive subjects like art, geography, or elementary science. Ongoing teacher training and appropriate bilingual textbooks are equally essential.

In summary, bilingual education succeeds when quality comes before speed. With proper support, primary schools can nurture confident global citizens without compromising foundational subject knowledge.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Well-reasoned support for early bilingualism grounded in cognitive benefits","Practical safeguards protecting mother-tongue literacy","Clear four-paragraph essay architecture"]}'::jsonb),
('f1030000-0000-4000-8000-000000000012'::uuid, 'multilevel', 'ml_t2', 'The Four-Day Workweek', 'A business opinion blog recently asked readers: ''Pilot trials of a four-day workweek with no reduction in pay have reported happier staff and steady output. Should companies adopt a four-day week permanently, or is it unrealistic for most industries?'' Write an essay giving your opinion.', NULL, 180, 'As burnout rates climb across modern economies, the four-day workweek has emerged as an intriguing alternative to traditional schedules. In my view, shorter workweeks can boost productivity and morale in many sectors, though universal adoption requires flexible adaptation rather than a one-size-fits-all mandate.

Trials in office-based industries demonstrate that employees often accomplish just as much in thirty-two focused hours as in forty. Knowing they have an extra day off motivates teams to eliminate pointless meetings, curb procrastination, and streamline workflows. Healthier, well-rested workers also take fewer sick days and remain loyal to their employers, saving companies substantial recruitment costs.

However, applying this model identically to hospitals, retail stores, or manufacturing plants poses genuine challenges. Customer-facing and round-the-clock services cannot simply close for three days without inconveniencing the public or hiring additional staff, which smaller businesses may struggle to afford. In such sectors, staggered four-day shifts or compressed schedules offer a more realistic compromise than simultaneous closures.

Ultimately, the four-day week is a promising reform rather than a universal formula. Companies that tailor shorter hours to their operational needs can achieve both higher well-being and sustainable performance.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Balanced analysis contrasting office sectors with essential services","Concrete operational examples (staggered shifts, fewer meetings)","Cohesive discourse markers and concise conclusion"]}'::jsonb),
('f1030000-0000-4000-8000-000000000013'::uuid, 'multilevel', 'ml_t2', 'Electric Scooters in City Centers', 'On a municipal transport forum, citizens are debating: ''Shared electric scooters have become popular for short trips, yet pedestrians complain about reckless riding and cluttered pavements. Should cities ban rental e-scooters or regulate them more strictly?'' Write an opinion essay for the forum.', NULL, 180, 'Rental electric scooters have rapidly reshaped short-distance urban travel, yet their sudden arrival has frustrated many pedestrians. Rather than banning e-scooters outright, I believe cities should enforce strict safety regulations and build dedicated infrastructure to integrate them responsibly.

Prohibiting e-scooters would discard a genuinely useful clean-mobility option. For commuters covering the final kilometer between a metro station and home, scooters reduce reliance on short car rides and taxis, helping ease traffic and emissions. Banning them simply pushes travelers back toward more polluting alternatives.

At the same time, current laissez-faire conditions on crowded sidewalks are unacceptable. Municipalities must mandate speed limiters in pedestrian zones, require riders to park exclusively in marked bays, and penalize underage or tandem riding through app-based verification. Expanding protected bike-and-scooter lanes physically separates fast-moving riders from walkers, eliminating most collision risks. Private operators who fail to clear improperly parked scooters promptly should face fines or license revocation.

In conclusion, poor behavior stems from weak rules rather than the technology itself. Firm enforcement paired with designated lanes allows cities to enjoy convenient micro-mobility while keeping pavements safe and accessible for everyone.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear preference for strict regulation over an outright ban","Specific, actionable municipal measures","Effective contrast and problem-solution structure"]}'::jsonb),
('f1030000-0000-4000-8000-000000000014'::uuid, 'multilevel', 'ml_t2', 'Mandatory Financial Literacy in High School', 'A youth education blog asks: ''Many young adults leave school knowing advanced mathematics yet struggling to manage a budget, understand loans, or avoid online scams. Should financial literacy be a mandatory high school subject?'' Write an opinion essay responding to this question.', NULL, 180, 'Every year, millions of school leavers enter adulthood unprepared for routine financial decisions that profoundly affect their stability. I strongly believe that practical financial literacy should be a compulsory subject in all secondary schools.

Modern young people encounter complex financial products earlier than previous generations. Buy-now-pay-later apps, student loans, credit cards, and targeted online investment schemes can trap inexperienced consumers in years of avoidable debt. While academic subjects develop analytical thinking, few curricula explicitly teach how compound interest, taxes, insurance, or emergency savings work in everyday life.

Opponents sometimes argue that money management should be taught at home or that school timetables are already overcrowded. Yet relying on families perpetuates inequality, since parents themselves may lack accurate financial knowledge or feel uncomfortable discussing debt. Schools do not need to invent an entirely separate department; practical budgeting and consumer-protection modules can be integrated into existing mathematics or social-studies lessons.

In conclusion, equipping teenagers to manage money wisely is just as vital as preparing them for exams. Mandatory financial education empowers young adults to make informed choices, resist scams, and build secure futures.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Compelling rationale grounded in modern digital finance risks","Direct refutation of timetable and family-responsibility objections","Clear, persuasive C1 register"]}'::jsonb),
('f1030000-0000-4000-8000-000000000015'::uuid, 'multilevel', 'ml_t2', 'Fast Fashion vs. Sustainable Clothing', 'A lifestyle and ethics forum posted: ''Ultra-cheap fast fashion allows young consumers to refresh their wardrobes constantly, but at a severe environmental and labor cost. How can society best reduce fast-fashion waste—through consumer boycotts or stricter industry laws?'' Write your opinion essay.', NULL, 180, 'The explosion of ultra-cheap online clothing brands has turned garments into near-disposable items, generating mountains of textile waste. While mindful consumer choices matter, I am convinced that meaningful reform requires strict government regulation of the fashion industry rather than relying solely on shopper boycotts.

Individual consumers face powerful economic and psychological barriers to ethical shopping. Sustainable brands often cost several times more than fast-fashion alternatives, making them unaffordable for students and low-income families. Furthermore, constant social-media trend cycles and opaque supply chains make it difficult for ordinary buyers to verify which companies genuinely pay fair wages or use eco-friendly dyes.

Legislation, by contrast, establishes a level playing field. Governments can ban the destruction of unsold inventory, enforce mandatory supply-chain transparency, and require manufacturers to fund textile recycling programs. Setting minimum durability standards and penalizing misleading ''green'' marketing claims also steers companies away from disposable production models. Consumers can still reinforce these laws by buying secondhand, repairing worn clothes, and favoring timeless quality.

Ultimately, lasting sustainability cannot rest on individual guilt alone. Binding industry rules paired with conscious consumer habits offer the most reliable path toward ethical fashion.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Nuanced view on affordability barriers facing young shoppers","Concrete policy proposals for supply-chain accountability","Strong cohesion and precise environmental vocabulary"]}'::jsonb),
('f1030000-0000-4000-8000-000000000016'::uuid, 'multilevel', 'ml_t2', 'Online Degrees vs. Campus Universities', 'An international student forum asks: ''Accredited online university degrees are now widely available at lower tuition fees than traditional campus programs. Will online degrees eventually become equal to on-campus education, or do physical universities offer irreplaceable benefits?'' Write an opinion essay.', NULL, 180, 'Higher education is undergoing a major transformation as respected universities expand fully online degree programs. Although virtual degrees dramatically widen access to specialized knowledge, I believe traditional campus study still offers irreplaceable interpersonal and practical advantages.

Online education excels at flexibility and affordability. Working professionals, parents, and students in remote regions can attend lectures from top institutions without relocating or paying steep urban accommodation costs. Recorded seminars and structured digital discussion boards also allow learners to review complex material at their own pace.

Nevertheless, university life encompasses far more than absorbing lecture slides on a laptop. Disciplines such as chemistry, medicine, and mechanical engineering demand hands-on laboratory equipment and supervised clinical practice that screens cannot replicate. Equally important is the informal social learning that occurs on campus: debating peers after class, joining student clubs, and building lifelong professional networks. Studying solely from a bedroom can feel deeply isolating, testing motivation even for disciplined learners.

In conclusion, online degrees are a valuable complement that democratizes education, particularly for mature students. Yet for comprehensive personal growth, collaborative research, and practical training, physical university campuses will remain unmatched.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Balanced comparison of accessibility vs. hands-on campus life","Specific subject examples (labs, clinical practice)","Well-paced C1 prose with natural transitions"]}'::jsonb),
('f1030000-0000-4000-8000-000000000017'::uuid, 'multilevel', 'ml_t2', 'Educational Video Games in Classrooms', 'A teachers'' forum is discussing: ''Some educators use gamified apps and educational video games to teach history, coding, and languages, while critics claim games trivialize learning and shorten attention spans. Should schools embrace game-based learning?'' Write an opinion essay.', NULL, 180, 'Integrating video games and gamified platforms into school lessons has sparked lively debate among educators and parents alike. In my opinion, thoughtfully chosen educational games can powerfully enhance student motivation and comprehension when used to supplement, rather than replace, traditional instruction.

Well-designed games turn passive memorization into active problem-solving. Language apps that reward daily streaks encourage consistent practice, while historical or economic simulations let pupils test strategic decisions and observe their consequences firsthand. Instant feedback allows learners to correct mistakes privately without the embarrassment of failing in front of peers, building confidence among quieter students.

However, critics rightly caution against overusing points, digital badges, and flashing rewards. If every classroom task becomes a competition for virtual prizes, students may lose patience for slow, unglamorous work such as reading long novels or writing extended analytical essays. Teachers must therefore select games with clear pedagogical goals, limit screen duration, and follow gameplay with structured group reflection.

Ultimately, game-based learning is a tool whose value depends entirely on instructional design. Used selectively alongside rigorous reading and discussion, it can make challenging subjects both engaging and memorable.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear distinction between active simulation and superficial rewards","Balanced acknowledgment of attention-span concerns","Cohesive argumentation and accurate educational lexis"]}'::jsonb),
('f1030000-0000-4000-8000-000000000018'::uuid, 'multilevel', 'ml_t2', 'Mandatory Volunteering for Students', 'On a civic engagement blog, a reader asks: ''Some high schools require students to complete forty hours of unpaid community service before graduating. Does mandatory volunteering build genuine civic responsibility, or does forcing students to volunteer defeat its purpose?'' Write an opinion essay.', NULL, 180, 'Requiring secondary students to complete community service hours has become a popular graduation policy in many school districts. Although critics argue that forced kindness is a contradiction in terms, I believe mandatory service programs introduce young people to civic life in ways that often spark lasting commitment.

Without a formal requirement, many teenagers never step outside their familiar social circles to witness local needs. Assisting at a neighborhood library, planting trees, or tutoring younger pupils builds empathy and practical teamwork skills that classroom textbooks rarely cultivate. Even students who initially participate only to earn credit frequently discover unexpected satisfaction and continue helping afterward.

That said, poorly organized programs can indeed breed resentment. If schools treat service merely as a bureaucratic checkbox, or fail to accommodate students who already work part-time to support their families, the requirement feels punitive. Offering diverse, flexible placements—and allowing students to propose projects aligned with their own interests—ensures the experience feels meaningful rather than coercive.

In conclusion, structured encouragement is often the gateway to voluntary habit. When thoughtfully managed, school service requirements nurture active, compassionate citizens.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Thoughtful engagement with the paradox of ''mandatory volunteering''","Fair consideration of working students and flexible placement options","Crisp C1 phrasing and clear paragraph unity"]}'::jsonb),
('f1030000-0000-4000-8000-000000000019'::uuid, 'multilevel', 'ml_t2', 'Food Delivery Apps and Home Cooking', 'A health and culture forum asks: ''On-demand food delivery apps have made ordering restaurant meals effortless, but fewer young people are cooking at home. Is the rise of delivery culture a harmless convenience, or a worrying trend for health and budgets?'' Write an opinion essay.', NULL, 180, 'Within a single decade, smartphone delivery apps have turned restaurant meals from an occasional treat into a daily routine for millions of urban residents. While these platforms offer welcome convenience during hectic weeks, I believe overreliance on delivery culture poses serious drawbacks for personal health, finances, and social traditions.

Convenience is undeniably the main appeal. Busy professionals, students preparing for exams, and tired parents appreciate having hot food arrive at their door in thirty minutes. Delivery platforms also help independent neighborhood restaurants reach wider audiences without hiring their own drivers.

Nevertheless, frequent takeout carries hidden costs. Restaurant meals typically contain far more salt, sugar, and oil than home-cooked dishes, contributing to weight gain and long-term health issues. Financially, service fees and markups quietly drain young adults'' monthly budgets, money that could otherwise go toward savings. Beyond nutrition and cost, cooking at home teaches self-reliance and preserves cultural recipes shared across generations around the family table.

In summary, delivery apps work best as an occasional convenience rather than a lifestyle default. Reclaiming simple home cooking protects both physical well-being and household finances.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Multi-dimensional critique covering health, budget, and culinary heritage","Balanced recognition of convenience and local restaurant reach","Natural blog-essay tone with strong topic sentences"]}'::jsonb),
('f1030000-0000-4000-8000-000000000020'::uuid, 'multilevel', 'ml_t2', 'Preserving Local Languages in a Global World', 'On a cultural heritage forum, members are discussing: ''As English dominates global business, science, and the internet, some fear regional and national languages are losing prestige among youth. How important is it to actively protect local languages alongside learning global ones?'' Write an essay.', NULL, 180, 'Globalization and digital media have elevated English into an indispensable bridge for international commerce, diplomacy, and scientific research. While mastering a global language opens vast opportunities, I firmly believe societies must invest equally in preserving and modernizing their local languages.

A language is never merely a neutral tool for exchanging data; it embodies centuries of poetry, humor, historical memory, and community identity. When young people abandon their mother tongue in professional or creative spaces, subtle cultural nuances gradually disappear, creating an unnecessary gap between generations. Thriving national languages anchor citizens in a shared sense of belonging even as they engage globally.

Protecting local languages does not require rejecting international communication. Instead, governments and educators can promote genuine multilingualism by funding high-quality local-language digital content, localized software interfaces, modern scientific terminology, and contemporary literature. When teenagers see their native language used confidently in technology, popular podcasts, and modern cinema, they view it as vibrant and relevant rather than outdated.

In conclusion, linguistic diversity and global integration reinforce rather than oppose each other. Supporting local languages alongside international ones enriches both cultural heritage and meaningful global dialogue.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Strong cultural argument connecting language to identity and modernity","Concrete modernization strategies (tech interfaces, podcasts, cinema)","Elevated C1 vocabulary and cohesive flow"]}'::jsonb),
('f1030000-0000-4000-8000-000000000021'::uuid, 'multilevel', 'ml_t2', 'Car-Free City Centers', 'A city planning blog asks: ''Several historic cities have banned private cars from their central districts to create pedestrian plazas, though some shopkeepers worry about losing customers. Should city centers be closed to private vehicles?'' Write an opinion essay sharing your perspective.', NULL, 180, 'Reclaiming historic downtown streets from private automobiles has become one of the boldest trends in modern urban planning. Despite understandable anxieties among some small business owners, I strongly support pedestrianizing city centers, provided accessible transit alternatives are firmly in place.

Removing private cars transforms congested, noisy districts into vibrant, welcoming public spaces. Cleaner air and quieter streets encourage residents and tourists to linger, walk safely, and dine outdoors. Contrary to initial fears, studies from pedestrianized European and Asian cities repeatedly show that retail foot traffic often increases once wider sidewalks and public plazas replace rows of parked cars.

Of course, abrupt street closures without careful planning can cause genuine hardship. Elderly visitors, people with mobility impairments, and delivery vans supplying local shops still require practical, reliable access. Cities can resolve these concerns by allowing scheduled early-morning deliveries, operating frequent electric shuttle buses around the perimeter, and ensuring smooth, step-free pavements.

Ultimately, city centers belong to people rather than parked metal. With thoughtful transit links and well-managed delivery windows, car-free districts foster healthier communities, stronger local commerce, and more memorable urban life.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Direct response to shopkeeper concerns with urban evidence","Practical exemptions for accessibility and morning deliveries","Vivid yet formal C1 writing style"]}'::jsonb),
('f1030000-0000-4000-8000-000000000022'::uuid, 'multilevel', 'ml_t2', 'Mental Health Days for Students and Staff', 'On a workplace and study forum, a user posted: ''A growing number of schools and companies now allow a limited number of excused mental health days without requiring a doctor''s note. Is this a progressive step toward well-being, or could the policy be easily abused?'' Write an opinion essay.', NULL, 180, 'Recognizing psychological well-being as equal in importance to physical health has led some progressive institutions to introduce dedicated mental health days. In my view, offering a modest number of self-declared rest days is a compassionate, practical policy whose benefits far outweigh minor risks of misuse.

Chronic stress rarely announces itself with a high fever, yet prolonged exhaustion severely impairs concentration, sound judgment, and physical immunity. Allowing a student or employee to take an occasional restorative day before reaching total burnout prevents far longer absences later in the year. Removing the requirement for an official clinic visit also avoids overwhelming busy doctors with routine stress notes.

Skeptics worry that some individuals might treat mental health days as extra unscheduled holidays. While isolated abuse is certainly possible, capping such leave at two or three days per term or year keeps expectations transparent. In truth, organizations that trust their members typically foster higher honesty, accountability, and loyalty than workplaces governed by rigid suspicion.

In conclusion, treating mental fatigue proactively strengthens both human welfare and long-term productivity. Clear limits paired with institutional trust make mental health days a sensible modern standard.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear thesis defending mental health days with sensible caps","Practical point on reducing unnecessary clinic burden","Cohesive, empathetic, and analytical register"]}'::jsonb),
('f1030000-0000-4000-8000-000000000023'::uuid, 'multilevel', 'ml_t2', 'Transparency in Influencer Marketing', 'A media literacy forum asks: ''Social media influencers regularly promote skincare, gadgets, and financial apps to young followers without always stating they are being paid. Should strict disclosure laws and penalties apply to online influencers just like traditional advertisers?'' Write an opinion essay.', NULL, 180, 'Influencer marketing has steadily blurred the boundary between authentic personal recommendations and paid commercial advertising. Because young social media audiences often view favorite creators as trusted friends, I firmly believe influencers should face strict legal disclosure rules comparable to traditional media outlets.

When a television commercial airs, viewers instinctively recognize its persuasive commercial intent. By contrast, a casual video recorded in a creator''s bedroom disguises paid sponsorship as spontaneous, disinterested enthusiasm. Without clear labels, followers—especially impressionable teenagers—may purchase ineffective beauty products, dubious supplements, or risky financial services believing the endorsement is purely objective.

Enforcing clear advertising rules protects consumers without stifling creative freedom. Regulators and platforms can require prominent, unambiguous tags such as ''Paid Partnership'' at the very start of posts and short videos, backed by meaningful financial fines for repeat offenders. Honest creators actually benefit from transparency too, since clear disclosure builds lasting credibility with audiences who value personal integrity over hidden deals.

In summary, online influence carries real commercial responsibility. Applying consistent advertising standards to social media ensures fair market competition and empowers young consumers to evaluate sponsored content critically.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Sharp contrast between traditional ads and parasocial influencer trust","Clear regulatory and platform-level remedies","Accurate media-literacy vocabulary"]}'::jsonb),
('f1030000-0000-4000-8000-000000000024'::uuid, 'multilevel', 'ml_t2', 'Subsidizing Household Solar Energy', 'An energy and environment blog asks: ''Installing rooftop solar panels remains expensive for ordinary families, even in sunny regions. Should governments use public funds to subsidize household solar panels, or invest only in large utility-scale power plants?'' Write an opinion essay.', NULL, 180, 'Transitioning away from fossil fuels requires massive investment in renewable electricity, yet policymakers frequently disagree on where public funds achieve the greatest impact. In my opinion, governments should support both utility-scale solar farms and targeted subsidies for household rooftops.

Large solar plants undeniably generate electricity at lower cost per megawatt than individual home installations. However, relying exclusively on distant power stations leaves communities vulnerable to grid bottlenecks and long-distance transmission losses. Rooftop panels generate clean power directly where it is consumed, easing peak daytime demand on aging local transformers during scorching summer afternoons.

Because steep upfront installation costs deter middle- and low-income families, smart public support is essential. Rather than offering flat rebates that mainly benefit wealthy homeowners, governments can provide zero-interest green loans, targeted tax credits, and fair feed-in tariffs that pay households for surplus electricity sent back to the grid. Over time, falling monthly utility bills repay the initial investment and build lasting public enthusiasm for clean energy.

In conclusion, decentralized rooftop generation complements large-scale renewables effectively. Targeted household subsidies accelerate national decarbonization while making energy networks more resilient and equitable.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Technical awareness of transmission losses and peak grid demand","Equitable financing suggestions (zero-interest loans, feed-in tariffs)","Cohesive C1 analytical writing"]}'::jsonb),
('f1030000-0000-4000-8000-000000000025'::uuid, 'multilevel', 'ml_t2', 'Standardized Exams vs. Holistic Admissions', 'An education debate forum posted: ''Many universities select applicants almost entirely through standardized entrance exams, while others also consider essays, interviews, and extracurricular achievements. Which admission system is fairer and more effective?'' Write an opinion essay.', NULL, 180, 'How universities select incoming students shapes not only campus quality but also fairness across society. While holistic admissions aim to evaluate the whole person, I believe standardized entrance exams—supplemented by limited qualitative checks—remain the fairer foundation for most education systems.

Standardized tests provide an objective, transparent benchmark that compares applicants from vastly different schools on equal terms. A talented student from a modest rural background who achieves top exam scores cannot easily be overlooked due to subjective bias or lack of prestigious connections. Clear scoring criteria also minimize corruption and nepotism in competitive degree programs.

Admittedly, a single exam day cannot measure creativity, perseverance, or teamwork, and wealthy families can afford expensive test-prep tutors. Purely holistic systems, however, often widen inequality even further: expensive extracurriculars, polished essays, and unpaid internships favor affluent applicants far more than transparent academic tests. A balanced model—relying primarily on standardized scores while using interviews or portfolios only for specialized fields like architecture or medicine—captures the strengths of both approaches.

In conclusion, objective testing remains the strongest safeguard of meritocracy when paired with targeted assessments where genuinely relevant.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Nuanced defense of standardized exams on equity and anti-bias grounds","Acknowledgment of test-prep inequality and specialized exceptions","Logical progression and C1 academic register"]}'::jsonb),
('f1030000-0000-4000-8000-000000000026'::uuid, 'multilevel', 'ml_t2', 'Co-Living Spaces for Young Professionals', 'An urban lifestyle blog asks: ''With city rents rising rapidly, purpose-built co-living apartments—offering private bedrooms alongside shared kitchens and workspaces—are becoming popular among young professionals. Are co-living spaces a positive housing solution or a sign of declining living standards?'' Write your essay.', NULL, 180, 'Skyrocketing urban rents have forced many young workers to delay independent living or endure exhausting daily commutes. In this context, modern co-living developments have emerged as a pragmatic housing model that offers genuine social and financial benefits, provided basic quality standards are strictly maintained.

For newcomers arriving in an expensive city, co-living solves several practical headaches at once. Flexible leases, inclusive utility bills, and furnished common areas lower upfront moving costs dramatically. Shared lounges and quiet coworking rooms also combat the social loneliness that frequently affects young remote workers living alone in cramped studio flats.

Critics legitimately worry that commercial developers might use co-living as an excuse to shrink private living space while charging high per-square-meter prices. Furthermore, shared kitchens and noise levels rarely suit families with children or residents seeking long-term stability. Municipalities should therefore enforce minimum bedroom sizes, proper soundproofing rules, and transparent pricing so co-living remains an affordable stepping stone rather than an exploitative trend.

Ultimately, co-living is neither a universal housing ideal nor a failure. When properly regulated, it provides young professionals with an accessible, community-oriented entry point into vibrant city life.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear evaluation of affordability and anti-loneliness benefits","Fair critique of micro-unit exploitation and family unsuitability","Balanced conclusion with regulatory conditions"]}'::jsonb),
('f1030000-0000-4000-8000-000000000027'::uuid, 'multilevel', 'ml_t2', 'Citizen Science in Environmental Monitoring', 'A science and society blog asks: ''From tracking bird migrations to reporting local air quality via smartphone apps, ordinary citizens are increasingly contributing data to scientific research. How valuable is citizen science, and should scientists rely on public data?'' Write an opinion essay.', NULL, 180, 'Digital tools have opened scientific research to millions of enthusiastic amateurs through collaborative projects known as citizen science. While data collected by non-specialists certainly requires careful verification, I believe public participation is an invaluable asset to modern environmental monitoring.

Professional researchers face strict limits on funding, staff, and travel, making continuous nationwide observation nearly impossible. Mobilizing thousands of trained volunteers across neighborhoods, forests, and coastlines allows scientists to gather vast datasets spanning multiple seasons and continents. Ordinary residents are often the very first to notice unusual algal blooms, declining insect populations, or illegal industrial dumping near their homes.

Skeptics rightly point out that amateur observations can contain species identification errors or uneven geographic coverage. Fortunately, modern verification methods address these weaknesses effectively. Smartphone apps can require timestamped photographs, cross-check entries with automated recognition algorithms, and route uncertain sightings to expert reviewers. In addition, participating in real research deepens public scientific literacy, turning passive citizens into informed environmental stewards.

In conclusion, citizen science does not replace rigorous laboratory work; it amplifies it. When paired with smart validation protocols, public collaboration strengthens both ecological knowledge and community engagement.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear explanation of scale advantages in ecological monitoring","Practical data-validation solutions addressing accuracy concerns","Precise scientific and civic vocabulary"]}'::jsonb),
('f1030000-0000-4000-8000-000000000028'::uuid, 'multilevel', 'ml_t2', 'Automated Chatbots vs. Human Support', 'A consumer tech forum is debating: ''Banks, airlines, and online stores increasingly rely on automated chatbots before letting customers speak to a human agent. Do chatbots improve customer service efficiency, or do they mainly frustrate users?'' Write an opinion essay for the forum.', NULL, 180, 'Automated customer-service chatbots have become unavoidable across banking, travel, and e-commerce platforms. Although well-designed bots handle simple inquiries efficiently, I believe companies undermine customer trust when they trap users in endless automated loops without easy access to human agents.

For routine tasks, automation genuinely benefits both sides. Checking a parcel''s delivery status, resetting a password, or confirming opening hours takes seconds via a chatbot, sparing customers long telephone queues at midnight. Automating repetitive questions also frees human staff to focus on intricate problems that require judgment.

Frustration arises when corporations treat chatbots as a total replacement for human empathy rather than a first filter. When a flight is canceled or an unauthorized charge appears, rigid scripts cannot interpret urgency or offer creative exceptions. Worse still, hiding phone numbers or forcing users to repeat details multiple times signals that a company values cost-cutting over customer care. A clear ''speak to an agent'' option should always remain one click away.

In summary, chatbots work best as helpful assistants for simple queries. Blending fast automation with accessible human expertise creates truly responsive service.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Balanced distinction between routine automation and complex empathy","Relatable consumer examples (canceled flights, billing errors)","Crisp, engaging forum-essay prose"]}'::jsonb),
('f1030000-0000-4000-8000-000000000029'::uuid, 'multilevel', 'ml_t2', 'Transforming Public Libraries into Digital Hubs', 'A community development blog asks: ''With information available instantly online, some argue public libraries are outdated and expensive to maintain. Should cities close traditional libraries, or transform them into modern digital and community hubs?'' Write an opinion essay.', NULL, 180, 'As search engines and e-books make information accessible from home, some fiscal critics question the relevance of public libraries. Far from being obsolete relics, I firmly believe libraries remain vital civic anchors that should be modernized into inclusive digital and community hubs.

Not every resident enjoys quiet study space, high-speed internet, or expensive software at home. Public libraries provide free computers, reliable Wi-Fi, and calm reading rooms where students can prepare for exams and job seekers can draft applications. Unlike cafes or shopping malls, libraries are among the few remaining indoor spaces where citizens are welcome without spending money.

Modernizing libraries does not mean abandoning printed collections; rather, it expands their mission. Cities can equip branches with podcast studios, coding workshops for children, digital-literacy classes for seniors, and local history archives. Trained librarians also play an essential role in helping citizens navigate misinformation and locate credible sources in an overwhelming digital landscape.

In conclusion, closing libraries would widen educational and social inequality. Investing in libraries as adaptable community hubs preserves free access to knowledge, technology, and human connection for everyone.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Strong defense of libraries as rare non-commercial public spaces","Concrete modernization ideas (coding workshops, senior digital literacy)","Cohesive C1 structure and persuasive conclusion"]}'::jsonb),
('f1030000-0000-4000-8000-000000000030'::uuid, 'multilevel', 'ml_t2', 'Eco-Tourism and Heritage Preservation', 'A travel and sustainability forum asks: ''Historic Silk Road cities and fragile natural sites attract growing numbers of international tourists, boosting local incomes yet risking overcrowding and wear. How can regions balance tourism growth with cultural and environmental preservation?'' Write an opinion essay.', NULL, 180, 'Rising international travel brings welcome jobs and global visibility to historic cities and scenic landscapes, yet unchecked visitor numbers can quickly erode the very treasures travelers come to admire. In my view, sustainable tourism requires shifting focus from sheer visitor volume toward high-value, carefully managed eco-tourism.

Mass tourism frequently overwhelms fragile local infrastructure. Historic monuments suffer physical wear from constant crowds, seasonal water supplies face severe strain, and traditional neighborhoods risk losing their authentic character when artisan workshops are replaced by identical souvenir stalls. Short-term economic gains mean very little if irreplaceable heritage sites deteriorate permanently.

Fortunately, thoughtful management can align local profit with long-term preservation. Authorities can introduce timed entry tickets at sensitive monuments, cap daily visitor numbers in fragile mountain valleys, and reinvest tourism taxes directly into conservation and traditional craftsmanship. Encouraging travelers to visit during quieter shoulder seasons and stay in locally owned guesthouses spreads income more evenly across communities while reducing peak overcrowding.

In conclusion, tourism growth and heritage preservation need not conflict. By prioritizing quality over quantity and empowering local residents, destinations can share their culture proudly with future generations.', '{"cefr_target":"B2–C1","task_label":"Task 2 (Forum Opinion Essay)","key_features":["Clear distinction between mass-volume tourism and sustainable management","Actionable solutions (timed entry, shoulder-season travel, local guesthouses)","Rich C1 lexis and smooth paragraph coherence"]}'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  task_type = EXCLUDED.task_type,
  title = EXCLUDED.title,
  prompt_text = EXCLUDED.prompt_text,
  min_words = EXCLUDED.min_words,
  sample_answer = EXCLUDED.sample_answer,
  rubric_json = EXCLUDED.rubric_json;
