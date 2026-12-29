-- Multilevel Listening Paper 6 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-0000000000b0'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Hiker: Excuse me, is the Ridge Trail to Eagle Peak open this morning?
Ranger: The lower section up to the waterfall is clear, yes, though we''ve closed the upper ridge above two thousand metres because of loose scree after yesterday''s heavy rain.

Extract 2
Man: Hi, I booked a hot-desk in the Tech Hub for today, under the name Rustamov. Could I get the Wi-Fi password?
Receptionist: Welcome! Your pass actually gives you access to the quiet mezzanine on the second floor today, since the ground-floor coworking hall is hosting a robotics demo. Here''s your badge with the network code printed on the back.

Extract 3
Announcement: Attention mountain reserve visitors. The shuttle minibus back to the valley train station will depart from the Lower Car Park at five-fifteen instead of five o''clock today to allow hikers extra time down from the lookout.

Extract 4
Woman: Good morning, I''d like to rent a pair of trekking poles and a trail map for the day.
Man: Trekking poles are five pounds a pair, and waterproof maps are three pounds to buy—though if you just want to borrow a laminated map, that''s free with a five-pound deposit.

Extract 5
Man: Hey Dilnoza, are we still testing our prototype drone in the Tech Hub''s outdoor courtyard at four?
Woman: Actually, the wind gusts just picked up above twenty knots, so outdoor flights are paused for safety. Let''s book the indoor testing cage in Basement Two instead.
Man: Smart call—I''ll reserve it on the app now.

Extract 6
Coordinator: Tech Hub events desk, how can I help?
Caller: Hi, I registered for Saturday''s Python workshop, but my colleague wants to join as well. Are there any seats left?
Coordinator: Saturday''s session is completely booked out, I''m afraid, though we added a repeat workshop on Sunday afternoon at two if your colleague can make that.

Extract 7
Woman: Excuse me, where can I charge my electric mountain bike at the reserve base?
Man: There used to be two sockets by the picnic shelter, but they''ve been upgraded. Walk behind the ranger station toward the timber barn, and you''ll find four fast-charging posts under the solar canopy.

Extract 8
Man: Please remember to carry out all fruit peels and food wrappers from the alpine trails. Even biodegradable scraps attract foxes toward the footpaths and take months to break down in cold mountain air.', NULL, 'Extract 1: Why is the upper section of the Ridge Trail closed?', '["Thick fog has reduced visibility.","Heavy rain caused loose rocks.","Snowploughs are clearing the path.","A wooden bridge is being replaced."]'::jsonb, 'Heavy rain caused loose rocks.', 'The ranger says the upper ridge is closed because of loose scree after yesterday''s heavy rain.', 'easy', 'ml-l-06-p1', 'Everyday Situations at the Mountain Reserve & Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000b1'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Hiker: Excuse me, is the Ridge Trail to Eagle Peak open this morning?
Ranger: The lower section up to the waterfall is clear, yes, though we''ve closed the upper ridge above two thousand metres because of loose scree after yesterday''s heavy rain.

Extract 2
Man: Hi, I booked a hot-desk in the Tech Hub for today, under the name Rustamov. Could I get the Wi-Fi password?
Receptionist: Welcome! Your pass actually gives you access to the quiet mezzanine on the second floor today, since the ground-floor coworking hall is hosting a robotics demo. Here''s your badge with the network code printed on the back.

Extract 3
Announcement: Attention mountain reserve visitors. The shuttle minibus back to the valley train station will depart from the Lower Car Park at five-fifteen instead of five o''clock today to allow hikers extra time down from the lookout.

Extract 4
Woman: Good morning, I''d like to rent a pair of trekking poles and a trail map for the day.
Man: Trekking poles are five pounds a pair, and waterproof maps are three pounds to buy—though if you just want to borrow a laminated map, that''s free with a five-pound deposit.

Extract 5
Man: Hey Dilnoza, are we still testing our prototype drone in the Tech Hub''s outdoor courtyard at four?
Woman: Actually, the wind gusts just picked up above twenty knots, so outdoor flights are paused for safety. Let''s book the indoor testing cage in Basement Two instead.
Man: Smart call—I''ll reserve it on the app now.

Extract 6
Coordinator: Tech Hub events desk, how can I help?
Caller: Hi, I registered for Saturday''s Python workshop, but my colleague wants to join as well. Are there any seats left?
Coordinator: Saturday''s session is completely booked out, I''m afraid, though we added a repeat workshop on Sunday afternoon at two if your colleague can make that.

Extract 7
Woman: Excuse me, where can I charge my electric mountain bike at the reserve base?
Man: There used to be two sockets by the picnic shelter, but they''ve been upgraded. Walk behind the ranger station toward the timber barn, and you''ll find four fast-charging posts under the solar canopy.

Extract 8
Man: Please remember to carry out all fruit peels and food wrappers from the alpine trails. Even biodegradable scraps attract foxes toward the footpaths and take months to break down in cold mountain air.', NULL, 'Extract 2: Why will the man work on the second-floor mezzanine today?', '["The ground-floor Wi-Fi is down.","He requested a private meeting room.","A robotics event is using the ground floor.","The mezzanine has faster monitors."]'::jsonb, 'A robotics event is using the ground floor.', 'The ground-floor coworking hall is hosting a robotics demo, so hot-desk users are on the mezzanine.', 'easy', 'ml-l-06-p1', 'Everyday Situations at the Mountain Reserve & Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000b2'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Hiker: Excuse me, is the Ridge Trail to Eagle Peak open this morning?
Ranger: The lower section up to the waterfall is clear, yes, though we''ve closed the upper ridge above two thousand metres because of loose scree after yesterday''s heavy rain.

Extract 2
Man: Hi, I booked a hot-desk in the Tech Hub for today, under the name Rustamov. Could I get the Wi-Fi password?
Receptionist: Welcome! Your pass actually gives you access to the quiet mezzanine on the second floor today, since the ground-floor coworking hall is hosting a robotics demo. Here''s your badge with the network code printed on the back.

Extract 3
Announcement: Attention mountain reserve visitors. The shuttle minibus back to the valley train station will depart from the Lower Car Park at five-fifteen instead of five o''clock today to allow hikers extra time down from the lookout.

Extract 4
Woman: Good morning, I''d like to rent a pair of trekking poles and a trail map for the day.
Man: Trekking poles are five pounds a pair, and waterproof maps are three pounds to buy—though if you just want to borrow a laminated map, that''s free with a five-pound deposit.

Extract 5
Man: Hey Dilnoza, are we still testing our prototype drone in the Tech Hub''s outdoor courtyard at four?
Woman: Actually, the wind gusts just picked up above twenty knots, so outdoor flights are paused for safety. Let''s book the indoor testing cage in Basement Two instead.
Man: Smart call—I''ll reserve it on the app now.

Extract 6
Coordinator: Tech Hub events desk, how can I help?
Caller: Hi, I registered for Saturday''s Python workshop, but my colleague wants to join as well. Are there any seats left?
Coordinator: Saturday''s session is completely booked out, I''m afraid, though we added a repeat workshop on Sunday afternoon at two if your colleague can make that.

Extract 7
Woman: Excuse me, where can I charge my electric mountain bike at the reserve base?
Man: There used to be two sockets by the picnic shelter, but they''ve been upgraded. Walk behind the ranger station toward the timber barn, and you''ll find four fast-charging posts under the solar canopy.

Extract 8
Man: Please remember to carry out all fruit peels and food wrappers from the alpine trails. Even biodegradable scraps attract foxes toward the footpaths and take months to break down in cold mountain air.', NULL, 'Extract 3: What change has been made to the shuttle minibus?', '["It will leave from the Upper Gate.","It will depart fifteen minutes later.","It requires advance seat booking.","It will stop at an extra village."]'::jsonb, 'It will depart fifteen minutes later.', 'The shuttle will depart at 5:15 instead of 5:00 to give hikers extra time.', 'easy', 'ml-l-06-p1', 'Everyday Situations at the Mountain Reserve & Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000b3'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Hiker: Excuse me, is the Ridge Trail to Eagle Peak open this morning?
Ranger: The lower section up to the waterfall is clear, yes, though we''ve closed the upper ridge above two thousand metres because of loose scree after yesterday''s heavy rain.

Extract 2
Man: Hi, I booked a hot-desk in the Tech Hub for today, under the name Rustamov. Could I get the Wi-Fi password?
Receptionist: Welcome! Your pass actually gives you access to the quiet mezzanine on the second floor today, since the ground-floor coworking hall is hosting a robotics demo. Here''s your badge with the network code printed on the back.

Extract 3
Announcement: Attention mountain reserve visitors. The shuttle minibus back to the valley train station will depart from the Lower Car Park at five-fifteen instead of five o''clock today to allow hikers extra time down from the lookout.

Extract 4
Woman: Good morning, I''d like to rent a pair of trekking poles and a trail map for the day.
Man: Trekking poles are five pounds a pair, and waterproof maps are three pounds to buy—though if you just want to borrow a laminated map, that''s free with a five-pound deposit.

Extract 5
Man: Hey Dilnoza, are we still testing our prototype drone in the Tech Hub''s outdoor courtyard at four?
Woman: Actually, the wind gusts just picked up above twenty knots, so outdoor flights are paused for safety. Let''s book the indoor testing cage in Basement Two instead.
Man: Smart call—I''ll reserve it on the app now.

Extract 6
Coordinator: Tech Hub events desk, how can I help?
Caller: Hi, I registered for Saturday''s Python workshop, but my colleague wants to join as well. Are there any seats left?
Coordinator: Saturday''s session is completely booked out, I''m afraid, though we added a repeat workshop on Sunday afternoon at two if your colleague can make that.

