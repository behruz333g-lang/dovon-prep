-- Multilevel Listening Paper 15 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-0000000001eb'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''m trying to book a hot-desk pod in the Innovation Hub for this afternoon, but the online calendar shows every pod as occupied.
Receptionist: Let me refresh the internal booking list. Oh, a visiting robotics team finished their sprint early and checked out of Pod Six ten minutes ago, so it''s open now if you have your visitor badge.
Visitor: Great, here''s my pass.

Extract 2
Woman: Hi, is this the craft market security office? I misplaced my leather satchel near the pottery stalls around eleven-thirty.
Man: A leather satchel was turned in a short while ago, though it has a brass buckle and a folded wool scarf tucked inside.
Woman: Hmm, mine has a silver zip and only a sketchbook and a thermos. I''ll check by the artisan bakery stand then.

Extract 3
Announcement: Attention research park guests. Due to scheduled power-grid testing in the Engineering Wing, the afternoon robotics demonstration will not run in Lab B today. Visitors holding guest passes may watch the live demonstration in the Atrium Auditorium on the ground floor instead.

Extract 4
Man: Good morning, I''d like to buy two hand-painted ceramic mugs and a woven linen table runner.
Woman: Certainly. The mugs are eleven pounds each, and the linen runner is eighteen pounds. I can wrap them in recycled paper for you free of charge if you''re taking the bus home.

Extract 5
Woman: Hey Jasur, are we still meeting at the 3D-printing showcase at three-thirty?
Man: Actually, my lab supervisor asked me to calibrate the optical sensors before the evening inspection, so I''ll be tied up until four. Could we meet at the craft market''s tea pavilion at four-fifteen instead?
Woman: Sure thing—take your time with the sensors, and I''ll grab us a table at four-fifteen.

Extract 6
Man: Research Park conference desk, good afternoon.
Caller: Hi, I registered for Thursday''s clean-energy seminar at ten o''clock under the name Tursunov. Could I switch to Friday''s session?
Man: Friday morning is full, I''m afraid, but we have seats left for Friday afternoon at two-thirty in Lecture Room C.
Caller: Friday at two-thirty works well for me, thank you.

Extract 7
Woman: Excuse me, does the campus shuttle bus still pick up outside the Glass Atrium?
Man: Not this week, because they''re laying new cycle lanes along that road. You need to walk past the sculpture garden to the corner of Maple Avenue, where the temporary bus pole is standing.

Extract 8
Announcement: Please remember to keep all food and open coffee cups out of the clean-room viewing gallery. Even tiny crumbs or liquid spills near the airlock doors can trigger the particle sensors.', NULL, 'Extract 1: Why can the visitor use Pod Six this afternoon?', '["The online calendar had not been activated.","A previous team checked out ahead of schedule.","Extra hot-desk pods were opened today.","The receptionist reserved a private room for them."]'::jsonb, 'A previous team checked out ahead of schedule.', 'The receptionist says a visiting robotics team finished their sprint early and checked out ten minutes ago.', 'easy', 'ml-l-15-p1', 'Everyday Situations at the University Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001ec'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''m trying to book a hot-desk pod in the Innovation Hub for this afternoon, but the online calendar shows every pod as occupied.
Receptionist: Let me refresh the internal booking list. Oh, a visiting robotics team finished their sprint early and checked out of Pod Six ten minutes ago, so it''s open now if you have your visitor badge.
Visitor: Great, here''s my pass.

Extract 2
Woman: Hi, is this the craft market security office? I misplaced my leather satchel near the pottery stalls around eleven-thirty.
Man: A leather satchel was turned in a short while ago, though it has a brass buckle and a folded wool scarf tucked inside.
Woman: Hmm, mine has a silver zip and only a sketchbook and a thermos. I''ll check by the artisan bakery stand then.

Extract 3
Announcement: Attention research park guests. Due to scheduled power-grid testing in the Engineering Wing, the afternoon robotics demonstration will not run in Lab B today. Visitors holding guest passes may watch the live demonstration in the Atrium Auditorium on the ground floor instead.

Extract 4
Man: Good morning, I''d like to buy two hand-painted ceramic mugs and a woven linen table runner.
Woman: Certainly. The mugs are eleven pounds each, and the linen runner is eighteen pounds. I can wrap them in recycled paper for you free of charge if you''re taking the bus home.

Extract 5
Woman: Hey Jasur, are we still meeting at the 3D-printing showcase at three-thirty?
Man: Actually, my lab supervisor asked me to calibrate the optical sensors before the evening inspection, so I''ll be tied up until four. Could we meet at the craft market''s tea pavilion at four-fifteen instead?
Woman: Sure thing—take your time with the sensors, and I''ll grab us a table at four-fifteen.

Extract 6
Man: Research Park conference desk, good afternoon.
Caller: Hi, I registered for Thursday''s clean-energy seminar at ten o''clock under the name Tursunov. Could I switch to Friday''s session?
Man: Friday morning is full, I''m afraid, but we have seats left for Friday afternoon at two-thirty in Lecture Room C.
Caller: Friday at two-thirty works well for me, thank you.

Extract 7
Woman: Excuse me, does the campus shuttle bus still pick up outside the Glass Atrium?
Man: Not this week, because they''re laying new cycle lanes along that road. You need to walk past the sculpture garden to the corner of Maple Avenue, where the temporary bus pole is standing.

Extract 8
Announcement: Please remember to keep all food and open coffee cups out of the clean-room viewing gallery. Even tiny crumbs or liquid spills near the airlock doors can trigger the particle sensors.', NULL, 'Extract 2: Why does the woman decide to look near the artisan bakery stand?', '["The security office is closing for lunch.","A stallholder saw her satchel by the bakery.","The satchel handed in does not match hers.","Her sketchbook was found at the pottery stalls."]'::jsonb, 'The satchel handed in does not match hers.', 'The handed-in satchel has a brass buckle and scarf, whereas hers has a silver zip, a sketchbook, and a thermos.', 'easy', 'ml-l-15-p1', 'Everyday Situations at the University Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001ed'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''m trying to book a hot-desk pod in the Innovation Hub for this afternoon, but the online calendar shows every pod as occupied.
Receptionist: Let me refresh the internal booking list. Oh, a visiting robotics team finished their sprint early and checked out of Pod Six ten minutes ago, so it''s open now if you have your visitor badge.
Visitor: Great, here''s my pass.

Extract 2
Woman: Hi, is this the craft market security office? I misplaced my leather satchel near the pottery stalls around eleven-thirty.
Man: A leather satchel was turned in a short while ago, though it has a brass buckle and a folded wool scarf tucked inside.
Woman: Hmm, mine has a silver zip and only a sketchbook and a thermos. I''ll check by the artisan bakery stand then.

Extract 3
Announcement: Attention research park guests. Due to scheduled power-grid testing in the Engineering Wing, the afternoon robotics demonstration will not run in Lab B today. Visitors holding guest passes may watch the live demonstration in the Atrium Auditorium on the ground floor instead.

Extract 4
Man: Good morning, I''d like to buy two hand-painted ceramic mugs and a woven linen table runner.
Woman: Certainly. The mugs are eleven pounds each, and the linen runner is eighteen pounds. I can wrap them in recycled paper for you free of charge if you''re taking the bus home.

Extract 5
Woman: Hey Jasur, are we still meeting at the 3D-printing showcase at three-thirty?
Man: Actually, my lab supervisor asked me to calibrate the optical sensors before the evening inspection, so I''ll be tied up until four. Could we meet at the craft market''s tea pavilion at four-fifteen instead?
Woman: Sure thing—take your time with the sensors, and I''ll grab us a table at four-fifteen.

Extract 6
Man: Research Park conference desk, good afternoon.
Caller: Hi, I registered for Thursday''s clean-energy seminar at ten o''clock under the name Tursunov. Could I switch to Friday''s session?
Man: Friday morning is full, I''m afraid, but we have seats left for Friday afternoon at two-thirty in Lecture Room C.
Caller: Friday at two-thirty works well for me, thank you.

Extract 7
Woman: Excuse me, does the campus shuttle bus still pick up outside the Glass Atrium?
Man: Not this week, because they''re laying new cycle lanes along that road. You need to walk past the sculpture garden to the corner of Maple Avenue, where the temporary bus pole is standing.

Extract 8
Announcement: Please remember to keep all food and open coffee cups out of the clean-room viewing gallery. Even tiny crumbs or liquid spills near the airlock doors can trigger the particle sensors.', NULL, 'Extract 3: Where will the afternoon robotics demonstration take place?', '["In Lab B of the Engineering Wing","Outside the main craft marquee","In the Atrium Auditorium on the ground floor","On the second floor of the Innovation Hub"]'::jsonb, 'In the Atrium Auditorium on the ground floor', 'Because of power-grid testing in the Engineering Wing, the demonstration moved to the Atrium Auditorium.', 'easy', 'ml-l-15-p1', 'Everyday Situations at the University Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001ee'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''m trying to book a hot-desk pod in the Innovation Hub for this afternoon, but the online calendar shows every pod as occupied.
Receptionist: Let me refresh the internal booking list. Oh, a visiting robotics team finished their sprint early and checked out of Pod Six ten minutes ago, so it''s open now if you have your visitor badge.
Visitor: Great, here''s my pass.

Extract 2
Woman: Hi, is this the craft market security office? I misplaced my leather satchel near the pottery stalls around eleven-thirty.
Man: A leather satchel was turned in a short while ago, though it has a brass buckle and a folded wool scarf tucked inside.
Woman: Hmm, mine has a silver zip and only a sketchbook and a thermos. I''ll check by the artisan bakery stand then.

Extract 3
Announcement: Attention research park guests. Due to scheduled power-grid testing in the Engineering Wing, the afternoon robotics demonstration will not run in Lab B today. Visitors holding guest passes may watch the live demonstration in the Atrium Auditorium on the ground floor instead.

Extract 4
Man: Good morning, I''d like to buy two hand-painted ceramic mugs and a woven linen table runner.
Woman: Certainly. The mugs are eleven pounds each, and the linen runner is eighteen pounds. I can wrap them in recycled paper for you free of charge if you''re taking the bus home.

