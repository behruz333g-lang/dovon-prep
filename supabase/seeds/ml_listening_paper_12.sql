-- Multilevel Listening Paper 12 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-000000000182'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the industrial design portfolio reviews?
Man: This line is for printing exhibition badges. Portfolio reviews are taking place upstairs on the mezzanine, just past the glass staircase, and sign-in closes at ten-fifteen.
Woman: Oh, thank goodness I asked—I''ll head straight up!

Extract 2
Man: Hi, I left a black sketchpad on one of the tables near the 3D-printing booths about an hour ago. Has it been turned in?
Woman: Someone brought in a black sketchbook, though it has a bright orange elastic band around it and a silver sticker on the cover.
Man: Ah, mine has a plain black cover with my initials stamped in the corner. I''ll check the café seating area then.

Extract 3
Announcement: Attention Design Fair guests. Because of a brief audio calibration in the Main Auditorium, the keynote talk on sustainable packaging will start fifteen minutes later than scheduled, at one-fifteen. Meanwhile, the student furniture showcase is open right now in the West Atrium.

Extract 4
Woman: Hello, I''d like to buy two day passes for the Design Fair—one for myself and one for my brother, who''s a university student.
Man: General visitor passes are ten pounds, and students with a valid campus ID pay half price, so five pounds for your brother. That''s fifteen pounds in total, including access to all workshops.

Extract 5
Man: Hey Zara, are we still meeting at the Union Coffee Bar before the ceramics demo?
Woman: Actually, the espresso machine broke down an hour ago, so they''re only serving bottled cold drinks and there''s a huge queue. Let''s grab herbal tea from the rooftop kiosk instead.
Man: Good idea—the view up there is nicer anyway.

Extract 6
Woman: Student Union events desk, how can I help?
Caller: Hi, I booked a seat for Friday''s typography workshop at two, under the name Rustamov. Could I switch to Saturday morning?
Woman: Saturday morning''s typography session is completely full, I''m afraid, but we have two spots left on Saturday afternoon at three-thirty.
Caller: Saturday at three-thirty is fine, please move my booking there.

Extract 7
Man: Excuse me, where do we collect the printed exhibition catalogues?
Woman: We were handing them out by the south revolving doors earlier, until the delivery crates blocked the hallway. Now there''s a dedicated table inside the Bookstore opposite the lifts.