Extract 7
Woman: Excuse me, where can I charge my electric mountain bike at the reserve base?
Man: There used to be two sockets by the picnic shelter, but they''ve been upgraded. Walk behind the ranger station toward the timber barn, and you''ll find four fast-charging posts under the solar canopy.

Extract 8
Man: Please remember to carry out all fruit peels and food wrappers from the alpine trails. Even biodegradable scraps attract foxes toward the footpaths and take months to break down in cold mountain air.', NULL, 'Extract 4: How much will the woman pay if she rents trekking poles and borrows a laminated map (excluding deposit)?', '["Three pounds","Five pounds","Eight pounds","Ten pounds"]'::jsonb, 'Five pounds', 'Trekking poles cost five pounds, and borrowing a laminated map is free with a refundable deposit.', 'easy', 'ml-l-06-p1', 'Everyday Situations at the Mountain Reserve & Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000b4'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Hiker: Excuse me, is the Ridge Trail to Eagle Peak open this morning?
Ranger: The lower section up to the waterfall is clear, yes, though we''ve closed the upper ridge above two thousand metres because of loose scree after yesterday''s heavy rain.

Extract 2
Man: Hi, I booked a hot-desk in the Tech Hub for today, under the name Rustamov. Could I get the Wi-Fi password?
Receptionist: Welcome! Your pass actually gives you access to the quiet mezzanine on the second floor today, since the ground-floor coworking hall is hosting a robotics demo. Here''s your badge with the network code printed on the back.

Extract 3
Announcement: Attention mountain reserve visitors. The shuttle minibus back to the valley train station will depart from the Lower Car Park at five-fifteen instead of five o''clock today to allow hikers extra time down from the lookout.

Extract 4
Woman: Good morning, I''d like to rent a pair of trekking poles and a trail map for the day.
Man: Trekking poles are five pounds a pair, and waterproof maps are three pounds to buy—though if you just want to borrow a laminated map, that''s free with a five-pound deposit.

Extract 5
Man: Hey Dilnoza, are we still testing our prototype drone in the Tech Hub''s outdoor courtyard at four?
Woman: Actually, the wind gusts just picked up above twenty knots, so outdoor flights are paused for safety. Let''s book the indoor testing cage in Basement Two instead.
Man: Smart call—I''ll reserve it on the app now.

Extract 6
Coordinator: Tech Hub events desk, how can I help?
Caller: Hi, I registered for Saturday''s Python workshop, but my colleague wants to join as well. Are there any seats left?
Coordinator: Saturday''s session is completely booked out, I''m afraid, though we added a repeat workshop on Sunday afternoon at two if your colleague can make that.

Extract 7
Woman: Excuse me, where can I charge my electric mountain bike at the reserve base?
Man: There used to be two sockets by the picnic shelter, but they''ve been upgraded. Walk behind the ranger station toward the timber barn, and you''ll find four fast-charging posts under the solar canopy.

Extract 8
Man: Please remember to carry out all fruit peels and food wrappers from the alpine trails. Even biodegradable scraps attract foxes toward the footpaths and take months to break down in cold mountain air.', NULL, 'Extract 5: Why do the speakers move their drone test indoors?', '["The outdoor courtyard is locked.","Strong winds make outdoor flying unsafe.","Their drone battery needs wall power.","Another team reserved the courtyard."]'::jsonb, 'Strong winds make outdoor flying unsafe.', 'Dilnoza says wind gusts picked up above twenty knots, pausing outdoor flights for safety.', 'easy', 'ml-l-06-p1', 'Everyday Situations at the Mountain Reserve & Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000b5'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Hiker: Excuse me, is the Ridge Trail to Eagle Peak open this morning?
Ranger: The lower section up to the waterfall is clear, yes, though we''ve closed the upper ridge above two thousand metres because of loose scree after yesterday''s heavy rain.

Extract 2
Man: Hi, I booked a hot-desk in the Tech Hub for today, under the name Rustamov. Could I get the Wi-Fi password?
Receptionist: Welcome! Your pass actually gives you access to the quiet mezzanine on the second floor today, since the ground-floor coworking hall is hosting a robotics demo. Here''s your badge with the network code printed on the back.

Extract 3
Announcement: Attention mountain reserve visitors. The shuttle minibus back to the valley train station will depart from the Lower Car Park at five-fifteen instead of five o''clock today to allow hikers extra time down from the lookout.

Extract 4
Woman: Good morning, I''d like to rent a pair of trekking poles and a trail map for the day.
Man: Trekking poles are five pounds a pair, and waterproof maps are three pounds to buy—though if you just want to borrow a laminated map, that''s free with a five-pound deposit.

Extract 5
Man: Hey Dilnoza, are we still testing our prototype drone in the Tech Hub''s outdoor courtyard at four?
Woman: Actually, the wind gusts just picked up above twenty knots, so outdoor flights are paused for safety. Let''s book the indoor testing cage in Basement Two instead.
Man: Smart call—I''ll reserve it on the app now.

Extract 6
Coordinator: Tech Hub events desk, how can I help?
Caller: Hi, I registered for Saturday''s Python workshop, but my colleague wants to join as well. Are there any seats left?
Coordinator: Saturday''s session is completely booked out, I''m afraid, though we added a repeat workshop on Sunday afternoon at two if your colleague can make that.

Extract 7
Woman: Excuse me, where can I charge my electric mountain bike at the reserve base?
Man: There used to be two sockets by the picnic shelter, but they''ve been upgraded. Walk behind the ranger station toward the timber barn, and you''ll find four fast-charging posts under the solar canopy.

Extract 8
Man: Please remember to carry out all fruit peels and food wrappers from the alpine trails. Even biodegradable scraps attract foxes toward the footpaths and take months to break down in cold mountain air.', NULL, 'Extract 6: When can the caller''s colleague attend the Python workshop?', '["Saturday morning","Saturday afternoon","Sunday at 2:00 p.m.","Monday evening"]'::jsonb, 'Sunday at 2:00 p.m.', 'Saturday is booked out, so the coordinator offers a repeat workshop on Sunday afternoon at two.', 'easy', 'ml-l-06-p1', 'Everyday Situations at the Mountain Reserve & Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000b6'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Hiker: Excuse me, is the Ridge Trail to Eagle Peak open this morning?
Ranger: The lower section up to the waterfall is clear, yes, though we''ve closed the upper ridge above two thousand metres because of loose scree after yesterday''s heavy rain.

Extract 2
Man: Hi, I booked a hot-desk in the Tech Hub for today, under the name Rustamov. Could I get the Wi-Fi password?
Receptionist: Welcome! Your pass actually gives you access to the quiet mezzanine on the second floor today, since the ground-floor coworking hall is hosting a robotics demo. Here''s your badge with the network code printed on the back.

Extract 3
Announcement: Attention mountain reserve visitors. The shuttle minibus back to the valley train station will depart from the Lower Car Park at five-fifteen instead of five o''clock today to allow hikers extra time down from the lookout.

Extract 4
Woman: Good morning, I''d like to rent a pair of trekking poles and a trail map for the day.
Man: Trekking poles are five pounds a pair, and waterproof maps are three pounds to buy—though if you just want to borrow a laminated map, that''s free with a five-pound deposit.

Extract 5
Man: Hey Dilnoza, are we still testing our prototype drone in the Tech Hub''s outdoor courtyard at four?
Woman: Actually, the wind gusts just picked up above twenty knots, so outdoor flights are paused for safety. Let''s book the indoor testing cage in Basement Two instead.
Man: Smart call—I''ll reserve it on the app now.

Extract 6
Coordinator: Tech Hub events desk, how can I help?
Caller: Hi, I registered for Saturday''s Python workshop, but my colleague wants to join as well. Are there any seats left?
Coordinator: Saturday''s session is completely booked out, I''m afraid, though we added a repeat workshop on Sunday afternoon at two if your colleague can make that.

Extract 7
Woman: Excuse me, where can I charge my electric mountain bike at the reserve base?
Man: There used to be two sockets by the picnic shelter, but they''ve been upgraded. Walk behind the ranger station toward the timber barn, and you''ll find four fast-charging posts under the solar canopy.

Extract 8
Man: Please remember to carry out all fruit peels and food wrappers from the alpine trails. Even biodegradable scraps attract foxes toward the footpaths and take months to break down in cold mountain air.', NULL, 'Extract 7: Where are the new electric bike charging posts located?', '["Next to the picnic shelter","Inside the ranger station","Under the solar canopy behind the station","At the Lower Car Park entrance"]'::jsonb, 'Under the solar canopy behind the station', 'The man directs her behind the ranger station toward the timber barn to four posts under the solar canopy.', 'easy', 'ml-l-06-p1', 'Everyday Situations at the Mountain Reserve & Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000b7'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Hiker: Excuse me, is the Ridge Trail to Eagle Peak open this morning?
Ranger: The lower section up to the waterfall is clear, yes, though we''ve closed the upper ridge above two thousand metres because of loose scree after yesterday''s heavy rain.

Extract 2
Man: Hi, I booked a hot-desk in the Tech Hub for today, under the name Rustamov. Could I get the Wi-Fi password?
Receptionist: Welcome! Your pass actually gives you access to the quiet mezzanine on the second floor today, since the ground-floor coworking hall is hosting a robotics demo. Here''s your badge with the network code printed on the back.

Extract 3
Announcement: Attention mountain reserve visitors. The shuttle minibus back to the valley train station will depart from the Lower Car Park at five-fifteen instead of five o''clock today to allow hikers extra time down from the lookout.

Extract 4
Woman: Good morning, I''d like to rent a pair of trekking poles and a trail map for the day.
Man: Trekking poles are five pounds a pair, and waterproof maps are three pounds to buy—though if you just want to borrow a laminated map, that''s free with a five-pound deposit.

