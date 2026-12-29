-- Multilevel Listening Paper 10 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-00000000013c'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the heritage steam train to Oakridge?
Man: This line is for the afternoon diesel excursion. The steam train departs from Platform Three on the far side of the footbridge, and boarding starts in ten minutes.
Woman: Thanks for catching that—I would have stood here for ages!

Extract 2
Man: Hi, I booked two tickets online for the seven o''clock silent film screening in the Old Waiting Room, under the name Tursunov.
Woman: Let me pull up your booking. Yes, I see two seats in Row D. Just scan this paper pass at the velvet rope, and remember that hot food isn''t permitted inside the historic hall.

Extract 3
Announcement: Attention festival visitors. Due to a brief power check in the Signal Box Gallery, the railway photography exhibition will open thirty minutes later than advertised, at eleven-thirty. Meanwhile, the outdoor locomotive turntable demonstration is running right on schedule in the North Yard.

Extract 4
Woman: Good morning. How much are the festival day passes for two adults and one twelve-year-old?
Man: Adult passes are twelve pounds each, and children under fourteen pay half price, so six pounds for your son. That comes to thirty pounds altogether, which includes all screenings and platform tours.

Extract 5
Man: Hey Nadia, are we still meeting at the Carriage Café before the director''s Q&A?
Woman: Actually, the café has a forty-minute wait for tables because of the midday tour group. Let''s grab sandwiches from the kiosk near the ticket office and sit on the platform benches instead.
Man: Good call—we''ll get to the hall in plenty of time that way.

Extract 6
Woman: Festival box office, how may I help?
Caller: Hello, I reserved a seat for Saturday''s documentary on vintage sleepers, but my train into town is delayed. Could I switch to Sunday''s matinee?
Woman: Sunday''s matinee is sold out, I''m afraid, though we still have a few seats left for Sunday evening at six-fifteen.
Caller: Six-fifteen on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where can I pick up the audio guide for the locomotive shed?
Woman: We used to hand them out at the main gate, but since the restoration of the brick archway started, the desk moved inside the Gift Shop next to the clock tower.