Extract 5
Woman: Hey Jasur, are we still meeting at the 3D-printing showcase at three-thirty?
Man: Actually, my lab supervisor asked me to calibrate the optical sensors before the evening inspection, so I''ll be tied up until four. Could we meet at the craft market''s tea pavilion at four-fifteen instead?
Woman: Sure thing—take your time with the sensors, and I''ll grab us a table at four-fifteen.

Extract 6
Man: Research Park conference desk, good afternoon.
Caller: Hi, I registered for Thursday''s clean-energy seminar at ten o''clock under the name Tursunov. Could I switch to Friday''s session?
Man: Friday morning is full, I''m afraid, but we have seats left for Friday afternoon at two-thirty in Lecture Room C.
Caller: Friday at two-thirty works well for me, thank you.

Extract 7
Woman: Excuse me, does the campus shuttle bus still pick up outside the Glass Atrium?
Man: Not this week, because they''re laying new cycle lanes along that road. You need to walk past the sculpture garden to the corner of Maple Avenue, where the temporary bus pole is standing.

Extract 8
Announcement: Please remember to keep all food and open coffee cups out of the clean-room viewing gallery. Even tiny crumbs or liquid spills near the airlock doors can trigger the particle sensors.', NULL, 'Extract 4: How much will the man pay in total?', '["Twenty-nine pounds","Thirty-six pounds","Forty pounds","Forty-two pounds"]'::jsonb, 'Forty pounds', 'Two ceramic mugs at eleven pounds each (22 pounds) plus the linen runner (18 pounds) equals forty pounds.', 'easy', 'ml-l-15-p1', 'Everyday Situations at the University Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001ef'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''m trying to book a hot-desk pod in the Innovation Hub for this afternoon, but the online calendar shows every pod as occupied.
Receptionist: Let me refresh the internal booking list. Oh, a visiting robotics team finished their sprint early and checked out of Pod Six ten minutes ago, so it''s open now if you have your visitor badge.
Visitor: Great, here''s my pass.

Extract 2
Woman: Hi, is this the craft market security office? I misplaced my leather satchel near the pottery stalls around eleven-thirty.
Man: A leather satchel was turned in a short while ago, though it has a brass buckle and a folded wool scarf tucked inside.
Woman: Hmm, mine has a silver zip and only a sketchbook and a thermos. I''ll check by the artisan bakery stand then.

Extract 3
Announcement: Attention research park guests. Due to scheduled power-grid testing in the Engineering Wing, the afternoon robotics demonstration will not run in Lab B today. Visitors holding guest passes may watch the live demonstration in the Atrium Auditorium on the ground floor instead.

Extract 4
Man: Good morning, I''d like to buy two hand-painted ceramic mugs and a woven linen table runner.
Woman: Certainly. The mugs are eleven pounds each, and the linen runner is eighteen pounds. I can wrap them in recycled paper for you free of charge if you''re taking the bus home.

Extract 5
Woman: Hey Jasur, are we still meeting at the 3D-printing showcase at three-thirty?
Man: Actually, my lab supervisor asked me to calibrate the optical sensors before the evening inspection, so I''ll be tied up until four. Could we meet at the craft market''s tea pavilion at four-fifteen instead?
Woman: Sure thing—take your time with the sensors, and I''ll grab us a table at four-fifteen.

Extract 6
Man: Research Park conference desk, good afternoon.
Caller: Hi, I registered for Thursday''s clean-energy seminar at ten o''clock under the name Tursunov. Could I switch to Friday''s session?
Man: Friday morning is full, I''m afraid, but we have seats left for Friday afternoon at two-thirty in Lecture Room C.
Caller: Friday at two-thirty works well for me, thank you.

Extract 7
Woman: Excuse me, does the campus shuttle bus still pick up outside the Glass Atrium?
Man: Not this week, because they''re laying new cycle lanes along that road. You need to walk past the sculpture garden to the corner of Maple Avenue, where the temporary bus pole is standing.

Extract 8
Announcement: Please remember to keep all food and open coffee cups out of the clean-room viewing gallery. Even tiny crumbs or liquid spills near the airlock doors can trigger the particle sensors.', NULL, 'Extract 5: Why does Jasur ask to meet at four-fifteen instead?', '["He needs to calibrate lab equipment first.","The 3D-printing showcase was delayed.","He wants to buy tea before the market closes.","His supervisor scheduled an unscheduled meeting."]'::jsonb, 'He needs to calibrate lab equipment first.', 'Jasur says his lab supervisor asked him to calibrate the optical sensors before the evening inspection.', 'easy', 'ml-l-15-p1', 'Everyday Situations at the University Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001f0'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''m trying to book a hot-desk pod in the Innovation Hub for this afternoon, but the online calendar shows every pod as occupied.
Receptionist: Let me refresh the internal booking list. Oh, a visiting robotics team finished their sprint early and checked out of Pod Six ten minutes ago, so it''s open now if you have your visitor badge.
Visitor: Great, here''s my pass.

Extract 2
Woman: Hi, is this the craft market security office? I misplaced my leather satchel near the pottery stalls around eleven-thirty.
Man: A leather satchel was turned in a short while ago, though it has a brass buckle and a folded wool scarf tucked inside.
Woman: Hmm, mine has a silver zip and only a sketchbook and a thermos. I''ll check by the artisan bakery stand then.

Extract 3
Announcement: Attention research park guests. Due to scheduled power-grid testing in the Engineering Wing, the afternoon robotics demonstration will not run in Lab B today. Visitors holding guest passes may watch the live demonstration in the Atrium Auditorium on the ground floor instead.

Extract 4
Man: Good morning, I''d like to buy two hand-painted ceramic mugs and a woven linen table runner.
Woman: Certainly. The mugs are eleven pounds each, and the linen runner is eighteen pounds. I can wrap them in recycled paper for you free of charge if you''re taking the bus home.

Extract 5
Woman: Hey Jasur, are we still meeting at the 3D-printing showcase at three-thirty?
Man: Actually, my lab supervisor asked me to calibrate the optical sensors before the evening inspection, so I''ll be tied up until four. Could we meet at the craft market''s tea pavilion at four-fifteen instead?
Woman: Sure thing—take your time with the sensors, and I''ll grab us a table at four-fifteen.

Extract 6
Man: Research Park conference desk, good afternoon.
Caller: Hi, I registered for Thursday''s clean-energy seminar at ten o''clock under the name Tursunov. Could I switch to Friday''s session?
Man: Friday morning is full, I''m afraid, but we have seats left for Friday afternoon at two-thirty in Lecture Room C.
Caller: Friday at two-thirty works well for me, thank you.

Extract 7
Woman: Excuse me, does the campus shuttle bus still pick up outside the Glass Atrium?
Man: Not this week, because they''re laying new cycle lanes along that road. You need to walk past the sculpture garden to the corner of Maple Avenue, where the temporary bus pole is standing.

Extract 8
Announcement: Please remember to keep all food and open coffee cups out of the clean-room viewing gallery. Even tiny crumbs or liquid spills near the airlock doors can trigger the particle sensors.', NULL, 'Extract 6: When will the caller attend the clean-energy seminar?', '["Thursday at 10:00 a.m.","Friday at 10:00 a.m.","Friday at 2:30 p.m.","Thursday at 2:30 p.m."]'::jsonb, 'Friday at 2:30 p.m.', 'Friday morning is full, so the caller accepts seats for Friday afternoon at two-thirty.', 'easy', 'ml-l-15-p1', 'Everyday Situations at the University Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001f1'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''m trying to book a hot-desk pod in the Innovation Hub for this afternoon, but the online calendar shows every pod as occupied.
Receptionist: Let me refresh the internal booking list. Oh, a visiting robotics team finished their sprint early and checked out of Pod Six ten minutes ago, so it''s open now if you have your visitor badge.
Visitor: Great, here''s my pass.

Extract 2
Woman: Hi, is this the craft market security office? I misplaced my leather satchel near the pottery stalls around eleven-thirty.
Man: A leather satchel was turned in a short while ago, though it has a brass buckle and a folded wool scarf tucked inside.
Woman: Hmm, mine has a silver zip and only a sketchbook and a thermos. I''ll check by the artisan bakery stand then.

Extract 3
Announcement: Attention research park guests. Due to scheduled power-grid testing in the Engineering Wing, the afternoon robotics demonstration will not run in Lab B today. Visitors holding guest passes may watch the live demonstration in the Atrium Auditorium on the ground floor instead.

Extract 4
Man: Good morning, I''d like to buy two hand-painted ceramic mugs and a woven linen table runner.
Woman: Certainly. The mugs are eleven pounds each, and the linen runner is eighteen pounds. I can wrap them in recycled paper for you free of charge if you''re taking the bus home.

Extract 5
Woman: Hey Jasur, are we still meeting at the 3D-printing showcase at three-thirty?
Man: Actually, my lab supervisor asked me to calibrate the optical sensors before the evening inspection, so I''ll be tied up until four. Could we meet at the craft market''s tea pavilion at four-fifteen instead?
Woman: Sure thing—take your time with the sensors, and I''ll grab us a table at four-fifteen.

Extract 6
Man: Research Park conference desk, good afternoon.
Caller: Hi, I registered for Thursday''s clean-energy seminar at ten o''clock under the name Tursunov. Could I switch to Friday''s session?
Man: Friday morning is full, I''m afraid, but we have seats left for Friday afternoon at two-thirty in Lecture Room C.
Caller: Friday at two-thirty works well for me, thank you.

Extract 7
Woman: Excuse me, does the campus shuttle bus still pick up outside the Glass Atrium?
Man: Not this week, because they''re laying new cycle lanes along that road. You need to walk past the sculpture garden to the corner of Maple Avenue, where the temporary bus pole is standing.

