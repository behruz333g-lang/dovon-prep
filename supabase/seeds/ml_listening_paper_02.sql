-- Multilevel Listening Paper 2 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-000000000024'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, is the tropical conservatory open today? The sign by the gate looked a bit unclear.
Guide: The main palm dome is open as usual, yes, though the fern gallery on the upper level is closed for misting-pipe repairs until tomorrow morning.

Extract 2
Student: Hi, I''m exhibiting a solar-powered water filter at the science fair. Where do I plug in my display monitor?
Coordinator: Each booth in Hall A has a power strip under the table. If you need an extension lead, grab one from the blue crate behind the stage, not the red one—those are for audio technicians.

Extract 3
Woman: Are you coming to the orchid photography walk at three?
Man: I''d love to, except my camera battery died on the train. I brought a spare, though it''s in my backpack at the cloakroom. Give me five minutes to fetch it and I''ll meet you by the lily pond.

Extract 4
Announcement: Parents and school groups, please note that the robotics demonstration originally scheduled for the courtyard has been moved inside the lecture theatre due to sudden wind gusts. Seats are available on a first-come, first-served basis.

Extract 5
Boy: Look at these carnivorous plants! Can we touch the leaves to see them snap shut?
Volunteer: Better not, actually. Triggering the traps without an insect inside wastes the plant''s energy and can damage the leaf. You can watch a slow-motion video on the tablet right next to the glass case, though.

Extract 6
Customer: Two herbal teas and a slice of lemon cake, please.
Cashier: That''ll be nine pounds fifty. Oh, if you''re wearing a science fair visitor badge, you get ten percent off hot drinks—let me just apply that discount for you.

Extract 7
Woman: Hi, I bought a potted rosemary plant at the garden shop an hour ago, and I think I left it on a bench near the rose arbour.
Staff: Let''s see... someone brought in a lavender pot and a small rosemary plant. Yours is the one in a terracotta pot, right? It''s right here behind the counter.