Extract 5
Man: Hey Dilnoza, are we still testing our prototype drone in the Tech Hub''s outdoor courtyard at four?
Woman: Actually, the wind gusts just picked up above twenty knots, so outdoor flights are paused for safety. Let''s book the indoor testing cage in Basement Two instead.
Man: Smart call—I''ll reserve it on the app now.

Extract 6
Coordinator: Tech Hub events desk, how can I help?
Caller: Hi, I registered for Saturday''s Python workshop, but my colleague wants to join as well. Are there any seats left?
Coordinator: Saturday''s session is completely booked out, I''m afraid, though we added a repeat workshop on Sunday afternoon at two if your colleague can make that.

Extract 7
Woman: Excuse me, where can I charge my electric mountain bike at the reserve base?
Man: There used to be two sockets by the picnic shelter, but they''ve been upgraded. Walk behind the ranger station toward the timber barn, and you''ll find four fast-charging posts under the solar canopy.

Extract 8
Man: Please remember to carry out all fruit peels and food wrappers from the alpine trails. Even biodegradable scraps attract foxes toward the footpaths and take months to break down in cold mountain air.', NULL, 'Extract 8: Why should hikers pack out fruit peels?', '["They stain the limestone paths.","They attract wild animals to trails.","Rangers fine anyone carrying food.","They block drainage ditches."]'::jsonb, 'They attract wild animals to trails.', 'Even biodegradable scraps attract foxes toward the footpaths and break down slowly in cold air.', 'easy', 'ml-l-06-p1', 'Everyday Situations at the Mountain Reserve & Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000b8'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to our annual Mountain Reserve Citizen-Science Weekend, co-hosted with the Valley Tech Hub. Before we head up the trail, let''s go through a few key logistical updates.

First, the morning departure time has changed slightly. We originally listed eight-thirty on the website, but the valley fog is slow to lift, so our minibus convoy will leave at nine o''clock sharp from the visitor center.

Second, each survey team needs to collect a waterproof tablet from the equipment table so you can log bird sightings and stream temperatures offline. Please check that the battery is fully charged and take a spare orange whistle in case mist rolls across the valley.

Third, our main acoustic-sensor installation has been relocated. We planned to mount microphones along Pine Creek, yet snowmelt has made that bank slippery. Instead, teams will install sensors in Cedar Gorge, where the footbridge is dry and stable.

Fourth, at three-thirty back at the Tech Hub, ecologist Dr. Mansurov will host a data-mapping clinic. Originally it was limited to engineering students in Lab Two, but due to high interest we''ve moved it to the auditorium, which seats eighty participants comfortably.