Extract 8
Announcement: Please remember to keep all food and open coffee cups out of the clean-room viewing gallery. Even tiny crumbs or liquid spills near the airlock doors can trigger the particle sensors.', NULL, 'Extract 7: Where must the woman go to catch the campus shuttle bus?', '["Outside the Glass Atrium","Inside the sculpture garden","To the corner of Maple Avenue","Behind the Engineering Wing"]'::jsonb, 'To the corner of Maple Avenue', 'Due to cycle-lane roadworks, the temporary bus pole is at the corner of Maple Avenue past the sculpture garden.', 'easy', 'ml-l-15-p1', 'Everyday Situations at the University Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001f2'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''m trying to book a hot-desk pod in the Innovation Hub for this afternoon, but the online calendar shows every pod as occupied.
Receptionist: Let me refresh the internal booking list. Oh, a visiting robotics team finished their sprint early and checked out of Pod Six ten minutes ago, so it''s open now if you have your visitor badge.
Visitor: Great, here''s my pass.

Extract 2
Woman: Hi, is this the craft market security office? I misplaced my leather satchel near the pottery stalls around eleven-thirty.
Man: A leather satchel was turned in a short while ago, though it has a brass buckle and a folded wool scarf tucked inside.
Woman: Hmm, mine has a silver zip and only a sketchbook and a thermos. I''ll check by the artisan bakery stand then.

Extract 3
Announcement: Attention research park guests. Due to scheduled power-grid testing in the Engineering Wing, the afternoon robotics demonstration will not run in Lab B today. Visitors holding guest passes may watch the live demonstration in the Atrium Auditorium on the ground floor instead.

Extract 4
Man: Good morning, I''d like to buy two hand-painted ceramic mugs and a woven linen table runner.
Woman: Certainly. The mugs are eleven pounds each, and the linen runner is eighteen pounds. I can wrap them in recycled paper for you free of charge if you''re taking the bus home.

Extract 5
Woman: Hey Jasur, are we still meeting at the 3D-printing showcase at three-thirty?
Man: Actually, my lab supervisor asked me to calibrate the optical sensors before the evening inspection, so I''ll be tied up until four. Could we meet at the craft market''s tea pavilion at four-fifteen instead?
Woman: Sure thing—take your time with the sensors, and I''ll grab us a table at four-fifteen.

Extract 6
Man: Research Park conference desk, good afternoon.
Caller: Hi, I registered for Thursday''s clean-energy seminar at ten o''clock under the name Tursunov. Could I switch to Friday''s session?
Man: Friday morning is full, I''m afraid, but we have seats left for Friday afternoon at two-thirty in Lecture Room C.
Caller: Friday at two-thirty works well for me, thank you.

Extract 7
Woman: Excuse me, does the campus shuttle bus still pick up outside the Glass Atrium?
Man: Not this week, because they''re laying new cycle lanes along that road. You need to walk past the sculpture garden to the corner of Maple Avenue, where the temporary bus pole is standing.

Extract 8
Announcement: Please remember to keep all food and open coffee cups out of the clean-room viewing gallery. Even tiny crumbs or liquid spills near the airlock doors can trigger the particle sensors.', NULL, 'Extract 8: Why are food and drinks banned from the viewing gallery?', '["There are no rubbish bins inside the gallery.","Crumbs or spills can set off particle sensors.","Visitors might damage the glass viewing windows.","Researchers require total silence near the airlock."]'::jsonb, 'Crumbs or spills can set off particle sensors.', 'The announcement warns that even tiny crumbs or spills near the airlock doors can trigger the particle sensors.', 'easy', 'ml-l-15-p1', 'Everyday Situations at the University Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001f3'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and thank you for helping host today''s University Research Park Open House and Artisan Craft Market. Before we welcome visitors at the gates, let''s run through a few final updates.

First, our welcome keynote by the Vice-Chancellor was printed in the programme for nine-forty-five, but the solar-car demonstration ran slightly long during setup, so the keynote will now begin at ten o''clock on the central terrace. Early arrivals can already browse the handmade jewellery stalls.

Second, every volunteer guide needs to wear a clear lanyard from the logistics tent. We originally ordered blue straps for the park team, yet only gold straps arrived in time, so please wear a gold lanyard when answering questions.

Third, the youth woodworking workshop has moved because the courtyard awning is being repaired. Instead of setting up beside the fountain, instructors will host the carving tables inside the pavilion, which has plenty of natural light.

Fourth, Dr. Lin''s talk on biodegradable packaging materials is scheduled for one-thirty in Lab Eight. While external guests normally pay four pounds for industry briefings, today''s talk is completely free, though seating is capped at thirty-five people.

Fifth, please remind craft stallholders that the loading bay gates lock promptly at six in the evening, so vans must be cleared before then.