Extract 8
Man: Excuse me, which exit leads fastest to the metro station?
Woman: Don''t go back through the main south gate—that path loops around the lake. Take the narrow east turnstile beside the herb garden; you''ll reach the station in four minutes.', NULL, 'Extract 1: Which part of the tropical conservatory is currently closed?', '["The main palm dome","The upper fern gallery","The entrance gift shop","The cactus pavilion"]'::jsonb, 'The upper fern gallery', 'The guide says the main palm dome is open, but the fern gallery on the upper level is closed for repairs.', 'easy', 'ml-l-02-p1', 'Everyday Situations at the Botanical Garden & Science Fair', NULL),
('f1200000-0000-4000-8000-000000000025'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, is the tropical conservatory open today? The sign by the gate looked a bit unclear.
Guide: The main palm dome is open as usual, yes, though the fern gallery on the upper level is closed for misting-pipe repairs until tomorrow morning.

Extract 2
Student: Hi, I''m exhibiting a solar-powered water filter at the science fair. Where do I plug in my display monitor?
Coordinator: Each booth in Hall A has a power strip under the table. If you need an extension lead, grab one from the blue crate behind the stage, not the red one—those are for audio technicians.

Extract 3
Woman: Are you coming to the orchid photography walk at three?
Man: I''d love to, except my camera battery died on the train. I brought a spare, though it''s in my backpack at the cloakroom. Give me five minutes to fetch it and I''ll meet you by the lily pond.

Extract 4
Announcement: Parents and school groups, please note that the robotics demonstration originally scheduled for the courtyard has been moved inside the lecture theatre due to sudden wind gusts. Seats are available on a first-come, first-served basis.

Extract 5
Boy: Look at these carnivorous plants! Can we touch the leaves to see them snap shut?
Volunteer: Better not, actually. Triggering the traps without an insect inside wastes the plant''s energy and can damage the leaf. You can watch a slow-motion video on the tablet right next to the glass case, though.

Extract 6
Customer: Two herbal teas and a slice of lemon cake, please.
Cashier: That''ll be nine pounds fifty. Oh, if you''re wearing a science fair visitor badge, you get ten percent off hot drinks—let me just apply that discount for you.

Extract 7
Woman: Hi, I bought a potted rosemary plant at the garden shop an hour ago, and I think I left it on a bench near the rose arbour.
Staff: Let''s see... someone brought in a lavender pot and a small rosemary plant. Yours is the one in a terracotta pot, right? It''s right here behind the counter.

Extract 8
Man: Excuse me, which exit leads fastest to the metro station?
Woman: Don''t go back through the main south gate—that path loops around the lake. Take the narrow east turnstile beside the herb garden; you''ll reach the station in four minutes.', NULL, 'Extract 2: Where should the student get an extension lead?', '["From the red crate","From the blue crate","From the registration desk","From an audio technician"]'::jsonb, 'From the blue crate', 'The coordinator tells the student to take an extension lead from the blue crate behind the stage.', 'easy', 'ml-l-02-p1', 'Everyday Situations at the Botanical Garden & Science Fair', NULL),
('f1200000-0000-4000-8000-000000000026'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, is the tropical conservatory open today? The sign by the gate looked a bit unclear.
Guide: The main palm dome is open as usual, yes, though the fern gallery on the upper level is closed for misting-pipe repairs until tomorrow morning.

Extract 2
Student: Hi, I''m exhibiting a solar-powered water filter at the science fair. Where do I plug in my display monitor?
Coordinator: Each booth in Hall A has a power strip under the table. If you need an extension lead, grab one from the blue crate behind the stage, not the red one—those are for audio technicians.

Extract 3
Woman: Are you coming to the orchid photography walk at three?
Man: I''d love to, except my camera battery died on the train. I brought a spare, though it''s in my backpack at the cloakroom. Give me five minutes to fetch it and I''ll meet you by the lily pond.

Extract 4
Announcement: Parents and school groups, please note that the robotics demonstration originally scheduled for the courtyard has been moved inside the lecture theatre due to sudden wind gusts. Seats are available on a first-come, first-served basis.

Extract 5
Boy: Look at these carnivorous plants! Can we touch the leaves to see them snap shut?
Volunteer: Better not, actually. Triggering the traps without an insect inside wastes the plant''s energy and can damage the leaf. You can watch a slow-motion video on the tablet right next to the glass case, though.

Extract 6
Customer: Two herbal teas and a slice of lemon cake, please.
Cashier: That''ll be nine pounds fifty. Oh, if you''re wearing a science fair visitor badge, you get ten percent off hot drinks—let me just apply that discount for you.

Extract 7
Woman: Hi, I bought a potted rosemary plant at the garden shop an hour ago, and I think I left it on a bench near the rose arbour.
Staff: Let''s see... someone brought in a lavender pot and a small rosemary plant. Yours is the one in a terracotta pot, right? It''s right here behind the counter.

Extract 8
Man: Excuse me, which exit leads fastest to the metro station?
Woman: Don''t go back through the main south gate—that path loops around the lake. Take the narrow east turnstile beside the herb garden; you''ll reach the station in four minutes.', NULL, 'Extract 3: Why does the man ask the woman to wait five minutes?', '["He needs to buy a new memory card.","He wants to get his spare battery from the cloakroom.","He is waiting for a train to arrive.","He needs to clean his camera lens."]'::jsonb, 'He wants to get his spare battery from the cloakroom.', 'His camera battery died, and his spare is in his backpack at the cloakroom.', 'easy', 'ml-l-02-p1', 'Everyday Situations at the Botanical Garden & Science Fair', NULL),
('f1200000-0000-4000-8000-000000000027'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, is the tropical conservatory open today? The sign by the gate looked a bit unclear.
Guide: The main palm dome is open as usual, yes, though the fern gallery on the upper level is closed for misting-pipe repairs until tomorrow morning.

Extract 2
Student: Hi, I''m exhibiting a solar-powered water filter at the science fair. Where do I plug in my display monitor?
Coordinator: Each booth in Hall A has a power strip under the table. If you need an extension lead, grab one from the blue crate behind the stage, not the red one—those are for audio technicians.

Extract 3
Woman: Are you coming to the orchid photography walk at three?
Man: I''d love to, except my camera battery died on the train. I brought a spare, though it''s in my backpack at the cloakroom. Give me five minutes to fetch it and I''ll meet you by the lily pond.

Extract 4
Announcement: Parents and school groups, please note that the robotics demonstration originally scheduled for the courtyard has been moved inside the lecture theatre due to sudden wind gusts. Seats are available on a first-come, first-served basis.

Extract 5
Boy: Look at these carnivorous plants! Can we touch the leaves to see them snap shut?
Volunteer: Better not, actually. Triggering the traps without an insect inside wastes the plant''s energy and can damage the leaf. You can watch a slow-motion video on the tablet right next to the glass case, though.

Extract 6
Customer: Two herbal teas and a slice of lemon cake, please.
Cashier: That''ll be nine pounds fifty. Oh, if you''re wearing a science fair visitor badge, you get ten percent off hot drinks—let me just apply that discount for you.

Extract 7
Woman: Hi, I bought a potted rosemary plant at the garden shop an hour ago, and I think I left it on a bench near the rose arbour.
Staff: Let''s see... someone brought in a lavender pot and a small rosemary plant. Yours is the one in a terracotta pot, right? It''s right here behind the counter.

Extract 8
Man: Excuse me, which exit leads fastest to the metro station?
Woman: Don''t go back through the main south gate—that path loops around the lake. Take the narrow east turnstile beside the herb garden; you''ll reach the station in four minutes.', NULL, 'Extract 4: Why was the robotics demonstration moved indoors?', '["The courtyard speakers broke.","The crowd was too large.","Strong winds made outdoor setup unsafe.","The robots needed darker lighting."]'::jsonb, 'Strong winds made outdoor setup unsafe.', 'The announcement cites ''sudden wind gusts'' as the reason for moving inside.', 'easy', 'ml-l-02-p1', 'Everyday Situations at the Botanical Garden & Science Fair', NULL),
('f1200000-0000-4000-8000-000000000028'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, is the tropical conservatory open today? The sign by the gate looked a bit unclear.
Guide: The main palm dome is open as usual, yes, though the fern gallery on the upper level is closed for misting-pipe repairs until tomorrow morning.

Extract 2
Student: Hi, I''m exhibiting a solar-powered water filter at the science fair. Where do I plug in my display monitor?
Coordinator: Each booth in Hall A has a power strip under the table. If you need an extension lead, grab one from the blue crate behind the stage, not the red one—those are for audio technicians.

Extract 3
Woman: Are you coming to the orchid photography walk at three?
Man: I''d love to, except my camera battery died on the train. I brought a spare, though it''s in my backpack at the cloakroom. Give me five minutes to fetch it and I''ll meet you by the lily pond.

Extract 4
Announcement: Parents and school groups, please note that the robotics demonstration originally scheduled for the courtyard has been moved inside the lecture theatre due to sudden wind gusts. Seats are available on a first-come, first-served basis.

Extract 5
Boy: Look at these carnivorous plants! Can we touch the leaves to see them snap shut?
Volunteer: Better not, actually. Triggering the traps without an insect inside wastes the plant''s energy and can damage the leaf. You can watch a slow-motion video on the tablet right next to the glass case, though.

Extract 6
Customer: Two herbal teas and a slice of lemon cake, please.
Cashier: That''ll be nine pounds fifty. Oh, if you''re wearing a science fair visitor badge, you get ten percent off hot drinks—let me just apply that discount for you.

Extract 7
Woman: Hi, I bought a potted rosemary plant at the garden shop an hour ago, and I think I left it on a bench near the rose arbour.
Staff: Let''s see... someone brought in a lavender pot and a small rosemary plant. Yours is the one in a terracotta pot, right? It''s right here behind the counter.

Extract 8
Man: Excuse me, which exit leads fastest to the metro station?
Woman: Don''t go back through the main south gate—that path loops around the lake. Take the narrow east turnstile beside the herb garden; you''ll reach the station in four minutes.', NULL, 'Extract 5: Why shouldn''t visitors touch the carnivorous plants?', '["The leaves have sharp thorns.","False triggers drain the plant''s energy.","The glass case is locked for cleaning.","The plants release a strong odour."]'::jsonb, 'False triggers drain the plant''s energy.', 'The volunteer explains that triggering traps without an insect wastes energy and can harm the leaf.', 'easy', 'ml-l-02-p1', 'Everyday Situations at the Botanical Garden & Science Fair', NULL),
('f1200000-0000-4000-8000-000000000029'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, is the tropical conservatory open today? The sign by the gate looked a bit unclear.
Guide: The main palm dome is open as usual, yes, though the fern gallery on the upper level is closed for misting-pipe repairs until tomorrow morning.

Extract 2
Student: Hi, I''m exhibiting a solar-powered water filter at the science fair. Where do I plug in my display monitor?
Coordinator: Each booth in Hall A has a power strip under the table. If you need an extension lead, grab one from the blue crate behind the stage, not the red one—those are for audio technicians.

Extract 3
Woman: Are you coming to the orchid photography walk at three?
Man: I''d love to, except my camera battery died on the train. I brought a spare, though it''s in my backpack at the cloakroom. Give me five minutes to fetch it and I''ll meet you by the lily pond.

Extract 4
Announcement: Parents and school groups, please note that the robotics demonstration originally scheduled for the courtyard has been moved inside the lecture theatre due to sudden wind gusts. Seats are available on a first-come, first-served basis.

Extract 5
Boy: Look at these carnivorous plants! Can we touch the leaves to see them snap shut?
Volunteer: Better not, actually. Triggering the traps without an insect inside wastes the plant''s energy and can damage the leaf. You can watch a slow-motion video on the tablet right next to the glass case, though.

Extract 6
Customer: Two herbal teas and a slice of lemon cake, please.
Cashier: That''ll be nine pounds fifty. Oh, if you''re wearing a science fair visitor badge, you get ten percent off hot drinks—let me just apply that discount for you.

Extract 7
Woman: Hi, I bought a potted rosemary plant at the garden shop an hour ago, and I think I left it on a bench near the rose arbour.
Staff: Let''s see... someone brought in a lavender pot and a small rosemary plant. Yours is the one in a terracotta pot, right? It''s right here behind the counter.

Extract 8
Man: Excuse me, which exit leads fastest to the metro station?
Woman: Don''t go back through the main south gate—that path loops around the lake. Take the narrow east turnstile beside the herb garden; you''ll reach the station in four minutes.', NULL, 'Extract 6: Why does the cashier adjust the price?', '["The lemon cake is on clearance.","The customer has a science fair badge.","One of the herbal teas was out of stock.","The customer is a garden member."]'::jsonb, 'The customer has a science fair badge.', 'Science fair visitor badges qualify for a ten percent discount on hot drinks.', 'easy', 'ml-l-02-p1', 'Everyday Situations at the Botanical Garden & Science Fair', NULL),
('f1200000-0000-4000-8000-00000000002a'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, is the tropical conservatory open today? The sign by the gate looked a bit unclear.
Guide: The main palm dome is open as usual, yes, though the fern gallery on the upper level is closed for misting-pipe repairs until tomorrow morning.

Extract 2
Student: Hi, I''m exhibiting a solar-powered water filter at the science fair. Where do I plug in my display monitor?
Coordinator: Each booth in Hall A has a power strip under the table. If you need an extension lead, grab one from the blue crate behind the stage, not the red one—those are for audio technicians.

Extract 3
Woman: Are you coming to the orchid photography walk at three?
Man: I''d love to, except my camera battery died on the train. I brought a spare, though it''s in my backpack at the cloakroom. Give me five minutes to fetch it and I''ll meet you by the lily pond.

Extract 4
Announcement: Parents and school groups, please note that the robotics demonstration originally scheduled for the courtyard has been moved inside the lecture theatre due to sudden wind gusts. Seats are available on a first-come, first-served basis.

Extract 5
Boy: Look at these carnivorous plants! Can we touch the leaves to see them snap shut?
Volunteer: Better not, actually. Triggering the traps without an insect inside wastes the plant''s energy and can damage the leaf. You can watch a slow-motion video on the tablet right next to the glass case, though.

Extract 6
Customer: Two herbal teas and a slice of lemon cake, please.
Cashier: That''ll be nine pounds fifty. Oh, if you''re wearing a science fair visitor badge, you get ten percent off hot drinks—let me just apply that discount for you.

Extract 7
Woman: Hi, I bought a potted rosemary plant at the garden shop an hour ago, and I think I left it on a bench near the rose arbour.
Staff: Let''s see... someone brought in a lavender pot and a small rosemary plant. Yours is the one in a terracotta pot, right? It''s right here behind the counter.

Extract 8
Man: Excuse me, which exit leads fastest to the metro station?
Woman: Don''t go back through the main south gate—that path loops around the lake. Take the narrow east turnstile beside the herb garden; you''ll reach the station in four minutes.', NULL, 'Extract 7: What did the woman leave on a bench?', '["A lavender plant","A watering can","A potted rosemary plant","A gardening book"]'::jsonb, 'A potted rosemary plant', 'She left a potted rosemary plant near the rose arbour, and staff confirm it is behind the counter.', 'easy', 'ml-l-02-p1', 'Everyday Situations at the Botanical Garden & Science Fair', NULL),
('f1200000-0000-4000-8000-00000000002b'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, is the tropical conservatory open today? The sign by the gate looked a bit unclear.
Guide: The main palm dome is open as usual, yes, though the fern gallery on the upper level is closed for misting-pipe repairs until tomorrow morning.

Extract 2
Student: Hi, I''m exhibiting a solar-powered water filter at the science fair. Where do I plug in my display monitor?
Coordinator: Each booth in Hall A has a power strip under the table. If you need an extension lead, grab one from the blue crate behind the stage, not the red one—those are for audio technicians.

Extract 3
Woman: Are you coming to the orchid photography walk at three?
Man: I''d love to, except my camera battery died on the train. I brought a spare, though it''s in my backpack at the cloakroom. Give me five minutes to fetch it and I''ll meet you by the lily pond.

Extract 4
Announcement: Parents and school groups, please note that the robotics demonstration originally scheduled for the courtyard has been moved inside the lecture theatre due to sudden wind gusts. Seats are available on a first-come, first-served basis.

Extract 5
Boy: Look at these carnivorous plants! Can we touch the leaves to see them snap shut?
Volunteer: Better not, actually. Triggering the traps without an insect inside wastes the plant''s energy and can damage the leaf. You can watch a slow-motion video on the tablet right next to the glass case, though.

Extract 6
Customer: Two herbal teas and a slice of lemon cake, please.
Cashier: That''ll be nine pounds fifty. Oh, if you''re wearing a science fair visitor badge, you get ten percent off hot drinks—let me just apply that discount for you.

Extract 7
Woman: Hi, I bought a potted rosemary plant at the garden shop an hour ago, and I think I left it on a bench near the rose arbour.
Staff: Let''s see... someone brought in a lavender pot and a small rosemary plant. Yours is the one in a terracotta pot, right? It''s right here behind the counter.

Extract 8
Man: Excuse me, which exit leads fastest to the metro station?
Woman: Don''t go back through the main south gate—that path loops around the lake. Take the narrow east turnstile beside the herb garden; you''ll reach the station in four minutes.', NULL, 'Extract 8: How should the man walk to the metro station?', '["Through the main south gate","Around the ornamental lake","Via the east turnstile by the herb garden","Along the north car park road"]'::jsonb, 'Via the east turnstile by the herb garden', 'The woman advises taking the narrow east turnstile beside the herb garden for a four-minute walk.', 'easy', 'ml-l-02-p1', 'Everyday Situations at the Botanical Garden & Science Fair', NULL),
('f1200000-0000-4000-8000-00000000002c'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome, young scientists and teachers, to the Greenwood Botanical Garden for this year''s Regional Science Fair. Before the judges begin their rounds, please listen carefully to these final arrangements.

First, all project posters must be mounted by eight-forty-five. We initially announced nine o''clock, but the opening keynote ran slightly early on the schedule, so please have everything pinned up fifteen minutes before nine.

Second, if your experiment involves liquids or soil samples, make sure you place a plastic tray underneath your equipment. The garden''s historic Pavilion has polished oak floors—well, actually, the side wings are stone, it''s the central hall that has oak—and any spills must be contained immediately.

Third, judges will visit each stand in pairs. Each team will have exactly seven minutes to present, followed by three minutes for questions. Please do not hand out printed booklets; judges prefer a single summary sheet—sorry, not even paper sheets this year, just display your QR code on the corner card so they can read your data digitally.

Fourth, lunch vouchers are included in your welcome envelope. Hot meals are served in the Glasshouse Café between twelve and two, and vegetarian options are clearly marked with a green leaf symbol.

Fifth, at three-thirty, everyone is invited to the Seed Vault Tour. Normally tickets cost twelve dollars, though exhibitors enter free if they show their name tag at the gate.

Finally, the awards ceremony will take place in the Auditorium at four-fifteen. Winning teams in each category will receive a telescope and a year-long pass to the botanical garden.', NULL, 'Exhibitors must finish mounting their posters by ______. (ONE WORD AND/OR A NUMBER)', NULL, 'eight-forty-five', 'Though 9:00 was initially announced, the speaker updates the deadline to eight-forty-five.', 'easy', 'ml-l-02-p2', 'Regional Science Fair Exhibitor Briefing', NULL),
('f1200000-0000-4000-8000-00000000002d'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome, young scientists and teachers, to the Greenwood Botanical Garden for this year''s Regional Science Fair. Before the judges begin their rounds, please listen carefully to these final arrangements.

First, all project posters must be mounted by eight-forty-five. We initially announced nine o''clock, but the opening keynote ran slightly early on the schedule, so please have everything pinned up fifteen minutes before nine.

Second, if your experiment involves liquids or soil samples, make sure you place a plastic tray underneath your equipment. The garden''s historic Pavilion has polished oak floors—well, actually, the side wings are stone, it''s the central hall that has oak—and any spills must be contained immediately.

Third, judges will visit each stand in pairs. Each team will have exactly seven minutes to present, followed by three minutes for questions. Please do not hand out printed booklets; judges prefer a single summary sheet—sorry, not even paper sheets this year, just display your QR code on the corner card so they can read your data digitally.

Fourth, lunch vouchers are included in your welcome envelope. Hot meals are served in the Glasshouse Café between twelve and two, and vegetarian options are clearly marked with a green leaf symbol.

Fifth, at three-thirty, everyone is invited to the Seed Vault Tour. Normally tickets cost twelve dollars, though exhibitors enter free if they show their name tag at the gate.

Finally, the awards ceremony will take place in the Auditorium at four-fifteen. Winning teams in each category will receive a telescope and a year-long pass to the botanical garden.', NULL, 'Projects with liquids or soil must sit on a ______ tray to protect the floor. (ONE WORD AND/OR A NUMBER)', NULL, 'plastic', 'Exhibitors are instructed to place a plastic tray underneath equipment with liquids or soil.', 'easy', 'ml-l-02-p2', 'Regional Science Fair Exhibitor Briefing', NULL),
('f1200000-0000-4000-8000-00000000002e'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome, young scientists and teachers, to the Greenwood Botanical Garden for this year''s Regional Science Fair. Before the judges begin their rounds, please listen carefully to these final arrangements.

First, all project posters must be mounted by eight-forty-five. We initially announced nine o''clock, but the opening keynote ran slightly early on the schedule, so please have everything pinned up fifteen minutes before nine.

Second, if your experiment involves liquids or soil samples, make sure you place a plastic tray underneath your equipment. The garden''s historic Pavilion has polished oak floors—well, actually, the side wings are stone, it''s the central hall that has oak—and any spills must be contained immediately.

Third, judges will visit each stand in pairs. Each team will have exactly seven minutes to present, followed by three minutes for questions. Please do not hand out printed booklets; judges prefer a single summary sheet—sorry, not even paper sheets this year, just display your QR code on the corner card so they can read your data digitally.

Fourth, lunch vouchers are included in your welcome envelope. Hot meals are served in the Glasshouse Café between twelve and two, and vegetarian options are clearly marked with a green leaf symbol.

Fifth, at three-thirty, everyone is invited to the Seed Vault Tour. Normally tickets cost twelve dollars, though exhibitors enter free if they show their name tag at the gate.

Finally, the awards ceremony will take place in the Auditorium at four-fifteen. Winning teams in each category will receive a telescope and a year-long pass to the botanical garden.', NULL, 'Teams are given ______ minutes to deliver their main presentation to the judges. (ONE WORD AND/OR A NUMBER)', NULL, 'seven', 'Each team has ''exactly seven minutes to present, followed by three minutes for questions.''', 'easy', 'ml-l-02-p2', 'Regional Science Fair Exhibitor Briefing', NULL),
('f1200000-0000-4000-8000-00000000002f'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome, young scientists and teachers, to the Greenwood Botanical Garden for this year''s Regional Science Fair. Before the judges begin their rounds, please listen carefully to these final arrangements.

First, all project posters must be mounted by eight-forty-five. We initially announced nine o''clock, but the opening keynote ran slightly early on the schedule, so please have everything pinned up fifteen minutes before nine.

Second, if your experiment involves liquids or soil samples, make sure you place a plastic tray underneath your equipment. The garden''s historic Pavilion has polished oak floors—well, actually, the side wings are stone, it''s the central hall that has oak—and any spills must be contained immediately.

Third, judges will visit each stand in pairs. Each team will have exactly seven minutes to present, followed by three minutes for questions. Please do not hand out printed booklets; judges prefer a single summary sheet—sorry, not even paper sheets this year, just display your QR code on the corner card so they can read your data digitally.

Fourth, lunch vouchers are included in your welcome envelope. Hot meals are served in the Glasshouse Café between twelve and two, and vegetarian options are clearly marked with a green leaf symbol.

Fifth, at three-thirty, everyone is invited to the Seed Vault Tour. Normally tickets cost twelve dollars, though exhibitors enter free if they show their name tag at the gate.

Finally, the awards ceremony will take place in the Auditorium at four-fifteen. Winning teams in each category will receive a telescope and a year-long pass to the botanical garden.', NULL, 'Vegetarian meals at the Glasshouse Café are indicated by a green ______ icon. (ONE WORD AND/OR A NUMBER)', NULL, 'leaf', 'Vegetarian options are marked with a green leaf symbol.', 'easy', 'ml-l-02-p2', 'Regional Science Fair Exhibitor Briefing', NULL),
('f1200000-0000-4000-8000-000000000030'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome, young scientists and teachers, to the Greenwood Botanical Garden for this year''s Regional Science Fair. Before the judges begin their rounds, please listen carefully to these final arrangements.

First, all project posters must be mounted by eight-forty-five. We initially announced nine o''clock, but the opening keynote ran slightly early on the schedule, so please have everything pinned up fifteen minutes before nine.

Second, if your experiment involves liquids or soil samples, make sure you place a plastic tray underneath your equipment. The garden''s historic Pavilion has polished oak floors—well, actually, the side wings are stone, it''s the central hall that has oak—and any spills must be contained immediately.

Third, judges will visit each stand in pairs. Each team will have exactly seven minutes to present, followed by three minutes for questions. Please do not hand out printed booklets; judges prefer a single summary sheet—sorry, not even paper sheets this year, just display your QR code on the corner card so they can read your data digitally.

Fourth, lunch vouchers are included in your welcome envelope. Hot meals are served in the Glasshouse Café between twelve and two, and vegetarian options are clearly marked with a green leaf symbol.

Fifth, at three-thirty, everyone is invited to the Seed Vault Tour. Normally tickets cost twelve dollars, though exhibitors enter free if they show their name tag at the gate.

Finally, the awards ceremony will take place in the Auditorium at four-fifteen. Winning teams in each category will receive a telescope and a year-long pass to the botanical garden.', NULL, 'Exhibitors can join the Seed Vault Tour at three-thirty without paying the usual ______-dollar fee. (ONE WORD AND/OR A NUMBER)', NULL, 'twelve', 'Normally tickets cost twelve dollars, but exhibitors enter free with their name tag.', 'easy', 'ml-l-02-p2', 'Regional Science Fair Exhibitor Briefing', NULL),
('f1200000-0000-4000-8000-000000000031'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome, young scientists and teachers, to the Greenwood Botanical Garden for this year''s Regional Science Fair. Before the judges begin their rounds, please listen carefully to these final arrangements.

First, all project posters must be mounted by eight-forty-five. We initially announced nine o''clock, but the opening keynote ran slightly early on the schedule, so please have everything pinned up fifteen minutes before nine.

Second, if your experiment involves liquids or soil samples, make sure you place a plastic tray underneath your equipment. The garden''s historic Pavilion has polished oak floors—well, actually, the side wings are stone, it''s the central hall that has oak—and any spills must be contained immediately.

Third, judges will visit each stand in pairs. Each team will have exactly seven minutes to present, followed by three minutes for questions. Please do not hand out printed booklets; judges prefer a single summary sheet—sorry, not even paper sheets this year, just display your QR code on the corner card so they can read your data digitally.

Fourth, lunch vouchers are included in your welcome envelope. Hot meals are served in the Glasshouse Café between twelve and two, and vegetarian options are clearly marked with a green leaf symbol.

Fifth, at three-thirty, everyone is invited to the Seed Vault Tour. Normally tickets cost twelve dollars, though exhibitors enter free if they show their name tag at the gate.

Finally, the awards ceremony will take place in the Auditorium at four-fifteen. Winning teams in each category will receive a telescope and a year-long pass to the botanical garden.', NULL, 'Category winners will receive a garden pass and a ______. (ONE WORD AND/OR A NUMBER)', NULL, 'telescope', 'Winning teams receive ''a telescope and a year-long pass to the botanical garden.''', 'easy', 'ml-l-02-p2', 'Regional Science Fair Exhibitor Briefing', NULL),
('f1200000-0000-4000-8000-000000000032'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Last spring I joined the garden''s pollinator count, where volunteers spend twenty minutes noting which bees visit lavender beds. Before I started, I assumed all bumblebees looked alike, yet within two weekends I could distinguish four local species just by their stripes. It completely changed how I look at my own backyard, because I suddenly noticed what kind of flowers were missing from my street.

Speaker 2: I appreciate the idea of inviting the public to record plant flowering dates, but I''m sceptical about how clean the data is. Last month I watched a group of teenagers guess the height of an oak sapling instead of using the measuring tape provided. Unless staff double-check every submission, researchers might end up building climate models on sloppy estimates.

Speaker 3: For me, the real value of citizen science isn''t the spreadsheet at the end—it''s getting my eight-year-old daughter away from screens on a Sunday morning. Counting ladybirds and logging leaf shapes makes her feel like a real biologist. Even if our notes only add a tiny drop to a huge database, the curiosity it sparks in kids is priceless.

Speaker 4: I volunteered to photograph invasive weeds along the riverbank, and honestly, the training workshop beforehand was far too brief. They handed us a laminated sheet and sent us out after ten minutes. Half the time I wasn''t sure whether I was looking at an invasive species or a harmless native lookalike, so I ended up skipping dozens of plants.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Inadequate preparation left them unsure how to identify specimens.
B. Participating sharpened their observation skills in daily life.
C. Doubtful about data accuracy when volunteers take shortcuts.
D. The main benefit is inspiring young children''s interest in nature.
E. Smartphone apps make uploading plant photos effortless.
F. Volunteer shifts are scheduled too early on weekends.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 1 learned to distinguish four bee species and started noticing what flowers were missing in their own street.', 'medium', 'ml-l-02-p3', 'Opinions on Citizen Science Projects in Botanical Gardens', NULL),
('f1200000-0000-4000-8000-000000000033'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Last spring I joined the garden''s pollinator count, where volunteers spend twenty minutes noting which bees visit lavender beds. Before I started, I assumed all bumblebees looked alike, yet within two weekends I could distinguish four local species just by their stripes. It completely changed how I look at my own backyard, because I suddenly noticed what kind of flowers were missing from my street.

Speaker 2: I appreciate the idea of inviting the public to record plant flowering dates, but I''m sceptical about how clean the data is. Last month I watched a group of teenagers guess the height of an oak sapling instead of using the measuring tape provided. Unless staff double-check every submission, researchers might end up building climate models on sloppy estimates.

Speaker 3: For me, the real value of citizen science isn''t the spreadsheet at the end—it''s getting my eight-year-old daughter away from screens on a Sunday morning. Counting ladybirds and logging leaf shapes makes her feel like a real biologist. Even if our notes only add a tiny drop to a huge database, the curiosity it sparks in kids is priceless.

Speaker 4: I volunteered to photograph invasive weeds along the riverbank, and honestly, the training workshop beforehand was far too brief. They handed us a laminated sheet and sent us out after ten minutes. Half the time I wasn''t sure whether I was looking at an invasive species or a harmless native lookalike, so I ended up skipping dozens of plants.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Inadequate preparation left them unsure how to identify specimens.
B. Participating sharpened their observation skills in daily life.
C. Doubtful about data accuracy when volunteers take shortcuts.
D. The main benefit is inspiring young children''s interest in nature.
E. Smartphone apps make uploading plant photos effortless.
F. Volunteer shifts are scheduled too early on weekends.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 2 worries that volunteers guessing measurements could lead to inaccurate research data.', 'medium', 'ml-l-02-p3', 'Opinions on Citizen Science Projects in Botanical Gardens', NULL),
('f1200000-0000-4000-8000-000000000034'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Last spring I joined the garden''s pollinator count, where volunteers spend twenty minutes noting which bees visit lavender beds. Before I started, I assumed all bumblebees looked alike, yet within two weekends I could distinguish four local species just by their stripes. It completely changed how I look at my own backyard, because I suddenly noticed what kind of flowers were missing from my street.

Speaker 2: I appreciate the idea of inviting the public to record plant flowering dates, but I''m sceptical about how clean the data is. Last month I watched a group of teenagers guess the height of an oak sapling instead of using the measuring tape provided. Unless staff double-check every submission, researchers might end up building climate models on sloppy estimates.

Speaker 3: For me, the real value of citizen science isn''t the spreadsheet at the end—it''s getting my eight-year-old daughter away from screens on a Sunday morning. Counting ladybirds and logging leaf shapes makes her feel like a real biologist. Even if our notes only add a tiny drop to a huge database, the curiosity it sparks in kids is priceless.

Speaker 4: I volunteered to photograph invasive weeds along the riverbank, and honestly, the training workshop beforehand was far too brief. They handed us a laminated sheet and sent us out after ten minutes. Half the time I wasn''t sure whether I was looking at an invasive species or a harmless native lookalike, so I ended up skipping dozens of plants.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Inadequate preparation left them unsure how to identify specimens.
B. Participating sharpened their observation skills in daily life.
C. Doubtful about data accuracy when volunteers take shortcuts.
D. The main benefit is inspiring young children''s interest in nature.
E. Smartphone apps make uploading plant photos effortless.
F. Volunteer shifts are scheduled too early on weekends.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 3 values how counting ladybirds sparks curiosity in their eight-year-old daughter.', 'medium', 'ml-l-02-p3', 'Opinions on Citizen Science Projects in Botanical Gardens', NULL),
('f1200000-0000-4000-8000-000000000035'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Last spring I joined the garden''s pollinator count, where volunteers spend twenty minutes noting which bees visit lavender beds. Before I started, I assumed all bumblebees looked alike, yet within two weekends I could distinguish four local species just by their stripes. It completely changed how I look at my own backyard, because I suddenly noticed what kind of flowers were missing from my street.

Speaker 2: I appreciate the idea of inviting the public to record plant flowering dates, but I''m sceptical about how clean the data is. Last month I watched a group of teenagers guess the height of an oak sapling instead of using the measuring tape provided. Unless staff double-check every submission, researchers might end up building climate models on sloppy estimates.

Speaker 3: For me, the real value of citizen science isn''t the spreadsheet at the end—it''s getting my eight-year-old daughter away from screens on a Sunday morning. Counting ladybirds and logging leaf shapes makes her feel like a real biologist. Even if our notes only add a tiny drop to a huge database, the curiosity it sparks in kids is priceless.

Speaker 4: I volunteered to photograph invasive weeds along the riverbank, and honestly, the training workshop beforehand was far too brief. They handed us a laminated sheet and sent us out after ten minutes. Half the time I wasn''t sure whether I was looking at an invasive species or a harmless native lookalike, so I ended up skipping dozens of plants.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Inadequate preparation left them unsure how to identify specimens.
B. Participating sharpened their observation skills in daily life.
C. Doubtful about data accuracy when volunteers take shortcuts.
D. The main benefit is inspiring young children''s interest in nature.
E. Smartphone apps make uploading plant photos effortless.
F. Volunteer shifts are scheduled too early on weekends.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 4 says the ten-minute training was too brief, leaving them unsure about invasive versus native lookalikes.', 'medium', 'ml-l-02-p3', 'Opinions on Citizen Science Projects in Botanical Gardens', NULL),
('f1200000-0000-4000-8000-000000000036'::uuid, 'multilevel', 'listening', 4, 'matching', 'Hello everyone! Let''s orient ourselves on the Greenwood Botanical Garden map before you explore the Science Fair stalls.

You''ve come through the Visitor Gate at the bottom center, right past the Ticket Booth. Looking straight ahead into the heart of the garden, you''ll see the Ornamental Fountain in the center, and over in the bottom-left corner sits the Rose Arbour.

If you''re eager to see the Solar Energy Demos first, turn right immediately after the Ticket Booth—they''re set up in the bottom-right lawn, where there''s plenty of direct sunlight.

Now, walk back toward the Rose Arbour on the left and take the western path heading north. Just above the Rose Arbour in the middle-left section is the Desert Cactus Dome, easy to spot by its glass pyramid roof. Keep walking north past the Cactus Dome into the top-left corner, and you''ll reach the Seed Bank Lab, where botanists store rare alpine seeds at freezing temperatures.

Heading east along the northern border, directly above the Ornamental Fountain at the top-center of the map, stands the Main Science Tent, hosting the robotics and chemistry booths. Continue further east into the top-right corner to find the Butterfly House—please remember to close the double mesh doors behind you.

Finally, walk south down the eastern path. In the middle-right area, directly across the Ornamental Fountain from the Desert Cactus Dome, is the Compost & Soil Workshop. And if you need a quiet break, the Herbal Tea Pavilion sits just between the Rose Arbour and the Ornamental Fountain in the center-left.', NULL, 'Where are the Solar Energy Demos located?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'Turning right immediately after the Ticket Booth leads to the bottom-right lawn, which is Zone F.', 'medium', 'ml-l-02-p4', 'Greenwood Botanical Garden & Science Fair Map', '{"title":"Greenwood Botanical Garden — Science Fair Grounds","entrance":"Visitor Gate (Bottom Center)","landmarks":["Ticket Booth (just inside Visitor Gate)","Ornamental Fountain (center)","Rose Arbour (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner behind the Desert Dome"},{"label":"B","position":"top-center","hint":"Directly north of the Ornamental Fountain"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West path above the Rose Arbour"},{"label":"E","position":"middle-right","hint":"East path opposite Zone D"},{"label":"F","position":"bottom-right","hint":"East of the Visitor Gate"},{"label":"G","position":"center-left","hint":"Between Rose Arbour and Ornamental Fountain"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000037'::uuid, 'multilevel', 'listening', 4, 'matching', 'Hello everyone! Let''s orient ourselves on the Greenwood Botanical Garden map before you explore the Science Fair stalls.

You''ve come through the Visitor Gate at the bottom center, right past the Ticket Booth. Looking straight ahead into the heart of the garden, you''ll see the Ornamental Fountain in the center, and over in the bottom-left corner sits the Rose Arbour.

If you''re eager to see the Solar Energy Demos first, turn right immediately after the Ticket Booth—they''re set up in the bottom-right lawn, where there''s plenty of direct sunlight.

Now, walk back toward the Rose Arbour on the left and take the western path heading north. Just above the Rose Arbour in the middle-left section is the Desert Cactus Dome, easy to spot by its glass pyramid roof. Keep walking north past the Cactus Dome into the top-left corner, and you''ll reach the Seed Bank Lab, where botanists store rare alpine seeds at freezing temperatures.

Heading east along the northern border, directly above the Ornamental Fountain at the top-center of the map, stands the Main Science Tent, hosting the robotics and chemistry booths. Continue further east into the top-right corner to find the Butterfly House—please remember to close the double mesh doors behind you.

Finally, walk south down the eastern path. In the middle-right area, directly across the Ornamental Fountain from the Desert Cactus Dome, is the Compost & Soil Workshop. And if you need a quiet break, the Herbal Tea Pavilion sits just between the Rose Arbour and the Ornamental Fountain in the center-left.', NULL, 'Which zone marks the Desert Cactus Dome?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Just above the Rose Arbour in the middle-left section is Zone D.', 'medium', 'ml-l-02-p4', 'Greenwood Botanical Garden & Science Fair Map', '{"title":"Greenwood Botanical Garden — Science Fair Grounds","entrance":"Visitor Gate (Bottom Center)","landmarks":["Ticket Booth (just inside Visitor Gate)","Ornamental Fountain (center)","Rose Arbour (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner behind the Desert Dome"},{"label":"B","position":"top-center","hint":"Directly north of the Ornamental Fountain"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West path above the Rose Arbour"},{"label":"E","position":"middle-right","hint":"East path opposite Zone D"},{"label":"F","position":"bottom-right","hint":"East of the Visitor Gate"},{"label":"G","position":"center-left","hint":"Between Rose Arbour and Ornamental Fountain"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000038'::uuid, 'multilevel', 'listening', 4, 'matching', 'Hello everyone! Let''s orient ourselves on the Greenwood Botanical Garden map before you explore the Science Fair stalls.

You''ve come through the Visitor Gate at the bottom center, right past the Ticket Booth. Looking straight ahead into the heart of the garden, you''ll see the Ornamental Fountain in the center, and over in the bottom-left corner sits the Rose Arbour.

If you''re eager to see the Solar Energy Demos first, turn right immediately after the Ticket Booth—they''re set up in the bottom-right lawn, where there''s plenty of direct sunlight.

Now, walk back toward the Rose Arbour on the left and take the western path heading north. Just above the Rose Arbour in the middle-left section is the Desert Cactus Dome, easy to spot by its glass pyramid roof. Keep walking north past the Cactus Dome into the top-left corner, and you''ll reach the Seed Bank Lab, where botanists store rare alpine seeds at freezing temperatures.

Heading east along the northern border, directly above the Ornamental Fountain at the top-center of the map, stands the Main Science Tent, hosting the robotics and chemistry booths. Continue further east into the top-right corner to find the Butterfly House—please remember to close the double mesh doors behind you.

Finally, walk south down the eastern path. In the middle-right area, directly across the Ornamental Fountain from the Desert Cactus Dome, is the Compost & Soil Workshop. And if you need a quiet break, the Herbal Tea Pavilion sits just between the Rose Arbour and the Ornamental Fountain in the center-left.', NULL, 'Where is the Seed Bank Lab situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Walking north past the Cactus Dome into the top-left corner leads to Zone A.', 'medium', 'ml-l-02-p4', 'Greenwood Botanical Garden & Science Fair Map', '{"title":"Greenwood Botanical Garden — Science Fair Grounds","entrance":"Visitor Gate (Bottom Center)","landmarks":["Ticket Booth (just inside Visitor Gate)","Ornamental Fountain (center)","Rose Arbour (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner behind the Desert Dome"},{"label":"B","position":"top-center","hint":"Directly north of the Ornamental Fountain"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West path above the Rose Arbour"},{"label":"E","position":"middle-right","hint":"East path opposite Zone D"},{"label":"F","position":"bottom-right","hint":"East of the Visitor Gate"},{"label":"G","position":"center-left","hint":"Between Rose Arbour and Ornamental Fountain"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000039'::uuid, 'multilevel', 'listening', 4, 'matching', 'Hello everyone! Let''s orient ourselves on the Greenwood Botanical Garden map before you explore the Science Fair stalls.

You''ve come through the Visitor Gate at the bottom center, right past the Ticket Booth. Looking straight ahead into the heart of the garden, you''ll see the Ornamental Fountain in the center, and over in the bottom-left corner sits the Rose Arbour.

If you''re eager to see the Solar Energy Demos first, turn right immediately after the Ticket Booth—they''re set up in the bottom-right lawn, where there''s plenty of direct sunlight.

Now, walk back toward the Rose Arbour on the left and take the western path heading north. Just above the Rose Arbour in the middle-left section is the Desert Cactus Dome, easy to spot by its glass pyramid roof. Keep walking north past the Cactus Dome into the top-left corner, and you''ll reach the Seed Bank Lab, where botanists store rare alpine seeds at freezing temperatures.

Heading east along the northern border, directly above the Ornamental Fountain at the top-center of the map, stands the Main Science Tent, hosting the robotics and chemistry booths. Continue further east into the top-right corner to find the Butterfly House—please remember to close the double mesh doors behind you.

Finally, walk south down the eastern path. In the middle-right area, directly across the Ornamental Fountain from the Desert Cactus Dome, is the Compost & Soil Workshop. And if you need a quiet break, the Herbal Tea Pavilion sits just between the Rose Arbour and the Ornamental Fountain in the center-left.', NULL, 'Which zone represents the Main Science Tent?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly north of the Ornamental Fountain at the top-center is Zone B.', 'medium', 'ml-l-02-p4', 'Greenwood Botanical Garden & Science Fair Map', '{"title":"Greenwood Botanical Garden — Science Fair Grounds","entrance":"Visitor Gate (Bottom Center)","landmarks":["Ticket Booth (just inside Visitor Gate)","Ornamental Fountain (center)","Rose Arbour (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner behind the Desert Dome"},{"label":"B","position":"top-center","hint":"Directly north of the Ornamental Fountain"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West path above the Rose Arbour"},{"label":"E","position":"middle-right","hint":"East path opposite Zone D"},{"label":"F","position":"bottom-right","hint":"East of the Visitor Gate"},{"label":"G","position":"center-left","hint":"Between Rose Arbour and Ornamental Fountain"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000003a'::uuid, 'multilevel', 'listening', 4, 'matching', 'Hello everyone! Let''s orient ourselves on the Greenwood Botanical Garden map before you explore the Science Fair stalls.

You''ve come through the Visitor Gate at the bottom center, right past the Ticket Booth. Looking straight ahead into the heart of the garden, you''ll see the Ornamental Fountain in the center, and over in the bottom-left corner sits the Rose Arbour.

If you''re eager to see the Solar Energy Demos first, turn right immediately after the Ticket Booth—they''re set up in the bottom-right lawn, where there''s plenty of direct sunlight.

Now, walk back toward the Rose Arbour on the left and take the western path heading north. Just above the Rose Arbour in the middle-left section is the Desert Cactus Dome, easy to spot by its glass pyramid roof. Keep walking north past the Cactus Dome into the top-left corner, and you''ll reach the Seed Bank Lab, where botanists store rare alpine seeds at freezing temperatures.

Heading east along the northern border, directly above the Ornamental Fountain at the top-center of the map, stands the Main Science Tent, hosting the robotics and chemistry booths. Continue further east into the top-right corner to find the Butterfly House—please remember to close the double mesh doors behind you.

Finally, walk south down the eastern path. In the middle-right area, directly across the Ornamental Fountain from the Desert Cactus Dome, is the Compost & Soil Workshop. And if you need a quiet break, the Herbal Tea Pavilion sits just between the Rose Arbour and the Ornamental Fountain in the center-left.', NULL, 'Where can visitors find the Compost & Soil Workshop?', '["A","B","C","D","E","F","G"]'::jsonb, 'E', 'In the middle-right area across from the Desert Cactus Dome is Zone E.', 'medium', 'ml-l-02-p4', 'Greenwood Botanical Garden & Science Fair Map', '{"title":"Greenwood Botanical Garden — Science Fair Grounds","entrance":"Visitor Gate (Bottom Center)","landmarks":["Ticket Booth (just inside Visitor Gate)","Ornamental Fountain (center)","Rose Arbour (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner behind the Desert Dome"},{"label":"B","position":"top-center","hint":"Directly north of the Ornamental Fountain"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West path above the Rose Arbour"},{"label":"E","position":"middle-right","hint":"East path opposite Zone D"},{"label":"F","position":"bottom-right","hint":"East of the Visitor Gate"},{"label":"G","position":"center-left","hint":"Between Rose Arbour and Ornamental Fountain"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000003b'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Botanist: Look closely at these two trays of basil seedlings in the research greenhouse, Leo. Both trays received the exact same amount of water and liquid fertilizer over three weeks, yet the ones under the blue-tinted LEDs are noticeably shorter, thicker, and sturdier.
Leo: That''s fascinating—I always assumed red light was better for growing leafy culinary greens quickly on commercial farms.
Botanist: Red light certainly stretches the stems upward, which is fine if you want tall herbs for a kitchen windowsill, but commercial growers actually prefer compact plants that won''t snap or bruise during refrigerated transport to supermarkets. That''s why we''re testing different light ratios this summer.

Extract 2
Presenter: Dr. Chen, your science fair exhibit explains how underground fungi help forest trees communicate with one another. How do you make such an invisible biological process exciting for twelve-year-old students visiting the botanical garden today?
Dr. Chen: If I start my talk with complex Latin names for microscopic fungal threads, their eyes glaze over within ten seconds flat. Instead, I compare the dark forest floor to a bustling underground internet where older, sunlit trees send tiny sugar packets to shaded young saplings. Once they grasp the metaphor, they ask brilliant questions about how trees share vital resources during severe summer droughts.

Extract 3
Gardener: We''re planning to replace the thirsty ornamental lawn near the south entrance with native meadow grasses and wildflowers next month, once the spring festival finishes and visitor foot traffic drops slightly.
Director: I support the long-term water savings, of course, though some long-time donors worry it might look untidy—almost like we''ve simply stopped mowing the grounds regularly or neglected the main entrance.
Gardener: That''s a fair concern, and we''ve seen that exact reaction elsewhere. If we keep a neat, closely mown border along the main footpath and place a small brass plaque explaining the pollinator benefits, visitors immediately see it''s intentional rather than neglected.', NULL, 'Extract 1: Why might commercial growers prefer the seedlings grown under blue-tinted LEDs?', '["They require less water each day.","They are more compact and less likely to break in transit.","They produce larger leaves for cooking.","They grow twice as fast as red-light seedlings."]'::jsonb, 'They are more compact and less likely to break in transit.', 'The botanist explains that compact plants won''t snap during transport.', 'medium', 'ml-l-02-p5', 'Discussions on Botanical Research & Science Communication', NULL),
('f1200000-0000-4000-8000-00000000003c'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Botanist: Look closely at these two trays of basil seedlings in the research greenhouse, Leo. Both trays received the exact same amount of water and liquid fertilizer over three weeks, yet the ones under the blue-tinted LEDs are noticeably shorter, thicker, and sturdier.
Leo: That''s fascinating—I always assumed red light was better for growing leafy culinary greens quickly on commercial farms.
Botanist: Red light certainly stretches the stems upward, which is fine if you want tall herbs for a kitchen windowsill, but commercial growers actually prefer compact plants that won''t snap or bruise during refrigerated transport to supermarkets. That''s why we''re testing different light ratios this summer.

Extract 2
Presenter: Dr. Chen, your science fair exhibit explains how underground fungi help forest trees communicate with one another. How do you make such an invisible biological process exciting for twelve-year-old students visiting the botanical garden today?
Dr. Chen: If I start my talk with complex Latin names for microscopic fungal threads, their eyes glaze over within ten seconds flat. Instead, I compare the dark forest floor to a bustling underground internet where older, sunlit trees send tiny sugar packets to shaded young saplings. Once they grasp the metaphor, they ask brilliant questions about how trees share vital resources during severe summer droughts.

Extract 3
Gardener: We''re planning to replace the thirsty ornamental lawn near the south entrance with native meadow grasses and wildflowers next month, once the spring festival finishes and visitor foot traffic drops slightly.
Director: I support the long-term water savings, of course, though some long-time donors worry it might look untidy—almost like we''ve simply stopped mowing the grounds regularly or neglected the main entrance.
Gardener: That''s a fair concern, and we''ve seen that exact reaction elsewhere. If we keep a neat, closely mown border along the main footpath and place a small brass plaque explaining the pollinator benefits, visitors immediately see it''s intentional rather than neglected.', NULL, 'Extract 1: What happens when basil seedlings are exposed to red light?', '["Their roots grow deeper.","Their stems become longer.","Their leaves turn darker.","They stop absorbing nutrients."]'::jsonb, 'Their stems become longer.', 'The botanist notes that ''Red light stretches the stems.''', 'medium', 'ml-l-02-p5', 'Discussions on Botanical Research & Science Communication', NULL),
('f1200000-0000-4000-8000-00000000003d'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Botanist: Look closely at these two trays of basil seedlings in the research greenhouse, Leo. Both trays received the exact same amount of water and liquid fertilizer over three weeks, yet the ones under the blue-tinted LEDs are noticeably shorter, thicker, and sturdier.
Leo: That''s fascinating—I always assumed red light was better for growing leafy culinary greens quickly on commercial farms.
Botanist: Red light certainly stretches the stems upward, which is fine if you want tall herbs for a kitchen windowsill, but commercial growers actually prefer compact plants that won''t snap or bruise during refrigerated transport to supermarkets. That''s why we''re testing different light ratios this summer.

Extract 2
Presenter: Dr. Chen, your science fair exhibit explains how underground fungi help forest trees communicate with one another. How do you make such an invisible biological process exciting for twelve-year-old students visiting the botanical garden today?
Dr. Chen: If I start my talk with complex Latin names for microscopic fungal threads, their eyes glaze over within ten seconds flat. Instead, I compare the dark forest floor to a bustling underground internet where older, sunlit trees send tiny sugar packets to shaded young saplings. Once they grasp the metaphor, they ask brilliant questions about how trees share vital resources during severe summer droughts.

Extract 3
Gardener: We''re planning to replace the thirsty ornamental lawn near the south entrance with native meadow grasses and wildflowers next month, once the spring festival finishes and visitor foot traffic drops slightly.
Director: I support the long-term water savings, of course, though some long-time donors worry it might look untidy—almost like we''ve simply stopped mowing the grounds regularly or neglected the main entrance.
Gardener: That''s a fair concern, and we''ve seen that exact reaction elsewhere. If we keep a neat, closely mown border along the main footpath and place a small brass plaque explaining the pollinator benefits, visitors immediately see it''s intentional rather than neglected.', NULL, 'Extract 2: What mistake does Dr. Chen avoid when speaking to young students?', '["Showing microscope slides","Opening with technical Latin terminology","Asking too many quiz questions","Using food metaphors"]'::jsonb, 'Opening with technical Latin terminology', 'Dr. Chen says starting with Latin names makes students lose interest within ten seconds.', 'medium', 'ml-l-02-p5', 'Discussions on Botanical Research & Science Communication', NULL),
('f1200000-0000-4000-8000-00000000003e'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Botanist: Look closely at these two trays of basil seedlings in the research greenhouse, Leo. Both trays received the exact same amount of water and liquid fertilizer over three weeks, yet the ones under the blue-tinted LEDs are noticeably shorter, thicker, and sturdier.
Leo: That''s fascinating—I always assumed red light was better for growing leafy culinary greens quickly on commercial farms.
Botanist: Red light certainly stretches the stems upward, which is fine if you want tall herbs for a kitchen windowsill, but commercial growers actually prefer compact plants that won''t snap or bruise during refrigerated transport to supermarkets. That''s why we''re testing different light ratios this summer.

Extract 2
Presenter: Dr. Chen, your science fair exhibit explains how underground fungi help forest trees communicate with one another. How do you make such an invisible biological process exciting for twelve-year-old students visiting the botanical garden today?
Dr. Chen: If I start my talk with complex Latin names for microscopic fungal threads, their eyes glaze over within ten seconds flat. Instead, I compare the dark forest floor to a bustling underground internet where older, sunlit trees send tiny sugar packets to shaded young saplings. Once they grasp the metaphor, they ask brilliant questions about how trees share vital resources during severe summer droughts.

Extract 3
Gardener: We''re planning to replace the thirsty ornamental lawn near the south entrance with native meadow grasses and wildflowers next month, once the spring festival finishes and visitor foot traffic drops slightly.
Director: I support the long-term water savings, of course, though some long-time donors worry it might look untidy—almost like we''ve simply stopped mowing the grounds regularly or neglected the main entrance.
Gardener: That''s a fair concern, and we''ve seen that exact reaction elsewhere. If we keep a neat, closely mown border along the main footpath and place a small brass plaque explaining the pollinator benefits, visitors immediately see it''s intentional rather than neglected.', NULL, 'Extract 2: What do students usually ask about after hearing Dr. Chen''s analogy?', '["How fast fungi grow in winter","How trees exchange resources in dry weather","Why mushrooms are different colours","How underground cables are laid"]'::jsonb, 'How trees exchange resources in dry weather', 'Once they grasp the metaphor, students ask how trees share resources during droughts.', 'medium', 'ml-l-02-p5', 'Discussions on Botanical Research & Science Communication', NULL),
('f1200000-0000-4000-8000-00000000003f'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Botanist: Look closely at these two trays of basil seedlings in the research greenhouse, Leo. Both trays received the exact same amount of water and liquid fertilizer over three weeks, yet the ones under the blue-tinted LEDs are noticeably shorter, thicker, and sturdier.
Leo: That''s fascinating—I always assumed red light was better for growing leafy culinary greens quickly on commercial farms.
Botanist: Red light certainly stretches the stems upward, which is fine if you want tall herbs for a kitchen windowsill, but commercial growers actually prefer compact plants that won''t snap or bruise during refrigerated transport to supermarkets. That''s why we''re testing different light ratios this summer.

Extract 2
Presenter: Dr. Chen, your science fair exhibit explains how underground fungi help forest trees communicate with one another. How do you make such an invisible biological process exciting for twelve-year-old students visiting the botanical garden today?
Dr. Chen: If I start my talk with complex Latin names for microscopic fungal threads, their eyes glaze over within ten seconds flat. Instead, I compare the dark forest floor to a bustling underground internet where older, sunlit trees send tiny sugar packets to shaded young saplings. Once they grasp the metaphor, they ask brilliant questions about how trees share vital resources during severe summer droughts.

Extract 3
Gardener: We''re planning to replace the thirsty ornamental lawn near the south entrance with native meadow grasses and wildflowers next month, once the spring festival finishes and visitor foot traffic drops slightly.
Director: I support the long-term water savings, of course, though some long-time donors worry it might look untidy—almost like we''ve simply stopped mowing the grounds regularly or neglected the main entrance.
Gardener: That''s a fair concern, and we''ve seen that exact reaction elsewhere. If we keep a neat, closely mown border along the main footpath and place a small brass plaque explaining the pollinator benefits, visitors immediately see it''s intentional rather than neglected.', NULL, 'Extract 3: Why is the director hesitant about replacing the lawn with meadow grasses?', '["Native seeds are expensive to buy.","Donors might think the garden looks unmaintained.","Meadow grasses attract unwanted insects.","The soil near the entrance is too rocky."]'::jsonb, 'Donors might think the garden looks unmaintained.', 'The director says donors worry it might look untidy, as if staff stopped mowing.', 'medium', 'ml-l-02-p5', 'Discussions on Botanical Research & Science Communication', NULL),
('f1200000-0000-4000-8000-000000000040'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Botanist: Look closely at these two trays of basil seedlings in the research greenhouse, Leo. Both trays received the exact same amount of water and liquid fertilizer over three weeks, yet the ones under the blue-tinted LEDs are noticeably shorter, thicker, and sturdier.
Leo: That''s fascinating—I always assumed red light was better for growing leafy culinary greens quickly on commercial farms.
Botanist: Red light certainly stretches the stems upward, which is fine if you want tall herbs for a kitchen windowsill, but commercial growers actually prefer compact plants that won''t snap or bruise during refrigerated transport to supermarkets. That''s why we''re testing different light ratios this summer.

Extract 2
Presenter: Dr. Chen, your science fair exhibit explains how underground fungi help forest trees communicate with one another. How do you make such an invisible biological process exciting for twelve-year-old students visiting the botanical garden today?
Dr. Chen: If I start my talk with complex Latin names for microscopic fungal threads, their eyes glaze over within ten seconds flat. Instead, I compare the dark forest floor to a bustling underground internet where older, sunlit trees send tiny sugar packets to shaded young saplings. Once they grasp the metaphor, they ask brilliant questions about how trees share vital resources during severe summer droughts.

Extract 3
Gardener: We''re planning to replace the thirsty ornamental lawn near the south entrance with native meadow grasses and wildflowers next month, once the spring festival finishes and visitor foot traffic drops slightly.
Director: I support the long-term water savings, of course, though some long-time donors worry it might look untidy—almost like we''ve simply stopped mowing the grounds regularly or neglected the main entrance.
Gardener: That''s a fair concern, and we''ve seen that exact reaction elsewhere. If we keep a neat, closely mown border along the main footpath and place a small brass plaque explaining the pollinator benefits, visitors immediately see it''s intentional rather than neglected.', NULL, 'Extract 3: How does the gardener propose to show the meadow is intentional?', '["By planting bright tulips around the edges","By installing a tall wooden fence","By mowing a neat edge and adding an informative sign","By watering the grass only at night"]'::jsonb, 'By mowing a neat edge and adding an informative sign', 'The gardener suggests keeping a mown border along the path and placing an explanatory plaque.', 'medium', 'ml-l-02-p5', 'Discussions on Botanical Research & Science Communication', NULL),
('f1200000-0000-4000-8000-000000000041'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s seminar we turn to one of humanity''s quietest yet most vital insurance policies: the modern seed bank. While public botanical gardens display living plants for education and enjoyment, their hidden cold vaults safeguard agricultural and wild biodiversity against war, crop disease, and accelerating climate disruption.

The systematic collection of crop varieties began in earnest during the nineteen-twenties, pioneered by the Russian agronomist Nikolai Vavilov. Travelling across five continents by train, mule, and steamship, Vavilov recognized that industrial farming was rapidly replacing thousands of locally adapted traditional landraces with a handful of uniform, high-yield hybrids. If a new fungal blight struck a single dominant wheat strain, entire nations could face devastating famine unless older, naturally resistant genetics were carefully preserved.

Preserving seeds, however, is far more complex than simply locking glass jars in a cool basement. Most staple crop seeds—known as orthodox seeds—must first be dried slowly in humidity-controlled chambers until their internal moisture content drops below five percent. Once thoroughly desiccated, they are weighed, sealed in airtight aluminium foil packets, and stored at minus twenty degrees Celsius. Under these sub-zero conditions, metabolic activity slows to a near standstill, allowing wheat, rice, or barley grains to remain viable for centuries.

Yet not every plant cooperates with freezing. Roughly eight percent of flowering species—including prized tropical fruits such as avocado, mango, and cacao—produce what botanists call recalcitrant seeds. Because these large, fleshy seeds die almost immediately if they are dried or frozen, traditional cold vaults are completely useless for them. Instead, researchers rely on cryopreservation, plunging tiny excised shoot tips into liquid nitrogen so they freeze almost instantaneously without forming damaging ice crystals inside the cells.

Even with advanced freezers and backup generators, a seed bank cannot simply lock its steel doors and walk away. Curators must periodically test germination rates by sprouting a small sample on damp filter paper inside warm incubators. Whenever viability falls below an eighty-five percent threshold, the remaining seeds are planted out in protected field plots to harvest a fresh generation—a labour-intensive cycle known as regeneration.

In recent decades, international cooperation has culminated in monumental backup facilities like the Svalbard Global Seed Vault, carved deep into Arctic permafrost on a remote Norwegian island. Even if external power fails during an extreme storm, the surrounding frozen rock keeps the storage chamber safely cold. Ultimately, seed banks remind us that global food security depends as much on conserving forgotten biodiversity as on inventing new biotechnology.', NULL, 'Nikolai Vavilov warned that industrial agriculture was replacing diverse traditional crops with uniform ______. (ONE WORD ONLY)', NULL, 'hybrids', 'Vavilov saw industrial farming replacing traditional landraces with ''a handful of uniform, high-yield hybrids.''', 'hard', 'ml-l-02-p6', 'Lecture: The Science and History of Seed Banks', NULL),
('f1200000-0000-4000-8000-000000000042'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s seminar we turn to one of humanity''s quietest yet most vital insurance policies: the modern seed bank. While public botanical gardens display living plants for education and enjoyment, their hidden cold vaults safeguard agricultural and wild biodiversity against war, crop disease, and accelerating climate disruption.

The systematic collection of crop varieties began in earnest during the nineteen-twenties, pioneered by the Russian agronomist Nikolai Vavilov. Travelling across five continents by train, mule, and steamship, Vavilov recognized that industrial farming was rapidly replacing thousands of locally adapted traditional landraces with a handful of uniform, high-yield hybrids. If a new fungal blight struck a single dominant wheat strain, entire nations could face devastating famine unless older, naturally resistant genetics were carefully preserved.

Preserving seeds, however, is far more complex than simply locking glass jars in a cool basement. Most staple crop seeds—known as orthodox seeds—must first be dried slowly in humidity-controlled chambers until their internal moisture content drops below five percent. Once thoroughly desiccated, they are weighed, sealed in airtight aluminium foil packets, and stored at minus twenty degrees Celsius. Under these sub-zero conditions, metabolic activity slows to a near standstill, allowing wheat, rice, or barley grains to remain viable for centuries.

Yet not every plant cooperates with freezing. Roughly eight percent of flowering species—including prized tropical fruits such as avocado, mango, and cacao—produce what botanists call recalcitrant seeds. Because these large, fleshy seeds die almost immediately if they are dried or frozen, traditional cold vaults are completely useless for them. Instead, researchers rely on cryopreservation, plunging tiny excised shoot tips into liquid nitrogen so they freeze almost instantaneously without forming damaging ice crystals inside the cells.

Even with advanced freezers and backup generators, a seed bank cannot simply lock its steel doors and walk away. Curators must periodically test germination rates by sprouting a small sample on damp filter paper inside warm incubators. Whenever viability falls below an eighty-five percent threshold, the remaining seeds are planted out in protected field plots to harvest a fresh generation—a labour-intensive cycle known as regeneration.

In recent decades, international cooperation has culminated in monumental backup facilities like the Svalbard Global Seed Vault, carved deep into Arctic permafrost on a remote Norwegian island. Even if external power fails during an extreme storm, the surrounding frozen rock keeps the storage chamber safely cold. Ultimately, seed banks remind us that global food security depends as much on conserving forgotten biodiversity as on inventing new biotechnology.', NULL, 'Before freezing, orthodox seeds are dried until their ______ drops below five percent. (ONE WORD ONLY)', NULL, 'moisture', 'Seeds are dried until ''their moisture content drops below five percent.''', 'hard', 'ml-l-02-p6', 'Lecture: The Science and History of Seed Banks', NULL),
('f1200000-0000-4000-8000-000000000043'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s seminar we turn to one of humanity''s quietest yet most vital insurance policies: the modern seed bank. While public botanical gardens display living plants for education and enjoyment, their hidden cold vaults safeguard agricultural and wild biodiversity against war, crop disease, and accelerating climate disruption.

The systematic collection of crop varieties began in earnest during the nineteen-twenties, pioneered by the Russian agronomist Nikolai Vavilov. Travelling across five continents by train, mule, and steamship, Vavilov recognized that industrial farming was rapidly replacing thousands of locally adapted traditional landraces with a handful of uniform, high-yield hybrids. If a new fungal blight struck a single dominant wheat strain, entire nations could face devastating famine unless older, naturally resistant genetics were carefully preserved.

Preserving seeds, however, is far more complex than simply locking glass jars in a cool basement. Most staple crop seeds—known as orthodox seeds—must first be dried slowly in humidity-controlled chambers until their internal moisture content drops below five percent. Once thoroughly desiccated, they are weighed, sealed in airtight aluminium foil packets, and stored at minus twenty degrees Celsius. Under these sub-zero conditions, metabolic activity slows to a near standstill, allowing wheat, rice, or barley grains to remain viable for centuries.

Yet not every plant cooperates with freezing. Roughly eight percent of flowering species—including prized tropical fruits such as avocado, mango, and cacao—produce what botanists call recalcitrant seeds. Because these large, fleshy seeds die almost immediately if they are dried or frozen, traditional cold vaults are completely useless for them. Instead, researchers rely on cryopreservation, plunging tiny excised shoot tips into liquid nitrogen so they freeze almost instantaneously without forming damaging ice crystals inside the cells.

Even with advanced freezers and backup generators, a seed bank cannot simply lock its steel doors and walk away. Curators must periodically test germination rates by sprouting a small sample on damp filter paper inside warm incubators. Whenever viability falls below an eighty-five percent threshold, the remaining seeds are planted out in protected field plots to harvest a fresh generation—a labour-intensive cycle known as regeneration.

In recent decades, international cooperation has culminated in monumental backup facilities like the Svalbard Global Seed Vault, carved deep into Arctic permafrost on a remote Norwegian island. Even if external power fails during an extreme storm, the surrounding frozen rock keeps the storage chamber safely cold. Ultimately, seed banks remind us that global food security depends as much on conserving forgotten biodiversity as on inventing new biotechnology.', NULL, 'Cold storage slows ______ activity in dried seeds, keeping them viable for centuries. (ONE WORD ONLY)', NULL, 'metabolic', 'The lecture states ''metabolic activity slows to a near standstill.''', 'hard', 'ml-l-02-p6', 'Lecture: The Science and History of Seed Banks', NULL),
('f1200000-0000-4000-8000-000000000044'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s seminar we turn to one of humanity''s quietest yet most vital insurance policies: the modern seed bank. While public botanical gardens display living plants for education and enjoyment, their hidden cold vaults safeguard agricultural and wild biodiversity against war, crop disease, and accelerating climate disruption.

The systematic collection of crop varieties began in earnest during the nineteen-twenties, pioneered by the Russian agronomist Nikolai Vavilov. Travelling across five continents by train, mule, and steamship, Vavilov recognized that industrial farming was rapidly replacing thousands of locally adapted traditional landraces with a handful of uniform, high-yield hybrids. If a new fungal blight struck a single dominant wheat strain, entire nations could face devastating famine unless older, naturally resistant genetics were carefully preserved.

Preserving seeds, however, is far more complex than simply locking glass jars in a cool basement. Most staple crop seeds—known as orthodox seeds—must first be dried slowly in humidity-controlled chambers until their internal moisture content drops below five percent. Once thoroughly desiccated, they are weighed, sealed in airtight aluminium foil packets, and stored at minus twenty degrees Celsius. Under these sub-zero conditions, metabolic activity slows to a near standstill, allowing wheat, rice, or barley grains to remain viable for centuries.

Yet not every plant cooperates with freezing. Roughly eight percent of flowering species—including prized tropical fruits such as avocado, mango, and cacao—produce what botanists call recalcitrant seeds. Because these large, fleshy seeds die almost immediately if they are dried or frozen, traditional cold vaults are completely useless for them. Instead, researchers rely on cryopreservation, plunging tiny excised shoot tips into liquid nitrogen so they freeze almost instantaneously without forming damaging ice crystals inside the cells.

Even with advanced freezers and backup generators, a seed bank cannot simply lock its steel doors and walk away. Curators must periodically test germination rates by sprouting a small sample on damp filter paper inside warm incubators. Whenever viability falls below an eighty-five percent threshold, the remaining seeds are planted out in protected field plots to harvest a fresh generation—a labour-intensive cycle known as regeneration.

In recent decades, international cooperation has culminated in monumental backup facilities like the Svalbard Global Seed Vault, carved deep into Arctic permafrost on a remote Norwegian island. Even if external power fails during an extreme storm, the surrounding frozen rock keeps the storage chamber safely cold. Ultimately, seed banks remind us that global food security depends as much on conserving forgotten biodiversity as on inventing new biotechnology.', NULL, 'Tropical species like cacao and mango produce ______ seeds that cannot survive drying. (ONE WORD ONLY)', NULL, 'recalcitrant', 'Botanists call these ''recalcitrant seeds.''', 'hard', 'ml-l-02-p6', 'Lecture: The Science and History of Seed Banks', NULL),
('f1200000-0000-4000-8000-000000000045'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s seminar we turn to one of humanity''s quietest yet most vital insurance policies: the modern seed bank. While public botanical gardens display living plants for education and enjoyment, their hidden cold vaults safeguard agricultural and wild biodiversity against war, crop disease, and accelerating climate disruption.

The systematic collection of crop varieties began in earnest during the nineteen-twenties, pioneered by the Russian agronomist Nikolai Vavilov. Travelling across five continents by train, mule, and steamship, Vavilov recognized that industrial farming was rapidly replacing thousands of locally adapted traditional landraces with a handful of uniform, high-yield hybrids. If a new fungal blight struck a single dominant wheat strain, entire nations could face devastating famine unless older, naturally resistant genetics were carefully preserved.

Preserving seeds, however, is far more complex than simply locking glass jars in a cool basement. Most staple crop seeds—known as orthodox seeds—must first be dried slowly in humidity-controlled chambers until their internal moisture content drops below five percent. Once thoroughly desiccated, they are weighed, sealed in airtight aluminium foil packets, and stored at minus twenty degrees Celsius. Under these sub-zero conditions, metabolic activity slows to a near standstill, allowing wheat, rice, or barley grains to remain viable for centuries.

Yet not every plant cooperates with freezing. Roughly eight percent of flowering species—including prized tropical fruits such as avocado, mango, and cacao—produce what botanists call recalcitrant seeds. Because these large, fleshy seeds die almost immediately if they are dried or frozen, traditional cold vaults are completely useless for them. Instead, researchers rely on cryopreservation, plunging tiny excised shoot tips into liquid nitrogen so they freeze almost instantaneously without forming damaging ice crystals inside the cells.

Even with advanced freezers and backup generators, a seed bank cannot simply lock its steel doors and walk away. Curators must periodically test germination rates by sprouting a small sample on damp filter paper inside warm incubators. Whenever viability falls below an eighty-five percent threshold, the remaining seeds are planted out in protected field plots to harvest a fresh generation—a labour-intensive cycle known as regeneration.

In recent decades, international cooperation has culminated in monumental backup facilities like the Svalbard Global Seed Vault, carved deep into Arctic permafrost on a remote Norwegian island. Even if external power fails during an extreme storm, the surrounding frozen rock keeps the storage chamber safely cold. Ultimately, seed banks remind us that global food security depends as much on conserving forgotten biodiversity as on inventing new biotechnology.', NULL, 'In cryopreservation, rapid freezing in liquid nitrogen prevents the formation of ______. (ONE WORD ONLY)', NULL, 'crystals', 'Plunging shoot tips into liquid nitrogen freezes them ''without forming damaging ice crystals.''', 'hard', 'ml-l-02-p6', 'Lecture: The Science and History of Seed Banks', NULL),
('f1200000-0000-4000-8000-000000000046'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s seminar we turn to one of humanity''s quietest yet most vital insurance policies: the modern seed bank. While public botanical gardens display living plants for education and enjoyment, their hidden cold vaults safeguard agricultural and wild biodiversity against war, crop disease, and accelerating climate disruption.

The systematic collection of crop varieties began in earnest during the nineteen-twenties, pioneered by the Russian agronomist Nikolai Vavilov. Travelling across five continents by train, mule, and steamship, Vavilov recognized that industrial farming was rapidly replacing thousands of locally adapted traditional landraces with a handful of uniform, high-yield hybrids. If a new fungal blight struck a single dominant wheat strain, entire nations could face devastating famine unless older, naturally resistant genetics were carefully preserved.

Preserving seeds, however, is far more complex than simply locking glass jars in a cool basement. Most staple crop seeds—known as orthodox seeds—must first be dried slowly in humidity-controlled chambers until their internal moisture content drops below five percent. Once thoroughly desiccated, they are weighed, sealed in airtight aluminium foil packets, and stored at minus twenty degrees Celsius. Under these sub-zero conditions, metabolic activity slows to a near standstill, allowing wheat, rice, or barley grains to remain viable for centuries.

Yet not every plant cooperates with freezing. Roughly eight percent of flowering species—including prized tropical fruits such as avocado, mango, and cacao—produce what botanists call recalcitrant seeds. Because these large, fleshy seeds die almost immediately if they are dried or frozen, traditional cold vaults are completely useless for them. Instead, researchers rely on cryopreservation, plunging tiny excised shoot tips into liquid nitrogen so they freeze almost instantaneously without forming damaging ice crystals inside the cells.

Even with advanced freezers and backup generators, a seed bank cannot simply lock its steel doors and walk away. Curators must periodically test germination rates by sprouting a small sample on damp filter paper inside warm incubators. Whenever viability falls below an eighty-five percent threshold, the remaining seeds are planted out in protected field plots to harvest a fresh generation—a labour-intensive cycle known as regeneration.

In recent decades, international cooperation has culminated in monumental backup facilities like the Svalbard Global Seed Vault, carved deep into Arctic permafrost on a remote Norwegian island. Even if external power fails during an extreme storm, the surrounding frozen rock keeps the storage chamber safely cold. Ultimately, seed banks remind us that global food security depends as much on conserving forgotten biodiversity as on inventing new biotechnology.', NULL, 'The Svalbard vault is built inside Arctic ______ so it stays cold even without electricity. (ONE WORD ONLY)', NULL, 'permafrost', 'Svalbard Global Seed Vault is ''carved deep into Arctic permafrost.''', 'hard', 'ml-l-02-p6', 'Lecture: The Science and History of Seed Banks', NULL)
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