Extract 8
Woman: Please keep your student lanyard visible whenever you enter the Fabrication Lab during the fair. Technicians are checking passes at the double doors, and visitors without a lanyard have to wait for an escorted group tour.', NULL, 'Extract 1: Where should the woman go for portfolio reviews?', '["To the badge printing desk","Upstairs to the mezzanine","Outside the glass staircase","To the ground-floor atrium"]'::jsonb, 'Upstairs to the mezzanine', 'The man directs her upstairs to the mezzanine, just past the glass staircase.', 'easy', 'ml-l-12-p1', 'Everyday Situations at the Student Union Building & Design Fair', NULL),
('f1200000-0000-4000-8000-000000000183'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the industrial design portfolio reviews?
Man: This line is for printing exhibition badges. Portfolio reviews are taking place upstairs on the mezzanine, just past the glass staircase, and sign-in closes at ten-fifteen.
Woman: Oh, thank goodness I asked—I''ll head straight up!

Extract 2
Man: Hi, I left a black sketchpad on one of the tables near the 3D-printing booths about an hour ago. Has it been turned in?
Woman: Someone brought in a black sketchbook, though it has a bright orange elastic band around it and a silver sticker on the cover.
Man: Ah, mine has a plain black cover with my initials stamped in the corner. I''ll check the café seating area then.

Extract 3
Announcement: Attention Design Fair guests. Because of a brief audio calibration in the Main Auditorium, the keynote talk on sustainable packaging will start fifteen minutes later than scheduled, at one-fifteen. Meanwhile, the student furniture showcase is open right now in the West Atrium.

Extract 4
Woman: Hello, I''d like to buy two day passes for the Design Fair—one for myself and one for my brother, who''s a university student.
Man: General visitor passes are ten pounds, and students with a valid campus ID pay half price, so five pounds for your brother. That''s fifteen pounds in total, including access to all workshops.

Extract 5
Man: Hey Zara, are we still meeting at the Union Coffee Bar before the ceramics demo?
Woman: Actually, the espresso machine broke down an hour ago, so they''re only serving bottled cold drinks and there''s a huge queue. Let''s grab herbal tea from the rooftop kiosk instead.
Man: Good idea—the view up there is nicer anyway.

Extract 6
Woman: Student Union events desk, how can I help?
Caller: Hi, I booked a seat for Friday''s typography workshop at two, under the name Rustamov. Could I switch to Saturday morning?
Woman: Saturday morning''s typography session is completely full, I''m afraid, but we have two spots left on Saturday afternoon at three-thirty.
Caller: Saturday at three-thirty is fine, please move my booking there.

Extract 7
Man: Excuse me, where do we collect the printed exhibition catalogues?
Woman: We were handing them out by the south revolving doors earlier, until the delivery crates blocked the hallway. Now there''s a dedicated table inside the Bookstore opposite the lifts.

Extract 8
Woman: Please keep your student lanyard visible whenever you enter the Fabrication Lab during the fair. Technicians are checking passes at the double doors, and visitors without a lanyard have to wait for an escorted group tour.', NULL, 'Extract 2: Why does the man decide to check the café seating area?', '["The lost property desk is closed.","His friend saw the pad near the café.","The handed-in sketchbook does not match his.","The 3D-printing booths have been cleared."]'::jsonb, 'The handed-in sketchbook does not match his.', 'The handed-in sketchbook has an orange elastic band and silver sticker, whereas his is plain black with initials.', 'easy', 'ml-l-12-p1', 'Everyday Situations at the Student Union Building & Design Fair', NULL),
('f1200000-0000-4000-8000-000000000184'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the industrial design portfolio reviews?
Man: This line is for printing exhibition badges. Portfolio reviews are taking place upstairs on the mezzanine, just past the glass staircase, and sign-in closes at ten-fifteen.
Woman: Oh, thank goodness I asked—I''ll head straight up!

Extract 2
Man: Hi, I left a black sketchpad on one of the tables near the 3D-printing booths about an hour ago. Has it been turned in?
Woman: Someone brought in a black sketchbook, though it has a bright orange elastic band around it and a silver sticker on the cover.
Man: Ah, mine has a plain black cover with my initials stamped in the corner. I''ll check the café seating area then.

Extract 3
Announcement: Attention Design Fair guests. Because of a brief audio calibration in the Main Auditorium, the keynote talk on sustainable packaging will start fifteen minutes later than scheduled, at one-fifteen. Meanwhile, the student furniture showcase is open right now in the West Atrium.

Extract 4
Woman: Hello, I''d like to buy two day passes for the Design Fair—one for myself and one for my brother, who''s a university student.
Man: General visitor passes are ten pounds, and students with a valid campus ID pay half price, so five pounds for your brother. That''s fifteen pounds in total, including access to all workshops.

Extract 5
Man: Hey Zara, are we still meeting at the Union Coffee Bar before the ceramics demo?
Woman: Actually, the espresso machine broke down an hour ago, so they''re only serving bottled cold drinks and there''s a huge queue. Let''s grab herbal tea from the rooftop kiosk instead.
Man: Good idea—the view up there is nicer anyway.

Extract 6
Woman: Student Union events desk, how can I help?
Caller: Hi, I booked a seat for Friday''s typography workshop at two, under the name Rustamov. Could I switch to Saturday morning?
Woman: Saturday morning''s typography session is completely full, I''m afraid, but we have two spots left on Saturday afternoon at three-thirty.
Caller: Saturday at three-thirty is fine, please move my booking there.

Extract 7
Man: Excuse me, where do we collect the printed exhibition catalogues?
Woman: We were handing them out by the south revolving doors earlier, until the delivery crates blocked the hallway. Now there''s a dedicated table inside the Bookstore opposite the lifts.

Extract 8
Woman: Please keep your student lanyard visible whenever you enter the Fabrication Lab during the fair. Technicians are checking passes at the double doors, and visitors without a lanyard have to wait for an escorted group tour.', NULL, 'Extract 3: What can visitors attend immediately according to the announcement?', '["The keynote talk on sustainable packaging","The student furniture showcase","An audio calibration demonstration","A panel in the Main Auditorium"]'::jsonb, 'The student furniture showcase', 'The keynote talk is delayed by 15 minutes, while the student furniture showcase is open right now in the West Atrium.', 'easy', 'ml-l-12-p1', 'Everyday Situations at the Student Union Building & Design Fair', NULL),
('f1200000-0000-4000-8000-000000000185'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the industrial design portfolio reviews?
Man: This line is for printing exhibition badges. Portfolio reviews are taking place upstairs on the mezzanine, just past the glass staircase, and sign-in closes at ten-fifteen.
Woman: Oh, thank goodness I asked—I''ll head straight up!

Extract 2
Man: Hi, I left a black sketchpad on one of the tables near the 3D-printing booths about an hour ago. Has it been turned in?
Woman: Someone brought in a black sketchbook, though it has a bright orange elastic band around it and a silver sticker on the cover.
Man: Ah, mine has a plain black cover with my initials stamped in the corner. I''ll check the café seating area then.

Extract 3
Announcement: Attention Design Fair guests. Because of a brief audio calibration in the Main Auditorium, the keynote talk on sustainable packaging will start fifteen minutes later than scheduled, at one-fifteen. Meanwhile, the student furniture showcase is open right now in the West Atrium.

Extract 4
Woman: Hello, I''d like to buy two day passes for the Design Fair—one for myself and one for my brother, who''s a university student.
Man: General visitor passes are ten pounds, and students with a valid campus ID pay half price, so five pounds for your brother. That''s fifteen pounds in total, including access to all workshops.

Extract 5
Man: Hey Zara, are we still meeting at the Union Coffee Bar before the ceramics demo?
Woman: Actually, the espresso machine broke down an hour ago, so they''re only serving bottled cold drinks and there''s a huge queue. Let''s grab herbal tea from the rooftop kiosk instead.
Man: Good idea—the view up there is nicer anyway.

Extract 6
Woman: Student Union events desk, how can I help?
Caller: Hi, I booked a seat for Friday''s typography workshop at two, under the name Rustamov. Could I switch to Saturday morning?
Woman: Saturday morning''s typography session is completely full, I''m afraid, but we have two spots left on Saturday afternoon at three-thirty.
Caller: Saturday at three-thirty is fine, please move my booking there.

Extract 7
Man: Excuse me, where do we collect the printed exhibition catalogues?
Woman: We were handing them out by the south revolving doors earlier, until the delivery crates blocked the hallway. Now there''s a dedicated table inside the Bookstore opposite the lifts.

Extract 8
Woman: Please keep your student lanyard visible whenever you enter the Fabrication Lab during the fair. Technicians are checking passes at the double doors, and visitors without a lanyard have to wait for an escorted group tour.', NULL, 'Extract 4: How much will the woman pay in total for both passes?', '["Five pounds","Ten pounds","Fifteen pounds","Twenty pounds"]'::jsonb, 'Fifteen pounds', 'One general pass (10 pounds) plus one student pass at half price (5 pounds) equals fifteen pounds.', 'easy', 'ml-l-12-p1', 'Everyday Situations at the Student Union Building & Design Fair', NULL),
('f1200000-0000-4000-8000-000000000186'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the industrial design portfolio reviews?
Man: This line is for printing exhibition badges. Portfolio reviews are taking place upstairs on the mezzanine, just past the glass staircase, and sign-in closes at ten-fifteen.
Woman: Oh, thank goodness I asked—I''ll head straight up!

Extract 2
Man: Hi, I left a black sketchpad on one of the tables near the 3D-printing booths about an hour ago. Has it been turned in?
Woman: Someone brought in a black sketchbook, though it has a bright orange elastic band around it and a silver sticker on the cover.
Man: Ah, mine has a plain black cover with my initials stamped in the corner. I''ll check the café seating area then.

Extract 3
Announcement: Attention Design Fair guests. Because of a brief audio calibration in the Main Auditorium, the keynote talk on sustainable packaging will start fifteen minutes later than scheduled, at one-fifteen. Meanwhile, the student furniture showcase is open right now in the West Atrium.

Extract 4
Woman: Hello, I''d like to buy two day passes for the Design Fair—one for myself and one for my brother, who''s a university student.
Man: General visitor passes are ten pounds, and students with a valid campus ID pay half price, so five pounds for your brother. That''s fifteen pounds in total, including access to all workshops.

Extract 5
Man: Hey Zara, are we still meeting at the Union Coffee Bar before the ceramics demo?
Woman: Actually, the espresso machine broke down an hour ago, so they''re only serving bottled cold drinks and there''s a huge queue. Let''s grab herbal tea from the rooftop kiosk instead.
Man: Good idea—the view up there is nicer anyway.

Extract 6
Woman: Student Union events desk, how can I help?
Caller: Hi, I booked a seat for Friday''s typography workshop at two, under the name Rustamov. Could I switch to Saturday morning?
Woman: Saturday morning''s typography session is completely full, I''m afraid, but we have two spots left on Saturday afternoon at three-thirty.
Caller: Saturday at three-thirty is fine, please move my booking there.

Extract 7
Man: Excuse me, where do we collect the printed exhibition catalogues?
Woman: We were handing them out by the south revolving doors earlier, until the delivery crates blocked the hallway. Now there''s a dedicated table inside the Bookstore opposite the lifts.

Extract 8
Woman: Please keep your student lanyard visible whenever you enter the Fabrication Lab during the fair. Technicians are checking passes at the double doors, and visitors without a lanyard have to wait for an escorted group tour.', NULL, 'Extract 5: Why does Zara suggest going to the rooftop kiosk?', '["The Union Coffee Bar is closed for cleaning.","The ceramics demo was moved to the roof.","The coffee bar''s espresso machine is broken.","The rooftop kiosk gives free tea to students."]'::jsonb, 'The coffee bar''s espresso machine is broken.', 'Zara explains the espresso machine broke down an hour ago and there is a huge queue.', 'easy', 'ml-l-12-p1', 'Everyday Situations at the Student Union Building & Design Fair', NULL),
('f1200000-0000-4000-8000-000000000187'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the industrial design portfolio reviews?
Man: This line is for printing exhibition badges. Portfolio reviews are taking place upstairs on the mezzanine, just past the glass staircase, and sign-in closes at ten-fifteen.
Woman: Oh, thank goodness I asked—I''ll head straight up!

Extract 2
Man: Hi, I left a black sketchpad on one of the tables near the 3D-printing booths about an hour ago. Has it been turned in?
Woman: Someone brought in a black sketchbook, though it has a bright orange elastic band around it and a silver sticker on the cover.
Man: Ah, mine has a plain black cover with my initials stamped in the corner. I''ll check the café seating area then.

Extract 3
Announcement: Attention Design Fair guests. Because of a brief audio calibration in the Main Auditorium, the keynote talk on sustainable packaging will start fifteen minutes later than scheduled, at one-fifteen. Meanwhile, the student furniture showcase is open right now in the West Atrium.

Extract 4
Woman: Hello, I''d like to buy two day passes for the Design Fair—one for myself and one for my brother, who''s a university student.
Man: General visitor passes are ten pounds, and students with a valid campus ID pay half price, so five pounds for your brother. That''s fifteen pounds in total, including access to all workshops.

Extract 5
Man: Hey Zara, are we still meeting at the Union Coffee Bar before the ceramics demo?
Woman: Actually, the espresso machine broke down an hour ago, so they''re only serving bottled cold drinks and there''s a huge queue. Let''s grab herbal tea from the rooftop kiosk instead.
Man: Good idea—the view up there is nicer anyway.

Extract 6
Woman: Student Union events desk, how can I help?
Caller: Hi, I booked a seat for Friday''s typography workshop at two, under the name Rustamov. Could I switch to Saturday morning?
Woman: Saturday morning''s typography session is completely full, I''m afraid, but we have two spots left on Saturday afternoon at three-thirty.
Caller: Saturday at three-thirty is fine, please move my booking there.

Extract 7
Man: Excuse me, where do we collect the printed exhibition catalogues?
Woman: We were handing them out by the south revolving doors earlier, until the delivery crates blocked the hallway. Now there''s a dedicated table inside the Bookstore opposite the lifts.

Extract 8
Woman: Please keep your student lanyard visible whenever you enter the Fabrication Lab during the fair. Technicians are checking passes at the double doors, and visitors without a lanyard have to wait for an escorted group tour.', NULL, 'Extract 6: When will the caller attend the typography workshop?', '["Friday at 2:00 p.m.","Saturday morning","Saturday at 3:30 p.m.","Sunday afternoon"]'::jsonb, 'Saturday at 3:30 p.m.', 'Saturday morning is full, so the caller moves the booking to Saturday afternoon at 3:30.', 'easy', 'ml-l-12-p1', 'Everyday Situations at the Student Union Building & Design Fair', NULL),
('f1200000-0000-4000-8000-000000000188'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the industrial design portfolio reviews?
Man: This line is for printing exhibition badges. Portfolio reviews are taking place upstairs on the mezzanine, just past the glass staircase, and sign-in closes at ten-fifteen.
Woman: Oh, thank goodness I asked—I''ll head straight up!

Extract 2
Man: Hi, I left a black sketchpad on one of the tables near the 3D-printing booths about an hour ago. Has it been turned in?
Woman: Someone brought in a black sketchbook, though it has a bright orange elastic band around it and a silver sticker on the cover.
Man: Ah, mine has a plain black cover with my initials stamped in the corner. I''ll check the café seating area then.

Extract 3
Announcement: Attention Design Fair guests. Because of a brief audio calibration in the Main Auditorium, the keynote talk on sustainable packaging will start fifteen minutes later than scheduled, at one-fifteen. Meanwhile, the student furniture showcase is open right now in the West Atrium.

Extract 4
Woman: Hello, I''d like to buy two day passes for the Design Fair—one for myself and one for my brother, who''s a university student.
Man: General visitor passes are ten pounds, and students with a valid campus ID pay half price, so five pounds for your brother. That''s fifteen pounds in total, including access to all workshops.

Extract 5
Man: Hey Zara, are we still meeting at the Union Coffee Bar before the ceramics demo?
Woman: Actually, the espresso machine broke down an hour ago, so they''re only serving bottled cold drinks and there''s a huge queue. Let''s grab herbal tea from the rooftop kiosk instead.
Man: Good idea—the view up there is nicer anyway.

Extract 6
Woman: Student Union events desk, how can I help?
Caller: Hi, I booked a seat for Friday''s typography workshop at two, under the name Rustamov. Could I switch to Saturday morning?
Woman: Saturday morning''s typography session is completely full, I''m afraid, but we have two spots left on Saturday afternoon at three-thirty.
Caller: Saturday at three-thirty is fine, please move my booking there.

Extract 7
Man: Excuse me, where do we collect the printed exhibition catalogues?
Woman: We were handing them out by the south revolving doors earlier, until the delivery crates blocked the hallway. Now there''s a dedicated table inside the Bookstore opposite the lifts.

Extract 8
Woman: Please keep your student lanyard visible whenever you enter the Fabrication Lab during the fair. Technicians are checking passes at the double doors, and visitors without a lanyard have to wait for an escorted group tour.', NULL, 'Extract 7: Where are exhibition catalogues currently handed out?', '["By the south revolving doors","Inside the Bookstore","Next to the delivery crates","At the main reception desk"]'::jsonb, 'Inside the Bookstore', 'Because delivery crates blocked the hallway, the catalogue table moved inside the Bookstore opposite the lifts.', 'easy', 'ml-l-12-p1', 'Everyday Situations at the Student Union Building & Design Fair', NULL),
('f1200000-0000-4000-8000-000000000189'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the industrial design portfolio reviews?
Man: This line is for printing exhibition badges. Portfolio reviews are taking place upstairs on the mezzanine, just past the glass staircase, and sign-in closes at ten-fifteen.
Woman: Oh, thank goodness I asked—I''ll head straight up!

Extract 2
Man: Hi, I left a black sketchpad on one of the tables near the 3D-printing booths about an hour ago. Has it been turned in?
Woman: Someone brought in a black sketchbook, though it has a bright orange elastic band around it and a silver sticker on the cover.
Man: Ah, mine has a plain black cover with my initials stamped in the corner. I''ll check the café seating area then.

Extract 3
Announcement: Attention Design Fair guests. Because of a brief audio calibration in the Main Auditorium, the keynote talk on sustainable packaging will start fifteen minutes later than scheduled, at one-fifteen. Meanwhile, the student furniture showcase is open right now in the West Atrium.

Extract 4
Woman: Hello, I''d like to buy two day passes for the Design Fair—one for myself and one for my brother, who''s a university student.
Man: General visitor passes are ten pounds, and students with a valid campus ID pay half price, so five pounds for your brother. That''s fifteen pounds in total, including access to all workshops.

Extract 5
Man: Hey Zara, are we still meeting at the Union Coffee Bar before the ceramics demo?
Woman: Actually, the espresso machine broke down an hour ago, so they''re only serving bottled cold drinks and there''s a huge queue. Let''s grab herbal tea from the rooftop kiosk instead.
Man: Good idea—the view up there is nicer anyway.

Extract 6
Woman: Student Union events desk, how can I help?
Caller: Hi, I booked a seat for Friday''s typography workshop at two, under the name Rustamov. Could I switch to Saturday morning?
Woman: Saturday morning''s typography session is completely full, I''m afraid, but we have two spots left on Saturday afternoon at three-thirty.
Caller: Saturday at three-thirty is fine, please move my booking there.

Extract 7
Man: Excuse me, where do we collect the printed exhibition catalogues?
Woman: We were handing them out by the south revolving doors earlier, until the delivery crates blocked the hallway. Now there''s a dedicated table inside the Bookstore opposite the lifts.

Extract 8
Woman: Please keep your student lanyard visible whenever you enter the Fabrication Lab during the fair. Technicians are checking passes at the double doors, and visitors without a lanyard have to wait for an escorted group tour.', NULL, 'Extract 8: What happens if a visitor arrives at the Fabrication Lab without a lanyard?', '["They must buy a replacement at reception.","They cannot enter the building at all.","They must wait for an escorted group tour.","They can show a digital receipt instead."]'::jsonb, 'They must wait for an escorted group tour.', 'Visitors without a lanyard have to wait for an escorted group tour.', 'easy', 'ml-l-12-p1', 'Everyday Situations at the Student Union Building & Design Fair', NULL),
('f1200000-0000-4000-8000-00000000018a'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the steward briefing for the Student Union''s Annual Design Fair. Before the industry guests arrive at the main doors, let''s check a few updated details so everyone gives consistent answers.

First, the opening ribbon-cutting was listed on the digital schedule for nine-thirty, but the Dean of Architecture is still in transit from the airport, so it will now take place at ten o''clock in the central foyer. Please remind early visitors that the textile exhibition upstairs is already open to browse.

Second, for anyone asking about the hands-on screen-printing booth: guests do not need to bring their own tote bags, as blank cotton bags are donated by the alumni association. However, every student steward working near the ink tables should wear a grey apron—not the white lab coat from engineering week, today we''re using grey aprons from the studio cupboard.

Third, the afternoon panel on sustainable footwear has changed rooms. Instead of Seminar Room B, where the projector bulb blew this morning, the panel will be held in the Council Chamber on the second floor. It has tiered seating for eighty guests.

Fourth, our guest workshop on packaging prototypes with Elena Novak begins at two-thirty in Studio Six. Entry was originally advertised at six pounds, yet a local design agency sponsored the materials, so admission is free—though attendees need a paper pass, as places are limited to twenty people.

Finally, if visitors ask about late-evening transport, the campus loop minibus runs every fifteen minutes from the north courtyard until eleven. Tell passengers to wait beside the red sculpture near the bike shelter.', NULL, 'The opening ceremony will now take place at ______ a.m. in the central foyer. (ONE WORD AND/OR A NUMBER)', NULL, 'ten', 'Although the digital schedule says 9:30, the speaker confirms it will now take place at ten o''clock.', 'easy', 'ml-l-12-p2', 'Annual Student Design Fair Steward Briefing', NULL),
('f1200000-0000-4000-8000-00000000018b'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the steward briefing for the Student Union''s Annual Design Fair. Before the industry guests arrive at the main doors, let''s check a few updated details so everyone gives consistent answers.

First, the opening ribbon-cutting was listed on the digital schedule for nine-thirty, but the Dean of Architecture is still in transit from the airport, so it will now take place at ten o''clock in the central foyer. Please remind early visitors that the textile exhibition upstairs is already open to browse.

Second, for anyone asking about the hands-on screen-printing booth: guests do not need to bring their own tote bags, as blank cotton bags are donated by the alumni association. However, every student steward working near the ink tables should wear a grey apron—not the white lab coat from engineering week, today we''re using grey aprons from the studio cupboard.

Third, the afternoon panel on sustainable footwear has changed rooms. Instead of Seminar Room B, where the projector bulb blew this morning, the panel will be held in the Council Chamber on the second floor. It has tiered seating for eighty guests.

Fourth, our guest workshop on packaging prototypes with Elena Novak begins at two-thirty in Studio Six. Entry was originally advertised at six pounds, yet a local design agency sponsored the materials, so admission is free—though attendees need a paper pass, as places are limited to twenty people.

Finally, if visitors ask about late-evening transport, the campus loop minibus runs every fifteen minutes from the north courtyard until eleven. Tell passengers to wait beside the red sculpture near the bike shelter.', NULL, 'Stewards stationed near the ink tables must wear a grey ______. (ONE WORD AND/OR A NUMBER)', NULL, 'apron', 'The speaker specifies that stewards near the ink tables should wear a grey apron.', 'easy', 'ml-l-12-p2', 'Annual Student Design Fair Steward Briefing', NULL),
('f1200000-0000-4000-8000-00000000018c'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the steward briefing for the Student Union''s Annual Design Fair. Before the industry guests arrive at the main doors, let''s check a few updated details so everyone gives consistent answers.

First, the opening ribbon-cutting was listed on the digital schedule for nine-thirty, but the Dean of Architecture is still in transit from the airport, so it will now take place at ten o''clock in the central foyer. Please remind early visitors that the textile exhibition upstairs is already open to browse.

Second, for anyone asking about the hands-on screen-printing booth: guests do not need to bring their own tote bags, as blank cotton bags are donated by the alumni association. However, every student steward working near the ink tables should wear a grey apron—not the white lab coat from engineering week, today we''re using grey aprons from the studio cupboard.

Third, the afternoon panel on sustainable footwear has changed rooms. Instead of Seminar Room B, where the projector bulb blew this morning, the panel will be held in the Council Chamber on the second floor. It has tiered seating for eighty guests.

Fourth, our guest workshop on packaging prototypes with Elena Novak begins at two-thirty in Studio Six. Entry was originally advertised at six pounds, yet a local design agency sponsored the materials, so admission is free—though attendees need a paper pass, as places are limited to twenty people.

Finally, if visitors ask about late-evening transport, the campus loop minibus runs every fifteen minutes from the north courtyard until eleven. Tell passengers to wait beside the red sculpture near the bike shelter.', NULL, 'The sustainable footwear panel has been moved to the ______ Chamber. (ONE WORD AND/OR A NUMBER)', NULL, 'Council', 'Instead of Seminar Room B, the panel will be held in the Council Chamber.', 'easy', 'ml-l-12-p2', 'Annual Student Design Fair Steward Briefing', NULL),
('f1200000-0000-4000-8000-00000000018d'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the steward briefing for the Student Union''s Annual Design Fair. Before the industry guests arrive at the main doors, let''s check a few updated details so everyone gives consistent answers.

First, the opening ribbon-cutting was listed on the digital schedule for nine-thirty, but the Dean of Architecture is still in transit from the airport, so it will now take place at ten o''clock in the central foyer. Please remind early visitors that the textile exhibition upstairs is already open to browse.

Second, for anyone asking about the hands-on screen-printing booth: guests do not need to bring their own tote bags, as blank cotton bags are donated by the alumni association. However, every student steward working near the ink tables should wear a grey apron—not the white lab coat from engineering week, today we''re using grey aprons from the studio cupboard.

Third, the afternoon panel on sustainable footwear has changed rooms. Instead of Seminar Room B, where the projector bulb blew this morning, the panel will be held in the Council Chamber on the second floor. It has tiered seating for eighty guests.

Fourth, our guest workshop on packaging prototypes with Elena Novak begins at two-thirty in Studio Six. Entry was originally advertised at six pounds, yet a local design agency sponsored the materials, so admission is free—though attendees need a paper pass, as places are limited to twenty people.

Finally, if visitors ask about late-evening transport, the campus loop minibus runs every fifteen minutes from the north courtyard until eleven. Tell passengers to wait beside the red sculpture near the bike shelter.', NULL, 'Elena Novak''s packaging prototype workshop is in Studio ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Six', 'The workshop begins at 2:30 in Studio Six.', 'easy', 'ml-l-12-p2', 'Annual Student Design Fair Steward Briefing', NULL),
('f1200000-0000-4000-8000-00000000018e'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the steward briefing for the Student Union''s Annual Design Fair. Before the industry guests arrive at the main doors, let''s check a few updated details so everyone gives consistent answers.

First, the opening ribbon-cutting was listed on the digital schedule for nine-thirty, but the Dean of Architecture is still in transit from the airport, so it will now take place at ten o''clock in the central foyer. Please remind early visitors that the textile exhibition upstairs is already open to browse.

Second, for anyone asking about the hands-on screen-printing booth: guests do not need to bring their own tote bags, as blank cotton bags are donated by the alumni association. However, every student steward working near the ink tables should wear a grey apron—not the white lab coat from engineering week, today we''re using grey aprons from the studio cupboard.

Third, the afternoon panel on sustainable footwear has changed rooms. Instead of Seminar Room B, where the projector bulb blew this morning, the panel will be held in the Council Chamber on the second floor. It has tiered seating for eighty guests.

Fourth, our guest workshop on packaging prototypes with Elena Novak begins at two-thirty in Studio Six. Entry was originally advertised at six pounds, yet a local design agency sponsored the materials, so admission is free—though attendees need a paper pass, as places are limited to twenty people.

Finally, if visitors ask about late-evening transport, the campus loop minibus runs every fifteen minutes from the north courtyard until eleven. Tell passengers to wait beside the red sculpture near the bike shelter.', NULL, 'Elena Novak''s workshop is restricted to a maximum of ______ participants. (ONE WORD AND/OR A NUMBER)', NULL, 'twenty', 'Places for the workshop are limited to twenty people.', 'easy', 'ml-l-12-p2', 'Annual Student Design Fair Steward Briefing', NULL),
('f1200000-0000-4000-8000-00000000018f'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the steward briefing for the Student Union''s Annual Design Fair. Before the industry guests arrive at the main doors, let''s check a few updated details so everyone gives consistent answers.

First, the opening ribbon-cutting was listed on the digital schedule for nine-thirty, but the Dean of Architecture is still in transit from the airport, so it will now take place at ten o''clock in the central foyer. Please remind early visitors that the textile exhibition upstairs is already open to browse.

Second, for anyone asking about the hands-on screen-printing booth: guests do not need to bring their own tote bags, as blank cotton bags are donated by the alumni association. However, every student steward working near the ink tables should wear a grey apron—not the white lab coat from engineering week, today we''re using grey aprons from the studio cupboard.

Third, the afternoon panel on sustainable footwear has changed rooms. Instead of Seminar Room B, where the projector bulb blew this morning, the panel will be held in the Council Chamber on the second floor. It has tiered seating for eighty guests.

Fourth, our guest workshop on packaging prototypes with Elena Novak begins at two-thirty in Studio Six. Entry was originally advertised at six pounds, yet a local design agency sponsored the materials, so admission is free—though attendees need a paper pass, as places are limited to twenty people.

Finally, if visitors ask about late-evening transport, the campus loop minibus runs every fifteen minutes from the north courtyard until eleven. Tell passengers to wait beside the red sculpture near the bike shelter.', NULL, 'Passengers for the campus loop minibus should wait beside the ______ sculpture. (ONE WORD AND/OR A NUMBER)', NULL, 'red', 'Passengers are told to wait beside the red sculpture near the bike shelter.', 'easy', 'ml-l-12-p2', 'Annual Student Design Fair Steward Briefing', NULL),
('f1200000-0000-4000-8000-000000000190'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: As a final-year product design student, exhibiting my folding desk lamp in the Student Union atrium was nerve-wracking at first, yet the fair''s layout made chatting with visitors effortless. Because the booths were arranged in wide, open clusters instead of narrow rows, three different studio recruiters stopped to test my prototype switch and asked for my portfolio link. That single afternoon led to two summer internship interviews.

Speaker 2: I loved the creativity on display—especially the recycled-paper chairs—but the acoustics in the central hall made holding a normal conversation almost impossible. Whenever the DJ near the entrance turned up the background music, sound bounced straight off the concrete ceiling and drowned out the student presenters. Moving live music outside to the courtyard would let people actually hear the design pitches.

Speaker 3: Honestly, what stood out for me was the zero-waste setup across the entire building. Usually, trade fairs leave mountains of single-use foam boards and plastic banners in skips by Sunday night. Here, every exhibitor used modular cardboard display walls that folded flat for reuse, and even the café switched to returnable ceramic mugs. It felt refreshing to see sustainability practised, not just printed on posters.

Speaker 4: I travelled ninety minutes by train specifically to attend the afternoon woodworking and laser-cutting demos, only to find out at the door that all workshop slots had been booked out three days earlier on an internal university portal. Non-students weren''t warned about that on the public flyer, so I ended up wandering the stalls for an hour and heading home early.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Loud background music made it hard to hear exhibitors.
B. Unclear booking rules left external visitors disappointed.
C. The open booth layout helped generate real career opportunities.
D. Practical waste-reduction measures matched the event''s values.
E. Lighting inside the exhibition hall distorted fabric colours.
F. Food prices at the Student Union café were unreasonable.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 1 says the wide, open booth clusters made chatting effortless and led to two summer internship interviews.', 'medium', 'ml-l-12-p3', 'Exhibitor & Visitor Feedback on the Student Design Fair', NULL),
('f1200000-0000-4000-8000-000000000191'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: As a final-year product design student, exhibiting my folding desk lamp in the Student Union atrium was nerve-wracking at first, yet the fair''s layout made chatting with visitors effortless. Because the booths were arranged in wide, open clusters instead of narrow rows, three different studio recruiters stopped to test my prototype switch and asked for my portfolio link. That single afternoon led to two summer internship interviews.

Speaker 2: I loved the creativity on display—especially the recycled-paper chairs—but the acoustics in the central hall made holding a normal conversation almost impossible. Whenever the DJ near the entrance turned up the background music, sound bounced straight off the concrete ceiling and drowned out the student presenters. Moving live music outside to the courtyard would let people actually hear the design pitches.

Speaker 3: Honestly, what stood out for me was the zero-waste setup across the entire building. Usually, trade fairs leave mountains of single-use foam boards and plastic banners in skips by Sunday night. Here, every exhibitor used modular cardboard display walls that folded flat for reuse, and even the café switched to returnable ceramic mugs. It felt refreshing to see sustainability practised, not just printed on posters.

Speaker 4: I travelled ninety minutes by train specifically to attend the afternoon woodworking and laser-cutting demos, only to find out at the door that all workshop slots had been booked out three days earlier on an internal university portal. Non-students weren''t warned about that on the public flyer, so I ended up wandering the stalls for an hour and heading home early.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Loud background music made it hard to hear exhibitors.
B. Unclear booking rules left external visitors disappointed.
C. The open booth layout helped generate real career opportunities.
D. Practical waste-reduction measures matched the event''s values.
E. Lighting inside the exhibition hall distorted fabric colours.
F. Food prices at the Student Union café were unreasonable.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 2 complains that DJ music bounced off the concrete ceiling and drowned out student presenters.', 'medium', 'ml-l-12-p3', 'Exhibitor & Visitor Feedback on the Student Design Fair', NULL),
('f1200000-0000-4000-8000-000000000192'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: As a final-year product design student, exhibiting my folding desk lamp in the Student Union atrium was nerve-wracking at first, yet the fair''s layout made chatting with visitors effortless. Because the booths were arranged in wide, open clusters instead of narrow rows, three different studio recruiters stopped to test my prototype switch and asked for my portfolio link. That single afternoon led to two summer internship interviews.

Speaker 2: I loved the creativity on display—especially the recycled-paper chairs—but the acoustics in the central hall made holding a normal conversation almost impossible. Whenever the DJ near the entrance turned up the background music, sound bounced straight off the concrete ceiling and drowned out the student presenters. Moving live music outside to the courtyard would let people actually hear the design pitches.

Speaker 3: Honestly, what stood out for me was the zero-waste setup across the entire building. Usually, trade fairs leave mountains of single-use foam boards and plastic banners in skips by Sunday night. Here, every exhibitor used modular cardboard display walls that folded flat for reuse, and even the café switched to returnable ceramic mugs. It felt refreshing to see sustainability practised, not just printed on posters.

Speaker 4: I travelled ninety minutes by train specifically to attend the afternoon woodworking and laser-cutting demos, only to find out at the door that all workshop slots had been booked out three days earlier on an internal university portal. Non-students weren''t warned about that on the public flyer, so I ended up wandering the stalls for an hour and heading home early.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Loud background music made it hard to hear exhibitors.
B. Unclear booking rules left external visitors disappointed.
C. The open booth layout helped generate real career opportunities.
D. Practical waste-reduction measures matched the event''s values.
E. Lighting inside the exhibition hall distorted fabric colours.
F. Food prices at the Student Union café were unreasonable.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 3 praises the modular cardboard walls and returnable ceramic mugs as real sustainability in practice.', 'medium', 'ml-l-12-p3', 'Exhibitor & Visitor Feedback on the Student Design Fair', NULL),
('f1200000-0000-4000-8000-000000000193'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: As a final-year product design student, exhibiting my folding desk lamp in the Student Union atrium was nerve-wracking at first, yet the fair''s layout made chatting with visitors effortless. Because the booths were arranged in wide, open clusters instead of narrow rows, three different studio recruiters stopped to test my prototype switch and asked for my portfolio link. That single afternoon led to two summer internship interviews.

Speaker 2: I loved the creativity on display—especially the recycled-paper chairs—but the acoustics in the central hall made holding a normal conversation almost impossible. Whenever the DJ near the entrance turned up the background music, sound bounced straight off the concrete ceiling and drowned out the student presenters. Moving live music outside to the courtyard would let people actually hear the design pitches.

Speaker 3: Honestly, what stood out for me was the zero-waste setup across the entire building. Usually, trade fairs leave mountains of single-use foam boards and plastic banners in skips by Sunday night. Here, every exhibitor used modular cardboard display walls that folded flat for reuse, and even the café switched to returnable ceramic mugs. It felt refreshing to see sustainability practised, not just printed on posters.

Speaker 4: I travelled ninety minutes by train specifically to attend the afternoon woodworking and laser-cutting demos, only to find out at the door that all workshop slots had been booked out three days earlier on an internal university portal. Non-students weren''t warned about that on the public flyer, so I ended up wandering the stalls for an hour and heading home early.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Loud background music made it hard to hear exhibitors.
B. Unclear booking rules left external visitors disappointed.
C. The open booth layout helped generate real career opportunities.
D. Practical waste-reduction measures matched the event''s values.
E. Lighting inside the exhibition hall distorted fabric colours.
F. Food prices at the Student Union café were unreasonable.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 4 travelled 90 minutes only to learn workshops were pre-booked on an internal portal without warning on the flyer.', 'medium', 'ml-l-12-p3', 'Exhibitor & Visitor Feedback on the Student Design Fair', NULL),
('f1200000-0000-4000-8000-000000000194'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Student Union Building for our Annual Design Fair! Let''s take a quick look at the ground-floor plan so you can find every studio and exhibition zone with ease.

You enter through the South Revolving Doors at the bottom center of the map, right in front of the Welcome Desk. Straight ahead opens the Central Foyer, and to your left in the bottom-left corner sits the Union Coffee Bar.

If you need to pick up a printed exhibition catalogue before exploring, turn immediately right as you pass the Welcome Desk. The Campus Bookstore occupies the bottom-right corner, right next to the main entrance.

Now walk back to the Central Foyer and head down the western corridor on your left. Directly above the Union Coffee Bar, in the middle-left section, is the Ceramics & Glass Studio, where live wheel-throwing demos run every hour. Continue straight north past the studio into the top-left corner, and you''ll find the Screen-Printing Workshop, equipped with long ink tables.

Returning to the heart of the building, right in the center above the Foyer stands the Student Furniture Showcase, arranged on low birch platforms. Directly behind it at the very top-center of the map is the Main Auditorium, where all keynote lectures take place.

Finally, cross over to the eastern wing on your right. In the middle-right hall, directly opposite the Ceramics Studio, we''ve placed the 3D-Printing & Fabrication Lab. And if you continue north into the top-right corner, you''ll reach the Career & Portfolio Lounge, where visiting studios meet graduating students.', NULL, 'Where is the Campus Bookstore located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right past the Welcome Desk leads to the bottom-right corner, Zone G.', 'medium', 'ml-l-12-p4', 'Student Union Building & Design Fair Ground-Floor Map', '{"title":"Student Union Building — Design Fair Ground Floor","entrance":"South Revolving Doors (Bottom Center)","landmarks":["Welcome Desk (just inside South Revolving Doors)","Central Foyer (center-bottom)","Union Coffee Bar (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the coffee bar"},{"label":"B","position":"top-center","hint":"Directly north of the Central Foyer"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Union Coffee Bar"},{"label":"E","position":"center","hint":"Middle of the floor, above the Central Foyer"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Revolving Doors"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000195'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Student Union Building for our Annual Design Fair! Let''s take a quick look at the ground-floor plan so you can find every studio and exhibition zone with ease.

You enter through the South Revolving Doors at the bottom center of the map, right in front of the Welcome Desk. Straight ahead opens the Central Foyer, and to your left in the bottom-left corner sits the Union Coffee Bar.

If you need to pick up a printed exhibition catalogue before exploring, turn immediately right as you pass the Welcome Desk. The Campus Bookstore occupies the bottom-right corner, right next to the main entrance.

Now walk back to the Central Foyer and head down the western corridor on your left. Directly above the Union Coffee Bar, in the middle-left section, is the Ceramics & Glass Studio, where live wheel-throwing demos run every hour. Continue straight north past the studio into the top-left corner, and you''ll find the Screen-Printing Workshop, equipped with long ink tables.

Returning to the heart of the building, right in the center above the Foyer stands the Student Furniture Showcase, arranged on low birch platforms. Directly behind it at the very top-center of the map is the Main Auditorium, where all keynote lectures take place.

Finally, cross over to the eastern wing on your right. In the middle-right hall, directly opposite the Ceramics Studio, we''ve placed the 3D-Printing & Fabrication Lab. And if you continue north into the top-right corner, you''ll reach the Career & Portfolio Lounge, where visiting studios meet graduating students.', NULL, 'Which zone represents the Ceramics & Glass Studio?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Directly above the Union Coffee Bar in the middle-left section is Zone D.', 'medium', 'ml-l-12-p4', 'Student Union Building & Design Fair Ground-Floor Map', '{"title":"Student Union Building — Design Fair Ground Floor","entrance":"South Revolving Doors (Bottom Center)","landmarks":["Welcome Desk (just inside South Revolving Doors)","Central Foyer (center-bottom)","Union Coffee Bar (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the coffee bar"},{"label":"B","position":"top-center","hint":"Directly north of the Central Foyer"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Union Coffee Bar"},{"label":"E","position":"center","hint":"Middle of the floor, above the Central Foyer"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Revolving Doors"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000196'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Student Union Building for our Annual Design Fair! Let''s take a quick look at the ground-floor plan so you can find every studio and exhibition zone with ease.

You enter through the South Revolving Doors at the bottom center of the map, right in front of the Welcome Desk. Straight ahead opens the Central Foyer, and to your left in the bottom-left corner sits the Union Coffee Bar.

If you need to pick up a printed exhibition catalogue before exploring, turn immediately right as you pass the Welcome Desk. The Campus Bookstore occupies the bottom-right corner, right next to the main entrance.

Now walk back to the Central Foyer and head down the western corridor on your left. Directly above the Union Coffee Bar, in the middle-left section, is the Ceramics & Glass Studio, where live wheel-throwing demos run every hour. Continue straight north past the studio into the top-left corner, and you''ll find the Screen-Printing Workshop, equipped with long ink tables.

Returning to the heart of the building, right in the center above the Foyer stands the Student Furniture Showcase, arranged on low birch platforms. Directly behind it at the very top-center of the map is the Main Auditorium, where all keynote lectures take place.

Finally, cross over to the eastern wing on your right. In the middle-right hall, directly opposite the Ceramics Studio, we''ve placed the 3D-Printing & Fabrication Lab. And if you continue north into the top-right corner, you''ll reach the Career & Portfolio Lounge, where visiting studios meet graduating students.', NULL, 'Where can visitors find the Screen-Printing Workshop?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing north past the Ceramics Studio into the top-left corner leads to Zone A.', 'medium', 'ml-l-12-p4', 'Student Union Building & Design Fair Ground-Floor Map', '{"title":"Student Union Building — Design Fair Ground Floor","entrance":"South Revolving Doors (Bottom Center)","landmarks":["Welcome Desk (just inside South Revolving Doors)","Central Foyer (center-bottom)","Union Coffee Bar (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the coffee bar"},{"label":"B","position":"top-center","hint":"Directly north of the Central Foyer"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Union Coffee Bar"},{"label":"E","position":"center","hint":"Middle of the floor, above the Central Foyer"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Revolving Doors"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000197'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Student Union Building for our Annual Design Fair! Let''s take a quick look at the ground-floor plan so you can find every studio and exhibition zone with ease.

You enter through the South Revolving Doors at the bottom center of the map, right in front of the Welcome Desk. Straight ahead opens the Central Foyer, and to your left in the bottom-left corner sits the Union Coffee Bar.

If you need to pick up a printed exhibition catalogue before exploring, turn immediately right as you pass the Welcome Desk. The Campus Bookstore occupies the bottom-right corner, right next to the main entrance.

Now walk back to the Central Foyer and head down the western corridor on your left. Directly above the Union Coffee Bar, in the middle-left section, is the Ceramics & Glass Studio, where live wheel-throwing demos run every hour. Continue straight north past the studio into the top-left corner, and you''ll find the Screen-Printing Workshop, equipped with long ink tables.

Returning to the heart of the building, right in the center above the Foyer stands the Student Furniture Showcase, arranged on low birch platforms. Directly behind it at the very top-center of the map is the Main Auditorium, where all keynote lectures take place.

Finally, cross over to the eastern wing on your right. In the middle-right hall, directly opposite the Ceramics Studio, we''ve placed the 3D-Printing & Fabrication Lab. And if you continue north into the top-right corner, you''ll reach the Career & Portfolio Lounge, where visiting studios meet graduating students.', NULL, 'Which zone is the Main Auditorium?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the central Student Furniture Showcase (E) at the top-center is Zone B.', 'medium', 'ml-l-12-p4', 'Student Union Building & Design Fair Ground-Floor Map', '{"title":"Student Union Building — Design Fair Ground Floor","entrance":"South Revolving Doors (Bottom Center)","landmarks":["Welcome Desk (just inside South Revolving Doors)","Central Foyer (center-bottom)","Union Coffee Bar (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the coffee bar"},{"label":"B","position":"top-center","hint":"Directly north of the Central Foyer"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Union Coffee Bar"},{"label":"E","position":"center","hint":"Middle of the floor, above the Central Foyer"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Revolving Doors"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000198'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Student Union Building for our Annual Design Fair! Let''s take a quick look at the ground-floor plan so you can find every studio and exhibition zone with ease.

You enter through the South Revolving Doors at the bottom center of the map, right in front of the Welcome Desk. Straight ahead opens the Central Foyer, and to your left in the bottom-left corner sits the Union Coffee Bar.

If you need to pick up a printed exhibition catalogue before exploring, turn immediately right as you pass the Welcome Desk. The Campus Bookstore occupies the bottom-right corner, right next to the main entrance.

Now walk back to the Central Foyer and head down the western corridor on your left. Directly above the Union Coffee Bar, in the middle-left section, is the Ceramics & Glass Studio, where live wheel-throwing demos run every hour. Continue straight north past the studio into the top-left corner, and you''ll find the Screen-Printing Workshop, equipped with long ink tables.

Returning to the heart of the building, right in the center above the Foyer stands the Student Furniture Showcase, arranged on low birch platforms. Directly behind it at the very top-center of the map is the Main Auditorium, where all keynote lectures take place.

Finally, cross over to the eastern wing on your right. In the middle-right hall, directly opposite the Ceramics Studio, we''ve placed the 3D-Printing & Fabrication Lab. And if you continue north into the top-right corner, you''ll reach the Career & Portfolio Lounge, where visiting studios meet graduating students.', NULL, 'Where is the 3D-Printing & Fabrication Lab situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right hall directly opposite the Ceramics Studio (D) is Zone F.', 'medium', 'ml-l-12-p4', 'Student Union Building & Design Fair Ground-Floor Map', '{"title":"Student Union Building — Design Fair Ground Floor","entrance":"South Revolving Doors (Bottom Center)","landmarks":["Welcome Desk (just inside South Revolving Doors)","Central Foyer (center-bottom)","Union Coffee Bar (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the coffee bar"},{"label":"B","position":"top-center","hint":"Directly north of the Central Foyer"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West corridor, above the Union Coffee Bar"},{"label":"E","position":"center","hint":"Middle of the floor, above the Central Foyer"},{"label":"F","position":"middle-right","hint":"East corridor, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Revolving Doors"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000199'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Amir, I''ve reviewed your prototype chair for the Design Fair. The steam-bent ash backrest looks remarkably clean, though I''m slightly concerned about how it behaves when someone leans back sharply.
Student: Really? I tested it with forty-kilogram weights on the seat pan yesterday, and the joints didn''t creak at all.
Tutor: Static downward weight isn''t the issue—it''s lateral twisting when a visitor shifts sideways. Before Friday''s public opening, add a slim brass cross-brace beneath the seat frame. It won''t spoil your minimalist silhouette, and it''ll stop any wobble during heavy fair traffic.
Student: Good catch—I''ll machine the brace in the workshop this afternoon.

Extract 2
President: Thanks for joining me, Hannah. Our Student Union building stays open until midnight during exam season, yet energy bills tripled over winter because students leave empty club rooms lit up with heaters running.
Hannah: We checked the booking logs last week. Half the time, a society books a seminar room for two hours, finishes in forty minutes, and forgets to switch off the wall panel. If we link room keycards to occupancy sensors, lights and radiators automatically drop to standby ten minutes after the last person leaves.
President: Won''t students get annoyed if the lights snap off while they''re quietly reading?
Hannah: Not if we use dual-sensor units that detect tiny movements—plus a gentle five-second dim warning before power-down.

Extract 3
Exhibitor: Excuse me, I''m displaying delicate hand-painted porcelain tableware at Stall Twelve, and I''m a little worried about leaving everything out on the display table overnight before Sunday''s second day. Does the Union lock the main atrium securely?
Coordinator: Yes, campus security locks all exterior doors promptly at nine, and night-shift porters patrol every floor every hour. However, because cleaning crews vacuum the foyer early in the morning before exhibitors arrive, we strongly advise anyone with fragile pieces to pack them into labelled crates and store them inside the locked cloakroom behind reception overnight.', NULL, 'Extract 1: What weakness does the tutor identify in Amir''s chair prototype?', '["The backrest wood is poorly finished.","It may wobble under sideways twisting forces.","The seat pan cannot support forty kilograms.","The brass frame looks overly complicated."]'::jsonb, 'It may wobble under sideways twisting forces.', 'The tutor warns that lateral twisting when someone shifts sideways is the issue, not static downward weight.', 'medium', 'ml-l-12-p5', 'Conversations on Student Union Spaces & Design Education', NULL),
('f1200000-0000-4000-8000-00000000019a'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Amir, I''ve reviewed your prototype chair for the Design Fair. The steam-bent ash backrest looks remarkably clean, though I''m slightly concerned about how it behaves when someone leans back sharply.
Student: Really? I tested it with forty-kilogram weights on the seat pan yesterday, and the joints didn''t creak at all.
Tutor: Static downward weight isn''t the issue—it''s lateral twisting when a visitor shifts sideways. Before Friday''s public opening, add a slim brass cross-brace beneath the seat frame. It won''t spoil your minimalist silhouette, and it''ll stop any wobble during heavy fair traffic.
Student: Good catch—I''ll machine the brace in the workshop this afternoon.

Extract 2
President: Thanks for joining me, Hannah. Our Student Union building stays open until midnight during exam season, yet energy bills tripled over winter because students leave empty club rooms lit up with heaters running.
Hannah: We checked the booking logs last week. Half the time, a society books a seminar room for two hours, finishes in forty minutes, and forgets to switch off the wall panel. If we link room keycards to occupancy sensors, lights and radiators automatically drop to standby ten minutes after the last person leaves.
President: Won''t students get annoyed if the lights snap off while they''re quietly reading?
Hannah: Not if we use dual-sensor units that detect tiny movements—plus a gentle five-second dim warning before power-down.

Extract 3
Exhibitor: Excuse me, I''m displaying delicate hand-painted porcelain tableware at Stall Twelve, and I''m a little worried about leaving everything out on the display table overnight before Sunday''s second day. Does the Union lock the main atrium securely?
Coordinator: Yes, campus security locks all exterior doors promptly at nine, and night-shift porters patrol every floor every hour. However, because cleaning crews vacuum the foyer early in the morning before exhibitors arrive, we strongly advise anyone with fragile pieces to pack them into labelled crates and store them inside the locked cloakroom behind reception overnight.', NULL, 'Extract 1: What does the tutor advise Amir to do before Friday?', '["Replace the ash backrest with metal","Fit a slim brass cross-brace under the seat","Put a ''do not sit'' sign on the prototype","Re-test the chair with heavier weights"]'::jsonb, 'Fit a slim brass cross-brace under the seat', 'The tutor recommends adding a slim brass cross-brace beneath the seat frame.', 'medium', 'ml-l-12-p5', 'Conversations on Student Union Spaces & Design Education', NULL),
('f1200000-0000-4000-8000-00000000019b'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Amir, I''ve reviewed your prototype chair for the Design Fair. The steam-bent ash backrest looks remarkably clean, though I''m slightly concerned about how it behaves when someone leans back sharply.
Student: Really? I tested it with forty-kilogram weights on the seat pan yesterday, and the joints didn''t creak at all.
Tutor: Static downward weight isn''t the issue—it''s lateral twisting when a visitor shifts sideways. Before Friday''s public opening, add a slim brass cross-brace beneath the seat frame. It won''t spoil your minimalist silhouette, and it''ll stop any wobble during heavy fair traffic.
Student: Good catch—I''ll machine the brace in the workshop this afternoon.

Extract 2
President: Thanks for joining me, Hannah. Our Student Union building stays open until midnight during exam season, yet energy bills tripled over winter because students leave empty club rooms lit up with heaters running.
Hannah: We checked the booking logs last week. Half the time, a society books a seminar room for two hours, finishes in forty minutes, and forgets to switch off the wall panel. If we link room keycards to occupancy sensors, lights and radiators automatically drop to standby ten minutes after the last person leaves.
President: Won''t students get annoyed if the lights snap off while they''re quietly reading?
Hannah: Not if we use dual-sensor units that detect tiny movements—plus a gentle five-second dim warning before power-down.

Extract 3
Exhibitor: Excuse me, I''m displaying delicate hand-painted porcelain tableware at Stall Twelve, and I''m a little worried about leaving everything out on the display table overnight before Sunday''s second day. Does the Union lock the main atrium securely?
Coordinator: Yes, campus security locks all exterior doors promptly at nine, and night-shift porters patrol every floor every hour. However, because cleaning crews vacuum the foyer early in the morning before exhibitors arrive, we strongly advise anyone with fragile pieces to pack them into labelled crates and store them inside the locked cloakroom behind reception overnight.', NULL, 'Extract 2: Why have Student Union winter energy bills risen sharply?', '["Exam season hours were extended past midnight.","Old radiators cannot be turned down manually.","Empty club rooms are left with lights and heating on.","Too many societies host late-night concerts."]'::jsonb, 'Empty club rooms are left with lights and heating on.', 'Societies often finish early and forget to switch off wall panels, leaving empty rooms lit and heated.', 'medium', 'ml-l-12-p5', 'Conversations on Student Union Spaces & Design Education', NULL),
('f1200000-0000-4000-8000-00000000019c'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Amir, I''ve reviewed your prototype chair for the Design Fair. The steam-bent ash backrest looks remarkably clean, though I''m slightly concerned about how it behaves when someone leans back sharply.
Student: Really? I tested it with forty-kilogram weights on the seat pan yesterday, and the joints didn''t creak at all.
Tutor: Static downward weight isn''t the issue—it''s lateral twisting when a visitor shifts sideways. Before Friday''s public opening, add a slim brass cross-brace beneath the seat frame. It won''t spoil your minimalist silhouette, and it''ll stop any wobble during heavy fair traffic.
Student: Good catch—I''ll machine the brace in the workshop this afternoon.

Extract 2
President: Thanks for joining me, Hannah. Our Student Union building stays open until midnight during exam season, yet energy bills tripled over winter because students leave empty club rooms lit up with heaters running.
Hannah: We checked the booking logs last week. Half the time, a society books a seminar room for two hours, finishes in forty minutes, and forgets to switch off the wall panel. If we link room keycards to occupancy sensors, lights and radiators automatically drop to standby ten minutes after the last person leaves.
President: Won''t students get annoyed if the lights snap off while they''re quietly reading?
Hannah: Not if we use dual-sensor units that detect tiny movements—plus a gentle five-second dim warning before power-down.

Extract 3
Exhibitor: Excuse me, I''m displaying delicate hand-painted porcelain tableware at Stall Twelve, and I''m a little worried about leaving everything out on the display table overnight before Sunday''s second day. Does the Union lock the main atrium securely?
Coordinator: Yes, campus security locks all exterior doors promptly at nine, and night-shift porters patrol every floor every hour. However, because cleaning crews vacuum the foyer early in the morning before exhibitors arrive, we strongly advise anyone with fragile pieces to pack them into labelled crates and store them inside the locked cloakroom behind reception overnight.', NULL, 'Extract 2: How does Hannah''s proposal avoid startling quiet readers?', '["By keeping desk lamps permanently powered","By using sensitive motion detectors and a dim warning","By asking security guards to check rooms first","By disabling sensors during exam weeks"]'::jsonb, 'By using sensitive motion detectors and a dim warning', 'Dual-sensor units detect tiny movements and give a gentle five-second dim warning before powering down.', 'medium', 'ml-l-12-p5', 'Conversations on Student Union Spaces & Design Education', NULL),
('f1200000-0000-4000-8000-00000000019d'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Amir, I''ve reviewed your prototype chair for the Design Fair. The steam-bent ash backrest looks remarkably clean, though I''m slightly concerned about how it behaves when someone leans back sharply.
Student: Really? I tested it with forty-kilogram weights on the seat pan yesterday, and the joints didn''t creak at all.
Tutor: Static downward weight isn''t the issue—it''s lateral twisting when a visitor shifts sideways. Before Friday''s public opening, add a slim brass cross-brace beneath the seat frame. It won''t spoil your minimalist silhouette, and it''ll stop any wobble during heavy fair traffic.
Student: Good catch—I''ll machine the brace in the workshop this afternoon.

Extract 2
President: Thanks for joining me, Hannah. Our Student Union building stays open until midnight during exam season, yet energy bills tripled over winter because students leave empty club rooms lit up with heaters running.
Hannah: We checked the booking logs last week. Half the time, a society books a seminar room for two hours, finishes in forty minutes, and forgets to switch off the wall panel. If we link room keycards to occupancy sensors, lights and radiators automatically drop to standby ten minutes after the last person leaves.
President: Won''t students get annoyed if the lights snap off while they''re quietly reading?
Hannah: Not if we use dual-sensor units that detect tiny movements—plus a gentle five-second dim warning before power-down.

Extract 3
Exhibitor: Excuse me, I''m displaying delicate hand-painted porcelain tableware at Stall Twelve, and I''m a little worried about leaving everything out on the display table overnight before Sunday''s second day. Does the Union lock the main atrium securely?
Coordinator: Yes, campus security locks all exterior doors promptly at nine, and night-shift porters patrol every floor every hour. However, because cleaning crews vacuum the foyer early in the morning before exhibitors arrive, we strongly advise anyone with fragile pieces to pack them into labelled crates and store them inside the locked cloakroom behind reception overnight.', NULL, 'Extract 3: Why does the coordinator advise packing away fragile porcelain overnight?', '["The main atrium doors are not locked at night.","Security porters do not patrol Stall Twelve.","Early-morning cleaning crews vacuum near the stalls.","Damp air in the atrium can crack porcelain."]'::jsonb, 'Early-morning cleaning crews vacuum near the stalls.', 'Even though the building is locked and patrolled, cleaning crews vacuum the foyer early in the morning.', 'medium', 'ml-l-12-p5', 'Conversations on Student Union Spaces & Design Education', NULL),
('f1200000-0000-4000-8000-00000000019e'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Amir, I''ve reviewed your prototype chair for the Design Fair. The steam-bent ash backrest looks remarkably clean, though I''m slightly concerned about how it behaves when someone leans back sharply.
Student: Really? I tested it with forty-kilogram weights on the seat pan yesterday, and the joints didn''t creak at all.
Tutor: Static downward weight isn''t the issue—it''s lateral twisting when a visitor shifts sideways. Before Friday''s public opening, add a slim brass cross-brace beneath the seat frame. It won''t spoil your minimalist silhouette, and it''ll stop any wobble during heavy fair traffic.
Student: Good catch—I''ll machine the brace in the workshop this afternoon.

Extract 2
President: Thanks for joining me, Hannah. Our Student Union building stays open until midnight during exam season, yet energy bills tripled over winter because students leave empty club rooms lit up with heaters running.
Hannah: We checked the booking logs last week. Half the time, a society books a seminar room for two hours, finishes in forty minutes, and forgets to switch off the wall panel. If we link room keycards to occupancy sensors, lights and radiators automatically drop to standby ten minutes after the last person leaves.
President: Won''t students get annoyed if the lights snap off while they''re quietly reading?
Hannah: Not if we use dual-sensor units that detect tiny movements—plus a gentle five-second dim warning before power-down.

Extract 3
Exhibitor: Excuse me, I''m displaying delicate hand-painted porcelain tableware at Stall Twelve, and I''m a little worried about leaving everything out on the display table overnight before Sunday''s second day. Does the Union lock the main atrium securely?
Coordinator: Yes, campus security locks all exterior doors promptly at nine, and night-shift porters patrol every floor every hour. However, because cleaning crews vacuum the foyer early in the morning before exhibitors arrive, we strongly advise anyone with fragile pieces to pack them into labelled crates and store them inside the locked cloakroom behind reception overnight.', NULL, 'Extract 3: Where should the exhibitor store packed crates overnight?', '["Underneath Stall Twelve''s table","In the locked cloakroom behind reception","Inside the Main Auditorium backstage","In the basement car park"]'::jsonb, 'In the locked cloakroom behind reception', 'The coordinator advises storing labelled crates inside the locked cloakroom behind reception.', 'medium', 'ml-l-12-p5', 'Conversations on Student Union Spaces & Design Education', NULL),
('f1200000-0000-4000-8000-00000000019f'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how university student union buildings have evolved over recent decades from rigid, single-purpose administrative blocks into highly adaptable social hubs and creative laboratories capable of hosting everything from quiet exam revision to full-scale public design fairs.

In the nineteen-sixties, campus unions were frequently designed around fixed, heavy partitions. A debating chamber, a darkroom, and a canteen were walled off with solid concrete masonry, reflecting a predictable calendar of student clubs and societies. Within two decades, however, those rigid floor plans became functionally obsolete. Digital photography replaced chemical darkrooms, acoustic coffeehouses gave way to robotics societies, and universities found themselves paying exorbitant sums to knock down load-bearing walls every time student culture shifted unexpectedly.

Contemporary campus architects avoid that trap by embracing structural clarity. Rather than scattering heavy support columns across the interior, modern student unions place primary steel trusses along the outer perimeter, creating vast, column-free floor plates inside. Interior dividers are constructed as lightweight, track-mounted screens that two staff members can slide aside in just a few minutes—turning four small seminar rooms into a single open exhibition hall for a weekend design fair.

Equally critical is the infrastructure hidden underfoot. Anyone organizing an industrial design showcase knows the hazard of trailing extension cords taped across walkways. Today''s union buildings incorporate a raised access floor system—essentially a grid of removable steel tiles resting thirty centimeters above the concrete slab. Power outlets, high-speed fibre cables, and compressed-air lines for workshop tools can be popped up at any meter-square grid point, then tucked neatly away when the exhibition ends.

Acoustic management in such open, multi-use spaces requires careful material choices. A bustling student union needs energetic buzz in its ground-floor atrium, yet quiet concentration on the mezzanine study balconies above. Architects achieve this gradient by wrapping upper balcony soffits in micro-perforated timber slats backed by mineral wool, while leaving the lower social stairwells exposed. Sound energy is absorbed as it rises, preventing café chatter from spilling into reading zones without sealing students behind isolating glass walls.

Finally, the best student unions treat the building itself as a living teaching tool. Exposed steel structural joints, visible rainwater harvesting pipes, and colour-coded ventilation ducts allow architecture, sustainability, and engineering undergraduates to study how their own campus works in real time—measuring airflow, tracking energy meters, and turning everyday student life into an ongoing, hands-on lesson in thoughtful, adaptable design.', NULL, '1960s student unions became costly to remodel because rooms were divided by solid ______ walls. (ONE WORD ONLY)', NULL, 'concrete', 'The lecture notes rooms were ''walled off with solid concrete masonry,'' making remodelling expensive.', 'hard', 'ml-l-12-p6', 'Lecture: Designing Adaptable Student Union Architecture', NULL),
('f1200000-0000-4000-8000-0000000001a0'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how university student union buildings have evolved over recent decades from rigid, single-purpose administrative blocks into highly adaptable social hubs and creative laboratories capable of hosting everything from quiet exam revision to full-scale public design fairs.

In the nineteen-sixties, campus unions were frequently designed around fixed, heavy partitions. A debating chamber, a darkroom, and a canteen were walled off with solid concrete masonry, reflecting a predictable calendar of student clubs and societies. Within two decades, however, those rigid floor plans became functionally obsolete. Digital photography replaced chemical darkrooms, acoustic coffeehouses gave way to robotics societies, and universities found themselves paying exorbitant sums to knock down load-bearing walls every time student culture shifted unexpectedly.

Contemporary campus architects avoid that trap by embracing structural clarity. Rather than scattering heavy support columns across the interior, modern student unions place primary steel trusses along the outer perimeter, creating vast, column-free floor plates inside. Interior dividers are constructed as lightweight, track-mounted screens that two staff members can slide aside in just a few minutes—turning four small seminar rooms into a single open exhibition hall for a weekend design fair.

Equally critical is the infrastructure hidden underfoot. Anyone organizing an industrial design showcase knows the hazard of trailing extension cords taped across walkways. Today''s union buildings incorporate a raised access floor system—essentially a grid of removable steel tiles resting thirty centimeters above the concrete slab. Power outlets, high-speed fibre cables, and compressed-air lines for workshop tools can be popped up at any meter-square grid point, then tucked neatly away when the exhibition ends.

Acoustic management in such open, multi-use spaces requires careful material choices. A bustling student union needs energetic buzz in its ground-floor atrium, yet quiet concentration on the mezzanine study balconies above. Architects achieve this gradient by wrapping upper balcony soffits in micro-perforated timber slats backed by mineral wool, while leaving the lower social stairwells exposed. Sound energy is absorbed as it rises, preventing café chatter from spilling into reading zones without sealing students behind isolating glass walls.

Finally, the best student unions treat the building itself as a living teaching tool. Exposed steel structural joints, visible rainwater harvesting pipes, and colour-coded ventilation ducts allow architecture, sustainability, and engineering undergraduates to study how their own campus works in real time—measuring airflow, tracking energy meters, and turning everyday student life into an ongoing, hands-on lesson in thoughtful, adaptable design.', NULL, 'Placing steel trusses on the outer ______ creates wide, column-free interiors. (ONE WORD ONLY)', NULL, 'perimeter', 'Modern unions ''place primary steel trusses along the outer perimeter.''', 'hard', 'ml-l-12-p6', 'Lecture: Designing Adaptable Student Union Architecture', NULL),
('f1200000-0000-4000-8000-0000000001a1'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how university student union buildings have evolved over recent decades from rigid, single-purpose administrative blocks into highly adaptable social hubs and creative laboratories capable of hosting everything from quiet exam revision to full-scale public design fairs.

In the nineteen-sixties, campus unions were frequently designed around fixed, heavy partitions. A debating chamber, a darkroom, and a canteen were walled off with solid concrete masonry, reflecting a predictable calendar of student clubs and societies. Within two decades, however, those rigid floor plans became functionally obsolete. Digital photography replaced chemical darkrooms, acoustic coffeehouses gave way to robotics societies, and universities found themselves paying exorbitant sums to knock down load-bearing walls every time student culture shifted unexpectedly.

Contemporary campus architects avoid that trap by embracing structural clarity. Rather than scattering heavy support columns across the interior, modern student unions place primary steel trusses along the outer perimeter, creating vast, column-free floor plates inside. Interior dividers are constructed as lightweight, track-mounted screens that two staff members can slide aside in just a few minutes—turning four small seminar rooms into a single open exhibition hall for a weekend design fair.

Equally critical is the infrastructure hidden underfoot. Anyone organizing an industrial design showcase knows the hazard of trailing extension cords taped across walkways. Today''s union buildings incorporate a raised access floor system—essentially a grid of removable steel tiles resting thirty centimeters above the concrete slab. Power outlets, high-speed fibre cables, and compressed-air lines for workshop tools can be popped up at any meter-square grid point, then tucked neatly away when the exhibition ends.

Acoustic management in such open, multi-use spaces requires careful material choices. A bustling student union needs energetic buzz in its ground-floor atrium, yet quiet concentration on the mezzanine study balconies above. Architects achieve this gradient by wrapping upper balcony soffits in micro-perforated timber slats backed by mineral wool, while leaving the lower social stairwells exposed. Sound energy is absorbed as it rises, preventing café chatter from spilling into reading zones without sealing students behind isolating glass walls.

Finally, the best student unions treat the building itself as a living teaching tool. Exposed steel structural joints, visible rainwater harvesting pipes, and colour-coded ventilation ducts allow architecture, sustainability, and engineering undergraduates to study how their own campus works in real time—measuring airflow, tracking energy meters, and turning everyday student life into an ongoing, hands-on lesson in thoughtful, adaptable design.', NULL, 'Lightweight, track-mounted ______ allow staff to merge seminar rooms into an exhibition hall. (ONE WORD ONLY)', NULL, 'screens', 'Interior dividers are ''lightweight, track-mounted screens'' that slide aside in minutes.', 'hard', 'ml-l-12-p6', 'Lecture: Designing Adaptable Student Union Architecture', NULL),
('f1200000-0000-4000-8000-0000000001a2'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how university student union buildings have evolved over recent decades from rigid, single-purpose administrative blocks into highly adaptable social hubs and creative laboratories capable of hosting everything from quiet exam revision to full-scale public design fairs.

In the nineteen-sixties, campus unions were frequently designed around fixed, heavy partitions. A debating chamber, a darkroom, and a canteen were walled off with solid concrete masonry, reflecting a predictable calendar of student clubs and societies. Within two decades, however, those rigid floor plans became functionally obsolete. Digital photography replaced chemical darkrooms, acoustic coffeehouses gave way to robotics societies, and universities found themselves paying exorbitant sums to knock down load-bearing walls every time student culture shifted unexpectedly.

Contemporary campus architects avoid that trap by embracing structural clarity. Rather than scattering heavy support columns across the interior, modern student unions place primary steel trusses along the outer perimeter, creating vast, column-free floor plates inside. Interior dividers are constructed as lightweight, track-mounted screens that two staff members can slide aside in just a few minutes—turning four small seminar rooms into a single open exhibition hall for a weekend design fair.

Equally critical is the infrastructure hidden underfoot. Anyone organizing an industrial design showcase knows the hazard of trailing extension cords taped across walkways. Today''s union buildings incorporate a raised access floor system—essentially a grid of removable steel tiles resting thirty centimeters above the concrete slab. Power outlets, high-speed fibre cables, and compressed-air lines for workshop tools can be popped up at any meter-square grid point, then tucked neatly away when the exhibition ends.

Acoustic management in such open, multi-use spaces requires careful material choices. A bustling student union needs energetic buzz in its ground-floor atrium, yet quiet concentration on the mezzanine study balconies above. Architects achieve this gradient by wrapping upper balcony soffits in micro-perforated timber slats backed by mineral wool, while leaving the lower social stairwells exposed. Sound energy is absorbed as it rises, preventing café chatter from spilling into reading zones without sealing students behind isolating glass walls.

Finally, the best student unions treat the building itself as a living teaching tool. Exposed steel structural joints, visible rainwater harvesting pipes, and colour-coded ventilation ducts allow architecture, sustainability, and engineering undergraduates to study how their own campus works in real time—measuring airflow, tracking energy meters, and turning everyday student life into an ongoing, hands-on lesson in thoughtful, adaptable design.', NULL, 'A raised floor grid of removable ______ lets organizers place power outlets anywhere without trailing cords. (ONE WORD ONLY)', NULL, 'tiles', 'A raised access floor system uses ''a grid of removable steel tiles.''', 'hard', 'ml-l-12-p6', 'Lecture: Designing Adaptable Student Union Architecture', NULL),
('f1200000-0000-4000-8000-0000000001a3'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how university student union buildings have evolved over recent decades from rigid, single-purpose administrative blocks into highly adaptable social hubs and creative laboratories capable of hosting everything from quiet exam revision to full-scale public design fairs.

In the nineteen-sixties, campus unions were frequently designed around fixed, heavy partitions. A debating chamber, a darkroom, and a canteen were walled off with solid concrete masonry, reflecting a predictable calendar of student clubs and societies. Within two decades, however, those rigid floor plans became functionally obsolete. Digital photography replaced chemical darkrooms, acoustic coffeehouses gave way to robotics societies, and universities found themselves paying exorbitant sums to knock down load-bearing walls every time student culture shifted unexpectedly.

Contemporary campus architects avoid that trap by embracing structural clarity. Rather than scattering heavy support columns across the interior, modern student unions place primary steel trusses along the outer perimeter, creating vast, column-free floor plates inside. Interior dividers are constructed as lightweight, track-mounted screens that two staff members can slide aside in just a few minutes—turning four small seminar rooms into a single open exhibition hall for a weekend design fair.

Equally critical is the infrastructure hidden underfoot. Anyone organizing an industrial design showcase knows the hazard of trailing extension cords taped across walkways. Today''s union buildings incorporate a raised access floor system—essentially a grid of removable steel tiles resting thirty centimeters above the concrete slab. Power outlets, high-speed fibre cables, and compressed-air lines for workshop tools can be popped up at any meter-square grid point, then tucked neatly away when the exhibition ends.

Acoustic management in such open, multi-use spaces requires careful material choices. A bustling student union needs energetic buzz in its ground-floor atrium, yet quiet concentration on the mezzanine study balconies above. Architects achieve this gradient by wrapping upper balcony soffits in micro-perforated timber slats backed by mineral wool, while leaving the lower social stairwells exposed. Sound energy is absorbed as it rises, preventing café chatter from spilling into reading zones without sealing students behind isolating glass walls.

Finally, the best student unions treat the building itself as a living teaching tool. Exposed steel structural joints, visible rainwater harvesting pipes, and colour-coded ventilation ducts allow architecture, sustainability, and engineering undergraduates to study how their own campus works in real time—measuring airflow, tracking energy meters, and turning everyday student life into an ongoing, hands-on lesson in thoughtful, adaptable design.', NULL, 'Upper study balconies absorb rising café noise using perforated timber slats backed by mineral ______. (ONE WORD ONLY)', NULL, 'wool', 'Balcony soffits are wrapped in ''micro-perforated timber slats backed by mineral wool.''', 'hard', 'ml-l-12-p6', 'Lecture: Designing Adaptable Student Union Architecture', NULL),
('f1200000-0000-4000-8000-0000000001a4'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining how university student union buildings have evolved over recent decades from rigid, single-purpose administrative blocks into highly adaptable social hubs and creative laboratories capable of hosting everything from quiet exam revision to full-scale public design fairs.

In the nineteen-sixties, campus unions were frequently designed around fixed, heavy partitions. A debating chamber, a darkroom, and a canteen were walled off with solid concrete masonry, reflecting a predictable calendar of student clubs and societies. Within two decades, however, those rigid floor plans became functionally obsolete. Digital photography replaced chemical darkrooms, acoustic coffeehouses gave way to robotics societies, and universities found themselves paying exorbitant sums to knock down load-bearing walls every time student culture shifted unexpectedly.

Contemporary campus architects avoid that trap by embracing structural clarity. Rather than scattering heavy support columns across the interior, modern student unions place primary steel trusses along the outer perimeter, creating vast, column-free floor plates inside. Interior dividers are constructed as lightweight, track-mounted screens that two staff members can slide aside in just a few minutes—turning four small seminar rooms into a single open exhibition hall for a weekend design fair.

Equally critical is the infrastructure hidden underfoot. Anyone organizing an industrial design showcase knows the hazard of trailing extension cords taped across walkways. Today''s union buildings incorporate a raised access floor system—essentially a grid of removable steel tiles resting thirty centimeters above the concrete slab. Power outlets, high-speed fibre cables, and compressed-air lines for workshop tools can be popped up at any meter-square grid point, then tucked neatly away when the exhibition ends.

Acoustic management in such open, multi-use spaces requires careful material choices. A bustling student union needs energetic buzz in its ground-floor atrium, yet quiet concentration on the mezzanine study balconies above. Architects achieve this gradient by wrapping upper balcony soffits in micro-perforated timber slats backed by mineral wool, while leaving the lower social stairwells exposed. Sound energy is absorbed as it rises, preventing café chatter from spilling into reading zones without sealing students behind isolating glass walls.

Finally, the best student unions treat the building itself as a living teaching tool. Exposed steel structural joints, visible rainwater harvesting pipes, and colour-coded ventilation ducts allow architecture, sustainability, and engineering undergraduates to study how their own campus works in real time—measuring airflow, tracking energy meters, and turning everyday student life into an ongoing, hands-on lesson in thoughtful, adaptable design.', NULL, 'Visible structural joints and colour-coded ______ ducts turn the building into a live learning tool. (ONE WORD ONLY)', NULL, 'ventilation', 'The lecture mentions ''colour-coded ventilation ducts'' for students to study in real time.', 'hard', 'ml-l-12-p6', 'Lecture: Designing Adaptable Student Union Architecture', NULL)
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