Extract 8
Woman: Please keep hold of your stamped festival wristband if you step outside the station gates for lunch. Security staff check wristbands at the turnstiles on re-entry, and paper receipts alone won''t get you back onto the concourse.', NULL, 'Extract 1: Why does the woman leave the queue?', '["The steam train has been cancelled.","She was waiting for the wrong train.","Boarding for her train has already closed.","She needs to buy a ticket at the bridge."]'::jsonb, 'She was waiting for the wrong train.', 'The man tells her this line is for the diesel excursion, whereas the steam train leaves from Platform Three.', 'easy', 'ml-l-10-p1', 'Everyday Situations at the Railway Heritage Station & Film Festival', NULL),
('f1200000-0000-4000-8000-00000000013d'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the heritage steam train to Oakridge?
Man: This line is for the afternoon diesel excursion. The steam train departs from Platform Three on the far side of the footbridge, and boarding starts in ten minutes.
Woman: Thanks for catching that—I would have stood here for ages!

Extract 2
Man: Hi, I booked two tickets online for the seven o''clock silent film screening in the Old Waiting Room, under the name Tursunov.
Woman: Let me pull up your booking. Yes, I see two seats in Row D. Just scan this paper pass at the velvet rope, and remember that hot food isn''t permitted inside the historic hall.

Extract 3
Announcement: Attention festival visitors. Due to a brief power check in the Signal Box Gallery, the railway photography exhibition will open thirty minutes later than advertised, at eleven-thirty. Meanwhile, the outdoor locomotive turntable demonstration is running right on schedule in the North Yard.

Extract 4
Woman: Good morning. How much are the festival day passes for two adults and one twelve-year-old?
Man: Adult passes are twelve pounds each, and children under fourteen pay half price, so six pounds for your son. That comes to thirty pounds altogether, which includes all screenings and platform tours.

Extract 5
Man: Hey Nadia, are we still meeting at the Carriage Café before the director''s Q&A?
Woman: Actually, the café has a forty-minute wait for tables because of the midday tour group. Let''s grab sandwiches from the kiosk near the ticket office and sit on the platform benches instead.
Man: Good call—we''ll get to the hall in plenty of time that way.

Extract 6
Woman: Festival box office, how may I help?
Caller: Hello, I reserved a seat for Saturday''s documentary on vintage sleepers, but my train into town is delayed. Could I switch to Sunday''s matinee?
Woman: Sunday''s matinee is sold out, I''m afraid, though we still have a few seats left for Sunday evening at six-fifteen.
Caller: Six-fifteen on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where can I pick up the audio guide for the locomotive shed?
Woman: We used to hand them out at the main gate, but since the restoration of the brick archway started, the desk moved inside the Gift Shop next to the clock tower.

Extract 8
Woman: Please keep hold of your stamped festival wristband if you step outside the station gates for lunch. Security staff check wristbands at the turnstiles on re-entry, and paper receipts alone won''t get you back onto the concourse.', NULL, 'Extract 2: What restriction applies to the Old Waiting Room?', '["Paper passes are not accepted.","Seats in Row D are reserved for staff.","Hot food cannot be brought inside.","Photography is banned during the film."]'::jsonb, 'Hot food cannot be brought inside.', 'The woman reminds the visitor that hot food isn''t permitted inside the historic hall.', 'easy', 'ml-l-10-p1', 'Everyday Situations at the Railway Heritage Station & Film Festival', NULL),
('f1200000-0000-4000-8000-00000000013e'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the heritage steam train to Oakridge?
Man: This line is for the afternoon diesel excursion. The steam train departs from Platform Three on the far side of the footbridge, and boarding starts in ten minutes.
Woman: Thanks for catching that—I would have stood here for ages!

Extract 2
Man: Hi, I booked two tickets online for the seven o''clock silent film screening in the Old Waiting Room, under the name Tursunov.
Woman: Let me pull up your booking. Yes, I see two seats in Row D. Just scan this paper pass at the velvet rope, and remember that hot food isn''t permitted inside the historic hall.

Extract 3
Announcement: Attention festival visitors. Due to a brief power check in the Signal Box Gallery, the railway photography exhibition will open thirty minutes later than advertised, at eleven-thirty. Meanwhile, the outdoor locomotive turntable demonstration is running right on schedule in the North Yard.

Extract 4
Woman: Good morning. How much are the festival day passes for two adults and one twelve-year-old?
Man: Adult passes are twelve pounds each, and children under fourteen pay half price, so six pounds for your son. That comes to thirty pounds altogether, which includes all screenings and platform tours.

Extract 5
Man: Hey Nadia, are we still meeting at the Carriage Café before the director''s Q&A?
Woman: Actually, the café has a forty-minute wait for tables because of the midday tour group. Let''s grab sandwiches from the kiosk near the ticket office and sit on the platform benches instead.
Man: Good call—we''ll get to the hall in plenty of time that way.

Extract 6
Woman: Festival box office, how may I help?
Caller: Hello, I reserved a seat for Saturday''s documentary on vintage sleepers, but my train into town is delayed. Could I switch to Sunday''s matinee?
Woman: Sunday''s matinee is sold out, I''m afraid, though we still have a few seats left for Sunday evening at six-fifteen.
Caller: Six-fifteen on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where can I pick up the audio guide for the locomotive shed?
Woman: We used to hand them out at the main gate, but since the restoration of the brick archway started, the desk moved inside the Gift Shop next to the clock tower.

Extract 8
Woman: Please keep hold of your stamped festival wristband if you step outside the station gates for lunch. Security staff check wristbands at the turnstiles on re-entry, and paper receipts alone won''t get you back onto the concourse.', NULL, 'Extract 3: What can visitors do immediately according to the announcement?', '["Visit the railway photography exhibition","Watch the locomotive turntable demonstration","Tour the Signal Box Gallery","Collect a revised festival timetable"]'::jsonb, 'Watch the locomotive turntable demonstration', 'The photography exhibition is delayed by 30 minutes, while the turntable demonstration is running on schedule.', 'easy', 'ml-l-10-p1', 'Everyday Situations at the Railway Heritage Station & Film Festival', NULL),
('f1200000-0000-4000-8000-00000000013f'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the heritage steam train to Oakridge?
Man: This line is for the afternoon diesel excursion. The steam train departs from Platform Three on the far side of the footbridge, and boarding starts in ten minutes.
Woman: Thanks for catching that—I would have stood here for ages!

Extract 2
Man: Hi, I booked two tickets online for the seven o''clock silent film screening in the Old Waiting Room, under the name Tursunov.
Woman: Let me pull up your booking. Yes, I see two seats in Row D. Just scan this paper pass at the velvet rope, and remember that hot food isn''t permitted inside the historic hall.

Extract 3
Announcement: Attention festival visitors. Due to a brief power check in the Signal Box Gallery, the railway photography exhibition will open thirty minutes later than advertised, at eleven-thirty. Meanwhile, the outdoor locomotive turntable demonstration is running right on schedule in the North Yard.

Extract 4
Woman: Good morning. How much are the festival day passes for two adults and one twelve-year-old?
Man: Adult passes are twelve pounds each, and children under fourteen pay half price, so six pounds for your son. That comes to thirty pounds altogether, which includes all screenings and platform tours.

Extract 5
Man: Hey Nadia, are we still meeting at the Carriage Café before the director''s Q&A?
Woman: Actually, the café has a forty-minute wait for tables because of the midday tour group. Let''s grab sandwiches from the kiosk near the ticket office and sit on the platform benches instead.
Man: Good call—we''ll get to the hall in plenty of time that way.

Extract 6
Woman: Festival box office, how may I help?
Caller: Hello, I reserved a seat for Saturday''s documentary on vintage sleepers, but my train into town is delayed. Could I switch to Sunday''s matinee?
Woman: Sunday''s matinee is sold out, I''m afraid, though we still have a few seats left for Sunday evening at six-fifteen.
Caller: Six-fifteen on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where can I pick up the audio guide for the locomotive shed?
Woman: We used to hand them out at the main gate, but since the restoration of the brick archway started, the desk moved inside the Gift Shop next to the clock tower.

Extract 8
Woman: Please keep hold of your stamped festival wristband if you step outside the station gates for lunch. Security staff check wristbands at the turnstiles on re-entry, and paper receipts alone won''t get you back onto the concourse.', NULL, 'Extract 4: How much does a child''s festival day pass cost?', '["Six pounds","Twelve pounds","Eighteen pounds","Thirty pounds"]'::jsonb, 'Six pounds', 'Adult passes are 12 pounds and children under 14 pay half price, which is six pounds.', 'easy', 'ml-l-10-p1', 'Everyday Situations at the Railway Heritage Station & Film Festival', NULL),
('f1200000-0000-4000-8000-000000000140'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the heritage steam train to Oakridge?
Man: This line is for the afternoon diesel excursion. The steam train departs from Platform Three on the far side of the footbridge, and boarding starts in ten minutes.
Woman: Thanks for catching that—I would have stood here for ages!

Extract 2
Man: Hi, I booked two tickets online for the seven o''clock silent film screening in the Old Waiting Room, under the name Tursunov.
Woman: Let me pull up your booking. Yes, I see two seats in Row D. Just scan this paper pass at the velvet rope, and remember that hot food isn''t permitted inside the historic hall.

Extract 3
Announcement: Attention festival visitors. Due to a brief power check in the Signal Box Gallery, the railway photography exhibition will open thirty minutes later than advertised, at eleven-thirty. Meanwhile, the outdoor locomotive turntable demonstration is running right on schedule in the North Yard.

Extract 4
Woman: Good morning. How much are the festival day passes for two adults and one twelve-year-old?
Man: Adult passes are twelve pounds each, and children under fourteen pay half price, so six pounds for your son. That comes to thirty pounds altogether, which includes all screenings and platform tours.

Extract 5
Man: Hey Nadia, are we still meeting at the Carriage Café before the director''s Q&A?
Woman: Actually, the café has a forty-minute wait for tables because of the midday tour group. Let''s grab sandwiches from the kiosk near the ticket office and sit on the platform benches instead.
Man: Good call—we''ll get to the hall in plenty of time that way.

Extract 6
Woman: Festival box office, how may I help?
Caller: Hello, I reserved a seat for Saturday''s documentary on vintage sleepers, but my train into town is delayed. Could I switch to Sunday''s matinee?
Woman: Sunday''s matinee is sold out, I''m afraid, though we still have a few seats left for Sunday evening at six-fifteen.
Caller: Six-fifteen on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where can I pick up the audio guide for the locomotive shed?
Woman: We used to hand them out at the main gate, but since the restoration of the brick archway started, the desk moved inside the Gift Shop next to the clock tower.

Extract 8
Woman: Please keep hold of your stamped festival wristband if you step outside the station gates for lunch. Security staff check wristbands at the turnstiles on re-entry, and paper receipts alone won''t get you back onto the concourse.', NULL, 'Extract 5: Why does Nadia suggest eating on the platform benches?', '["The Carriage Café is closed for a private event.","The director''s Q&A was moved to the platform.","The café has a long wait for tables.","She prefers the kiosk''s hot meals."]'::jsonb, 'The café has a long wait for tables.', 'Nadia says the Carriage Café has a forty-minute wait for tables because of a midday tour group.', 'easy', 'ml-l-10-p1', 'Everyday Situations at the Railway Heritage Station & Film Festival', NULL),
('f1200000-0000-4000-8000-000000000141'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the heritage steam train to Oakridge?
Man: This line is for the afternoon diesel excursion. The steam train departs from Platform Three on the far side of the footbridge, and boarding starts in ten minutes.
Woman: Thanks for catching that—I would have stood here for ages!

Extract 2
Man: Hi, I booked two tickets online for the seven o''clock silent film screening in the Old Waiting Room, under the name Tursunov.
Woman: Let me pull up your booking. Yes, I see two seats in Row D. Just scan this paper pass at the velvet rope, and remember that hot food isn''t permitted inside the historic hall.

Extract 3
Announcement: Attention festival visitors. Due to a brief power check in the Signal Box Gallery, the railway photography exhibition will open thirty minutes later than advertised, at eleven-thirty. Meanwhile, the outdoor locomotive turntable demonstration is running right on schedule in the North Yard.

Extract 4
Woman: Good morning. How much are the festival day passes for two adults and one twelve-year-old?
Man: Adult passes are twelve pounds each, and children under fourteen pay half price, so six pounds for your son. That comes to thirty pounds altogether, which includes all screenings and platform tours.

Extract 5
Man: Hey Nadia, are we still meeting at the Carriage Café before the director''s Q&A?
Woman: Actually, the café has a forty-minute wait for tables because of the midday tour group. Let''s grab sandwiches from the kiosk near the ticket office and sit on the platform benches instead.
Man: Good call—we''ll get to the hall in plenty of time that way.

Extract 6
Woman: Festival box office, how may I help?
Caller: Hello, I reserved a seat for Saturday''s documentary on vintage sleepers, but my train into town is delayed. Could I switch to Sunday''s matinee?
Woman: Sunday''s matinee is sold out, I''m afraid, though we still have a few seats left for Sunday evening at six-fifteen.
Caller: Six-fifteen on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where can I pick up the audio guide for the locomotive shed?
Woman: We used to hand them out at the main gate, but since the restoration of the brick archway started, the desk moved inside the Gift Shop next to the clock tower.

Extract 8
Woman: Please keep hold of your stamped festival wristband if you step outside the station gates for lunch. Security staff check wristbands at the turnstiles on re-entry, and paper receipts alone won''t get you back onto the concourse.', NULL, 'Extract 6: When will the caller attend the documentary screening?', '["Saturday evening","Sunday morning","Sunday afternoon matinee","Sunday at 6:15 p.m."]'::jsonb, 'Sunday at 6:15 p.m.', 'Sunday''s matinee is sold out, so the caller accepts seats for Sunday evening at six-fifteen.', 'easy', 'ml-l-10-p1', 'Everyday Situations at the Railway Heritage Station & Film Festival', NULL),
('f1200000-0000-4000-8000-000000000142'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the heritage steam train to Oakridge?
Man: This line is for the afternoon diesel excursion. The steam train departs from Platform Three on the far side of the footbridge, and boarding starts in ten minutes.
Woman: Thanks for catching that—I would have stood here for ages!

Extract 2
Man: Hi, I booked two tickets online for the seven o''clock silent film screening in the Old Waiting Room, under the name Tursunov.
Woman: Let me pull up your booking. Yes, I see two seats in Row D. Just scan this paper pass at the velvet rope, and remember that hot food isn''t permitted inside the historic hall.

Extract 3
Announcement: Attention festival visitors. Due to a brief power check in the Signal Box Gallery, the railway photography exhibition will open thirty minutes later than advertised, at eleven-thirty. Meanwhile, the outdoor locomotive turntable demonstration is running right on schedule in the North Yard.

Extract 4
Woman: Good morning. How much are the festival day passes for two adults and one twelve-year-old?
Man: Adult passes are twelve pounds each, and children under fourteen pay half price, so six pounds for your son. That comes to thirty pounds altogether, which includes all screenings and platform tours.

Extract 5
Man: Hey Nadia, are we still meeting at the Carriage Café before the director''s Q&A?
Woman: Actually, the café has a forty-minute wait for tables because of the midday tour group. Let''s grab sandwiches from the kiosk near the ticket office and sit on the platform benches instead.
Man: Good call—we''ll get to the hall in plenty of time that way.

Extract 6
Woman: Festival box office, how may I help?
Caller: Hello, I reserved a seat for Saturday''s documentary on vintage sleepers, but my train into town is delayed. Could I switch to Sunday''s matinee?
Woman: Sunday''s matinee is sold out, I''m afraid, though we still have a few seats left for Sunday evening at six-fifteen.
Caller: Six-fifteen on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where can I pick up the audio guide for the locomotive shed?
Woman: We used to hand them out at the main gate, but since the restoration of the brick archway started, the desk moved inside the Gift Shop next to the clock tower.

Extract 8
Woman: Please keep hold of your stamped festival wristband if you step outside the station gates for lunch. Security staff check wristbands at the turnstiles on re-entry, and paper receipts alone won''t get you back onto the concourse.', NULL, 'Extract 7: Where are audio guides currently distributed?', '["At the main gate","Inside the Gift Shop","At the brick archway","Inside the locomotive shed"]'::jsonb, 'Inside the Gift Shop', 'Because of restoration work, the audio guide desk moved inside the Gift Shop next to the clock tower.', 'easy', 'ml-l-10-p1', 'Everyday Situations at the Railway Heritage Station & Film Festival', NULL),
('f1200000-0000-4000-8000-000000000143'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, is this the queue for the heritage steam train to Oakridge?
Man: This line is for the afternoon diesel excursion. The steam train departs from Platform Three on the far side of the footbridge, and boarding starts in ten minutes.
Woman: Thanks for catching that—I would have stood here for ages!

Extract 2
Man: Hi, I booked two tickets online for the seven o''clock silent film screening in the Old Waiting Room, under the name Tursunov.
Woman: Let me pull up your booking. Yes, I see two seats in Row D. Just scan this paper pass at the velvet rope, and remember that hot food isn''t permitted inside the historic hall.

Extract 3
Announcement: Attention festival visitors. Due to a brief power check in the Signal Box Gallery, the railway photography exhibition will open thirty minutes later than advertised, at eleven-thirty. Meanwhile, the outdoor locomotive turntable demonstration is running right on schedule in the North Yard.

Extract 4
Woman: Good morning. How much are the festival day passes for two adults and one twelve-year-old?
Man: Adult passes are twelve pounds each, and children under fourteen pay half price, so six pounds for your son. That comes to thirty pounds altogether, which includes all screenings and platform tours.

Extract 5
Man: Hey Nadia, are we still meeting at the Carriage Café before the director''s Q&A?
Woman: Actually, the café has a forty-minute wait for tables because of the midday tour group. Let''s grab sandwiches from the kiosk near the ticket office and sit on the platform benches instead.
Man: Good call—we''ll get to the hall in plenty of time that way.

Extract 6
Woman: Festival box office, how may I help?
Caller: Hello, I reserved a seat for Saturday''s documentary on vintage sleepers, but my train into town is delayed. Could I switch to Sunday''s matinee?
Woman: Sunday''s matinee is sold out, I''m afraid, though we still have a few seats left for Sunday evening at six-fifteen.
Caller: Six-fifteen on Sunday works nicely, thank you.

Extract 7
Man: Excuse me, where can I pick up the audio guide for the locomotive shed?
Woman: We used to hand them out at the main gate, but since the restoration of the brick archway started, the desk moved inside the Gift Shop next to the clock tower.

Extract 8
Woman: Please keep hold of your stamped festival wristband if you step outside the station gates for lunch. Security staff check wristbands at the turnstiles on re-entry, and paper receipts alone won''t get you back onto the concourse.', NULL, 'Extract 8: What is required to re-enter the station concourse after lunch?', '["A stamped wristband","A printed paper receipt","A photo identity card","A platform ticket"]'::jsonb, 'A stamped wristband', 'Security staff check stamped wristbands at the turnstiles, and paper receipts alone are not enough.', 'easy', 'ml-l-10-p1', 'Everyday Situations at the Railway Heritage Station & Film Festival', NULL),
('f1200000-0000-4000-8000-000000000144'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the volunteer briefing for the Heritage Station Film Festival. Before our first guests arrive off the morning train, let''s review a few last-minute programme changes so you can give accurate directions.

First, the opening parade of vintage station uniforms was originally listed on the poster for ten-fifteen, but the brass band is arriving slightly later, so it will now begin at eleven o''clock on the main concourse. Please make sure visitors know the costume display in the booking hall is already open.

Second, for anyone asking about the children''s animation workshop: participants do not need to bring their own pencils or paper, as all materials are provided by the local art college. However, every volunteer working in the children''s tent must wear a blue badge—sorry, not the red lanyard we used at the spring fair, this time it''s a blue badge from the steward''s desk.

Third, the afternoon screening of restored railway newsreels has changed venue. Instead of the Goods Shed, which had a leaky skylight overnight, all three showings will take place in the Victorian Ballroom above the ticket hall. It seats one hundred and forty people comfortably.

Fourth, our guest lecture on railway poster design with Professor Malik starts at three-thirty in Room Four. Entry was initially advertised as eight pounds, yet thanks to a museum sponsorship, tickets are now free—though guests must collect a timed voucher first, as capacity is strictly limited to forty attendees.

Finally, if visitors ask about evening transport, the shuttle bus back to the city center departs every twenty minutes from the forecourt until midnight. Remind passengers to look for the silver sign beside the old postbox.', NULL, 'The opening parade will now start at ______ a.m. on the main concourse. (ONE WORD AND/OR A NUMBER)', NULL, 'eleven', 'Although the poster says 10:15, the speaker states it will now begin at eleven o''clock.', 'easy', 'ml-l-10-p2', 'Heritage Film Festival Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-000000000145'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the volunteer briefing for the Heritage Station Film Festival. Before our first guests arrive off the morning train, let''s review a few last-minute programme changes so you can give accurate directions.

First, the opening parade of vintage station uniforms was originally listed on the poster for ten-fifteen, but the brass band is arriving slightly later, so it will now begin at eleven o''clock on the main concourse. Please make sure visitors know the costume display in the booking hall is already open.

Second, for anyone asking about the children''s animation workshop: participants do not need to bring their own pencils or paper, as all materials are provided by the local art college. However, every volunteer working in the children''s tent must wear a blue badge—sorry, not the red lanyard we used at the spring fair, this time it''s a blue badge from the steward''s desk.

Third, the afternoon screening of restored railway newsreels has changed venue. Instead of the Goods Shed, which had a leaky skylight overnight, all three showings will take place in the Victorian Ballroom above the ticket hall. It seats one hundred and forty people comfortably.

Fourth, our guest lecture on railway poster design with Professor Malik starts at three-thirty in Room Four. Entry was initially advertised as eight pounds, yet thanks to a museum sponsorship, tickets are now free—though guests must collect a timed voucher first, as capacity is strictly limited to forty attendees.

Finally, if visitors ask about evening transport, the shuttle bus back to the city center departs every twenty minutes from the forecourt until midnight. Remind passengers to look for the silver sign beside the old postbox.', NULL, 'Volunteers helping at the children''s tent must wear a blue ______. (ONE WORD AND/OR A NUMBER)', NULL, 'badge', 'The speaker corrects the spring fair lanyard rule and specifies a blue badge.', 'easy', 'ml-l-10-p2', 'Heritage Film Festival Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-000000000146'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the volunteer briefing for the Heritage Station Film Festival. Before our first guests arrive off the morning train, let''s review a few last-minute programme changes so you can give accurate directions.

First, the opening parade of vintage station uniforms was originally listed on the poster for ten-fifteen, but the brass band is arriving slightly later, so it will now begin at eleven o''clock on the main concourse. Please make sure visitors know the costume display in the booking hall is already open.

Second, for anyone asking about the children''s animation workshop: participants do not need to bring their own pencils or paper, as all materials are provided by the local art college. However, every volunteer working in the children''s tent must wear a blue badge—sorry, not the red lanyard we used at the spring fair, this time it''s a blue badge from the steward''s desk.

Third, the afternoon screening of restored railway newsreels has changed venue. Instead of the Goods Shed, which had a leaky skylight overnight, all three showings will take place in the Victorian Ballroom above the ticket hall. It seats one hundred and forty people comfortably.

Fourth, our guest lecture on railway poster design with Professor Malik starts at three-thirty in Room Four. Entry was initially advertised as eight pounds, yet thanks to a museum sponsorship, tickets are now free—though guests must collect a timed voucher first, as capacity is strictly limited to forty attendees.

Finally, if visitors ask about evening transport, the shuttle bus back to the city center departs every twenty minutes from the forecourt until midnight. Remind passengers to look for the silver sign beside the old postbox.', NULL, 'The restored railway newsreels have been moved to the Victorian ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Ballroom', 'Instead of the Goods Shed, all showings will take place in the Victorian Ballroom.', 'easy', 'ml-l-10-p2', 'Heritage Film Festival Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-000000000147'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the volunteer briefing for the Heritage Station Film Festival. Before our first guests arrive off the morning train, let''s review a few last-minute programme changes so you can give accurate directions.

First, the opening parade of vintage station uniforms was originally listed on the poster for ten-fifteen, but the brass band is arriving slightly later, so it will now begin at eleven o''clock on the main concourse. Please make sure visitors know the costume display in the booking hall is already open.

Second, for anyone asking about the children''s animation workshop: participants do not need to bring their own pencils or paper, as all materials are provided by the local art college. However, every volunteer working in the children''s tent must wear a blue badge—sorry, not the red lanyard we used at the spring fair, this time it''s a blue badge from the steward''s desk.

Third, the afternoon screening of restored railway newsreels has changed venue. Instead of the Goods Shed, which had a leaky skylight overnight, all three showings will take place in the Victorian Ballroom above the ticket hall. It seats one hundred and forty people comfortably.

Fourth, our guest lecture on railway poster design with Professor Malik starts at three-thirty in Room Four. Entry was initially advertised as eight pounds, yet thanks to a museum sponsorship, tickets are now free—though guests must collect a timed voucher first, as capacity is strictly limited to forty attendees.

Finally, if visitors ask about evening transport, the shuttle bus back to the city center departs every twenty minutes from the forecourt until midnight. Remind passengers to look for the silver sign beside the old postbox.', NULL, 'Professor Malik''s lecture on poster design will be held in Room ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Four', 'The guest lecture starts at 3:30 in Room Four.', 'easy', 'ml-l-10-p2', 'Heritage Film Festival Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-000000000148'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the volunteer briefing for the Heritage Station Film Festival. Before our first guests arrive off the morning train, let''s review a few last-minute programme changes so you can give accurate directions.

First, the opening parade of vintage station uniforms was originally listed on the poster for ten-fifteen, but the brass band is arriving slightly later, so it will now begin at eleven o''clock on the main concourse. Please make sure visitors know the costume display in the booking hall is already open.

Second, for anyone asking about the children''s animation workshop: participants do not need to bring their own pencils or paper, as all materials are provided by the local art college. However, every volunteer working in the children''s tent must wear a blue badge—sorry, not the red lanyard we used at the spring fair, this time it''s a blue badge from the steward''s desk.

Third, the afternoon screening of restored railway newsreels has changed venue. Instead of the Goods Shed, which had a leaky skylight overnight, all three showings will take place in the Victorian Ballroom above the ticket hall. It seats one hundred and forty people comfortably.

Fourth, our guest lecture on railway poster design with Professor Malik starts at three-thirty in Room Four. Entry was initially advertised as eight pounds, yet thanks to a museum sponsorship, tickets are now free—though guests must collect a timed voucher first, as capacity is strictly limited to forty attendees.

Finally, if visitors ask about evening transport, the shuttle bus back to the city center departs every twenty minutes from the forecourt until midnight. Remind passengers to look for the silver sign beside the old postbox.', NULL, 'Attendance at Professor Malik''s lecture is capped at ______ people. (ONE WORD AND/OR A NUMBER)', NULL, 'forty', 'Capacity for the lecture is strictly limited to forty attendees.', 'easy', 'ml-l-10-p2', 'Heritage Film Festival Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-000000000149'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the volunteer briefing for the Heritage Station Film Festival. Before our first guests arrive off the morning train, let''s review a few last-minute programme changes so you can give accurate directions.

First, the opening parade of vintage station uniforms was originally listed on the poster for ten-fifteen, but the brass band is arriving slightly later, so it will now begin at eleven o''clock on the main concourse. Please make sure visitors know the costume display in the booking hall is already open.

Second, for anyone asking about the children''s animation workshop: participants do not need to bring their own pencils or paper, as all materials are provided by the local art college. However, every volunteer working in the children''s tent must wear a blue badge—sorry, not the red lanyard we used at the spring fair, this time it''s a blue badge from the steward''s desk.

Third, the afternoon screening of restored railway newsreels has changed venue. Instead of the Goods Shed, which had a leaky skylight overnight, all three showings will take place in the Victorian Ballroom above the ticket hall. It seats one hundred and forty people comfortably.

Fourth, our guest lecture on railway poster design with Professor Malik starts at three-thirty in Room Four. Entry was initially advertised as eight pounds, yet thanks to a museum sponsorship, tickets are now free—though guests must collect a timed voucher first, as capacity is strictly limited to forty attendees.

Finally, if visitors ask about evening transport, the shuttle bus back to the city center departs every twenty minutes from the forecourt until midnight. Remind passengers to look for the silver sign beside the old postbox.', NULL, 'Evening shuttle buses leave from beside the ______ sign near the old postbox. (ONE WORD AND/OR A NUMBER)', NULL, 'silver', 'Passengers should look for the silver sign beside the old postbox.', 'easy', 'ml-l-10-p2', 'Heritage Film Festival Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-00000000014a'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Watching a 1920s railway adventure inside a restored waiting room with real timber benches was unforgettable. Honestly, the projection quality was crisp, yet what truly made the evening was hearing a live pianist improvise right beside the screen. Every whistle and chugging rhythm matched the action on film. I''ve seen classic cinema at modern multiplexes before, and nothing comes close to that atmosphere.

Speaker 2: I came mostly for the short documentaries about regional rail workers, which were brilliantly researched. My only frustration was the booking website—it crashed twice when I tried to select seats, and the confirmation email landed without a QR code. Fortunately, the staff at the station kiosk sorted it out in two minutes with my surname, though the online system definitely needs an upgrade before next year.

Speaker 3: To be honest, I wasn''t expecting much from the outdoor midnight screening on Platform Two, because October evenings can be chilly. Still, the organisers handed out thick woollen blankets and hot spiced apple juice before the credits rolled. Sitting under the iron canopy while a distant freight train rumbled past made the whole thriller feel strangely real. I''ll be bringing friends next autumn.

Speaker 4: I think the festival tries to squeeze too many events into a single weekend. Between the locomotive tours, the poster talks, and five overlapping film blocks, I spent half my Saturday sprinting from one end of the yard to the other and still missed two Q&As I''d circled in the programme. Fewer screenings with longer gaps between them would let people actually talk about what they''ve seen.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. The online ticketing system was unreliable.
B. Live musical accompaniment elevated the screening experience.
C. Too many overlapping events made scheduling stressful.
D. Thoughtful comforts made an outdoor screening memorable.
E. Ticket prices were too high for short documentaries.
F. Poor sound insulation ruined the quiet scenes.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 1 says hearing a live pianist improvise beside the screen truly made the evening.', 'medium', 'ml-l-10-p3', 'Visitor Reactions to the Station Film Festival', NULL),
('f1200000-0000-4000-8000-00000000014b'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Watching a 1920s railway adventure inside a restored waiting room with real timber benches was unforgettable. Honestly, the projection quality was crisp, yet what truly made the evening was hearing a live pianist improvise right beside the screen. Every whistle and chugging rhythm matched the action on film. I''ve seen classic cinema at modern multiplexes before, and nothing comes close to that atmosphere.

Speaker 2: I came mostly for the short documentaries about regional rail workers, which were brilliantly researched. My only frustration was the booking website—it crashed twice when I tried to select seats, and the confirmation email landed without a QR code. Fortunately, the staff at the station kiosk sorted it out in two minutes with my surname, though the online system definitely needs an upgrade before next year.

Speaker 3: To be honest, I wasn''t expecting much from the outdoor midnight screening on Platform Two, because October evenings can be chilly. Still, the organisers handed out thick woollen blankets and hot spiced apple juice before the credits rolled. Sitting under the iron canopy while a distant freight train rumbled past made the whole thriller feel strangely real. I''ll be bringing friends next autumn.

Speaker 4: I think the festival tries to squeeze too many events into a single weekend. Between the locomotive tours, the poster talks, and five overlapping film blocks, I spent half my Saturday sprinting from one end of the yard to the other and still missed two Q&As I''d circled in the programme. Fewer screenings with longer gaps between them would let people actually talk about what they''ve seen.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. The online ticketing system was unreliable.
B. Live musical accompaniment elevated the screening experience.
C. Too many overlapping events made scheduling stressful.
D. Thoughtful comforts made an outdoor screening memorable.
E. Ticket prices were too high for short documentaries.
F. Poor sound insulation ruined the quiet scenes.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 2 mentions the booking website crashed twice and the confirmation email lacked a QR code.', 'medium', 'ml-l-10-p3', 'Visitor Reactions to the Station Film Festival', NULL),
('f1200000-0000-4000-8000-00000000014c'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Watching a 1920s railway adventure inside a restored waiting room with real timber benches was unforgettable. Honestly, the projection quality was crisp, yet what truly made the evening was hearing a live pianist improvise right beside the screen. Every whistle and chugging rhythm matched the action on film. I''ve seen classic cinema at modern multiplexes before, and nothing comes close to that atmosphere.

Speaker 2: I came mostly for the short documentaries about regional rail workers, which were brilliantly researched. My only frustration was the booking website—it crashed twice when I tried to select seats, and the confirmation email landed without a QR code. Fortunately, the staff at the station kiosk sorted it out in two minutes with my surname, though the online system definitely needs an upgrade before next year.

Speaker 3: To be honest, I wasn''t expecting much from the outdoor midnight screening on Platform Two, because October evenings can be chilly. Still, the organisers handed out thick woollen blankets and hot spiced apple juice before the credits rolled. Sitting under the iron canopy while a distant freight train rumbled past made the whole thriller feel strangely real. I''ll be bringing friends next autumn.

Speaker 4: I think the festival tries to squeeze too many events into a single weekend. Between the locomotive tours, the poster talks, and five overlapping film blocks, I spent half my Saturday sprinting from one end of the yard to the other and still missed two Q&As I''d circled in the programme. Fewer screenings with longer gaps between them would let people actually talk about what they''ve seen.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. The online ticketing system was unreliable.
B. Live musical accompaniment elevated the screening experience.
C. Too many overlapping events made scheduling stressful.
D. Thoughtful comforts made an outdoor screening memorable.
E. Ticket prices were too high for short documentaries.
F. Poor sound insulation ruined the quiet scenes.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 3 highlights the woollen blankets and hot spiced apple juice that made the chilly outdoor screening special.', 'medium', 'ml-l-10-p3', 'Visitor Reactions to the Station Film Festival', NULL),
('f1200000-0000-4000-8000-00000000014d'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: Watching a 1920s railway adventure inside a restored waiting room with real timber benches was unforgettable. Honestly, the projection quality was crisp, yet what truly made the evening was hearing a live pianist improvise right beside the screen. Every whistle and chugging rhythm matched the action on film. I''ve seen classic cinema at modern multiplexes before, and nothing comes close to that atmosphere.

Speaker 2: I came mostly for the short documentaries about regional rail workers, which were brilliantly researched. My only frustration was the booking website—it crashed twice when I tried to select seats, and the confirmation email landed without a QR code. Fortunately, the staff at the station kiosk sorted it out in two minutes with my surname, though the online system definitely needs an upgrade before next year.

Speaker 3: To be honest, I wasn''t expecting much from the outdoor midnight screening on Platform Two, because October evenings can be chilly. Still, the organisers handed out thick woollen blankets and hot spiced apple juice before the credits rolled. Sitting under the iron canopy while a distant freight train rumbled past made the whole thriller feel strangely real. I''ll be bringing friends next autumn.

Speaker 4: I think the festival tries to squeeze too many events into a single weekend. Between the locomotive tours, the poster talks, and five overlapping film blocks, I spent half my Saturday sprinting from one end of the yard to the other and still missed two Q&As I''d circled in the programme. Fewer screenings with longer gaps between them would let people actually talk about what they''ve seen.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. The online ticketing system was unreliable.
B. Live musical accompaniment elevated the screening experience.
C. Too many overlapping events made scheduling stressful.
D. Thoughtful comforts made an outdoor screening memorable.
E. Ticket prices were too high for short documentaries.
F. Poor sound insulation ruined the quiet scenes.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 4 felt the festival squeezed too many overlapping events into one weekend, causing them to rush and miss Q&As.', 'medium', 'ml-l-10-p3', 'Visitor Reactions to the Station Film Festival', NULL),
('f1200000-0000-4000-8000-00000000014e'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Grand Junction Heritage Station! Let''s orient ourselves on the festival site plan so you can move smoothly between the trains and the cinema halls.

You enter through the Main Ticket Arch at the bottom center of the map, right underneath the historic Clock Tower. Immediately ahead is the open Central Concourse, and to your left in the bottom-left corner sits the Carriage Café.

If you''d like to drop off heavy coats or camera bags first, turn immediately right as you pass the Ticket Arch. The Cloakroom & Bag Check occupies the bottom-right space, right beside the entrance gates.

Now walk back to the Central Concourse and head toward the western wing on your left. Directly above the Carriage Café, in the middle-left section, is the Silent Film Theatre, housed inside the old parcels depot. Continue straight north past the theatre into the top-left corner, and you''ll find the Vintage Poster Gallery, where original travel lithographs are on display.

Returning to the middle of the station, right in the center above the Concourse stands the Steam Engine Shed, easily recognized by its tall brick chimneys. Directly behind it at the very top-center of the map is the Outdoor Turntable Lawn, where live locomotive demonstrations happen every two hours.

Finally, walk across to the eastern wing on your right. In the middle-right hall, directly opposite the Silent Film Theatre, we''ve set up the Director''s Q&A Lounge. And if you continue up into the top-right corner, you''ll reach the Children''s Animation Tent, tucked safely away from the main tracks.', NULL, 'Where is the Cloakroom & Bag Check located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right after the Main Ticket Arch leads to the bottom-right space, Zone G.', 'medium', 'ml-l-10-p4', 'Grand Junction Heritage Station & Festival Map', '{"title":"Grand Junction Heritage Station — Festival Site Plan","entrance":"Main Ticket Arch (Bottom Center)","landmarks":["Clock Tower (just inside Main Ticket Arch)","Central Concourse (center-bottom)","Carriage Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the café"},{"label":"B","position":"top-center","hint":"Directly north of the Central Concourse"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West side, directly above the Carriage Café"},{"label":"E","position":"center","hint":"Middle of the site, above the Central Concourse"},{"label":"F","position":"middle-right","hint":"East side, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ticket Arch"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000014f'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Grand Junction Heritage Station! Let''s orient ourselves on the festival site plan so you can move smoothly between the trains and the cinema halls.

You enter through the Main Ticket Arch at the bottom center of the map, right underneath the historic Clock Tower. Immediately ahead is the open Central Concourse, and to your left in the bottom-left corner sits the Carriage Café.

If you''d like to drop off heavy coats or camera bags first, turn immediately right as you pass the Ticket Arch. The Cloakroom & Bag Check occupies the bottom-right space, right beside the entrance gates.

Now walk back to the Central Concourse and head toward the western wing on your left. Directly above the Carriage Café, in the middle-left section, is the Silent Film Theatre, housed inside the old parcels depot. Continue straight north past the theatre into the top-left corner, and you''ll find the Vintage Poster Gallery, where original travel lithographs are on display.

Returning to the middle of the station, right in the center above the Concourse stands the Steam Engine Shed, easily recognized by its tall brick chimneys. Directly behind it at the very top-center of the map is the Outdoor Turntable Lawn, where live locomotive demonstrations happen every two hours.

Finally, walk across to the eastern wing on your right. In the middle-right hall, directly opposite the Silent Film Theatre, we''ve set up the Director''s Q&A Lounge. And if you continue up into the top-right corner, you''ll reach the Children''s Animation Tent, tucked safely away from the main tracks.', NULL, 'Which zone represents the Silent Film Theatre?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Directly above the Carriage Café in the middle-left section is Zone D.', 'medium', 'ml-l-10-p4', 'Grand Junction Heritage Station & Festival Map', '{"title":"Grand Junction Heritage Station — Festival Site Plan","entrance":"Main Ticket Arch (Bottom Center)","landmarks":["Clock Tower (just inside Main Ticket Arch)","Central Concourse (center-bottom)","Carriage Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the café"},{"label":"B","position":"top-center","hint":"Directly north of the Central Concourse"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West side, directly above the Carriage Café"},{"label":"E","position":"center","hint":"Middle of the site, above the Central Concourse"},{"label":"F","position":"middle-right","hint":"East side, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ticket Arch"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000150'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Grand Junction Heritage Station! Let''s orient ourselves on the festival site plan so you can move smoothly between the trains and the cinema halls.

You enter through the Main Ticket Arch at the bottom center of the map, right underneath the historic Clock Tower. Immediately ahead is the open Central Concourse, and to your left in the bottom-left corner sits the Carriage Café.

If you''d like to drop off heavy coats or camera bags first, turn immediately right as you pass the Ticket Arch. The Cloakroom & Bag Check occupies the bottom-right space, right beside the entrance gates.

Now walk back to the Central Concourse and head toward the western wing on your left. Directly above the Carriage Café, in the middle-left section, is the Silent Film Theatre, housed inside the old parcels depot. Continue straight north past the theatre into the top-left corner, and you''ll find the Vintage Poster Gallery, where original travel lithographs are on display.

Returning to the middle of the station, right in the center above the Concourse stands the Steam Engine Shed, easily recognized by its tall brick chimneys. Directly behind it at the very top-center of the map is the Outdoor Turntable Lawn, where live locomotive demonstrations happen every two hours.

Finally, walk across to the eastern wing on your right. In the middle-right hall, directly opposite the Silent Film Theatre, we''ve set up the Director''s Q&A Lounge. And if you continue up into the top-right corner, you''ll reach the Children''s Animation Tent, tucked safely away from the main tracks.', NULL, 'Where can visitors view the Vintage Poster Gallery?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing north past the Silent Film Theatre into the top-left corner leads to Zone A.', 'medium', 'ml-l-10-p4', 'Grand Junction Heritage Station & Festival Map', '{"title":"Grand Junction Heritage Station — Festival Site Plan","entrance":"Main Ticket Arch (Bottom Center)","landmarks":["Clock Tower (just inside Main Ticket Arch)","Central Concourse (center-bottom)","Carriage Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the café"},{"label":"B","position":"top-center","hint":"Directly north of the Central Concourse"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West side, directly above the Carriage Café"},{"label":"E","position":"center","hint":"Middle of the site, above the Central Concourse"},{"label":"F","position":"middle-right","hint":"East side, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ticket Arch"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000151'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Grand Junction Heritage Station! Let''s orient ourselves on the festival site plan so you can move smoothly between the trains and the cinema halls.

You enter through the Main Ticket Arch at the bottom center of the map, right underneath the historic Clock Tower. Immediately ahead is the open Central Concourse, and to your left in the bottom-left corner sits the Carriage Café.

If you''d like to drop off heavy coats or camera bags first, turn immediately right as you pass the Ticket Arch. The Cloakroom & Bag Check occupies the bottom-right space, right beside the entrance gates.

Now walk back to the Central Concourse and head toward the western wing on your left. Directly above the Carriage Café, in the middle-left section, is the Silent Film Theatre, housed inside the old parcels depot. Continue straight north past the theatre into the top-left corner, and you''ll find the Vintage Poster Gallery, where original travel lithographs are on display.

Returning to the middle of the station, right in the center above the Concourse stands the Steam Engine Shed, easily recognized by its tall brick chimneys. Directly behind it at the very top-center of the map is the Outdoor Turntable Lawn, where live locomotive demonstrations happen every two hours.

Finally, walk across to the eastern wing on your right. In the middle-right hall, directly opposite the Silent Film Theatre, we''ve set up the Director''s Q&A Lounge. And if you continue up into the top-right corner, you''ll reach the Children''s Animation Tent, tucked safely away from the main tracks.', NULL, 'Which zone is the Outdoor Turntable Lawn?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the central Steam Engine Shed (E) at the top-center is Zone B.', 'medium', 'ml-l-10-p4', 'Grand Junction Heritage Station & Festival Map', '{"title":"Grand Junction Heritage Station — Festival Site Plan","entrance":"Main Ticket Arch (Bottom Center)","landmarks":["Clock Tower (just inside Main Ticket Arch)","Central Concourse (center-bottom)","Carriage Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the café"},{"label":"B","position":"top-center","hint":"Directly north of the Central Concourse"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West side, directly above the Carriage Café"},{"label":"E","position":"center","hint":"Middle of the site, above the Central Concourse"},{"label":"F","position":"middle-right","hint":"East side, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ticket Arch"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000152'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to Grand Junction Heritage Station! Let''s orient ourselves on the festival site plan so you can move smoothly between the trains and the cinema halls.

You enter through the Main Ticket Arch at the bottom center of the map, right underneath the historic Clock Tower. Immediately ahead is the open Central Concourse, and to your left in the bottom-left corner sits the Carriage Café.

If you''d like to drop off heavy coats or camera bags first, turn immediately right as you pass the Ticket Arch. The Cloakroom & Bag Check occupies the bottom-right space, right beside the entrance gates.

Now walk back to the Central Concourse and head toward the western wing on your left. Directly above the Carriage Café, in the middle-left section, is the Silent Film Theatre, housed inside the old parcels depot. Continue straight north past the theatre into the top-left corner, and you''ll find the Vintage Poster Gallery, where original travel lithographs are on display.

Returning to the middle of the station, right in the center above the Concourse stands the Steam Engine Shed, easily recognized by its tall brick chimneys. Directly behind it at the very top-center of the map is the Outdoor Turntable Lawn, where live locomotive demonstrations happen every two hours.

Finally, walk across to the eastern wing on your right. In the middle-right hall, directly opposite the Silent Film Theatre, we''ve set up the Director''s Q&A Lounge. And if you continue up into the top-right corner, you''ll reach the Children''s Animation Tent, tucked safely away from the main tracks.', NULL, 'Where is the Director''s Q&A Lounge situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right hall directly opposite the Silent Film Theatre (D) is Zone F.', 'medium', 'ml-l-10-p4', 'Grand Junction Heritage Station & Festival Map', '{"title":"Grand Junction Heritage Station — Festival Site Plan","entrance":"Main Ticket Arch (Bottom Center)","landmarks":["Clock Tower (just inside Main Ticket Arch)","Central Concourse (center-bottom)","Carriage Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the café"},{"label":"B","position":"top-center","hint":"Directly north of the Central Concourse"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West side, directly above the Carriage Café"},{"label":"E","position":"center","hint":"Middle of the site, above the Central Concourse"},{"label":"F","position":"middle-right","hint":"East side, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Main Ticket Arch"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000153'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Leila, I saw your restoration notes on the 1934 mountain-railway reel. Are we ready to screen the original print on Saturday?
Archivist: Not the physical print, no. The nitrate base has become too brittle along the sprocket holes, so running it through a mechanical projector risks tearing fifty feet of irreplaceable footage.
Curator: That''s a shame—audiences love seeing genuine celluloid flicker. What''s our alternative?
Archivist: I''ve scanned every frame at high resolution and cleaned up the worst dust scratches digitally, while leaving the natural film grain intact. We can project the digital master on Saturday and display the original metal canisters in a glass case outside.

Extract 2
Director: Thanks for coming in, Tariq. Our station festival attendance doubled last year, yet coal prices for the heritage locomotives jumped by a third. The board wants to cut fuel expenses without cancelling our weekend steam trips.
Tariq: I''ve reviewed the timetable. Right now, we fire up two separate steam engines on Saturday mornings, even though the ten o''clock train only runs half-full. If we run a heritage diesel railcar for the early slot and save steam for midday and afternoon, we''ll cut coal burn significantly.
Director: Won''t morning passengers complain if they booked expecting steam?
Tariq: Not if we clearly label the early trip as a vintage diesel run and reduce its fare by twenty percent—families on a budget will actually welcome the cheaper ticket.

Extract 3
Volunteer: Excuse me, one of the visiting filmmakers asked whether she can fly a small camera drone over the turntable during the afternoon demonstration.
Manager: Absolutely not while visitors are standing around the yard. Even a lightweight drone can lose signal near overhead steel gantries, and we can''t risk a collision above a crowd.
Volunteer: She mentioned she only needs thirty seconds of aerial footage for a festival promo. Is there any safe way to accommodate her?
Manager: Tell her she''s welcome to film from the roof terrace of the signal box with a handheld stabilizer, or she can apply for a closed-yard slot on Monday morning before we open to the public.', NULL, 'Extract 1: Why does Leila refuse to screen the original 1934 film print?', '["The sound track is missing.","The film material is too fragile for a projector.","The festival lacks a 1930s projector.","The digital copy has better colour."]'::jsonb, 'The film material is too fragile for a projector.', 'Leila explains the nitrate base is too brittle along the sprocket holes and could tear in a mechanical projector.', 'medium', 'ml-l-10-p5', 'Conversations on Film Preservation & Heritage Rail Operations', NULL),
('f1200000-0000-4000-8000-000000000154'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Leila, I saw your restoration notes on the 1934 mountain-railway reel. Are we ready to screen the original print on Saturday?
Archivist: Not the physical print, no. The nitrate base has become too brittle along the sprocket holes, so running it through a mechanical projector risks tearing fifty feet of irreplaceable footage.
Curator: That''s a shame—audiences love seeing genuine celluloid flicker. What''s our alternative?
Archivist: I''ve scanned every frame at high resolution and cleaned up the worst dust scratches digitally, while leaving the natural film grain intact. We can project the digital master on Saturday and display the original metal canisters in a glass case outside.

Extract 2
Director: Thanks for coming in, Tariq. Our station festival attendance doubled last year, yet coal prices for the heritage locomotives jumped by a third. The board wants to cut fuel expenses without cancelling our weekend steam trips.
Tariq: I''ve reviewed the timetable. Right now, we fire up two separate steam engines on Saturday mornings, even though the ten o''clock train only runs half-full. If we run a heritage diesel railcar for the early slot and save steam for midday and afternoon, we''ll cut coal burn significantly.
Director: Won''t morning passengers complain if they booked expecting steam?
Tariq: Not if we clearly label the early trip as a vintage diesel run and reduce its fare by twenty percent—families on a budget will actually welcome the cheaper ticket.

Extract 3
Volunteer: Excuse me, one of the visiting filmmakers asked whether she can fly a small camera drone over the turntable during the afternoon demonstration.
Manager: Absolutely not while visitors are standing around the yard. Even a lightweight drone can lose signal near overhead steel gantries, and we can''t risk a collision above a crowd.
Volunteer: She mentioned she only needs thirty seconds of aerial footage for a festival promo. Is there any safe way to accommodate her?
Manager: Tell her she''s welcome to film from the roof terrace of the signal box with a handheld stabilizer, or she can apply for a closed-yard slot on Monday morning before we open to the public.', NULL, 'Extract 1: How will Saturday''s audience experience the 1934 footage?', '["Through a restored digital scan that keeps the film grain","Via short still photographs in the lobby","As a heavily re-coloured modern remake","On handheld tablets inside the gallery"]'::jsonb, 'Through a restored digital scan that keeps the film grain', 'She scanned every frame at high resolution and cleaned dust scratches while keeping the natural film grain intact.', 'medium', 'ml-l-10-p5', 'Conversations on Film Preservation & Heritage Rail Operations', NULL),
('f1200000-0000-4000-8000-000000000155'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Leila, I saw your restoration notes on the 1934 mountain-railway reel. Are we ready to screen the original print on Saturday?
Archivist: Not the physical print, no. The nitrate base has become too brittle along the sprocket holes, so running it through a mechanical projector risks tearing fifty feet of irreplaceable footage.
Curator: That''s a shame—audiences love seeing genuine celluloid flicker. What''s our alternative?
Archivist: I''ve scanned every frame at high resolution and cleaned up the worst dust scratches digitally, while leaving the natural film grain intact. We can project the digital master on Saturday and display the original metal canisters in a glass case outside.

Extract 2
Director: Thanks for coming in, Tariq. Our station festival attendance doubled last year, yet coal prices for the heritage locomotives jumped by a third. The board wants to cut fuel expenses without cancelling our weekend steam trips.
Tariq: I''ve reviewed the timetable. Right now, we fire up two separate steam engines on Saturday mornings, even though the ten o''clock train only runs half-full. If we run a heritage diesel railcar for the early slot and save steam for midday and afternoon, we''ll cut coal burn significantly.
Director: Won''t morning passengers complain if they booked expecting steam?
Tariq: Not if we clearly label the early trip as a vintage diesel run and reduce its fare by twenty percent—families on a budget will actually welcome the cheaper ticket.

Extract 3
Volunteer: Excuse me, one of the visiting filmmakers asked whether she can fly a small camera drone over the turntable during the afternoon demonstration.
Manager: Absolutely not while visitors are standing around the yard. Even a lightweight drone can lose signal near overhead steel gantries, and we can''t risk a collision above a crowd.
Volunteer: She mentioned she only needs thirty seconds of aerial footage for a festival promo. Is there any safe way to accommodate her?
Manager: Tell her she''s welcome to film from the roof terrace of the signal box with a handheld stabilizer, or she can apply for a closed-yard slot on Monday morning before we open to the public.', NULL, 'Extract 2: What problem is Tariq trying to solve for the railway board?', '["Declining passenger numbers on weekends","A shortage of qualified steam drivers","Rising coal costs without cutting weekend services","Complaints about smoke in the waiting room"]'::jsonb, 'Rising coal costs without cutting weekend services', 'Coal prices jumped by a third, and the board wants to cut fuel expenses without cancelling weekend steam trips.', 'medium', 'ml-l-10-p5', 'Conversations on Film Preservation & Heritage Rail Operations', NULL),
('f1200000-0000-4000-8000-000000000156'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Leila, I saw your restoration notes on the 1934 mountain-railway reel. Are we ready to screen the original print on Saturday?
Archivist: Not the physical print, no. The nitrate base has become too brittle along the sprocket holes, so running it through a mechanical projector risks tearing fifty feet of irreplaceable footage.
Curator: That''s a shame—audiences love seeing genuine celluloid flicker. What''s our alternative?
Archivist: I''ve scanned every frame at high resolution and cleaned up the worst dust scratches digitally, while leaving the natural film grain intact. We can project the digital master on Saturday and display the original metal canisters in a glass case outside.

Extract 2
Director: Thanks for coming in, Tariq. Our station festival attendance doubled last year, yet coal prices for the heritage locomotives jumped by a third. The board wants to cut fuel expenses without cancelling our weekend steam trips.
Tariq: I''ve reviewed the timetable. Right now, we fire up two separate steam engines on Saturday mornings, even though the ten o''clock train only runs half-full. If we run a heritage diesel railcar for the early slot and save steam for midday and afternoon, we''ll cut coal burn significantly.
Director: Won''t morning passengers complain if they booked expecting steam?
Tariq: Not if we clearly label the early trip as a vintage diesel run and reduce its fare by twenty percent—families on a budget will actually welcome the cheaper ticket.

Extract 3
Volunteer: Excuse me, one of the visiting filmmakers asked whether she can fly a small camera drone over the turntable during the afternoon demonstration.
Manager: Absolutely not while visitors are standing around the yard. Even a lightweight drone can lose signal near overhead steel gantries, and we can''t risk a collision above a crowd.
Volunteer: She mentioned she only needs thirty seconds of aerial footage for a festival promo. Is there any safe way to accommodate her?
Manager: Tell her she''s welcome to film from the roof terrace of the signal box with a handheld stabilizer, or she can apply for a closed-yard slot on Monday morning before we open to the public.', NULL, 'Extract 2: How does Tariq propose to keep morning passengers satisfied?', '["Offer free coffee on the early train","Label the trip honestly and lower the ticket price","Allow morning riders to tour the engine cab","Switch all Sunday trains to electric traction"]'::jsonb, 'Label the trip honestly and lower the ticket price', 'He suggests clearly labelling the early trip as a vintage diesel run and reducing its fare by twenty percent.', 'medium', 'ml-l-10-p5', 'Conversations on Film Preservation & Heritage Rail Operations', NULL),
('f1200000-0000-4000-8000-000000000157'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Leila, I saw your restoration notes on the 1934 mountain-railway reel. Are we ready to screen the original print on Saturday?
Archivist: Not the physical print, no. The nitrate base has become too brittle along the sprocket holes, so running it through a mechanical projector risks tearing fifty feet of irreplaceable footage.
Curator: That''s a shame—audiences love seeing genuine celluloid flicker. What''s our alternative?
Archivist: I''ve scanned every frame at high resolution and cleaned up the worst dust scratches digitally, while leaving the natural film grain intact. We can project the digital master on Saturday and display the original metal canisters in a glass case outside.

Extract 2
Director: Thanks for coming in, Tariq. Our station festival attendance doubled last year, yet coal prices for the heritage locomotives jumped by a third. The board wants to cut fuel expenses without cancelling our weekend steam trips.
Tariq: I''ve reviewed the timetable. Right now, we fire up two separate steam engines on Saturday mornings, even though the ten o''clock train only runs half-full. If we run a heritage diesel railcar for the early slot and save steam for midday and afternoon, we''ll cut coal burn significantly.
Director: Won''t morning passengers complain if they booked expecting steam?
Tariq: Not if we clearly label the early trip as a vintage diesel run and reduce its fare by twenty percent—families on a budget will actually welcome the cheaper ticket.

Extract 3
Volunteer: Excuse me, one of the visiting filmmakers asked whether she can fly a small camera drone over the turntable during the afternoon demonstration.
Manager: Absolutely not while visitors are standing around the yard. Even a lightweight drone can lose signal near overhead steel gantries, and we can''t risk a collision above a crowd.
Volunteer: She mentioned she only needs thirty seconds of aerial footage for a festival promo. Is there any safe way to accommodate her?
Manager: Tell her she''s welcome to film from the roof terrace of the signal box with a handheld stabilizer, or she can apply for a closed-yard slot on Monday morning before we open to the public.', NULL, 'Extract 3: Why does the manager reject drone filming during the demonstration?', '["The noise would ruin the audio recording.","Steel structures could interfere with signals above a crowd.","The festival does not own a drone licence.","Drone footage is banned in commercial promos."]'::jsonb, 'Steel structures could interfere with signals above a crowd.', 'The manager warns that a drone can lose signal near overhead steel gantries and risk colliding above visitors.', 'medium', 'ml-l-10-p5', 'Conversations on Film Preservation & Heritage Rail Operations', NULL),
('f1200000-0000-4000-8000-000000000158'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Leila, I saw your restoration notes on the 1934 mountain-railway reel. Are we ready to screen the original print on Saturday?
Archivist: Not the physical print, no. The nitrate base has become too brittle along the sprocket holes, so running it through a mechanical projector risks tearing fifty feet of irreplaceable footage.
Curator: That''s a shame—audiences love seeing genuine celluloid flicker. What''s our alternative?
Archivist: I''ve scanned every frame at high resolution and cleaned up the worst dust scratches digitally, while leaving the natural film grain intact. We can project the digital master on Saturday and display the original metal canisters in a glass case outside.

Extract 2
Director: Thanks for coming in, Tariq. Our station festival attendance doubled last year, yet coal prices for the heritage locomotives jumped by a third. The board wants to cut fuel expenses without cancelling our weekend steam trips.
Tariq: I''ve reviewed the timetable. Right now, we fire up two separate steam engines on Saturday mornings, even though the ten o''clock train only runs half-full. If we run a heritage diesel railcar for the early slot and save steam for midday and afternoon, we''ll cut coal burn significantly.
Director: Won''t morning passengers complain if they booked expecting steam?
Tariq: Not if we clearly label the early trip as a vintage diesel run and reduce its fare by twenty percent—families on a budget will actually welcome the cheaper ticket.

Extract 3
Volunteer: Excuse me, one of the visiting filmmakers asked whether she can fly a small camera drone over the turntable during the afternoon demonstration.
Manager: Absolutely not while visitors are standing around the yard. Even a lightweight drone can lose signal near overhead steel gantries, and we can''t risk a collision above a crowd.
Volunteer: She mentioned she only needs thirty seconds of aerial footage for a festival promo. Is there any safe way to accommodate her?
Manager: Tell her she''s welcome to film from the roof terrace of the signal box with a handheld stabilizer, or she can apply for a closed-yard slot on Monday morning before we open to the public.', NULL, 'Extract 3: What alternative does the manager offer for aerial-style shots?', '["Filming from the signal box terrace or booking Monday morning","Hiring the station''s insured drone operator","Using archival footage from last year''s festival","Flying the drone only at the end of the afternoon"]'::jsonb, 'Filming from the signal box terrace or booking Monday morning', 'She can film from the signal box roof terrace with a stabilizer or apply for a closed-yard slot on Monday morning.', 'medium', 'ml-l-10-p5', 'Conversations on Film Preservation & Heritage Rail Operations', NULL),
('f1200000-0000-4000-8000-000000000159'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are exploring how nineteenth-century railway terminals—once celebrated as the grand cathedrals of industrial transport—are being thoughtfully transformed into vibrant cultural venues, local history museums, and independent cinema hubs without erasing their architectural heritage or structural character.

When high-speed electric lines bypassed older urban termini in the mid-twentieth century, dozens of grand brick and cast-iron train sheds fell silent. For decades, municipal authorities viewed these cavernous halls as expensive liabilities. Because their soaring glass roofs leaked rainwater and trapped winter drafts, several historic stations were demolished to make way for office blocks or surface parking.

By the nineteen-eighties, however, preservationists and urban economists began demonstrating that demolition wasted both cultural identity and embodied carbon. The first breakthrough lay in understanding thermal zoning. Rather than attempting to heat an entire forty-meter-high iron canopy to living-room temperatures, architects inserted freestanding acoustic pods—constructed from steel and laminated glass—directly beneath the historic trusses. This "building-within-a-building" approach allows a cinema auditorium or lecture theatre to maintain precise climate control while leaving the original masonry walls completely untouched.

Lighting and acoustics posed equally subtle challenges. Film festivals and art exhibitions require near-total darkness, yet heritage boards rightly forbid boarding up iconic arched windows permanently. Designers solved this paradox using motorized fabric blinds hidden inside slim aluminium tracks, which can be lowered in seconds for a matinee screening and retracted afterward to flood the concourse with natural light. Meanwhile, because hard stone platforms bounce sound unpredictably, engineers suspend discrete felt baffles beneath the roof ribs to tame echoes without altering the visual silhouette of the hall.

Equally important is preserving the sensory memory of travel. Rather than ripping out weathered cast-iron columns or sunken rail tracks, successful conversions lay flush timber decking across the trackbeds, leaving narrow strips of polished steel visible as subtle pathways guiding visitors from the ticket hall to the screening rooms. Original departure boards are often reprogrammed to display film times and workshop locations, turning functional nostalgia into an intuitive wayfinding system.

Finally, economic resilience depends on diverse daily footfall. A heritage station that relies solely on an annual weekend festival will struggle to fund ongoing slate roof repairs, masonry repointing, and specialized climate-control maintenance. By pairing occasional cultural showcases and regional film retrospectives with everyday tenants—such as independent bookshops, artisan bakeries, evening music venues, and shared co-working studios—these historic junctions remain financially self-sustaining, welcoming to all generations, and deeply woven into the fabric of neighbourhood life.', NULL, 'Mid-20th-century authorities often demolished old terminals because their glass roofs leaked ______. (ONE WORD ONLY)', NULL, 'rainwater', 'The lecture notes their soaring glass roofs ''leaked rainwater and trapped winter drafts.''', 'hard', 'ml-l-10-p6', 'Lecture: Adaptive Reuse of Historic Railway Terminals', NULL),
('f1200000-0000-4000-8000-00000000015a'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are exploring how nineteenth-century railway terminals—once celebrated as the grand cathedrals of industrial transport—are being thoughtfully transformed into vibrant cultural venues, local history museums, and independent cinema hubs without erasing their architectural heritage or structural character.

When high-speed electric lines bypassed older urban termini in the mid-twentieth century, dozens of grand brick and cast-iron train sheds fell silent. For decades, municipal authorities viewed these cavernous halls as expensive liabilities. Because their soaring glass roofs leaked rainwater and trapped winter drafts, several historic stations were demolished to make way for office blocks or surface parking.

By the nineteen-eighties, however, preservationists and urban economists began demonstrating that demolition wasted both cultural identity and embodied carbon. The first breakthrough lay in understanding thermal zoning. Rather than attempting to heat an entire forty-meter-high iron canopy to living-room temperatures, architects inserted freestanding acoustic pods—constructed from steel and laminated glass—directly beneath the historic trusses. This "building-within-a-building" approach allows a cinema auditorium or lecture theatre to maintain precise climate control while leaving the original masonry walls completely untouched.

Lighting and acoustics posed equally subtle challenges. Film festivals and art exhibitions require near-total darkness, yet heritage boards rightly forbid boarding up iconic arched windows permanently. Designers solved this paradox using motorized fabric blinds hidden inside slim aluminium tracks, which can be lowered in seconds for a matinee screening and retracted afterward to flood the concourse with natural light. Meanwhile, because hard stone platforms bounce sound unpredictably, engineers suspend discrete felt baffles beneath the roof ribs to tame echoes without altering the visual silhouette of the hall.

Equally important is preserving the sensory memory of travel. Rather than ripping out weathered cast-iron columns or sunken rail tracks, successful conversions lay flush timber decking across the trackbeds, leaving narrow strips of polished steel visible as subtle pathways guiding visitors from the ticket hall to the screening rooms. Original departure boards are often reprogrammed to display film times and workshop locations, turning functional nostalgia into an intuitive wayfinding system.

Finally, economic resilience depends on diverse daily footfall. A heritage station that relies solely on an annual weekend festival will struggle to fund ongoing slate roof repairs, masonry repointing, and specialized climate-control maintenance. By pairing occasional cultural showcases and regional film retrospectives with everyday tenants—such as independent bookshops, artisan bakeries, evening music venues, and shared co-working studios—these historic junctions remain financially self-sustaining, welcoming to all generations, and deeply woven into the fabric of neighbourhood life.', NULL, 'Instead of heating the whole hall, architects place freestanding acoustic ______ under the trusses. (ONE WORD ONLY)', NULL, 'pods', 'Architects inserted ''freestanding acoustic pods'' directly beneath the historic trusses.', 'hard', 'ml-l-10-p6', 'Lecture: Adaptive Reuse of Historic Railway Terminals', NULL),
('f1200000-0000-4000-8000-00000000015b'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are exploring how nineteenth-century railway terminals—once celebrated as the grand cathedrals of industrial transport—are being thoughtfully transformed into vibrant cultural venues, local history museums, and independent cinema hubs without erasing their architectural heritage or structural character.

When high-speed electric lines bypassed older urban termini in the mid-twentieth century, dozens of grand brick and cast-iron train sheds fell silent. For decades, municipal authorities viewed these cavernous halls as expensive liabilities. Because their soaring glass roofs leaked rainwater and trapped winter drafts, several historic stations were demolished to make way for office blocks or surface parking.

By the nineteen-eighties, however, preservationists and urban economists began demonstrating that demolition wasted both cultural identity and embodied carbon. The first breakthrough lay in understanding thermal zoning. Rather than attempting to heat an entire forty-meter-high iron canopy to living-room temperatures, architects inserted freestanding acoustic pods—constructed from steel and laminated glass—directly beneath the historic trusses. This "building-within-a-building" approach allows a cinema auditorium or lecture theatre to maintain precise climate control while leaving the original masonry walls completely untouched.

Lighting and acoustics posed equally subtle challenges. Film festivals and art exhibitions require near-total darkness, yet heritage boards rightly forbid boarding up iconic arched windows permanently. Designers solved this paradox using motorized fabric blinds hidden inside slim aluminium tracks, which can be lowered in seconds for a matinee screening and retracted afterward to flood the concourse with natural light. Meanwhile, because hard stone platforms bounce sound unpredictably, engineers suspend discrete felt baffles beneath the roof ribs to tame echoes without altering the visual silhouette of the hall.

Equally important is preserving the sensory memory of travel. Rather than ripping out weathered cast-iron columns or sunken rail tracks, successful conversions lay flush timber decking across the trackbeds, leaving narrow strips of polished steel visible as subtle pathways guiding visitors from the ticket hall to the screening rooms. Original departure boards are often reprogrammed to display film times and workshop locations, turning functional nostalgia into an intuitive wayfinding system.

Finally, economic resilience depends on diverse daily footfall. A heritage station that relies solely on an annual weekend festival will struggle to fund ongoing slate roof repairs, masonry repointing, and specialized climate-control maintenance. By pairing occasional cultural showcases and regional film retrospectives with everyday tenants—such as independent bookshops, artisan bakeries, evening music venues, and shared co-working studios—these historic junctions remain financially self-sustaining, welcoming to all generations, and deeply woven into the fabric of neighbourhood life.', NULL, 'Motorized ______ blinds darken the hall for screenings without permanently blocking windows. (ONE WORD ONLY)', NULL, 'fabric', 'Designers solved the lighting paradox using ''motorized fabric blinds'' hidden in slim tracks.', 'hard', 'ml-l-10-p6', 'Lecture: Adaptive Reuse of Historic Railway Terminals', NULL),
('f1200000-0000-4000-8000-00000000015c'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are exploring how nineteenth-century railway terminals—once celebrated as the grand cathedrals of industrial transport—are being thoughtfully transformed into vibrant cultural venues, local history museums, and independent cinema hubs without erasing their architectural heritage or structural character.

When high-speed electric lines bypassed older urban termini in the mid-twentieth century, dozens of grand brick and cast-iron train sheds fell silent. For decades, municipal authorities viewed these cavernous halls as expensive liabilities. Because their soaring glass roofs leaked rainwater and trapped winter drafts, several historic stations were demolished to make way for office blocks or surface parking.

By the nineteen-eighties, however, preservationists and urban economists began demonstrating that demolition wasted both cultural identity and embodied carbon. The first breakthrough lay in understanding thermal zoning. Rather than attempting to heat an entire forty-meter-high iron canopy to living-room temperatures, architects inserted freestanding acoustic pods—constructed from steel and laminated glass—directly beneath the historic trusses. This "building-within-a-building" approach allows a cinema auditorium or lecture theatre to maintain precise climate control while leaving the original masonry walls completely untouched.

Lighting and acoustics posed equally subtle challenges. Film festivals and art exhibitions require near-total darkness, yet heritage boards rightly forbid boarding up iconic arched windows permanently. Designers solved this paradox using motorized fabric blinds hidden inside slim aluminium tracks, which can be lowered in seconds for a matinee screening and retracted afterward to flood the concourse with natural light. Meanwhile, because hard stone platforms bounce sound unpredictably, engineers suspend discrete felt baffles beneath the roof ribs to tame echoes without altering the visual silhouette of the hall.

Equally important is preserving the sensory memory of travel. Rather than ripping out weathered cast-iron columns or sunken rail tracks, successful conversions lay flush timber decking across the trackbeds, leaving narrow strips of polished steel visible as subtle pathways guiding visitors from the ticket hall to the screening rooms. Original departure boards are often reprogrammed to display film times and workshop locations, turning functional nostalgia into an intuitive wayfinding system.

Finally, economic resilience depends on diverse daily footfall. A heritage station that relies solely on an annual weekend festival will struggle to fund ongoing slate roof repairs, masonry repointing, and specialized climate-control maintenance. By pairing occasional cultural showcases and regional film retrospectives with everyday tenants—such as independent bookshops, artisan bakeries, evening music venues, and shared co-working studios—these historic junctions remain financially self-sustaining, welcoming to all generations, and deeply woven into the fabric of neighbourhood life.', NULL, 'Engineers hang ______ baffles below the roof ribs to control echoes on stone platforms. (ONE WORD ONLY)', NULL, 'felt', 'Engineers ''suspend discrete felt baffles beneath the roof ribs to tame echoes.''', 'hard', 'ml-l-10-p6', 'Lecture: Adaptive Reuse of Historic Railway Terminals', NULL),
('f1200000-0000-4000-8000-00000000015d'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are exploring how nineteenth-century railway terminals—once celebrated as the grand cathedrals of industrial transport—are being thoughtfully transformed into vibrant cultural venues, local history museums, and independent cinema hubs without erasing their architectural heritage or structural character.

When high-speed electric lines bypassed older urban termini in the mid-twentieth century, dozens of grand brick and cast-iron train sheds fell silent. For decades, municipal authorities viewed these cavernous halls as expensive liabilities. Because their soaring glass roofs leaked rainwater and trapped winter drafts, several historic stations were demolished to make way for office blocks or surface parking.

By the nineteen-eighties, however, preservationists and urban economists began demonstrating that demolition wasted both cultural identity and embodied carbon. The first breakthrough lay in understanding thermal zoning. Rather than attempting to heat an entire forty-meter-high iron canopy to living-room temperatures, architects inserted freestanding acoustic pods—constructed from steel and laminated glass—directly beneath the historic trusses. This "building-within-a-building" approach allows a cinema auditorium or lecture theatre to maintain precise climate control while leaving the original masonry walls completely untouched.

Lighting and acoustics posed equally subtle challenges. Film festivals and art exhibitions require near-total darkness, yet heritage boards rightly forbid boarding up iconic arched windows permanently. Designers solved this paradox using motorized fabric blinds hidden inside slim aluminium tracks, which can be lowered in seconds for a matinee screening and retracted afterward to flood the concourse with natural light. Meanwhile, because hard stone platforms bounce sound unpredictably, engineers suspend discrete felt baffles beneath the roof ribs to tame echoes without altering the visual silhouette of the hall.

Equally important is preserving the sensory memory of travel. Rather than ripping out weathered cast-iron columns or sunken rail tracks, successful conversions lay flush timber decking across the trackbeds, leaving narrow strips of polished steel visible as subtle pathways guiding visitors from the ticket hall to the screening rooms. Original departure boards are often reprogrammed to display film times and workshop locations, turning functional nostalgia into an intuitive wayfinding system.

Finally, economic resilience depends on diverse daily footfall. A heritage station that relies solely on an annual weekend festival will struggle to fund ongoing slate roof repairs, masonry repointing, and specialized climate-control maintenance. By pairing occasional cultural showcases and regional film retrospectives with everyday tenants—such as independent bookshops, artisan bakeries, evening music venues, and shared co-working studios—these historic junctions remain financially self-sustaining, welcoming to all generations, and deeply woven into the fabric of neighbourhood life.', NULL, 'Flush ______ decking is laid over sunken trackbeds while keeping strips of steel visible. (ONE WORD ONLY)', NULL, 'timber', 'Successful conversions ''lay flush timber decking across the trackbeds.''', 'hard', 'ml-l-10-p6', 'Lecture: Adaptive Reuse of Historic Railway Terminals', NULL),
('f1200000-0000-4000-8000-00000000015e'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are exploring how nineteenth-century railway terminals—once celebrated as the grand cathedrals of industrial transport—are being thoughtfully transformed into vibrant cultural venues, local history museums, and independent cinema hubs without erasing their architectural heritage or structural character.

When high-speed electric lines bypassed older urban termini in the mid-twentieth century, dozens of grand brick and cast-iron train sheds fell silent. For decades, municipal authorities viewed these cavernous halls as expensive liabilities. Because their soaring glass roofs leaked rainwater and trapped winter drafts, several historic stations were demolished to make way for office blocks or surface parking.

By the nineteen-eighties, however, preservationists and urban economists began demonstrating that demolition wasted both cultural identity and embodied carbon. The first breakthrough lay in understanding thermal zoning. Rather than attempting to heat an entire forty-meter-high iron canopy to living-room temperatures, architects inserted freestanding acoustic pods—constructed from steel and laminated glass—directly beneath the historic trusses. This "building-within-a-building" approach allows a cinema auditorium or lecture theatre to maintain precise climate control while leaving the original masonry walls completely untouched.

Lighting and acoustics posed equally subtle challenges. Film festivals and art exhibitions require near-total darkness, yet heritage boards rightly forbid boarding up iconic arched windows permanently. Designers solved this paradox using motorized fabric blinds hidden inside slim aluminium tracks, which can be lowered in seconds for a matinee screening and retracted afterward to flood the concourse with natural light. Meanwhile, because hard stone platforms bounce sound unpredictably, engineers suspend discrete felt baffles beneath the roof ribs to tame echoes without altering the visual silhouette of the hall.

Equally important is preserving the sensory memory of travel. Rather than ripping out weathered cast-iron columns or sunken rail tracks, successful conversions lay flush timber decking across the trackbeds, leaving narrow strips of polished steel visible as subtle pathways guiding visitors from the ticket hall to the screening rooms. Original departure boards are often reprogrammed to display film times and workshop locations, turning functional nostalgia into an intuitive wayfinding system.

Finally, economic resilience depends on diverse daily footfall. A heritage station that relies solely on an annual weekend festival will struggle to fund ongoing slate roof repairs, masonry repointing, and specialized climate-control maintenance. By pairing occasional cultural showcases and regional film retrospectives with everyday tenants—such as independent bookshops, artisan bakeries, evening music venues, and shared co-working studios—these historic junctions remain financially self-sustaining, welcoming to all generations, and deeply woven into the fabric of neighbourhood life.', NULL, 'Repurposed ______ boards help visitors navigate by showing film times and workshop rooms. (ONE WORD ONLY)', NULL, 'departure', 'Original ''departure boards are often reprogrammed to display film times and workshop locations.''', 'hard', 'ml-l-10-p6', 'Lecture: Adaptive Reuse of Historic Railway Terminals', NULL)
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
