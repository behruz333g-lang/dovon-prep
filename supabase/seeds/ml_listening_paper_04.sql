-- Multilevel Listening Paper 4 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-00000000006a'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''d like to borrow this architecture book, but the self-checkout screen says my library card is blocked.
Librarian: Let me look up your account. Ah, you have two overdue history magazines from last month, which automatically pauses borrowing until they''re returned—there''s no fine, though, since we abolished late fees in January.

Extract 2
Man: Hi, I reserved a quiet study pod for three o''clock, under the name Alimov. Is it ready?
Woman: Pod Four on the second floor is free, yes, though the power socket in that booth is being repaired this afternoon. If you need to charge a laptop, I can move you to Pod Seven instead.
Man: Pod Seven would be great, thanks.

Extract 3
Announcement: Visitors to the Eco-Park are advised that the wooden boardwalk around Heron Marsh will be closed until four o''clock today while rangers clear fallen willow branches after last night''s windstorm. The lakeside gravel path remains fully open.

Extract 4
Woman: Good morning, how much is it to hire a tandem bicycle for two hours?
Man: Tandem bikes are twelve pounds for the first hour and eight pounds for each additional hour. You''ll also need to leave a twenty-pound refundable key deposit, which we return when you bring the bike back before dusk.

Extract 5
Man: Hey Laylo, are we still meeting at the library''s rooftop reading garden at five?
Woman: Actually, it''s started drizzling, and they lock the terrace doors whenever the tiles get slippery. Let''s meet in the ground-floor periodical lounge by the coffee machine instead.
Man: Good idea—see you there in ten minutes.

Extract 6
Librarian: City Library archives desk, how can I help?
Caller: Hello, I''d like to view the 1920s city tramway photographs on Thursday morning.
Librarian: Archival boxes must be requested at least twenty-four hours in advance. Since Thursday is two days away, I can have them waiting in the Reading Room from nine-thirty if you email your reader number.

Extract 7
Woman: Excuse me, where can I refill my reusable water bottle inside the Eco-Park?
Man: There used to be a fountain beside the bike shed, but it''s disconnected for winter. Walk past the visitor center toward the butterfly meadow, and you''ll see a blue hydration station next to the picnic tables.

