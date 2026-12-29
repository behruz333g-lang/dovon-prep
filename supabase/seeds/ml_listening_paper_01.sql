-- Multilevel Listening Paper 1 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-000000000001'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''m trying to sign up for the evening yoga class, but the online portal says it''s full.
Man: Let me check the live roster for you. Ah, someone cancelled their Tuesday spot ten minutes ago, so I can put you down right now if you have your membership card.
Woman: Brilliant, here it is.

Extract 2
Man: Hi, is this the lost property desk? I left my navy gym bag near the squash courts around noon.
Woman: We did have a navy bag handed in, though it has a bright yellow luggage tag on the handle and a pair of running shoes inside.
Man: Oh, mine has a red strap and only a towel and water bottle. I''ll check the changing rooms then.

Extract 3
Announcement: Attention swimmers. Due to routine filter maintenance in the Olympic pool, lanes one through four will remain closed until two o''clock this afternoon. Lap swimmers are welcome to use the leisure pool at no extra charge during this period.

Extract 4
Woman: Good morning, I''d like to rent two badminton rackets and a tube of shuttlecocks for an hour.
Man: Sure. Rackets are three pounds each, and shuttlecocks are two pounds for a pack of three. Just leave a refundable ten-pound deposit at the counter, and bring everything back before five.

Extract 5
Man: Hey Maya, are we still meeting at the climbing wall after work?
Woman: Actually, I twisted my ankle slightly on the treadmill this morning, so I''d rather skip climbing today. How about we grab a smoothie at the center café instead?
Man: Sounds sensible—let''s do that at six.

Extract 6
Woman: Receptionist speaking. How can I help?
Caller: Hi, I booked a tennis court for Saturday at ten, under the name Karimov. Could I push it back to eleven-thirty?
Woman: Saturday at eleven-thirty is already taken, I''m afraid, but we have an indoor court free at one o''clock.
Caller: One o''clock works fine, thank you.

Extract 7
Man: Excuse me, does the number fourteen bus stop right outside the sports center?
Woman: It used to, before the roadworks started last month. Now you need to walk past the car park to the corner of Oak Street, where the temporary shelter is set up.