Finally, remember to upload your field photos before six in the evening, and return all waterproof tablets to the charging trolley in the lobby. Hot soup and freshly baked bread will be served in the cafeteria once every team checks back in safely from the trails.', NULL, 'Because of valley fog, the minibus convoy will now depart at ______ a.m. (ONE WORD AND/OR A NUMBER)', NULL, 'nine', 'The convoy will leave at nine o''clock sharp instead of 8:30.', 'easy', 'ml-l-06-p2', 'Mountain Reserve Citizen-Science Weekend Briefing', NULL),
('f1200000-0000-4000-8000-0000000000b9'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to our annual Mountain Reserve Citizen-Science Weekend, co-hosted with the Valley Tech Hub. Before we head up the trail, let''s go through a few key logistical updates.

First, the morning departure time has changed slightly. We originally listed eight-thirty on the website, but the valley fog is slow to lift, so our minibus convoy will leave at nine o''clock sharp from the visitor center.

Second, each survey team needs to collect a waterproof tablet from the equipment table so you can log bird sightings and stream temperatures offline. Please check that the battery is fully charged and take a spare orange whistle in case mist rolls across the valley.

Third, our main acoustic-sensor installation has been relocated. We planned to mount microphones along Pine Creek, yet snowmelt has made that bank slippery. Instead, teams will install sensors in Cedar Gorge, where the footbridge is dry and stable.

Fourth, at three-thirty back at the Tech Hub, ecologist Dr. Mansurov will host a data-mapping clinic. Originally it was limited to engineering students in Lab Two, but due to high interest we''ve moved it to the auditorium, which seats eighty participants comfortably.

Finally, remember to upload your field photos before six in the evening, and return all waterproof tablets to the charging trolley in the lobby. Hot soup and freshly baked bread will be served in the cafeteria once every team checks back in safely from the trails.', NULL, 'Each survey team must pick up a waterproof ______ to record field data offline. (ONE WORD AND/OR A NUMBER)', NULL, 'tablet', 'Teams need to collect a waterproof tablet from the equipment table.', 'easy', 'ml-l-06-p2', 'Mountain Reserve Citizen-Science Weekend Briefing', NULL),
('f1200000-0000-4000-8000-0000000000ba'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to our annual Mountain Reserve Citizen-Science Weekend, co-hosted with the Valley Tech Hub. Before we head up the trail, let''s go through a few key logistical updates.

First, the morning departure time has changed slightly. We originally listed eight-thirty on the website, but the valley fog is slow to lift, so our minibus convoy will leave at nine o''clock sharp from the visitor center.

Second, each survey team needs to collect a waterproof tablet from the equipment table so you can log bird sightings and stream temperatures offline. Please check that the battery is fully charged and take a spare orange whistle in case mist rolls across the valley.

Third, our main acoustic-sensor installation has been relocated. We planned to mount microphones along Pine Creek, yet snowmelt has made that bank slippery. Instead, teams will install sensors in Cedar Gorge, where the footbridge is dry and stable.

Fourth, at three-thirty back at the Tech Hub, ecologist Dr. Mansurov will host a data-mapping clinic. Originally it was limited to engineering students in Lab Two, but due to high interest we''ve moved it to the auditorium, which seats eighty participants comfortably.

Finally, remember to upload your field photos before six in the evening, and return all waterproof tablets to the charging trolley in the lobby. Hot soup and freshly baked bread will be served in the cafeteria once every team checks back in safely from the trails.', NULL, 'For safety in mist, teams should also carry a spare ______ whistle. (ONE WORD AND/OR A NUMBER)', NULL, 'orange', 'The speaker advises taking a spare orange whistle.', 'easy', 'ml-l-06-p2', 'Mountain Reserve Citizen-Science Weekend Briefing', NULL),
('f1200000-0000-4000-8000-0000000000bb'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to our annual Mountain Reserve Citizen-Science Weekend, co-hosted with the Valley Tech Hub. Before we head up the trail, let''s go through a few key logistical updates.

First, the morning departure time has changed slightly. We originally listed eight-thirty on the website, but the valley fog is slow to lift, so our minibus convoy will leave at nine o''clock sharp from the visitor center.

Second, each survey team needs to collect a waterproof tablet from the equipment table so you can log bird sightings and stream temperatures offline. Please check that the battery is fully charged and take a spare orange whistle in case mist rolls across the valley.

Third, our main acoustic-sensor installation has been relocated. We planned to mount microphones along Pine Creek, yet snowmelt has made that bank slippery. Instead, teams will install sensors in Cedar Gorge, where the footbridge is dry and stable.

Fourth, at three-thirty back at the Tech Hub, ecologist Dr. Mansurov will host a data-mapping clinic. Originally it was limited to engineering students in Lab Two, but due to high interest we''ve moved it to the auditorium, which seats eighty participants comfortably.

Finally, remember to upload your field photos before six in the evening, and return all waterproof tablets to the charging trolley in the lobby. Hot soup and freshly baked bread will be served in the cafeteria once every team checks back in safely from the trails.', NULL, 'Acoustic sensors will now be installed in ______ Gorge instead of Pine Creek. (ONE WORD AND/OR A NUMBER)', NULL, 'Cedar', 'Teams will install sensors in Cedar Gorge, where the footbridge is dry.', 'easy', 'ml-l-06-p2', 'Mountain Reserve Citizen-Science Weekend Briefing', NULL),
('f1200000-0000-4000-8000-0000000000bc'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to our annual Mountain Reserve Citizen-Science Weekend, co-hosted with the Valley Tech Hub. Before we head up the trail, let''s go through a few key logistical updates.

First, the morning departure time has changed slightly. We originally listed eight-thirty on the website, but the valley fog is slow to lift, so our minibus convoy will leave at nine o''clock sharp from the visitor center.

Second, each survey team needs to collect a waterproof tablet from the equipment table so you can log bird sightings and stream temperatures offline. Please check that the battery is fully charged and take a spare orange whistle in case mist rolls across the valley.

Third, our main acoustic-sensor installation has been relocated. We planned to mount microphones along Pine Creek, yet snowmelt has made that bank slippery. Instead, teams will install sensors in Cedar Gorge, where the footbridge is dry and stable.

Fourth, at three-thirty back at the Tech Hub, ecologist Dr. Mansurov will host a data-mapping clinic. Originally it was limited to engineering students in Lab Two, but due to high interest we''ve moved it to the auditorium, which seats eighty participants comfortably.

Finally, remember to upload your field photos before six in the evening, and return all waterproof tablets to the charging trolley in the lobby. Hot soup and freshly baked bread will be served in the cafeteria once every team checks back in safely from the trails.', NULL, 'Dr. Mansurov''s afternoon data-mapping clinic will take place in the ______. (ONE WORD AND/OR A NUMBER)', NULL, 'auditorium', 'Due to high interest, the clinic moved from Lab Two to the auditorium.', 'easy', 'ml-l-06-p2', 'Mountain Reserve Citizen-Science Weekend Briefing', NULL),
('f1200000-0000-4000-8000-0000000000bd'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to our annual Mountain Reserve Citizen-Science Weekend, co-hosted with the Valley Tech Hub. Before we head up the trail, let''s go through a few key logistical updates.

First, the morning departure time has changed slightly. We originally listed eight-thirty on the website, but the valley fog is slow to lift, so our minibus convoy will leave at nine o''clock sharp from the visitor center.

Second, each survey team needs to collect a waterproof tablet from the equipment table so you can log bird sightings and stream temperatures offline. Please check that the battery is fully charged and take a spare orange whistle in case mist rolls across the valley.

Third, our main acoustic-sensor installation has been relocated. We planned to mount microphones along Pine Creek, yet snowmelt has made that bank slippery. Instead, teams will install sensors in Cedar Gorge, where the footbridge is dry and stable.

Fourth, at three-thirty back at the Tech Hub, ecologist Dr. Mansurov will host a data-mapping clinic. Originally it was limited to engineering students in Lab Two, but due to high interest we''ve moved it to the auditorium, which seats eighty participants comfortably.

Finally, remember to upload your field photos before six in the evening, and return all waterproof tablets to the charging trolley in the lobby. Hot soup and freshly baked bread will be served in the cafeteria once every team checks back in safely from the trails.', NULL, 'The auditorium can accommodate up to ______ participants. (ONE WORD AND/OR A NUMBER)', NULL, 'eighty', 'The auditorium seats eighty participants comfortably.', 'easy', 'ml-l-06-p2', 'Mountain Reserve Citizen-Science Weekend Briefing', NULL),
('f1200000-0000-4000-8000-0000000000be'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Before we moved our three-person team into the Tech Hub, we were working out of noisy cafés and spending half our week chasing reliable internet. Here, having gigabit fibre and soundproof call booths already included in one monthly fee lets us focus entirely on shipping our software. Honestly, the predictable infrastructure alone is worth every penny.

Speaker 2: I appreciate the modern glass offices, yet I feel the hub''s networking events have lost their spark. Every Friday mixer seems to attract the exact same dozen founders pitching the same ideas, while local manufacturers and hospital buyers rarely show up. Without potential customers in the room, those evenings start feeling like an echo chamber.

Speaker 3: What surprised me most wasn''t the office space—it was the hardware prototyping workshop downstairs. Access to industrial 3D printers and laser cutters saved our agritech startup at least fifteen thousand dollars in upfront machinery costs. We tested four sensor casings in two weeks instead of waiting months for an overseas factory.

Speaker 4: The hub is fantastic if you''re building software during standard nine-to-five hours, but our small robotics team often tests late into the evening. After eight o''clock, the heating shuts off automatically and the security turnstile locks out delivery couriers, which makes overnight sprints pretty uncomfortable in winter. If management wants hardware startups to thrive here, they really need to offer twenty-four-hour climate control and a simple keypad entry for late-shift deliveries.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Shared fabrication tools dramatically reduced early hardware expenses.
B. Networking events lack diverse industry buyers and clients.
C. Reliable internet and private booths let teams concentrate on work.
D. Evening building restrictions make late-night work difficult.
E. Mentorship sessions are too short for complex legal questions.
F. Parking fees around the hub discourage daily commuting.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 1 highlights gigabit fibre and soundproof call booths allowing the team to focus on shipping software.', 'medium', 'ml-l-06-p3', 'Startup Founders'' Views on the Regional Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000bf'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Before we moved our three-person team into the Tech Hub, we were working out of noisy cafés and spending half our week chasing reliable internet. Here, having gigabit fibre and soundproof call booths already included in one monthly fee lets us focus entirely on shipping our software. Honestly, the predictable infrastructure alone is worth every penny.

Speaker 2: I appreciate the modern glass offices, yet I feel the hub''s networking events have lost their spark. Every Friday mixer seems to attract the exact same dozen founders pitching the same ideas, while local manufacturers and hospital buyers rarely show up. Without potential customers in the room, those evenings start feeling like an echo chamber.

Speaker 3: What surprised me most wasn''t the office space—it was the hardware prototyping workshop downstairs. Access to industrial 3D printers and laser cutters saved our agritech startup at least fifteen thousand dollars in upfront machinery costs. We tested four sensor casings in two weeks instead of waiting months for an overseas factory.

Speaker 4: The hub is fantastic if you''re building software during standard nine-to-five hours, but our small robotics team often tests late into the evening. After eight o''clock, the heating shuts off automatically and the security turnstile locks out delivery couriers, which makes overnight sprints pretty uncomfortable in winter. If management wants hardware startups to thrive here, they really need to offer twenty-four-hour climate control and a simple keypad entry for late-shift deliveries.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Shared fabrication tools dramatically reduced early hardware expenses.
B. Networking events lack diverse industry buyers and clients.
C. Reliable internet and private booths let teams concentrate on work.
D. Evening building restrictions make late-night work difficult.
E. Mentorship sessions are too short for complex legal questions.
F. Parking fees around the hub discourage daily commuting.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 2 says Friday mixers attract the same founders without local manufacturers or buyers.', 'medium', 'ml-l-06-p3', 'Startup Founders'' Views on the Regional Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000c0'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Before we moved our three-person team into the Tech Hub, we were working out of noisy cafés and spending half our week chasing reliable internet. Here, having gigabit fibre and soundproof call booths already included in one monthly fee lets us focus entirely on shipping our software. Honestly, the predictable infrastructure alone is worth every penny.

Speaker 2: I appreciate the modern glass offices, yet I feel the hub''s networking events have lost their spark. Every Friday mixer seems to attract the exact same dozen founders pitching the same ideas, while local manufacturers and hospital buyers rarely show up. Without potential customers in the room, those evenings start feeling like an echo chamber.

Speaker 3: What surprised me most wasn''t the office space—it was the hardware prototyping workshop downstairs. Access to industrial 3D printers and laser cutters saved our agritech startup at least fifteen thousand dollars in upfront machinery costs. We tested four sensor casings in two weeks instead of waiting months for an overseas factory.

Speaker 4: The hub is fantastic if you''re building software during standard nine-to-five hours, but our small robotics team often tests late into the evening. After eight o''clock, the heating shuts off automatically and the security turnstile locks out delivery couriers, which makes overnight sprints pretty uncomfortable in winter. If management wants hardware startups to thrive here, they really need to offer twenty-four-hour climate control and a simple keypad entry for late-shift deliveries.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Shared fabrication tools dramatically reduced early hardware expenses.
B. Networking events lack diverse industry buyers and clients.
C. Reliable internet and private booths let teams concentrate on work.
D. Evening building restrictions make late-night work difficult.
E. Mentorship sessions are too short for complex legal questions.
F. Parking fees around the hub discourage daily commuting.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 3 explains that shared 3D printers and laser cutters saved at least $15,000 in machinery costs.', 'medium', 'ml-l-06-p3', 'Startup Founders'' Views on the Regional Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000c1'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Before we moved our three-person team into the Tech Hub, we were working out of noisy cafés and spending half our week chasing reliable internet. Here, having gigabit fibre and soundproof call booths already included in one monthly fee lets us focus entirely on shipping our software. Honestly, the predictable infrastructure alone is worth every penny.

Speaker 2: I appreciate the modern glass offices, yet I feel the hub''s networking events have lost their spark. Every Friday mixer seems to attract the exact same dozen founders pitching the same ideas, while local manufacturers and hospital buyers rarely show up. Without potential customers in the room, those evenings start feeling like an echo chamber.

Speaker 3: What surprised me most wasn''t the office space—it was the hardware prototyping workshop downstairs. Access to industrial 3D printers and laser cutters saved our agritech startup at least fifteen thousand dollars in upfront machinery costs. We tested four sensor casings in two weeks instead of waiting months for an overseas factory.

Speaker 4: The hub is fantastic if you''re building software during standard nine-to-five hours, but our small robotics team often tests late into the evening. After eight o''clock, the heating shuts off automatically and the security turnstile locks out delivery couriers, which makes overnight sprints pretty uncomfortable in winter. If management wants hardware startups to thrive here, they really need to offer twenty-four-hour climate control and a simple keypad entry for late-shift deliveries.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Shared fabrication tools dramatically reduced early hardware expenses.
B. Networking events lack diverse industry buyers and clients.
C. Reliable internet and private booths let teams concentrate on work.
D. Evening building restrictions make late-night work difficult.
E. Mentorship sessions are too short for complex legal questions.
F. Parking fees around the hub discourage daily commuting.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 4 notes that heating shuts off and turnstiles lock out couriers after eight o''clock.', 'medium', 'ml-l-06-p3', 'Startup Founders'' Views on the Regional Tech Hub', NULL),
('f1200000-0000-4000-8000-0000000000c2'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Alpine Reserve Base Camp! Before you set off with your survey gear, let''s walk through the site map so everyone knows where each facility sits.

You arrive through the Valley Road Gate at the bottom center of the map, with the Ranger Check-In Hut directly in front of you. To your left in the bottom-left corner is the Trailhead Café, and straight ahead lies the open Stone Courtyard.

If you arrived by electric bike or need emergency gear, turn immediately right inside the Valley Road Gate. In the bottom-right corner sits the E-Bike Charging Canopy, equipped with four fast-charging posts.

Now, head back to the Stone Courtyard and take the West Path on your left. Directly above the Trailhead Café in the middle-left building is the Gear Rental Barn, where trekking poles and waterproof tablets are stored. Continue straight north along the West Path into the top-left corner, and you''ll reach the Weather Monitoring Station, marked by its tall wind mast.

Returning to the middle of the camp, directly north of the Stone Courtyard in the very center stands the Tech Hub Field Lab, where researchers analyse satellite imagery. Directly behind the Field Lab along the top-center edge is the Panoramic Viewing Deck overlooking the gorge.

Finally, cross over to the East Path on your right. In the middle-right building, directly opposite the Gear Rental Barn, is the Mountain Rescue Clinic. And if you continue up into the top-right corner near the pine forest, you''ll find the Timber Lecture Lodge, where Dr. Mansurov''s workshops are held.', NULL, 'Where is the E-Bike Charging Canopy located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning right inside the Valley Road Gate into the bottom-right corner leads to Zone G.', 'medium', 'ml-l-06-p4', 'Alpine Reserve Base Camp & Tech Hub Campus Map', '{"title":"Alpine Reserve Base Camp — Site Map","entrance":"Valley Road Gate (Bottom Center)","landmarks":["Ranger Check-In Hut (just inside Valley Road Gate)","Stone Courtyard (center-bottom)","Trailhead Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the West Path"},{"label":"B","position":"top-center","hint":"North ridge edge behind the central building"},{"label":"C","position":"top-right","hint":"North-east corner near the pine forest"},{"label":"D","position":"middle-left","hint":"West Path, directly above the Trailhead Café"},{"label":"E","position":"center","hint":"Central building directly north of Stone Courtyard"},{"label":"F","position":"middle-right","hint":"East Path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Valley Road Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000c3'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Alpine Reserve Base Camp! Before you set off with your survey gear, let''s walk through the site map so everyone knows where each facility sits.

You arrive through the Valley Road Gate at the bottom center of the map, with the Ranger Check-In Hut directly in front of you. To your left in the bottom-left corner is the Trailhead Café, and straight ahead lies the open Stone Courtyard.

If you arrived by electric bike or need emergency gear, turn immediately right inside the Valley Road Gate. In the bottom-right corner sits the E-Bike Charging Canopy, equipped with four fast-charging posts.

Now, head back to the Stone Courtyard and take the West Path on your left. Directly above the Trailhead Café in the middle-left building is the Gear Rental Barn, where trekking poles and waterproof tablets are stored. Continue straight north along the West Path into the top-left corner, and you''ll reach the Weather Monitoring Station, marked by its tall wind mast.

Returning to the middle of the camp, directly north of the Stone Courtyard in the very center stands the Tech Hub Field Lab, where researchers analyse satellite imagery. Directly behind the Field Lab along the top-center edge is the Panoramic Viewing Deck overlooking the gorge.

Finally, cross over to the East Path on your right. In the middle-right building, directly opposite the Gear Rental Barn, is the Mountain Rescue Clinic. And if you continue up into the top-right corner near the pine forest, you''ll find the Timber Lecture Lodge, where Dr. Mansurov''s workshops are held.', NULL, 'Which zone represents the Gear Rental Barn?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Directly above the Trailhead Café in the middle-left building is Zone D.', 'medium', 'ml-l-06-p4', 'Alpine Reserve Base Camp & Tech Hub Campus Map', '{"title":"Alpine Reserve Base Camp — Site Map","entrance":"Valley Road Gate (Bottom Center)","landmarks":["Ranger Check-In Hut (just inside Valley Road Gate)","Stone Courtyard (center-bottom)","Trailhead Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the West Path"},{"label":"B","position":"top-center","hint":"North ridge edge behind the central building"},{"label":"C","position":"top-right","hint":"North-east corner near the pine forest"},{"label":"D","position":"middle-left","hint":"West Path, directly above the Trailhead Café"},{"label":"E","position":"center","hint":"Central building directly north of Stone Courtyard"},{"label":"F","position":"middle-right","hint":"East Path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Valley Road Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000c4'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Alpine Reserve Base Camp! Before you set off with your survey gear, let''s walk through the site map so everyone knows where each facility sits.

You arrive through the Valley Road Gate at the bottom center of the map, with the Ranger Check-In Hut directly in front of you. To your left in the bottom-left corner is the Trailhead Café, and straight ahead lies the open Stone Courtyard.

If you arrived by electric bike or need emergency gear, turn immediately right inside the Valley Road Gate. In the bottom-right corner sits the E-Bike Charging Canopy, equipped with four fast-charging posts.

Now, head back to the Stone Courtyard and take the West Path on your left. Directly above the Trailhead Café in the middle-left building is the Gear Rental Barn, where trekking poles and waterproof tablets are stored. Continue straight north along the West Path into the top-left corner, and you''ll reach the Weather Monitoring Station, marked by its tall wind mast.

Returning to the middle of the camp, directly north of the Stone Courtyard in the very center stands the Tech Hub Field Lab, where researchers analyse satellite imagery. Directly behind the Field Lab along the top-center edge is the Panoramic Viewing Deck overlooking the gorge.

Finally, cross over to the East Path on your right. In the middle-right building, directly opposite the Gear Rental Barn, is the Mountain Rescue Clinic. And if you continue up into the top-right corner near the pine forest, you''ll find the Timber Lecture Lodge, where Dr. Mansurov''s workshops are held.', NULL, 'Where is the Weather Monitoring Station situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing north along the West Path into the top-left corner leads to Zone A.', 'medium', 'ml-l-06-p4', 'Alpine Reserve Base Camp & Tech Hub Campus Map', '{"title":"Alpine Reserve Base Camp — Site Map","entrance":"Valley Road Gate (Bottom Center)","landmarks":["Ranger Check-In Hut (just inside Valley Road Gate)","Stone Courtyard (center-bottom)","Trailhead Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the West Path"},{"label":"B","position":"top-center","hint":"North ridge edge behind the central building"},{"label":"C","position":"top-right","hint":"North-east corner near the pine forest"},{"label":"D","position":"middle-left","hint":"West Path, directly above the Trailhead Café"},{"label":"E","position":"center","hint":"Central building directly north of Stone Courtyard"},{"label":"F","position":"middle-right","hint":"East Path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Valley Road Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000c5'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Alpine Reserve Base Camp! Before you set off with your survey gear, let''s walk through the site map so everyone knows where each facility sits.

You arrive through the Valley Road Gate at the bottom center of the map, with the Ranger Check-In Hut directly in front of you. To your left in the bottom-left corner is the Trailhead Café, and straight ahead lies the open Stone Courtyard.

If you arrived by electric bike or need emergency gear, turn immediately right inside the Valley Road Gate. In the bottom-right corner sits the E-Bike Charging Canopy, equipped with four fast-charging posts.

Now, head back to the Stone Courtyard and take the West Path on your left. Directly above the Trailhead Café in the middle-left building is the Gear Rental Barn, where trekking poles and waterproof tablets are stored. Continue straight north along the West Path into the top-left corner, and you''ll reach the Weather Monitoring Station, marked by its tall wind mast.

Returning to the middle of the camp, directly north of the Stone Courtyard in the very center stands the Tech Hub Field Lab, where researchers analyse satellite imagery. Directly behind the Field Lab along the top-center edge is the Panoramic Viewing Deck overlooking the gorge.

Finally, cross over to the East Path on your right. In the middle-right building, directly opposite the Gear Rental Barn, is the Mountain Rescue Clinic. And if you continue up into the top-right corner near the pine forest, you''ll find the Timber Lecture Lodge, where Dr. Mansurov''s workshops are held.', NULL, 'Which zone is the Tech Hub Field Lab?', '["A","B","C","D","E","F","G"]'::jsonb, 'E', 'Directly north of the Stone Courtyard in the very center is Zone E.', 'medium', 'ml-l-06-p4', 'Alpine Reserve Base Camp & Tech Hub Campus Map', '{"title":"Alpine Reserve Base Camp — Site Map","entrance":"Valley Road Gate (Bottom Center)","landmarks":["Ranger Check-In Hut (just inside Valley Road Gate)","Stone Courtyard (center-bottom)","Trailhead Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the West Path"},{"label":"B","position":"top-center","hint":"North ridge edge behind the central building"},{"label":"C","position":"top-right","hint":"North-east corner near the pine forest"},{"label":"D","position":"middle-left","hint":"West Path, directly above the Trailhead Café"},{"label":"E","position":"center","hint":"Central building directly north of Stone Courtyard"},{"label":"F","position":"middle-right","hint":"East Path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Valley Road Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000c6'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Alpine Reserve Base Camp! Before you set off with your survey gear, let''s walk through the site map so everyone knows where each facility sits.

You arrive through the Valley Road Gate at the bottom center of the map, with the Ranger Check-In Hut directly in front of you. To your left in the bottom-left corner is the Trailhead Café, and straight ahead lies the open Stone Courtyard.

If you arrived by electric bike or need emergency gear, turn immediately right inside the Valley Road Gate. In the bottom-right corner sits the E-Bike Charging Canopy, equipped with four fast-charging posts.

Now, head back to the Stone Courtyard and take the West Path on your left. Directly above the Trailhead Café in the middle-left building is the Gear Rental Barn, where trekking poles and waterproof tablets are stored. Continue straight north along the West Path into the top-left corner, and you''ll reach the Weather Monitoring Station, marked by its tall wind mast.

Returning to the middle of the camp, directly north of the Stone Courtyard in the very center stands the Tech Hub Field Lab, where researchers analyse satellite imagery. Directly behind the Field Lab along the top-center edge is the Panoramic Viewing Deck overlooking the gorge.

Finally, cross over to the East Path on your right. In the middle-right building, directly opposite the Gear Rental Barn, is the Mountain Rescue Clinic. And if you continue up into the top-right corner near the pine forest, you''ll find the Timber Lecture Lodge, where Dr. Mansurov''s workshops are held.', NULL, 'Where can visitors find the Mountain Rescue Clinic?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right building on the East Path, opposite the Gear Rental Barn, is Zone F.', 'medium', 'ml-l-06-p4', 'Alpine Reserve Base Camp & Tech Hub Campus Map', '{"title":"Alpine Reserve Base Camp — Site Map","entrance":"Valley Road Gate (Bottom Center)","landmarks":["Ranger Check-In Hut (just inside Valley Road Gate)","Stone Courtyard (center-bottom)","Trailhead Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the West Path"},{"label":"B","position":"top-center","hint":"North ridge edge behind the central building"},{"label":"C","position":"top-right","hint":"North-east corner near the pine forest"},{"label":"D","position":"middle-left","hint":"West Path, directly above the Trailhead Café"},{"label":"E","position":"center","hint":"Central building directly north of Stone Courtyard"},{"label":"F","position":"middle-right","hint":"East Path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Valley Road Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000c7'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Engineer: Farhod, we''ve run into a battery snag with the remote weather sensors we mounted near the glacier last month.
Farhod: Don''t tell me the solar panels got buried under early snow?
Engineer: Actually, the panels are clear, but sub-zero nights are draining the standard lithium cells twice as fast as lab tests predicted. Half the nodes went offline before sunrise yesterday.
Farhod: Let''s swap them for cold-rated batteries wrapped in foam insulation sleeves, and set the sensors to transmit data every two hours instead of every fifteen minutes. That should stretch charge life through January without losing any critical temperature trends across the glacier ridge.

Extract 2
Ranger: Thanks for meeting, Malika. Visitor numbers to the alpine lakes jumped thirty percent this summer, and the gravel shoreline is starting to erode.
Malika: That''s tough—we don''t want to ban hikers, yet hundreds of boots trampling the bank every weekend wash mud straight into fish spawning beds.
Ranger: What if we build a raised timber walkway along the wettest fifty metres and install low rope barriers on either side?
Malika: That works well: hikers still get the lake view, while the shoreline grasses can recover undisturbed, and we can post a trail map showing why the barriers are there to protect young trout.

Extract 3
Mentor: So, Anvar, your team''s wildlife-camera app won second prize at the hackathon! Are you planning to launch it for rangers next month?
Anvar: Not quite yet. Right now our image model identifies snow leopards accurately in bright daylight, yet it struggles with blurry night-vision frames and often mistakes mountain goats for wolves when mist drifts past the lens.
Mentor: Wise to hold back. Gather another thousand tagged night-time images from the reserve''s archive and retrain the classifier before rolling it out in the field, because rangers need dependable alerts rather than false alarms during winter patrols, and we can run a shadow test next month.', NULL, 'Extract 1: Why did half of the weather sensors go offline before sunrise?', '["Snow covered the solar panels.","Freezing temperatures drained the batteries rapidly.","Wild animals chewed through the cables.","The wireless transmitter lost signal."]'::jsonb, 'Freezing temperatures drained the batteries rapidly.', 'The engineer explains that sub-zero nights are draining the standard lithium cells twice as fast as predicted.', 'medium', 'ml-l-06-p5', 'Conversations on Alpine Conservation & Sensor Networks', NULL),
('f1200000-0000-4000-8000-0000000000c8'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Engineer: Farhod, we''ve run into a battery snag with the remote weather sensors we mounted near the glacier last month.
Farhod: Don''t tell me the solar panels got buried under early snow?
Engineer: Actually, the panels are clear, but sub-zero nights are draining the standard lithium cells twice as fast as lab tests predicted. Half the nodes went offline before sunrise yesterday.
Farhod: Let''s swap them for cold-rated batteries wrapped in foam insulation sleeves, and set the sensors to transmit data every two hours instead of every fifteen minutes. That should stretch charge life through January without losing any critical temperature trends across the glacier ridge.

Extract 2
Ranger: Thanks for meeting, Malika. Visitor numbers to the alpine lakes jumped thirty percent this summer, and the gravel shoreline is starting to erode.
Malika: That''s tough—we don''t want to ban hikers, yet hundreds of boots trampling the bank every weekend wash mud straight into fish spawning beds.
Ranger: What if we build a raised timber walkway along the wettest fifty metres and install low rope barriers on either side?
Malika: That works well: hikers still get the lake view, while the shoreline grasses can recover undisturbed, and we can post a trail map showing why the barriers are there to protect young trout.

Extract 3
Mentor: So, Anvar, your team''s wildlife-camera app won second prize at the hackathon! Are you planning to launch it for rangers next month?
Anvar: Not quite yet. Right now our image model identifies snow leopards accurately in bright daylight, yet it struggles with blurry night-vision frames and often mistakes mountain goats for wolves when mist drifts past the lens.
Mentor: Wise to hold back. Gather another thousand tagged night-time images from the reserve''s archive and retrain the classifier before rolling it out in the field, because rangers need dependable alerts rather than false alarms during winter patrols, and we can run a shadow test next month.', NULL, 'Extract 1: Besides insulating cold-rated batteries, what will the speakers change?', '["Move the sensors to a lower altitude","Install larger wind turbines","Reduce how often the sensors send data","Collect data manually once a week"]'::jsonb, 'Reduce how often the sensors send data', 'Farhod suggests setting sensors to transmit every two hours instead of every fifteen minutes.', 'medium', 'ml-l-06-p5', 'Conversations on Alpine Conservation & Sensor Networks', NULL),
('f1200000-0000-4000-8000-0000000000c9'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Engineer: Farhod, we''ve run into a battery snag with the remote weather sensors we mounted near the glacier last month.
Farhod: Don''t tell me the solar panels got buried under early snow?
Engineer: Actually, the panels are clear, but sub-zero nights are draining the standard lithium cells twice as fast as lab tests predicted. Half the nodes went offline before sunrise yesterday.
Farhod: Let''s swap them for cold-rated batteries wrapped in foam insulation sleeves, and set the sensors to transmit data every two hours instead of every fifteen minutes. That should stretch charge life through January without losing any critical temperature trends across the glacier ridge.

Extract 2
Ranger: Thanks for meeting, Malika. Visitor numbers to the alpine lakes jumped thirty percent this summer, and the gravel shoreline is starting to erode.
Malika: That''s tough—we don''t want to ban hikers, yet hundreds of boots trampling the bank every weekend wash mud straight into fish spawning beds.
Ranger: What if we build a raised timber walkway along the wettest fifty metres and install low rope barriers on either side?
Malika: That works well: hikers still get the lake view, while the shoreline grasses can recover undisturbed, and we can post a trail map showing why the barriers are there to protect young trout.

Extract 3
Mentor: So, Anvar, your team''s wildlife-camera app won second prize at the hackathon! Are you planning to launch it for rangers next month?
Anvar: Not quite yet. Right now our image model identifies snow leopards accurately in bright daylight, yet it struggles with blurry night-vision frames and often mistakes mountain goats for wolves when mist drifts past the lens.
Mentor: Wise to hold back. Gather another thousand tagged night-time images from the reserve''s archive and retrain the classifier before rolling it out in the field, because rangers need dependable alerts rather than false alarms during winter patrols, and we can run a shadow test next month.', NULL, 'Extract 2: What problem has increased tourism caused at the alpine lakes?', '["Litter has blocked the outlet stream.","Trampled banks are washing mud into fish habitats.","Campers have cut down young pine trees.","Boats are disturbing nesting waterbirds."]'::jsonb, 'Trampled banks are washing mud into fish habitats.', 'Malika notes hundreds of boots trampling the bank wash mud straight into fish spawning beds.', 'medium', 'ml-l-06-p5', 'Conversations on Alpine Conservation & Sensor Networks', NULL),
('f1200000-0000-4000-8000-0000000000ca'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Engineer: Farhod, we''ve run into a battery snag with the remote weather sensors we mounted near the glacier last month.
Farhod: Don''t tell me the solar panels got buried under early snow?
Engineer: Actually, the panels are clear, but sub-zero nights are draining the standard lithium cells twice as fast as lab tests predicted. Half the nodes went offline before sunrise yesterday.
Farhod: Let''s swap them for cold-rated batteries wrapped in foam insulation sleeves, and set the sensors to transmit data every two hours instead of every fifteen minutes. That should stretch charge life through January without losing any critical temperature trends across the glacier ridge.

Extract 2
Ranger: Thanks for meeting, Malika. Visitor numbers to the alpine lakes jumped thirty percent this summer, and the gravel shoreline is starting to erode.
Malika: That''s tough—we don''t want to ban hikers, yet hundreds of boots trampling the bank every weekend wash mud straight into fish spawning beds.
Ranger: What if we build a raised timber walkway along the wettest fifty metres and install low rope barriers on either side?
Malika: That works well: hikers still get the lake view, while the shoreline grasses can recover undisturbed, and we can post a trail map showing why the barriers are there to protect young trout.

Extract 3
Mentor: So, Anvar, your team''s wildlife-camera app won second prize at the hackathon! Are you planning to launch it for rangers next month?
Anvar: Not quite yet. Right now our image model identifies snow leopards accurately in bright daylight, yet it struggles with blurry night-vision frames and often mistakes mountain goats for wolves when mist drifts past the lens.
Mentor: Wise to hold back. Gather another thousand tagged night-time images from the reserve''s archive and retrain the classifier before rolling it out in the field, because rangers need dependable alerts rather than false alarms during winter patrols, and we can run a shadow test next month.', NULL, 'Extract 2: How do they plan to protect the shoreline without banning visitors?', '["Charge a higher entry fee on weekends","Add a raised walkway and rope barriers","Close the lake trail until next autumn","Require hikers to join guided groups"]'::jsonb, 'Add a raised walkway and rope barriers', 'The ranger proposes a raised timber walkway along the wettest fifty metres with low rope barriers.', 'medium', 'ml-l-06-p5', 'Conversations on Alpine Conservation & Sensor Networks', NULL),
('f1200000-0000-4000-8000-0000000000cb'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Engineer: Farhod, we''ve run into a battery snag with the remote weather sensors we mounted near the glacier last month.
Farhod: Don''t tell me the solar panels got buried under early snow?
Engineer: Actually, the panels are clear, but sub-zero nights are draining the standard lithium cells twice as fast as lab tests predicted. Half the nodes went offline before sunrise yesterday.
Farhod: Let''s swap them for cold-rated batteries wrapped in foam insulation sleeves, and set the sensors to transmit data every two hours instead of every fifteen minutes. That should stretch charge life through January without losing any critical temperature trends across the glacier ridge.

Extract 2
Ranger: Thanks for meeting, Malika. Visitor numbers to the alpine lakes jumped thirty percent this summer, and the gravel shoreline is starting to erode.
Malika: That''s tough—we don''t want to ban hikers, yet hundreds of boots trampling the bank every weekend wash mud straight into fish spawning beds.
Ranger: What if we build a raised timber walkway along the wettest fifty metres and install low rope barriers on either side?
Malika: That works well: hikers still get the lake view, while the shoreline grasses can recover undisturbed, and we can post a trail map showing why the barriers are there to protect young trout.

Extract 3
Mentor: So, Anvar, your team''s wildlife-camera app won second prize at the hackathon! Are you planning to launch it for rangers next month?
Anvar: Not quite yet. Right now our image model identifies snow leopards accurately in bright daylight, yet it struggles with blurry night-vision frames and often mistakes mountain goats for wolves when mist drifts past the lens.
Mentor: Wise to hold back. Gather another thousand tagged night-time images from the reserve''s archive and retrain the classifier before rolling it out in the field, because rangers need dependable alerts rather than false alarms during winter patrols, and we can run a shadow test next month.', NULL, 'Extract 3: Why is Anvar delaying the release of the wildlife-camera app?', '["The reserve lacks cellular coverage.","Rangers prefer paper sighting logs.","The model misidentifies animals in night footage.","The hackathon rules forbid commercial use."]'::jsonb, 'The model misidentifies animals in night footage.', 'Anvar says it struggles with blurry night-vision frames and mistakes mountain goats for wolves.', 'medium', 'ml-l-06-p5', 'Conversations on Alpine Conservation & Sensor Networks', NULL),
('f1200000-0000-4000-8000-0000000000cc'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Engineer: Farhod, we''ve run into a battery snag with the remote weather sensors we mounted near the glacier last month.
Farhod: Don''t tell me the solar panels got buried under early snow?
Engineer: Actually, the panels are clear, but sub-zero nights are draining the standard lithium cells twice as fast as lab tests predicted. Half the nodes went offline before sunrise yesterday.
Farhod: Let''s swap them for cold-rated batteries wrapped in foam insulation sleeves, and set the sensors to transmit data every two hours instead of every fifteen minutes. That should stretch charge life through January without losing any critical temperature trends across the glacier ridge.

Extract 2
Ranger: Thanks for meeting, Malika. Visitor numbers to the alpine lakes jumped thirty percent this summer, and the gravel shoreline is starting to erode.
Malika: That''s tough—we don''t want to ban hikers, yet hundreds of boots trampling the bank every weekend wash mud straight into fish spawning beds.
Ranger: What if we build a raised timber walkway along the wettest fifty metres and install low rope barriers on either side?
Malika: That works well: hikers still get the lake view, while the shoreline grasses can recover undisturbed, and we can post a trail map showing why the barriers are there to protect young trout.

Extract 3
Mentor: So, Anvar, your team''s wildlife-camera app won second prize at the hackathon! Are you planning to launch it for rangers next month?
Anvar: Not quite yet. Right now our image model identifies snow leopards accurately in bright daylight, yet it struggles with blurry night-vision frames and often mistakes mountain goats for wolves when mist drifts past the lens.
Mentor: Wise to hold back. Gather another thousand tagged night-time images from the reserve''s archive and retrain the classifier before rolling it out in the field, because rangers need dependable alerts rather than false alarms during winter patrols, and we can run a shadow test next month.', NULL, 'Extract 3: What does the mentor advise Anvar to do next?', '["Retrain the model using archived night photos","Upgrade the reserve''s trail cameras","Focus only on daytime bird species","Hire a professional software firm"]'::jsonb, 'Retrain the model using archived night photos', 'The mentor advises gathering another thousand tagged night-time images from the archive to retrain the classifier.', 'medium', 'ml-l-06-p5', 'Conversations on Alpine Conservation & Sensor Networks', NULL),
('f1200000-0000-4000-8000-0000000000cd'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are examining how modern conservation technology is transforming wildlife monitoring and trail management in high-altitude mountain reserves.

Historically, studying elusive alpine species such as snow leopards or ibex required months of arduous fieldwork. Biologists had to hike steep ridges in harsh weather, checking plaster footprints in mud or setting up heavy film cameras that could hold only thirty-six exposures before needing a manual roll change. Because rugged terrain limited where researchers could travel, vast valleys remained ecological blind spots for decades.

Over the past fifteen years, rugged digital camera traps and acoustic recorders have dramatically widened that observational window. Motion-triggered infrared cameras can now sit strapped to a boulder for six months, silently capturing thousands of images without disturbing shy predators. Paired with solar-powered acoustic sensors, these networks also record bird calls and detect illegal chainsaw noise or gunfire across remote canyons in real time.

However, collecting millions of images creates a new bottleneck: human fatigue. Reviewing tens of thousands of photographs triggered by swaying grass or passing clouds used to consume months of graduate-student labour. Here, machine-learning software developed at regional tech hubs has proven transformative. Automated classifiers filter out empty frames in seconds, flagging only verified animal sightings for biologists to inspect.

Beyond wildlife tracking, satellite imagery and drone mapping help park managers protect fragile alpine meadows from erosion. By comparing high-resolution elevation models year after year, rangers can spot where spring snowmelt is carving deep gullies across popular footpaths and reroute hikers onto durable bedrock before permanent damage occurs.

Yet technology is never a standalone cure. Remote sensors still fail in blizzards, and algorithms trained in one mountain range often stumble when deployed in another with different vegetation or lighting. Most importantly, conservationists emphasize that local shepherds and mountain villagers remain indispensable partners. Combining satellite alerts with indigenous knowledge of seasonal grazing routes produces far better outcomes than software alone—proving that the smartest reserve blends high-tech sensors with human stewardship. When engineers at valley tech hubs sit down beside park rangers, village elders, and university ecologists to co-design field tools, conservation becomes both scientifically rigorous and culturally grounded. Ultimately, protecting fragile alpine ecosystems demands not only sharper algorithms and sturdier batteries, but also sustained trust between the laboratories that build the instruments and the communities who call the mountains home, ensuring technology serves both nature and local livelihoods for decades to come.', NULL, 'Early researchers tracked alpine animals by inspecting plaster ______ left in mud. (ONE WORD ONLY)', NULL, 'footprints', 'The lecture mentions biologists checked plaster footprints in mud.', 'hard', 'ml-l-06-p6', 'Lecture: Conservation Technology in High-Altitude Reserves', NULL),
('f1200000-0000-4000-8000-0000000000ce'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are examining how modern conservation technology is transforming wildlife monitoring and trail management in high-altitude mountain reserves.

Historically, studying elusive alpine species such as snow leopards or ibex required months of arduous fieldwork. Biologists had to hike steep ridges in harsh weather, checking plaster footprints in mud or setting up heavy film cameras that could hold only thirty-six exposures before needing a manual roll change. Because rugged terrain limited where researchers could travel, vast valleys remained ecological blind spots for decades.

Over the past fifteen years, rugged digital camera traps and acoustic recorders have dramatically widened that observational window. Motion-triggered infrared cameras can now sit strapped to a boulder for six months, silently capturing thousands of images without disturbing shy predators. Paired with solar-powered acoustic sensors, these networks also record bird calls and detect illegal chainsaw noise or gunfire across remote canyons in real time.

However, collecting millions of images creates a new bottleneck: human fatigue. Reviewing tens of thousands of photographs triggered by swaying grass or passing clouds used to consume months of graduate-student labour. Here, machine-learning software developed at regional tech hubs has proven transformative. Automated classifiers filter out empty frames in seconds, flagging only verified animal sightings for biologists to inspect.

Beyond wildlife tracking, satellite imagery and drone mapping help park managers protect fragile alpine meadows from erosion. By comparing high-resolution elevation models year after year, rangers can spot where spring snowmelt is carving deep gullies across popular footpaths and reroute hikers onto durable bedrock before permanent damage occurs.

Yet technology is never a standalone cure. Remote sensors still fail in blizzards, and algorithms trained in one mountain range often stumble when deployed in another with different vegetation or lighting. Most importantly, conservationists emphasize that local shepherds and mountain villagers remain indispensable partners. Combining satellite alerts with indigenous knowledge of seasonal grazing routes produces far better outcomes than software alone—proving that the smartest reserve blends high-tech sensors with human stewardship. When engineers at valley tech hubs sit down beside park rangers, village elders, and university ecologists to co-design field tools, conservation becomes both scientifically rigorous and culturally grounded. Ultimately, protecting fragile alpine ecosystems demands not only sharper algorithms and sturdier batteries, but also sustained trust between the laboratories that build the instruments and the communities who call the mountains home, ensuring technology serves both nature and local livelihoods for decades to come.', NULL, 'Modern infrared cameras can remain attached to a ______ for months without disturbing wildlife. (ONE WORD ONLY)', NULL, 'boulder', 'Motion-triggered infrared cameras sit strapped to a boulder for six months.', 'hard', 'ml-l-06-p6', 'Lecture: Conservation Technology in High-Altitude Reserves', NULL),
('f1200000-0000-4000-8000-0000000000cf'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are examining how modern conservation technology is transforming wildlife monitoring and trail management in high-altitude mountain reserves.

Historically, studying elusive alpine species such as snow leopards or ibex required months of arduous fieldwork. Biologists had to hike steep ridges in harsh weather, checking plaster footprints in mud or setting up heavy film cameras that could hold only thirty-six exposures before needing a manual roll change. Because rugged terrain limited where researchers could travel, vast valleys remained ecological blind spots for decades.

Over the past fifteen years, rugged digital camera traps and acoustic recorders have dramatically widened that observational window. Motion-triggered infrared cameras can now sit strapped to a boulder for six months, silently capturing thousands of images without disturbing shy predators. Paired with solar-powered acoustic sensors, these networks also record bird calls and detect illegal chainsaw noise or gunfire across remote canyons in real time.

However, collecting millions of images creates a new bottleneck: human fatigue. Reviewing tens of thousands of photographs triggered by swaying grass or passing clouds used to consume months of graduate-student labour. Here, machine-learning software developed at regional tech hubs has proven transformative. Automated classifiers filter out empty frames in seconds, flagging only verified animal sightings for biologists to inspect.

Beyond wildlife tracking, satellite imagery and drone mapping help park managers protect fragile alpine meadows from erosion. By comparing high-resolution elevation models year after year, rangers can spot where spring snowmelt is carving deep gullies across popular footpaths and reroute hikers onto durable bedrock before permanent damage occurs.

Yet technology is never a standalone cure. Remote sensors still fail in blizzards, and algorithms trained in one mountain range often stumble when deployed in another with different vegetation or lighting. Most importantly, conservationists emphasize that local shepherds and mountain villagers remain indispensable partners. Combining satellite alerts with indigenous knowledge of seasonal grazing routes produces far better outcomes than software alone—proving that the smartest reserve blends high-tech sensors with human stewardship. When engineers at valley tech hubs sit down beside park rangers, village elders, and university ecologists to co-design field tools, conservation becomes both scientifically rigorous and culturally grounded. Ultimately, protecting fragile alpine ecosystems demands not only sharper algorithms and sturdier batteries, but also sustained trust between the laboratories that build the instruments and the communities who call the mountains home, ensuring technology serves both nature and local livelihoods for decades to come.', NULL, 'Solar acoustic sensors help rangers detect bird songs as well as illegal ______. (ONE WORD ONLY)', NULL, 'gunfire', 'Sensors record bird calls and detect illegal chainsaw noise or gunfire.', 'hard', 'ml-l-06-p6', 'Lecture: Conservation Technology in High-Altitude Reserves', NULL),
('f1200000-0000-4000-8000-0000000000d0'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are examining how modern conservation technology is transforming wildlife monitoring and trail management in high-altitude mountain reserves.

Historically, studying elusive alpine species such as snow leopards or ibex required months of arduous fieldwork. Biologists had to hike steep ridges in harsh weather, checking plaster footprints in mud or setting up heavy film cameras that could hold only thirty-six exposures before needing a manual roll change. Because rugged terrain limited where researchers could travel, vast valleys remained ecological blind spots for decades.

Over the past fifteen years, rugged digital camera traps and acoustic recorders have dramatically widened that observational window. Motion-triggered infrared cameras can now sit strapped to a boulder for six months, silently capturing thousands of images without disturbing shy predators. Paired with solar-powered acoustic sensors, these networks also record bird calls and detect illegal chainsaw noise or gunfire across remote canyons in real time.

However, collecting millions of images creates a new bottleneck: human fatigue. Reviewing tens of thousands of photographs triggered by swaying grass or passing clouds used to consume months of graduate-student labour. Here, machine-learning software developed at regional tech hubs has proven transformative. Automated classifiers filter out empty frames in seconds, flagging only verified animal sightings for biologists to inspect.

Beyond wildlife tracking, satellite imagery and drone mapping help park managers protect fragile alpine meadows from erosion. By comparing high-resolution elevation models year after year, rangers can spot where spring snowmelt is carving deep gullies across popular footpaths and reroute hikers onto durable bedrock before permanent damage occurs.

Yet technology is never a standalone cure. Remote sensors still fail in blizzards, and algorithms trained in one mountain range often stumble when deployed in another with different vegetation or lighting. Most importantly, conservationists emphasize that local shepherds and mountain villagers remain indispensable partners. Combining satellite alerts with indigenous knowledge of seasonal grazing routes produces far better outcomes than software alone—proving that the smartest reserve blends high-tech sensors with human stewardship. When engineers at valley tech hubs sit down beside park rangers, village elders, and university ecologists to co-design field tools, conservation becomes both scientifically rigorous and culturally grounded. Ultimately, protecting fragile alpine ecosystems demands not only sharper algorithms and sturdier batteries, but also sustained trust between the laboratories that build the instruments and the communities who call the mountains home, ensuring technology serves both nature and local livelihoods for decades to come.', NULL, 'Automated classifiers save researchers time by removing ______ frames triggered by wind or clouds. (ONE WORD ONLY)', NULL, 'empty', 'Automated classifiers filter out empty frames in seconds.', 'hard', 'ml-l-06-p6', 'Lecture: Conservation Technology in High-Altitude Reserves', NULL),
('f1200000-0000-4000-8000-0000000000d1'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are examining how modern conservation technology is transforming wildlife monitoring and trail management in high-altitude mountain reserves.

Historically, studying elusive alpine species such as snow leopards or ibex required months of arduous fieldwork. Biologists had to hike steep ridges in harsh weather, checking plaster footprints in mud or setting up heavy film cameras that could hold only thirty-six exposures before needing a manual roll change. Because rugged terrain limited where researchers could travel, vast valleys remained ecological blind spots for decades.

Over the past fifteen years, rugged digital camera traps and acoustic recorders have dramatically widened that observational window. Motion-triggered infrared cameras can now sit strapped to a boulder for six months, silently capturing thousands of images without disturbing shy predators. Paired with solar-powered acoustic sensors, these networks also record bird calls and detect illegal chainsaw noise or gunfire across remote canyons in real time.

However, collecting millions of images creates a new bottleneck: human fatigue. Reviewing tens of thousands of photographs triggered by swaying grass or passing clouds used to consume months of graduate-student labour. Here, machine-learning software developed at regional tech hubs has proven transformative. Automated classifiers filter out empty frames in seconds, flagging only verified animal sightings for biologists to inspect.

Beyond wildlife tracking, satellite imagery and drone mapping help park managers protect fragile alpine meadows from erosion. By comparing high-resolution elevation models year after year, rangers can spot where spring snowmelt is carving deep gullies across popular footpaths and reroute hikers onto durable bedrock before permanent damage occurs.

Yet technology is never a standalone cure. Remote sensors still fail in blizzards, and algorithms trained in one mountain range often stumble when deployed in another with different vegetation or lighting. Most importantly, conservationists emphasize that local shepherds and mountain villagers remain indispensable partners. Combining satellite alerts with indigenous knowledge of seasonal grazing routes produces far better outcomes than software alone—proving that the smartest reserve blends high-tech sensors with human stewardship. When engineers at valley tech hubs sit down beside park rangers, village elders, and university ecologists to co-design field tools, conservation becomes both scientifically rigorous and culturally grounded. Ultimately, protecting fragile alpine ecosystems demands not only sharper algorithms and sturdier batteries, but also sustained trust between the laboratories that build the instruments and the communities who call the mountains home, ensuring technology serves both nature and local livelihoods for decades to come.', NULL, 'Comparing elevation models lets rangers spot gullies carved by spring ______. (ONE WORD ONLY)', NULL, 'snowmelt', 'Rangers spot where spring snowmelt is carving deep gullies across footpaths.', 'hard', 'ml-l-06-p6', 'Lecture: Conservation Technology in High-Altitude Reserves', NULL),
('f1200000-0000-4000-8000-0000000000d2'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are examining how modern conservation technology is transforming wildlife monitoring and trail management in high-altitude mountain reserves.

Historically, studying elusive alpine species such as snow leopards or ibex required months of arduous fieldwork. Biologists had to hike steep ridges in harsh weather, checking plaster footprints in mud or setting up heavy film cameras that could hold only thirty-six exposures before needing a manual roll change. Because rugged terrain limited where researchers could travel, vast valleys remained ecological blind spots for decades.

Over the past fifteen years, rugged digital camera traps and acoustic recorders have dramatically widened that observational window. Motion-triggered infrared cameras can now sit strapped to a boulder for six months, silently capturing thousands of images without disturbing shy predators. Paired with solar-powered acoustic sensors, these networks also record bird calls and detect illegal chainsaw noise or gunfire across remote canyons in real time.

However, collecting millions of images creates a new bottleneck: human fatigue. Reviewing tens of thousands of photographs triggered by swaying grass or passing clouds used to consume months of graduate-student labour. Here, machine-learning software developed at regional tech hubs has proven transformative. Automated classifiers filter out empty frames in seconds, flagging only verified animal sightings for biologists to inspect.

Beyond wildlife tracking, satellite imagery and drone mapping help park managers protect fragile alpine meadows from erosion. By comparing high-resolution elevation models year after year, rangers can spot where spring snowmelt is carving deep gullies across popular footpaths and reroute hikers onto durable bedrock before permanent damage occurs.

Yet technology is never a standalone cure. Remote sensors still fail in blizzards, and algorithms trained in one mountain range often stumble when deployed in another with different vegetation or lighting. Most importantly, conservationists emphasize that local shepherds and mountain villagers remain indispensable partners. Combining satellite alerts with indigenous knowledge of seasonal grazing routes produces far better outcomes than software alone—proving that the smartest reserve blends high-tech sensors with human stewardship. When engineers at valley tech hubs sit down beside park rangers, village elders, and university ecologists to co-design field tools, conservation becomes both scientifically rigorous and culturally grounded. Ultimately, protecting fragile alpine ecosystems demands not only sharper algorithms and sturdier batteries, but also sustained trust between the laboratories that build the instruments and the communities who call the mountains home, ensuring technology serves both nature and local livelihoods for decades to come.', NULL, 'Effective mountain conservation pairs sensor alerts with local knowledge of grazing ______. (ONE WORD ONLY)', NULL, 'routes', 'Combining satellite alerts with indigenous knowledge of seasonal grazing routes produces better outcomes.', 'hard', 'ml-l-06-p6', 'Lecture: Conservation Technology in High-Altitude Reserves', NULL)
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
