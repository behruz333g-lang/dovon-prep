-- Multilevel Listening Paper 8 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-0000000000f6'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is the rooftop telescope dome open for public stargazing tonight?
Attendant: Unfortunately, thick cloud cover is rolling in from the west, so we''ve cancelled tonight''s live viewing. However, the indoor planetarium show at eight o''clock still has plenty of seats left.

Extract 2
Girl: Hi, I''d like to sign up for the Saturday pottery workshop. Do I need to bring my own clay or tools?
Coordinator: Everything is supplied in the studio, including aprons. Just avoid wearing long sleeves that might drag through the wet clay, and tie back long hair before class starts.

Extract 3
Announcement: Attention visitors. The youth photography exhibition in Gallery Two will close thirty minutes early today—at four-thirty instead of five—so our technicians can set up lighting for tonight''s acoustic concert.

Extract 4
Man: Hello, how much are tickets for the evening planetarium screening?
Clerk: Adult tickets are seven pounds, and students with a valid ID pay four pounds. If you''re coming with a group of five or more, there''s a flat rate of three pounds fifty per person.

Extract 5
Boy: Hey Laylo, are you still coming to the robotics club meeting at four?
Girl: I won''t make it to the start, I''m afraid—our orchestra rehearsal ran overtime because we''re preparing for Friday''s festival. Save me a seat near the back, and I''ll join you around four-thirty.

Extract 6
Woman: Cultural center reception, good afternoon.
Caller: Hi, I left a black sketchbook in the reading lounge yesterday afternoon. Has anyone handed it in?
Woman: Let''s see—we have a black spiral notebook with astronomy stickers on the cover, and a plain grey sketchbook. Neither matches a plain black sketchbook, I''m afraid.

Extract 7
Man: Excuse me, where do I drop off my entry form for the annual short-story competition?
Woman: The online portal closed at noon, so paper forms now go in the silver postbox outside the director''s office on the second floor—not the reception desk downstairs.

