-- Multilevel Listening Paper 14 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-0000000001c8'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hi, I''d like to join the afternoon kayaking session on the lake, but the chalkboard outside says all single kayaks are booked.
Guide: Let me check our afternoon sheet. Someone in the two-o''clock group just switched to paddleboarding, so a single kayak opened up five minutes ago. If you''ve signed the safety waiver, you can grab a life jacket right now.
Visitor: Awesome, I signed it online this morning.

Extract 2
Man: Excuse me, is this the camp lost-and-found hut? I left my grey fleece jacket near the zip-line platform before lunch.
Woman: We had a grey fleece handed in half an hour ago, though it has a bright orange zipper and a ski pass clipped to the sleeve.
Man: Ah, mine has a black zipper and a compass in the pocket. I''ll go check the picnic benches by the river.

Extract 3
Announcement: Attention arboretum visitors. Because of fallen pine branches along the Ridge Trail after last night''s wind, the upper lookout path is closed until four o''clock for clearing. Guided tree walks are still running along the Lakeside Loop without any interruption.

Extract 4
Woman: Good morning, we''d like to hire two mountain bikes and two helmets for a half-day ride.
Man: Sure thing. Bikes are twelve pounds each for four hours, and helmets are three pounds each. Please leave a twenty-pound refundable deposit at the desk, and return everything before dusk.

Extract 5
Man: Hey Laylo, are we still doing the high-ropes course after lunch?
Woman: To be honest, my knee has been aching since yesterday''s steep descent, so I''d rather take it easy today. Why don''t we stroll through the maple grove in the arboretum instead?
Man: Good idea—let''s head over there at two.

Extract 6
Woman: Adventure Camp reception, how can I help?
Caller: Hello, I booked a family archery slot for Sunday morning at nine-thirty under the name Rustamov. Could we move it to eleven?
Woman: Eleven is fully booked with a school group, I''m afraid, but we have targets free at two-thirty in the afternoon.
Caller: Two-thirty on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where does the electric shuttle cart to the redwood grove depart from?
Woman: It used to leave from the main car park, before they repaved the entrance lane. Now you walk past the timber visitor center to the wooden footbridge, where the green shelter sign is posted.