Finally, visitors who parked in the north gravel lot should place a green ticket on their dashboard so campus patrols know they are attending the open house.', NULL, 'The Vice-Chancellor''s welcome keynote will now start at ______ a.m. (ONE WORD AND/OR A NUMBER)', NULL, 'ten', 'Although the programme says 9:45, the keynote will now begin at ten o''clock.', 'easy', 'ml-l-15-p2', 'Research Park Open House & Craft Market Briefing', NULL),
('f1200000-0000-4000-8000-0000000001f4'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and thank you for helping host today''s University Research Park Open House and Artisan Craft Market. Before we welcome visitors at the gates, let''s run through a few final updates.

First, our welcome keynote by the Vice-Chancellor was printed in the programme for nine-forty-five, but the solar-car demonstration ran slightly long during setup, so the keynote will now begin at ten o''clock on the central terrace. Early arrivals can already browse the handmade jewellery stalls.

Second, every volunteer guide needs to wear a clear lanyard from the logistics tent. We originally ordered blue straps for the park team, yet only gold straps arrived in time, so please wear a gold lanyard when answering questions.

Third, the youth woodworking workshop has moved because the courtyard awning is being repaired. Instead of setting up beside the fountain, instructors will host the carving tables inside the pavilion, which has plenty of natural light.

Fourth, Dr. Lin''s talk on biodegradable packaging materials is scheduled for one-thirty in Lab Eight. While external guests normally pay four pounds for industry briefings, today''s talk is completely free, though seating is capped at thirty-five people.

Fifth, please remind craft stallholders that the loading bay gates lock promptly at six in the evening, so vans must be cleared before then.

Finally, visitors who parked in the north gravel lot should place a green ticket on their dashboard so campus patrols know they are attending the open house.', NULL, 'Volunteer guides are asked to wear a ______ lanyard for identification. (ONE WORD AND/OR A NUMBER)', NULL, 'gold', 'Only gold straps arrived in time, so volunteers should wear a gold lanyard.', 'easy', 'ml-l-15-p2', 'Research Park Open House & Craft Market Briefing', NULL),
('f1200000-0000-4000-8000-0000000001f5'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and thank you for helping host today''s University Research Park Open House and Artisan Craft Market. Before we welcome visitors at the gates, let''s run through a few final updates.

First, our welcome keynote by the Vice-Chancellor was printed in the programme for nine-forty-five, but the solar-car demonstration ran slightly long during setup, so the keynote will now begin at ten o''clock on the central terrace. Early arrivals can already browse the handmade jewellery stalls.

Second, every volunteer guide needs to wear a clear lanyard from the logistics tent. We originally ordered blue straps for the park team, yet only gold straps arrived in time, so please wear a gold lanyard when answering questions.

Third, the youth woodworking workshop has moved because the courtyard awning is being repaired. Instead of setting up beside the fountain, instructors will host the carving tables inside the pavilion, which has plenty of natural light.

Fourth, Dr. Lin''s talk on biodegradable packaging materials is scheduled for one-thirty in Lab Eight. While external guests normally pay four pounds for industry briefings, today''s talk is completely free, though seating is capped at thirty-five people.

Fifth, please remind craft stallholders that the loading bay gates lock promptly at six in the evening, so vans must be cleared before then.

Finally, visitors who parked in the north gravel lot should place a green ticket on their dashboard so campus patrols know they are attending the open house.', NULL, 'The youth woodworking workshop has been relocated inside the ______. (ONE WORD AND/OR A NUMBER)', NULL, 'pavilion', 'Instead of beside the fountain, instructors will host the tables inside the pavilion.', 'easy', 'ml-l-15-p2', 'Research Park Open House & Craft Market Briefing', NULL),
('f1200000-0000-4000-8000-0000000001f6'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and thank you for helping host today''s University Research Park Open House and Artisan Craft Market. Before we welcome visitors at the gates, let''s run through a few final updates.

First, our welcome keynote by the Vice-Chancellor was printed in the programme for nine-forty-five, but the solar-car demonstration ran slightly long during setup, so the keynote will now begin at ten o''clock on the central terrace. Early arrivals can already browse the handmade jewellery stalls.

Second, every volunteer guide needs to wear a clear lanyard from the logistics tent. We originally ordered blue straps for the park team, yet only gold straps arrived in time, so please wear a gold lanyard when answering questions.

Third, the youth woodworking workshop has moved because the courtyard awning is being repaired. Instead of setting up beside the fountain, instructors will host the carving tables inside the pavilion, which has plenty of natural light.

Fourth, Dr. Lin''s talk on biodegradable packaging materials is scheduled for one-thirty in Lab Eight. While external guests normally pay four pounds for industry briefings, today''s talk is completely free, though seating is capped at thirty-five people.

Fifth, please remind craft stallholders that the loading bay gates lock promptly at six in the evening, so vans must be cleared before then.

Finally, visitors who parked in the north gravel lot should place a green ticket on their dashboard so campus patrols know they are attending the open house.', NULL, 'Dr. Lin''s talk on biodegradable packaging will take place in Lab ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Eight', 'Dr. Lin''s talk is scheduled for 1:30 in Lab Eight.', 'easy', 'ml-l-15-p2', 'Research Park Open House & Craft Market Briefing', NULL),
('f1200000-0000-4000-8000-0000000001f7'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and thank you for helping host today''s University Research Park Open House and Artisan Craft Market. Before we welcome visitors at the gates, let''s run through a few final updates.

First, our welcome keynote by the Vice-Chancellor was printed in the programme for nine-forty-five, but the solar-car demonstration ran slightly long during setup, so the keynote will now begin at ten o''clock on the central terrace. Early arrivals can already browse the handmade jewellery stalls.

Second, every volunteer guide needs to wear a clear lanyard from the logistics tent. We originally ordered blue straps for the park team, yet only gold straps arrived in time, so please wear a gold lanyard when answering questions.

Third, the youth woodworking workshop has moved because the courtyard awning is being repaired. Instead of setting up beside the fountain, instructors will host the carving tables inside the pavilion, which has plenty of natural light.

Fourth, Dr. Lin''s talk on biodegradable packaging materials is scheduled for one-thirty in Lab Eight. While external guests normally pay four pounds for industry briefings, today''s talk is completely free, though seating is capped at thirty-five people.

Fifth, please remind craft stallholders that the loading bay gates lock promptly at six in the evening, so vans must be cleared before then.

Finally, visitors who parked in the north gravel lot should place a green ticket on their dashboard so campus patrols know they are attending the open house.', NULL, 'Seating for Dr. Lin''s briefing is limited to ______ people. (ONE WORD AND/OR A NUMBER)', NULL, 'thirty-five', 'Seating is capped at thirty-five people.', 'easy', 'ml-l-15-p2', 'Research Park Open House & Craft Market Briefing', NULL),
('f1200000-0000-4000-8000-0000000001f8'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and thank you for helping host today''s University Research Park Open House and Artisan Craft Market. Before we welcome visitors at the gates, let''s run through a few final updates.

First, our welcome keynote by the Vice-Chancellor was printed in the programme for nine-forty-five, but the solar-car demonstration ran slightly long during setup, so the keynote will now begin at ten o''clock on the central terrace. Early arrivals can already browse the handmade jewellery stalls.

Second, every volunteer guide needs to wear a clear lanyard from the logistics tent. We originally ordered blue straps for the park team, yet only gold straps arrived in time, so please wear a gold lanyard when answering questions.

Third, the youth woodworking workshop has moved because the courtyard awning is being repaired. Instead of setting up beside the fountain, instructors will host the carving tables inside the pavilion, which has plenty of natural light.

Fourth, Dr. Lin''s talk on biodegradable packaging materials is scheduled for one-thirty in Lab Eight. While external guests normally pay four pounds for industry briefings, today''s talk is completely free, though seating is capped at thirty-five people.

Fifth, please remind craft stallholders that the loading bay gates lock promptly at six in the evening, so vans must be cleared before then.

Finally, visitors who parked in the north gravel lot should place a green ticket on their dashboard so campus patrols know they are attending the open house.', NULL, 'Drivers in the north gravel lot must display a ______ ticket on their dashboard. (ONE WORD AND/OR A NUMBER)', NULL, 'green', 'Visitors in the north gravel lot should place a green ticket on their dashboard.', 'easy', 'ml-l-15-p2', 'Research Park Open House & Craft Market Briefing', NULL),
('f1200000-0000-4000-8000-0000000001f9'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Pairing a university science showcase with a weekend craft market sounded odd on paper, yet it worked brilliantly in practice. I came to buy hand-thrown ceramics for my kitchen, and while waiting for my friend, I wandered into the materials-science tent. Watching researchers explain how recycled glass is turned into insulating tiles gave me a fresh appreciation for everyday design.

Speaker 2: I''m a postgraduate student here, and honestly, the signage between the two zones was really confusing. Visitors kept stopping me near the chemistry block asking where the textile weavers and food stalls were hidden, because the arrows on the lampposts stopped halfway down the lane. Adding a couple of large colour-coded maps at the crossroads would have saved everyone a lot of wandering.

Speaker 3: What disappointed me most was the payment setup at the craft stalls. Nearly half the independent makers only accepted cash because the park''s outdoor Wi-Fi kept dropping out behind the brick labs. Since the nearest cash machine is a fifteen-minute walk back toward the main campus, I ended up leaving empty-handed even though I''d found three gifts I wanted to buy.

Speaker 4: As a local woodturner, I''ve exhibited at dozens of city markets, and this was easily the smoothest setup I''ve experienced. Organizers assigned each van a specific fifteen-minute unloading slot right beside our marquee, and student helpers brought trolleys to carry heavy timber bowls. That kind of logistical planning makes a huge difference when you''re working solo.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Unreliable connectivity prevented card purchases at several stalls.
B. Combining science exhibits with artisan crafts created an enriching visit.
C. Incomplete directional signs left visitors unsure where to go.
D. Well-scheduled unloading arrangements made setting up effortless.
E. Live music near the labs made it hard to hear researchers speak.
F. Parking fees for weekend visitors were unexpectedly high.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 1 came for ceramics and enjoyed discovering how researchers turn recycled glass into insulating tiles.', 'medium', 'ml-l-15-p3', 'Visitor Impressions of the Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001fa'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Pairing a university science showcase with a weekend craft market sounded odd on paper, yet it worked brilliantly in practice. I came to buy hand-thrown ceramics for my kitchen, and while waiting for my friend, I wandered into the materials-science tent. Watching researchers explain how recycled glass is turned into insulating tiles gave me a fresh appreciation for everyday design.

Speaker 2: I''m a postgraduate student here, and honestly, the signage between the two zones was really confusing. Visitors kept stopping me near the chemistry block asking where the textile weavers and food stalls were hidden, because the arrows on the lampposts stopped halfway down the lane. Adding a couple of large colour-coded maps at the crossroads would have saved everyone a lot of wandering.

Speaker 3: What disappointed me most was the payment setup at the craft stalls. Nearly half the independent makers only accepted cash because the park''s outdoor Wi-Fi kept dropping out behind the brick labs. Since the nearest cash machine is a fifteen-minute walk back toward the main campus, I ended up leaving empty-handed even though I''d found three gifts I wanted to buy.

Speaker 4: As a local woodturner, I''ve exhibited at dozens of city markets, and this was easily the smoothest setup I''ve experienced. Organizers assigned each van a specific fifteen-minute unloading slot right beside our marquee, and student helpers brought trolleys to carry heavy timber bowls. That kind of logistical planning makes a huge difference when you''re working solo.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Unreliable connectivity prevented card purchases at several stalls.
B. Combining science exhibits with artisan crafts created an enriching visit.
C. Incomplete directional signs left visitors unsure where to go.
D. Well-scheduled unloading arrangements made setting up effortless.
E. Live music near the labs made it hard to hear researchers speak.
F. Parking fees for weekend visitors were unexpectedly high.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 2 says arrows on lampposts stopped halfway down the lane and colour-coded maps were needed.', 'medium', 'ml-l-15-p3', 'Visitor Impressions of the Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001fb'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Pairing a university science showcase with a weekend craft market sounded odd on paper, yet it worked brilliantly in practice. I came to buy hand-thrown ceramics for my kitchen, and while waiting for my friend, I wandered into the materials-science tent. Watching researchers explain how recycled glass is turned into insulating tiles gave me a fresh appreciation for everyday design.

Speaker 2: I''m a postgraduate student here, and honestly, the signage between the two zones was really confusing. Visitors kept stopping me near the chemistry block asking where the textile weavers and food stalls were hidden, because the arrows on the lampposts stopped halfway down the lane. Adding a couple of large colour-coded maps at the crossroads would have saved everyone a lot of wandering.

Speaker 3: What disappointed me most was the payment setup at the craft stalls. Nearly half the independent makers only accepted cash because the park''s outdoor Wi-Fi kept dropping out behind the brick labs. Since the nearest cash machine is a fifteen-minute walk back toward the main campus, I ended up leaving empty-handed even though I''d found three gifts I wanted to buy.

Speaker 4: As a local woodturner, I''ve exhibited at dozens of city markets, and this was easily the smoothest setup I''ve experienced. Organizers assigned each van a specific fifteen-minute unloading slot right beside our marquee, and student helpers brought trolleys to carry heavy timber bowls. That kind of logistical planning makes a huge difference when you''re working solo.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Unreliable connectivity prevented card purchases at several stalls.
B. Combining science exhibits with artisan crafts created an enriching visit.
C. Incomplete directional signs left visitors unsure where to go.
D. Well-scheduled unloading arrangements made setting up effortless.
E. Live music near the labs made it hard to hear researchers speak.
F. Parking fees for weekend visitors were unexpectedly high.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 3 explains that dropping outdoor Wi-Fi forced stalls to take cash only, leaving them unable to buy gifts.', 'medium', 'ml-l-15-p3', 'Visitor Impressions of the Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001fc'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Pairing a university science showcase with a weekend craft market sounded odd on paper, yet it worked brilliantly in practice. I came to buy hand-thrown ceramics for my kitchen, and while waiting for my friend, I wandered into the materials-science tent. Watching researchers explain how recycled glass is turned into insulating tiles gave me a fresh appreciation for everyday design.

Speaker 2: I''m a postgraduate student here, and honestly, the signage between the two zones was really confusing. Visitors kept stopping me near the chemistry block asking where the textile weavers and food stalls were hidden, because the arrows on the lampposts stopped halfway down the lane. Adding a couple of large colour-coded maps at the crossroads would have saved everyone a lot of wandering.

Speaker 3: What disappointed me most was the payment setup at the craft stalls. Nearly half the independent makers only accepted cash because the park''s outdoor Wi-Fi kept dropping out behind the brick labs. Since the nearest cash machine is a fifteen-minute walk back toward the main campus, I ended up leaving empty-handed even though I''d found three gifts I wanted to buy.

Speaker 4: As a local woodturner, I''ve exhibited at dozens of city markets, and this was easily the smoothest setup I''ve experienced. Organizers assigned each van a specific fifteen-minute unloading slot right beside our marquee, and student helpers brought trolleys to carry heavy timber bowls. That kind of logistical planning makes a huge difference when you''re working solo.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Unreliable connectivity prevented card purchases at several stalls.
B. Combining science exhibits with artisan crafts created an enriching visit.
C. Incomplete directional signs left visitors unsure where to go.
D. Well-scheduled unloading arrangements made setting up effortless.
E. Live music near the labs made it hard to hear researchers speak.
F. Parking fees for weekend visitors were unexpectedly high.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 4 praises the timed fifteen-minute unloading slots and student helpers with trolleys.', 'medium', 'ml-l-15-p3', 'Visitor Impressions of the Research Park & Craft Market', NULL),
('f1200000-0000-4000-8000-0000000001fd'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Research Park and Weekend Craft Market! Let''s walk through your campus map so you can locate both the research labs and the artisan stalls smoothly.

You''ve entered through the East Boulevard Gate at the bottom center of the map, right beside the Security Lodge. Straight ahead lies the paved Sculpture Courtyard, and to your left in the bottom-left corner is the Artisan Bakery Lawn, where you''ll smell fresh sourdough.

If you need to pick up a visitor pass or drop off heavy parcels, turn immediately right as you pass the Security Lodge—the Parcel & Badge Desk occupies the bottom-right corner, convenient for guests arriving from the tram stop.

Now return to the Sculpture Courtyard and follow the western lane on your left. Just above the Artisan Bakery Lawn in the middle-left section is the Pottery & Glassware Row, sheltered under white canvas awnings. Keep walking straight north past those stalls into the top-left corner, and you''ll find the Textile & Weaving Hall, housed in a converted brick studio.

Heading back to the middle of the campus, right in the center above the Sculpture Courtyard stands the Robotics & Drone Dome, recognizable by its curved glass roof. Directly behind it at the very top-center of the map is the Clean-Energy Exhibition, featuring solar-powered vehicles.

Finally, stroll over to the eastern lane on your right. In the middle-right space, directly opposite the Pottery & Glassware Row across the courtyard, sits the Woodwork & Leathercraft Pavilion. And if you continue up into the top-right corner, you''ll reach the Botanical Dye Garden, where textile artists grow indigo and madder.', NULL, 'Where is the Parcel & Badge Desk located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right past the Security Lodge leads to the bottom-right corner, Zone G.', 'medium', 'ml-l-15-p4', 'University Research Park & Craft Market Layout', '{"title":"University Research Park & Craft Market — Campus Map","entrance":"East Boulevard Gate (Bottom Center)","landmarks":["Security Lodge (just inside East Boulevard Gate)","Sculpture Courtyard (center-bottom)","Artisan Bakery Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West lane, just above Artisan Bakery Lawn"},{"label":"E","position":"center","hint":"Central building above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East lane, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of East Boulevard Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001fe'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Research Park and Weekend Craft Market! Let''s walk through your campus map so you can locate both the research labs and the artisan stalls smoothly.

You''ve entered through the East Boulevard Gate at the bottom center of the map, right beside the Security Lodge. Straight ahead lies the paved Sculpture Courtyard, and to your left in the bottom-left corner is the Artisan Bakery Lawn, where you''ll smell fresh sourdough.

If you need to pick up a visitor pass or drop off heavy parcels, turn immediately right as you pass the Security Lodge—the Parcel & Badge Desk occupies the bottom-right corner, convenient for guests arriving from the tram stop.

Now return to the Sculpture Courtyard and follow the western lane on your left. Just above the Artisan Bakery Lawn in the middle-left section is the Pottery & Glassware Row, sheltered under white canvas awnings. Keep walking straight north past those stalls into the top-left corner, and you''ll find the Textile & Weaving Hall, housed in a converted brick studio.

Heading back to the middle of the campus, right in the center above the Sculpture Courtyard stands the Robotics & Drone Dome, recognizable by its curved glass roof. Directly behind it at the very top-center of the map is the Clean-Energy Exhibition, featuring solar-powered vehicles.

Finally, stroll over to the eastern lane on your right. In the middle-right space, directly opposite the Pottery & Glassware Row across the courtyard, sits the Woodwork & Leathercraft Pavilion. And if you continue up into the top-right corner, you''ll reach the Botanical Dye Garden, where textile artists grow indigo and madder.', NULL, 'Which zone represents the Pottery & Glassware Row?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Just above the Artisan Bakery Lawn in the middle-left section is Zone D.', 'medium', 'ml-l-15-p4', 'University Research Park & Craft Market Layout', '{"title":"University Research Park & Craft Market — Campus Map","entrance":"East Boulevard Gate (Bottom Center)","landmarks":["Security Lodge (just inside East Boulevard Gate)","Sculpture Courtyard (center-bottom)","Artisan Bakery Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West lane, just above Artisan Bakery Lawn"},{"label":"E","position":"center","hint":"Central building above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East lane, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of East Boulevard Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001ff'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Research Park and Weekend Craft Market! Let''s walk through your campus map so you can locate both the research labs and the artisan stalls smoothly.

You''ve entered through the East Boulevard Gate at the bottom center of the map, right beside the Security Lodge. Straight ahead lies the paved Sculpture Courtyard, and to your left in the bottom-left corner is the Artisan Bakery Lawn, where you''ll smell fresh sourdough.

If you need to pick up a visitor pass or drop off heavy parcels, turn immediately right as you pass the Security Lodge—the Parcel & Badge Desk occupies the bottom-right corner, convenient for guests arriving from the tram stop.

Now return to the Sculpture Courtyard and follow the western lane on your left. Just above the Artisan Bakery Lawn in the middle-left section is the Pottery & Glassware Row, sheltered under white canvas awnings. Keep walking straight north past those stalls into the top-left corner, and you''ll find the Textile & Weaving Hall, housed in a converted brick studio.

Heading back to the middle of the campus, right in the center above the Sculpture Courtyard stands the Robotics & Drone Dome, recognizable by its curved glass roof. Directly behind it at the very top-center of the map is the Clean-Energy Exhibition, featuring solar-powered vehicles.

Finally, stroll over to the eastern lane on your right. In the middle-right space, directly opposite the Pottery & Glassware Row across the courtyard, sits the Woodwork & Leathercraft Pavilion. And if you continue up into the top-right corner, you''ll reach the Botanical Dye Garden, where textile artists grow indigo and madder.', NULL, 'Where can visitors find the Textile & Weaving Hall?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Walking north past Pottery & Glassware Row into the top-left corner leads to Zone A.', 'medium', 'ml-l-15-p4', 'University Research Park & Craft Market Layout', '{"title":"University Research Park & Craft Market — Campus Map","entrance":"East Boulevard Gate (Bottom Center)","landmarks":["Security Lodge (just inside East Boulevard Gate)","Sculpture Courtyard (center-bottom)","Artisan Bakery Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West lane, just above Artisan Bakery Lawn"},{"label":"E","position":"center","hint":"Central building above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East lane, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of East Boulevard Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000200'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Research Park and Weekend Craft Market! Let''s walk through your campus map so you can locate both the research labs and the artisan stalls smoothly.

You''ve entered through the East Boulevard Gate at the bottom center of the map, right beside the Security Lodge. Straight ahead lies the paved Sculpture Courtyard, and to your left in the bottom-left corner is the Artisan Bakery Lawn, where you''ll smell fresh sourdough.

If you need to pick up a visitor pass or drop off heavy parcels, turn immediately right as you pass the Security Lodge—the Parcel & Badge Desk occupies the bottom-right corner, convenient for guests arriving from the tram stop.

Now return to the Sculpture Courtyard and follow the western lane on your left. Just above the Artisan Bakery Lawn in the middle-left section is the Pottery & Glassware Row, sheltered under white canvas awnings. Keep walking straight north past those stalls into the top-left corner, and you''ll find the Textile & Weaving Hall, housed in a converted brick studio.

Heading back to the middle of the campus, right in the center above the Sculpture Courtyard stands the Robotics & Drone Dome, recognizable by its curved glass roof. Directly behind it at the very top-center of the map is the Clean-Energy Exhibition, featuring solar-powered vehicles.

Finally, stroll over to the eastern lane on your right. In the middle-right space, directly opposite the Pottery & Glassware Row across the courtyard, sits the Woodwork & Leathercraft Pavilion. And if you continue up into the top-right corner, you''ll reach the Botanical Dye Garden, where textile artists grow indigo and madder.', NULL, 'Which zone is the Clean-Energy Exhibition?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the central Robotics & Drone Dome (E) at the top-center is Zone B.', 'medium', 'ml-l-15-p4', 'University Research Park & Craft Market Layout', '{"title":"University Research Park & Craft Market — Campus Map","entrance":"East Boulevard Gate (Bottom Center)","landmarks":["Security Lodge (just inside East Boulevard Gate)","Sculpture Courtyard (center-bottom)","Artisan Bakery Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West lane, just above Artisan Bakery Lawn"},{"label":"E","position":"center","hint":"Central building above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East lane, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of East Boulevard Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000201'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Research Park and Weekend Craft Market! Let''s walk through your campus map so you can locate both the research labs and the artisan stalls smoothly.

You''ve entered through the East Boulevard Gate at the bottom center of the map, right beside the Security Lodge. Straight ahead lies the paved Sculpture Courtyard, and to your left in the bottom-left corner is the Artisan Bakery Lawn, where you''ll smell fresh sourdough.

If you need to pick up a visitor pass or drop off heavy parcels, turn immediately right as you pass the Security Lodge—the Parcel & Badge Desk occupies the bottom-right corner, convenient for guests arriving from the tram stop.

Now return to the Sculpture Courtyard and follow the western lane on your left. Just above the Artisan Bakery Lawn in the middle-left section is the Pottery & Glassware Row, sheltered under white canvas awnings. Keep walking straight north past those stalls into the top-left corner, and you''ll find the Textile & Weaving Hall, housed in a converted brick studio.

Heading back to the middle of the campus, right in the center above the Sculpture Courtyard stands the Robotics & Drone Dome, recognizable by its curved glass roof. Directly behind it at the very top-center of the map is the Clean-Energy Exhibition, featuring solar-powered vehicles.

Finally, stroll over to the eastern lane on your right. In the middle-right space, directly opposite the Pottery & Glassware Row across the courtyard, sits the Woodwork & Leathercraft Pavilion. And if you continue up into the top-right corner, you''ll reach the Botanical Dye Garden, where textile artists grow indigo and madder.', NULL, 'Where is the Woodwork & Leathercraft Pavilion situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right space directly opposite Pottery & Glassware Row (D) is Zone F.', 'medium', 'ml-l-15-p4', 'University Research Park & Craft Market Layout', '{"title":"University Research Park & Craft Market — Campus Map","entrance":"East Boulevard Gate (Bottom Center)","landmarks":["Security Lodge (just inside East Boulevard Gate)","Sculpture Courtyard (center-bottom)","Artisan Bakery Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West lane, just above Artisan Bakery Lawn"},{"label":"E","position":"center","hint":"Central building above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East lane, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of East Boulevard Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000202'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Advisor: Farhod, your team''s prototype water filter performed well in lab tests, yet the university''s commercialization panel hesitated to fund a full patent application. Did you see their written feedback?
Farhod: Yes, they felt our membrane cost too much to manufacture for rural clinics. Honestly, I''m tempted to scrap the current filter design and start over with cheaper paper cartridges.
Advisor: Before throwing away two years of careful chemistry, check whether the high cost comes from the membrane material itself or from ordering small lab-grade batches. Often, switching to bulk industrial suppliers cuts unit costs by sixty percent.
Farhod: Good point—I''ll request wholesale quotes this week before changing the core design.

Extract 2
Market Organizer: Elena, several ceramicists at last month''s craft fair complained that foot traffic dropped sharply after two o''clock, even though the market stays open until five.
Elena: I reviewed the hourly counter data from the main gate. Visitors arrive early for coffee and browsing, then leave around lunchtime because our site only has two small pastry carts and nowhere shaded to sit and eat a proper meal.
Market Organizer: Should we shorten the market hours and close at two-thirty?
Elena: Actually, if we invite three savoury street-food vans and place folding picnic tables under the oak trees, shoppers will stay for lunch and keep browsing through the afternoon.

Extract 3
Researcher: Excuse me, Professor, a local furniture maker approached me at the open house asking if he can test our lab''s bio-resin varnish on his walnut tables. Can I hand him a sample bottle tomorrow?
Professor: Hold on—because that formula was developed under a joint university grant, we have to log any external trial through the technology-transfer office first.
Researcher: Oh, I didn''t realize a simple wood-varnish sample needed paperwork. Does that take weeks?
Professor: Not for a non-commercial trial—just email them a one-page material-transfer form today, and they''ll clear it within forty-eight hours.', NULL, 'Extract 1: Why did the commercialization panel hesitate to fund Farhod''s patent?', '["The filter failed basic lab safety checks.","The prototype appeared too expensive to produce for rural clinics.","A competing university already patented a similar filter.","Rural clinics preferred boiling water over using filters."]'::jsonb, 'The prototype appeared too expensive to produce for rural clinics.', 'Farhod notes the panel felt their membrane cost too much to manufacture for rural clinics.', 'medium', 'ml-l-15-p5', 'Conversations on Research Commercialization & Craft Business', NULL),
('f1200000-0000-4000-8000-000000000203'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Advisor: Farhod, your team''s prototype water filter performed well in lab tests, yet the university''s commercialization panel hesitated to fund a full patent application. Did you see their written feedback?
Farhod: Yes, they felt our membrane cost too much to manufacture for rural clinics. Honestly, I''m tempted to scrap the current filter design and start over with cheaper paper cartridges.
Advisor: Before throwing away two years of careful chemistry, check whether the high cost comes from the membrane material itself or from ordering small lab-grade batches. Often, switching to bulk industrial suppliers cuts unit costs by sixty percent.
Farhod: Good point—I''ll request wholesale quotes this week before changing the core design.

Extract 2
Market Organizer: Elena, several ceramicists at last month''s craft fair complained that foot traffic dropped sharply after two o''clock, even though the market stays open until five.
Elena: I reviewed the hourly counter data from the main gate. Visitors arrive early for coffee and browsing, then leave around lunchtime because our site only has two small pastry carts and nowhere shaded to sit and eat a proper meal.
Market Organizer: Should we shorten the market hours and close at two-thirty?
Elena: Actually, if we invite three savoury street-food vans and place folding picnic tables under the oak trees, shoppers will stay for lunch and keep browsing through the afternoon.

Extract 3
Researcher: Excuse me, Professor, a local furniture maker approached me at the open house asking if he can test our lab''s bio-resin varnish on his walnut tables. Can I hand him a sample bottle tomorrow?
Professor: Hold on—because that formula was developed under a joint university grant, we have to log any external trial through the technology-transfer office first.
Researcher: Oh, I didn''t realize a simple wood-varnish sample needed paperwork. Does that take weeks?
Professor: Not for a non-commercial trial—just email them a one-page material-transfer form today, and they''ll clear it within forty-eight hours.', NULL, 'Extract 1: What does the advisor suggest Farhod do before redesigning the filter?', '["Switch immediately to paper cartridges","Apply for a government rural-health grant","Check wholesale pricing from bulk industrial suppliers","Partner with another chemistry research group"]'::jsonb, 'Check wholesale pricing from bulk industrial suppliers', 'The advisor advises requesting wholesale quotes to see if small lab-grade batches caused the high cost.', 'medium', 'ml-l-15-p5', 'Conversations on Research Commercialization & Craft Business', NULL),
('f1200000-0000-4000-8000-000000000204'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Advisor: Farhod, your team''s prototype water filter performed well in lab tests, yet the university''s commercialization panel hesitated to fund a full patent application. Did you see their written feedback?
Farhod: Yes, they felt our membrane cost too much to manufacture for rural clinics. Honestly, I''m tempted to scrap the current filter design and start over with cheaper paper cartridges.
Advisor: Before throwing away two years of careful chemistry, check whether the high cost comes from the membrane material itself or from ordering small lab-grade batches. Often, switching to bulk industrial suppliers cuts unit costs by sixty percent.
Farhod: Good point—I''ll request wholesale quotes this week before changing the core design.

Extract 2
Market Organizer: Elena, several ceramicists at last month''s craft fair complained that foot traffic dropped sharply after two o''clock, even though the market stays open until five.
Elena: I reviewed the hourly counter data from the main gate. Visitors arrive early for coffee and browsing, then leave around lunchtime because our site only has two small pastry carts and nowhere shaded to sit and eat a proper meal.
Market Organizer: Should we shorten the market hours and close at two-thirty?
Elena: Actually, if we invite three savoury street-food vans and place folding picnic tables under the oak trees, shoppers will stay for lunch and keep browsing through the afternoon.

Extract 3
Researcher: Excuse me, Professor, a local furniture maker approached me at the open house asking if he can test our lab''s bio-resin varnish on his walnut tables. Can I hand him a sample bottle tomorrow?
Professor: Hold on—because that formula was developed under a joint university grant, we have to log any external trial through the technology-transfer office first.
Researcher: Oh, I didn''t realize a simple wood-varnish sample needed paperwork. Does that take weeks?
Professor: Not for a non-commercial trial—just email them a one-page material-transfer form today, and they''ll clear it within forty-eight hours.', NULL, 'Extract 2: According to Elena, why do shoppers leave the craft market early?', '["Most stalls run out of popular items by noon.","Afternoon parking charges increase sharply.","There is a lack of substantial food and shaded seating.","Live demonstrations end before two o''clock."]'::jsonb, 'There is a lack of substantial food and shaded seating.', 'Elena says visitors leave around lunchtime because there are only two small pastry carts and nowhere shaded to eat a proper meal.', 'medium', 'ml-l-15-p5', 'Conversations on Research Commercialization & Craft Business', NULL),
('f1200000-0000-4000-8000-000000000205'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Advisor: Farhod, your team''s prototype water filter performed well in lab tests, yet the university''s commercialization panel hesitated to fund a full patent application. Did you see their written feedback?
Farhod: Yes, they felt our membrane cost too much to manufacture for rural clinics. Honestly, I''m tempted to scrap the current filter design and start over with cheaper paper cartridges.
Advisor: Before throwing away two years of careful chemistry, check whether the high cost comes from the membrane material itself or from ordering small lab-grade batches. Often, switching to bulk industrial suppliers cuts unit costs by sixty percent.
Farhod: Good point—I''ll request wholesale quotes this week before changing the core design.

Extract 2
Market Organizer: Elena, several ceramicists at last month''s craft fair complained that foot traffic dropped sharply after two o''clock, even though the market stays open until five.
Elena: I reviewed the hourly counter data from the main gate. Visitors arrive early for coffee and browsing, then leave around lunchtime because our site only has two small pastry carts and nowhere shaded to sit and eat a proper meal.
Market Organizer: Should we shorten the market hours and close at two-thirty?
Elena: Actually, if we invite three savoury street-food vans and place folding picnic tables under the oak trees, shoppers will stay for lunch and keep browsing through the afternoon.

Extract 3
Researcher: Excuse me, Professor, a local furniture maker approached me at the open house asking if he can test our lab''s bio-resin varnish on his walnut tables. Can I hand him a sample bottle tomorrow?
Professor: Hold on—because that formula was developed under a joint university grant, we have to log any external trial through the technology-transfer office first.
Researcher: Oh, I didn''t realize a simple wood-varnish sample needed paperwork. Does that take weeks?
Professor: Not for a non-commercial trial—just email them a one-page material-transfer form today, and they''ll clear it within forty-eight hours.', NULL, 'Extract 2: What solution does Elena propose?', '["Close the market earlier at two-thirty","Add savoury food vans and shaded picnic tables","Offer afternoon discount vouchers at the gate","Move the ceramicists closer to the pastry carts"]'::jsonb, 'Add savoury food vans and shaded picnic tables', 'Elena suggests inviting three savoury street-food vans and placing folding picnic tables under the oak trees.', 'medium', 'ml-l-15-p5', 'Conversations on Research Commercialization & Craft Business', NULL),
('f1200000-0000-4000-8000-000000000206'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Advisor: Farhod, your team''s prototype water filter performed well in lab tests, yet the university''s commercialization panel hesitated to fund a full patent application. Did you see their written feedback?
Farhod: Yes, they felt our membrane cost too much to manufacture for rural clinics. Honestly, I''m tempted to scrap the current filter design and start over with cheaper paper cartridges.
Advisor: Before throwing away two years of careful chemistry, check whether the high cost comes from the membrane material itself or from ordering small lab-grade batches. Often, switching to bulk industrial suppliers cuts unit costs by sixty percent.
Farhod: Good point—I''ll request wholesale quotes this week before changing the core design.

Extract 2
Market Organizer: Elena, several ceramicists at last month''s craft fair complained that foot traffic dropped sharply after two o''clock, even though the market stays open until five.
Elena: I reviewed the hourly counter data from the main gate. Visitors arrive early for coffee and browsing, then leave around lunchtime because our site only has two small pastry carts and nowhere shaded to sit and eat a proper meal.
Market Organizer: Should we shorten the market hours and close at two-thirty?
Elena: Actually, if we invite three savoury street-food vans and place folding picnic tables under the oak trees, shoppers will stay for lunch and keep browsing through the afternoon.

Extract 3
Researcher: Excuse me, Professor, a local furniture maker approached me at the open house asking if he can test our lab''s bio-resin varnish on his walnut tables. Can I hand him a sample bottle tomorrow?
Professor: Hold on—because that formula was developed under a joint university grant, we have to log any external trial through the technology-transfer office first.
Researcher: Oh, I didn''t realize a simple wood-varnish sample needed paperwork. Does that take weeks?
Professor: Not for a non-commercial trial—just email them a one-page material-transfer form today, and they''ll clear it within forty-eight hours.', NULL, 'Extract 3: Why cannot the researcher hand over the bio-resin sample immediately?', '["The varnish has not been tested for wood safety.","The lab has run out of sample bottles.","Grant rules require logging external trials with the tech-transfer office.","The furniture maker must pay a licensing deposit first."]'::jsonb, 'Grant rules require logging external trials with the tech-transfer office.', 'The professor explains that because it was developed under a joint grant, external trials must be logged through the technology-transfer office.', 'medium', 'ml-l-15-p5', 'Conversations on Research Commercialization & Craft Business', NULL),
('f1200000-0000-4000-8000-000000000207'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Advisor: Farhod, your team''s prototype water filter performed well in lab tests, yet the university''s commercialization panel hesitated to fund a full patent application. Did you see their written feedback?
Farhod: Yes, they felt our membrane cost too much to manufacture for rural clinics. Honestly, I''m tempted to scrap the current filter design and start over with cheaper paper cartridges.
Advisor: Before throwing away two years of careful chemistry, check whether the high cost comes from the membrane material itself or from ordering small lab-grade batches. Often, switching to bulk industrial suppliers cuts unit costs by sixty percent.
Farhod: Good point—I''ll request wholesale quotes this week before changing the core design.

Extract 2
Market Organizer: Elena, several ceramicists at last month''s craft fair complained that foot traffic dropped sharply after two o''clock, even though the market stays open until five.
Elena: I reviewed the hourly counter data from the main gate. Visitors arrive early for coffee and browsing, then leave around lunchtime because our site only has two small pastry carts and nowhere shaded to sit and eat a proper meal.
Market Organizer: Should we shorten the market hours and close at two-thirty?
Elena: Actually, if we invite three savoury street-food vans and place folding picnic tables under the oak trees, shoppers will stay for lunch and keep browsing through the afternoon.

Extract 3
Researcher: Excuse me, Professor, a local furniture maker approached me at the open house asking if he can test our lab''s bio-resin varnish on his walnut tables. Can I hand him a sample bottle tomorrow?
Professor: Hold on—because that formula was developed under a joint university grant, we have to log any external trial through the technology-transfer office first.
Researcher: Oh, I didn''t realize a simple wood-varnish sample needed paperwork. Does that take weeks?
Professor: Not for a non-commercial trial—just email them a one-page material-transfer form today, and they''ll clear it within forty-eight hours.', NULL, 'Extract 3: How long will approval for the non-commercial trial take?', '["Two hours","Forty-eight hours","Two weeks","One month"]'::jsonb, 'Forty-eight hours', 'The professor says the technology-transfer office will clear the one-page form within forty-eight hours.', 'medium', 'ml-l-15-p5', 'Conversations on Research Commercialization & Craft Business', NULL),
('f1200000-0000-4000-8000-000000000208'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a striking economic pattern that spans centuries: why both medieval craft guilds and twenty-first-century university research parks thrive when competing specialists cluster in the exact same neighbourhood.

At first glance, clustering seems counterintuitive. Why would a skilled potter set up a brick kiln next door to five rival ceramicists, or why would a young biotechnology start-up lease expensive office space beside three competing research laboratories? Economic geographers point to three enduring advantages—often called agglomeration effects—that outweigh the fear of local rivalry.

The first advantage is a shared pool of specialized labour. In a Renaissance textile quarter, master weavers, dyers, and loom carpenters lived within walking distance of one another, so an expanding workshop could hire trained apprentices at short notice. Similarly, a modern university research park gives start-ups immediate access to postdoctoral engineers, patent attorneys, and laboratory technicians without forcing workers to uproot their families when switching jobs.

The second advantage involves specialized suppliers and shared infrastructure. A lone glassblower in an isolated village must ship silica sand and furnace bricks from afar at steep expense. Within a craft district, however, multiple workshops buy raw materials in bulk and share expensive equipment such as high-temperature annealing ovens. In a research park, the equivalent is shared core facilities: electron microscopes, clean rooms, and supercomputing clusters that no single young firm could afford to build alone.

The third—and perhaps most subtle—advantage is the rapid circulation of tacit knowledge. Textbooks and academic journals capture formal equations, yet much practical expertise is learned only by watching someone''s hands or chatting informally over coffee. In both craft markets and campus cafés, casual conversations reveal which glazes crack in humid weather, or which sensor adhesive fails under vibration. Economists refer to these unplanned, everyday exchanges as knowledge spillovers.

Of course, clustering also carries real economic and spatial risks. Overcrowded districts can drive up commercial rents, pricing out emerging artisans or early-stage researchers who need affordable studio space and flexible workshop leases. Furthermore, if an entire cluster depends on a single narrow industry, a sudden technological shift or supply-chain disruption can leave the whole district economically vulnerable. To guard against stagnation, forward-thinking research parks actively reserve low-cost incubator benches for experimental projects, offer shared legal clinics for first-time founders, and host regular cross-disciplinary showcases alongside local craftspeople—ensuring fresh ideas, practical skills, and creative energy continue to flow freely across traditional boundaries.', NULL, 'Economic geographers refer to the shared benefits of geographic clustering as ______ effects. (ONE WORD ONLY)', NULL, 'agglomeration', 'The lecture identifies these three advantages as ''agglomeration effects.''', 'hard', 'ml-l-15-p6', 'Lecture: Why Craft Guilds and Research Parks Cluster Together', NULL),
('f1200000-0000-4000-8000-000000000209'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a striking economic pattern that spans centuries: why both medieval craft guilds and twenty-first-century university research parks thrive when competing specialists cluster in the exact same neighbourhood.

At first glance, clustering seems counterintuitive. Why would a skilled potter set up a brick kiln next door to five rival ceramicists, or why would a young biotechnology start-up lease expensive office space beside three competing research laboratories? Economic geographers point to three enduring advantages—often called agglomeration effects—that outweigh the fear of local rivalry.

The first advantage is a shared pool of specialized labour. In a Renaissance textile quarter, master weavers, dyers, and loom carpenters lived within walking distance of one another, so an expanding workshop could hire trained apprentices at short notice. Similarly, a modern university research park gives start-ups immediate access to postdoctoral engineers, patent attorneys, and laboratory technicians without forcing workers to uproot their families when switching jobs.

The second advantage involves specialized suppliers and shared infrastructure. A lone glassblower in an isolated village must ship silica sand and furnace bricks from afar at steep expense. Within a craft district, however, multiple workshops buy raw materials in bulk and share expensive equipment such as high-temperature annealing ovens. In a research park, the equivalent is shared core facilities: electron microscopes, clean rooms, and supercomputing clusters that no single young firm could afford to build alone.

The third—and perhaps most subtle—advantage is the rapid circulation of tacit knowledge. Textbooks and academic journals capture formal equations, yet much practical expertise is learned only by watching someone''s hands or chatting informally over coffee. In both craft markets and campus cafés, casual conversations reveal which glazes crack in humid weather, or which sensor adhesive fails under vibration. Economists refer to these unplanned, everyday exchanges as knowledge spillovers.

Of course, clustering also carries real economic and spatial risks. Overcrowded districts can drive up commercial rents, pricing out emerging artisans or early-stage researchers who need affordable studio space and flexible workshop leases. Furthermore, if an entire cluster depends on a single narrow industry, a sudden technological shift or supply-chain disruption can leave the whole district economically vulnerable. To guard against stagnation, forward-thinking research parks actively reserve low-cost incubator benches for experimental projects, offer shared legal clinics for first-time founders, and host regular cross-disciplinary showcases alongside local craftspeople—ensuring fresh ideas, practical skills, and creative energy continue to flow freely across traditional boundaries.', NULL, 'Clustering creates a local pool of specialized ______, making it easier for firms to recruit. (ONE WORD ONLY)', NULL, 'labour', 'The first advantage is ''a shared pool of specialized labour.''', 'hard', 'ml-l-15-p6', 'Lecture: Why Craft Guilds and Research Parks Cluster Together', NULL),
('f1200000-0000-4000-8000-00000000020a'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a striking economic pattern that spans centuries: why both medieval craft guilds and twenty-first-century university research parks thrive when competing specialists cluster in the exact same neighbourhood.

At first glance, clustering seems counterintuitive. Why would a skilled potter set up a brick kiln next door to five rival ceramicists, or why would a young biotechnology start-up lease expensive office space beside three competing research laboratories? Economic geographers point to three enduring advantages—often called agglomeration effects—that outweigh the fear of local rivalry.

The first advantage is a shared pool of specialized labour. In a Renaissance textile quarter, master weavers, dyers, and loom carpenters lived within walking distance of one another, so an expanding workshop could hire trained apprentices at short notice. Similarly, a modern university research park gives start-ups immediate access to postdoctoral engineers, patent attorneys, and laboratory technicians without forcing workers to uproot their families when switching jobs.

The second advantage involves specialized suppliers and shared infrastructure. A lone glassblower in an isolated village must ship silica sand and furnace bricks from afar at steep expense. Within a craft district, however, multiple workshops buy raw materials in bulk and share expensive equipment such as high-temperature annealing ovens. In a research park, the equivalent is shared core facilities: electron microscopes, clean rooms, and supercomputing clusters that no single young firm could afford to build alone.

The third—and perhaps most subtle—advantage is the rapid circulation of tacit knowledge. Textbooks and academic journals capture formal equations, yet much practical expertise is learned only by watching someone''s hands or chatting informally over coffee. In both craft markets and campus cafés, casual conversations reveal which glazes crack in humid weather, or which sensor adhesive fails under vibration. Economists refer to these unplanned, everyday exchanges as knowledge spillovers.

Of course, clustering also carries real economic and spatial risks. Overcrowded districts can drive up commercial rents, pricing out emerging artisans or early-stage researchers who need affordable studio space and flexible workshop leases. Furthermore, if an entire cluster depends on a single narrow industry, a sudden technological shift or supply-chain disruption can leave the whole district economically vulnerable. To guard against stagnation, forward-thinking research parks actively reserve low-cost incubator benches for experimental projects, offer shared legal clinics for first-time founders, and host regular cross-disciplinary showcases alongside local craftspeople—ensuring fresh ideas, practical skills, and creative energy continue to flow freely across traditional boundaries.', NULL, 'Isolated artisans face high costs when shipping raw materials such as silica ______ and bricks. (ONE WORD ONLY)', NULL, 'sand', 'An isolated glassblower ''must ship silica sand and furnace bricks from afar at steep expense.''', 'hard', 'ml-l-15-p6', 'Lecture: Why Craft Guilds and Research Parks Cluster Together', NULL),
('f1200000-0000-4000-8000-00000000020b'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a striking economic pattern that spans centuries: why both medieval craft guilds and twenty-first-century university research parks thrive when competing specialists cluster in the exact same neighbourhood.

At first glance, clustering seems counterintuitive. Why would a skilled potter set up a brick kiln next door to five rival ceramicists, or why would a young biotechnology start-up lease expensive office space beside three competing research laboratories? Economic geographers point to three enduring advantages—often called agglomeration effects—that outweigh the fear of local rivalry.

The first advantage is a shared pool of specialized labour. In a Renaissance textile quarter, master weavers, dyers, and loom carpenters lived within walking distance of one another, so an expanding workshop could hire trained apprentices at short notice. Similarly, a modern university research park gives start-ups immediate access to postdoctoral engineers, patent attorneys, and laboratory technicians without forcing workers to uproot their families when switching jobs.

The second advantage involves specialized suppliers and shared infrastructure. A lone glassblower in an isolated village must ship silica sand and furnace bricks from afar at steep expense. Within a craft district, however, multiple workshops buy raw materials in bulk and share expensive equipment such as high-temperature annealing ovens. In a research park, the equivalent is shared core facilities: electron microscopes, clean rooms, and supercomputing clusters that no single young firm could afford to build alone.

The third—and perhaps most subtle—advantage is the rapid circulation of tacit knowledge. Textbooks and academic journals capture formal equations, yet much practical expertise is learned only by watching someone''s hands or chatting informally over coffee. In both craft markets and campus cafés, casual conversations reveal which glazes crack in humid weather, or which sensor adhesive fails under vibration. Economists refer to these unplanned, everyday exchanges as knowledge spillovers.

Of course, clustering also carries real economic and spatial risks. Overcrowded districts can drive up commercial rents, pricing out emerging artisans or early-stage researchers who need affordable studio space and flexible workshop leases. Furthermore, if an entire cluster depends on a single narrow industry, a sudden technological shift or supply-chain disruption can leave the whole district economically vulnerable. To guard against stagnation, forward-thinking research parks actively reserve low-cost incubator benches for experimental projects, offer shared legal clinics for first-time founders, and host regular cross-disciplinary showcases alongside local craftspeople—ensuring fresh ideas, practical skills, and creative energy continue to flow freely across traditional boundaries.', NULL, 'Research parks offer shared core facilities like clean rooms and electron ______. (ONE WORD ONLY)', NULL, 'microscopes', 'Shared core facilities include ''electron microscopes, clean rooms, and supercomputing clusters.''', 'hard', 'ml-l-15-p6', 'Lecture: Why Craft Guilds and Research Parks Cluster Together', NULL),
('f1200000-0000-4000-8000-00000000020c'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a striking economic pattern that spans centuries: why both medieval craft guilds and twenty-first-century university research parks thrive when competing specialists cluster in the exact same neighbourhood.

At first glance, clustering seems counterintuitive. Why would a skilled potter set up a brick kiln next door to five rival ceramicists, or why would a young biotechnology start-up lease expensive office space beside three competing research laboratories? Economic geographers point to three enduring advantages—often called agglomeration effects—that outweigh the fear of local rivalry.

The first advantage is a shared pool of specialized labour. In a Renaissance textile quarter, master weavers, dyers, and loom carpenters lived within walking distance of one another, so an expanding workshop could hire trained apprentices at short notice. Similarly, a modern university research park gives start-ups immediate access to postdoctoral engineers, patent attorneys, and laboratory technicians without forcing workers to uproot their families when switching jobs.

The second advantage involves specialized suppliers and shared infrastructure. A lone glassblower in an isolated village must ship silica sand and furnace bricks from afar at steep expense. Within a craft district, however, multiple workshops buy raw materials in bulk and share expensive equipment such as high-temperature annealing ovens. In a research park, the equivalent is shared core facilities: electron microscopes, clean rooms, and supercomputing clusters that no single young firm could afford to build alone.

The third—and perhaps most subtle—advantage is the rapid circulation of tacit knowledge. Textbooks and academic journals capture formal equations, yet much practical expertise is learned only by watching someone''s hands or chatting informally over coffee. In both craft markets and campus cafés, casual conversations reveal which glazes crack in humid weather, or which sensor adhesive fails under vibration. Economists refer to these unplanned, everyday exchanges as knowledge spillovers.

Of course, clustering also carries real economic and spatial risks. Overcrowded districts can drive up commercial rents, pricing out emerging artisans or early-stage researchers who need affordable studio space and flexible workshop leases. Furthermore, if an entire cluster depends on a single narrow industry, a sudden technological shift or supply-chain disruption can leave the whole district economically vulnerable. To guard against stagnation, forward-thinking research parks actively reserve low-cost incubator benches for experimental projects, offer shared legal clinics for first-time founders, and host regular cross-disciplinary showcases alongside local craftspeople—ensuring fresh ideas, practical skills, and creative energy continue to flow freely across traditional boundaries.', NULL, 'Unplanned, informal exchanges of practical expertise are called knowledge ______. (ONE WORD ONLY)', NULL, 'spillovers', 'Economists refer to these unplanned exchanges as ''knowledge spillovers.''', 'hard', 'ml-l-15-p6', 'Lecture: Why Craft Guilds and Research Parks Cluster Together', NULL),
('f1200000-0000-4000-8000-00000000020d'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a striking economic pattern that spans centuries: why both medieval craft guilds and twenty-first-century university research parks thrive when competing specialists cluster in the exact same neighbourhood.

At first glance, clustering seems counterintuitive. Why would a skilled potter set up a brick kiln next door to five rival ceramicists, or why would a young biotechnology start-up lease expensive office space beside three competing research laboratories? Economic geographers point to three enduring advantages—often called agglomeration effects—that outweigh the fear of local rivalry.

The first advantage is a shared pool of specialized labour. In a Renaissance textile quarter, master weavers, dyers, and loom carpenters lived within walking distance of one another, so an expanding workshop could hire trained apprentices at short notice. Similarly, a modern university research park gives start-ups immediate access to postdoctoral engineers, patent attorneys, and laboratory technicians without forcing workers to uproot their families when switching jobs.

The second advantage involves specialized suppliers and shared infrastructure. A lone glassblower in an isolated village must ship silica sand and furnace bricks from afar at steep expense. Within a craft district, however, multiple workshops buy raw materials in bulk and share expensive equipment such as high-temperature annealing ovens. In a research park, the equivalent is shared core facilities: electron microscopes, clean rooms, and supercomputing clusters that no single young firm could afford to build alone.

The third—and perhaps most subtle—advantage is the rapid circulation of tacit knowledge. Textbooks and academic journals capture formal equations, yet much practical expertise is learned only by watching someone''s hands or chatting informally over coffee. In both craft markets and campus cafés, casual conversations reveal which glazes crack in humid weather, or which sensor adhesive fails under vibration. Economists refer to these unplanned, everyday exchanges as knowledge spillovers.

Of course, clustering also carries real economic and spatial risks. Overcrowded districts can drive up commercial rents, pricing out emerging artisans or early-stage researchers who need affordable studio space and flexible workshop leases. Furthermore, if an entire cluster depends on a single narrow industry, a sudden technological shift or supply-chain disruption can leave the whole district economically vulnerable. To guard against stagnation, forward-thinking research parks actively reserve low-cost incubator benches for experimental projects, offer shared legal clinics for first-time founders, and host regular cross-disciplinary showcases alongside local craftspeople—ensuring fresh ideas, practical skills, and creative energy continue to flow freely across traditional boundaries.', NULL, 'To prevent rising rents from excluding newcomers, progressive parks reserve low-cost ______ space. (ONE WORD ONLY)', NULL, 'incubator', 'Forward-thinking parks ''actively reserve low-cost incubator benches for experimental projects.''', 'hard', 'ml-l-15-p6', 'Lecture: Why Craft Guilds and Research Parks Cluster Together', NULL)
ON CONFLICT (id) DO UPDATE SET
  part_number = EXCLUDED.part_number,
  question_type = EXCLUDED.question_type,
  passage_or_transcript = EXCLUDED.passage_or_transcript,
  question_text = EXCLUDED.question_text,
  options_json = EXCLUDED.options_json,
  correct_answer = EXCLUDED.correct_answer,
  explanation = EXCLUDED.explanation,
  difficulty = EXCLUDED.difficulty,
  passage_group_id = EXCLUDED.passage_group_id,
  passage_title = EXCLUDED.passage_title,
  visual_map_json = EXCLUDED.visual_map_json;