Extract 8
Librarian: Just a reminder before you borrow a telescope kit for the weekend. Please check that the tripod legs and star chart are inside the carrying case before leaving, and return the kit by Monday at five to avoid a late fee.', NULL, 'Extract 1: Why is tonight''s rooftop stargazing cancelled?', '["The main telescope is undergoing repairs.","Heavy clouds are expected to block the sky.","All seats for the evening have sold out.","The rooftop terrace is closed for a concert."]'::jsonb, 'Heavy clouds are expected to block the sky.', 'The attendant says thick cloud cover is rolling in from the west, so live viewing is cancelled.', 'easy', 'ml-l-08-p1', 'Everyday Situations at the Youth Cultural Center & Observatory', NULL),
('f1200000-0000-4000-8000-0000000000f7'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is the rooftop telescope dome open for public stargazing tonight?
Attendant: Unfortunately, thick cloud cover is rolling in from the west, so we''ve cancelled tonight''s live viewing. However, the indoor planetarium show at eight o''clock still has plenty of seats left.

Extract 2
Girl: Hi, I''d like to sign up for the Saturday pottery workshop. Do I need to bring my own clay or tools?
Coordinator: Everything is supplied in the studio, including aprons. Just avoid wearing long sleeves that might drag through the wet clay, and tie back long hair before class starts.

Extract 3
Announcement: Attention visitors. The youth photography exhibition in Gallery Two will close thirty minutes early today—at four-thirty instead of five—so our technicians can set up lighting for tonight''s acoustic concert.

Extract 4
Man: Hello, how much are tickets for the evening planetarium screening?
Clerk: Adult tickets are seven pounds, and students with a valid ID pay four pounds. If you''re coming with a group of five or more, there''s a flat rate of three pounds fifty per person.

Extract 5
Boy: Hey Laylo, are you still coming to the robotics club meeting at four?
Girl: I won''t make it to the start, I''m afraid—our orchestra rehearsal ran overtime because we''re preparing for Friday''s festival. Save me a seat near the back, and I''ll join you around four-thirty.

Extract 6
Woman: Cultural center reception, good afternoon.
Caller: Hi, I left a black sketchbook in the reading lounge yesterday afternoon. Has anyone handed it in?
Woman: Let''s see—we have a black spiral notebook with astronomy stickers on the cover, and a plain grey sketchbook. Neither matches a plain black sketchbook, I''m afraid.

Extract 7
Man: Excuse me, where do I drop off my entry form for the annual short-story competition?
Woman: The online portal closed at noon, so paper forms now go in the silver postbox outside the director''s office on the second floor—not the reception desk downstairs.

Extract 8
Librarian: Just a reminder before you borrow a telescope kit for the weekend. Please check that the tripod legs and star chart are inside the carrying case before leaving, and return the kit by Monday at five to avoid a late fee.', NULL, 'Extract 2: What are pottery participants advised to do before class?', '["Bring their own apron and clay","Pay a small fee for studio tools","Avoid loose sleeves and tie back long hair","Arrive thirty minutes early to clean tables"]'::jsonb, 'Avoid loose sleeves and tie back long hair', 'The coordinator advises avoiding long sleeves that might drag in wet clay and tying back long hair.', 'easy', 'ml-l-08-p1', 'Everyday Situations at the Youth Cultural Center & Observatory', NULL),
('f1200000-0000-4000-8000-0000000000f8'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is the rooftop telescope dome open for public stargazing tonight?
Attendant: Unfortunately, thick cloud cover is rolling in from the west, so we''ve cancelled tonight''s live viewing. However, the indoor planetarium show at eight o''clock still has plenty of seats left.

Extract 2
Girl: Hi, I''d like to sign up for the Saturday pottery workshop. Do I need to bring my own clay or tools?
Coordinator: Everything is supplied in the studio, including aprons. Just avoid wearing long sleeves that might drag through the wet clay, and tie back long hair before class starts.

Extract 3
Announcement: Attention visitors. The youth photography exhibition in Gallery Two will close thirty minutes early today—at four-thirty instead of five—so our technicians can set up lighting for tonight''s acoustic concert.

Extract 4
Man: Hello, how much are tickets for the evening planetarium screening?
Clerk: Adult tickets are seven pounds, and students with a valid ID pay four pounds. If you''re coming with a group of five or more, there''s a flat rate of three pounds fifty per person.

Extract 5
Boy: Hey Laylo, are you still coming to the robotics club meeting at four?
Girl: I won''t make it to the start, I''m afraid—our orchestra rehearsal ran overtime because we''re preparing for Friday''s festival. Save me a seat near the back, and I''ll join you around four-thirty.

Extract 6
Woman: Cultural center reception, good afternoon.
Caller: Hi, I left a black sketchbook in the reading lounge yesterday afternoon. Has anyone handed it in?
Woman: Let''s see—we have a black spiral notebook with astronomy stickers on the cover, and a plain grey sketchbook. Neither matches a plain black sketchbook, I''m afraid.

Extract 7
Man: Excuse me, where do I drop off my entry form for the annual short-story competition?
Woman: The online portal closed at noon, so paper forms now go in the silver postbox outside the director''s office on the second floor—not the reception desk downstairs.

Extract 8
Librarian: Just a reminder before you borrow a telescope kit for the weekend. Please check that the tripod legs and star chart are inside the carrying case before leaving, and return the kit by Monday at five to avoid a late fee.', NULL, 'Extract 3: Why is Gallery Two closing early today?', '["The photography exhibition has ended.","Staff are preparing lighting for an evening concert.","A power cut affected the second floor.","The gallery is being repainted tomorrow."]'::jsonb, 'Staff are preparing lighting for an evening concert.', 'Technicians need to set up lighting for tonight''s acoustic concert.', 'easy', 'ml-l-08-p1', 'Everyday Situations at the Youth Cultural Center & Observatory', NULL),
('f1200000-0000-4000-8000-0000000000f9'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is the rooftop telescope dome open for public stargazing tonight?
Attendant: Unfortunately, thick cloud cover is rolling in from the west, so we''ve cancelled tonight''s live viewing. However, the indoor planetarium show at eight o''clock still has plenty of seats left.

Extract 2
Girl: Hi, I''d like to sign up for the Saturday pottery workshop. Do I need to bring my own clay or tools?
Coordinator: Everything is supplied in the studio, including aprons. Just avoid wearing long sleeves that might drag through the wet clay, and tie back long hair before class starts.

Extract 3
Announcement: Attention visitors. The youth photography exhibition in Gallery Two will close thirty minutes early today—at four-thirty instead of five—so our technicians can set up lighting for tonight''s acoustic concert.

Extract 4
Man: Hello, how much are tickets for the evening planetarium screening?
Clerk: Adult tickets are seven pounds, and students with a valid ID pay four pounds. If you''re coming with a group of five or more, there''s a flat rate of three pounds fifty per person.

Extract 5
Boy: Hey Laylo, are you still coming to the robotics club meeting at four?
Girl: I won''t make it to the start, I''m afraid—our orchestra rehearsal ran overtime because we''re preparing for Friday''s festival. Save me a seat near the back, and I''ll join you around four-thirty.

Extract 6
Woman: Cultural center reception, good afternoon.
Caller: Hi, I left a black sketchbook in the reading lounge yesterday afternoon. Has anyone handed it in?
Woman: Let''s see—we have a black spiral notebook with astronomy stickers on the cover, and a plain grey sketchbook. Neither matches a plain black sketchbook, I''m afraid.

Extract 7
Man: Excuse me, where do I drop off my entry form for the annual short-story competition?
Woman: The online portal closed at noon, so paper forms now go in the silver postbox outside the director''s office on the second floor—not the reception desk downstairs.

Extract 8
Librarian: Just a reminder before you borrow a telescope kit for the weekend. Please check that the tripod legs and star chart are inside the carrying case before leaving, and return the kit by Monday at five to avoid a late fee.', NULL, 'Extract 4: How much does a single student ticket cost?', '["Three pounds fifty","Four pounds","Five pounds","Seven pounds"]'::jsonb, 'Four pounds', 'The clerk states that students with a valid ID pay four pounds.', 'easy', 'ml-l-08-p1', 'Everyday Situations at the Youth Cultural Center & Observatory', NULL),
('f1200000-0000-4000-8000-0000000000fa'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is the rooftop telescope dome open for public stargazing tonight?
Attendant: Unfortunately, thick cloud cover is rolling in from the west, so we''ve cancelled tonight''s live viewing. However, the indoor planetarium show at eight o''clock still has plenty of seats left.

Extract 2
Girl: Hi, I''d like to sign up for the Saturday pottery workshop. Do I need to bring my own clay or tools?
Coordinator: Everything is supplied in the studio, including aprons. Just avoid wearing long sleeves that might drag through the wet clay, and tie back long hair before class starts.

Extract 3
Announcement: Attention visitors. The youth photography exhibition in Gallery Two will close thirty minutes early today—at four-thirty instead of five—so our technicians can set up lighting for tonight''s acoustic concert.

Extract 4
Man: Hello, how much are tickets for the evening planetarium screening?
Clerk: Adult tickets are seven pounds, and students with a valid ID pay four pounds. If you''re coming with a group of five or more, there''s a flat rate of three pounds fifty per person.

Extract 5
Boy: Hey Laylo, are you still coming to the robotics club meeting at four?
Girl: I won''t make it to the start, I''m afraid—our orchestra rehearsal ran overtime because we''re preparing for Friday''s festival. Save me a seat near the back, and I''ll join you around four-thirty.

Extract 6
Woman: Cultural center reception, good afternoon.
Caller: Hi, I left a black sketchbook in the reading lounge yesterday afternoon. Has anyone handed it in?
Woman: Let''s see—we have a black spiral notebook with astronomy stickers on the cover, and a plain grey sketchbook. Neither matches a plain black sketchbook, I''m afraid.

Extract 7
Man: Excuse me, where do I drop off my entry form for the annual short-story competition?
Woman: The online portal closed at noon, so paper forms now go in the silver postbox outside the director''s office on the second floor—not the reception desk downstairs.

Extract 8
Librarian: Just a reminder before you borrow a telescope kit for the weekend. Please check that the tripod legs and star chart are inside the carrying case before leaving, and return the kit by Monday at five to avoid a late fee.', NULL, 'Extract 5: Why will Laylo arrive late to the robotics club?', '["She missed her afternoon bus.","She had to finish a science project.","Her orchestra practice lasted longer than planned.","She went home to pick up her laptop."]'::jsonb, 'Her orchestra practice lasted longer than planned.', 'Laylo explains that orchestra rehearsal ran overtime ahead of Friday''s festival.', 'easy', 'ml-l-08-p1', 'Everyday Situations at the Youth Cultural Center & Observatory', NULL),
('f1200000-0000-4000-8000-0000000000fb'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is the rooftop telescope dome open for public stargazing tonight?
Attendant: Unfortunately, thick cloud cover is rolling in from the west, so we''ve cancelled tonight''s live viewing. However, the indoor planetarium show at eight o''clock still has plenty of seats left.

Extract 2
Girl: Hi, I''d like to sign up for the Saturday pottery workshop. Do I need to bring my own clay or tools?
Coordinator: Everything is supplied in the studio, including aprons. Just avoid wearing long sleeves that might drag through the wet clay, and tie back long hair before class starts.

Extract 3
Announcement: Attention visitors. The youth photography exhibition in Gallery Two will close thirty minutes early today—at four-thirty instead of five—so our technicians can set up lighting for tonight''s acoustic concert.

Extract 4
Man: Hello, how much are tickets for the evening planetarium screening?
Clerk: Adult tickets are seven pounds, and students with a valid ID pay four pounds. If you''re coming with a group of five or more, there''s a flat rate of three pounds fifty per person.

Extract 5
Boy: Hey Laylo, are you still coming to the robotics club meeting at four?
Girl: I won''t make it to the start, I''m afraid—our orchestra rehearsal ran overtime because we''re preparing for Friday''s festival. Save me a seat near the back, and I''ll join you around four-thirty.

Extract 6
Woman: Cultural center reception, good afternoon.
Caller: Hi, I left a black sketchbook in the reading lounge yesterday afternoon. Has anyone handed it in?
Woman: Let''s see—we have a black spiral notebook with astronomy stickers on the cover, and a plain grey sketchbook. Neither matches a plain black sketchbook, I''m afraid.

Extract 7
Man: Excuse me, where do I drop off my entry form for the annual short-story competition?
Woman: The online portal closed at noon, so paper forms now go in the silver postbox outside the director''s office on the second floor—not the reception desk downstairs.

Extract 8
Librarian: Just a reminder before you borrow a telescope kit for the weekend. Please check that the tripod legs and star chart are inside the carrying case before leaving, and return the kit by Monday at five to avoid a late fee.', NULL, 'Extract 6: What has been handed in to lost property?', '["A plain black sketchbook","A black spiral notebook with stickers","A grey folder with astronomy notes","A blue backpack from the reading lounge"]'::jsonb, 'A black spiral notebook with stickers', 'The receptionist has a black spiral notebook with astronomy stickers and a plain grey sketchbook.', 'easy', 'ml-l-08-p1', 'Everyday Situations at the Youth Cultural Center & Observatory', NULL),
('f1200000-0000-4000-8000-0000000000fc'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is the rooftop telescope dome open for public stargazing tonight?
Attendant: Unfortunately, thick cloud cover is rolling in from the west, so we''ve cancelled tonight''s live viewing. However, the indoor planetarium show at eight o''clock still has plenty of seats left.

Extract 2
Girl: Hi, I''d like to sign up for the Saturday pottery workshop. Do I need to bring my own clay or tools?
Coordinator: Everything is supplied in the studio, including aprons. Just avoid wearing long sleeves that might drag through the wet clay, and tie back long hair before class starts.

Extract 3
Announcement: Attention visitors. The youth photography exhibition in Gallery Two will close thirty minutes early today—at four-thirty instead of five—so our technicians can set up lighting for tonight''s acoustic concert.

Extract 4
Man: Hello, how much are tickets for the evening planetarium screening?
Clerk: Adult tickets are seven pounds, and students with a valid ID pay four pounds. If you''re coming with a group of five or more, there''s a flat rate of three pounds fifty per person.

Extract 5
Boy: Hey Laylo, are you still coming to the robotics club meeting at four?
Girl: I won''t make it to the start, I''m afraid—our orchestra rehearsal ran overtime because we''re preparing for Friday''s festival. Save me a seat near the back, and I''ll join you around four-thirty.

Extract 6
Woman: Cultural center reception, good afternoon.
Caller: Hi, I left a black sketchbook in the reading lounge yesterday afternoon. Has anyone handed it in?
Woman: Let''s see—we have a black spiral notebook with astronomy stickers on the cover, and a plain grey sketchbook. Neither matches a plain black sketchbook, I''m afraid.

Extract 7
Man: Excuse me, where do I drop off my entry form for the annual short-story competition?
Woman: The online portal closed at noon, so paper forms now go in the silver postbox outside the director''s office on the second floor—not the reception desk downstairs.

Extract 8
Librarian: Just a reminder before you borrow a telescope kit for the weekend. Please check that the tripod legs and star chart are inside the carrying case before leaving, and return the kit by Monday at five to avoid a late fee.', NULL, 'Extract 7: Where should the man submit his paper competition form?', '["At the downstairs reception desk","Through the online portal","In the silver postbox on the second floor","Inside the reading lounge"]'::jsonb, 'In the silver postbox on the second floor', 'Paper forms go in the silver postbox outside the director''s office on the second floor.', 'easy', 'ml-l-08-p1', 'Everyday Situations at the Youth Cultural Center & Observatory', NULL),
('f1200000-0000-4000-8000-0000000000fd'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is the rooftop telescope dome open for public stargazing tonight?
Attendant: Unfortunately, thick cloud cover is rolling in from the west, so we''ve cancelled tonight''s live viewing. However, the indoor planetarium show at eight o''clock still has plenty of seats left.

Extract 2
Girl: Hi, I''d like to sign up for the Saturday pottery workshop. Do I need to bring my own clay or tools?
Coordinator: Everything is supplied in the studio, including aprons. Just avoid wearing long sleeves that might drag through the wet clay, and tie back long hair before class starts.

Extract 3
Announcement: Attention visitors. The youth photography exhibition in Gallery Two will close thirty minutes early today—at four-thirty instead of five—so our technicians can set up lighting for tonight''s acoustic concert.

Extract 4
Man: Hello, how much are tickets for the evening planetarium screening?
Clerk: Adult tickets are seven pounds, and students with a valid ID pay four pounds. If you''re coming with a group of five or more, there''s a flat rate of three pounds fifty per person.

Extract 5
Boy: Hey Laylo, are you still coming to the robotics club meeting at four?
Girl: I won''t make it to the start, I''m afraid—our orchestra rehearsal ran overtime because we''re preparing for Friday''s festival. Save me a seat near the back, and I''ll join you around four-thirty.

Extract 6
Woman: Cultural center reception, good afternoon.
Caller: Hi, I left a black sketchbook in the reading lounge yesterday afternoon. Has anyone handed it in?
Woman: Let''s see—we have a black spiral notebook with astronomy stickers on the cover, and a plain grey sketchbook. Neither matches a plain black sketchbook, I''m afraid.

Extract 7
Man: Excuse me, where do I drop off my entry form for the annual short-story competition?
Woman: The online portal closed at noon, so paper forms now go in the silver postbox outside the director''s office on the second floor—not the reception desk downstairs.

Extract 8
Librarian: Just a reminder before you borrow a telescope kit for the weekend. Please check that the tripod legs and star chart are inside the carrying case before leaving, and return the kit by Monday at five to avoid a late fee.', NULL, 'Extract 8: When must weekend telescope kits be returned?', '["By Sunday at noon","By Monday at five","By Tuesday morning","Within twenty-four hours"]'::jsonb, 'By Monday at five', 'Borrowers must return the kit by Monday at five to avoid a late fee.', 'easy', 'ml-l-08-p1', 'Everyday Situations at the Youth Cultural Center & Observatory', NULL),
('f1200000-0000-4000-8000-0000000000fe'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome everyone to our student steward briefing for the Autumn Astronomy and Arts Festival at the Youth Cultural Center. We''re expecting over six hundred young visitors this weekend, so let''s confirm the latest schedule changes before doors open.

First, our keynote talk by astrophysicist Professor Aliev was advertised on the posters for six-thirty, but his flight from Tashkent arrived ahead of schedule—no, sorry, his train was delayed slightly—so the talk will start at seven o''clock in the main hall.

Second, visitors attending the evening sky-watch on the observatory terrace should dress warmly. We''re providing free herbal tea at the rooftop kiosk, and every guest who checks in receives a red torch so they can read star maps without ruining their night vision.

Third, the youth theatre group''s rehearsal has been moved out of Studio One because the soundboard is being upgraded. All drama warm-ups will take place in the basement cellar—actually, let''s call it by its proper name on the signs: the Garden Pavilion, which seats up to eighty students comfortably.

Fourth, regarding the digital illustration contest: participants don''t need to bring their own drawing tablets, as the media lab has twenty workstations ready. However, everyone must save their final artwork as a single image file before five-fifteen so the judges can review entries on time.

Finally, if anyone asks about bike security, the indoor racks near the side gate lock automatically at nine. Remind cyclists to collect a numbered ticket from the security guard before heading upstairs.', NULL, 'Professor Aliev''s keynote talk will now begin at ______ o''clock. (ONE WORD AND/OR A NUMBER)', NULL, 'seven', 'Although advertised for 6:30, the talk will start at seven o''clock due to a train delay.', 'easy', 'ml-l-08-p2', 'Autumn Astronomy & Arts Festival Orientation', NULL),
('f1200000-0000-4000-8000-0000000000ff'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome everyone to our student steward briefing for the Autumn Astronomy and Arts Festival at the Youth Cultural Center. We''re expecting over six hundred young visitors this weekend, so let''s confirm the latest schedule changes before doors open.

First, our keynote talk by astrophysicist Professor Aliev was advertised on the posters for six-thirty, but his flight from Tashkent arrived ahead of schedule—no, sorry, his train was delayed slightly—so the talk will start at seven o''clock in the main hall.

Second, visitors attending the evening sky-watch on the observatory terrace should dress warmly. We''re providing free herbal tea at the rooftop kiosk, and every guest who checks in receives a red torch so they can read star maps without ruining their night vision.

Third, the youth theatre group''s rehearsal has been moved out of Studio One because the soundboard is being upgraded. All drama warm-ups will take place in the basement cellar—actually, let''s call it by its proper name on the signs: the Garden Pavilion, which seats up to eighty students comfortably.

Fourth, regarding the digital illustration contest: participants don''t need to bring their own drawing tablets, as the media lab has twenty workstations ready. However, everyone must save their final artwork as a single image file before five-fifteen so the judges can review entries on time.

Finally, if anyone asks about bike security, the indoor racks near the side gate lock automatically at nine. Remind cyclists to collect a numbered ticket from the security guard before heading upstairs.', NULL, 'Guests at the evening sky-watch are given a red ______ to read star maps safely. (ONE WORD AND/OR A NUMBER)', NULL, 'torch', 'Every guest who checks in receives a red torch to preserve their night vision.', 'easy', 'ml-l-08-p2', 'Autumn Astronomy & Arts Festival Orientation', NULL),
('f1200000-0000-4000-8000-000000000100'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome everyone to our student steward briefing for the Autumn Astronomy and Arts Festival at the Youth Cultural Center. We''re expecting over six hundred young visitors this weekend, so let''s confirm the latest schedule changes before doors open.

First, our keynote talk by astrophysicist Professor Aliev was advertised on the posters for six-thirty, but his flight from Tashkent arrived ahead of schedule—no, sorry, his train was delayed slightly—so the talk will start at seven o''clock in the main hall.

Second, visitors attending the evening sky-watch on the observatory terrace should dress warmly. We''re providing free herbal tea at the rooftop kiosk, and every guest who checks in receives a red torch so they can read star maps without ruining their night vision.

Third, the youth theatre group''s rehearsal has been moved out of Studio One because the soundboard is being upgraded. All drama warm-ups will take place in the basement cellar—actually, let''s call it by its proper name on the signs: the Garden Pavilion, which seats up to eighty students comfortably.

Fourth, regarding the digital illustration contest: participants don''t need to bring their own drawing tablets, as the media lab has twenty workstations ready. However, everyone must save their final artwork as a single image file before five-fifteen so the judges can review entries on time.

Finally, if anyone asks about bike security, the indoor racks near the side gate lock automatically at nine. Remind cyclists to collect a numbered ticket from the security guard before heading upstairs.', NULL, 'Drama warm-ups have been relocated to the ______ Pavilion. (ONE WORD AND/OR A NUMBER)', NULL, 'Garden', 'The speaker clarifies the proper name on the signs is the Garden Pavilion.', 'easy', 'ml-l-08-p2', 'Autumn Astronomy & Arts Festival Orientation', NULL),
('f1200000-0000-4000-8000-000000000101'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome everyone to our student steward briefing for the Autumn Astronomy and Arts Festival at the Youth Cultural Center. We''re expecting over six hundred young visitors this weekend, so let''s confirm the latest schedule changes before doors open.

First, our keynote talk by astrophysicist Professor Aliev was advertised on the posters for six-thirty, but his flight from Tashkent arrived ahead of schedule—no, sorry, his train was delayed slightly—so the talk will start at seven o''clock in the main hall.

Second, visitors attending the evening sky-watch on the observatory terrace should dress warmly. We''re providing free herbal tea at the rooftop kiosk, and every guest who checks in receives a red torch so they can read star maps without ruining their night vision.

Third, the youth theatre group''s rehearsal has been moved out of Studio One because the soundboard is being upgraded. All drama warm-ups will take place in the basement cellar—actually, let''s call it by its proper name on the signs: the Garden Pavilion, which seats up to eighty students comfortably.

Fourth, regarding the digital illustration contest: participants don''t need to bring their own drawing tablets, as the media lab has twenty workstations ready. However, everyone must save their final artwork as a single image file before five-fifteen so the judges can review entries on time.

Finally, if anyone asks about bike security, the indoor racks near the side gate lock automatically at nine. Remind cyclists to collect a numbered ticket from the security guard before heading upstairs.', NULL, 'The relocated drama space can seat up to ______ students. (ONE WORD AND/OR A NUMBER)', NULL, 'eighty', 'The Garden Pavilion seats up to eighty students comfortably.', 'easy', 'ml-l-08-p2', 'Autumn Astronomy & Arts Festival Orientation', NULL),
('f1200000-0000-4000-8000-000000000102'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome everyone to our student steward briefing for the Autumn Astronomy and Arts Festival at the Youth Cultural Center. We''re expecting over six hundred young visitors this weekend, so let''s confirm the latest schedule changes before doors open.

First, our keynote talk by astrophysicist Professor Aliev was advertised on the posters for six-thirty, but his flight from Tashkent arrived ahead of schedule—no, sorry, his train was delayed slightly—so the talk will start at seven o''clock in the main hall.

Second, visitors attending the evening sky-watch on the observatory terrace should dress warmly. We''re providing free herbal tea at the rooftop kiosk, and every guest who checks in receives a red torch so they can read star maps without ruining their night vision.

Third, the youth theatre group''s rehearsal has been moved out of Studio One because the soundboard is being upgraded. All drama warm-ups will take place in the basement cellar—actually, let''s call it by its proper name on the signs: the Garden Pavilion, which seats up to eighty students comfortably.

Fourth, regarding the digital illustration contest: participants don''t need to bring their own drawing tablets, as the media lab has twenty workstations ready. However, everyone must save their final artwork as a single image file before five-fifteen so the judges can review entries on time.

Finally, if anyone asks about bike security, the indoor racks near the side gate lock automatically at nine. Remind cyclists to collect a numbered ticket from the security guard before heading upstairs.', NULL, 'Contestants must save their digital illustration as a single ______ file before 5:15. (ONE WORD AND/OR A NUMBER)', NULL, 'image', 'Everyone must save their final artwork as a single image file before five-fifteen.', 'easy', 'ml-l-08-p2', 'Autumn Astronomy & Arts Festival Orientation', NULL),
('f1200000-0000-4000-8000-000000000103'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Welcome everyone to our student steward briefing for the Autumn Astronomy and Arts Festival at the Youth Cultural Center. We''re expecting over six hundred young visitors this weekend, so let''s confirm the latest schedule changes before doors open.

First, our keynote talk by astrophysicist Professor Aliev was advertised on the posters for six-thirty, but his flight from Tashkent arrived ahead of schedule—no, sorry, his train was delayed slightly—so the talk will start at seven o''clock in the main hall.

Second, visitors attending the evening sky-watch on the observatory terrace should dress warmly. We''re providing free herbal tea at the rooftop kiosk, and every guest who checks in receives a red torch so they can read star maps without ruining their night vision.

Third, the youth theatre group''s rehearsal has been moved out of Studio One because the soundboard is being upgraded. All drama warm-ups will take place in the basement cellar—actually, let''s call it by its proper name on the signs: the Garden Pavilion, which seats up to eighty students comfortably.

Fourth, regarding the digital illustration contest: participants don''t need to bring their own drawing tablets, as the media lab has twenty workstations ready. However, everyone must save their final artwork as a single image file before five-fifteen so the judges can review entries on time.

Finally, if anyone asks about bike security, the indoor racks near the side gate lock automatically at nine. Remind cyclists to collect a numbered ticket from the security guard before heading upstairs.', NULL, 'Cyclists should pick up a numbered ______ from the security guard. (ONE WORD AND/OR A NUMBER)', NULL, 'ticket', 'Cyclists are reminded to collect a numbered ticket from the security guard.', 'easy', 'ml-l-08-p2', 'Autumn Astronomy & Arts Festival Orientation', NULL),
('f1200000-0000-4000-8000-000000000104'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I joined the astrophotography club back in September, and what really kept me coming every Thursday wasn''t the fancy camera gear—it was how patient the older students were. Whenever I struggled to focus my lens on Saturn, two of the senior members stayed behind after the session to walk me through manual exposure settings step by step. That welcoming atmosphere made a huge difference for a complete beginner.

Speaker 2: To be honest, I was disappointed by the creative writing circle this term. The room is lovely and quiet, yet almost every week the same two outspoken members dominated the discussion for forty minutes while quieter writers barely got five minutes of feedback on their drafts. Without a strict timer from the moderator, the sessions felt quite unbalanced.

Speaker 3: I signed up for the acoustic guitar workshop mainly to learn a few folk songs, but the surprise highlight for me was performing at the monthly open-mic night in the courtyard. Playing in front of forty peers terrified me at first, yet getting through a whole song without stopping gave me a massive boost of confidence that carried over into my school presentations.

Speaker 4: I love the variety of evening clubs here, though the timetable clashes are getting annoying. Both the astronomy lecture and the digital film editing class run at six-thirty on Wednesdays, which forces students interested in both science and media to choose one and miss the other. Spreading popular workshops across different evenings would solve the problem overnight.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Live performance opportunities helped build personal confidence.
B. Supportive peer mentoring made beginners feel included.
C. Scheduling overlaps prevent students from attending two favourite clubs.
D. A few dominant voices left others with little feedback time.
E. Equipment in the media lab is too outdated for video editing.
F. Membership fees are too expensive for high-school students.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 1 highlights how senior members stayed behind to patiently guide beginners step by step.', 'medium', 'ml-l-08-p3', 'Student Feedback on the Youth Cultural Center''s Evening Clubs', NULL),
('f1200000-0000-4000-8000-000000000105'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I joined the astrophotography club back in September, and what really kept me coming every Thursday wasn''t the fancy camera gear—it was how patient the older students were. Whenever I struggled to focus my lens on Saturn, two of the senior members stayed behind after the session to walk me through manual exposure settings step by step. That welcoming atmosphere made a huge difference for a complete beginner.

Speaker 2: To be honest, I was disappointed by the creative writing circle this term. The room is lovely and quiet, yet almost every week the same two outspoken members dominated the discussion for forty minutes while quieter writers barely got five minutes of feedback on their drafts. Without a strict timer from the moderator, the sessions felt quite unbalanced.

Speaker 3: I signed up for the acoustic guitar workshop mainly to learn a few folk songs, but the surprise highlight for me was performing at the monthly open-mic night in the courtyard. Playing in front of forty peers terrified me at first, yet getting through a whole song without stopping gave me a massive boost of confidence that carried over into my school presentations.

Speaker 4: I love the variety of evening clubs here, though the timetable clashes are getting annoying. Both the astronomy lecture and the digital film editing class run at six-thirty on Wednesdays, which forces students interested in both science and media to choose one and miss the other. Spreading popular workshops across different evenings would solve the problem overnight.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Live performance opportunities helped build personal confidence.
B. Supportive peer mentoring made beginners feel included.
C. Scheduling overlaps prevent students from attending two favourite clubs.
D. A few dominant voices left others with little feedback time.
E. Equipment in the media lab is too outdated for video editing.
F. Membership fees are too expensive for high-school students.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 2 says two outspoken members dominated discussions while quieter writers got almost no feedback time.', 'medium', 'ml-l-08-p3', 'Student Feedback on the Youth Cultural Center''s Evening Clubs', NULL),
('f1200000-0000-4000-8000-000000000106'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I joined the astrophotography club back in September, and what really kept me coming every Thursday wasn''t the fancy camera gear—it was how patient the older students were. Whenever I struggled to focus my lens on Saturn, two of the senior members stayed behind after the session to walk me through manual exposure settings step by step. That welcoming atmosphere made a huge difference for a complete beginner.

Speaker 2: To be honest, I was disappointed by the creative writing circle this term. The room is lovely and quiet, yet almost every week the same two outspoken members dominated the discussion for forty minutes while quieter writers barely got five minutes of feedback on their drafts. Without a strict timer from the moderator, the sessions felt quite unbalanced.

Speaker 3: I signed up for the acoustic guitar workshop mainly to learn a few folk songs, but the surprise highlight for me was performing at the monthly open-mic night in the courtyard. Playing in front of forty peers terrified me at first, yet getting through a whole song without stopping gave me a massive boost of confidence that carried over into my school presentations.

Speaker 4: I love the variety of evening clubs here, though the timetable clashes are getting annoying. Both the astronomy lecture and the digital film editing class run at six-thirty on Wednesdays, which forces students interested in both science and media to choose one and miss the other. Spreading popular workshops across different evenings would solve the problem overnight.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Live performance opportunities helped build personal confidence.
B. Supportive peer mentoring made beginners feel included.
C. Scheduling overlaps prevent students from attending two favourite clubs.
D. A few dominant voices left others with little feedback time.
E. Equipment in the media lab is too outdated for video editing.
F. Membership fees are too expensive for high-school students.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 3 says playing at the open-mic night gave them confidence that carried over into school presentations.', 'medium', 'ml-l-08-p3', 'Student Feedback on the Youth Cultural Center''s Evening Clubs', NULL),
('f1200000-0000-4000-8000-000000000107'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I joined the astrophotography club back in September, and what really kept me coming every Thursday wasn''t the fancy camera gear—it was how patient the older students were. Whenever I struggled to focus my lens on Saturn, two of the senior members stayed behind after the session to walk me through manual exposure settings step by step. That welcoming atmosphere made a huge difference for a complete beginner.

Speaker 2: To be honest, I was disappointed by the creative writing circle this term. The room is lovely and quiet, yet almost every week the same two outspoken members dominated the discussion for forty minutes while quieter writers barely got five minutes of feedback on their drafts. Without a strict timer from the moderator, the sessions felt quite unbalanced.

Speaker 3: I signed up for the acoustic guitar workshop mainly to learn a few folk songs, but the surprise highlight for me was performing at the monthly open-mic night in the courtyard. Playing in front of forty peers terrified me at first, yet getting through a whole song without stopping gave me a massive boost of confidence that carried over into my school presentations.

Speaker 4: I love the variety of evening clubs here, though the timetable clashes are getting annoying. Both the astronomy lecture and the digital film editing class run at six-thirty on Wednesdays, which forces students interested in both science and media to choose one and miss the other. Spreading popular workshops across different evenings would solve the problem overnight.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Live performance opportunities helped build personal confidence.
B. Supportive peer mentoring made beginners feel included.
C. Scheduling overlaps prevent students from attending two favourite clubs.
D. A few dominant voices left others with little feedback time.
E. Equipment in the media lab is too outdated for video editing.
F. Membership fees are too expensive for high-school students.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 4 complains that two popular classes run at the exact same time on Wednesdays.', 'medium', 'ml-l-08-p3', 'Student Feedback on the Youth Cultural Center''s Evening Clubs', NULL),
('f1200000-0000-4000-8000-000000000108'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Youth Cultural Center and Observatory! Let''s look at your campus map so you can find every studio and viewing area easily.

You arrive through the Main Gate at the bottom center, right in front of the Information Booth. Ahead of you lies the open Sculpture Courtyard, and over in the bottom-left corner is our popular Book Café.

If you''ve brought instruments or heavy camera tripods, turn immediately right past the Information Booth into the bottom-right building. That''s the Equipment Locker & Check-In Desk, where stewards store bags safely during evening events.

Now walk back to the Sculpture Courtyard and follow the western path on your left. Directly above the Book Café in the middle-left wing are the Ceramic & Painting Studios, recognizable by their wide skylights. Continue north past the studios into the top-left corner, and you''ll reach the Media & Podcast Lab, where students edit films and record audio.

Returning to the center of the campus, directly above the Sculpture Courtyard sits the silver Planetarium Dome, our largest circular building. Just behind it at the very top-center of the map, on slightly higher ground, is the Rooftop Telescope Terrace, reached by an outdoor spiral staircase.

Finally, walk over to the eastern side on your right. In the middle-right space, directly opposite the Ceramic & Painting Studios across the courtyard, we have the Acoustic Rehearsal Hall for music bands. And up in the top-right corner sits the Quiet Study Garden, a peaceful spot with wooden benches and solar lanterns for evening reading.', NULL, 'Where is the Equipment Locker & Check-In Desk located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right past the Information Booth leads to the bottom-right building, Zone G.', 'medium', 'ml-l-08-p4', 'Youth Cultural Center & Observatory Campus Map', '{"title":"Youth Cultural Center & Observatory — Ground & Dome Access","entrance":"Main Gate (Bottom Center)","landmarks":["Information Booth (just inside Main Gate)","Sculpture Courtyard (center-bottom)","Book Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the Art Studios"},{"label":"B","position":"top-center","hint":"Directly north of the Planetarium Dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, directly above the Book Café"},{"label":"E","position":"center","hint":"Middle of the campus above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Information Booth"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000109'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Youth Cultural Center and Observatory! Let''s look at your campus map so you can find every studio and viewing area easily.

You arrive through the Main Gate at the bottom center, right in front of the Information Booth. Ahead of you lies the open Sculpture Courtyard, and over in the bottom-left corner is our popular Book Café.

If you''ve brought instruments or heavy camera tripods, turn immediately right past the Information Booth into the bottom-right building. That''s the Equipment Locker & Check-In Desk, where stewards store bags safely during evening events.

Now walk back to the Sculpture Courtyard and follow the western path on your left. Directly above the Book Café in the middle-left wing are the Ceramic & Painting Studios, recognizable by their wide skylights. Continue north past the studios into the top-left corner, and you''ll reach the Media & Podcast Lab, where students edit films and record audio.

Returning to the center of the campus, directly above the Sculpture Courtyard sits the silver Planetarium Dome, our largest circular building. Just behind it at the very top-center of the map, on slightly higher ground, is the Rooftop Telescope Terrace, reached by an outdoor spiral staircase.

Finally, walk over to the eastern side on your right. In the middle-right space, directly opposite the Ceramic & Painting Studios across the courtyard, we have the Acoustic Rehearsal Hall for music bands. And up in the top-right corner sits the Quiet Study Garden, a peaceful spot with wooden benches and solar lanterns for evening reading.', NULL, 'Which zone represents the Ceramic & Painting Studios?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Directly above the Book Café in the middle-left wing is Zone D.', 'medium', 'ml-l-08-p4', 'Youth Cultural Center & Observatory Campus Map', '{"title":"Youth Cultural Center & Observatory — Ground & Dome Access","entrance":"Main Gate (Bottom Center)","landmarks":["Information Booth (just inside Main Gate)","Sculpture Courtyard (center-bottom)","Book Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the Art Studios"},{"label":"B","position":"top-center","hint":"Directly north of the Planetarium Dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, directly above the Book Café"},{"label":"E","position":"center","hint":"Middle of the campus above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Information Booth"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000010a'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Youth Cultural Center and Observatory! Let''s look at your campus map so you can find every studio and viewing area easily.

You arrive through the Main Gate at the bottom center, right in front of the Information Booth. Ahead of you lies the open Sculpture Courtyard, and over in the bottom-left corner is our popular Book Café.

If you''ve brought instruments or heavy camera tripods, turn immediately right past the Information Booth into the bottom-right building. That''s the Equipment Locker & Check-In Desk, where stewards store bags safely during evening events.

Now walk back to the Sculpture Courtyard and follow the western path on your left. Directly above the Book Café in the middle-left wing are the Ceramic & Painting Studios, recognizable by their wide skylights. Continue north past the studios into the top-left corner, and you''ll reach the Media & Podcast Lab, where students edit films and record audio.

Returning to the center of the campus, directly above the Sculpture Courtyard sits the silver Planetarium Dome, our largest circular building. Just behind it at the very top-center of the map, on slightly higher ground, is the Rooftop Telescope Terrace, reached by an outdoor spiral staircase.

Finally, walk over to the eastern side on your right. In the middle-right space, directly opposite the Ceramic & Painting Studios across the courtyard, we have the Acoustic Rehearsal Hall for music bands. And up in the top-right corner sits the Quiet Study Garden, a peaceful spot with wooden benches and solar lanterns for evening reading.', NULL, 'Where can visitors find the Media & Podcast Lab?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing north past the studios into the top-left corner leads to Zone A.', 'medium', 'ml-l-08-p4', 'Youth Cultural Center & Observatory Campus Map', '{"title":"Youth Cultural Center & Observatory — Ground & Dome Access","entrance":"Main Gate (Bottom Center)","landmarks":["Information Booth (just inside Main Gate)","Sculpture Courtyard (center-bottom)","Book Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the Art Studios"},{"label":"B","position":"top-center","hint":"Directly north of the Planetarium Dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, directly above the Book Café"},{"label":"E","position":"center","hint":"Middle of the campus above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Information Booth"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000010b'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Youth Cultural Center and Observatory! Let''s look at your campus map so you can find every studio and viewing area easily.

You arrive through the Main Gate at the bottom center, right in front of the Information Booth. Ahead of you lies the open Sculpture Courtyard, and over in the bottom-left corner is our popular Book Café.

If you''ve brought instruments or heavy camera tripods, turn immediately right past the Information Booth into the bottom-right building. That''s the Equipment Locker & Check-In Desk, where stewards store bags safely during evening events.

Now walk back to the Sculpture Courtyard and follow the western path on your left. Directly above the Book Café in the middle-left wing are the Ceramic & Painting Studios, recognizable by their wide skylights. Continue north past the studios into the top-left corner, and you''ll reach the Media & Podcast Lab, where students edit films and record audio.

Returning to the center of the campus, directly above the Sculpture Courtyard sits the silver Planetarium Dome, our largest circular building. Just behind it at the very top-center of the map, on slightly higher ground, is the Rooftop Telescope Terrace, reached by an outdoor spiral staircase.

Finally, walk over to the eastern side on your right. In the middle-right space, directly opposite the Ceramic & Painting Studios across the courtyard, we have the Acoustic Rehearsal Hall for music bands. And up in the top-right corner sits the Quiet Study Garden, a peaceful spot with wooden benches and solar lanterns for evening reading.', NULL, 'Which zone is the Rooftop Telescope Terrace?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Just behind the central Planetarium Dome (E) at the top-center of the map is Zone B.', 'medium', 'ml-l-08-p4', 'Youth Cultural Center & Observatory Campus Map', '{"title":"Youth Cultural Center & Observatory — Ground & Dome Access","entrance":"Main Gate (Bottom Center)","landmarks":["Information Booth (just inside Main Gate)","Sculpture Courtyard (center-bottom)","Book Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the Art Studios"},{"label":"B","position":"top-center","hint":"Directly north of the Planetarium Dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, directly above the Book Café"},{"label":"E","position":"center","hint":"Middle of the campus above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Information Booth"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000010c'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Youth Cultural Center and Observatory! Let''s look at your campus map so you can find every studio and viewing area easily.

You arrive through the Main Gate at the bottom center, right in front of the Information Booth. Ahead of you lies the open Sculpture Courtyard, and over in the bottom-left corner is our popular Book Café.

If you''ve brought instruments or heavy camera tripods, turn immediately right past the Information Booth into the bottom-right building. That''s the Equipment Locker & Check-In Desk, where stewards store bags safely during evening events.

Now walk back to the Sculpture Courtyard and follow the western path on your left. Directly above the Book Café in the middle-left wing are the Ceramic & Painting Studios, recognizable by their wide skylights. Continue north past the studios into the top-left corner, and you''ll reach the Media & Podcast Lab, where students edit films and record audio.

Returning to the center of the campus, directly above the Sculpture Courtyard sits the silver Planetarium Dome, our largest circular building. Just behind it at the very top-center of the map, on slightly higher ground, is the Rooftop Telescope Terrace, reached by an outdoor spiral staircase.

Finally, walk over to the eastern side on your right. In the middle-right space, directly opposite the Ceramic & Painting Studios across the courtyard, we have the Acoustic Rehearsal Hall for music bands. And up in the top-right corner sits the Quiet Study Garden, a peaceful spot with wooden benches and solar lanterns for evening reading.', NULL, 'Where is the Acoustic Rehearsal Hall situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right space directly opposite the Ceramic & Painting Studios (D) is Zone F.', 'medium', 'ml-l-08-p4', 'Youth Cultural Center & Observatory Campus Map', '{"title":"Youth Cultural Center & Observatory — Ground & Dome Access","entrance":"Main Gate (Bottom Center)","landmarks":["Information Booth (just inside Main Gate)","Sculpture Courtyard (center-bottom)","Book Café (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above the Art Studios"},{"label":"B","position":"top-center","hint":"Directly north of the Planetarium Dome"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West path, directly above the Book Café"},{"label":"E","position":"center","hint":"Middle of the campus above Sculpture Courtyard"},{"label":"F","position":"middle-right","hint":"East path, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Information Booth"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000010d'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Director: Samir, our Friday night planetarium shows have been half-empty all month, even though our weekend daytime workshops are completely packed. Any idea why attendance has dropped off?
Samir: I asked a few local high-schoolers yesterday after school. Most of them thought the seven-thirty show was still the same pre-recorded documentary we''ve been running since January. They didn''t realize our astronomers now host a live Q&A about recent Mars rover discoveries right afterward.
Director: Ah, so it''s clearly a publicity issue rather than ticket pricing or evening timing. Let''s update the street banners near the main boulevard and all our social posts this week to highlight the live Q&A segment prominently.

Extract 2
Teacher: Excuse me, Ms. Kim, my tenth-grade physics class is visiting the observatory next Tuesday morning, and two students in the group use wheelchairs. Will they be able to reach the main telescope?
Ms. Kim: Yes, definitely. Our new lift reaches the main observation deck directly, and we keep a specially adapted refractor telescope on a lower mount so wheelchair users can look through the eyepiece comfortably without standing up.
Teacher: That''s wonderful to hear—they''ll be thrilled. Should I let your team know in advance?
Ms. Kim: Please do—just email us their names by Friday afternoon so we have the lower mount aligned and ready before your school bus arrives.

Extract 3
Producer: Maya, the sound engineer noticed a persistent hum on the courtyard microphones during last night''s poetry slam. Did you spot what caused it when you packed up?
Maya: I checked all the cables carefully this morning. One of the outdoor extension reels was lying right next to the floodlight transformer, which created strong electrical interference. Moving the audio cable two metres away completely cleared the hum.
Producer: Great detective work. Let''s run the audio lines along the brick wall from now on so they stay well clear of the lighting power boxes.', NULL, 'Extract 1: Why have Friday planetarium audiences been smaller recently?', '["Ticket prices increased in January.","Students assumed the show had not changed.","The seven-thirty time slot is too late.","Weekend workshops replaced the Friday screening."]'::jsonb, 'Students assumed the show had not changed.', 'High-schoolers thought it was the same pre-recorded documentary and didn''t know about the live Q&A.', 'medium', 'ml-l-08-p5', 'Conversations on Astronomy Outreach & Youth Arts', NULL),
('f1200000-0000-4000-8000-00000000010e'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Director: Samir, our Friday night planetarium shows have been half-empty all month, even though our weekend daytime workshops are completely packed. Any idea why attendance has dropped off?
Samir: I asked a few local high-schoolers yesterday after school. Most of them thought the seven-thirty show was still the same pre-recorded documentary we''ve been running since January. They didn''t realize our astronomers now host a live Q&A about recent Mars rover discoveries right afterward.
Director: Ah, so it''s clearly a publicity issue rather than ticket pricing or evening timing. Let''s update the street banners near the main boulevard and all our social posts this week to highlight the live Q&A segment prominently.

Extract 2
Teacher: Excuse me, Ms. Kim, my tenth-grade physics class is visiting the observatory next Tuesday morning, and two students in the group use wheelchairs. Will they be able to reach the main telescope?
Ms. Kim: Yes, definitely. Our new lift reaches the main observation deck directly, and we keep a specially adapted refractor telescope on a lower mount so wheelchair users can look through the eyepiece comfortably without standing up.
Teacher: That''s wonderful to hear—they''ll be thrilled. Should I let your team know in advance?
Ms. Kim: Please do—just email us their names by Friday afternoon so we have the lower mount aligned and ready before your school bus arrives.

Extract 3
Producer: Maya, the sound engineer noticed a persistent hum on the courtyard microphones during last night''s poetry slam. Did you spot what caused it when you packed up?
Maya: I checked all the cables carefully this morning. One of the outdoor extension reels was lying right next to the floodlight transformer, which created strong electrical interference. Moving the audio cable two metres away completely cleared the hum.
Producer: Great detective work. Let''s run the audio lines along the brick wall from now on so they stay well clear of the lighting power boxes.', NULL, 'Extract 1: What do the director and Samir decide to do?', '["Lower Friday ticket prices for students","Replace the documentary with a Mars film","Promote the live Q&A in banners and online posts","Move the Friday show to Saturday afternoon"]'::jsonb, 'Promote the live Q&A in banners and online posts', 'They agree to update street banners and social posts to highlight the live Q&A segment.', 'medium', 'ml-l-08-p5', 'Conversations on Astronomy Outreach & Youth Arts', NULL),
('f1200000-0000-4000-8000-00000000010f'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Director: Samir, our Friday night planetarium shows have been half-empty all month, even though our weekend daytime workshops are completely packed. Any idea why attendance has dropped off?
Samir: I asked a few local high-schoolers yesterday after school. Most of them thought the seven-thirty show was still the same pre-recorded documentary we''ve been running since January. They didn''t realize our astronomers now host a live Q&A about recent Mars rover discoveries right afterward.
Director: Ah, so it''s clearly a publicity issue rather than ticket pricing or evening timing. Let''s update the street banners near the main boulevard and all our social posts this week to highlight the live Q&A segment prominently.

Extract 2
Teacher: Excuse me, Ms. Kim, my tenth-grade physics class is visiting the observatory next Tuesday morning, and two students in the group use wheelchairs. Will they be able to reach the main telescope?
Ms. Kim: Yes, definitely. Our new lift reaches the main observation deck directly, and we keep a specially adapted refractor telescope on a lower mount so wheelchair users can look through the eyepiece comfortably without standing up.
Teacher: That''s wonderful to hear—they''ll be thrilled. Should I let your team know in advance?
Ms. Kim: Please do—just email us their names by Friday afternoon so we have the lower mount aligned and ready before your school bus arrives.

Extract 3
Producer: Maya, the sound engineer noticed a persistent hum on the courtyard microphones during last night''s poetry slam. Did you spot what caused it when you packed up?
Maya: I checked all the cables carefully this morning. One of the outdoor extension reels was lying right next to the floodlight transformer, which created strong electrical interference. Moving the audio cable two metres away completely cleared the hum.
Producer: Great detective work. Let''s run the audio lines along the brick wall from now on so they stay well clear of the lighting power boxes.', NULL, 'Extract 2: How does the observatory accommodate wheelchair users at the telescope?', '["By projecting the view onto a lobby screen","By providing a telescope on a lowered mount","By offering a virtual-reality headset tour","By assigning a staff member to hold binoculars"]'::jsonb, 'By providing a telescope on a lowered mount', 'Ms. Kim explains they keep an adapted refractor telescope on a lower mount on the main deck.', 'medium', 'ml-l-08-p5', 'Conversations on Astronomy Outreach & Youth Arts', NULL),
('f1200000-0000-4000-8000-000000000110'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Director: Samir, our Friday night planetarium shows have been half-empty all month, even though our weekend daytime workshops are completely packed. Any idea why attendance has dropped off?
Samir: I asked a few local high-schoolers yesterday after school. Most of them thought the seven-thirty show was still the same pre-recorded documentary we''ve been running since January. They didn''t realize our astronomers now host a live Q&A about recent Mars rover discoveries right afterward.
Director: Ah, so it''s clearly a publicity issue rather than ticket pricing or evening timing. Let''s update the street banners near the main boulevard and all our social posts this week to highlight the live Q&A segment prominently.

Extract 2
Teacher: Excuse me, Ms. Kim, my tenth-grade physics class is visiting the observatory next Tuesday morning, and two students in the group use wheelchairs. Will they be able to reach the main telescope?
Ms. Kim: Yes, definitely. Our new lift reaches the main observation deck directly, and we keep a specially adapted refractor telescope on a lower mount so wheelchair users can look through the eyepiece comfortably without standing up.
Teacher: That''s wonderful to hear—they''ll be thrilled. Should I let your team know in advance?
Ms. Kim: Please do—just email us their names by Friday afternoon so we have the lower mount aligned and ready before your school bus arrives.

Extract 3
Producer: Maya, the sound engineer noticed a persistent hum on the courtyard microphones during last night''s poetry slam. Did you spot what caused it when you packed up?
Maya: I checked all the cables carefully this morning. One of the outdoor extension reels was lying right next to the floodlight transformer, which created strong electrical interference. Moving the audio cable two metres away completely cleared the hum.
Producer: Great detective work. Let''s run the audio lines along the brick wall from now on so they stay well clear of the lighting power boxes.', NULL, 'Extract 2: Why should the teacher email the observatory by Friday?', '["To reserve free bus parking near the gate","To confirm the students'' lunch preferences","So staff can prepare and align the special mount","To pay for the group tickets in advance"]'::jsonb, 'So staff can prepare and align the special mount', 'Ms. Kim asks for an email by Friday so the lower mount is aligned and ready before the bus arrives.', 'medium', 'ml-l-08-p5', 'Conversations on Astronomy Outreach & Youth Arts', NULL),
('f1200000-0000-4000-8000-000000000111'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Director: Samir, our Friday night planetarium shows have been half-empty all month, even though our weekend daytime workshops are completely packed. Any idea why attendance has dropped off?
Samir: I asked a few local high-schoolers yesterday after school. Most of them thought the seven-thirty show was still the same pre-recorded documentary we''ve been running since January. They didn''t realize our astronomers now host a live Q&A about recent Mars rover discoveries right afterward.
Director: Ah, so it''s clearly a publicity issue rather than ticket pricing or evening timing. Let''s update the street banners near the main boulevard and all our social posts this week to highlight the live Q&A segment prominently.

Extract 2
Teacher: Excuse me, Ms. Kim, my tenth-grade physics class is visiting the observatory next Tuesday morning, and two students in the group use wheelchairs. Will they be able to reach the main telescope?
Ms. Kim: Yes, definitely. Our new lift reaches the main observation deck directly, and we keep a specially adapted refractor telescope on a lower mount so wheelchair users can look through the eyepiece comfortably without standing up.
Teacher: That''s wonderful to hear—they''ll be thrilled. Should I let your team know in advance?
Ms. Kim: Please do—just email us their names by Friday afternoon so we have the lower mount aligned and ready before your school bus arrives.

Extract 3
Producer: Maya, the sound engineer noticed a persistent hum on the courtyard microphones during last night''s poetry slam. Did you spot what caused it when you packed up?
Maya: I checked all the cables carefully this morning. One of the outdoor extension reels was lying right next to the floodlight transformer, which created strong electrical interference. Moving the audio cable two metres away completely cleared the hum.
Producer: Great detective work. Let''s run the audio lines along the brick wall from now on so they stay well clear of the lighting power boxes.', NULL, 'Extract 3: What caused the humming noise on the courtyard microphones?', '["A damaged microphone capsule","Wind blowing across the courtyard","An audio cable placed near a lighting transformer","A faulty battery inside the wireless receiver"]'::jsonb, 'An audio cable placed near a lighting transformer', 'Maya found an outdoor extension reel next to the floodlight transformer, causing electrical interference.', 'medium', 'ml-l-08-p5', 'Conversations on Astronomy Outreach & Youth Arts', NULL),
('f1200000-0000-4000-8000-000000000112'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Director: Samir, our Friday night planetarium shows have been half-empty all month, even though our weekend daytime workshops are completely packed. Any idea why attendance has dropped off?
Samir: I asked a few local high-schoolers yesterday after school. Most of them thought the seven-thirty show was still the same pre-recorded documentary we''ve been running since January. They didn''t realize our astronomers now host a live Q&A about recent Mars rover discoveries right afterward.
Director: Ah, so it''s clearly a publicity issue rather than ticket pricing or evening timing. Let''s update the street banners near the main boulevard and all our social posts this week to highlight the live Q&A segment prominently.

Extract 2
Teacher: Excuse me, Ms. Kim, my tenth-grade physics class is visiting the observatory next Tuesday morning, and two students in the group use wheelchairs. Will they be able to reach the main telescope?
Ms. Kim: Yes, definitely. Our new lift reaches the main observation deck directly, and we keep a specially adapted refractor telescope on a lower mount so wheelchair users can look through the eyepiece comfortably without standing up.
Teacher: That''s wonderful to hear—they''ll be thrilled. Should I let your team know in advance?
Ms. Kim: Please do—just email us their names by Friday afternoon so we have the lower mount aligned and ready before your school bus arrives.

Extract 3
Producer: Maya, the sound engineer noticed a persistent hum on the courtyard microphones during last night''s poetry slam. Did you spot what caused it when you packed up?
Maya: I checked all the cables carefully this morning. One of the outdoor extension reels was lying right next to the floodlight transformer, which created strong electrical interference. Moving the audio cable two metres away completely cleared the hum.
Producer: Great detective work. Let''s run the audio lines along the brick wall from now on so they stay well clear of the lighting power boxes.', NULL, 'Extract 3: How will the team prevent this audio issue in future events?', '["By switching off the courtyard floodlights","By routing audio cables along the brick wall","By buying brand-new wireless microphones","By moving the poetry slam indoors"]'::jsonb, 'By routing audio cables along the brick wall', 'The producer decides to run audio lines along the brick wall, well clear of the lighting power boxes.', 'medium', 'ml-l-08-p5', 'Conversations on Astronomy Outreach & Youth Arts', NULL),
('f1200000-0000-4000-8000-000000000113'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good evening, and welcome to our lecture on how public observatories have adapted to the growth of modern cities. Two centuries ago, astronomers could erect a domed observatory on a grassy hill just outside town and enjoy ink-black skies every clear night. Today, urban sprawl and bright streetlighting have transformed the night sky into a glowing orange haze—forcing scientists and cultural centers to rethink both telescope technology and city planning.

The primary culprit behind this artificial glow is unshielded outdoor lighting. Traditional globe streetlamps scatter a large percentage of their output sideways and upward into the atmosphere, where dust and moisture bounce that light back toward the ground. Ironically, much of this wasted energy does nothing to illuminate pavements; instead, it washes out faint starlight and makes galaxies invisible to the naked eye.

To combat this, many municipalities have begun installing full-cutoff fixtures that direct light strictly downward onto roads and footpaths. Equally important is colour temperature. Early white LEDs emitted intense blue wavelengths that scatter far more easily in the upper atmosphere than warm amber tones. By shifting urban streetlights toward warmer spectra and dimming commercial billboards after midnight, cities can dramatically restore sky visibility without compromising pedestrian safety.

Meanwhile, urban observatories themselves have adopted clever optical and digital solutions. Rather than relying solely on human eyesight at the eyepiece, modern youth observatories attach sensitive digital cameras equipped with narrowband filters. These precision glass filters block the specific wavelengths produced by sodium and LED streetlights while letting through the faint crimson glow of hydrogen gas in distant nebulae. As a result, students standing in the middle of a bustling city can capture crisp, detailed photographs of star-forming regions that were once observable only from remote mountain peaks.

Architecture also plays a vital role inside the cultural center. A telescope''s mirror is extraordinarily sensitive to heat: even a warm breeze rising from a heated lobby below can distort starlight, making stars shimmer like pebbles under a stream. Consequently, observatory domes are painted bright white to reflect daytime sunlight, and automated vents open an hour before sunset so the interior air matches the cooler outdoor temperature.

Beyond technical fixes, public observatories serve an irreplaceable cultural purpose. When young people step onto a terrace and see the rings of Saturn or the craters of the Moon with their own eyes, astronomy stops feeling like abstract mathematics in a textbook. Protecting dark skies—through thoughtful lighting and accessible neighborhood domes—ensures that future generations never lose their direct connection to the cosmos.', NULL, 'Traditional globe streetlamps scatter light upward, where dust and ______ reflect it back down. (ONE WORD ONLY)', NULL, 'moisture', 'The lecture notes that ''dust and moisture bounce that light back toward the ground.''', 'hard', 'ml-l-08-p6', 'Lecture: Light Pollution and the Architecture of Urban Observatories', NULL),
('f1200000-0000-4000-8000-000000000114'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good evening, and welcome to our lecture on how public observatories have adapted to the growth of modern cities. Two centuries ago, astronomers could erect a domed observatory on a grassy hill just outside town and enjoy ink-black skies every clear night. Today, urban sprawl and bright streetlighting have transformed the night sky into a glowing orange haze—forcing scientists and cultural centers to rethink both telescope technology and city planning.

The primary culprit behind this artificial glow is unshielded outdoor lighting. Traditional globe streetlamps scatter a large percentage of their output sideways and upward into the atmosphere, where dust and moisture bounce that light back toward the ground. Ironically, much of this wasted energy does nothing to illuminate pavements; instead, it washes out faint starlight and makes galaxies invisible to the naked eye.

To combat this, many municipalities have begun installing full-cutoff fixtures that direct light strictly downward onto roads and footpaths. Equally important is colour temperature. Early white LEDs emitted intense blue wavelengths that scatter far more easily in the upper atmosphere than warm amber tones. By shifting urban streetlights toward warmer spectra and dimming commercial billboards after midnight, cities can dramatically restore sky visibility without compromising pedestrian safety.

Meanwhile, urban observatories themselves have adopted clever optical and digital solutions. Rather than relying solely on human eyesight at the eyepiece, modern youth observatories attach sensitive digital cameras equipped with narrowband filters. These precision glass filters block the specific wavelengths produced by sodium and LED streetlights while letting through the faint crimson glow of hydrogen gas in distant nebulae. As a result, students standing in the middle of a bustling city can capture crisp, detailed photographs of star-forming regions that were once observable only from remote mountain peaks.

Architecture also plays a vital role inside the cultural center. A telescope''s mirror is extraordinarily sensitive to heat: even a warm breeze rising from a heated lobby below can distort starlight, making stars shimmer like pebbles under a stream. Consequently, observatory domes are painted bright white to reflect daytime sunlight, and automated vents open an hour before sunset so the interior air matches the cooler outdoor temperature.

Beyond technical fixes, public observatories serve an irreplaceable cultural purpose. When young people step onto a terrace and see the rings of Saturn or the craters of the Moon with their own eyes, astronomy stops feeling like abstract mathematics in a textbook. Protecting dark skies—through thoughtful lighting and accessible neighborhood domes—ensures that future generations never lose their direct connection to the cosmos.', NULL, 'Early white LEDs produced strong ______ wavelengths that scatter easily in the atmosphere. (ONE WORD ONLY)', NULL, 'blue', 'Early white LEDs ''emitted intense blue wavelengths that scatter far more easily.''', 'hard', 'ml-l-08-p6', 'Lecture: Light Pollution and the Architecture of Urban Observatories', NULL),
('f1200000-0000-4000-8000-000000000115'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good evening, and welcome to our lecture on how public observatories have adapted to the growth of modern cities. Two centuries ago, astronomers could erect a domed observatory on a grassy hill just outside town and enjoy ink-black skies every clear night. Today, urban sprawl and bright streetlighting have transformed the night sky into a glowing orange haze—forcing scientists and cultural centers to rethink both telescope technology and city planning.

The primary culprit behind this artificial glow is unshielded outdoor lighting. Traditional globe streetlamps scatter a large percentage of their output sideways and upward into the atmosphere, where dust and moisture bounce that light back toward the ground. Ironically, much of this wasted energy does nothing to illuminate pavements; instead, it washes out faint starlight and makes galaxies invisible to the naked eye.

To combat this, many municipalities have begun installing full-cutoff fixtures that direct light strictly downward onto roads and footpaths. Equally important is colour temperature. Early white LEDs emitted intense blue wavelengths that scatter far more easily in the upper atmosphere than warm amber tones. By shifting urban streetlights toward warmer spectra and dimming commercial billboards after midnight, cities can dramatically restore sky visibility without compromising pedestrian safety.

Meanwhile, urban observatories themselves have adopted clever optical and digital solutions. Rather than relying solely on human eyesight at the eyepiece, modern youth observatories attach sensitive digital cameras equipped with narrowband filters. These precision glass filters block the specific wavelengths produced by sodium and LED streetlights while letting through the faint crimson glow of hydrogen gas in distant nebulae. As a result, students standing in the middle of a bustling city can capture crisp, detailed photographs of star-forming regions that were once observable only from remote mountain peaks.

Architecture also plays a vital role inside the cultural center. A telescope''s mirror is extraordinarily sensitive to heat: even a warm breeze rising from a heated lobby below can distort starlight, making stars shimmer like pebbles under a stream. Consequently, observatory domes are painted bright white to reflect daytime sunlight, and automated vents open an hour before sunset so the interior air matches the cooler outdoor temperature.

Beyond technical fixes, public observatories serve an irreplaceable cultural purpose. When young people step onto a terrace and see the rings of Saturn or the craters of the Moon with their own eyes, astronomy stops feeling like abstract mathematics in a textbook. Protecting dark skies—through thoughtful lighting and accessible neighborhood domes—ensures that future generations never lose their direct connection to the cosmos.', NULL, 'Narrowband filters allow cameras to capture the faint glow of ______ gas in distant nebulae. (ONE WORD ONLY)', NULL, 'hydrogen', 'The filters let through ''the faint crimson glow of hydrogen gas in distant nebulae.''', 'hard', 'ml-l-08-p6', 'Lecture: Light Pollution and the Architecture of Urban Observatories', NULL),
('f1200000-0000-4000-8000-000000000116'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good evening, and welcome to our lecture on how public observatories have adapted to the growth of modern cities. Two centuries ago, astronomers could erect a domed observatory on a grassy hill just outside town and enjoy ink-black skies every clear night. Today, urban sprawl and bright streetlighting have transformed the night sky into a glowing orange haze—forcing scientists and cultural centers to rethink both telescope technology and city planning.

The primary culprit behind this artificial glow is unshielded outdoor lighting. Traditional globe streetlamps scatter a large percentage of their output sideways and upward into the atmosphere, where dust and moisture bounce that light back toward the ground. Ironically, much of this wasted energy does nothing to illuminate pavements; instead, it washes out faint starlight and makes galaxies invisible to the naked eye.

To combat this, many municipalities have begun installing full-cutoff fixtures that direct light strictly downward onto roads and footpaths. Equally important is colour temperature. Early white LEDs emitted intense blue wavelengths that scatter far more easily in the upper atmosphere than warm amber tones. By shifting urban streetlights toward warmer spectra and dimming commercial billboards after midnight, cities can dramatically restore sky visibility without compromising pedestrian safety.

Meanwhile, urban observatories themselves have adopted clever optical and digital solutions. Rather than relying solely on human eyesight at the eyepiece, modern youth observatories attach sensitive digital cameras equipped with narrowband filters. These precision glass filters block the specific wavelengths produced by sodium and LED streetlights while letting through the faint crimson glow of hydrogen gas in distant nebulae. As a result, students standing in the middle of a bustling city can capture crisp, detailed photographs of star-forming regions that were once observable only from remote mountain peaks.

Architecture also plays a vital role inside the cultural center. A telescope''s mirror is extraordinarily sensitive to heat: even a warm breeze rising from a heated lobby below can distort starlight, making stars shimmer like pebbles under a stream. Consequently, observatory domes are painted bright white to reflect daytime sunlight, and automated vents open an hour before sunset so the interior air matches the cooler outdoor temperature.

Beyond technical fixes, public observatories serve an irreplaceable cultural purpose. When young people step onto a terrace and see the rings of Saturn or the craters of the Moon with their own eyes, astronomy stops feeling like abstract mathematics in a textbook. Protecting dark skies—through thoughtful lighting and accessible neighborhood domes—ensures that future generations never lose their direct connection to the cosmos.', NULL, 'Warm air rising from a heated ______ can distort starlight inside a telescope. (ONE WORD ONLY)', NULL, 'lobby', 'The speaker explains that ''a warm breeze rising from a heated lobby below can distort starlight.''', 'hard', 'ml-l-08-p6', 'Lecture: Light Pollution and the Architecture of Urban Observatories', NULL),
('f1200000-0000-4000-8000-000000000117'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good evening, and welcome to our lecture on how public observatories have adapted to the growth of modern cities. Two centuries ago, astronomers could erect a domed observatory on a grassy hill just outside town and enjoy ink-black skies every clear night. Today, urban sprawl and bright streetlighting have transformed the night sky into a glowing orange haze—forcing scientists and cultural centers to rethink both telescope technology and city planning.

The primary culprit behind this artificial glow is unshielded outdoor lighting. Traditional globe streetlamps scatter a large percentage of their output sideways and upward into the atmosphere, where dust and moisture bounce that light back toward the ground. Ironically, much of this wasted energy does nothing to illuminate pavements; instead, it washes out faint starlight and makes galaxies invisible to the naked eye.

To combat this, many municipalities have begun installing full-cutoff fixtures that direct light strictly downward onto roads and footpaths. Equally important is colour temperature. Early white LEDs emitted intense blue wavelengths that scatter far more easily in the upper atmosphere than warm amber tones. By shifting urban streetlights toward warmer spectra and dimming commercial billboards after midnight, cities can dramatically restore sky visibility without compromising pedestrian safety.

Meanwhile, urban observatories themselves have adopted clever optical and digital solutions. Rather than relying solely on human eyesight at the eyepiece, modern youth observatories attach sensitive digital cameras equipped with narrowband filters. These precision glass filters block the specific wavelengths produced by sodium and LED streetlights while letting through the faint crimson glow of hydrogen gas in distant nebulae. As a result, students standing in the middle of a bustling city can capture crisp, detailed photographs of star-forming regions that were once observable only from remote mountain peaks.

Architecture also plays a vital role inside the cultural center. A telescope''s mirror is extraordinarily sensitive to heat: even a warm breeze rising from a heated lobby below can distort starlight, making stars shimmer like pebbles under a stream. Consequently, observatory domes are painted bright white to reflect daytime sunlight, and automated vents open an hour before sunset so the interior air matches the cooler outdoor temperature.

Beyond technical fixes, public observatories serve an irreplaceable cultural purpose. When young people step onto a terrace and see the rings of Saturn or the craters of the Moon with their own eyes, astronomy stops feeling like abstract mathematics in a textbook. Protecting dark skies—through thoughtful lighting and accessible neighborhood domes—ensures that future generations never lose their direct connection to the cosmos.', NULL, 'Observatory domes are painted white to reflect daytime ______. (ONE WORD ONLY)', NULL, 'sunlight', 'Domes are painted bright white ''to reflect daytime sunlight.''', 'hard', 'ml-l-08-p6', 'Lecture: Light Pollution and the Architecture of Urban Observatories', NULL),
('f1200000-0000-4000-8000-000000000118'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good evening, and welcome to our lecture on how public observatories have adapted to the growth of modern cities. Two centuries ago, astronomers could erect a domed observatory on a grassy hill just outside town and enjoy ink-black skies every clear night. Today, urban sprawl and bright streetlighting have transformed the night sky into a glowing orange haze—forcing scientists and cultural centers to rethink both telescope technology and city planning.

The primary culprit behind this artificial glow is unshielded outdoor lighting. Traditional globe streetlamps scatter a large percentage of their output sideways and upward into the atmosphere, where dust and moisture bounce that light back toward the ground. Ironically, much of this wasted energy does nothing to illuminate pavements; instead, it washes out faint starlight and makes galaxies invisible to the naked eye.

To combat this, many municipalities have begun installing full-cutoff fixtures that direct light strictly downward onto roads and footpaths. Equally important is colour temperature. Early white LEDs emitted intense blue wavelengths that scatter far more easily in the upper atmosphere than warm amber tones. By shifting urban streetlights toward warmer spectra and dimming commercial billboards after midnight, cities can dramatically restore sky visibility without compromising pedestrian safety.

Meanwhile, urban observatories themselves have adopted clever optical and digital solutions. Rather than relying solely on human eyesight at the eyepiece, modern youth observatories attach sensitive digital cameras equipped with narrowband filters. These precision glass filters block the specific wavelengths produced by sodium and LED streetlights while letting through the faint crimson glow of hydrogen gas in distant nebulae. As a result, students standing in the middle of a bustling city can capture crisp, detailed photographs of star-forming regions that were once observable only from remote mountain peaks.

Architecture also plays a vital role inside the cultural center. A telescope''s mirror is extraordinarily sensitive to heat: even a warm breeze rising from a heated lobby below can distort starlight, making stars shimmer like pebbles under a stream. Consequently, observatory domes are painted bright white to reflect daytime sunlight, and automated vents open an hour before sunset so the interior air matches the cooler outdoor temperature.

Beyond technical fixes, public observatories serve an irreplaceable cultural purpose. When young people step onto a terrace and see the rings of Saturn or the craters of the Moon with their own eyes, astronomy stops feeling like abstract mathematics in a textbook. Protecting dark skies—through thoughtful lighting and accessible neighborhood domes—ensures that future generations never lose their direct connection to the cosmos.', NULL, 'Automated vents open before sunset so indoor air matches the cooler outdoor ______. (ONE WORD ONLY)', NULL, 'temperature', 'Automated vents open so ''the interior air matches the cooler outdoor temperature.''', 'hard', 'ml-l-08-p6', 'Lecture: Light Pollution and the Architecture of Urban Observatories', NULL)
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