Extract 8
Announcement: Please remember to rinse all hiking boots at the brush station before entering the rare-fern conservatory. Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.', NULL, 'Extract 1: Why is the visitor able to join the afternoon kayaking session?', '["The guide brought extra kayaks from storage.","Another participant changed to a different activity.","The chalkboard schedule had not been updated.","The two-o''clock group was cancelled."]'::jsonb, 'Another participant changed to a different activity.', 'The guide explains that someone in the two-o''clock group switched to paddleboarding, freeing a single kayak.', 'easy', 'ml-l-14-p1', 'Everyday Situations at the Outdoor Adventure Camp & Arboretum', NULL),
('f1200000-0000-4000-8000-0000000001c9'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hi, I''d like to join the afternoon kayaking session on the lake, but the chalkboard outside says all single kayaks are booked.
Guide: Let me check our afternoon sheet. Someone in the two-o''clock group just switched to paddleboarding, so a single kayak opened up five minutes ago. If you''ve signed the safety waiver, you can grab a life jacket right now.
Visitor: Awesome, I signed it online this morning.

Extract 2
Man: Excuse me, is this the camp lost-and-found hut? I left my grey fleece jacket near the zip-line platform before lunch.
Woman: We had a grey fleece handed in half an hour ago, though it has a bright orange zipper and a ski pass clipped to the sleeve.
Man: Ah, mine has a black zipper and a compass in the pocket. I''ll go check the picnic benches by the river.

Extract 3
Announcement: Attention arboretum visitors. Because of fallen pine branches along the Ridge Trail after last night''s wind, the upper lookout path is closed until four o''clock for clearing. Guided tree walks are still running along the Lakeside Loop without any interruption.

Extract 4
Woman: Good morning, we''d like to hire two mountain bikes and two helmets for a half-day ride.
Man: Sure thing. Bikes are twelve pounds each for four hours, and helmets are three pounds each. Please leave a twenty-pound refundable deposit at the desk, and return everything before dusk.

Extract 5
Man: Hey Laylo, are we still doing the high-ropes course after lunch?
Woman: To be honest, my knee has been aching since yesterday''s steep descent, so I''d rather take it easy today. Why don''t we stroll through the maple grove in the arboretum instead?
Man: Good idea—let''s head over there at two.

Extract 6
Woman: Adventure Camp reception, how can I help?
Caller: Hello, I booked a family archery slot for Sunday morning at nine-thirty under the name Rustamov. Could we move it to eleven?
Woman: Eleven is fully booked with a school group, I''m afraid, but we have targets free at two-thirty in the afternoon.
Caller: Two-thirty on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where does the electric shuttle cart to the redwood grove depart from?
Woman: It used to leave from the main car park, before they repaved the entrance lane. Now you walk past the timber visitor center to the wooden footbridge, where the green shelter sign is posted.

Extract 8
Announcement: Please remember to rinse all hiking boots at the brush station before entering the rare-fern conservatory. Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.', NULL, 'Extract 2: Why does the man decide to check the picnic benches?', '["A ranger saw his jacket near the river.","The lost-and-found hut is about to close.","The fleece handed in has different details.","His compass was already found by the benches."]'::jsonb, 'The fleece handed in has different details.', 'The handed-in fleece has an orange zipper and a ski pass, whereas his has a black zipper and a compass.', 'easy', 'ml-l-14-p1', 'Everyday Situations at the Outdoor Adventure Camp & Arboretum', NULL),
('f1200000-0000-4000-8000-0000000001ca'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hi, I''d like to join the afternoon kayaking session on the lake, but the chalkboard outside says all single kayaks are booked.
Guide: Let me check our afternoon sheet. Someone in the two-o''clock group just switched to paddleboarding, so a single kayak opened up five minutes ago. If you''ve signed the safety waiver, you can grab a life jacket right now.
Visitor: Awesome, I signed it online this morning.

Extract 2
Man: Excuse me, is this the camp lost-and-found hut? I left my grey fleece jacket near the zip-line platform before lunch.
Woman: We had a grey fleece handed in half an hour ago, though it has a bright orange zipper and a ski pass clipped to the sleeve.
Man: Ah, mine has a black zipper and a compass in the pocket. I''ll go check the picnic benches by the river.

Extract 3
Announcement: Attention arboretum visitors. Because of fallen pine branches along the Ridge Trail after last night''s wind, the upper lookout path is closed until four o''clock for clearing. Guided tree walks are still running along the Lakeside Loop without any interruption.

Extract 4
Woman: Good morning, we''d like to hire two mountain bikes and two helmets for a half-day ride.
Man: Sure thing. Bikes are twelve pounds each for four hours, and helmets are three pounds each. Please leave a twenty-pound refundable deposit at the desk, and return everything before dusk.

Extract 5
Man: Hey Laylo, are we still doing the high-ropes course after lunch?
Woman: To be honest, my knee has been aching since yesterday''s steep descent, so I''d rather take it easy today. Why don''t we stroll through the maple grove in the arboretum instead?
Man: Good idea—let''s head over there at two.

Extract 6
Woman: Adventure Camp reception, how can I help?
Caller: Hello, I booked a family archery slot for Sunday morning at nine-thirty under the name Rustamov. Could we move it to eleven?
Woman: Eleven is fully booked with a school group, I''m afraid, but we have targets free at two-thirty in the afternoon.
Caller: Two-thirty on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where does the electric shuttle cart to the redwood grove depart from?
Woman: It used to leave from the main car park, before they repaved the entrance lane. Now you walk past the timber visitor center to the wooden footbridge, where the green shelter sign is posted.

Extract 8
Announcement: Please remember to rinse all hiking boots at the brush station before entering the rare-fern conservatory. Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.', NULL, 'Extract 3: Which trail remains open to visitors right now?', '["The Ridge Trail","The upper lookout path","The Lakeside Loop","The pine canyon shortcut"]'::jsonb, 'The Lakeside Loop', 'The announcement states that guided tree walks are still running along the Lakeside Loop.', 'easy', 'ml-l-14-p1', 'Everyday Situations at the Outdoor Adventure Camp & Arboretum', NULL),
('f1200000-0000-4000-8000-0000000001cb'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hi, I''d like to join the afternoon kayaking session on the lake, but the chalkboard outside says all single kayaks are booked.
Guide: Let me check our afternoon sheet. Someone in the two-o''clock group just switched to paddleboarding, so a single kayak opened up five minutes ago. If you''ve signed the safety waiver, you can grab a life jacket right now.
Visitor: Awesome, I signed it online this morning.

Extract 2
Man: Excuse me, is this the camp lost-and-found hut? I left my grey fleece jacket near the zip-line platform before lunch.
Woman: We had a grey fleece handed in half an hour ago, though it has a bright orange zipper and a ski pass clipped to the sleeve.
Man: Ah, mine has a black zipper and a compass in the pocket. I''ll go check the picnic benches by the river.

Extract 3
Announcement: Attention arboretum visitors. Because of fallen pine branches along the Ridge Trail after last night''s wind, the upper lookout path is closed until four o''clock for clearing. Guided tree walks are still running along the Lakeside Loop without any interruption.

Extract 4
Woman: Good morning, we''d like to hire two mountain bikes and two helmets for a half-day ride.
Man: Sure thing. Bikes are twelve pounds each for four hours, and helmets are three pounds each. Please leave a twenty-pound refundable deposit at the desk, and return everything before dusk.

Extract 5
Man: Hey Laylo, are we still doing the high-ropes course after lunch?
Woman: To be honest, my knee has been aching since yesterday''s steep descent, so I''d rather take it easy today. Why don''t we stroll through the maple grove in the arboretum instead?
Man: Good idea—let''s head over there at two.

Extract 6
Woman: Adventure Camp reception, how can I help?
Caller: Hello, I booked a family archery slot for Sunday morning at nine-thirty under the name Rustamov. Could we move it to eleven?
Woman: Eleven is fully booked with a school group, I''m afraid, but we have targets free at two-thirty in the afternoon.
Caller: Two-thirty on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where does the electric shuttle cart to the redwood grove depart from?
Woman: It used to leave from the main car park, before they repaved the entrance lane. Now you walk past the timber visitor center to the wooden footbridge, where the green shelter sign is posted.

Extract 8
Announcement: Please remember to rinse all hiking boots at the brush station before entering the rare-fern conservatory. Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.', NULL, 'Extract 4: How much will the bike and helmet hire cost, excluding the deposit?', '["Twenty pounds","Twenty-four pounds","Twenty-seven pounds","Thirty pounds"]'::jsonb, 'Thirty pounds', 'Two bikes at twelve pounds each (24 pounds) plus two helmets at three pounds each (6 pounds) equals thirty pounds.', 'easy', 'ml-l-14-p1', 'Everyday Situations at the Outdoor Adventure Camp & Arboretum', NULL),
('f1200000-0000-4000-8000-0000000001cc'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hi, I''d like to join the afternoon kayaking session on the lake, but the chalkboard outside says all single kayaks are booked.
Guide: Let me check our afternoon sheet. Someone in the two-o''clock group just switched to paddleboarding, so a single kayak opened up five minutes ago. If you''ve signed the safety waiver, you can grab a life jacket right now.
Visitor: Awesome, I signed it online this morning.

Extract 2
Man: Excuse me, is this the camp lost-and-found hut? I left my grey fleece jacket near the zip-line platform before lunch.
Woman: We had a grey fleece handed in half an hour ago, though it has a bright orange zipper and a ski pass clipped to the sleeve.
Man: Ah, mine has a black zipper and a compass in the pocket. I''ll go check the picnic benches by the river.

Extract 3
Announcement: Attention arboretum visitors. Because of fallen pine branches along the Ridge Trail after last night''s wind, the upper lookout path is closed until four o''clock for clearing. Guided tree walks are still running along the Lakeside Loop without any interruption.

Extract 4
Woman: Good morning, we''d like to hire two mountain bikes and two helmets for a half-day ride.
Man: Sure thing. Bikes are twelve pounds each for four hours, and helmets are three pounds each. Please leave a twenty-pound refundable deposit at the desk, and return everything before dusk.

Extract 5
Man: Hey Laylo, are we still doing the high-ropes course after lunch?
Woman: To be honest, my knee has been aching since yesterday''s steep descent, so I''d rather take it easy today. Why don''t we stroll through the maple grove in the arboretum instead?
Man: Good idea—let''s head over there at two.

Extract 6
Woman: Adventure Camp reception, how can I help?
Caller: Hello, I booked a family archery slot for Sunday morning at nine-thirty under the name Rustamov. Could we move it to eleven?
Woman: Eleven is fully booked with a school group, I''m afraid, but we have targets free at two-thirty in the afternoon.
Caller: Two-thirty on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where does the electric shuttle cart to the redwood grove depart from?
Woman: It used to leave from the main car park, before they repaved the entrance lane. Now you walk past the timber visitor center to the wooden footbridge, where the green shelter sign is posted.

Extract 8
Announcement: Please remember to rinse all hiking boots at the brush station before entering the rare-fern conservatory. Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.', NULL, 'Extract 5: Why does Laylo prefer visiting the maple grove?', '["Her knee hurts from the previous day''s hike.","The high-ropes course is closed for inspection.","She wants to photograph autumn leaves.","The weather is too windy for climbing."]'::jsonb, 'Her knee hurts from the previous day''s hike.', 'Laylo says her knee has been aching since yesterday''s steep descent.', 'easy', 'ml-l-14-p1', 'Everyday Situations at the Outdoor Adventure Camp & Arboretum', NULL),
('f1200000-0000-4000-8000-0000000001cd'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hi, I''d like to join the afternoon kayaking session on the lake, but the chalkboard outside says all single kayaks are booked.
Guide: Let me check our afternoon sheet. Someone in the two-o''clock group just switched to paddleboarding, so a single kayak opened up five minutes ago. If you''ve signed the safety waiver, you can grab a life jacket right now.
Visitor: Awesome, I signed it online this morning.

Extract 2
Man: Excuse me, is this the camp lost-and-found hut? I left my grey fleece jacket near the zip-line platform before lunch.
Woman: We had a grey fleece handed in half an hour ago, though it has a bright orange zipper and a ski pass clipped to the sleeve.
Man: Ah, mine has a black zipper and a compass in the pocket. I''ll go check the picnic benches by the river.

Extract 3
Announcement: Attention arboretum visitors. Because of fallen pine branches along the Ridge Trail after last night''s wind, the upper lookout path is closed until four o''clock for clearing. Guided tree walks are still running along the Lakeside Loop without any interruption.

Extract 4
Woman: Good morning, we''d like to hire two mountain bikes and two helmets for a half-day ride.
Man: Sure thing. Bikes are twelve pounds each for four hours, and helmets are three pounds each. Please leave a twenty-pound refundable deposit at the desk, and return everything before dusk.

Extract 5
Man: Hey Laylo, are we still doing the high-ropes course after lunch?
Woman: To be honest, my knee has been aching since yesterday''s steep descent, so I''d rather take it easy today. Why don''t we stroll through the maple grove in the arboretum instead?
Man: Good idea—let''s head over there at two.

Extract 6
Woman: Adventure Camp reception, how can I help?
Caller: Hello, I booked a family archery slot for Sunday morning at nine-thirty under the name Rustamov. Could we move it to eleven?
Woman: Eleven is fully booked with a school group, I''m afraid, but we have targets free at two-thirty in the afternoon.
Caller: Two-thirty on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where does the electric shuttle cart to the redwood grove depart from?
Woman: It used to leave from the main car park, before they repaved the entrance lane. Now you walk past the timber visitor center to the wooden footbridge, where the green shelter sign is posted.

Extract 8
Announcement: Please remember to rinse all hiking boots at the brush station before entering the rare-fern conservatory. Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.', NULL, 'Extract 6: When will the Rustamov family''s archery session take place?', '["Sunday at 9:30 a.m.","Sunday at 11:00 a.m.","Sunday at 2:30 p.m.","Saturday at 2:30 p.m."]'::jsonb, 'Sunday at 2:30 p.m.', 'Eleven is booked, so the caller accepts Sunday afternoon at two-thirty.', 'easy', 'ml-l-14-p1', 'Everyday Situations at the Outdoor Adventure Camp & Arboretum', NULL),
('f1200000-0000-4000-8000-0000000001ce'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hi, I''d like to join the afternoon kayaking session on the lake, but the chalkboard outside says all single kayaks are booked.
Guide: Let me check our afternoon sheet. Someone in the two-o''clock group just switched to paddleboarding, so a single kayak opened up five minutes ago. If you''ve signed the safety waiver, you can grab a life jacket right now.
Visitor: Awesome, I signed it online this morning.

Extract 2
Man: Excuse me, is this the camp lost-and-found hut? I left my grey fleece jacket near the zip-line platform before lunch.
Woman: We had a grey fleece handed in half an hour ago, though it has a bright orange zipper and a ski pass clipped to the sleeve.
Man: Ah, mine has a black zipper and a compass in the pocket. I''ll go check the picnic benches by the river.

Extract 3
Announcement: Attention arboretum visitors. Because of fallen pine branches along the Ridge Trail after last night''s wind, the upper lookout path is closed until four o''clock for clearing. Guided tree walks are still running along the Lakeside Loop without any interruption.

Extract 4
Woman: Good morning, we''d like to hire two mountain bikes and two helmets for a half-day ride.
Man: Sure thing. Bikes are twelve pounds each for four hours, and helmets are three pounds each. Please leave a twenty-pound refundable deposit at the desk, and return everything before dusk.

Extract 5
Man: Hey Laylo, are we still doing the high-ropes course after lunch?
Woman: To be honest, my knee has been aching since yesterday''s steep descent, so I''d rather take it easy today. Why don''t we stroll through the maple grove in the arboretum instead?
Man: Good idea—let''s head over there at two.

Extract 6
Woman: Adventure Camp reception, how can I help?
Caller: Hello, I booked a family archery slot for Sunday morning at nine-thirty under the name Rustamov. Could we move it to eleven?
Woman: Eleven is fully booked with a school group, I''m afraid, but we have targets free at two-thirty in the afternoon.
Caller: Two-thirty on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where does the electric shuttle cart to the redwood grove depart from?
Woman: It used to leave from the main car park, before they repaved the entrance lane. Now you walk past the timber visitor center to the wooden footbridge, where the green shelter sign is posted.

Extract 8
Announcement: Please remember to rinse all hiking boots at the brush station before entering the rare-fern conservatory. Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.', NULL, 'Extract 7: Where should the man go to catch the electric shuttle cart?', '["To the main car park","Inside the timber visitor center","By the wooden footbridge","At the entrance lane"]'::jsonb, 'By the wooden footbridge', 'The woman directs him past the visitor center to the wooden footbridge with the green shelter sign.', 'easy', 'ml-l-14-p1', 'Everyday Situations at the Outdoor Adventure Camp & Arboretum', NULL),
('f1200000-0000-4000-8000-0000000001cf'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hi, I''d like to join the afternoon kayaking session on the lake, but the chalkboard outside says all single kayaks are booked.
Guide: Let me check our afternoon sheet. Someone in the two-o''clock group just switched to paddleboarding, so a single kayak opened up five minutes ago. If you''ve signed the safety waiver, you can grab a life jacket right now.
Visitor: Awesome, I signed it online this morning.

Extract 2
Man: Excuse me, is this the camp lost-and-found hut? I left my grey fleece jacket near the zip-line platform before lunch.
Woman: We had a grey fleece handed in half an hour ago, though it has a bright orange zipper and a ski pass clipped to the sleeve.
Man: Ah, mine has a black zipper and a compass in the pocket. I''ll go check the picnic benches by the river.

Extract 3
Announcement: Attention arboretum visitors. Because of fallen pine branches along the Ridge Trail after last night''s wind, the upper lookout path is closed until four o''clock for clearing. Guided tree walks are still running along the Lakeside Loop without any interruption.

Extract 4
Woman: Good morning, we''d like to hire two mountain bikes and two helmets for a half-day ride.
Man: Sure thing. Bikes are twelve pounds each for four hours, and helmets are three pounds each. Please leave a twenty-pound refundable deposit at the desk, and return everything before dusk.

Extract 5
Man: Hey Laylo, are we still doing the high-ropes course after lunch?
Woman: To be honest, my knee has been aching since yesterday''s steep descent, so I''d rather take it easy today. Why don''t we stroll through the maple grove in the arboretum instead?
Man: Good idea—let''s head over there at two.

Extract 6
Woman: Adventure Camp reception, how can I help?
Caller: Hello, I booked a family archery slot for Sunday morning at nine-thirty under the name Rustamov. Could we move it to eleven?
Woman: Eleven is fully booked with a school group, I''m afraid, but we have targets free at two-thirty in the afternoon.
Caller: Two-thirty on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where does the electric shuttle cart to the redwood grove depart from?
Woman: It used to leave from the main car park, before they repaved the entrance lane. Now you walk past the timber visitor center to the wooden footbridge, where the green shelter sign is posted.

Extract 8
Announcement: Please remember to rinse all hiking boots at the brush station before entering the rare-fern conservatory. Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.', NULL, 'Extract 8: Why must visitors clean their boots before entering the conservatory?', '["To keep the wooden boardwalk clean","To prevent invasive seeds and fungi from spreading","To avoid slipping on wet stone tiles","To protect their shoes from tree resin"]'::jsonb, 'To prevent invasive seeds and fungi from spreading', 'Mud on shoe soles can introduce invasive weed seeds and soil fungi into the protected beds.', 'easy', 'ml-l-14-p1', 'Everyday Situations at the Outdoor Adventure Camp & Arboretum', NULL),
('f1200000-0000-4000-8000-0000000001d0'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, campers and day guests, and welcome to our Autumn Adventure Weekend at Pinecrest Camp and Arboretum. Before you head off to your cabins or trails, please note a few important updates.

First, our morning campfire safety talk was printed in the welcome booklet as starting at eight-thirty, yet the ranger team is still clearing dew from the benches, so it will now start at nine o''clock beside the main flagpole. Tea and porridge are already available in the dining hall.

Second, every weekend camper needs to collect an identification wristband at check-in. We normally hand out blue bands for adults, though we ran short yesterday, so please ask for a purple wristband if you are staying in the oak cabins.

Third, the afternoon tree-identification walk has been rerouted because gardeners are pruning near the stone bridge. Instead of meeting at the orchard gate, the group will gather outside the greenhouse, where magnifying glasses will be provided.

Fourth, Dr. Novak''s talk on alpine wildflowers takes place at three-fifteen in Cabin Seven. Earlier flyers mentioned a three-pound ticket price, but thanks to a conservation charity, entry is free today, with space capped at twenty-five visitors.

Fifth, if you plan to borrow binoculars from the nature desk, please return them before six in the evening, when the warden locks the equipment shed.

Finally, drivers who parked along the gravel lane must display a white pass on their windscreen so security staff know your vehicle belongs to an overnight guest.', NULL, 'The campfire safety talk will now begin at ______ a.m. by the flagpole. (ONE WORD AND/OR A NUMBER)', NULL, 'nine', 'Although the booklet says 8:30, it will now start at nine o''clock.', 'easy', 'ml-l-14-p2', 'Autumn Camp & Arboretum Weekend Orientation', NULL),
('f1200000-0000-4000-8000-0000000001d1'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, campers and day guests, and welcome to our Autumn Adventure Weekend at Pinecrest Camp and Arboretum. Before you head off to your cabins or trails, please note a few important updates.

First, our morning campfire safety talk was printed in the welcome booklet as starting at eight-thirty, yet the ranger team is still clearing dew from the benches, so it will now start at nine o''clock beside the main flagpole. Tea and porridge are already available in the dining hall.

Second, every weekend camper needs to collect an identification wristband at check-in. We normally hand out blue bands for adults, though we ran short yesterday, so please ask for a purple wristband if you are staying in the oak cabins.

Third, the afternoon tree-identification walk has been rerouted because gardeners are pruning near the stone bridge. Instead of meeting at the orchard gate, the group will gather outside the greenhouse, where magnifying glasses will be provided.

Fourth, Dr. Novak''s talk on alpine wildflowers takes place at three-fifteen in Cabin Seven. Earlier flyers mentioned a three-pound ticket price, but thanks to a conservation charity, entry is free today, with space capped at twenty-five visitors.

Fifth, if you plan to borrow binoculars from the nature desk, please return them before six in the evening, when the warden locks the equipment shed.

Finally, drivers who parked along the gravel lane must display a white pass on their windscreen so security staff know your vehicle belongs to an overnight guest.', NULL, 'Guests staying in the oak cabins should ask for a ______ wristband. (ONE WORD AND/OR A NUMBER)', NULL, 'purple', 'They ran short of blue bands, so oak-cabin guests should ask for a purple wristband.', 'easy', 'ml-l-14-p2', 'Autumn Camp & Arboretum Weekend Orientation', NULL),
('f1200000-0000-4000-8000-0000000001d2'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, campers and day guests, and welcome to our Autumn Adventure Weekend at Pinecrest Camp and Arboretum. Before you head off to your cabins or trails, please note a few important updates.

First, our morning campfire safety talk was printed in the welcome booklet as starting at eight-thirty, yet the ranger team is still clearing dew from the benches, so it will now start at nine o''clock beside the main flagpole. Tea and porridge are already available in the dining hall.

Second, every weekend camper needs to collect an identification wristband at check-in. We normally hand out blue bands for adults, though we ran short yesterday, so please ask for a purple wristband if you are staying in the oak cabins.

Third, the afternoon tree-identification walk has been rerouted because gardeners are pruning near the stone bridge. Instead of meeting at the orchard gate, the group will gather outside the greenhouse, where magnifying glasses will be provided.

Fourth, Dr. Novak''s talk on alpine wildflowers takes place at three-fifteen in Cabin Seven. Earlier flyers mentioned a three-pound ticket price, but thanks to a conservation charity, entry is free today, with space capped at twenty-five visitors.

Fifth, if you plan to borrow binoculars from the nature desk, please return them before six in the evening, when the warden locks the equipment shed.

Finally, drivers who parked along the gravel lane must display a white pass on their windscreen so security staff know your vehicle belongs to an overnight guest.', NULL, 'The tree-identification walk will now meet outside the ______. (ONE WORD AND/OR A NUMBER)', NULL, 'greenhouse', 'Instead of the orchard gate, the group will gather outside the greenhouse.', 'easy', 'ml-l-14-p2', 'Autumn Camp & Arboretum Weekend Orientation', NULL),
('f1200000-0000-4000-8000-0000000001d3'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, campers and day guests, and welcome to our Autumn Adventure Weekend at Pinecrest Camp and Arboretum. Before you head off to your cabins or trails, please note a few important updates.

First, our morning campfire safety talk was printed in the welcome booklet as starting at eight-thirty, yet the ranger team is still clearing dew from the benches, so it will now start at nine o''clock beside the main flagpole. Tea and porridge are already available in the dining hall.

Second, every weekend camper needs to collect an identification wristband at check-in. We normally hand out blue bands for adults, though we ran short yesterday, so please ask for a purple wristband if you are staying in the oak cabins.

Third, the afternoon tree-identification walk has been rerouted because gardeners are pruning near the stone bridge. Instead of meeting at the orchard gate, the group will gather outside the greenhouse, where magnifying glasses will be provided.

Fourth, Dr. Novak''s talk on alpine wildflowers takes place at three-fifteen in Cabin Seven. Earlier flyers mentioned a three-pound ticket price, but thanks to a conservation charity, entry is free today, with space capped at twenty-five visitors.

Fifth, if you plan to borrow binoculars from the nature desk, please return them before six in the evening, when the warden locks the equipment shed.

Finally, drivers who parked along the gravel lane must display a white pass on their windscreen so security staff know your vehicle belongs to an overnight guest.', NULL, 'Dr. Novak''s talk on alpine wildflowers will be held in Cabin ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Seven', 'The talk takes place at 3:15 in Cabin Seven.', 'easy', 'ml-l-14-p2', 'Autumn Camp & Arboretum Weekend Orientation', NULL),
('f1200000-0000-4000-8000-0000000001d4'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, campers and day guests, and welcome to our Autumn Adventure Weekend at Pinecrest Camp and Arboretum. Before you head off to your cabins or trails, please note a few important updates.

First, our morning campfire safety talk was printed in the welcome booklet as starting at eight-thirty, yet the ranger team is still clearing dew from the benches, so it will now start at nine o''clock beside the main flagpole. Tea and porridge are already available in the dining hall.

Second, every weekend camper needs to collect an identification wristband at check-in. We normally hand out blue bands for adults, though we ran short yesterday, so please ask for a purple wristband if you are staying in the oak cabins.

Third, the afternoon tree-identification walk has been rerouted because gardeners are pruning near the stone bridge. Instead of meeting at the orchard gate, the group will gather outside the greenhouse, where magnifying glasses will be provided.

Fourth, Dr. Novak''s talk on alpine wildflowers takes place at three-fifteen in Cabin Seven. Earlier flyers mentioned a three-pound ticket price, but thanks to a conservation charity, entry is free today, with space capped at twenty-five visitors.

Fifth, if you plan to borrow binoculars from the nature desk, please return them before six in the evening, when the warden locks the equipment shed.

Finally, drivers who parked along the gravel lane must display a white pass on their windscreen so security staff know your vehicle belongs to an overnight guest.', NULL, 'Attendance at Dr. Novak''s wildflower talk is limited to ______ visitors. (ONE WORD AND/OR A NUMBER)', NULL, 'twenty-five', 'Space is capped at twenty-five visitors.', 'easy', 'ml-l-14-p2', 'Autumn Camp & Arboretum Weekend Orientation', NULL),
('f1200000-0000-4000-8000-0000000001d5'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, campers and day guests, and welcome to our Autumn Adventure Weekend at Pinecrest Camp and Arboretum. Before you head off to your cabins or trails, please note a few important updates.

First, our morning campfire safety talk was printed in the welcome booklet as starting at eight-thirty, yet the ranger team is still clearing dew from the benches, so it will now start at nine o''clock beside the main flagpole. Tea and porridge are already available in the dining hall.

Second, every weekend camper needs to collect an identification wristband at check-in. We normally hand out blue bands for adults, though we ran short yesterday, so please ask for a purple wristband if you are staying in the oak cabins.

Third, the afternoon tree-identification walk has been rerouted because gardeners are pruning near the stone bridge. Instead of meeting at the orchard gate, the group will gather outside the greenhouse, where magnifying glasses will be provided.

Fourth, Dr. Novak''s talk on alpine wildflowers takes place at three-fifteen in Cabin Seven. Earlier flyers mentioned a three-pound ticket price, but thanks to a conservation charity, entry is free today, with space capped at twenty-five visitors.

Fifth, if you plan to borrow binoculars from the nature desk, please return them before six in the evening, when the warden locks the equipment shed.

Finally, drivers who parked along the gravel lane must display a white pass on their windscreen so security staff know your vehicle belongs to an overnight guest.', NULL, 'Overnight drivers must place a ______ pass on their windscreen. (ONE WORD AND/OR A NUMBER)', NULL, 'white', 'Drivers along the gravel lane must display a white pass on their windscreen.', 'easy', 'ml-l-14-p2', 'Autumn Camp & Arboretum Weekend Orientation', NULL),
('f1200000-0000-4000-8000-0000000001d6'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I signed up for the compass-and-map navigation challenge thinking it would be a gentle stroll, so I was pleasantly surprised by how demanding it turned out to be. Having to locate markers without using a smartphone GPS really sharpened my focus. By the final checkpoint, I felt genuinely proud that my partner and I had read the contour lines accurately on our own.

Speaker 2: Look, the instructors were friendly enough, and the forest scenery is gorgeous, but the waterproof maps they handed out were printed at far too small a scale. Several narrow footpaths weren''t marked at all, and two junction signs had faded in the rain. My group wasted nearly forty minutes backtracking through wet ferns just to confirm where we were.

Speaker 3: What made the course memorable for me wasn''t the hiking—it was how well the mixed-age teams worked together. I''m sixty-two, and I was paired with two university students who rushed ahead at first. Once we slowed down and shared the pacing, they taught me quick tricks for estimating distance, while I spotted subtle tree-bark clues they''d walked right past.

Speaker 4: Honestly, the course itself looked well organized, yet the start times were poorly staggered. Instead of spacing teams ten minutes apart as promised, the marshals sent four groups onto the first trail simultaneously. We spent the first half-hour stuck behind a slow crowd, which completely ruined the sense of independent wilderness exploration.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Unclear maps and missing signs caused frustrating delays.
B. Working without digital devices made the achievement more rewarding.
C. Poorly spaced departure times created crowding on the trail.
D. Collaborating across generations brought unexpected benefits.
E. Heavy rain forced the organizers to shorten the route.
F. Equipment rental fees were too expensive for students.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 1 felt genuinely proud of reading contour lines and finding markers without smartphone GPS.', 'medium', 'ml-l-14-p3', 'Camper Feedback on the Forest Navigation Course', NULL),
('f1200000-0000-4000-8000-0000000001d7'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I signed up for the compass-and-map navigation challenge thinking it would be a gentle stroll, so I was pleasantly surprised by how demanding it turned out to be. Having to locate markers without using a smartphone GPS really sharpened my focus. By the final checkpoint, I felt genuinely proud that my partner and I had read the contour lines accurately on our own.

Speaker 2: Look, the instructors were friendly enough, and the forest scenery is gorgeous, but the waterproof maps they handed out were printed at far too small a scale. Several narrow footpaths weren''t marked at all, and two junction signs had faded in the rain. My group wasted nearly forty minutes backtracking through wet ferns just to confirm where we were.

Speaker 3: What made the course memorable for me wasn''t the hiking—it was how well the mixed-age teams worked together. I''m sixty-two, and I was paired with two university students who rushed ahead at first. Once we slowed down and shared the pacing, they taught me quick tricks for estimating distance, while I spotted subtle tree-bark clues they''d walked right past.

Speaker 4: Honestly, the course itself looked well organized, yet the start times were poorly staggered. Instead of spacing teams ten minutes apart as promised, the marshals sent four groups onto the first trail simultaneously. We spent the first half-hour stuck behind a slow crowd, which completely ruined the sense of independent wilderness exploration.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Unclear maps and missing signs caused frustrating delays.
B. Working without digital devices made the achievement more rewarding.
C. Poorly spaced departure times created crowding on the trail.
D. Collaborating across generations brought unexpected benefits.
E. Heavy rain forced the organizers to shorten the route.
F. Equipment rental fees were too expensive for students.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 2 says small-scale maps, unmarked footpaths, and faded signs caused them to waste forty minutes backtracking.', 'medium', 'ml-l-14-p3', 'Camper Feedback on the Forest Navigation Course', NULL),
('f1200000-0000-4000-8000-0000000001d8'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I signed up for the compass-and-map navigation challenge thinking it would be a gentle stroll, so I was pleasantly surprised by how demanding it turned out to be. Having to locate markers without using a smartphone GPS really sharpened my focus. By the final checkpoint, I felt genuinely proud that my partner and I had read the contour lines accurately on our own.

Speaker 2: Look, the instructors were friendly enough, and the forest scenery is gorgeous, but the waterproof maps they handed out were printed at far too small a scale. Several narrow footpaths weren''t marked at all, and two junction signs had faded in the rain. My group wasted nearly forty minutes backtracking through wet ferns just to confirm where we were.

Speaker 3: What made the course memorable for me wasn''t the hiking—it was how well the mixed-age teams worked together. I''m sixty-two, and I was paired with two university students who rushed ahead at first. Once we slowed down and shared the pacing, they taught me quick tricks for estimating distance, while I spotted subtle tree-bark clues they''d walked right past.

Speaker 4: Honestly, the course itself looked well organized, yet the start times were poorly staggered. Instead of spacing teams ten minutes apart as promised, the marshals sent four groups onto the first trail simultaneously. We spent the first half-hour stuck behind a slow crowd, which completely ruined the sense of independent wilderness exploration.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Unclear maps and missing signs caused frustrating delays.
B. Working without digital devices made the achievement more rewarding.
C. Poorly spaced departure times created crowding on the trail.
D. Collaborating across generations brought unexpected benefits.
E. Heavy rain forced the organizers to shorten the route.
F. Equipment rental fees were too expensive for students.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 3 highlights how a 62-year-old and two university students learned from each other''s strengths.', 'medium', 'ml-l-14-p3', 'Camper Feedback on the Forest Navigation Course', NULL),
('f1200000-0000-4000-8000-0000000001d9'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I signed up for the compass-and-map navigation challenge thinking it would be a gentle stroll, so I was pleasantly surprised by how demanding it turned out to be. Having to locate markers without using a smartphone GPS really sharpened my focus. By the final checkpoint, I felt genuinely proud that my partner and I had read the contour lines accurately on our own.

Speaker 2: Look, the instructors were friendly enough, and the forest scenery is gorgeous, but the waterproof maps they handed out were printed at far too small a scale. Several narrow footpaths weren''t marked at all, and two junction signs had faded in the rain. My group wasted nearly forty minutes backtracking through wet ferns just to confirm where we were.

Speaker 3: What made the course memorable for me wasn''t the hiking—it was how well the mixed-age teams worked together. I''m sixty-two, and I was paired with two university students who rushed ahead at first. Once we slowed down and shared the pacing, they taught me quick tricks for estimating distance, while I spotted subtle tree-bark clues they''d walked right past.

Speaker 4: Honestly, the course itself looked well organized, yet the start times were poorly staggered. Instead of spacing teams ten minutes apart as promised, the marshals sent four groups onto the first trail simultaneously. We spent the first half-hour stuck behind a slow crowd, which completely ruined the sense of independent wilderness exploration.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Unclear maps and missing signs caused frustrating delays.
B. Working without digital devices made the achievement more rewarding.
C. Poorly spaced departure times created crowding on the trail.
D. Collaborating across generations brought unexpected benefits.
E. Heavy rain forced the organizers to shorten the route.
F. Equipment rental fees were too expensive for students.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 4 complains that sending four groups off at once caused a bottleneck on the first trail.', 'medium', 'ml-l-14-p3', 'Camper Feedback on the Forest Navigation Course', NULL),
('f1200000-0000-4000-8000-0000000001da'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Pinecrest Adventure Camp and Arboretum! Let''s trace our main zones on your map so you can find every activity and botanical collection with ease.

You enter through the Main Ranger Gate at the bottom center of the map, right beside the Welcome Hut. Straight ahead lies the grassy Campfire Meadow, and to your left in the bottom-left corner is the shaded Picnic Orchard.

If you need to rent helmets, harnesses, or compasses, turn immediately right past the Welcome Hut—the Gear Shed occupies the bottom-right corner, right next to the gravel road for easy unloading.

Now return to the Campfire Meadow and take the western path on your left. Just above the Picnic Orchard in the middle-left section is the Archery Range, safely enclosed by earthen banks. Continue straight north past the Archery Range into the top-left corner, and you''ll arrive at the Canoe Boathouse beside the reed beds.

Heading back to the heart of the grounds, right in the center above the Campfire Meadow stands the Climbing Tower, which rises above the birch trees. Directly behind it at the very top-center of the map is the Canopy Walkway, a suspended wooden bridge through the treetops.

Finally, walk over to the eastern side on your right. In the middle-right clearing, directly opposite the Archery Range across the meadow, lies the Rare Conifer Collection, where every cedar and fir is labelled with small brass plaques. And if you follow the gravel path up into the top-right corner, you''ll reach the Birdwatching Hide overlooking the marshland reeds.', NULL, 'Where is the Gear Shed located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right past the Welcome Hut leads to the bottom-right corner, Zone G.', 'medium', 'ml-l-14-p4', 'Pinecrest Adventure Camp & Arboretum Trail Map', '{"title":"Pinecrest Adventure Camp & Arboretum — Grounds Map","entrance":"Main Ranger Gate (Bottom Center)","landmarks":["Welcome Hut (just inside Main Ranger Gate)","Campfire Meadow (center-bottom)","Picnic Orchard (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, just above Picnic Orchard"},{"label":"E","position":"center","hint":"Central area above Campfire Meadow"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ranger Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001db'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Pinecrest Adventure Camp and Arboretum! Let''s trace our main zones on your map so you can find every activity and botanical collection with ease.

You enter through the Main Ranger Gate at the bottom center of the map, right beside the Welcome Hut. Straight ahead lies the grassy Campfire Meadow, and to your left in the bottom-left corner is the shaded Picnic Orchard.

If you need to rent helmets, harnesses, or compasses, turn immediately right past the Welcome Hut—the Gear Shed occupies the bottom-right corner, right next to the gravel road for easy unloading.

Now return to the Campfire Meadow and take the western path on your left. Just above the Picnic Orchard in the middle-left section is the Archery Range, safely enclosed by earthen banks. Continue straight north past the Archery Range into the top-left corner, and you''ll arrive at the Canoe Boathouse beside the reed beds.

Heading back to the heart of the grounds, right in the center above the Campfire Meadow stands the Climbing Tower, which rises above the birch trees. Directly behind it at the very top-center of the map is the Canopy Walkway, a suspended wooden bridge through the treetops.

Finally, walk over to the eastern side on your right. In the middle-right clearing, directly opposite the Archery Range across the meadow, lies the Rare Conifer Collection, where every cedar and fir is labelled with small brass plaques. And if you follow the gravel path up into the top-right corner, you''ll reach the Birdwatching Hide overlooking the marshland reeds.', NULL, 'Which zone represents the Archery Range?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Just above the Picnic Orchard in the middle-left section is Zone D.', 'medium', 'ml-l-14-p4', 'Pinecrest Adventure Camp & Arboretum Trail Map', '{"title":"Pinecrest Adventure Camp & Arboretum — Grounds Map","entrance":"Main Ranger Gate (Bottom Center)","landmarks":["Welcome Hut (just inside Main Ranger Gate)","Campfire Meadow (center-bottom)","Picnic Orchard (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, just above Picnic Orchard"},{"label":"E","position":"center","hint":"Central area above Campfire Meadow"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ranger Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001dc'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Pinecrest Adventure Camp and Arboretum! Let''s trace our main zones on your map so you can find every activity and botanical collection with ease.

You enter through the Main Ranger Gate at the bottom center of the map, right beside the Welcome Hut. Straight ahead lies the grassy Campfire Meadow, and to your left in the bottom-left corner is the shaded Picnic Orchard.

If you need to rent helmets, harnesses, or compasses, turn immediately right past the Welcome Hut—the Gear Shed occupies the bottom-right corner, right next to the gravel road for easy unloading.

Now return to the Campfire Meadow and take the western path on your left. Just above the Picnic Orchard in the middle-left section is the Archery Range, safely enclosed by earthen banks. Continue straight north past the Archery Range into the top-left corner, and you''ll arrive at the Canoe Boathouse beside the reed beds.

Heading back to the heart of the grounds, right in the center above the Campfire Meadow stands the Climbing Tower, which rises above the birch trees. Directly behind it at the very top-center of the map is the Canopy Walkway, a suspended wooden bridge through the treetops.

Finally, walk over to the eastern side on your right. In the middle-right clearing, directly opposite the Archery Range across the meadow, lies the Rare Conifer Collection, where every cedar and fir is labelled with small brass plaques. And if you follow the gravel path up into the top-right corner, you''ll reach the Birdwatching Hide overlooking the marshland reeds.', NULL, 'Where can visitors find the Canoe Boathouse?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing north past the Archery Range into the top-left corner leads to Zone A.', 'medium', 'ml-l-14-p4', 'Pinecrest Adventure Camp & Arboretum Trail Map', '{"title":"Pinecrest Adventure Camp & Arboretum — Grounds Map","entrance":"Main Ranger Gate (Bottom Center)","landmarks":["Welcome Hut (just inside Main Ranger Gate)","Campfire Meadow (center-bottom)","Picnic Orchard (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, just above Picnic Orchard"},{"label":"E","position":"center","hint":"Central area above Campfire Meadow"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ranger Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001dd'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Pinecrest Adventure Camp and Arboretum! Let''s trace our main zones on your map so you can find every activity and botanical collection with ease.

You enter through the Main Ranger Gate at the bottom center of the map, right beside the Welcome Hut. Straight ahead lies the grassy Campfire Meadow, and to your left in the bottom-left corner is the shaded Picnic Orchard.

If you need to rent helmets, harnesses, or compasses, turn immediately right past the Welcome Hut—the Gear Shed occupies the bottom-right corner, right next to the gravel road for easy unloading.

Now return to the Campfire Meadow and take the western path on your left. Just above the Picnic Orchard in the middle-left section is the Archery Range, safely enclosed by earthen banks. Continue straight north past the Archery Range into the top-left corner, and you''ll arrive at the Canoe Boathouse beside the reed beds.

Heading back to the heart of the grounds, right in the center above the Campfire Meadow stands the Climbing Tower, which rises above the birch trees. Directly behind it at the very top-center of the map is the Canopy Walkway, a suspended wooden bridge through the treetops.

Finally, walk over to the eastern side on your right. In the middle-right clearing, directly opposite the Archery Range across the meadow, lies the Rare Conifer Collection, where every cedar and fir is labelled with small brass plaques. And if you follow the gravel path up into the top-right corner, you''ll reach the Birdwatching Hide overlooking the marshland reeds.', NULL, 'Which zone is the Canopy Walkway?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the central Climbing Tower (E) at the top-center is Zone B.', 'medium', 'ml-l-14-p4', 'Pinecrest Adventure Camp & Arboretum Trail Map', '{"title":"Pinecrest Adventure Camp & Arboretum — Grounds Map","entrance":"Main Ranger Gate (Bottom Center)","landmarks":["Welcome Hut (just inside Main Ranger Gate)","Campfire Meadow (center-bottom)","Picnic Orchard (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, just above Picnic Orchard"},{"label":"E","position":"center","hint":"Central area above Campfire Meadow"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ranger Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001de'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Pinecrest Adventure Camp and Arboretum! Let''s trace our main zones on your map so you can find every activity and botanical collection with ease.

You enter through the Main Ranger Gate at the bottom center of the map, right beside the Welcome Hut. Straight ahead lies the grassy Campfire Meadow, and to your left in the bottom-left corner is the shaded Picnic Orchard.

If you need to rent helmets, harnesses, or compasses, turn immediately right past the Welcome Hut—the Gear Shed occupies the bottom-right corner, right next to the gravel road for easy unloading.

Now return to the Campfire Meadow and take the western path on your left. Just above the Picnic Orchard in the middle-left section is the Archery Range, safely enclosed by earthen banks. Continue straight north past the Archery Range into the top-left corner, and you''ll arrive at the Canoe Boathouse beside the reed beds.

Heading back to the heart of the grounds, right in the center above the Campfire Meadow stands the Climbing Tower, which rises above the birch trees. Directly behind it at the very top-center of the map is the Canopy Walkway, a suspended wooden bridge through the treetops.

Finally, walk over to the eastern side on your right. In the middle-right clearing, directly opposite the Archery Range across the meadow, lies the Rare Conifer Collection, where every cedar and fir is labelled with small brass plaques. And if you follow the gravel path up into the top-right corner, you''ll reach the Birdwatching Hide overlooking the marshland reeds.', NULL, 'Where is the Rare Conifer Collection situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right clearing directly opposite the Archery Range (D) is Zone F.', 'medium', 'ml-l-14-p4', 'Pinecrest Adventure Camp & Arboretum Trail Map', '{"title":"Pinecrest Adventure Camp & Arboretum — Grounds Map","entrance":"Main Ranger Gate (Bottom Center)","landmarks":["Welcome Hut (just inside Main Ranger Gate)","Campfire Meadow (center-bottom)","Picnic Orchard (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the western path"},{"label":"B","position":"top-center","hint":"Directly north of the central tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, just above Picnic Orchard"},{"label":"E","position":"center","hint":"Central area above Campfire Meadow"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ranger Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001df'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve just inspected the oak woodland trail after the holiday weekend, and the soil around our oldest specimen trees is getting badly compacted by visitors stepping off the path for photos.
Nadia: I noticed that too. Wooden fences would spoil the natural look of the grove, though, wouldn''t they?
Curator: Agreed—tall barriers look ugly in a botanical setting. Instead, let''s lay low split-log borders along the path edges and plant prickly native ferns right beside them. People naturally stay on the gravel when the verge looks slightly wild.
Nadia: That''s clever—it guides foot traffic subtly while boosting local biodiversity.

Extract 2
Camp Director: Tom, our kitchen food-waste bin was nearly overflowing after last week''s youth camp, and hauling extra rubbish bags down the mountain road is costing us a fortune.
Tom: I tracked what was being thrown away each evening. Almost seventy percent of the leftovers came from oversized lunch portions on Tuesday and Wednesday, when campers were too tired after morning hikes to finish big plates of pasta.
Camp Director: So should we serve smaller meals across the board?
Tom: Not quite—let''s keep the same total food budget, switch to self-serve buffet trays with smaller ladles, and allow second helpings. That way active teenagers still eat plenty without half-full plates going in the bin.

Extract 3
Volunteer: Excuse me, Ranger, a group of teenagers just asked if they can light a small portable stove near the cedar grove to boil water for noodles. The weather''s been damp, so is that okay?
Ranger: Even after light rain, dry pine needles underneath the cedars stay tinder-dry and can catch fire from a single spark. Camp stoves are strictly restricted to the gravel pads beside the main shelter.
Volunteer: Got it—I''ll walk them back to the shelter pads and show them where the water tap is.
Ranger: Thanks, and please remind them to douse any warm ashes thoroughly before packing up.', NULL, 'Extract 1: What problem is affecting the oldest oak trees?', '["Visitors are carving initials into the bark.","Foot traffic off the trail is compacting the soil.","Heavy rainfall is washing away the gravel path.","Native ferns are crowding out young saplings."]'::jsonb, 'Foot traffic off the trail is compacting the soil.', 'The curator says the soil around the oldest trees is getting compacted by visitors stepping off the path.', 'medium', 'ml-l-14-p5', 'Discussions on Trail Conservation & Camp Operations', NULL),
('f1200000-0000-4000-8000-0000000001e0'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve just inspected the oak woodland trail after the holiday weekend, and the soil around our oldest specimen trees is getting badly compacted by visitors stepping off the path for photos.
Nadia: I noticed that too. Wooden fences would spoil the natural look of the grove, though, wouldn''t they?
Curator: Agreed—tall barriers look ugly in a botanical setting. Instead, let''s lay low split-log borders along the path edges and plant prickly native ferns right beside them. People naturally stay on the gravel when the verge looks slightly wild.
Nadia: That''s clever—it guides foot traffic subtly while boosting local biodiversity.

Extract 2
Camp Director: Tom, our kitchen food-waste bin was nearly overflowing after last week''s youth camp, and hauling extra rubbish bags down the mountain road is costing us a fortune.
Tom: I tracked what was being thrown away each evening. Almost seventy percent of the leftovers came from oversized lunch portions on Tuesday and Wednesday, when campers were too tired after morning hikes to finish big plates of pasta.
Camp Director: So should we serve smaller meals across the board?
Tom: Not quite—let''s keep the same total food budget, switch to self-serve buffet trays with smaller ladles, and allow second helpings. That way active teenagers still eat plenty without half-full plates going in the bin.

Extract 3
Volunteer: Excuse me, Ranger, a group of teenagers just asked if they can light a small portable stove near the cedar grove to boil water for noodles. The weather''s been damp, so is that okay?
Ranger: Even after light rain, dry pine needles underneath the cedars stay tinder-dry and can catch fire from a single spark. Camp stoves are strictly restricted to the gravel pads beside the main shelter.
Volunteer: Got it—I''ll walk them back to the shelter pads and show them where the water tap is.
Ranger: Thanks, and please remind them to douse any warm ashes thoroughly before packing up.', NULL, 'Extract 1: Why do they choose split-log borders and ferns over tall fences?', '["Fences are too expensive to install.","Logs and ferns preserve the natural appearance.","Rangers need quick access to the trees.","Fences require frequent painting."]'::jsonb, 'Logs and ferns preserve the natural appearance.', 'They agree tall barriers look ugly, whereas logs and ferns guide visitors subtly while looking natural.', 'medium', 'ml-l-14-p5', 'Discussions on Trail Conservation & Camp Operations', NULL),
('f1200000-0000-4000-8000-0000000001e1'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve just inspected the oak woodland trail after the holiday weekend, and the soil around our oldest specimen trees is getting badly compacted by visitors stepping off the path for photos.
Nadia: I noticed that too. Wooden fences would spoil the natural look of the grove, though, wouldn''t they?
Curator: Agreed—tall barriers look ugly in a botanical setting. Instead, let''s lay low split-log borders along the path edges and plant prickly native ferns right beside them. People naturally stay on the gravel when the verge looks slightly wild.
Nadia: That''s clever—it guides foot traffic subtly while boosting local biodiversity.

Extract 2
Camp Director: Tom, our kitchen food-waste bin was nearly overflowing after last week''s youth camp, and hauling extra rubbish bags down the mountain road is costing us a fortune.
Tom: I tracked what was being thrown away each evening. Almost seventy percent of the leftovers came from oversized lunch portions on Tuesday and Wednesday, when campers were too tired after morning hikes to finish big plates of pasta.
Camp Director: So should we serve smaller meals across the board?
Tom: Not quite—let''s keep the same total food budget, switch to self-serve buffet trays with smaller ladles, and allow second helpings. That way active teenagers still eat plenty without half-full plates going in the bin.

Extract 3
Volunteer: Excuse me, Ranger, a group of teenagers just asked if they can light a small portable stove near the cedar grove to boil water for noodles. The weather''s been damp, so is that okay?
Ranger: Even after light rain, dry pine needles underneath the cedars stay tinder-dry and can catch fire from a single spark. Camp stoves are strictly restricted to the gravel pads beside the main shelter.
Volunteer: Got it—I''ll walk them back to the shelter pads and show them where the water tap is.
Ranger: Thanks, and please remind them to douse any warm ashes thoroughly before packing up.', NULL, 'Extract 2: What caused most of the kitchen food waste last week?', '["Spoiled ingredients delivered late","Campers disliking the vegetarian menu","Overly large lunch portions served to tired hikers","Lack of refrigerated storage in the dining hall"]'::jsonb, 'Overly large lunch portions served to tired hikers', 'Tom found 70% of leftovers came from oversized lunch portions when campers were too tired to finish.', 'medium', 'ml-l-14-p5', 'Discussions on Trail Conservation & Camp Operations', NULL),
('f1200000-0000-4000-8000-0000000001e2'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve just inspected the oak woodland trail after the holiday weekend, and the soil around our oldest specimen trees is getting badly compacted by visitors stepping off the path for photos.
Nadia: I noticed that too. Wooden fences would spoil the natural look of the grove, though, wouldn''t they?
Curator: Agreed—tall barriers look ugly in a botanical setting. Instead, let''s lay low split-log borders along the path edges and plant prickly native ferns right beside them. People naturally stay on the gravel when the verge looks slightly wild.
Nadia: That''s clever—it guides foot traffic subtly while boosting local biodiversity.

Extract 2
Camp Director: Tom, our kitchen food-waste bin was nearly overflowing after last week''s youth camp, and hauling extra rubbish bags down the mountain road is costing us a fortune.
Tom: I tracked what was being thrown away each evening. Almost seventy percent of the leftovers came from oversized lunch portions on Tuesday and Wednesday, when campers were too tired after morning hikes to finish big plates of pasta.
Camp Director: So should we serve smaller meals across the board?
Tom: Not quite—let''s keep the same total food budget, switch to self-serve buffet trays with smaller ladles, and allow second helpings. That way active teenagers still eat plenty without half-full plates going in the bin.

Extract 3
Volunteer: Excuse me, Ranger, a group of teenagers just asked if they can light a small portable stove near the cedar grove to boil water for noodles. The weather''s been damp, so is that okay?
Ranger: Even after light rain, dry pine needles underneath the cedars stay tinder-dry and can catch fire from a single spark. Camp stoves are strictly restricted to the gravel pads beside the main shelter.
Volunteer: Got it—I''ll walk them back to the shelter pads and show them where the water tap is.
Ranger: Thanks, and please remind them to douse any warm ashes thoroughly before packing up.', NULL, 'Extract 2: How does Tom propose to cut food waste without leaving campers hungry?', '["Replace hot lunches with packed sandwiches","Use self-serve trays with smaller ladles and allow seconds","Reduce the weekly food budget by half","Serve dinner earlier in the evening"]'::jsonb, 'Use self-serve trays with smaller ladles and allow seconds', 'Tom suggests self-serve buffet trays with smaller ladles while allowing second helpings.', 'medium', 'ml-l-14-p5', 'Discussions on Trail Conservation & Camp Operations', NULL),
('f1200000-0000-4000-8000-0000000001e3'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve just inspected the oak woodland trail after the holiday weekend, and the soil around our oldest specimen trees is getting badly compacted by visitors stepping off the path for photos.
Nadia: I noticed that too. Wooden fences would spoil the natural look of the grove, though, wouldn''t they?
Curator: Agreed—tall barriers look ugly in a botanical setting. Instead, let''s lay low split-log borders along the path edges and plant prickly native ferns right beside them. People naturally stay on the gravel when the verge looks slightly wild.
Nadia: That''s clever—it guides foot traffic subtly while boosting local biodiversity.

Extract 2
Camp Director: Tom, our kitchen food-waste bin was nearly overflowing after last week''s youth camp, and hauling extra rubbish bags down the mountain road is costing us a fortune.
Tom: I tracked what was being thrown away each evening. Almost seventy percent of the leftovers came from oversized lunch portions on Tuesday and Wednesday, when campers were too tired after morning hikes to finish big plates of pasta.
Camp Director: So should we serve smaller meals across the board?
Tom: Not quite—let''s keep the same total food budget, switch to self-serve buffet trays with smaller ladles, and allow second helpings. That way active teenagers still eat plenty without half-full plates going in the bin.

Extract 3
Volunteer: Excuse me, Ranger, a group of teenagers just asked if they can light a small portable stove near the cedar grove to boil water for noodles. The weather''s been damp, so is that okay?
Ranger: Even after light rain, dry pine needles underneath the cedars stay tinder-dry and can catch fire from a single spark. Camp stoves are strictly restricted to the gravel pads beside the main shelter.
Volunteer: Got it—I''ll walk them back to the shelter pads and show them where the water tap is.
Ranger: Thanks, and please remind them to douse any warm ashes thoroughly before packing up.', NULL, 'Extract 3: Why does the ranger forbid using a portable stove near the cedar grove?', '["The smoke disturbs nesting birds.","Dry needles beneath the trees remain a fire hazard.","The grove is reserved for guided tours.","Gas canisters are banned anywhere in the park."]'::jsonb, 'Dry needles beneath the trees remain a fire hazard.', 'The ranger explains that dry pine needles underneath the cedars stay tinder-dry even after light rain.', 'medium', 'ml-l-14-p5', 'Discussions on Trail Conservation & Camp Operations', NULL),
('f1200000-0000-4000-8000-0000000001e4'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve just inspected the oak woodland trail after the holiday weekend, and the soil around our oldest specimen trees is getting badly compacted by visitors stepping off the path for photos.
Nadia: I noticed that too. Wooden fences would spoil the natural look of the grove, though, wouldn''t they?
Curator: Agreed—tall barriers look ugly in a botanical setting. Instead, let''s lay low split-log borders along the path edges and plant prickly native ferns right beside them. People naturally stay on the gravel when the verge looks slightly wild.
Nadia: That''s clever—it guides foot traffic subtly while boosting local biodiversity.

Extract 2
Camp Director: Tom, our kitchen food-waste bin was nearly overflowing after last week''s youth camp, and hauling extra rubbish bags down the mountain road is costing us a fortune.
Tom: I tracked what was being thrown away each evening. Almost seventy percent of the leftovers came from oversized lunch portions on Tuesday and Wednesday, when campers were too tired after morning hikes to finish big plates of pasta.
Camp Director: So should we serve smaller meals across the board?
Tom: Not quite—let''s keep the same total food budget, switch to self-serve buffet trays with smaller ladles, and allow second helpings. That way active teenagers still eat plenty without half-full plates going in the bin.

Extract 3
Volunteer: Excuse me, Ranger, a group of teenagers just asked if they can light a small portable stove near the cedar grove to boil water for noodles. The weather''s been damp, so is that okay?
Ranger: Even after light rain, dry pine needles underneath the cedars stay tinder-dry and can catch fire from a single spark. Camp stoves are strictly restricted to the gravel pads beside the main shelter.
Volunteer: Got it—I''ll walk them back to the shelter pads and show them where the water tap is.
Ranger: Thanks, and please remind them to douse any warm ashes thoroughly before packing up.', NULL, 'Extract 3: Where are campers permitted to use camp stoves?', '["Along the lakeside gravel beach","On the gravel pads beside the main shelter","Inside the timber visitor center","At any marked picnic bench"]'::jsonb, 'On the gravel pads beside the main shelter', 'Camp stoves are strictly restricted to the gravel pads beside the main shelter.', 'medium', 'ml-l-14-p5', 'Discussions on Trail Conservation & Camp Operations', NULL),
('f1200000-0000-4000-8000-0000000001e5'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. In today''s forestry seminar, we are exploring how botanical gardens and arboretums are shifting from passive living museums into active laboratories for climate adaptation—specifically through a controversial strategy known as assisted migration.

Historically, arboretums were established to display exotic specimens collected from distant continents, arranged neatly by taxonomy or aesthetic appeal. Yet over the past two decades, rapidly warming summers and unpredictable spring frosts have pushed many native tree species beyond their physiological limits. Unlike birds or mammals, mature forests cannot simply pick up and walk northward when local temperatures rise; natural seed dispersal by wind or rodents moves a tree''s range by only a few hundred metres per decade.

To bridge this gap, foresters are testing assisted migration: deliberately planting seedlings from warmer, drier southern populations into cooler northern sites where future climate models predict they will thrive over the coming century. Arboretums are uniquely suited for these long-term trials because their grounds already contain detailed soil maps, automated weather stations, and trained horticulturists who can monitor survival rates and root growth year by year.

However, the practice sparks heated ecological debate. Critics warn that moving a tree species—even a few hundred kilometres—risks introducing unfamiliar pests or fungal pathogens to vulnerable northern ecosystems. Furthermore, a tree that flourishes in warmer temperatures might still suffer severe damage from shorter winter daylengths or late-season freezes. Consequently, responsible arboretums quarantine incoming saplings in screened nurseries for at least twelve months before planting them in open woodland plots.

Another crucial factor is genetic diversity. Rather than cloning a single hardy parent tree, botanists gather acorns and cones from dozens of wild stands across varying elevations. Maintaining a broad genetic pool ensures that at least some young offspring possess the biological resilience needed to withstand sudden summer droughts, soil erosion, or seasonal bark-beetle outbreaks.

Equally important is public communication. When visitors walk past a newly planted trial plot, clear interpretive signs explain why familiar local species are being supplemented with southern cousins, and how long-term forestry data are collected. By inviting local school groups, university students, and amateur naturalists to log bud-burst dates and leaf-fall timing each spring and autumn, arboretums turn climate research into a shared civic project that builds public trust. Ultimately, while assisted migration cannot replace deep, immediate cuts in global carbon emissions, it offers our forest ecosystems valuable breathing room and practical resilience while the wider climate gradually stabilizes.', NULL, 'Natural seed dispersal by wind or rodents shifts a forest''s range by only a few hundred ______ per decade. (ONE WORD ONLY)', NULL, 'metres', 'The lecture states natural dispersal moves a tree''s range by ''only a few hundred metres per decade.''', 'hard', 'ml-l-14-p6', 'Lecture: Assisted Migration in Modern Arboretums', NULL),
('f1200000-0000-4000-8000-0000000001e6'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. In today''s forestry seminar, we are exploring how botanical gardens and arboretums are shifting from passive living museums into active laboratories for climate adaptation—specifically through a controversial strategy known as assisted migration.

Historically, arboretums were established to display exotic specimens collected from distant continents, arranged neatly by taxonomy or aesthetic appeal. Yet over the past two decades, rapidly warming summers and unpredictable spring frosts have pushed many native tree species beyond their physiological limits. Unlike birds or mammals, mature forests cannot simply pick up and walk northward when local temperatures rise; natural seed dispersal by wind or rodents moves a tree''s range by only a few hundred metres per decade.

To bridge this gap, foresters are testing assisted migration: deliberately planting seedlings from warmer, drier southern populations into cooler northern sites where future climate models predict they will thrive over the coming century. Arboretums are uniquely suited for these long-term trials because their grounds already contain detailed soil maps, automated weather stations, and trained horticulturists who can monitor survival rates and root growth year by year.

However, the practice sparks heated ecological debate. Critics warn that moving a tree species—even a few hundred kilometres—risks introducing unfamiliar pests or fungal pathogens to vulnerable northern ecosystems. Furthermore, a tree that flourishes in warmer temperatures might still suffer severe damage from shorter winter daylengths or late-season freezes. Consequently, responsible arboretums quarantine incoming saplings in screened nurseries for at least twelve months before planting them in open woodland plots.

Another crucial factor is genetic diversity. Rather than cloning a single hardy parent tree, botanists gather acorns and cones from dozens of wild stands across varying elevations. Maintaining a broad genetic pool ensures that at least some young offspring possess the biological resilience needed to withstand sudden summer droughts, soil erosion, or seasonal bark-beetle outbreaks.

Equally important is public communication. When visitors walk past a newly planted trial plot, clear interpretive signs explain why familiar local species are being supplemented with southern cousins, and how long-term forestry data are collected. By inviting local school groups, university students, and amateur naturalists to log bud-burst dates and leaf-fall timing each spring and autumn, arboretums turn climate research into a shared civic project that builds public trust. Ultimately, while assisted migration cannot replace deep, immediate cuts in global carbon emissions, it offers our forest ecosystems valuable breathing room and practical resilience while the wider climate gradually stabilizes.', NULL, 'Arboretums are ideal for migration trials because they already have detailed soil maps and weather ______. (ONE WORD ONLY)', NULL, 'stations', 'Their grounds already contain detailed soil maps and ''automated weather stations.''', 'hard', 'ml-l-14-p6', 'Lecture: Assisted Migration in Modern Arboretums', NULL),
('f1200000-0000-4000-8000-0000000001e7'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. In today''s forestry seminar, we are exploring how botanical gardens and arboretums are shifting from passive living museums into active laboratories for climate adaptation—specifically through a controversial strategy known as assisted migration.

Historically, arboretums were established to display exotic specimens collected from distant continents, arranged neatly by taxonomy or aesthetic appeal. Yet over the past two decades, rapidly warming summers and unpredictable spring frosts have pushed many native tree species beyond their physiological limits. Unlike birds or mammals, mature forests cannot simply pick up and walk northward when local temperatures rise; natural seed dispersal by wind or rodents moves a tree''s range by only a few hundred metres per decade.

To bridge this gap, foresters are testing assisted migration: deliberately planting seedlings from warmer, drier southern populations into cooler northern sites where future climate models predict they will thrive over the coming century. Arboretums are uniquely suited for these long-term trials because their grounds already contain detailed soil maps, automated weather stations, and trained horticulturists who can monitor survival rates and root growth year by year.

However, the practice sparks heated ecological debate. Critics warn that moving a tree species—even a few hundred kilometres—risks introducing unfamiliar pests or fungal pathogens to vulnerable northern ecosystems. Furthermore, a tree that flourishes in warmer temperatures might still suffer severe damage from shorter winter daylengths or late-season freezes. Consequently, responsible arboretums quarantine incoming saplings in screened nurseries for at least twelve months before planting them in open woodland plots.

Another crucial factor is genetic diversity. Rather than cloning a single hardy parent tree, botanists gather acorns and cones from dozens of wild stands across varying elevations. Maintaining a broad genetic pool ensures that at least some young offspring possess the biological resilience needed to withstand sudden summer droughts, soil erosion, or seasonal bark-beetle outbreaks.

Equally important is public communication. When visitors walk past a newly planted trial plot, clear interpretive signs explain why familiar local species are being supplemented with southern cousins, and how long-term forestry data are collected. By inviting local school groups, university students, and amateur naturalists to log bud-burst dates and leaf-fall timing each spring and autumn, arboretums turn climate research into a shared civic project that builds public trust. Ultimately, while assisted migration cannot replace deep, immediate cuts in global carbon emissions, it offers our forest ecosystems valuable breathing room and practical resilience while the wider climate gradually stabilizes.', NULL, 'Critics fear relocated trees could bring unfamiliar pests or fungal ______ into northern woods. (ONE WORD ONLY)', NULL, 'pathogens', 'Critics warn of ''introducing unfamiliar pests or fungal pathogens to vulnerable northern ecosystems.''', 'hard', 'ml-l-14-p6', 'Lecture: Assisted Migration in Modern Arboretums', NULL),
('f1200000-0000-4000-8000-0000000001e8'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. In today''s forestry seminar, we are exploring how botanical gardens and arboretums are shifting from passive living museums into active laboratories for climate adaptation—specifically through a controversial strategy known as assisted migration.

Historically, arboretums were established to display exotic specimens collected from distant continents, arranged neatly by taxonomy or aesthetic appeal. Yet over the past two decades, rapidly warming summers and unpredictable spring frosts have pushed many native tree species beyond their physiological limits. Unlike birds or mammals, mature forests cannot simply pick up and walk northward when local temperatures rise; natural seed dispersal by wind or rodents moves a tree''s range by only a few hundred metres per decade.

To bridge this gap, foresters are testing assisted migration: deliberately planting seedlings from warmer, drier southern populations into cooler northern sites where future climate models predict they will thrive over the coming century. Arboretums are uniquely suited for these long-term trials because their grounds already contain detailed soil maps, automated weather stations, and trained horticulturists who can monitor survival rates and root growth year by year.

However, the practice sparks heated ecological debate. Critics warn that moving a tree species—even a few hundred kilometres—risks introducing unfamiliar pests or fungal pathogens to vulnerable northern ecosystems. Furthermore, a tree that flourishes in warmer temperatures might still suffer severe damage from shorter winter daylengths or late-season freezes. Consequently, responsible arboretums quarantine incoming saplings in screened nurseries for at least twelve months before planting them in open woodland plots.

Another crucial factor is genetic diversity. Rather than cloning a single hardy parent tree, botanists gather acorns and cones from dozens of wild stands across varying elevations. Maintaining a broad genetic pool ensures that at least some young offspring possess the biological resilience needed to withstand sudden summer droughts, soil erosion, or seasonal bark-beetle outbreaks.

Equally important is public communication. When visitors walk past a newly planted trial plot, clear interpretive signs explain why familiar local species are being supplemented with southern cousins, and how long-term forestry data are collected. By inviting local school groups, university students, and amateur naturalists to log bud-burst dates and leaf-fall timing each spring and autumn, arboretums turn climate research into a shared civic project that builds public trust. Ultimately, while assisted migration cannot replace deep, immediate cuts in global carbon emissions, it offers our forest ecosystems valuable breathing room and practical resilience while the wider climate gradually stabilizes.', NULL, 'To prevent disease spread, incoming saplings are kept in screened ______ for a year. (ONE WORD ONLY)', NULL, 'nurseries', 'Arboretums ''quarantine incoming saplings in screened nurseries for at least twelve months.''', 'hard', 'ml-l-14-p6', 'Lecture: Assisted Migration in Modern Arboretums', NULL),
('f1200000-0000-4000-8000-0000000001e9'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. In today''s forestry seminar, we are exploring how botanical gardens and arboretums are shifting from passive living museums into active laboratories for climate adaptation—specifically through a controversial strategy known as assisted migration.

Historically, arboretums were established to display exotic specimens collected from distant continents, arranged neatly by taxonomy or aesthetic appeal. Yet over the past two decades, rapidly warming summers and unpredictable spring frosts have pushed many native tree species beyond their physiological limits. Unlike birds or mammals, mature forests cannot simply pick up and walk northward when local temperatures rise; natural seed dispersal by wind or rodents moves a tree''s range by only a few hundred metres per decade.

To bridge this gap, foresters are testing assisted migration: deliberately planting seedlings from warmer, drier southern populations into cooler northern sites where future climate models predict they will thrive over the coming century. Arboretums are uniquely suited for these long-term trials because their grounds already contain detailed soil maps, automated weather stations, and trained horticulturists who can monitor survival rates and root growth year by year.

However, the practice sparks heated ecological debate. Critics warn that moving a tree species—even a few hundred kilometres—risks introducing unfamiliar pests or fungal pathogens to vulnerable northern ecosystems. Furthermore, a tree that flourishes in warmer temperatures might still suffer severe damage from shorter winter daylengths or late-season freezes. Consequently, responsible arboretums quarantine incoming saplings in screened nurseries for at least twelve months before planting them in open woodland plots.

Another crucial factor is genetic diversity. Rather than cloning a single hardy parent tree, botanists gather acorns and cones from dozens of wild stands across varying elevations. Maintaining a broad genetic pool ensures that at least some young offspring possess the biological resilience needed to withstand sudden summer droughts, soil erosion, or seasonal bark-beetle outbreaks.

Equally important is public communication. When visitors walk past a newly planted trial plot, clear interpretive signs explain why familiar local species are being supplemented with southern cousins, and how long-term forestry data are collected. By inviting local school groups, university students, and amateur naturalists to log bud-burst dates and leaf-fall timing each spring and autumn, arboretums turn climate research into a shared civic project that builds public trust. Ultimately, while assisted migration cannot replace deep, immediate cuts in global carbon emissions, it offers our forest ecosystems valuable breathing room and practical resilience while the wider climate gradually stabilizes.', NULL, 'Botanists collect seeds across different elevations to preserve a wide ______ pool. (ONE WORD ONLY)', NULL, 'genetic', 'Maintaining a broad ''genetic pool'' ensures resilience against droughts and beetles.', 'hard', 'ml-l-14-p6', 'Lecture: Assisted Migration in Modern Arboretums', NULL),
('f1200000-0000-4000-8000-0000000001ea'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. In today''s forestry seminar, we are exploring how botanical gardens and arboretums are shifting from passive living museums into active laboratories for climate adaptation—specifically through a controversial strategy known as assisted migration.

Historically, arboretums were established to display exotic specimens collected from distant continents, arranged neatly by taxonomy or aesthetic appeal. Yet over the past two decades, rapidly warming summers and unpredictable spring frosts have pushed many native tree species beyond their physiological limits. Unlike birds or mammals, mature forests cannot simply pick up and walk northward when local temperatures rise; natural seed dispersal by wind or rodents moves a tree''s range by only a few hundred metres per decade.

To bridge this gap, foresters are testing assisted migration: deliberately planting seedlings from warmer, drier southern populations into cooler northern sites where future climate models predict they will thrive over the coming century. Arboretums are uniquely suited for these long-term trials because their grounds already contain detailed soil maps, automated weather stations, and trained horticulturists who can monitor survival rates and root growth year by year.

However, the practice sparks heated ecological debate. Critics warn that moving a tree species—even a few hundred kilometres—risks introducing unfamiliar pests or fungal pathogens to vulnerable northern ecosystems. Furthermore, a tree that flourishes in warmer temperatures might still suffer severe damage from shorter winter daylengths or late-season freezes. Consequently, responsible arboretums quarantine incoming saplings in screened nurseries for at least twelve months before planting them in open woodland plots.

Another crucial factor is genetic diversity. Rather than cloning a single hardy parent tree, botanists gather acorns and cones from dozens of wild stands across varying elevations. Maintaining a broad genetic pool ensures that at least some young offspring possess the biological resilience needed to withstand sudden summer droughts, soil erosion, or seasonal bark-beetle outbreaks.

Equally important is public communication. When visitors walk past a newly planted trial plot, clear interpretive signs explain why familiar local species are being supplemented with southern cousins, and how long-term forestry data are collected. By inviting local school groups, university students, and amateur naturalists to log bud-burst dates and leaf-fall timing each spring and autumn, arboretums turn climate research into a shared civic project that builds public trust. Ultimately, while assisted migration cannot replace deep, immediate cuts in global carbon emissions, it offers our forest ecosystems valuable breathing room and practical resilience while the wider climate gradually stabilizes.', NULL, 'Citizen volunteers help researchers by recording when tree buds open each ______. (ONE WORD ONLY)', NULL, 'spring', 'School groups and naturalists ''log bud-burst dates each spring.''', 'hard', 'ml-l-14-p6', 'Lecture: Assisted Migration in Modern Arboretums', NULL)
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