Extract 8
Woman: Remember to bring a padlock if you''re using the lockers downstairs. The coin-operated ones were replaced last week, and the new digital ones aren''t active until next Monday, so personal padlocks are required for now.', NULL, 'Extract 1: Why is the woman able to join the evening yoga class?', '["The instructor added extra spaces.","Another member recently withdrew.","The online portal had a technical error.","She is registering for a morning session instead."]'::jsonb, 'Another member recently withdrew.', 'The man explains that someone cancelled their Tuesday spot ten minutes ago, creating an opening.', 'easy', 'ml-l-01-p1', 'Everyday Situations Around the Community Sports Center', NULL),
('f1200000-0000-4000-8000-000000000002'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''m trying to sign up for the evening yoga class, but the online portal says it''s full.
Man: Let me check the live roster for you. Ah, someone cancelled their Tuesday spot ten minutes ago, so I can put you down right now if you have your membership card.
Woman: Brilliant, here it is.

Extract 2
Man: Hi, is this the lost property desk? I left my navy gym bag near the squash courts around noon.
Woman: We did have a navy bag handed in, though it has a bright yellow luggage tag on the handle and a pair of running shoes inside.
Man: Oh, mine has a red strap and only a towel and water bottle. I''ll check the changing rooms then.

Extract 3
Announcement: Attention swimmers. Due to routine filter maintenance in the Olympic pool, lanes one through four will remain closed until two o''clock this afternoon. Lap swimmers are welcome to use the leisure pool at no extra charge during this period.

Extract 4
Woman: Good morning, I''d like to rent two badminton rackets and a tube of shuttlecocks for an hour.
Man: Sure. Rackets are three pounds each, and shuttlecocks are two pounds for a pack of three. Just leave a refundable ten-pound deposit at the counter, and bring everything back before five.

Extract 5
Man: Hey Maya, are we still meeting at the climbing wall after work?
Woman: Actually, I twisted my ankle slightly on the treadmill this morning, so I''d rather skip climbing today. How about we grab a smoothie at the center café instead?
Man: Sounds sensible—let''s do that at six.

Extract 6
Woman: Receptionist speaking. How can I help?
Caller: Hi, I booked a tennis court for Saturday at ten, under the name Karimov. Could I push it back to eleven-thirty?
Woman: Saturday at eleven-thirty is already taken, I''m afraid, but we have an indoor court free at one o''clock.
Caller: One o''clock works fine, thank you.

Extract 7
Man: Excuse me, does the number fourteen bus stop right outside the sports center?
Woman: It used to, before the roadworks started last month. Now you need to walk past the car park to the corner of Oak Street, where the temporary shelter is set up.

Extract 8
Woman: Remember to bring a padlock if you''re using the lockers downstairs. The coin-operated ones were replaced last week, and the new digital ones aren''t active until next Monday, so personal padlocks are required for now.', NULL, 'Extract 2: Why does the man decide to check the changing rooms?', '["The lost property desk is closed.","His bag was seen near the showers.","The handed-in bag does not match his.","His running shoes were stolen."]'::jsonb, 'The handed-in bag does not match his.', 'The handed-in navy bag has a yellow tag and running shoes, whereas his has a red strap, a towel, and a water bottle.', 'easy', 'ml-l-01-p1', 'Everyday Situations Around the Community Sports Center', NULL),
('f1200000-0000-4000-8000-000000000003'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''m trying to sign up for the evening yoga class, but the online portal says it''s full.
Man: Let me check the live roster for you. Ah, someone cancelled their Tuesday spot ten minutes ago, so I can put you down right now if you have your membership card.
Woman: Brilliant, here it is.

Extract 2
Man: Hi, is this the lost property desk? I left my navy gym bag near the squash courts around noon.
Woman: We did have a navy bag handed in, though it has a bright yellow luggage tag on the handle and a pair of running shoes inside.
Man: Oh, mine has a red strap and only a towel and water bottle. I''ll check the changing rooms then.

Extract 3
Announcement: Attention swimmers. Due to routine filter maintenance in the Olympic pool, lanes one through four will remain closed until two o''clock this afternoon. Lap swimmers are welcome to use the leisure pool at no extra charge during this period.

Extract 4
Woman: Good morning, I''d like to rent two badminton rackets and a tube of shuttlecocks for an hour.
Man: Sure. Rackets are three pounds each, and shuttlecocks are two pounds for a pack of three. Just leave a refundable ten-pound deposit at the counter, and bring everything back before five.

Extract 5
Man: Hey Maya, are we still meeting at the climbing wall after work?
Woman: Actually, I twisted my ankle slightly on the treadmill this morning, so I''d rather skip climbing today. How about we grab a smoothie at the center café instead?
Man: Sounds sensible—let''s do that at six.

Extract 6
Woman: Receptionist speaking. How can I help?
Caller: Hi, I booked a tennis court for Saturday at ten, under the name Karimov. Could I push it back to eleven-thirty?
Woman: Saturday at eleven-thirty is already taken, I''m afraid, but we have an indoor court free at one o''clock.
Caller: One o''clock works fine, thank you.

Extract 7
Man: Excuse me, does the number fourteen bus stop right outside the sports center?
Woman: It used to, before the roadworks started last month. Now you need to walk past the car park to the corner of Oak Street, where the temporary shelter is set up.

Extract 8
Woman: Remember to bring a padlock if you''re using the lockers downstairs. The coin-operated ones were replaced last week, and the new digital ones aren''t active until next Monday, so personal padlocks are required for now.', NULL, 'Extract 3: What should lap swimmers do until two o''clock?', '["Wait in the spectator gallery","Use the leisure pool instead","Pay an extra fee for lane five","Return after five o''clock"]'::jsonb, 'Use the leisure pool instead', 'The announcement states lap swimmers may use the leisure pool at no extra charge until 2:00 p.m.', 'easy', 'ml-l-01-p1', 'Everyday Situations Around the Community Sports Center', NULL),
('f1200000-0000-4000-8000-000000000004'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''m trying to sign up for the evening yoga class, but the online portal says it''s full.
Man: Let me check the live roster for you. Ah, someone cancelled their Tuesday spot ten minutes ago, so I can put you down right now if you have your membership card.
Woman: Brilliant, here it is.

Extract 2
Man: Hi, is this the lost property desk? I left my navy gym bag near the squash courts around noon.
Woman: We did have a navy bag handed in, though it has a bright yellow luggage tag on the handle and a pair of running shoes inside.
Man: Oh, mine has a red strap and only a towel and water bottle. I''ll check the changing rooms then.

Extract 3
Announcement: Attention swimmers. Due to routine filter maintenance in the Olympic pool, lanes one through four will remain closed until two o''clock this afternoon. Lap swimmers are welcome to use the leisure pool at no extra charge during this period.

Extract 4
Woman: Good morning, I''d like to rent two badminton rackets and a tube of shuttlecocks for an hour.
Man: Sure. Rackets are three pounds each, and shuttlecocks are two pounds for a pack of three. Just leave a refundable ten-pound deposit at the counter, and bring everything back before five.

Extract 5
Man: Hey Maya, are we still meeting at the climbing wall after work?
Woman: Actually, I twisted my ankle slightly on the treadmill this morning, so I''d rather skip climbing today. How about we grab a smoothie at the center café instead?
Man: Sounds sensible—let''s do that at six.

Extract 6
Woman: Receptionist speaking. How can I help?
Caller: Hi, I booked a tennis court for Saturday at ten, under the name Karimov. Could I push it back to eleven-thirty?
Woman: Saturday at eleven-thirty is already taken, I''m afraid, but we have an indoor court free at one o''clock.
Caller: One o''clock works fine, thank you.

Extract 7
Man: Excuse me, does the number fourteen bus stop right outside the sports center?
Woman: It used to, before the roadworks started last month. Now you need to walk past the car park to the corner of Oak Street, where the temporary shelter is set up.

Extract 8
Woman: Remember to bring a padlock if you''re using the lockers downstairs. The coin-operated ones were replaced last week, and the new digital ones aren''t active until next Monday, so personal padlocks are required for now.', NULL, 'Extract 4: How much will the woman pay for the rental itself, excluding the deposit?', '["Five pounds","Six pounds","Eight pounds","Ten pounds"]'::jsonb, 'Eight pounds', 'Two rackets at three pounds each (6 pounds) plus one tube of shuttlecocks (2 pounds) equals eight pounds.', 'easy', 'ml-l-01-p1', 'Everyday Situations Around the Community Sports Center', NULL),
('f1200000-0000-4000-8000-000000000005'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''m trying to sign up for the evening yoga class, but the online portal says it''s full.
Man: Let me check the live roster for you. Ah, someone cancelled their Tuesday spot ten minutes ago, so I can put you down right now if you have your membership card.
Woman: Brilliant, here it is.

Extract 2
Man: Hi, is this the lost property desk? I left my navy gym bag near the squash courts around noon.
Woman: We did have a navy bag handed in, though it has a bright yellow luggage tag on the handle and a pair of running shoes inside.
Man: Oh, mine has a red strap and only a towel and water bottle. I''ll check the changing rooms then.

Extract 3
Announcement: Attention swimmers. Due to routine filter maintenance in the Olympic pool, lanes one through four will remain closed until two o''clock this afternoon. Lap swimmers are welcome to use the leisure pool at no extra charge during this period.

Extract 4
Woman: Good morning, I''d like to rent two badminton rackets and a tube of shuttlecocks for an hour.
Man: Sure. Rackets are three pounds each, and shuttlecocks are two pounds for a pack of three. Just leave a refundable ten-pound deposit at the counter, and bring everything back before five.

Extract 5
Man: Hey Maya, are we still meeting at the climbing wall after work?
Woman: Actually, I twisted my ankle slightly on the treadmill this morning, so I''d rather skip climbing today. How about we grab a smoothie at the center café instead?
Man: Sounds sensible—let''s do that at six.

Extract 6
Woman: Receptionist speaking. How can I help?
Caller: Hi, I booked a tennis court for Saturday at ten, under the name Karimov. Could I push it back to eleven-thirty?
Woman: Saturday at eleven-thirty is already taken, I''m afraid, but we have an indoor court free at one o''clock.
Caller: One o''clock works fine, thank you.

Extract 7
Man: Excuse me, does the number fourteen bus stop right outside the sports center?
Woman: It used to, before the roadworks started last month. Now you need to walk past the car park to the corner of Oak Street, where the temporary shelter is set up.

Extract 8
Woman: Remember to bring a padlock if you''re using the lockers downstairs. The coin-operated ones were replaced last week, and the new digital ones aren''t active until next Monday, so personal padlocks are required for now.', NULL, 'Extract 5: Why does Maya suggest meeting at the café?', '["She injured her ankle earlier.","The climbing wall is under repair.","She has to finish work late.","She forgot her climbing shoes."]'::jsonb, 'She injured her ankle earlier.', 'Maya says she twisted her ankle slightly on the treadmill that morning and prefers to skip climbing.', 'easy', 'ml-l-01-p1', 'Everyday Situations Around the Community Sports Center', NULL),
('f1200000-0000-4000-8000-000000000006'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''m trying to sign up for the evening yoga class, but the online portal says it''s full.
Man: Let me check the live roster for you. Ah, someone cancelled their Tuesday spot ten minutes ago, so I can put you down right now if you have your membership card.
Woman: Brilliant, here it is.

Extract 2
Man: Hi, is this the lost property desk? I left my navy gym bag near the squash courts around noon.
Woman: We did have a navy bag handed in, though it has a bright yellow luggage tag on the handle and a pair of running shoes inside.
Man: Oh, mine has a red strap and only a towel and water bottle. I''ll check the changing rooms then.

Extract 3
Announcement: Attention swimmers. Due to routine filter maintenance in the Olympic pool, lanes one through four will remain closed until two o''clock this afternoon. Lap swimmers are welcome to use the leisure pool at no extra charge during this period.

Extract 4
Woman: Good morning, I''d like to rent two badminton rackets and a tube of shuttlecocks for an hour.
Man: Sure. Rackets are three pounds each, and shuttlecocks are two pounds for a pack of three. Just leave a refundable ten-pound deposit at the counter, and bring everything back before five.

Extract 5
Man: Hey Maya, are we still meeting at the climbing wall after work?
Woman: Actually, I twisted my ankle slightly on the treadmill this morning, so I''d rather skip climbing today. How about we grab a smoothie at the center café instead?
Man: Sounds sensible—let''s do that at six.

Extract 6
Woman: Receptionist speaking. How can I help?
Caller: Hi, I booked a tennis court for Saturday at ten, under the name Karimov. Could I push it back to eleven-thirty?
Woman: Saturday at eleven-thirty is already taken, I''m afraid, but we have an indoor court free at one o''clock.
Caller: One o''clock works fine, thank you.

Extract 7
Man: Excuse me, does the number fourteen bus stop right outside the sports center?
Woman: It used to, before the roadworks started last month. Now you need to walk past the car park to the corner of Oak Street, where the temporary shelter is set up.

Extract 8
Woman: Remember to bring a padlock if you''re using the lockers downstairs. The coin-operated ones were replaced last week, and the new digital ones aren''t active until next Monday, so personal padlocks are required for now.', NULL, 'Extract 6: When will the caller''s tennis court booking now take place?', '["At 10:00 a.m. on Saturday","At 11:30 a.m. on Saturday","At 1:00 p.m. on Saturday","At 1:00 p.m. on Sunday"]'::jsonb, 'At 1:00 p.m. on Saturday', '11:30 on Saturday is taken, so the caller accepts the indoor court at 1:00 p.m. on Saturday.', 'easy', 'ml-l-01-p1', 'Everyday Situations Around the Community Sports Center', NULL),
('f1200000-0000-4000-8000-000000000007'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''m trying to sign up for the evening yoga class, but the online portal says it''s full.
Man: Let me check the live roster for you. Ah, someone cancelled their Tuesday spot ten minutes ago, so I can put you down right now if you have your membership card.
Woman: Brilliant, here it is.

Extract 2
Man: Hi, is this the lost property desk? I left my navy gym bag near the squash courts around noon.
Woman: We did have a navy bag handed in, though it has a bright yellow luggage tag on the handle and a pair of running shoes inside.
Man: Oh, mine has a red strap and only a towel and water bottle. I''ll check the changing rooms then.

Extract 3
Announcement: Attention swimmers. Due to routine filter maintenance in the Olympic pool, lanes one through four will remain closed until two o''clock this afternoon. Lap swimmers are welcome to use the leisure pool at no extra charge during this period.

Extract 4
Woman: Good morning, I''d like to rent two badminton rackets and a tube of shuttlecocks for an hour.
Man: Sure. Rackets are three pounds each, and shuttlecocks are two pounds for a pack of three. Just leave a refundable ten-pound deposit at the counter, and bring everything back before five.

Extract 5
Man: Hey Maya, are we still meeting at the climbing wall after work?
Woman: Actually, I twisted my ankle slightly on the treadmill this morning, so I''d rather skip climbing today. How about we grab a smoothie at the center café instead?
Man: Sounds sensible—let''s do that at six.

Extract 6
Woman: Receptionist speaking. How can I help?
Caller: Hi, I booked a tennis court for Saturday at ten, under the name Karimov. Could I push it back to eleven-thirty?
Woman: Saturday at eleven-thirty is already taken, I''m afraid, but we have an indoor court free at one o''clock.
Caller: One o''clock works fine, thank you.

Extract 7
Man: Excuse me, does the number fourteen bus stop right outside the sports center?
Woman: It used to, before the roadworks started last month. Now you need to walk past the car park to the corner of Oak Street, where the temporary shelter is set up.

Extract 8
Woman: Remember to bring a padlock if you''re using the lockers downstairs. The coin-operated ones were replaced last week, and the new digital ones aren''t active until next Monday, so personal padlocks are required for now.', NULL, 'Extract 7: Where must the man go to catch the number fourteen bus?', '["Directly outside the main doors","To the corner of Oak Street","Inside the underground car park","Across from the train station"]'::jsonb, 'To the corner of Oak Street', 'Because of roadworks, the temporary bus shelter is at the corner of Oak Street past the car park.', 'easy', 'ml-l-01-p1', 'Everyday Situations Around the Community Sports Center', NULL),
('f1200000-0000-4000-8000-000000000008'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''m trying to sign up for the evening yoga class, but the online portal says it''s full.
Man: Let me check the live roster for you. Ah, someone cancelled their Tuesday spot ten minutes ago, so I can put you down right now if you have your membership card.
Woman: Brilliant, here it is.

Extract 2
Man: Hi, is this the lost property desk? I left my navy gym bag near the squash courts around noon.
Woman: We did have a navy bag handed in, though it has a bright yellow luggage tag on the handle and a pair of running shoes inside.
Man: Oh, mine has a red strap and only a towel and water bottle. I''ll check the changing rooms then.

Extract 3
Announcement: Attention swimmers. Due to routine filter maintenance in the Olympic pool, lanes one through four will remain closed until two o''clock this afternoon. Lap swimmers are welcome to use the leisure pool at no extra charge during this period.

Extract 4
Woman: Good morning, I''d like to rent two badminton rackets and a tube of shuttlecocks for an hour.
Man: Sure. Rackets are three pounds each, and shuttlecocks are two pounds for a pack of three. Just leave a refundable ten-pound deposit at the counter, and bring everything back before five.

Extract 5
Man: Hey Maya, are we still meeting at the climbing wall after work?
Woman: Actually, I twisted my ankle slightly on the treadmill this morning, so I''d rather skip climbing today. How about we grab a smoothie at the center café instead?
Man: Sounds sensible—let''s do that at six.

Extract 6
Woman: Receptionist speaking. How can I help?
Caller: Hi, I booked a tennis court for Saturday at ten, under the name Karimov. Could I push it back to eleven-thirty?
Woman: Saturday at eleven-thirty is already taken, I''m afraid, but we have an indoor court free at one o''clock.
Caller: One o''clock works fine, thank you.

Extract 7
Man: Excuse me, does the number fourteen bus stop right outside the sports center?
Woman: It used to, before the roadworks started last month. Now you need to walk past the car park to the corner of Oak Street, where the temporary shelter is set up.

Extract 8
Woman: Remember to bring a padlock if you''re using the lockers downstairs. The coin-operated ones were replaced last week, and the new digital ones aren''t active until next Monday, so personal padlocks are required for now.', NULL, 'Extract 8: What do visitors currently need in order to use the downstairs lockers?', '["A digital access code","Small coins","Their own padlock","A reception key"]'::jsonb, 'Their own padlock', 'Coin-operated locks were removed and digital ones are not active until Monday, so personal padlocks are required.', 'easy', 'ml-l-01-p1', 'Everyday Situations Around the Community Sports Center', NULL),
('f1200000-0000-4000-8000-000000000009'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for volunteering at the Community Sports Center''s annual Summer Fitness Festival. Before we open the gates, let''s go through a few key updates so everyone gives visitors accurate information.

First, the opening ceremony was originally printed on the flyers as starting at nine-thirty, but the mayor''s office asked us to push it back slightly, so it will now begin at ten o''clock on the main lawn. Please make sure guests heading to the registration tent know that the welcome packs are ready right away.

Second, regarding the charity five-kilometer fun run: participants do not need to wear their own trainers if they want to test the sponsor''s demo shoes, though they must bring a valid passport or driving licence—actually, sorry, a student card is not accepted, only a government photo ID—no, wait, let me check the memo. Yes, just a standard wristband is enough for the run itself, while a deposit is only for shoe trials. Actually, for the volunteer check-in, every helper should collect a green lanyard from the office.

Third, the outdoor basketball tournament has moved because the south courts are being resurfaced. Instead of Court B, all matches will take place in the indoor arena, which has air conditioning and seating for two hundred spectators.

Fourth, our nutrition workshop with Dr. Patel is scheduled for two-fifteen in Studio Three. Previously we charged five pounds for non-members, but thanks to a local grant, entry is completely free today, though seats are limited to thirty people.

Finally, if anyone asks about parking, the overflow field behind the stadium is open until eight in the evening. Remind drivers not to leave valuables in sight and to display the yellow permit on their dashboard.', NULL, 'The opening ceremony will now start at ______ a.m. on the main lawn. (ONE WORD AND/OR A NUMBER)', NULL, 'ten', 'Although flyers say 9:30, the speaker corrects this to ten o''clock.', 'easy', 'ml-l-01-p2', 'Summer Fitness Festival Briefing', NULL),
('f1200000-0000-4000-8000-00000000000a'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for volunteering at the Community Sports Center''s annual Summer Fitness Festival. Before we open the gates, let''s go through a few key updates so everyone gives visitors accurate information.

First, the opening ceremony was originally printed on the flyers as starting at nine-thirty, but the mayor''s office asked us to push it back slightly, so it will now begin at ten o''clock on the main lawn. Please make sure guests heading to the registration tent know that the welcome packs are ready right away.

Second, regarding the charity five-kilometer fun run: participants do not need to wear their own trainers if they want to test the sponsor''s demo shoes, though they must bring a valid passport or driving licence—actually, sorry, a student card is not accepted, only a government photo ID—no, wait, let me check the memo. Yes, just a standard wristband is enough for the run itself, while a deposit is only for shoe trials. Actually, for the volunteer check-in, every helper should collect a green lanyard from the office.

Third, the outdoor basketball tournament has moved because the south courts are being resurfaced. Instead of Court B, all matches will take place in the indoor arena, which has air conditioning and seating for two hundred spectators.

Fourth, our nutrition workshop with Dr. Patel is scheduled for two-fifteen in Studio Three. Previously we charged five pounds for non-members, but thanks to a local grant, entry is completely free today, though seats are limited to thirty people.

Finally, if anyone asks about parking, the overflow field behind the stadium is open until eight in the evening. Remind drivers not to leave valuables in sight and to display the yellow permit on their dashboard.', NULL, 'Every volunteer needs to pick up a green ______ from the office. (ONE WORD AND/OR A NUMBER)', NULL, 'lanyard', 'The briefing states: ''every helper should collect a green lanyard from the office.''', 'easy', 'ml-l-01-p2', 'Summer Fitness Festival Briefing', NULL),
('f1200000-0000-4000-8000-00000000000b'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for volunteering at the Community Sports Center''s annual Summer Fitness Festival. Before we open the gates, let''s go through a few key updates so everyone gives visitors accurate information.

First, the opening ceremony was originally printed on the flyers as starting at nine-thirty, but the mayor''s office asked us to push it back slightly, so it will now begin at ten o''clock on the main lawn. Please make sure guests heading to the registration tent know that the welcome packs are ready right away.

Second, regarding the charity five-kilometer fun run: participants do not need to wear their own trainers if they want to test the sponsor''s demo shoes, though they must bring a valid passport or driving licence—actually, sorry, a student card is not accepted, only a government photo ID—no, wait, let me check the memo. Yes, just a standard wristband is enough for the run itself, while a deposit is only for shoe trials. Actually, for the volunteer check-in, every helper should collect a green lanyard from the office.

Third, the outdoor basketball tournament has moved because the south courts are being resurfaced. Instead of Court B, all matches will take place in the indoor arena, which has air conditioning and seating for two hundred spectators.

Fourth, our nutrition workshop with Dr. Patel is scheduled for two-fifteen in Studio Three. Previously we charged five pounds for non-members, but thanks to a local grant, entry is completely free today, though seats are limited to thirty people.

Finally, if anyone asks about parking, the overflow field behind the stadium is open until eight in the evening. Remind drivers not to leave valuables in sight and to display the yellow permit on their dashboard.', NULL, 'The basketball matches have been relocated to the ______ arena. (ONE WORD AND/OR A NUMBER)', NULL, 'indoor', 'Instead of Court B, all matches will take place in the indoor arena.', 'easy', 'ml-l-01-p2', 'Summer Fitness Festival Briefing', NULL),
('f1200000-0000-4000-8000-00000000000c'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for volunteering at the Community Sports Center''s annual Summer Fitness Festival. Before we open the gates, let''s go through a few key updates so everyone gives visitors accurate information.

First, the opening ceremony was originally printed on the flyers as starting at nine-thirty, but the mayor''s office asked us to push it back slightly, so it will now begin at ten o''clock on the main lawn. Please make sure guests heading to the registration tent know that the welcome packs are ready right away.

Second, regarding the charity five-kilometer fun run: participants do not need to wear their own trainers if they want to test the sponsor''s demo shoes, though they must bring a valid passport or driving licence—actually, sorry, a student card is not accepted, only a government photo ID—no, wait, let me check the memo. Yes, just a standard wristband is enough for the run itself, while a deposit is only for shoe trials. Actually, for the volunteer check-in, every helper should collect a green lanyard from the office.

Third, the outdoor basketball tournament has moved because the south courts are being resurfaced. Instead of Court B, all matches will take place in the indoor arena, which has air conditioning and seating for two hundred spectators.

Fourth, our nutrition workshop with Dr. Patel is scheduled for two-fifteen in Studio Three. Previously we charged five pounds for non-members, but thanks to a local grant, entry is completely free today, though seats are limited to thirty people.

Finally, if anyone asks about parking, the overflow field behind the stadium is open until eight in the evening. Remind drivers not to leave valuables in sight and to display the yellow permit on their dashboard.', NULL, 'The nutrition workshop with Dr. Patel will be held in Studio ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Three', 'The workshop is scheduled for 2:15 in Studio Three.', 'easy', 'ml-l-01-p2', 'Summer Fitness Festival Briefing', NULL),
('f1200000-0000-4000-8000-00000000000d'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for volunteering at the Community Sports Center''s annual Summer Fitness Festival. Before we open the gates, let''s go through a few key updates so everyone gives visitors accurate information.

First, the opening ceremony was originally printed on the flyers as starting at nine-thirty, but the mayor''s office asked us to push it back slightly, so it will now begin at ten o''clock on the main lawn. Please make sure guests heading to the registration tent know that the welcome packs are ready right away.

Second, regarding the charity five-kilometer fun run: participants do not need to wear their own trainers if they want to test the sponsor''s demo shoes, though they must bring a valid passport or driving licence—actually, sorry, a student card is not accepted, only a government photo ID—no, wait, let me check the memo. Yes, just a standard wristband is enough for the run itself, while a deposit is only for shoe trials. Actually, for the volunteer check-in, every helper should collect a green lanyard from the office.

Third, the outdoor basketball tournament has moved because the south courts are being resurfaced. Instead of Court B, all matches will take place in the indoor arena, which has air conditioning and seating for two hundred spectators.

Fourth, our nutrition workshop with Dr. Patel is scheduled for two-fifteen in Studio Three. Previously we charged five pounds for non-members, but thanks to a local grant, entry is completely free today, though seats are limited to thirty people.

Finally, if anyone asks about parking, the overflow field behind the stadium is open until eight in the evening. Remind drivers not to leave valuables in sight and to display the yellow permit on their dashboard.', NULL, 'The nutrition workshop can accommodate a maximum of ______ participants. (ONE WORD AND/OR A NUMBER)', NULL, 'thirty', 'Seats for the workshop are limited to thirty people.', 'easy', 'ml-l-01-p2', 'Summer Fitness Festival Briefing', NULL),
('f1200000-0000-4000-8000-00000000000e'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for volunteering at the Community Sports Center''s annual Summer Fitness Festival. Before we open the gates, let''s go through a few key updates so everyone gives visitors accurate information.

First, the opening ceremony was originally printed on the flyers as starting at nine-thirty, but the mayor''s office asked us to push it back slightly, so it will now begin at ten o''clock on the main lawn. Please make sure guests heading to the registration tent know that the welcome packs are ready right away.

Second, regarding the charity five-kilometer fun run: participants do not need to wear their own trainers if they want to test the sponsor''s demo shoes, though they must bring a valid passport or driving licence—actually, sorry, a student card is not accepted, only a government photo ID—no, wait, let me check the memo. Yes, just a standard wristband is enough for the run itself, while a deposit is only for shoe trials. Actually, for the volunteer check-in, every helper should collect a green lanyard from the office.

Third, the outdoor basketball tournament has moved because the south courts are being resurfaced. Instead of Court B, all matches will take place in the indoor arena, which has air conditioning and seating for two hundred spectators.

Fourth, our nutrition workshop with Dr. Patel is scheduled for two-fifteen in Studio Three. Previously we charged five pounds for non-members, but thanks to a local grant, entry is completely free today, though seats are limited to thirty people.

Finally, if anyone asks about parking, the overflow field behind the stadium is open until eight in the evening. Remind drivers not to leave valuables in sight and to display the yellow permit on their dashboard.', NULL, 'Drivers using the overflow field must put a ______ permit on their dashboard. (ONE WORD AND/OR A NUMBER)', NULL, 'yellow', 'Drivers are reminded to display the yellow permit on their dashboard.', 'easy', 'ml-l-01-p2', 'Summer Fitness Festival Briefing', NULL),
('f1200000-0000-4000-8000-00000000000f'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I''ve been using the sports center''s new mobile app for about a month, and honestly, the biggest win for me is how quickly I can reserve a squash court. Before, I had to call reception and wait on hold during my lunch break. Now I tap twice on my phone and get an instant confirmation. I haven''t bothered with the workout tracking features yet, because booking slots was all I really wanted.

Speaker 2: To be fair, the design looks modern, but I find the notification system exhausting. Every single time a spin class has a cancellation or a trainer posts a tip, my phone buzzes. I tried turning off alerts in the settings menu, yet promotional messages still slip through. Until they fix that, I''d rather just check the timetable on the website.

Speaker 3: What surprised me most wasn''t the booking calendar—it''s the community challenge board. Seeing neighbours log their weekly swimming distances actually motivated me to add an extra twenty laps on Fridays. I''m not usually competitive, so I didn''t expect a digital leaderboard to push me, yet here I am, swimming further than I have in years.

Speaker 4: I think the developers forgot that not everyone has the latest smartphone. On my older handset, the interactive floor plan freezes whenever I try to pick a specific treadmill or bike. Reception staff are always polite when I ask them to book for me in person, of course, but it defeats the purpose of launching an app if half the screens won''t load properly.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Excessive alerts make the app annoying to use.
B. Friendly competition on the app increased their exercise output.
C. The app saves time when reserving sports facilities.
D. Technical lag on older devices limits the app''s usefulness.
E. The personal training videos are worth the subscription fee.
F. Customer support inside the app responds very slowly.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 1 praises how quickly they can reserve a squash court compared to calling reception.', 'medium', 'ml-l-01-p3', 'Member Views on the New Sports Center App', NULL),
('f1200000-0000-4000-8000-000000000010'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I''ve been using the sports center''s new mobile app for about a month, and honestly, the biggest win for me is how quickly I can reserve a squash court. Before, I had to call reception and wait on hold during my lunch break. Now I tap twice on my phone and get an instant confirmation. I haven''t bothered with the workout tracking features yet, because booking slots was all I really wanted.

Speaker 2: To be fair, the design looks modern, but I find the notification system exhausting. Every single time a spin class has a cancellation or a trainer posts a tip, my phone buzzes. I tried turning off alerts in the settings menu, yet promotional messages still slip through. Until they fix that, I''d rather just check the timetable on the website.

Speaker 3: What surprised me most wasn''t the booking calendar—it''s the community challenge board. Seeing neighbours log their weekly swimming distances actually motivated me to add an extra twenty laps on Fridays. I''m not usually competitive, so I didn''t expect a digital leaderboard to push me, yet here I am, swimming further than I have in years.

Speaker 4: I think the developers forgot that not everyone has the latest smartphone. On my older handset, the interactive floor plan freezes whenever I try to pick a specific treadmill or bike. Reception staff are always polite when I ask them to book for me in person, of course, but it defeats the purpose of launching an app if half the screens won''t load properly.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Excessive alerts make the app annoying to use.
B. Friendly competition on the app increased their exercise output.
C. The app saves time when reserving sports facilities.
D. Technical lag on older devices limits the app''s usefulness.
E. The personal training videos are worth the subscription fee.
F. Customer support inside the app responds very slowly.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 2 finds the constant notifications exhausting and says promotional messages still slip through.', 'medium', 'ml-l-01-p3', 'Member Views on the New Sports Center App', NULL),
('f1200000-0000-4000-8000-000000000011'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I''ve been using the sports center''s new mobile app for about a month, and honestly, the biggest win for me is how quickly I can reserve a squash court. Before, I had to call reception and wait on hold during my lunch break. Now I tap twice on my phone and get an instant confirmation. I haven''t bothered with the workout tracking features yet, because booking slots was all I really wanted.

Speaker 2: To be fair, the design looks modern, but I find the notification system exhausting. Every single time a spin class has a cancellation or a trainer posts a tip, my phone buzzes. I tried turning off alerts in the settings menu, yet promotional messages still slip through. Until they fix that, I''d rather just check the timetable on the website.

Speaker 3: What surprised me most wasn''t the booking calendar—it''s the community challenge board. Seeing neighbours log their weekly swimming distances actually motivated me to add an extra twenty laps on Fridays. I''m not usually competitive, so I didn''t expect a digital leaderboard to push me, yet here I am, swimming further than I have in years.

Speaker 4: I think the developers forgot that not everyone has the latest smartphone. On my older handset, the interactive floor plan freezes whenever I try to pick a specific treadmill or bike. Reception staff are always polite when I ask them to book for me in person, of course, but it defeats the purpose of launching an app if half the screens won''t load properly.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Excessive alerts make the app annoying to use.
B. Friendly competition on the app increased their exercise output.
C. The app saves time when reserving sports facilities.
D. Technical lag on older devices limits the app''s usefulness.
E. The personal training videos are worth the subscription fee.
F. Customer support inside the app responds very slowly.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 3 says the community challenge board motivated them to swim an extra twenty laps on Fridays.', 'medium', 'ml-l-01-p3', 'Member Views on the New Sports Center App', NULL),
('f1200000-0000-4000-8000-000000000012'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I''ve been using the sports center''s new mobile app for about a month, and honestly, the biggest win for me is how quickly I can reserve a squash court. Before, I had to call reception and wait on hold during my lunch break. Now I tap twice on my phone and get an instant confirmation. I haven''t bothered with the workout tracking features yet, because booking slots was all I really wanted.

Speaker 2: To be fair, the design looks modern, but I find the notification system exhausting. Every single time a spin class has a cancellation or a trainer posts a tip, my phone buzzes. I tried turning off alerts in the settings menu, yet promotional messages still slip through. Until they fix that, I''d rather just check the timetable on the website.

Speaker 3: What surprised me most wasn''t the booking calendar—it''s the community challenge board. Seeing neighbours log their weekly swimming distances actually motivated me to add an extra twenty laps on Fridays. I''m not usually competitive, so I didn''t expect a digital leaderboard to push me, yet here I am, swimming further than I have in years.

Speaker 4: I think the developers forgot that not everyone has the latest smartphone. On my older handset, the interactive floor plan freezes whenever I try to pick a specific treadmill or bike. Reception staff are always polite when I ask them to book for me in person, of course, but it defeats the purpose of launching an app if half the screens won''t load properly.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Excessive alerts make the app annoying to use.
B. Friendly competition on the app increased their exercise output.
C. The app saves time when reserving sports facilities.
D. Technical lag on older devices limits the app''s usefulness.
E. The personal training videos are worth the subscription fee.
F. Customer support inside the app responds very slowly.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 4 notes that the interactive floor plan freezes on an older handset.', 'medium', 'ml-l-01-p3', 'Member Views on the New Sports Center App', NULL),
('f1200000-0000-4000-8000-000000000013'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Westside Sports Complex! Let''s take a quick walk through the ground floor using your orientation map so you never get lost between sessions.

You''ll enter through the Main Entrance at the bottom center of the plan, where the Reception Desk sits right in front of you. To your left is the Café Terrace in the bottom-left corner, and straight ahead lies the open Central Atrium.

If you''re looking for the First Aid & Physiotherapy Suite, turn immediately right as you pass the Reception Desk—it occupies the bottom-right space, right beside the entrance doors so emergency crews have direct access.

Now, walk back into the Central Atrium and head toward the western corridor on your left. Just above the Café Terrace in the middle-left section is the Cycling Spin Studio, easily spotted by its glass wall. Continue straight north past the Spin Studio into the top-left corner, and you''ll find the Equipment Hire Counter, where you can borrow mats and rackets.

Returning to the middle of the building, right in the center above the Atrium sits the Weightlifting Zone, which is padded with heavy rubber flooring. Directly behind it at the very top-center of the map is the Indoor Running Track—you can''t miss the blue surface.

Finally, head over to the eastern side on your right. In the middle-right room, directly opposite the Spin Studio across the hall, we have the Boxing & Martial Arts Room. And if you continue up into the top-right corner, you''ll reach the Sauna & Recovery Lounge, perfect after a tough workout.', NULL, 'Where is the First Aid & Physiotherapy Suite located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right from Reception leads to the bottom-right space, which is Zone G.', 'medium', 'ml-l-01-p4', 'Westside Sports Complex Ground-Floor Orientation', '{"title":"Westside Sports Complex — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Reception Desk (just inside Main Entrance)","Central Atrium (center-bottom)","Café Terrace (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Corner room beyond the Café Terrace"},{"label":"B","position":"top-center","hint":"Directly north of the Central Atrium"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Café Terrace"},{"label":"E","position":"center","hint":"Between the Atrium and top-center"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000014'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Westside Sports Complex! Let''s take a quick walk through the ground floor using your orientation map so you never get lost between sessions.

You''ll enter through the Main Entrance at the bottom center of the plan, where the Reception Desk sits right in front of you. To your left is the Café Terrace in the bottom-left corner, and straight ahead lies the open Central Atrium.

If you''re looking for the First Aid & Physiotherapy Suite, turn immediately right as you pass the Reception Desk—it occupies the bottom-right space, right beside the entrance doors so emergency crews have direct access.

Now, walk back into the Central Atrium and head toward the western corridor on your left. Just above the Café Terrace in the middle-left section is the Cycling Spin Studio, easily spotted by its glass wall. Continue straight north past the Spin Studio into the top-left corner, and you''ll find the Equipment Hire Counter, where you can borrow mats and rackets.

Returning to the middle of the building, right in the center above the Atrium sits the Weightlifting Zone, which is padded with heavy rubber flooring. Directly behind it at the very top-center of the map is the Indoor Running Track—you can''t miss the blue surface.

Finally, head over to the eastern side on your right. In the middle-right room, directly opposite the Spin Studio across the hall, we have the Boxing & Martial Arts Room. And if you continue up into the top-right corner, you''ll reach the Sauna & Recovery Lounge, perfect after a tough workout.', NULL, 'Which zone represents the Cycling Spin Studio?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Just above the Café Terrace in the middle-left section is Zone D.', 'medium', 'ml-l-01-p4', 'Westside Sports Complex Ground-Floor Orientation', '{"title":"Westside Sports Complex — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Reception Desk (just inside Main Entrance)","Central Atrium (center-bottom)","Café Terrace (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Corner room beyond the Café Terrace"},{"label":"B","position":"top-center","hint":"Directly north of the Central Atrium"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Café Terrace"},{"label":"E","position":"center","hint":"Between the Atrium and top-center"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000015'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Westside Sports Complex! Let''s take a quick walk through the ground floor using your orientation map so you never get lost between sessions.

You''ll enter through the Main Entrance at the bottom center of the plan, where the Reception Desk sits right in front of you. To your left is the Café Terrace in the bottom-left corner, and straight ahead lies the open Central Atrium.

If you''re looking for the First Aid & Physiotherapy Suite, turn immediately right as you pass the Reception Desk—it occupies the bottom-right space, right beside the entrance doors so emergency crews have direct access.

Now, walk back into the Central Atrium and head toward the western corridor on your left. Just above the Café Terrace in the middle-left section is the Cycling Spin Studio, easily spotted by its glass wall. Continue straight north past the Spin Studio into the top-left corner, and you''ll find the Equipment Hire Counter, where you can borrow mats and rackets.

Returning to the middle of the building, right in the center above the Atrium sits the Weightlifting Zone, which is padded with heavy rubber flooring. Directly behind it at the very top-center of the map is the Indoor Running Track—you can''t miss the blue surface.

Finally, head over to the eastern side on your right. In the middle-right room, directly opposite the Spin Studio across the hall, we have the Boxing & Martial Arts Room. And if you continue up into the top-right corner, you''ll reach the Sauna & Recovery Lounge, perfect after a tough workout.', NULL, 'Where can visitors find the Equipment Hire Counter?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing north past the Spin Studio into the top-left corner leads to Zone A.', 'medium', 'ml-l-01-p4', 'Westside Sports Complex Ground-Floor Orientation', '{"title":"Westside Sports Complex — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Reception Desk (just inside Main Entrance)","Central Atrium (center-bottom)","Café Terrace (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Corner room beyond the Café Terrace"},{"label":"B","position":"top-center","hint":"Directly north of the Central Atrium"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Café Terrace"},{"label":"E","position":"center","hint":"Between the Atrium and top-center"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000016'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Westside Sports Complex! Let''s take a quick walk through the ground floor using your orientation map so you never get lost between sessions.

You''ll enter through the Main Entrance at the bottom center of the plan, where the Reception Desk sits right in front of you. To your left is the Café Terrace in the bottom-left corner, and straight ahead lies the open Central Atrium.

If you''re looking for the First Aid & Physiotherapy Suite, turn immediately right as you pass the Reception Desk—it occupies the bottom-right space, right beside the entrance doors so emergency crews have direct access.

Now, walk back into the Central Atrium and head toward the western corridor on your left. Just above the Café Terrace in the middle-left section is the Cycling Spin Studio, easily spotted by its glass wall. Continue straight north past the Spin Studio into the top-left corner, and you''ll find the Equipment Hire Counter, where you can borrow mats and rackets.

Returning to the middle of the building, right in the center above the Atrium sits the Weightlifting Zone, which is padded with heavy rubber flooring. Directly behind it at the very top-center of the map is the Indoor Running Track—you can''t miss the blue surface.

Finally, head over to the eastern side on your right. In the middle-right room, directly opposite the Spin Studio across the hall, we have the Boxing & Martial Arts Room. And if you continue up into the top-right corner, you''ll reach the Sauna & Recovery Lounge, perfect after a tough workout.', NULL, 'Which zone is the Indoor Running Track?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the central Weightlifting Zone (E) at the top-center is Zone B.', 'medium', 'ml-l-01-p4', 'Westside Sports Complex Ground-Floor Orientation', '{"title":"Westside Sports Complex — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Reception Desk (just inside Main Entrance)","Central Atrium (center-bottom)","Café Terrace (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Corner room beyond the Café Terrace"},{"label":"B","position":"top-center","hint":"Directly north of the Central Atrium"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Café Terrace"},{"label":"E","position":"center","hint":"Between the Atrium and top-center"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000017'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Westside Sports Complex! Let''s take a quick walk through the ground floor using your orientation map so you never get lost between sessions.

You''ll enter through the Main Entrance at the bottom center of the plan, where the Reception Desk sits right in front of you. To your left is the Café Terrace in the bottom-left corner, and straight ahead lies the open Central Atrium.

If you''re looking for the First Aid & Physiotherapy Suite, turn immediately right as you pass the Reception Desk—it occupies the bottom-right space, right beside the entrance doors so emergency crews have direct access.

Now, walk back into the Central Atrium and head toward the western corridor on your left. Just above the Café Terrace in the middle-left section is the Cycling Spin Studio, easily spotted by its glass wall. Continue straight north past the Spin Studio into the top-left corner, and you''ll find the Equipment Hire Counter, where you can borrow mats and rackets.

Returning to the middle of the building, right in the center above the Atrium sits the Weightlifting Zone, which is padded with heavy rubber flooring. Directly behind it at the very top-center of the map is the Indoor Running Track—you can''t miss the blue surface.

Finally, head over to the eastern side on your right. In the middle-right room, directly opposite the Spin Studio across the hall, we have the Boxing & Martial Arts Room. And if you continue up into the top-right corner, you''ll reach the Sauna & Recovery Lounge, perfect after a tough workout.', NULL, 'Where is the Boxing & Martial Arts Room situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right room directly opposite the Spin Studio (D) is Zone F.', 'medium', 'ml-l-01-p4', 'Westside Sports Complex Ground-Floor Orientation', '{"title":"Westside Sports Complex — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Reception Desk (just inside Main Entrance)","Central Atrium (center-bottom)","Café Terrace (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Corner room beyond the Café Terrace"},{"label":"B","position":"top-center","hint":"Directly north of the Central Atrium"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Café Terrace"},{"label":"E","position":"center","hint":"Between the Atrium and top-center"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000018'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Coach: Sam, I noticed you''ve been cutting your warm-ups short before sprint drills all week. Is everything alright, or are you feeling rushed before evening sessions?
Athlete: Honestly, Coach, I feel like ten minutes of slow jogging eats into the time we could spend on explosive block starts. My legs already feel loose and warm from cycling twenty minutes to the center.
Coach: I understand why it feels that way, yet cycling uses a completely different range of motion in your hips and calves. Skip dynamic stretches now, and by November you''ll be nursing a tight hamstring pull. Let''s compromise: keep the light jog to four minutes, then do six minutes of targeted drills and lunges.
Athlete: Fair enough—I definitely don''t want another winter watching meets from the sidelines.

Extract 2
Manager: Thanks for meeting, Priya. Our evening electricity bill jumped eighteen percent last quarter, and the council wants us to trim operating costs without reducing public opening hours.
Priya: I''ve audited the main hall over the past fortnight. Right now, half the overhead floodlights stay blazing at full power even when only two badminton courts are booked at nine o''clock. If we install ceiling motion sensors per court, we''ll cut lighting waste immediately.
Manager: That sounds promising, though what about the upfront installation cost and disruption to evening leagues?
Priya: The contractor can fit them on Sunday morning before we open, and energy savings mean the system pays for itself in seven months, without disturbing players at all.

Extract 3
Parent: Excuse me, my daughter joined the junior swimming squad last month, and she''s suddenly quite nervous about Saturday''s gala. She thinks everyone else in her lane has been competing for years.
Instructor: That''s completely normal at nine years old, especially before a first event. Saturday''s meet is actually an informal time-trial—there are no podium medals or elimination heats, just young swimmers racing their own personal bests in a friendly setting.
Parent: Oh, that''s a huge relief. Should I tell her not to worry about touching the wall first?
Instructor: Exactly. Remind her to focus on smooth turns and steady breathing, and she''ll genuinely enjoy the atmosphere alongside her teammates.', NULL, 'Extract 1: Why has Sam been shortening his warm-up?', '["He arrives late to practice.","He believes his commute already warms him up.","He finds dynamic stretches too painful.","He wants to leave training earlier."]'::jsonb, 'He believes his commute already warms him up.', 'Sam says his legs already feel loose from cycling to the center and wants more time for sprint starts.', 'medium', 'ml-l-01-p5', 'Conversations on Sports Coaching & Facility Management', NULL),
('f1200000-0000-4000-8000-000000000019'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Coach: Sam, I noticed you''ve been cutting your warm-ups short before sprint drills all week. Is everything alright, or are you feeling rushed before evening sessions?
Athlete: Honestly, Coach, I feel like ten minutes of slow jogging eats into the time we could spend on explosive block starts. My legs already feel loose and warm from cycling twenty minutes to the center.
Coach: I understand why it feels that way, yet cycling uses a completely different range of motion in your hips and calves. Skip dynamic stretches now, and by November you''ll be nursing a tight hamstring pull. Let''s compromise: keep the light jog to four minutes, then do six minutes of targeted drills and lunges.
Athlete: Fair enough—I definitely don''t want another winter watching meets from the sidelines.

Extract 2
Manager: Thanks for meeting, Priya. Our evening electricity bill jumped eighteen percent last quarter, and the council wants us to trim operating costs without reducing public opening hours.
Priya: I''ve audited the main hall over the past fortnight. Right now, half the overhead floodlights stay blazing at full power even when only two badminton courts are booked at nine o''clock. If we install ceiling motion sensors per court, we''ll cut lighting waste immediately.
Manager: That sounds promising, though what about the upfront installation cost and disruption to evening leagues?
Priya: The contractor can fit them on Sunday morning before we open, and energy savings mean the system pays for itself in seven months, without disturbing players at all.

Extract 3
Parent: Excuse me, my daughter joined the junior swimming squad last month, and she''s suddenly quite nervous about Saturday''s gala. She thinks everyone else in her lane has been competing for years.
Instructor: That''s completely normal at nine years old, especially before a first event. Saturday''s meet is actually an informal time-trial—there are no podium medals or elimination heats, just young swimmers racing their own personal bests in a friendly setting.
Parent: Oh, that''s a huge relief. Should I tell her not to worry about touching the wall first?
Instructor: Exactly. Remind her to focus on smooth turns and steady breathing, and she''ll genuinely enjoy the atmosphere alongside her teammates.', NULL, 'Extract 1: What do the coach and Sam agree to do?', '["Replace jogging with extra cycling","Shorten the jog and focus on targeted drills","Cancel sprint drills until November","Extend the total training session by ten minutes"]'::jsonb, 'Shorten the jog and focus on targeted drills', 'They compromise on a four-minute jog followed by six minutes of targeted drills.', 'medium', 'ml-l-01-p5', 'Conversations on Sports Coaching & Facility Management', NULL),
('f1200000-0000-4000-8000-00000000001a'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Coach: Sam, I noticed you''ve been cutting your warm-ups short before sprint drills all week. Is everything alright, or are you feeling rushed before evening sessions?
Athlete: Honestly, Coach, I feel like ten minutes of slow jogging eats into the time we could spend on explosive block starts. My legs already feel loose and warm from cycling twenty minutes to the center.
Coach: I understand why it feels that way, yet cycling uses a completely different range of motion in your hips and calves. Skip dynamic stretches now, and by November you''ll be nursing a tight hamstring pull. Let''s compromise: keep the light jog to four minutes, then do six minutes of targeted drills and lunges.
Athlete: Fair enough—I definitely don''t want another winter watching meets from the sidelines.

Extract 2
Manager: Thanks for meeting, Priya. Our evening electricity bill jumped eighteen percent last quarter, and the council wants us to trim operating costs without reducing public opening hours.
Priya: I''ve audited the main hall over the past fortnight. Right now, half the overhead floodlights stay blazing at full power even when only two badminton courts are booked at nine o''clock. If we install ceiling motion sensors per court, we''ll cut lighting waste immediately.
Manager: That sounds promising, though what about the upfront installation cost and disruption to evening leagues?
Priya: The contractor can fit them on Sunday morning before we open, and energy savings mean the system pays for itself in seven months, without disturbing players at all.

Extract 3
Parent: Excuse me, my daughter joined the junior swimming squad last month, and she''s suddenly quite nervous about Saturday''s gala. She thinks everyone else in her lane has been competing for years.
Instructor: That''s completely normal at nine years old, especially before a first event. Saturday''s meet is actually an informal time-trial—there are no podium medals or elimination heats, just young swimmers racing their own personal bests in a friendly setting.
Parent: Oh, that''s a huge relief. Should I tell her not to worry about touching the wall first?
Instructor: Exactly. Remind her to focus on smooth turns and steady breathing, and she''ll genuinely enjoy the atmosphere alongside her teammates.', NULL, 'Extract 2: What constraint must the sports center respect while cutting energy costs?', '["It cannot close earlier or open later.","It cannot increase membership prices.","It must replace all badminton courts.","It must reduce staff shifts."]'::jsonb, 'It cannot close earlier or open later.', 'The manager states the council wants to trim costs without reducing opening hours.', 'medium', 'ml-l-01-p5', 'Conversations on Sports Coaching & Facility Management', NULL),
('f1200000-0000-4000-8000-00000000001b'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Coach: Sam, I noticed you''ve been cutting your warm-ups short before sprint drills all week. Is everything alright, or are you feeling rushed before evening sessions?
Athlete: Honestly, Coach, I feel like ten minutes of slow jogging eats into the time we could spend on explosive block starts. My legs already feel loose and warm from cycling twenty minutes to the center.
Coach: I understand why it feels that way, yet cycling uses a completely different range of motion in your hips and calves. Skip dynamic stretches now, and by November you''ll be nursing a tight hamstring pull. Let''s compromise: keep the light jog to four minutes, then do six minutes of targeted drills and lunges.
Athlete: Fair enough—I definitely don''t want another winter watching meets from the sidelines.

Extract 2
Manager: Thanks for meeting, Priya. Our evening electricity bill jumped eighteen percent last quarter, and the council wants us to trim operating costs without reducing public opening hours.
Priya: I''ve audited the main hall over the past fortnight. Right now, half the overhead floodlights stay blazing at full power even when only two badminton courts are booked at nine o''clock. If we install ceiling motion sensors per court, we''ll cut lighting waste immediately.
Manager: That sounds promising, though what about the upfront installation cost and disruption to evening leagues?
Priya: The contractor can fit them on Sunday morning before we open, and energy savings mean the system pays for itself in seven months, without disturbing players at all.

Extract 3
Parent: Excuse me, my daughter joined the junior swimming squad last month, and she''s suddenly quite nervous about Saturday''s gala. She thinks everyone else in her lane has been competing for years.
Instructor: That''s completely normal at nine years old, especially before a first event. Saturday''s meet is actually an informal time-trial—there are no podium medals or elimination heats, just young swimmers racing their own personal bests in a friendly setting.
Parent: Oh, that''s a huge relief. Should I tell her not to worry about touching the wall first?
Instructor: Exactly. Remind her to focus on smooth turns and steady breathing, and she''ll genuinely enjoy the atmosphere alongside her teammates.', NULL, 'Extract 2: How does Priya justify the upfront cost of motion sensors?', '["The council offered a full subsidy.","Players will pay a small lighting fee.","Energy savings will recover the cost within seven months.","The sensors can be installed by existing staff."]'::jsonb, 'Energy savings will recover the cost within seven months.', 'Priya states that the installation ''pays for itself in seven months.''', 'medium', 'ml-l-01-p5', 'Conversations on Sports Coaching & Facility Management', NULL),
('f1200000-0000-4000-8000-00000000001c'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Coach: Sam, I noticed you''ve been cutting your warm-ups short before sprint drills all week. Is everything alright, or are you feeling rushed before evening sessions?
Athlete: Honestly, Coach, I feel like ten minutes of slow jogging eats into the time we could spend on explosive block starts. My legs already feel loose and warm from cycling twenty minutes to the center.
Coach: I understand why it feels that way, yet cycling uses a completely different range of motion in your hips and calves. Skip dynamic stretches now, and by November you''ll be nursing a tight hamstring pull. Let''s compromise: keep the light jog to four minutes, then do six minutes of targeted drills and lunges.
Athlete: Fair enough—I definitely don''t want another winter watching meets from the sidelines.

Extract 2
Manager: Thanks for meeting, Priya. Our evening electricity bill jumped eighteen percent last quarter, and the council wants us to trim operating costs without reducing public opening hours.
Priya: I''ve audited the main hall over the past fortnight. Right now, half the overhead floodlights stay blazing at full power even when only two badminton courts are booked at nine o''clock. If we install ceiling motion sensors per court, we''ll cut lighting waste immediately.
Manager: That sounds promising, though what about the upfront installation cost and disruption to evening leagues?
Priya: The contractor can fit them on Sunday morning before we open, and energy savings mean the system pays for itself in seven months, without disturbing players at all.

Extract 3
Parent: Excuse me, my daughter joined the junior swimming squad last month, and she''s suddenly quite nervous about Saturday''s gala. She thinks everyone else in her lane has been competing for years.
Instructor: That''s completely normal at nine years old, especially before a first event. Saturday''s meet is actually an informal time-trial—there are no podium medals or elimination heats, just young swimmers racing their own personal bests in a friendly setting.
Parent: Oh, that''s a huge relief. Should I tell her not to worry about touching the wall first?
Instructor: Exactly. Remind her to focus on smooth turns and steady breathing, and she''ll genuinely enjoy the atmosphere alongside her teammates.', NULL, 'Extract 3: Why is the parent''s daughter anxious about Saturday''s event?', '["She has never swum in a deep pool.","She assumes the other swimmers are far more experienced.","She forgot to practice her breathing technique.","She dislikes competing in front of her parents."]'::jsonb, 'She assumes the other swimmers are far more experienced.', 'The parent explains she thinks everyone else has been competing for years.', 'medium', 'ml-l-01-p5', 'Conversations on Sports Coaching & Facility Management', NULL),
('f1200000-0000-4000-8000-00000000001d'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Coach: Sam, I noticed you''ve been cutting your warm-ups short before sprint drills all week. Is everything alright, or are you feeling rushed before evening sessions?
Athlete: Honestly, Coach, I feel like ten minutes of slow jogging eats into the time we could spend on explosive block starts. My legs already feel loose and warm from cycling twenty minutes to the center.
Coach: I understand why it feels that way, yet cycling uses a completely different range of motion in your hips and calves. Skip dynamic stretches now, and by November you''ll be nursing a tight hamstring pull. Let''s compromise: keep the light jog to four minutes, then do six minutes of targeted drills and lunges.
Athlete: Fair enough—I definitely don''t want another winter watching meets from the sidelines.

Extract 2
Manager: Thanks for meeting, Priya. Our evening electricity bill jumped eighteen percent last quarter, and the council wants us to trim operating costs without reducing public opening hours.
Priya: I''ve audited the main hall over the past fortnight. Right now, half the overhead floodlights stay blazing at full power even when only two badminton courts are booked at nine o''clock. If we install ceiling motion sensors per court, we''ll cut lighting waste immediately.
Manager: That sounds promising, though what about the upfront installation cost and disruption to evening leagues?
Priya: The contractor can fit them on Sunday morning before we open, and energy savings mean the system pays for itself in seven months, without disturbing players at all.

Extract 3
Parent: Excuse me, my daughter joined the junior swimming squad last month, and she''s suddenly quite nervous about Saturday''s gala. She thinks everyone else in her lane has been competing for years.
Instructor: That''s completely normal at nine years old, especially before a first event. Saturday''s meet is actually an informal time-trial—there are no podium medals or elimination heats, just young swimmers racing their own personal bests in a friendly setting.
Parent: Oh, that''s a huge relief. Should I tell her not to worry about touching the wall first?
Instructor: Exactly. Remind her to focus on smooth turns and steady breathing, and she''ll genuinely enjoy the atmosphere alongside her teammates.', NULL, 'Extract 3: What makes Saturday''s gala suitable for beginners?', '["Participants are grouped by age and height.","Every swimmer receives a participation medal.","It is a relaxed time-trial with no eliminations.","Coaches swim alongside the junior squad."]'::jsonb, 'It is a relaxed time-trial with no eliminations.', 'The instructor clarifies it is an informal time-trial with no medals or elimination heats.', 'medium', 'ml-l-01-p5', 'Conversations on Sports Coaching & Facility Management', NULL),
('f1200000-0000-4000-8000-00000000001e'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how municipal sports architecture has evolved over the past century, shifting from monumental stadiums built primarily for passive spectators toward welcoming neighbourhood hubs designed for everyday community participation.

In the early twentieth century, urban planners frequently treated athletics as a grand civic spectacle. Massive concrete arenas were erected on the outskirts of industrial cities, surrounded by vast expanses of asphalt parking lots and linked only by infrequent tram lines. While impressive in newsreels or on television, these rigid structures often sat locked and empty for weeks between major regional tournaments, offering little practical value to ordinary residents seeking daily exercise.

By the nineteen-seventies, a markedly different design philosophy emerged in Scandinavia and gradually spread across Europe. Architects began integrating athletic halls directly into dense residential districts, placing public swimming pools and multi-use gymnasiums alongside branch libraries, youth clubs, and health clinics. Crucially, they realized that natural daylight dramatically improves how people feel during exercise. Replacing windowless brick walls with tall, north-facing glazing reduced harsh glare on court surfaces while lowering daytime heating and lighting bills.

Another major breakthrough involved acoustic engineering. Anyone who has visited an old municipal pool knows how deafening the echo of splashing water, echoing voices, and sharp whistles can be. Modern facilities incorporate perforated timber panels along the ceiling to absorb excess reverberation, making it far easier for coaches to instruct beginners—and far less overwhelming for older adults or visitors with sensory sensitivities.

Accessibility has also moved from a reluctant afterthought to a core structural principle. Rather than adding steep, awkward ramps at side entrances, contemporary centers use gentle, continuous slopes that guide wheelchair users and parents with pushchairs seamlessly from the lobby to the poolside. Changing villages now feature height-adjustable benches, contrasting door frames, and tactile floor tiles to assist guests with visual impairments.

Looking ahead, environmental sustainability is the defining metric for civic planners. The excess heat generated by ice rinks or gym ventilation systems is increasingly captured and redirected to warm nearby swimming pools, creating a closed-loop thermal network that slashes carbon emissions and annual utility expenses. In addition, modular steel frames allow interior partitions to be reconfigured as local tastes change—meaning a hall used for indoor football today can become a bouldering and climbing arena twenty years from now without demolishing the building. Ultimately, the most successful sports center is not the largest, but the most adaptable.', NULL, 'Early 20th-century stadiums were often built on city outskirts and surrounded by ______. (ONE WORD ONLY)', NULL, 'asphalt', 'The lecture notes these arenas were ''surrounded by vast expanses of asphalt.''', 'hard', 'ml-l-01-p6', 'Lecture: Designing Inclusive Public Sports Architecture', NULL),
('f1200000-0000-4000-8000-00000000001f'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how municipal sports architecture has evolved over the past century, shifting from monumental stadiums built primarily for passive spectators toward welcoming neighbourhood hubs designed for everyday community participation.

In the early twentieth century, urban planners frequently treated athletics as a grand civic spectacle. Massive concrete arenas were erected on the outskirts of industrial cities, surrounded by vast expanses of asphalt parking lots and linked only by infrequent tram lines. While impressive in newsreels or on television, these rigid structures often sat locked and empty for weeks between major regional tournaments, offering little practical value to ordinary residents seeking daily exercise.

By the nineteen-seventies, a markedly different design philosophy emerged in Scandinavia and gradually spread across Europe. Architects began integrating athletic halls directly into dense residential districts, placing public swimming pools and multi-use gymnasiums alongside branch libraries, youth clubs, and health clinics. Crucially, they realized that natural daylight dramatically improves how people feel during exercise. Replacing windowless brick walls with tall, north-facing glazing reduced harsh glare on court surfaces while lowering daytime heating and lighting bills.

Another major breakthrough involved acoustic engineering. Anyone who has visited an old municipal pool knows how deafening the echo of splashing water, echoing voices, and sharp whistles can be. Modern facilities incorporate perforated timber panels along the ceiling to absorb excess reverberation, making it far easier for coaches to instruct beginners—and far less overwhelming for older adults or visitors with sensory sensitivities.

Accessibility has also moved from a reluctant afterthought to a core structural principle. Rather than adding steep, awkward ramps at side entrances, contemporary centers use gentle, continuous slopes that guide wheelchair users and parents with pushchairs seamlessly from the lobby to the poolside. Changing villages now feature height-adjustable benches, contrasting door frames, and tactile floor tiles to assist guests with visual impairments.

Looking ahead, environmental sustainability is the defining metric for civic planners. The excess heat generated by ice rinks or gym ventilation systems is increasingly captured and redirected to warm nearby swimming pools, creating a closed-loop thermal network that slashes carbon emissions and annual utility expenses. In addition, modular steel frames allow interior partitions to be reconfigured as local tastes change—meaning a hall used for indoor football today can become a bouldering and climbing arena twenty years from now without demolishing the building. Ultimately, the most successful sports center is not the largest, but the most adaptable.', NULL, 'Planners discovered that natural ______ significantly improves mood during workouts. (ONE WORD ONLY)', NULL, 'daylight', 'The speaker states: ''natural daylight dramatically improves how people feel during exercise.''', 'hard', 'ml-l-01-p6', 'Lecture: Designing Inclusive Public Sports Architecture', NULL),
('f1200000-0000-4000-8000-000000000020'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how municipal sports architecture has evolved over the past century, shifting from monumental stadiums built primarily for passive spectators toward welcoming neighbourhood hubs designed for everyday community participation.

In the early twentieth century, urban planners frequently treated athletics as a grand civic spectacle. Massive concrete arenas were erected on the outskirts of industrial cities, surrounded by vast expanses of asphalt parking lots and linked only by infrequent tram lines. While impressive in newsreels or on television, these rigid structures often sat locked and empty for weeks between major regional tournaments, offering little practical value to ordinary residents seeking daily exercise.

By the nineteen-seventies, a markedly different design philosophy emerged in Scandinavia and gradually spread across Europe. Architects began integrating athletic halls directly into dense residential districts, placing public swimming pools and multi-use gymnasiums alongside branch libraries, youth clubs, and health clinics. Crucially, they realized that natural daylight dramatically improves how people feel during exercise. Replacing windowless brick walls with tall, north-facing glazing reduced harsh glare on court surfaces while lowering daytime heating and lighting bills.

Another major breakthrough involved acoustic engineering. Anyone who has visited an old municipal pool knows how deafening the echo of splashing water, echoing voices, and sharp whistles can be. Modern facilities incorporate perforated timber panels along the ceiling to absorb excess reverberation, making it far easier for coaches to instruct beginners—and far less overwhelming for older adults or visitors with sensory sensitivities.

Accessibility has also moved from a reluctant afterthought to a core structural principle. Rather than adding steep, awkward ramps at side entrances, contemporary centers use gentle, continuous slopes that guide wheelchair users and parents with pushchairs seamlessly from the lobby to the poolside. Changing villages now feature height-adjustable benches, contrasting door frames, and tactile floor tiles to assist guests with visual impairments.

Looking ahead, environmental sustainability is the defining metric for civic planners. The excess heat generated by ice rinks or gym ventilation systems is increasingly captured and redirected to warm nearby swimming pools, creating a closed-loop thermal network that slashes carbon emissions and annual utility expenses. In addition, modular steel frames allow interior partitions to be reconfigured as local tastes change—meaning a hall used for indoor football today can become a bouldering and climbing arena twenty years from now without demolishing the building. Ultimately, the most successful sports center is not the largest, but the most adaptable.', NULL, 'Ceiling panels made of perforated ______ help reduce echo inside swimming halls. (ONE WORD ONLY)', NULL, 'timber', 'Modern facilities use ''perforated timber panels along the ceiling to absorb excess reverberation.''', 'hard', 'ml-l-01-p6', 'Lecture: Designing Inclusive Public Sports Architecture', NULL),
('f1200000-0000-4000-8000-000000000021'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how municipal sports architecture has evolved over the past century, shifting from monumental stadiums built primarily for passive spectators toward welcoming neighbourhood hubs designed for everyday community participation.

In the early twentieth century, urban planners frequently treated athletics as a grand civic spectacle. Massive concrete arenas were erected on the outskirts of industrial cities, surrounded by vast expanses of asphalt parking lots and linked only by infrequent tram lines. While impressive in newsreels or on television, these rigid structures often sat locked and empty for weeks between major regional tournaments, offering little practical value to ordinary residents seeking daily exercise.

By the nineteen-seventies, a markedly different design philosophy emerged in Scandinavia and gradually spread across Europe. Architects began integrating athletic halls directly into dense residential districts, placing public swimming pools and multi-use gymnasiums alongside branch libraries, youth clubs, and health clinics. Crucially, they realized that natural daylight dramatically improves how people feel during exercise. Replacing windowless brick walls with tall, north-facing glazing reduced harsh glare on court surfaces while lowering daytime heating and lighting bills.

Another major breakthrough involved acoustic engineering. Anyone who has visited an old municipal pool knows how deafening the echo of splashing water, echoing voices, and sharp whistles can be. Modern facilities incorporate perforated timber panels along the ceiling to absorb excess reverberation, making it far easier for coaches to instruct beginners—and far less overwhelming for older adults or visitors with sensory sensitivities.

Accessibility has also moved from a reluctant afterthought to a core structural principle. Rather than adding steep, awkward ramps at side entrances, contemporary centers use gentle, continuous slopes that guide wheelchair users and parents with pushchairs seamlessly from the lobby to the poolside. Changing villages now feature height-adjustable benches, contrasting door frames, and tactile floor tiles to assist guests with visual impairments.

Looking ahead, environmental sustainability is the defining metric for civic planners. The excess heat generated by ice rinks or gym ventilation systems is increasingly captured and redirected to warm nearby swimming pools, creating a closed-loop thermal network that slashes carbon emissions and annual utility expenses. In addition, modular steel frames allow interior partitions to be reconfigured as local tastes change—meaning a hall used for indoor football today can become a bouldering and climbing arena twenty years from now without demolishing the building. Ultimately, the most successful sports center is not the largest, but the most adaptable.', NULL, 'To aid visitors with visual impairments, modern changing areas use ______ floor tiles. (ONE WORD ONLY)', NULL, 'tactile', 'Changing villages feature ''tactile floor tiles to assist guests with visual impairments.''', 'hard', 'ml-l-01-p6', 'Lecture: Designing Inclusive Public Sports Architecture', NULL),
('f1200000-0000-4000-8000-000000000022'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how municipal sports architecture has evolved over the past century, shifting from monumental stadiums built primarily for passive spectators toward welcoming neighbourhood hubs designed for everyday community participation.

In the early twentieth century, urban planners frequently treated athletics as a grand civic spectacle. Massive concrete arenas were erected on the outskirts of industrial cities, surrounded by vast expanses of asphalt parking lots and linked only by infrequent tram lines. While impressive in newsreels or on television, these rigid structures often sat locked and empty for weeks between major regional tournaments, offering little practical value to ordinary residents seeking daily exercise.

By the nineteen-seventies, a markedly different design philosophy emerged in Scandinavia and gradually spread across Europe. Architects began integrating athletic halls directly into dense residential districts, placing public swimming pools and multi-use gymnasiums alongside branch libraries, youth clubs, and health clinics. Crucially, they realized that natural daylight dramatically improves how people feel during exercise. Replacing windowless brick walls with tall, north-facing glazing reduced harsh glare on court surfaces while lowering daytime heating and lighting bills.

Another major breakthrough involved acoustic engineering. Anyone who has visited an old municipal pool knows how deafening the echo of splashing water, echoing voices, and sharp whistles can be. Modern facilities incorporate perforated timber panels along the ceiling to absorb excess reverberation, making it far easier for coaches to instruct beginners—and far less overwhelming for older adults or visitors with sensory sensitivities.

Accessibility has also moved from a reluctant afterthought to a core structural principle. Rather than adding steep, awkward ramps at side entrances, contemporary centers use gentle, continuous slopes that guide wheelchair users and parents with pushchairs seamlessly from the lobby to the poolside. Changing villages now feature height-adjustable benches, contrasting door frames, and tactile floor tiles to assist guests with visual impairments.

Looking ahead, environmental sustainability is the defining metric for civic planners. The excess heat generated by ice rinks or gym ventilation systems is increasingly captured and redirected to warm nearby swimming pools, creating a closed-loop thermal network that slashes carbon emissions and annual utility expenses. In addition, modular steel frames allow interior partitions to be reconfigured as local tastes change—meaning a hall used for indoor football today can become a bouldering and climbing arena twenty years from now without demolishing the building. Ultimately, the most successful sports center is not the largest, but the most adaptable.', NULL, 'Waste heat from ice rinks can be captured to warm adjacent ______. (ONE WORD ONLY)', NULL, 'pools', 'Captured heat is redirected ''to warm nearby swimming pools.''', 'hard', 'ml-l-01-p6', 'Lecture: Designing Inclusive Public Sports Architecture', NULL),
('f1200000-0000-4000-8000-000000000023'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how municipal sports architecture has evolved over the past century, shifting from monumental stadiums built primarily for passive spectators toward welcoming neighbourhood hubs designed for everyday community participation.

In the early twentieth century, urban planners frequently treated athletics as a grand civic spectacle. Massive concrete arenas were erected on the outskirts of industrial cities, surrounded by vast expanses of asphalt parking lots and linked only by infrequent tram lines. While impressive in newsreels or on television, these rigid structures often sat locked and empty for weeks between major regional tournaments, offering little practical value to ordinary residents seeking daily exercise.

By the nineteen-seventies, a markedly different design philosophy emerged in Scandinavia and gradually spread across Europe. Architects began integrating athletic halls directly into dense residential districts, placing public swimming pools and multi-use gymnasiums alongside branch libraries, youth clubs, and health clinics. Crucially, they realized that natural daylight dramatically improves how people feel during exercise. Replacing windowless brick walls with tall, north-facing glazing reduced harsh glare on court surfaces while lowering daytime heating and lighting bills.

Another major breakthrough involved acoustic engineering. Anyone who has visited an old municipal pool knows how deafening the echo of splashing water, echoing voices, and sharp whistles can be. Modern facilities incorporate perforated timber panels along the ceiling to absorb excess reverberation, making it far easier for coaches to instruct beginners—and far less overwhelming for older adults or visitors with sensory sensitivities.

Accessibility has also moved from a reluctant afterthought to a core structural principle. Rather than adding steep, awkward ramps at side entrances, contemporary centers use gentle, continuous slopes that guide wheelchair users and parents with pushchairs seamlessly from the lobby to the poolside. Changing villages now feature height-adjustable benches, contrasting door frames, and tactile floor tiles to assist guests with visual impairments.

Looking ahead, environmental sustainability is the defining metric for civic planners. The excess heat generated by ice rinks or gym ventilation systems is increasingly captured and redirected to warm nearby swimming pools, creating a closed-loop thermal network that slashes carbon emissions and annual utility expenses. In addition, modular steel frames allow interior partitions to be reconfigured as local tastes change—meaning a hall used for indoor football today can become a bouldering and climbing arena twenty years from now without demolishing the building. Ultimately, the most successful sports center is not the largest, but the most adaptable.', NULL, 'Modular steel frames enable interior ______ to be moved as sports trends shift. (ONE WORD ONLY)', NULL, 'partitions', 'Modular frames allow ''interior partitions to be reconfigured as local tastes change.''', 'hard', 'ml-l-01-p6', 'Lecture: Designing Inclusive Public Sports Architecture', NULL)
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