Extract 8
Man: Please remember to switch your phone to silent before entering the third-floor silent study hall. Even vibrating alerts carry across the wooden desks, and staff will ask anyone taking calls inside to step out into the stairwell.', NULL, 'Extract 1: Why is the visitor''s library card currently blocked?', '["He owes an unpaid late fee.","His annual membership has expired.","He has not returned two magazines.","He reached the maximum book limit."]'::jsonb, 'He has not returned two magazines.', 'The librarian explains that two overdue history magazines automatically pause borrowing until they are returned.', 'easy', 'ml-l-04-p1', 'Everyday Situations at the City Library & Eco-Park', NULL),
('f1200000-0000-4000-8000-00000000006b'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''d like to borrow this architecture book, but the self-checkout screen says my library card is blocked.
Librarian: Let me look up your account. Ah, you have two overdue history magazines from last month, which automatically pauses borrowing until they''re returned—there''s no fine, though, since we abolished late fees in January.

Extract 2
Man: Hi, I reserved a quiet study pod for three o''clock, under the name Alimov. Is it ready?
Woman: Pod Four on the second floor is free, yes, though the power socket in that booth is being repaired this afternoon. If you need to charge a laptop, I can move you to Pod Seven instead.
Man: Pod Seven would be great, thanks.

Extract 3
Announcement: Visitors to the Eco-Park are advised that the wooden boardwalk around Heron Marsh will be closed until four o''clock today while rangers clear fallen willow branches after last night''s windstorm. The lakeside gravel path remains fully open.

Extract 4
Woman: Good morning, how much is it to hire a tandem bicycle for two hours?
Man: Tandem bikes are twelve pounds for the first hour and eight pounds for each additional hour. You''ll also need to leave a twenty-pound refundable key deposit, which we return when you bring the bike back before dusk.

Extract 5
Man: Hey Laylo, are we still meeting at the library''s rooftop reading garden at five?
Woman: Actually, it''s started drizzling, and they lock the terrace doors whenever the tiles get slippery. Let''s meet in the ground-floor periodical lounge by the coffee machine instead.
Man: Good idea—see you there in ten minutes.

Extract 6
Librarian: City Library archives desk, how can I help?
Caller: Hello, I''d like to view the 1920s city tramway photographs on Thursday morning.
Librarian: Archival boxes must be requested at least twenty-four hours in advance. Since Thursday is two days away, I can have them waiting in the Reading Room from nine-thirty if you email your reader number.

Extract 7
Woman: Excuse me, where can I refill my reusable water bottle inside the Eco-Park?
Man: There used to be a fountain beside the bike shed, but it''s disconnected for winter. Walk past the visitor center toward the butterfly meadow, and you''ll see a blue hydration station next to the picnic tables.

Extract 8
Man: Please remember to switch your phone to silent before entering the third-floor silent study hall. Even vibrating alerts carry across the wooden desks, and staff will ask anyone taking calls inside to step out into the stairwell.', NULL, 'Extract 2: Why does the man accept Pod Seven?', '["Pod Four is already occupied.","Pod Four has a faulty power socket.","Pod Seven is on a quieter floor.","Pod Seven has a larger desk."]'::jsonb, 'Pod Four has a faulty power socket.', 'The power socket in Pod Four is being repaired, so the man moves to Pod Seven to charge his laptop.', 'easy', 'ml-l-04-p1', 'Everyday Situations at the City Library & Eco-Park', NULL),
('f1200000-0000-4000-8000-00000000006c'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''d like to borrow this architecture book, but the self-checkout screen says my library card is blocked.
Librarian: Let me look up your account. Ah, you have two overdue history magazines from last month, which automatically pauses borrowing until they''re returned—there''s no fine, though, since we abolished late fees in January.

Extract 2
Man: Hi, I reserved a quiet study pod for three o''clock, under the name Alimov. Is it ready?
Woman: Pod Four on the second floor is free, yes, though the power socket in that booth is being repaired this afternoon. If you need to charge a laptop, I can move you to Pod Seven instead.
Man: Pod Seven would be great, thanks.

Extract 3
Announcement: Visitors to the Eco-Park are advised that the wooden boardwalk around Heron Marsh will be closed until four o''clock today while rangers clear fallen willow branches after last night''s windstorm. The lakeside gravel path remains fully open.

Extract 4
Woman: Good morning, how much is it to hire a tandem bicycle for two hours?
Man: Tandem bikes are twelve pounds for the first hour and eight pounds for each additional hour. You''ll also need to leave a twenty-pound refundable key deposit, which we return when you bring the bike back before dusk.

Extract 5
Man: Hey Laylo, are we still meeting at the library''s rooftop reading garden at five?
Woman: Actually, it''s started drizzling, and they lock the terrace doors whenever the tiles get slippery. Let''s meet in the ground-floor periodical lounge by the coffee machine instead.
Man: Good idea—see you there in ten minutes.

Extract 6
Librarian: City Library archives desk, how can I help?
Caller: Hello, I''d like to view the 1920s city tramway photographs on Thursday morning.
Librarian: Archival boxes must be requested at least twenty-four hours in advance. Since Thursday is two days away, I can have them waiting in the Reading Room from nine-thirty if you email your reader number.

Extract 7
Woman: Excuse me, where can I refill my reusable water bottle inside the Eco-Park?
Man: There used to be a fountain beside the bike shed, but it''s disconnected for winter. Walk past the visitor center toward the butterfly meadow, and you''ll see a blue hydration station next to the picnic tables.

Extract 8
Man: Please remember to switch your phone to silent before entering the third-floor silent study hall. Even vibrating alerts carry across the wooden desks, and staff will ask anyone taking calls inside to step out into the stairwell.', NULL, 'Extract 3: Why is the wooden boardwalk around Heron Marsh closed?', '["Rangers are clearing storm debris.","The marsh water level is too high.","New wooden planks are being painted.","Migrating birds are nesting nearby."]'::jsonb, 'Rangers are clearing storm debris.', 'The announcement states rangers are clearing fallen willow branches after last night''s windstorm.', 'easy', 'ml-l-04-p1', 'Everyday Situations at the City Library & Eco-Park', NULL),
('f1200000-0000-4000-8000-00000000006d'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''d like to borrow this architecture book, but the self-checkout screen says my library card is blocked.
Librarian: Let me look up your account. Ah, you have two overdue history magazines from last month, which automatically pauses borrowing until they''re returned—there''s no fine, though, since we abolished late fees in January.

Extract 2
Man: Hi, I reserved a quiet study pod for three o''clock, under the name Alimov. Is it ready?
Woman: Pod Four on the second floor is free, yes, though the power socket in that booth is being repaired this afternoon. If you need to charge a laptop, I can move you to Pod Seven instead.
Man: Pod Seven would be great, thanks.

Extract 3
Announcement: Visitors to the Eco-Park are advised that the wooden boardwalk around Heron Marsh will be closed until four o''clock today while rangers clear fallen willow branches after last night''s windstorm. The lakeside gravel path remains fully open.

Extract 4
Woman: Good morning, how much is it to hire a tandem bicycle for two hours?
Man: Tandem bikes are twelve pounds for the first hour and eight pounds for each additional hour. You''ll also need to leave a twenty-pound refundable key deposit, which we return when you bring the bike back before dusk.

Extract 5
Man: Hey Laylo, are we still meeting at the library''s rooftop reading garden at five?
Woman: Actually, it''s started drizzling, and they lock the terrace doors whenever the tiles get slippery. Let''s meet in the ground-floor periodical lounge by the coffee machine instead.
Man: Good idea—see you there in ten minutes.

Extract 6
Librarian: City Library archives desk, how can I help?
Caller: Hello, I''d like to view the 1920s city tramway photographs on Thursday morning.
Librarian: Archival boxes must be requested at least twenty-four hours in advance. Since Thursday is two days away, I can have them waiting in the Reading Room from nine-thirty if you email your reader number.

Extract 7
Woman: Excuse me, where can I refill my reusable water bottle inside the Eco-Park?
Man: There used to be a fountain beside the bike shed, but it''s disconnected for winter. Walk past the visitor center toward the butterfly meadow, and you''ll see a blue hydration station next to the picnic tables.

Extract 8
Man: Please remember to switch your phone to silent before entering the third-floor silent study hall. Even vibrating alerts carry across the wooden desks, and staff will ask anyone taking calls inside to step out into the stairwell.', NULL, 'Extract 4: How much does the rental itself cost for two hours, excluding the deposit?', '["Twelve pounds","Sixteen pounds","Twenty pounds","Twenty-four pounds"]'::jsonb, 'Twenty pounds', 'Twelve pounds for the first hour plus eight pounds for the second hour equals twenty pounds.', 'easy', 'ml-l-04-p1', 'Everyday Situations at the City Library & Eco-Park', NULL),
('f1200000-0000-4000-8000-00000000006e'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''d like to borrow this architecture book, but the self-checkout screen says my library card is blocked.
Librarian: Let me look up your account. Ah, you have two overdue history magazines from last month, which automatically pauses borrowing until they''re returned—there''s no fine, though, since we abolished late fees in January.

Extract 2
Man: Hi, I reserved a quiet study pod for three o''clock, under the name Alimov. Is it ready?
Woman: Pod Four on the second floor is free, yes, though the power socket in that booth is being repaired this afternoon. If you need to charge a laptop, I can move you to Pod Seven instead.
Man: Pod Seven would be great, thanks.

Extract 3
Announcement: Visitors to the Eco-Park are advised that the wooden boardwalk around Heron Marsh will be closed until four o''clock today while rangers clear fallen willow branches after last night''s windstorm. The lakeside gravel path remains fully open.

Extract 4
Woman: Good morning, how much is it to hire a tandem bicycle for two hours?
Man: Tandem bikes are twelve pounds for the first hour and eight pounds for each additional hour. You''ll also need to leave a twenty-pound refundable key deposit, which we return when you bring the bike back before dusk.

Extract 5
Man: Hey Laylo, are we still meeting at the library''s rooftop reading garden at five?
Woman: Actually, it''s started drizzling, and they lock the terrace doors whenever the tiles get slippery. Let''s meet in the ground-floor periodical lounge by the coffee machine instead.
Man: Good idea—see you there in ten minutes.

Extract 6
Librarian: City Library archives desk, how can I help?
Caller: Hello, I''d like to view the 1920s city tramway photographs on Thursday morning.
Librarian: Archival boxes must be requested at least twenty-four hours in advance. Since Thursday is two days away, I can have them waiting in the Reading Room from nine-thirty if you email your reader number.

Extract 7
Woman: Excuse me, where can I refill my reusable water bottle inside the Eco-Park?
Man: There used to be a fountain beside the bike shed, but it''s disconnected for winter. Walk past the visitor center toward the butterfly meadow, and you''ll see a blue hydration station next to the picnic tables.

Extract 8
Man: Please remember to switch your phone to silent before entering the third-floor silent study hall. Even vibrating alerts carry across the wooden desks, and staff will ask anyone taking calls inside to step out into the stairwell.', NULL, 'Extract 5: Why do the speakers change their meeting place?', '["The rooftop garden closes at five.","Rain has made the terrace unsafe.","The coffee machine upstairs is broken.","A book club booked the rooftop."]'::jsonb, 'Rain has made the terrace unsafe.', 'Laylo says it started drizzling and staff lock the terrace doors whenever the tiles get slippery.', 'easy', 'ml-l-04-p1', 'Everyday Situations at the City Library & Eco-Park', NULL),
('f1200000-0000-4000-8000-00000000006f'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''d like to borrow this architecture book, but the self-checkout screen says my library card is blocked.
Librarian: Let me look up your account. Ah, you have two overdue history magazines from last month, which automatically pauses borrowing until they''re returned—there''s no fine, though, since we abolished late fees in January.

Extract 2
Man: Hi, I reserved a quiet study pod for three o''clock, under the name Alimov. Is it ready?
Woman: Pod Four on the second floor is free, yes, though the power socket in that booth is being repaired this afternoon. If you need to charge a laptop, I can move you to Pod Seven instead.
Man: Pod Seven would be great, thanks.

Extract 3
Announcement: Visitors to the Eco-Park are advised that the wooden boardwalk around Heron Marsh will be closed until four o''clock today while rangers clear fallen willow branches after last night''s windstorm. The lakeside gravel path remains fully open.

Extract 4
Woman: Good morning, how much is it to hire a tandem bicycle for two hours?
Man: Tandem bikes are twelve pounds for the first hour and eight pounds for each additional hour. You''ll also need to leave a twenty-pound refundable key deposit, which we return when you bring the bike back before dusk.

Extract 5
Man: Hey Laylo, are we still meeting at the library''s rooftop reading garden at five?
Woman: Actually, it''s started drizzling, and they lock the terrace doors whenever the tiles get slippery. Let''s meet in the ground-floor periodical lounge by the coffee machine instead.
Man: Good idea—see you there in ten minutes.

Extract 6
Librarian: City Library archives desk, how can I help?
Caller: Hello, I''d like to view the 1920s city tramway photographs on Thursday morning.
Librarian: Archival boxes must be requested at least twenty-four hours in advance. Since Thursday is two days away, I can have them waiting in the Reading Room from nine-thirty if you email your reader number.

Extract 7
Woman: Excuse me, where can I refill my reusable water bottle inside the Eco-Park?
Man: There used to be a fountain beside the bike shed, but it''s disconnected for winter. Walk past the visitor center toward the butterfly meadow, and you''ll see a blue hydration station next to the picnic tables.

Extract 8
Man: Please remember to switch your phone to silent before entering the third-floor silent study hall. Even vibrating alerts carry across the wooden desks, and staff will ask anyone taking calls inside to step out into the stairwell.', NULL, 'Extract 6: What must the caller do to view the 1920s photographs on Thursday?', '["Pay an archive handling fee","Bring a letter of introduction","Email their reader number","Arrive before nine o''clock"]'::jsonb, 'Email their reader number', 'The librarian says the boxes can be waiting from 9:30 if the caller emails their reader number.', 'easy', 'ml-l-04-p1', 'Everyday Situations at the City Library & Eco-Park', NULL),
('f1200000-0000-4000-8000-000000000070'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''d like to borrow this architecture book, but the self-checkout screen says my library card is blocked.
Librarian: Let me look up your account. Ah, you have two overdue history magazines from last month, which automatically pauses borrowing until they''re returned—there''s no fine, though, since we abolished late fees in January.

Extract 2
Man: Hi, I reserved a quiet study pod for three o''clock, under the name Alimov. Is it ready?
Woman: Pod Four on the second floor is free, yes, though the power socket in that booth is being repaired this afternoon. If you need to charge a laptop, I can move you to Pod Seven instead.
Man: Pod Seven would be great, thanks.

Extract 3
Announcement: Visitors to the Eco-Park are advised that the wooden boardwalk around Heron Marsh will be closed until four o''clock today while rangers clear fallen willow branches after last night''s windstorm. The lakeside gravel path remains fully open.

Extract 4
Woman: Good morning, how much is it to hire a tandem bicycle for two hours?
Man: Tandem bikes are twelve pounds for the first hour and eight pounds for each additional hour. You''ll also need to leave a twenty-pound refundable key deposit, which we return when you bring the bike back before dusk.

Extract 5
Man: Hey Laylo, are we still meeting at the library''s rooftop reading garden at five?
Woman: Actually, it''s started drizzling, and they lock the terrace doors whenever the tiles get slippery. Let''s meet in the ground-floor periodical lounge by the coffee machine instead.
Man: Good idea—see you there in ten minutes.

Extract 6
Librarian: City Library archives desk, how can I help?
Caller: Hello, I''d like to view the 1920s city tramway photographs on Thursday morning.
Librarian: Archival boxes must be requested at least twenty-four hours in advance. Since Thursday is two days away, I can have them waiting in the Reading Room from nine-thirty if you email your reader number.

Extract 7
Woman: Excuse me, where can I refill my reusable water bottle inside the Eco-Park?
Man: There used to be a fountain beside the bike shed, but it''s disconnected for winter. Walk past the visitor center toward the butterfly meadow, and you''ll see a blue hydration station next to the picnic tables.

Extract 8
Man: Please remember to switch your phone to silent before entering the third-floor silent study hall. Even vibrating alerts carry across the wooden desks, and staff will ask anyone taking calls inside to step out into the stairwell.', NULL, 'Extract 7: Where is the working water refill station located?', '["Beside the bicycle shed","Inside the visitor center","Next to the picnic tables","At the main park gate"]'::jsonb, 'Next to the picnic tables', 'The man directs her past the visitor center toward the butterfly meadow to a blue station next to the picnic tables.', 'easy', 'ml-l-04-p1', 'Everyday Situations at the City Library & Eco-Park', NULL),
('f1200000-0000-4000-8000-000000000071'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, I''d like to borrow this architecture book, but the self-checkout screen says my library card is blocked.
Librarian: Let me look up your account. Ah, you have two overdue history magazines from last month, which automatically pauses borrowing until they''re returned—there''s no fine, though, since we abolished late fees in January.

Extract 2
Man: Hi, I reserved a quiet study pod for three o''clock, under the name Alimov. Is it ready?
Woman: Pod Four on the second floor is free, yes, though the power socket in that booth is being repaired this afternoon. If you need to charge a laptop, I can move you to Pod Seven instead.
Man: Pod Seven would be great, thanks.

Extract 3
Announcement: Visitors to the Eco-Park are advised that the wooden boardwalk around Heron Marsh will be closed until four o''clock today while rangers clear fallen willow branches after last night''s windstorm. The lakeside gravel path remains fully open.

Extract 4
Woman: Good morning, how much is it to hire a tandem bicycle for two hours?
Man: Tandem bikes are twelve pounds for the first hour and eight pounds for each additional hour. You''ll also need to leave a twenty-pound refundable key deposit, which we return when you bring the bike back before dusk.

Extract 5
Man: Hey Laylo, are we still meeting at the library''s rooftop reading garden at five?
Woman: Actually, it''s started drizzling, and they lock the terrace doors whenever the tiles get slippery. Let''s meet in the ground-floor periodical lounge by the coffee machine instead.
Man: Good idea—see you there in ten minutes.

Extract 6
Librarian: City Library archives desk, how can I help?
Caller: Hello, I''d like to view the 1920s city tramway photographs on Thursday morning.
Librarian: Archival boxes must be requested at least twenty-four hours in advance. Since Thursday is two days away, I can have them waiting in the Reading Room from nine-thirty if you email your reader number.

Extract 7
Woman: Excuse me, where can I refill my reusable water bottle inside the Eco-Park?
Man: There used to be a fountain beside the bike shed, but it''s disconnected for winter. Walk past the visitor center toward the butterfly meadow, and you''ll see a blue hydration station next to the picnic tables.

Extract 8
Man: Please remember to switch your phone to silent before entering the third-floor silent study hall. Even vibrating alerts carry across the wooden desks, and staff will ask anyone taking calls inside to step out into the stairwell.', NULL, 'Extract 8: What are visitors asked to do in the third-floor silent study hall?', '["Leave their bags in lockers","Turn off phone vibration as well","Book desks at the reception","Use headphones for laptops"]'::jsonb, 'Turn off phone vibration as well', 'The speaker says to switch phones to silent because even vibrating alerts carry across the wooden desks.', 'easy', 'ml-l-04-p1', 'Everyday Situations at the City Library & Eco-Park', NULL),
('f1200000-0000-4000-8000-000000000072'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the Eco-Park''s annual Autumn Clean-Up and Planting Day. Before we hand out tools, please listen carefully to a few practical updates so everything runs smoothly.

First, our schedule has shifted slightly because of the morning mist. We had planned to start the tree-planting session at nine o''clock, but the soil is still a little frosty, so we''ll begin at ten instead. In the meantime, hot tea and biscuits are waiting inside the wooden barn.

Second, every volunteer must sign the attendance clipboard and collect a pair of waterproof gloves from the supply table. Earlier brochures mentioned bringing your own boots, which is helpful if you have them, though we also have spare sizes in the shed.

Third, our main planting area has changed. Originally we were going to plant young oak saplings along the eastern ridge, but that slope is waterlogged after Tuesday''s rain. Instead, we''ll be working in the south meadow, right behind the duck pond.

Fourth, at one-thirty, Dr. Karimova will lead a short wildlife talk on native hedgehogs. Previously this talk was held in the greenhouse, which only fits twenty people, so we have moved it to the pavilion, where up to forty-five guests can sit comfortably.

Finally, if you drove here today, please note that the North Gate closes promptly at five. All tools should be rinsed at the outdoor tap and returned to the blue trailer before you leave.', NULL, 'Because of frost, the tree-planting session will now start at ______ a.m. (ONE WORD AND/OR A NUMBER)', NULL, 'ten', 'The speaker says they will begin at ten instead of nine o''clock.', 'easy', 'ml-l-04-p2', 'Eco-Park Autumn Volunteering Briefing', NULL),
('f1200000-0000-4000-8000-000000000073'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the Eco-Park''s annual Autumn Clean-Up and Planting Day. Before we hand out tools, please listen carefully to a few practical updates so everything runs smoothly.

First, our schedule has shifted slightly because of the morning mist. We had planned to start the tree-planting session at nine o''clock, but the soil is still a little frosty, so we''ll begin at ten instead. In the meantime, hot tea and biscuits are waiting inside the wooden barn.

Second, every volunteer must sign the attendance clipboard and collect a pair of waterproof gloves from the supply table. Earlier brochures mentioned bringing your own boots, which is helpful if you have them, though we also have spare sizes in the shed.

Third, our main planting area has changed. Originally we were going to plant young oak saplings along the eastern ridge, but that slope is waterlogged after Tuesday''s rain. Instead, we''ll be working in the south meadow, right behind the duck pond.

Fourth, at one-thirty, Dr. Karimova will lead a short wildlife talk on native hedgehogs. Previously this talk was held in the greenhouse, which only fits twenty people, so we have moved it to the pavilion, where up to forty-five guests can sit comfortably.

Finally, if you drove here today, please note that the North Gate closes promptly at five. All tools should be rinsed at the outdoor tap and returned to the blue trailer before you leave.', NULL, 'Every volunteer should pick up a pair of waterproof ______ from the supply table. (ONE WORD AND/OR A NUMBER)', NULL, 'gloves', 'Volunteers must collect a pair of waterproof gloves from the supply table.', 'easy', 'ml-l-04-p2', 'Eco-Park Autumn Volunteering Briefing', NULL),
('f1200000-0000-4000-8000-000000000074'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the Eco-Park''s annual Autumn Clean-Up and Planting Day. Before we hand out tools, please listen carefully to a few practical updates so everything runs smoothly.

First, our schedule has shifted slightly because of the morning mist. We had planned to start the tree-planting session at nine o''clock, but the soil is still a little frosty, so we''ll begin at ten instead. In the meantime, hot tea and biscuits are waiting inside the wooden barn.

Second, every volunteer must sign the attendance clipboard and collect a pair of waterproof gloves from the supply table. Earlier brochures mentioned bringing your own boots, which is helpful if you have them, though we also have spare sizes in the shed.

Third, our main planting area has changed. Originally we were going to plant young oak saplings along the eastern ridge, but that slope is waterlogged after Tuesday''s rain. Instead, we''ll be working in the south meadow, right behind the duck pond.

Fourth, at one-thirty, Dr. Karimova will lead a short wildlife talk on native hedgehogs. Previously this talk was held in the greenhouse, which only fits twenty people, so we have moved it to the pavilion, where up to forty-five guests can sit comfortably.

Finally, if you drove here today, please note that the North Gate closes promptly at five. All tools should be rinsed at the outdoor tap and returned to the blue trailer before you leave.', NULL, 'The oak saplings will now be planted in the ______ meadow. (ONE WORD AND/OR A NUMBER)', NULL, 'south', 'Instead of the eastern ridge, planting will take place in the south meadow.', 'easy', 'ml-l-04-p2', 'Eco-Park Autumn Volunteering Briefing', NULL),
('f1200000-0000-4000-8000-000000000075'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the Eco-Park''s annual Autumn Clean-Up and Planting Day. Before we hand out tools, please listen carefully to a few practical updates so everything runs smoothly.

First, our schedule has shifted slightly because of the morning mist. We had planned to start the tree-planting session at nine o''clock, but the soil is still a little frosty, so we''ll begin at ten instead. In the meantime, hot tea and biscuits are waiting inside the wooden barn.

Second, every volunteer must sign the attendance clipboard and collect a pair of waterproof gloves from the supply table. Earlier brochures mentioned bringing your own boots, which is helpful if you have them, though we also have spare sizes in the shed.

Third, our main planting area has changed. Originally we were going to plant young oak saplings along the eastern ridge, but that slope is waterlogged after Tuesday''s rain. Instead, we''ll be working in the south meadow, right behind the duck pond.

Fourth, at one-thirty, Dr. Karimova will lead a short wildlife talk on native hedgehogs. Previously this talk was held in the greenhouse, which only fits twenty people, so we have moved it to the pavilion, where up to forty-five guests can sit comfortably.

Finally, if you drove here today, please note that the North Gate closes promptly at five. All tools should be rinsed at the outdoor tap and returned to the blue trailer before you leave.', NULL, 'Dr. Karimova''s afternoon talk will focus on native ______. (ONE WORD AND/OR A NUMBER)', NULL, 'hedgehogs', 'Dr. Karimova will lead a short wildlife talk on native hedgehogs.', 'easy', 'ml-l-04-p2', 'Eco-Park Autumn Volunteering Briefing', NULL),
('f1200000-0000-4000-8000-000000000076'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the Eco-Park''s annual Autumn Clean-Up and Planting Day. Before we hand out tools, please listen carefully to a few practical updates so everything runs smoothly.

First, our schedule has shifted slightly because of the morning mist. We had planned to start the tree-planting session at nine o''clock, but the soil is still a little frosty, so we''ll begin at ten instead. In the meantime, hot tea and biscuits are waiting inside the wooden barn.

Second, every volunteer must sign the attendance clipboard and collect a pair of waterproof gloves from the supply table. Earlier brochures mentioned bringing your own boots, which is helpful if you have them, though we also have spare sizes in the shed.

Third, our main planting area has changed. Originally we were going to plant young oak saplings along the eastern ridge, but that slope is waterlogged after Tuesday''s rain. Instead, we''ll be working in the south meadow, right behind the duck pond.

Fourth, at one-thirty, Dr. Karimova will lead a short wildlife talk on native hedgehogs. Previously this talk was held in the greenhouse, which only fits twenty people, so we have moved it to the pavilion, where up to forty-five guests can sit comfortably.

Finally, if you drove here today, please note that the North Gate closes promptly at five. All tools should be rinsed at the outdoor tap and returned to the blue trailer before you leave.', NULL, 'The wildlife talk has been relocated to the ______. (ONE WORD AND/OR A NUMBER)', NULL, 'pavilion', 'They moved the talk from the greenhouse to the pavilion.', 'easy', 'ml-l-04-p2', 'Eco-Park Autumn Volunteering Briefing', NULL),
('f1200000-0000-4000-8000-000000000077'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the Eco-Park''s annual Autumn Clean-Up and Planting Day. Before we hand out tools, please listen carefully to a few practical updates so everything runs smoothly.

First, our schedule has shifted slightly because of the morning mist. We had planned to start the tree-planting session at nine o''clock, but the soil is still a little frosty, so we''ll begin at ten instead. In the meantime, hot tea and biscuits are waiting inside the wooden barn.

Second, every volunteer must sign the attendance clipboard and collect a pair of waterproof gloves from the supply table. Earlier brochures mentioned bringing your own boots, which is helpful if you have them, though we also have spare sizes in the shed.

Third, our main planting area has changed. Originally we were going to plant young oak saplings along the eastern ridge, but that slope is waterlogged after Tuesday''s rain. Instead, we''ll be working in the south meadow, right behind the duck pond.

Fourth, at one-thirty, Dr. Karimova will lead a short wildlife talk on native hedgehogs. Previously this talk was held in the greenhouse, which only fits twenty people, so we have moved it to the pavilion, where up to forty-five guests can sit comfortably.

Finally, if you drove here today, please note that the North Gate closes promptly at five. All tools should be rinsed at the outdoor tap and returned to the blue trailer before you leave.', NULL, 'Volunteers must return rinsed tools to the ______ trailer before leaving. (ONE WORD AND/OR A NUMBER)', NULL, 'blue', 'All tools should be rinsed and returned to the blue trailer.', 'easy', 'ml-l-04-p2', 'Eco-Park Autumn Volunteering Briefing', NULL),
('f1200000-0000-4000-8000-000000000078'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I used to avoid the city library when I was writing reports because it felt dark and cramped, with only a handful of power outlets near the entrance. After the renovation, though, the new skylights and long oak tables make it my favourite place to work. I can spend four hours there without getting eye strain, and there''s a socket at every single seat.

Speaker 2: Everyone talks about the shiny new café, which is nice enough, I suppose, yet I''m genuinely disappointed by what happened to the fiction shelves. Half of the classic novels I used to browse have been moved to off-site storage to make room for seminar rooms. Having to wait three days for a staff member to fetch a paperback takes away the joy of wandering the aisles.

Speaker 3: As a parent of twins, the biggest improvement for me is the soundproofing around the children''s storytelling corner. Before the remodel, I was constantly whispering and shushing my kids so we wouldn''t disturb adults reading newspapers nearby. Now the glass partition keeps all the laughter inside, so families can relax and enjoy weekend puppet shows guilt-free.

Speaker 4: I''m retired and rely on the library mostly for local history journals and community notices. Honestly, I wish they hadn''t replaced the printed monthly events booklet with QR codes taped to the pillars. Not everyone wants to wave a phone camera around just to find out when the gardening club meets, and the touchscreens by the door are often frozen.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Moving physical books off-site has spoiled spontaneous browsing.
B. Separating noisy family areas has made visits much less stressful.
C. Better lighting and power access have improved the library as a workspace.
D. Replacing printed schedules with digital signs excludes some visitors.
E. Extended evening opening hours have helped shift workers.
F. The new café prices are too high for regular students.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 1 praises the new skylights, oak tables, and power sockets at every seat for working.', 'medium', 'ml-l-04-p3', 'Residents'' Views on the Renovated City Library', NULL),
('f1200000-0000-4000-8000-000000000079'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I used to avoid the city library when I was writing reports because it felt dark and cramped, with only a handful of power outlets near the entrance. After the renovation, though, the new skylights and long oak tables make it my favourite place to work. I can spend four hours there without getting eye strain, and there''s a socket at every single seat.

Speaker 2: Everyone talks about the shiny new café, which is nice enough, I suppose, yet I''m genuinely disappointed by what happened to the fiction shelves. Half of the classic novels I used to browse have been moved to off-site storage to make room for seminar rooms. Having to wait three days for a staff member to fetch a paperback takes away the joy of wandering the aisles.

Speaker 3: As a parent of twins, the biggest improvement for me is the soundproofing around the children''s storytelling corner. Before the remodel, I was constantly whispering and shushing my kids so we wouldn''t disturb adults reading newspapers nearby. Now the glass partition keeps all the laughter inside, so families can relax and enjoy weekend puppet shows guilt-free.

Speaker 4: I''m retired and rely on the library mostly for local history journals and community notices. Honestly, I wish they hadn''t replaced the printed monthly events booklet with QR codes taped to the pillars. Not everyone wants to wave a phone camera around just to find out when the gardening club meets, and the touchscreens by the door are often frozen.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Moving physical books off-site has spoiled spontaneous browsing.
B. Separating noisy family areas has made visits much less stressful.
C. Better lighting and power access have improved the library as a workspace.
D. Replacing printed schedules with digital signs excludes some visitors.
E. Extended evening opening hours have helped shift workers.
F. The new café prices are too high for regular students.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 2 is disappointed that classic novels were moved to off-site storage, ruining the joy of wandering the aisles.', 'medium', 'ml-l-04-p3', 'Residents'' Views on the Renovated City Library', NULL),
('f1200000-0000-4000-8000-00000000007a'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I used to avoid the city library when I was writing reports because it felt dark and cramped, with only a handful of power outlets near the entrance. After the renovation, though, the new skylights and long oak tables make it my favourite place to work. I can spend four hours there without getting eye strain, and there''s a socket at every single seat.

Speaker 2: Everyone talks about the shiny new café, which is nice enough, I suppose, yet I''m genuinely disappointed by what happened to the fiction shelves. Half of the classic novels I used to browse have been moved to off-site storage to make room for seminar rooms. Having to wait three days for a staff member to fetch a paperback takes away the joy of wandering the aisles.

Speaker 3: As a parent of twins, the biggest improvement for me is the soundproofing around the children''s storytelling corner. Before the remodel, I was constantly whispering and shushing my kids so we wouldn''t disturb adults reading newspapers nearby. Now the glass partition keeps all the laughter inside, so families can relax and enjoy weekend puppet shows guilt-free.

Speaker 4: I''m retired and rely on the library mostly for local history journals and community notices. Honestly, I wish they hadn''t replaced the printed monthly events booklet with QR codes taped to the pillars. Not everyone wants to wave a phone camera around just to find out when the gardening club meets, and the touchscreens by the door are often frozen.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Moving physical books off-site has spoiled spontaneous browsing.
B. Separating noisy family areas has made visits much less stressful.
C. Better lighting and power access have improved the library as a workspace.
D. Replacing printed schedules with digital signs excludes some visitors.
E. Extended evening opening hours have helped shift workers.
F. The new café prices are too high for regular students.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 3 appreciates the soundproofing and glass partition around the children''s corner so families can relax.', 'medium', 'ml-l-04-p3', 'Residents'' Views on the Renovated City Library', NULL),
('f1200000-0000-4000-8000-00000000007b'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I used to avoid the city library when I was writing reports because it felt dark and cramped, with only a handful of power outlets near the entrance. After the renovation, though, the new skylights and long oak tables make it my favourite place to work. I can spend four hours there without getting eye strain, and there''s a socket at every single seat.

Speaker 2: Everyone talks about the shiny new café, which is nice enough, I suppose, yet I''m genuinely disappointed by what happened to the fiction shelves. Half of the classic novels I used to browse have been moved to off-site storage to make room for seminar rooms. Having to wait three days for a staff member to fetch a paperback takes away the joy of wandering the aisles.

Speaker 3: As a parent of twins, the biggest improvement for me is the soundproofing around the children''s storytelling corner. Before the remodel, I was constantly whispering and shushing my kids so we wouldn''t disturb adults reading newspapers nearby. Now the glass partition keeps all the laughter inside, so families can relax and enjoy weekend puppet shows guilt-free.

Speaker 4: I''m retired and rely on the library mostly for local history journals and community notices. Honestly, I wish they hadn''t replaced the printed monthly events booklet with QR codes taped to the pillars. Not everyone wants to wave a phone camera around just to find out when the gardening club meets, and the touchscreens by the door are often frozen.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Moving physical books off-site has spoiled spontaneous browsing.
B. Separating noisy family areas has made visits much less stressful.
C. Better lighting and power access have improved the library as a workspace.
D. Replacing printed schedules with digital signs excludes some visitors.
E. Extended evening opening hours have helped shift workers.
F. The new café prices are too high for regular students.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 4 dislikes replacing printed booklets with QR codes and touchscreens that often freeze.', 'medium', 'ml-l-04-p3', 'Residents'' Views on the Renovated City Library', NULL),
('f1200000-0000-4000-8000-00000000007c'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Riverside Eco-Park! Please unfold your park map so we can orient ourselves before you explore the trails.

You enter through the South Gate at the bottom center of the map, right next to the Ticket and Information Kiosk. Directly ahead of the kiosk lies Willow Pond, and running along the very top of the park is the Riverfront Promenade.

If you''re travelling with young children, turn right immediately after passing the kiosk. In the bottom-right corner, just east of the South Gate, you''ll find the Adventure Playground, built entirely from fallen cedar logs.

Now, walk back past the kiosk and take the western path to the left of Willow Pond. In the middle-left clearing sits the Butterfly Dome, a heated glasshouse filled with native wildflowers. If you continue straight north from the Butterfly Dome all the way to the top-left corner beside the Riverfront Promenade, you''ll reach the Birdwatching Tower, which has binoculars mounted on the upper deck.

Moving back toward the middle of the grounds, directly north of Willow Pond on the open central lawn is the Solar Pavilion, where our afternoon workshops take place. Directly behind the Solar Pavilion at the top-center edge of the map is the Herb & Pollinator Garden, famous for its lavender beds.

Finally, head over to the eastern side of the park. In the middle-right area, to the right of Willow Pond, stands the Compost & Recycling Demo Yard. And if you follow that path up into the top-right corner overlooking the river, you''ll find the Wooden Boat Jetty, where electric canoes depart every hour.', NULL, 'Where is the Adventure Playground located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning right immediately after the kiosk into the bottom-right corner leads to Zone G.', 'medium', 'ml-l-04-p4', 'Riverside Eco-Park Visitor Grounds Map', '{"title":"Riverside Eco-Park — Visitor Grounds Map","entrance":"South Gate (Bottom Center)","landmarks":["Ticket & Info Kiosk (just inside South Gate)","Willow Pond (center-bottom)","Riverfront Promenade (along the top edge)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner beside the Riverfront Promenade"},{"label":"B","position":"top-center","hint":"Directly north of the central lawn"},{"label":"C","position":"top-right","hint":"North-east corner overlooking the river"},{"label":"D","position":"middle-left","hint":"West path, left of the Willow Pond"},{"label":"E","position":"center","hint":"Central lawn, directly north of Willow Pond"},{"label":"F","position":"middle-right","hint":"East path, right of the Willow Pond"},{"label":"G","position":"bottom-right","hint":"East of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000007d'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Riverside Eco-Park! Please unfold your park map so we can orient ourselves before you explore the trails.

You enter through the South Gate at the bottom center of the map, right next to the Ticket and Information Kiosk. Directly ahead of the kiosk lies Willow Pond, and running along the very top of the park is the Riverfront Promenade.

If you''re travelling with young children, turn right immediately after passing the kiosk. In the bottom-right corner, just east of the South Gate, you''ll find the Adventure Playground, built entirely from fallen cedar logs.

Now, walk back past the kiosk and take the western path to the left of Willow Pond. In the middle-left clearing sits the Butterfly Dome, a heated glasshouse filled with native wildflowers. If you continue straight north from the Butterfly Dome all the way to the top-left corner beside the Riverfront Promenade, you''ll reach the Birdwatching Tower, which has binoculars mounted on the upper deck.

Moving back toward the middle of the grounds, directly north of Willow Pond on the open central lawn is the Solar Pavilion, where our afternoon workshops take place. Directly behind the Solar Pavilion at the top-center edge of the map is the Herb & Pollinator Garden, famous for its lavender beds.

Finally, head over to the eastern side of the park. In the middle-right area, to the right of Willow Pond, stands the Compost & Recycling Demo Yard. And if you follow that path up into the top-right corner overlooking the river, you''ll find the Wooden Boat Jetty, where electric canoes depart every hour.', NULL, 'Which zone represents the Butterfly Dome?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'On the western path to the left of Willow Pond in the middle-left clearing is Zone D.', 'medium', 'ml-l-04-p4', 'Riverside Eco-Park Visitor Grounds Map', '{"title":"Riverside Eco-Park — Visitor Grounds Map","entrance":"South Gate (Bottom Center)","landmarks":["Ticket & Info Kiosk (just inside South Gate)","Willow Pond (center-bottom)","Riverfront Promenade (along the top edge)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner beside the Riverfront Promenade"},{"label":"B","position":"top-center","hint":"Directly north of the central lawn"},{"label":"C","position":"top-right","hint":"North-east corner overlooking the river"},{"label":"D","position":"middle-left","hint":"West path, left of the Willow Pond"},{"label":"E","position":"center","hint":"Central lawn, directly north of Willow Pond"},{"label":"F","position":"middle-right","hint":"East path, right of the Willow Pond"},{"label":"G","position":"bottom-right","hint":"East of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000007e'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Riverside Eco-Park! Please unfold your park map so we can orient ourselves before you explore the trails.

You enter through the South Gate at the bottom center of the map, right next to the Ticket and Information Kiosk. Directly ahead of the kiosk lies Willow Pond, and running along the very top of the park is the Riverfront Promenade.

If you''re travelling with young children, turn right immediately after passing the kiosk. In the bottom-right corner, just east of the South Gate, you''ll find the Adventure Playground, built entirely from fallen cedar logs.

Now, walk back past the kiosk and take the western path to the left of Willow Pond. In the middle-left clearing sits the Butterfly Dome, a heated glasshouse filled with native wildflowers. If you continue straight north from the Butterfly Dome all the way to the top-left corner beside the Riverfront Promenade, you''ll reach the Birdwatching Tower, which has binoculars mounted on the upper deck.

Moving back toward the middle of the grounds, directly north of Willow Pond on the open central lawn is the Solar Pavilion, where our afternoon workshops take place. Directly behind the Solar Pavilion at the top-center edge of the map is the Herb & Pollinator Garden, famous for its lavender beds.

Finally, head over to the eastern side of the park. In the middle-right area, to the right of Willow Pond, stands the Compost & Recycling Demo Yard. And if you follow that path up into the top-right corner overlooking the river, you''ll find the Wooden Boat Jetty, where electric canoes depart every hour.', NULL, 'Where can visitors find the Birdwatching Tower?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing straight north from the Butterfly Dome to the top-left corner leads to Zone A.', 'medium', 'ml-l-04-p4', 'Riverside Eco-Park Visitor Grounds Map', '{"title":"Riverside Eco-Park — Visitor Grounds Map","entrance":"South Gate (Bottom Center)","landmarks":["Ticket & Info Kiosk (just inside South Gate)","Willow Pond (center-bottom)","Riverfront Promenade (along the top edge)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner beside the Riverfront Promenade"},{"label":"B","position":"top-center","hint":"Directly north of the central lawn"},{"label":"C","position":"top-right","hint":"North-east corner overlooking the river"},{"label":"D","position":"middle-left","hint":"West path, left of the Willow Pond"},{"label":"E","position":"center","hint":"Central lawn, directly north of Willow Pond"},{"label":"F","position":"middle-right","hint":"East path, right of the Willow Pond"},{"label":"G","position":"bottom-right","hint":"East of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000007f'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Riverside Eco-Park! Please unfold your park map so we can orient ourselves before you explore the trails.

You enter through the South Gate at the bottom center of the map, right next to the Ticket and Information Kiosk. Directly ahead of the kiosk lies Willow Pond, and running along the very top of the park is the Riverfront Promenade.

If you''re travelling with young children, turn right immediately after passing the kiosk. In the bottom-right corner, just east of the South Gate, you''ll find the Adventure Playground, built entirely from fallen cedar logs.

Now, walk back past the kiosk and take the western path to the left of Willow Pond. In the middle-left clearing sits the Butterfly Dome, a heated glasshouse filled with native wildflowers. If you continue straight north from the Butterfly Dome all the way to the top-left corner beside the Riverfront Promenade, you''ll reach the Birdwatching Tower, which has binoculars mounted on the upper deck.

Moving back toward the middle of the grounds, directly north of Willow Pond on the open central lawn is the Solar Pavilion, where our afternoon workshops take place. Directly behind the Solar Pavilion at the top-center edge of the map is the Herb & Pollinator Garden, famous for its lavender beds.

Finally, head over to the eastern side of the park. In the middle-right area, to the right of Willow Pond, stands the Compost & Recycling Demo Yard. And if you follow that path up into the top-right corner overlooking the river, you''ll find the Wooden Boat Jetty, where electric canoes depart every hour.', NULL, 'Which zone is the Solar Pavilion?', '["A","B","C","D","E","F","G"]'::jsonb, 'E', 'Directly north of Willow Pond on the open central lawn is Zone E.', 'medium', 'ml-l-04-p4', 'Riverside Eco-Park Visitor Grounds Map', '{"title":"Riverside Eco-Park — Visitor Grounds Map","entrance":"South Gate (Bottom Center)","landmarks":["Ticket & Info Kiosk (just inside South Gate)","Willow Pond (center-bottom)","Riverfront Promenade (along the top edge)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner beside the Riverfront Promenade"},{"label":"B","position":"top-center","hint":"Directly north of the central lawn"},{"label":"C","position":"top-right","hint":"North-east corner overlooking the river"},{"label":"D","position":"middle-left","hint":"West path, left of the Willow Pond"},{"label":"E","position":"center","hint":"Central lawn, directly north of Willow Pond"},{"label":"F","position":"middle-right","hint":"East path, right of the Willow Pond"},{"label":"G","position":"bottom-right","hint":"East of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000080'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Riverside Eco-Park! Please unfold your park map so we can orient ourselves before you explore the trails.

You enter through the South Gate at the bottom center of the map, right next to the Ticket and Information Kiosk. Directly ahead of the kiosk lies Willow Pond, and running along the very top of the park is the Riverfront Promenade.

If you''re travelling with young children, turn right immediately after passing the kiosk. In the bottom-right corner, just east of the South Gate, you''ll find the Adventure Playground, built entirely from fallen cedar logs.

Now, walk back past the kiosk and take the western path to the left of Willow Pond. In the middle-left clearing sits the Butterfly Dome, a heated glasshouse filled with native wildflowers. If you continue straight north from the Butterfly Dome all the way to the top-left corner beside the Riverfront Promenade, you''ll reach the Birdwatching Tower, which has binoculars mounted on the upper deck.

Moving back toward the middle of the grounds, directly north of Willow Pond on the open central lawn is the Solar Pavilion, where our afternoon workshops take place. Directly behind the Solar Pavilion at the top-center edge of the map is the Herb & Pollinator Garden, famous for its lavender beds.

Finally, head over to the eastern side of the park. In the middle-right area, to the right of Willow Pond, stands the Compost & Recycling Demo Yard. And if you follow that path up into the top-right corner overlooking the river, you''ll find the Wooden Boat Jetty, where electric canoes depart every hour.', NULL, 'Where is the Wooden Boat Jetty situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'C', 'Following the eastern path up into the top-right corner overlooking the river leads to Zone C.', 'medium', 'ml-l-04-p4', 'Riverside Eco-Park Visitor Grounds Map', '{"title":"Riverside Eco-Park — Visitor Grounds Map","entrance":"South Gate (Bottom Center)","landmarks":["Ticket & Info Kiosk (just inside South Gate)","Willow Pond (center-bottom)","Riverfront Promenade (along the top edge)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner beside the Riverfront Promenade"},{"label":"B","position":"top-center","hint":"Directly north of the central lawn"},{"label":"C","position":"top-right","hint":"North-east corner overlooking the river"},{"label":"D","position":"middle-left","hint":"West path, left of the Willow Pond"},{"label":"E","position":"center","hint":"Central lawn, directly north of Willow Pond"},{"label":"F","position":"middle-right","hint":"East path, right of the Willow Pond"},{"label":"G","position":"bottom-right","hint":"East of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000081'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Archivist: I''ve just finished scanning the first batch of nineteenth-century municipal maps, David, and we have a small dilemma.
David: Don''t tell me the flatbed scanner damaged the paper?
Archivist: No, the originals are completely safe. The issue is file size: at ultra-high resolution, each map takes up nearly two gigabytes, which will fill our public web server within a month if we upload raw files.
David: Right, so we should keep the uncompressed master files on our offline backup drive for researchers, and publish lightweight compressed versions online for general visitors.
Archivist: Exactly—that gives everyone fast loading times without sacrificing preservation quality, and we can still generate custom high-res exports whenever a historian submits a formal request.

Extract 2
Ranger: Thanks for joining the Eco-Park committee meeting, Nadia. Residents have been asking why we stopped mowing the northern meadow twice a month.
Nadia: Well, short grass looks tidy from the footpath, yet frequent mowing destroys the seed heads that finches and beetles depend on through autumn. Since we switched to cutting only once in late October, wildflower variety has doubled.
Ranger: That makes total ecological sense, though some walkers still complain that the tall grass looks neglected.
Nadia: We can solve that easily by mowing a neat one-metre border along the path edges and putting up small wooden signs explaining that the inner meadow is a managed wildlife habitat.

Extract 3
Student: Excuse me, I''m writing a thesis on community seed libraries, and I heard the City Library launched one last spring. How does it work?
Coordinator: Borrowers pick up up to five packets of vegetable or flower seeds in March, grow them at home, and—if the harvest goes well—return dried seeds from their healthiest plants in autumn.
Student: What happens if a beginner''s crop fails and they have nothing to bring back?
Coordinator: There''s no penalty at all. Experienced local gardeners usually donate surplus seeds each season, which keeps the cabinet stocked for newcomers, and we also label each drawer by sunlight needs and planting depth.', NULL, 'Extract 1: What problem do the speakers face with the scanned maps?', '["The scanner tore several fragile pages.","The high-resolution files are too large for the web server.","Researchers cannot read the faded ink.","The offline backup drive has stopped working."]'::jsonb, 'The high-resolution files are too large for the web server.', 'Each map takes up nearly two gigabytes, which would fill the public web server within a month.', 'medium', 'ml-l-04-p5', 'Conversations on Library Digitization & Urban Ecology', NULL),
('f1200000-0000-4000-8000-000000000082'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Archivist: I''ve just finished scanning the first batch of nineteenth-century municipal maps, David, and we have a small dilemma.
David: Don''t tell me the flatbed scanner damaged the paper?
Archivist: No, the originals are completely safe. The issue is file size: at ultra-high resolution, each map takes up nearly two gigabytes, which will fill our public web server within a month if we upload raw files.
David: Right, so we should keep the uncompressed master files on our offline backup drive for researchers, and publish lightweight compressed versions online for general visitors.
Archivist: Exactly—that gives everyone fast loading times without sacrificing preservation quality, and we can still generate custom high-res exports whenever a historian submits a formal request.

Extract 2
Ranger: Thanks for joining the Eco-Park committee meeting, Nadia. Residents have been asking why we stopped mowing the northern meadow twice a month.
Nadia: Well, short grass looks tidy from the footpath, yet frequent mowing destroys the seed heads that finches and beetles depend on through autumn. Since we switched to cutting only once in late October, wildflower variety has doubled.
Ranger: That makes total ecological sense, though some walkers still complain that the tall grass looks neglected.
Nadia: We can solve that easily by mowing a neat one-metre border along the path edges and putting up small wooden signs explaining that the inner meadow is a managed wildlife habitat.

Extract 3
Student: Excuse me, I''m writing a thesis on community seed libraries, and I heard the City Library launched one last spring. How does it work?
Coordinator: Borrowers pick up up to five packets of vegetable or flower seeds in March, grow them at home, and—if the harvest goes well—return dried seeds from their healthiest plants in autumn.
Student: What happens if a beginner''s crop fails and they have nothing to bring back?
Coordinator: There''s no penalty at all. Experienced local gardeners usually donate surplus seeds each season, which keeps the cabinet stocked for newcomers, and we also label each drawer by sunlight needs and planting depth.', NULL, 'Extract 1: What solution do they agree on?', '["Scan fewer maps each month","Delete the uncompressed files after uploading","Store master files offline and post smaller files online","Restrict web access to university researchers"]'::jsonb, 'Store master files offline and post smaller files online', 'David suggests keeping uncompressed master files on the offline backup drive and publishing compressed versions online.', 'medium', 'ml-l-04-p5', 'Conversations on Library Digitization & Urban Ecology', NULL),
('f1200000-0000-4000-8000-000000000083'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Archivist: I''ve just finished scanning the first batch of nineteenth-century municipal maps, David, and we have a small dilemma.
David: Don''t tell me the flatbed scanner damaged the paper?
Archivist: No, the originals are completely safe. The issue is file size: at ultra-high resolution, each map takes up nearly two gigabytes, which will fill our public web server within a month if we upload raw files.
David: Right, so we should keep the uncompressed master files on our offline backup drive for researchers, and publish lightweight compressed versions online for general visitors.
Archivist: Exactly—that gives everyone fast loading times without sacrificing preservation quality, and we can still generate custom high-res exports whenever a historian submits a formal request.

Extract 2
Ranger: Thanks for joining the Eco-Park committee meeting, Nadia. Residents have been asking why we stopped mowing the northern meadow twice a month.
Nadia: Well, short grass looks tidy from the footpath, yet frequent mowing destroys the seed heads that finches and beetles depend on through autumn. Since we switched to cutting only once in late October, wildflower variety has doubled.
Ranger: That makes total ecological sense, though some walkers still complain that the tall grass looks neglected.
Nadia: We can solve that easily by mowing a neat one-metre border along the path edges and putting up small wooden signs explaining that the inner meadow is a managed wildlife habitat.

Extract 3
Student: Excuse me, I''m writing a thesis on community seed libraries, and I heard the City Library launched one last spring. How does it work?
Coordinator: Borrowers pick up up to five packets of vegetable or flower seeds in March, grow them at home, and—if the harvest goes well—return dried seeds from their healthiest plants in autumn.
Student: What happens if a beginner''s crop fails and they have nothing to bring back?
Coordinator: There''s no penalty at all. Experienced local gardeners usually donate surplus seeds each season, which keeps the cabinet stocked for newcomers, and we also label each drawer by sunlight needs and planting depth.', NULL, 'Extract 2: Why did the Eco-Park reduce mowing in the northern meadow?', '["To save fuel and staff overtime","To protect seed heads for birds and insects","Because the mowing tractor broke down","To prevent soil erosion near the river"]'::jsonb, 'To protect seed heads for birds and insects', 'Nadia explains frequent mowing destroys seed heads that finches and beetles depend on.', 'medium', 'ml-l-04-p5', 'Conversations on Library Digitization & Urban Ecology', NULL),
('f1200000-0000-4000-8000-000000000084'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Archivist: I''ve just finished scanning the first batch of nineteenth-century municipal maps, David, and we have a small dilemma.
David: Don''t tell me the flatbed scanner damaged the paper?
Archivist: No, the originals are completely safe. The issue is file size: at ultra-high resolution, each map takes up nearly two gigabytes, which will fill our public web server within a month if we upload raw files.
David: Right, so we should keep the uncompressed master files on our offline backup drive for researchers, and publish lightweight compressed versions online for general visitors.
Archivist: Exactly—that gives everyone fast loading times without sacrificing preservation quality, and we can still generate custom high-res exports whenever a historian submits a formal request.

Extract 2
Ranger: Thanks for joining the Eco-Park committee meeting, Nadia. Residents have been asking why we stopped mowing the northern meadow twice a month.
Nadia: Well, short grass looks tidy from the footpath, yet frequent mowing destroys the seed heads that finches and beetles depend on through autumn. Since we switched to cutting only once in late October, wildflower variety has doubled.
Ranger: That makes total ecological sense, though some walkers still complain that the tall grass looks neglected.
Nadia: We can solve that easily by mowing a neat one-metre border along the path edges and putting up small wooden signs explaining that the inner meadow is a managed wildlife habitat.

Extract 3
Student: Excuse me, I''m writing a thesis on community seed libraries, and I heard the City Library launched one last spring. How does it work?
Coordinator: Borrowers pick up up to five packets of vegetable or flower seeds in March, grow them at home, and—if the harvest goes well—return dried seeds from their healthiest plants in autumn.
Student: What happens if a beginner''s crop fails and they have nothing to bring back?
Coordinator: There''s no penalty at all. Experienced local gardeners usually donate surplus seeds each season, which keeps the cabinet stocked for newcomers, and we also label each drawer by sunlight needs and planting depth.', NULL, 'Extract 2: How does Nadia propose addressing visitors'' complaints?', '["Close the northern footpath during summer","Return to mowing the whole meadow monthly","Trim path edges and add explanatory signs","Plant bright ornamental flowers by the gate"]'::jsonb, 'Trim path edges and add explanatory signs', 'She suggests mowing a one-metre border along the path and adding signs explaining the wildlife habitat.', 'medium', 'ml-l-04-p5', 'Conversations on Library Digitization & Urban Ecology', NULL),
('f1200000-0000-4000-8000-000000000085'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Archivist: I''ve just finished scanning the first batch of nineteenth-century municipal maps, David, and we have a small dilemma.
David: Don''t tell me the flatbed scanner damaged the paper?
Archivist: No, the originals are completely safe. The issue is file size: at ultra-high resolution, each map takes up nearly two gigabytes, which will fill our public web server within a month if we upload raw files.
David: Right, so we should keep the uncompressed master files on our offline backup drive for researchers, and publish lightweight compressed versions online for general visitors.
Archivist: Exactly—that gives everyone fast loading times without sacrificing preservation quality, and we can still generate custom high-res exports whenever a historian submits a formal request.

Extract 2
Ranger: Thanks for joining the Eco-Park committee meeting, Nadia. Residents have been asking why we stopped mowing the northern meadow twice a month.
Nadia: Well, short grass looks tidy from the footpath, yet frequent mowing destroys the seed heads that finches and beetles depend on through autumn. Since we switched to cutting only once in late October, wildflower variety has doubled.
Ranger: That makes total ecological sense, though some walkers still complain that the tall grass looks neglected.
Nadia: We can solve that easily by mowing a neat one-metre border along the path edges and putting up small wooden signs explaining that the inner meadow is a managed wildlife habitat.

Extract 3
Student: Excuse me, I''m writing a thesis on community seed libraries, and I heard the City Library launched one last spring. How does it work?
Coordinator: Borrowers pick up up to five packets of vegetable or flower seeds in March, grow them at home, and—if the harvest goes well—return dried seeds from their healthiest plants in autumn.
Student: What happens if a beginner''s crop fails and they have nothing to bring back?
Coordinator: There''s no penalty at all. Experienced local gardeners usually donate surplus seeds each season, which keeps the cabinet stocked for newcomers, and we also label each drawer by sunlight needs and planting depth.', NULL, 'Extract 3: What are borrowers expected to do in autumn if their plants succeed?', '["Pay a small fee for next spring''s packets","Bring back dried seeds from their best plants","Donate fresh vegetables to the library café","Write a short report on soil conditions"]'::jsonb, 'Bring back dried seeds from their best plants', 'Borrowers return dried seeds from their healthiest plants in autumn.', 'medium', 'ml-l-04-p5', 'Conversations on Library Digitization & Urban Ecology', NULL),
('f1200000-0000-4000-8000-000000000086'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Archivist: I''ve just finished scanning the first batch of nineteenth-century municipal maps, David, and we have a small dilemma.
David: Don''t tell me the flatbed scanner damaged the paper?
Archivist: No, the originals are completely safe. The issue is file size: at ultra-high resolution, each map takes up nearly two gigabytes, which will fill our public web server within a month if we upload raw files.
David: Right, so we should keep the uncompressed master files on our offline backup drive for researchers, and publish lightweight compressed versions online for general visitors.
Archivist: Exactly—that gives everyone fast loading times without sacrificing preservation quality, and we can still generate custom high-res exports whenever a historian submits a formal request.

Extract 2
Ranger: Thanks for joining the Eco-Park committee meeting, Nadia. Residents have been asking why we stopped mowing the northern meadow twice a month.
Nadia: Well, short grass looks tidy from the footpath, yet frequent mowing destroys the seed heads that finches and beetles depend on through autumn. Since we switched to cutting only once in late October, wildflower variety has doubled.
Ranger: That makes total ecological sense, though some walkers still complain that the tall grass looks neglected.
Nadia: We can solve that easily by mowing a neat one-metre border along the path edges and putting up small wooden signs explaining that the inner meadow is a managed wildlife habitat.

Extract 3
Student: Excuse me, I''m writing a thesis on community seed libraries, and I heard the City Library launched one last spring. How does it work?
Coordinator: Borrowers pick up up to five packets of vegetable or flower seeds in March, grow them at home, and—if the harvest goes well—return dried seeds from their healthiest plants in autumn.
Student: What happens if a beginner''s crop fails and they have nothing to bring back?
Coordinator: There''s no penalty at all. Experienced local gardeners usually donate surplus seeds each season, which keeps the cabinet stocked for newcomers, and we also label each drawer by sunlight needs and planting depth.', NULL, 'Extract 3: How does the seed library stay stocked when beginners'' crops fail?', '["The city council buys commercial packets.","Borrowers must pay a replacement deposit.","Experienced gardeners contribute extra seeds.","The library limits loans to returning members."]'::jsonb, 'Experienced gardeners contribute extra seeds.', 'Experienced local gardeners donate surplus seeds each season, keeping the cabinet stocked.', 'medium', 'ml-l-04-p5', 'Conversations on Library Digitization & Urban Ecology', NULL),
('f1200000-0000-4000-8000-000000000087'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning, everyone. Today''s lecture traces how public libraries have transformed over the past century—from tightly guarded repositories of printed books into flexible civic anchors that support digital literacy, ecological awareness, and neighbourhood resilience.

In the late nineteenth century, municipal libraries were often designed like classical temples. Heavy stone staircases led up to hushed halls where librarians acted primarily as gatekeepers, fetching volumes from closed stacks that the public was not permitted to browse directly. Borrowing privileges were frequently restricted to ratepayers or residents who could afford a guarantor, meaning working-class families often felt intimidated before they even crossed the threshold.

During the twentieth century, the introduction of open shelving revolutionized how readers interacted with knowledge. Allowing visitors to pull books directly from the shelves encouraged serendipity—the pleasant accident of discovering an unexpected subject while searching for something else. At the same time, dedicated children''s rooms with low furniture and colourful storybooks signaled that libraries belonged to the entire community, not merely scholars.

Over the last two decades, pessimists repeatedly predicted that smartphones and search engines would render physical libraries obsolete. Yet visitor statistics tell a far more nuanced story. While routine reference queries have largely migrated online, demand for shared physical space has surged. Remote workers, students from crowded apartments, and job seekers rely on libraries for reliable broadband, quiet concentration, and face-to-face assistance with complex government forms.

Equally striking is the rise of what urban sociologists call the "library of things." Rather than lending only novels and journals, progressive branches now circulate thermal imaging cameras for checking home insulation, sewing machines, musical instruments, and gardening tools. By enabling dozens of households to share equipment that might otherwise sit unused in a cupboard for eleven months of the year, libraries actively reduce domestic waste and household expenses.

Architecturally, modern branches are also embracing ecological design. Rainwater harvested from green roofs is filtered to irrigate adjacent community gardens, while passive ventilation chimneys draw cool night air through reading rooms, cutting summer electricity demand. Furthermore, emergency planners increasingly designate central libraries as cooling shelters during extreme heatwaves, because they offer air-conditioned seating, drinking water, and trusted staff without requiring anyone to buy a coffee or show an admission ticket. In short, the library remains one of the rare indoor spaces where citizenship, rather than consumption, is the only requirement for entry. As cities confront rising living costs and social isolation, investing in welcoming, adaptable public libraries is not an outdated luxury—it is essential civic infrastructure that strengthens everyday neighbourhood life for every generation.', NULL, 'In the late 19th century, readers could not browse directly because books were kept in closed ______. (ONE WORD ONLY)', NULL, 'stacks', 'The lecture states librarians fetched volumes from closed stacks that the public could not browse directly.', 'hard', 'ml-l-04-p6', 'Lecture: The Evolution of Public Libraries as Civic Anchors', NULL),
('f1200000-0000-4000-8000-000000000088'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning, everyone. Today''s lecture traces how public libraries have transformed over the past century—from tightly guarded repositories of printed books into flexible civic anchors that support digital literacy, ecological awareness, and neighbourhood resilience.

In the late nineteenth century, municipal libraries were often designed like classical temples. Heavy stone staircases led up to hushed halls where librarians acted primarily as gatekeepers, fetching volumes from closed stacks that the public was not permitted to browse directly. Borrowing privileges were frequently restricted to ratepayers or residents who could afford a guarantor, meaning working-class families often felt intimidated before they even crossed the threshold.

During the twentieth century, the introduction of open shelving revolutionized how readers interacted with knowledge. Allowing visitors to pull books directly from the shelves encouraged serendipity—the pleasant accident of discovering an unexpected subject while searching for something else. At the same time, dedicated children''s rooms with low furniture and colourful storybooks signaled that libraries belonged to the entire community, not merely scholars.

Over the last two decades, pessimists repeatedly predicted that smartphones and search engines would render physical libraries obsolete. Yet visitor statistics tell a far more nuanced story. While routine reference queries have largely migrated online, demand for shared physical space has surged. Remote workers, students from crowded apartments, and job seekers rely on libraries for reliable broadband, quiet concentration, and face-to-face assistance with complex government forms.

Equally striking is the rise of what urban sociologists call the "library of things." Rather than lending only novels and journals, progressive branches now circulate thermal imaging cameras for checking home insulation, sewing machines, musical instruments, and gardening tools. By enabling dozens of households to share equipment that might otherwise sit unused in a cupboard for eleven months of the year, libraries actively reduce domestic waste and household expenses.

Architecturally, modern branches are also embracing ecological design. Rainwater harvested from green roofs is filtered to irrigate adjacent community gardens, while passive ventilation chimneys draw cool night air through reading rooms, cutting summer electricity demand. Furthermore, emergency planners increasingly designate central libraries as cooling shelters during extreme heatwaves, because they offer air-conditioned seating, drinking water, and trusted staff without requiring anyone to buy a coffee or show an admission ticket. In short, the library remains one of the rare indoor spaces where citizenship, rather than consumption, is the only requirement for entry. As cities confront rising living costs and social isolation, investing in welcoming, adaptable public libraries is not an outdated luxury—it is essential civic infrastructure that strengthens everyday neighbourhood life for every generation.', NULL, 'Open shelving encouraged ______, helping readers discover unexpected topics. (ONE WORD ONLY)', NULL, 'serendipity', 'Pulling books directly from shelves ''encouraged serendipity.''', 'hard', 'ml-l-04-p6', 'Lecture: The Evolution of Public Libraries as Civic Anchors', NULL),
('f1200000-0000-4000-8000-000000000089'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning, everyone. Today''s lecture traces how public libraries have transformed over the past century—from tightly guarded repositories of printed books into flexible civic anchors that support digital literacy, ecological awareness, and neighbourhood resilience.

In the late nineteenth century, municipal libraries were often designed like classical temples. Heavy stone staircases led up to hushed halls where librarians acted primarily as gatekeepers, fetching volumes from closed stacks that the public was not permitted to browse directly. Borrowing privileges were frequently restricted to ratepayers or residents who could afford a guarantor, meaning working-class families often felt intimidated before they even crossed the threshold.

During the twentieth century, the introduction of open shelving revolutionized how readers interacted with knowledge. Allowing visitors to pull books directly from the shelves encouraged serendipity—the pleasant accident of discovering an unexpected subject while searching for something else. At the same time, dedicated children''s rooms with low furniture and colourful storybooks signaled that libraries belonged to the entire community, not merely scholars.

Over the last two decades, pessimists repeatedly predicted that smartphones and search engines would render physical libraries obsolete. Yet visitor statistics tell a far more nuanced story. While routine reference queries have largely migrated online, demand for shared physical space has surged. Remote workers, students from crowded apartments, and job seekers rely on libraries for reliable broadband, quiet concentration, and face-to-face assistance with complex government forms.

Equally striking is the rise of what urban sociologists call the "library of things." Rather than lending only novels and journals, progressive branches now circulate thermal imaging cameras for checking home insulation, sewing machines, musical instruments, and gardening tools. By enabling dozens of households to share equipment that might otherwise sit unused in a cupboard for eleven months of the year, libraries actively reduce domestic waste and household expenses.

Architecturally, modern branches are also embracing ecological design. Rainwater harvested from green roofs is filtered to irrigate adjacent community gardens, while passive ventilation chimneys draw cool night air through reading rooms, cutting summer electricity demand. Furthermore, emergency planners increasingly designate central libraries as cooling shelters during extreme heatwaves, because they offer air-conditioned seating, drinking water, and trusted staff without requiring anyone to buy a coffee or show an admission ticket. In short, the library remains one of the rare indoor spaces where citizenship, rather than consumption, is the only requirement for entry. As cities confront rising living costs and social isolation, investing in welcoming, adaptable public libraries is not an outdated luxury—it is essential civic infrastructure that strengthens everyday neighbourhood life for every generation.', NULL, 'Although reference questions moved online, demand for reliable ______ and quiet study space has grown. (ONE WORD ONLY)', NULL, 'broadband', 'Remote workers, students, and job seekers rely on libraries for reliable broadband.', 'hard', 'ml-l-04-p6', 'Lecture: The Evolution of Public Libraries as Civic Anchors', NULL),
('f1200000-0000-4000-8000-00000000008a'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning, everyone. Today''s lecture traces how public libraries have transformed over the past century—from tightly guarded repositories of printed books into flexible civic anchors that support digital literacy, ecological awareness, and neighbourhood resilience.

In the late nineteenth century, municipal libraries were often designed like classical temples. Heavy stone staircases led up to hushed halls where librarians acted primarily as gatekeepers, fetching volumes from closed stacks that the public was not permitted to browse directly. Borrowing privileges were frequently restricted to ratepayers or residents who could afford a guarantor, meaning working-class families often felt intimidated before they even crossed the threshold.

During the twentieth century, the introduction of open shelving revolutionized how readers interacted with knowledge. Allowing visitors to pull books directly from the shelves encouraged serendipity—the pleasant accident of discovering an unexpected subject while searching for something else. At the same time, dedicated children''s rooms with low furniture and colourful storybooks signaled that libraries belonged to the entire community, not merely scholars.

Over the last two decades, pessimists repeatedly predicted that smartphones and search engines would render physical libraries obsolete. Yet visitor statistics tell a far more nuanced story. While routine reference queries have largely migrated online, demand for shared physical space has surged. Remote workers, students from crowded apartments, and job seekers rely on libraries for reliable broadband, quiet concentration, and face-to-face assistance with complex government forms.

Equally striking is the rise of what urban sociologists call the "library of things." Rather than lending only novels and journals, progressive branches now circulate thermal imaging cameras for checking home insulation, sewing machines, musical instruments, and gardening tools. By enabling dozens of households to share equipment that might otherwise sit unused in a cupboard for eleven months of the year, libraries actively reduce domestic waste and household expenses.

Architecturally, modern branches are also embracing ecological design. Rainwater harvested from green roofs is filtered to irrigate adjacent community gardens, while passive ventilation chimneys draw cool night air through reading rooms, cutting summer electricity demand. Furthermore, emergency planners increasingly designate central libraries as cooling shelters during extreme heatwaves, because they offer air-conditioned seating, drinking water, and trusted staff without requiring anyone to buy a coffee or show an admission ticket. In short, the library remains one of the rare indoor spaces where citizenship, rather than consumption, is the only requirement for entry. As cities confront rising living costs and social isolation, investing in welcoming, adaptable public libraries is not an outdated luxury—it is essential civic infrastructure that strengthens everyday neighbourhood life for every generation.', NULL, 'Some libraries lend thermal cameras so residents can inspect home ______. (ONE WORD ONLY)', NULL, 'insulation', 'Branches circulate thermal imaging cameras for checking home insulation.', 'hard', 'ml-l-04-p6', 'Lecture: The Evolution of Public Libraries as Civic Anchors', NULL),
('f1200000-0000-4000-8000-00000000008b'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning, everyone. Today''s lecture traces how public libraries have transformed over the past century—from tightly guarded repositories of printed books into flexible civic anchors that support digital literacy, ecological awareness, and neighbourhood resilience.

In the late nineteenth century, municipal libraries were often designed like classical temples. Heavy stone staircases led up to hushed halls where librarians acted primarily as gatekeepers, fetching volumes from closed stacks that the public was not permitted to browse directly. Borrowing privileges were frequently restricted to ratepayers or residents who could afford a guarantor, meaning working-class families often felt intimidated before they even crossed the threshold.

During the twentieth century, the introduction of open shelving revolutionized how readers interacted with knowledge. Allowing visitors to pull books directly from the shelves encouraged serendipity—the pleasant accident of discovering an unexpected subject while searching for something else. At the same time, dedicated children''s rooms with low furniture and colourful storybooks signaled that libraries belonged to the entire community, not merely scholars.

Over the last two decades, pessimists repeatedly predicted that smartphones and search engines would render physical libraries obsolete. Yet visitor statistics tell a far more nuanced story. While routine reference queries have largely migrated online, demand for shared physical space has surged. Remote workers, students from crowded apartments, and job seekers rely on libraries for reliable broadband, quiet concentration, and face-to-face assistance with complex government forms.

Equally striking is the rise of what urban sociologists call the "library of things." Rather than lending only novels and journals, progressive branches now circulate thermal imaging cameras for checking home insulation, sewing machines, musical instruments, and gardening tools. By enabling dozens of households to share equipment that might otherwise sit unused in a cupboard for eleven months of the year, libraries actively reduce domestic waste and household expenses.

Architecturally, modern branches are also embracing ecological design. Rainwater harvested from green roofs is filtered to irrigate adjacent community gardens, while passive ventilation chimneys draw cool night air through reading rooms, cutting summer electricity demand. Furthermore, emergency planners increasingly designate central libraries as cooling shelters during extreme heatwaves, because they offer air-conditioned seating, drinking water, and trusted staff without requiring anyone to buy a coffee or show an admission ticket. In short, the library remains one of the rare indoor spaces where citizenship, rather than consumption, is the only requirement for entry. As cities confront rising living costs and social isolation, investing in welcoming, adaptable public libraries is not an outdated luxury—it is essential civic infrastructure that strengthens everyday neighbourhood life for every generation.', NULL, 'Green roofs collect ______ that is filtered to water nearby community gardens. (ONE WORD ONLY)', NULL, 'Rainwater', 'The lecture mentions ''Rainwater harvested from green roofs is filtered to irrigate adjacent community gardens.''', 'hard', 'ml-l-04-p6', 'Lecture: The Evolution of Public Libraries as Civic Anchors', NULL),
('f1200000-0000-4000-8000-00000000008c'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning, everyone. Today''s lecture traces how public libraries have transformed over the past century—from tightly guarded repositories of printed books into flexible civic anchors that support digital literacy, ecological awareness, and neighbourhood resilience.

In the late nineteenth century, municipal libraries were often designed like classical temples. Heavy stone staircases led up to hushed halls where librarians acted primarily as gatekeepers, fetching volumes from closed stacks that the public was not permitted to browse directly. Borrowing privileges were frequently restricted to ratepayers or residents who could afford a guarantor, meaning working-class families often felt intimidated before they even crossed the threshold.

During the twentieth century, the introduction of open shelving revolutionized how readers interacted with knowledge. Allowing visitors to pull books directly from the shelves encouraged serendipity—the pleasant accident of discovering an unexpected subject while searching for something else. At the same time, dedicated children''s rooms with low furniture and colourful storybooks signaled that libraries belonged to the entire community, not merely scholars.

Over the last two decades, pessimists repeatedly predicted that smartphones and search engines would render physical libraries obsolete. Yet visitor statistics tell a far more nuanced story. While routine reference queries have largely migrated online, demand for shared physical space has surged. Remote workers, students from crowded apartments, and job seekers rely on libraries for reliable broadband, quiet concentration, and face-to-face assistance with complex government forms.

Equally striking is the rise of what urban sociologists call the "library of things." Rather than lending only novels and journals, progressive branches now circulate thermal imaging cameras for checking home insulation, sewing machines, musical instruments, and gardening tools. By enabling dozens of households to share equipment that might otherwise sit unused in a cupboard for eleven months of the year, libraries actively reduce domestic waste and household expenses.

Architecturally, modern branches are also embracing ecological design. Rainwater harvested from green roofs is filtered to irrigate adjacent community gardens, while passive ventilation chimneys draw cool night air through reading rooms, cutting summer electricity demand. Furthermore, emergency planners increasingly designate central libraries as cooling shelters during extreme heatwaves, because they offer air-conditioned seating, drinking water, and trusted staff without requiring anyone to buy a coffee or show an admission ticket. In short, the library remains one of the rare indoor spaces where citizenship, rather than consumption, is the only requirement for entry. As cities confront rising living costs and social isolation, investing in welcoming, adaptable public libraries is not an outdated luxury—it is essential civic infrastructure that strengthens everyday neighbourhood life for every generation.', NULL, 'During severe heatwaves, central libraries frequently serve as public cooling ______. (ONE WORD ONLY)', NULL, 'shelters', 'Emergency planners designate central libraries as cooling shelters during extreme heatwaves.', 'hard', 'ml-l-04-p6', 'Lecture: The Evolution of Public Libraries as Civic Anchors', NULL)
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
