-- Multilevel Listening Paper 5 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-00000000008d'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is this the queue for collecting new student ID cards?
Staff: This line is only for international students whose visas still need checking. Domestic undergraduates should go to Desk Three in the marquee outside, where cards are printed on the spot.

Extract 2
Woman: Hi, I bought a ticket for the two o''clock Impressionist exhibition tour, but my train was delayed and I just got here at two-fifteen. Can I join the group?
Man: The two o''clock tour is already inside Gallery Four, and we don''t allow late entry once the doors shut. However, I can transfer your ticket free of charge to the three-thirty tour.

Extract 3
Announcement: Attention first-year students. The campus bookshop will extend its hours until seven o''clock tonight so everyone can pick up laboratory coats and chemistry manuals. Remember to bring your course registration email to claim the ten percent orientation discount.

Extract 4
Man: Hello, how much is the audio guide for the sculpture exhibition?
Woman: The handheld guide is four pounds for adults, or two pounds fifty with a student card. If you''d rather use your own smartphone and headphones, you can download our gallery app for free using the lobby Wi-Fi.

Extract 5
Woman: Hey Timur, are you coming to the photography society''s welcome talk at six?
Man: I''d love to, except my academic advisor scheduled a compulsory course-planning meeting at five-forty-five. I''ll drop by the society''s stall at tomorrow''s clubs fair instead to put my name down.

Extract 6
Receptionist: University Health Center, how may I help you?
Caller: Hi, I''m a new postgraduate student and I need to register with a campus doctor. Should I walk in this afternoon?
Receptionist: You don''t need to queue in person. Just upload a photo of your passport and accommodation letter through the student portal, and we''ll confirm your registration by email within two days.

Extract 7
Man: Excuse me, where is the cloakroom for large backpacks? The gallery guard asked me to check mine in.
Woman: Take the stairs down to the basement, turn left past the gift shop, and you''ll see the staffed lockers beside the restrooms. It doesn''t cost anything—just keep the numbered token safe.

Extract 8
Woman: Before we begin the campus walking tour, please note that photography is welcome in the courtyards and café, though we ask you not to take pictures inside the medical research wing out of respect for ongoing laboratory work.', NULL, 'Extract 1: Where should domestic undergraduate students go to get their ID cards?', '["To the end of the current queue","To the international visa office","To Desk Three in the outside marquee","To the main library reception"]'::jsonb, 'To Desk Three in the outside marquee', 'Staff direct domestic undergraduates to Desk Three in the marquee outside.', 'easy', 'ml-l-05-p1', 'Everyday Situations at University Orientation & the Art Gallery', NULL),
('f1200000-0000-4000-8000-00000000008e'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is this the queue for collecting new student ID cards?
Staff: This line is only for international students whose visas still need checking. Domestic undergraduates should go to Desk Three in the marquee outside, where cards are printed on the spot.

Extract 2
Woman: Hi, I bought a ticket for the two o''clock Impressionist exhibition tour, but my train was delayed and I just got here at two-fifteen. Can I join the group?
Man: The two o''clock tour is already inside Gallery Four, and we don''t allow late entry once the doors shut. However, I can transfer your ticket free of charge to the three-thirty tour.

Extract 3
Announcement: Attention first-year students. The campus bookshop will extend its hours until seven o''clock tonight so everyone can pick up laboratory coats and chemistry manuals. Remember to bring your course registration email to claim the ten percent orientation discount.

Extract 4
Man: Hello, how much is the audio guide for the sculpture exhibition?
Woman: The handheld guide is four pounds for adults, or two pounds fifty with a student card. If you''d rather use your own smartphone and headphones, you can download our gallery app for free using the lobby Wi-Fi.

Extract 5
Woman: Hey Timur, are you coming to the photography society''s welcome talk at six?
Man: I''d love to, except my academic advisor scheduled a compulsory course-planning meeting at five-forty-five. I''ll drop by the society''s stall at tomorrow''s clubs fair instead to put my name down.

Extract 6
Receptionist: University Health Center, how may I help you?
Caller: Hi, I''m a new postgraduate student and I need to register with a campus doctor. Should I walk in this afternoon?
Receptionist: You don''t need to queue in person. Just upload a photo of your passport and accommodation letter through the student portal, and we''ll confirm your registration by email within two days.

Extract 7
Man: Excuse me, where is the cloakroom for large backpacks? The gallery guard asked me to check mine in.
Woman: Take the stairs down to the basement, turn left past the gift shop, and you''ll see the staffed lockers beside the restrooms. It doesn''t cost anything—just keep the numbered token safe.

Extract 8
Woman: Before we begin the campus walking tour, please note that photography is welcome in the courtyards and café, though we ask you not to take pictures inside the medical research wing out of respect for ongoing laboratory work.', NULL, 'Extract 2: What will the woman do after missing the start of the 2:00 p.m. tour?', '["Join the group quietly in Gallery Four","Buy a new ticket at half price","Wait for the 3:30 p.m. tour instead","Request a full refund at the desk"]'::jsonb, 'Wait for the 3:30 p.m. tour instead', 'The attendant offers to transfer her ticket free of charge to the three-thirty tour.', 'easy', 'ml-l-05-p1', 'Everyday Situations at University Orientation & the Art Gallery', NULL),
('f1200000-0000-4000-8000-00000000008f'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is this the queue for collecting new student ID cards?
Staff: This line is only for international students whose visas still need checking. Domestic undergraduates should go to Desk Three in the marquee outside, where cards are printed on the spot.

Extract 2
Woman: Hi, I bought a ticket for the two o''clock Impressionist exhibition tour, but my train was delayed and I just got here at two-fifteen. Can I join the group?
Man: The two o''clock tour is already inside Gallery Four, and we don''t allow late entry once the doors shut. However, I can transfer your ticket free of charge to the three-thirty tour.

Extract 3
Announcement: Attention first-year students. The campus bookshop will extend its hours until seven o''clock tonight so everyone can pick up laboratory coats and chemistry manuals. Remember to bring your course registration email to claim the ten percent orientation discount.

Extract 4
Man: Hello, how much is the audio guide for the sculpture exhibition?
Woman: The handheld guide is four pounds for adults, or two pounds fifty with a student card. If you''d rather use your own smartphone and headphones, you can download our gallery app for free using the lobby Wi-Fi.

Extract 5
Woman: Hey Timur, are you coming to the photography society''s welcome talk at six?
Man: I''d love to, except my academic advisor scheduled a compulsory course-planning meeting at five-forty-five. I''ll drop by the society''s stall at tomorrow''s clubs fair instead to put my name down.

Extract 6
Receptionist: University Health Center, how may I help you?
Caller: Hi, I''m a new postgraduate student and I need to register with a campus doctor. Should I walk in this afternoon?
Receptionist: You don''t need to queue in person. Just upload a photo of your passport and accommodation letter through the student portal, and we''ll confirm your registration by email within two days.

Extract 7
Man: Excuse me, where is the cloakroom for large backpacks? The gallery guard asked me to check mine in.
Woman: Take the stairs down to the basement, turn left past the gift shop, and you''ll see the staffed lockers beside the restrooms. It doesn''t cost anything—just keep the numbered token safe.

Extract 8
Woman: Before we begin the campus walking tour, please note that photography is welcome in the courtyards and café, though we ask you not to take pictures inside the medical research wing out of respect for ongoing laboratory work.', NULL, 'Extract 3: What must students show at the campus bookshop to get a discount?', '["Their chemistry manual","Their course registration email","A paper orientation flyer","Their accommodation key"]'::jsonb, 'Their course registration email', 'Students must bring their course registration email to claim the ten percent orientation discount.', 'easy', 'ml-l-05-p1', 'Everyday Situations at University Orientation & the Art Gallery', NULL),
('f1200000-0000-4000-8000-000000000090'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is this the queue for collecting new student ID cards?
Staff: This line is only for international students whose visas still need checking. Domestic undergraduates should go to Desk Three in the marquee outside, where cards are printed on the spot.

Extract 2
Woman: Hi, I bought a ticket for the two o''clock Impressionist exhibition tour, but my train was delayed and I just got here at two-fifteen. Can I join the group?
Man: The two o''clock tour is already inside Gallery Four, and we don''t allow late entry once the doors shut. However, I can transfer your ticket free of charge to the three-thirty tour.

Extract 3
Announcement: Attention first-year students. The campus bookshop will extend its hours until seven o''clock tonight so everyone can pick up laboratory coats and chemistry manuals. Remember to bring your course registration email to claim the ten percent orientation discount.

Extract 4
Man: Hello, how much is the audio guide for the sculpture exhibition?
Woman: The handheld guide is four pounds for adults, or two pounds fifty with a student card. If you''d rather use your own smartphone and headphones, you can download our gallery app for free using the lobby Wi-Fi.

Extract 5
Woman: Hey Timur, are you coming to the photography society''s welcome talk at six?
Man: I''d love to, except my academic advisor scheduled a compulsory course-planning meeting at five-forty-five. I''ll drop by the society''s stall at tomorrow''s clubs fair instead to put my name down.

Extract 6
Receptionist: University Health Center, how may I help you?
Caller: Hi, I''m a new postgraduate student and I need to register with a campus doctor. Should I walk in this afternoon?
Receptionist: You don''t need to queue in person. Just upload a photo of your passport and accommodation letter through the student portal, and we''ll confirm your registration by email within two days.

Extract 7
Man: Excuse me, where is the cloakroom for large backpacks? The gallery guard asked me to check mine in.
Woman: Take the stairs down to the basement, turn left past the gift shop, and you''ll see the staffed lockers beside the restrooms. It doesn''t cost anything—just keep the numbered token safe.

Extract 8
Woman: Before we begin the campus walking tour, please note that photography is welcome in the courtyards and café, though we ask you not to take pictures inside the medical research wing out of respect for ongoing laboratory work.', NULL, 'Extract 4: How can visitors listen to the audio guide without paying?', '["By showing a student card","By downloading the gallery app","By borrowing headphones at the exit","By joining a volunteer-led group"]'::jsonb, 'By downloading the gallery app', 'Visitors can use their own smartphone and headphones to download the gallery app for free.', 'easy', 'ml-l-05-p1', 'Everyday Situations at University Orientation & the Art Gallery', NULL),
('f1200000-0000-4000-8000-000000000091'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is this the queue for collecting new student ID cards?
Staff: This line is only for international students whose visas still need checking. Domestic undergraduates should go to Desk Three in the marquee outside, where cards are printed on the spot.

Extract 2
Woman: Hi, I bought a ticket for the two o''clock Impressionist exhibition tour, but my train was delayed and I just got here at two-fifteen. Can I join the group?
Man: The two o''clock tour is already inside Gallery Four, and we don''t allow late entry once the doors shut. However, I can transfer your ticket free of charge to the three-thirty tour.

Extract 3
Announcement: Attention first-year students. The campus bookshop will extend its hours until seven o''clock tonight so everyone can pick up laboratory coats and chemistry manuals. Remember to bring your course registration email to claim the ten percent orientation discount.

Extract 4
Man: Hello, how much is the audio guide for the sculpture exhibition?
Woman: The handheld guide is four pounds for adults, or two pounds fifty with a student card. If you''d rather use your own smartphone and headphones, you can download our gallery app for free using the lobby Wi-Fi.

Extract 5
Woman: Hey Timur, are you coming to the photography society''s welcome talk at six?
Man: I''d love to, except my academic advisor scheduled a compulsory course-planning meeting at five-forty-five. I''ll drop by the society''s stall at tomorrow''s clubs fair instead to put my name down.

Extract 6
Receptionist: University Health Center, how may I help you?
Caller: Hi, I''m a new postgraduate student and I need to register with a campus doctor. Should I walk in this afternoon?
Receptionist: You don''t need to queue in person. Just upload a photo of your passport and accommodation letter through the student portal, and we''ll confirm your registration by email within two days.

Extract 7
Man: Excuse me, where is the cloakroom for large backpacks? The gallery guard asked me to check mine in.
Woman: Take the stairs down to the basement, turn left past the gift shop, and you''ll see the staffed lockers beside the restrooms. It doesn''t cost anything—just keep the numbered token safe.

Extract 8
Woman: Before we begin the campus walking tour, please note that photography is welcome in the courtyards and café, though we ask you not to take pictures inside the medical research wing out of respect for ongoing laboratory work.', NULL, 'Extract 5: Why can''t Timur attend the photography society''s welcome talk?', '["He lost his camera charger.","He has a mandatory advisor meeting.","He is working a part-time shift.","He already joined another club."]'::jsonb, 'He has a mandatory advisor meeting.', 'Timur''s academic advisor scheduled a compulsory course-planning meeting at 5:45.', 'easy', 'ml-l-05-p1', 'Everyday Situations at University Orientation & the Art Gallery', NULL),
('f1200000-0000-4000-8000-000000000092'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is this the queue for collecting new student ID cards?
Staff: This line is only for international students whose visas still need checking. Domestic undergraduates should go to Desk Three in the marquee outside, where cards are printed on the spot.

Extract 2
Woman: Hi, I bought a ticket for the two o''clock Impressionist exhibition tour, but my train was delayed and I just got here at two-fifteen. Can I join the group?
Man: The two o''clock tour is already inside Gallery Four, and we don''t allow late entry once the doors shut. However, I can transfer your ticket free of charge to the three-thirty tour.

Extract 3
Announcement: Attention first-year students. The campus bookshop will extend its hours until seven o''clock tonight so everyone can pick up laboratory coats and chemistry manuals. Remember to bring your course registration email to claim the ten percent orientation discount.

Extract 4
Man: Hello, how much is the audio guide for the sculpture exhibition?
Woman: The handheld guide is four pounds for adults, or two pounds fifty with a student card. If you''d rather use your own smartphone and headphones, you can download our gallery app for free using the lobby Wi-Fi.

Extract 5
Woman: Hey Timur, are you coming to the photography society''s welcome talk at six?
Man: I''d love to, except my academic advisor scheduled a compulsory course-planning meeting at five-forty-five. I''ll drop by the society''s stall at tomorrow''s clubs fair instead to put my name down.

Extract 6
Receptionist: University Health Center, how may I help you?
Caller: Hi, I''m a new postgraduate student and I need to register with a campus doctor. Should I walk in this afternoon?
Receptionist: You don''t need to queue in person. Just upload a photo of your passport and accommodation letter through the student portal, and we''ll confirm your registration by email within two days.

Extract 7
Man: Excuse me, where is the cloakroom for large backpacks? The gallery guard asked me to check mine in.
Woman: Take the stairs down to the basement, turn left past the gift shop, and you''ll see the staffed lockers beside the restrooms. It doesn''t cost anything—just keep the numbered token safe.

Extract 8
Woman: Before we begin the campus walking tour, please note that photography is welcome in the courtyards and café, though we ask you not to take pictures inside the medical research wing out of respect for ongoing laboratory work.', NULL, 'Extract 6: How should the caller register with the campus doctor?', '["Visit the clinic before four o''clock","Call back tomorrow morning","Upload documents on the student portal","Bring paper forms to the accommodation office"]'::jsonb, 'Upload documents on the student portal', 'The receptionist advises uploading a passport photo and accommodation letter through the student portal.', 'easy', 'ml-l-05-p1', 'Everyday Situations at University Orientation & the Art Gallery', NULL),
('f1200000-0000-4000-8000-000000000093'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is this the queue for collecting new student ID cards?
Staff: This line is only for international students whose visas still need checking. Domestic undergraduates should go to Desk Three in the marquee outside, where cards are printed on the spot.

Extract 2
Woman: Hi, I bought a ticket for the two o''clock Impressionist exhibition tour, but my train was delayed and I just got here at two-fifteen. Can I join the group?
Man: The two o''clock tour is already inside Gallery Four, and we don''t allow late entry once the doors shut. However, I can transfer your ticket free of charge to the three-thirty tour.

Extract 3
Announcement: Attention first-year students. The campus bookshop will extend its hours until seven o''clock tonight so everyone can pick up laboratory coats and chemistry manuals. Remember to bring your course registration email to claim the ten percent orientation discount.

Extract 4
Man: Hello, how much is the audio guide for the sculpture exhibition?
Woman: The handheld guide is four pounds for adults, or two pounds fifty with a student card. If you''d rather use your own smartphone and headphones, you can download our gallery app for free using the lobby Wi-Fi.

Extract 5
Woman: Hey Timur, are you coming to the photography society''s welcome talk at six?
Man: I''d love to, except my academic advisor scheduled a compulsory course-planning meeting at five-forty-five. I''ll drop by the society''s stall at tomorrow''s clubs fair instead to put my name down.

Extract 6
Receptionist: University Health Center, how may I help you?
Caller: Hi, I''m a new postgraduate student and I need to register with a campus doctor. Should I walk in this afternoon?
Receptionist: You don''t need to queue in person. Just upload a photo of your passport and accommodation letter through the student portal, and we''ll confirm your registration by email within two days.

Extract 7
Man: Excuse me, where is the cloakroom for large backpacks? The gallery guard asked me to check mine in.
Woman: Take the stairs down to the basement, turn left past the gift shop, and you''ll see the staffed lockers beside the restrooms. It doesn''t cost anything—just keep the numbered token safe.

Extract 8
Woman: Before we begin the campus walking tour, please note that photography is welcome in the courtyards and café, though we ask you not to take pictures inside the medical research wing out of respect for ongoing laboratory work.', NULL, 'Extract 7: Where are the staffed lockers for backpacks located?', '["Next to the main entrance","Inside the gift shop","In the basement beside the restrooms","On the second-floor landing"]'::jsonb, 'In the basement beside the restrooms', 'Visitors go down to the basement, turn left past the gift shop, and find staffed lockers beside the restrooms.', 'easy', 'ml-l-05-p1', 'Everyday Situations at University Orientation & the Art Gallery', NULL),
('f1200000-0000-4000-8000-000000000094'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, is this the queue for collecting new student ID cards?
Staff: This line is only for international students whose visas still need checking. Domestic undergraduates should go to Desk Three in the marquee outside, where cards are printed on the spot.

Extract 2
Woman: Hi, I bought a ticket for the two o''clock Impressionist exhibition tour, but my train was delayed and I just got here at two-fifteen. Can I join the group?
Man: The two o''clock tour is already inside Gallery Four, and we don''t allow late entry once the doors shut. However, I can transfer your ticket free of charge to the three-thirty tour.

Extract 3
Announcement: Attention first-year students. The campus bookshop will extend its hours until seven o''clock tonight so everyone can pick up laboratory coats and chemistry manuals. Remember to bring your course registration email to claim the ten percent orientation discount.

Extract 4
Man: Hello, how much is the audio guide for the sculpture exhibition?
Woman: The handheld guide is four pounds for adults, or two pounds fifty with a student card. If you''d rather use your own smartphone and headphones, you can download our gallery app for free using the lobby Wi-Fi.

Extract 5
Woman: Hey Timur, are you coming to the photography society''s welcome talk at six?
Man: I''d love to, except my academic advisor scheduled a compulsory course-planning meeting at five-forty-five. I''ll drop by the society''s stall at tomorrow''s clubs fair instead to put my name down.

Extract 6
Receptionist: University Health Center, how may I help you?
Caller: Hi, I''m a new postgraduate student and I need to register with a campus doctor. Should I walk in this afternoon?
Receptionist: You don''t need to queue in person. Just upload a photo of your passport and accommodation letter through the student portal, and we''ll confirm your registration by email within two days.

Extract 7
Man: Excuse me, where is the cloakroom for large backpacks? The gallery guard asked me to check mine in.
Woman: Take the stairs down to the basement, turn left past the gift shop, and you''ll see the staffed lockers beside the restrooms. It doesn''t cost anything—just keep the numbered token safe.

Extract 8
Woman: Before we begin the campus walking tour, please note that photography is welcome in the courtyards and café, though we ask you not to take pictures inside the medical research wing out of respect for ongoing laboratory work.', NULL, 'Extract 8: Where are tour participants asked NOT to take photographs?', '["In the main courtyard","Inside the campus café","In the medical research wing","Outside the university gates"]'::jsonb, 'In the medical research wing', 'The guide asks visitors not to take pictures inside the medical research wing.', 'easy', 'ml-l-05-p1', 'Everyday Situations at University Orientation & the Art Gallery', NULL),
('f1200000-0000-4000-8000-000000000095'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good afternoon, everyone, and thank you for helping host tonight''s University Art Gallery Student Open Night. We expect over four hundred freshers to visit between six and nine, so let''s review a few last-minute changes.

First, the welcoming speech by the Dean of Arts was originally listed on the posters for six-fifteen, but her flight was delayed, so we have pushed it back to six-forty-five on the grand staircase. Please let early arrivals know that refreshments are already being served.

Second, at the front desk, we usually hand out glossy printed programmes, yet the delivery van only dropped off half our order. To save paper copies for older guests, encourage students to scan the QR poster for the digital map, and make sure every student receives a silver wristband upon entry so they can access the studio rooms.

Third, the live pottery demonstration has moved. Room Twelve has a ventilation issue today, so the ceramicists have set up their wheels in the courtyard, right under the covered walkway.

Fourth, at seven-thirty, curator Elena Vance will give a twenty-minute talk on modern Central Asian textiles. Entry is free, though seating in the lecture theatre is capped at sixty people, so advise students to arrive ten minutes early.

Finally, remind visitors that coats and umbrellas must be left in the cloakroom, and no flash photography is allowed near the oil paintings. Any lost items handed in tonight should be placed in the locked cabinet behind Reception.', NULL, 'The Dean of Arts will now give her welcoming speech at ______. (ONE WORD AND/OR A NUMBER)', NULL, 'six-forty-five', 'The speech was pushed back from 6:15 to six-forty-five.', 'easy', 'ml-l-05-p2', 'Art Gallery Student Open Night Briefing', NULL),
('f1200000-0000-4000-8000-000000000096'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good afternoon, everyone, and thank you for helping host tonight''s University Art Gallery Student Open Night. We expect over four hundred freshers to visit between six and nine, so let''s review a few last-minute changes.

First, the welcoming speech by the Dean of Arts was originally listed on the posters for six-fifteen, but her flight was delayed, so we have pushed it back to six-forty-five on the grand staircase. Please let early arrivals know that refreshments are already being served.

Second, at the front desk, we usually hand out glossy printed programmes, yet the delivery van only dropped off half our order. To save paper copies for older guests, encourage students to scan the QR poster for the digital map, and make sure every student receives a silver wristband upon entry so they can access the studio rooms.

Third, the live pottery demonstration has moved. Room Twelve has a ventilation issue today, so the ceramicists have set up their wheels in the courtyard, right under the covered walkway.

Fourth, at seven-thirty, curator Elena Vance will give a twenty-minute talk on modern Central Asian textiles. Entry is free, though seating in the lecture theatre is capped at sixty people, so advise students to arrive ten minutes early.

Finally, remind visitors that coats and umbrellas must be left in the cloakroom, and no flash photography is allowed near the oil paintings. Any lost items handed in tonight should be placed in the locked cabinet behind Reception.', NULL, 'Every student should be given a ______ wristband at the entrance. (ONE WORD AND/OR A NUMBER)', NULL, 'silver', 'Staff must make sure every student receives a silver wristband upon entry.', 'easy', 'ml-l-05-p2', 'Art Gallery Student Open Night Briefing', NULL),
('f1200000-0000-4000-8000-000000000097'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good afternoon, everyone, and thank you for helping host tonight''s University Art Gallery Student Open Night. We expect over four hundred freshers to visit between six and nine, so let''s review a few last-minute changes.

First, the welcoming speech by the Dean of Arts was originally listed on the posters for six-fifteen, but her flight was delayed, so we have pushed it back to six-forty-five on the grand staircase. Please let early arrivals know that refreshments are already being served.

Second, at the front desk, we usually hand out glossy printed programmes, yet the delivery van only dropped off half our order. To save paper copies for older guests, encourage students to scan the QR poster for the digital map, and make sure every student receives a silver wristband upon entry so they can access the studio rooms.

Third, the live pottery demonstration has moved. Room Twelve has a ventilation issue today, so the ceramicists have set up their wheels in the courtyard, right under the covered walkway.

Fourth, at seven-thirty, curator Elena Vance will give a twenty-minute talk on modern Central Asian textiles. Entry is free, though seating in the lecture theatre is capped at sixty people, so advise students to arrive ten minutes early.

Finally, remind visitors that coats and umbrellas must be left in the cloakroom, and no flash photography is allowed near the oil paintings. Any lost items handed in tonight should be placed in the locked cabinet behind Reception.', NULL, 'The live pottery demonstration has been moved to the ______. (ONE WORD AND/OR A NUMBER)', NULL, 'courtyard', 'Because Room Twelve has a ventilation issue, the ceramicists set up in the courtyard.', 'easy', 'ml-l-05-p2', 'Art Gallery Student Open Night Briefing', NULL),
('f1200000-0000-4000-8000-000000000098'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good afternoon, everyone, and thank you for helping host tonight''s University Art Gallery Student Open Night. We expect over four hundred freshers to visit between six and nine, so let''s review a few last-minute changes.

First, the welcoming speech by the Dean of Arts was originally listed on the posters for six-fifteen, but her flight was delayed, so we have pushed it back to six-forty-five on the grand staircase. Please let early arrivals know that refreshments are already being served.

Second, at the front desk, we usually hand out glossy printed programmes, yet the delivery van only dropped off half our order. To save paper copies for older guests, encourage students to scan the QR poster for the digital map, and make sure every student receives a silver wristband upon entry so they can access the studio rooms.

Third, the live pottery demonstration has moved. Room Twelve has a ventilation issue today, so the ceramicists have set up their wheels in the courtyard, right under the covered walkway.

Fourth, at seven-thirty, curator Elena Vance will give a twenty-minute talk on modern Central Asian textiles. Entry is free, though seating in the lecture theatre is capped at sixty people, so advise students to arrive ten minutes early.

Finally, remind visitors that coats and umbrellas must be left in the cloakroom, and no flash photography is allowed near the oil paintings. Any lost items handed in tonight should be placed in the locked cabinet behind Reception.', NULL, 'Curator Elena Vance will speak about modern Central Asian ______. (ONE WORD AND/OR A NUMBER)', NULL, 'textiles', 'Elena Vance will give a twenty-minute talk on modern Central Asian textiles.', 'easy', 'ml-l-05-p2', 'Art Gallery Student Open Night Briefing', NULL),
('f1200000-0000-4000-8000-000000000099'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good afternoon, everyone, and thank you for helping host tonight''s University Art Gallery Student Open Night. We expect over four hundred freshers to visit between six and nine, so let''s review a few last-minute changes.

First, the welcoming speech by the Dean of Arts was originally listed on the posters for six-fifteen, but her flight was delayed, so we have pushed it back to six-forty-five on the grand staircase. Please let early arrivals know that refreshments are already being served.

Second, at the front desk, we usually hand out glossy printed programmes, yet the delivery van only dropped off half our order. To save paper copies for older guests, encourage students to scan the QR poster for the digital map, and make sure every student receives a silver wristband upon entry so they can access the studio rooms.

Third, the live pottery demonstration has moved. Room Twelve has a ventilation issue today, so the ceramicists have set up their wheels in the courtyard, right under the covered walkway.

Fourth, at seven-thirty, curator Elena Vance will give a twenty-minute talk on modern Central Asian textiles. Entry is free, though seating in the lecture theatre is capped at sixty people, so advise students to arrive ten minutes early.

Finally, remind visitors that coats and umbrellas must be left in the cloakroom, and no flash photography is allowed near the oil paintings. Any lost items handed in tonight should be placed in the locked cabinet behind Reception.', NULL, 'A maximum of ______ people can sit in the lecture theatre for the curator''s talk. (ONE WORD AND/OR A NUMBER)', NULL, 'sixty', 'Seating in the lecture theatre is capped at sixty people.', 'easy', 'ml-l-05-p2', 'Art Gallery Student Open Night Briefing', NULL),
('f1200000-0000-4000-8000-00000000009a'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good afternoon, everyone, and thank you for helping host tonight''s University Art Gallery Student Open Night. We expect over four hundred freshers to visit between six and nine, so let''s review a few last-minute changes.

First, the welcoming speech by the Dean of Arts was originally listed on the posters for six-fifteen, but her flight was delayed, so we have pushed it back to six-forty-five on the grand staircase. Please let early arrivals know that refreshments are already being served.

Second, at the front desk, we usually hand out glossy printed programmes, yet the delivery van only dropped off half our order. To save paper copies for older guests, encourage students to scan the QR poster for the digital map, and make sure every student receives a silver wristband upon entry so they can access the studio rooms.

Third, the live pottery demonstration has moved. Room Twelve has a ventilation issue today, so the ceramicists have set up their wheels in the courtyard, right under the covered walkway.

Fourth, at seven-thirty, curator Elena Vance will give a twenty-minute talk on modern Central Asian textiles. Entry is free, though seating in the lecture theatre is capped at sixty people, so advise students to arrive ten minutes early.

Finally, remind visitors that coats and umbrellas must be left in the cloakroom, and no flash photography is allowed near the oil paintings. Any lost items handed in tonight should be placed in the locked cabinet behind Reception.', NULL, 'Found property should be stored in the locked ______ behind Reception. (ONE WORD AND/OR A NUMBER)', NULL, 'cabinet', 'Lost items should be placed in the locked cabinet behind Reception.', 'easy', 'ml-l-05-p2', 'Art Gallery Student Open Night Briefing', NULL),
('f1200000-0000-4000-8000-00000000009b'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I arrived on campus feeling pretty nervous because I didn''t know a single person in my faculty. What really broke the ice for me wasn''t the big evening concerts—it was the small peer-mentor coffee mornings. Being paired with a third-year engineering student who walked us to our first lab and explained which textbooks were actually worth buying took away so much anxiety.

Speaker 2: To be honest, the orientation timetable felt exhausting. Every day was packed with back-to-back campus tours, library briefings, and club fairs from nine in the morning until late at night. By Thursday I was so worn out that I skipped the academic writing workshop, which I actually needed, just to catch up on sleep in my dorm room.

Speaker 3: My favourite part of the week was the city museum and gallery pass included in our welcome pack. Having free entry during orientation encouraged a few of us from my corridor to explore downtown together on Saturday afternoon. It helped us see the city as our new home rather than just staying trapped inside the university bubble.

Speaker 4: I think the IT setup session could have been organized far better. Two hundred of us were crammed into one lecture hall trying to connect to the campus Wi-Fi at the exact same time, so the network crashed for forty minutes. A simple step-by-step video sent before we arrived would have saved everyone an hour of frustration.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Overcrowded technical sessions caused unnecessary delays.
B. Guidance from older students eased early worries.
C. Exploring local culture off-campus helped new students settle in.
D. Too many scheduled events left students overly tired.
E. Dining hall meals during orientation lacked variety.
F. Sports trials were poorly advertised to first-years.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 1 says being paired with a third-year peer mentor took away so much anxiety.', 'medium', 'ml-l-05-p3', 'First-Year Reflections on University Orientation Week', NULL),
('f1200000-0000-4000-8000-00000000009c'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I arrived on campus feeling pretty nervous because I didn''t know a single person in my faculty. What really broke the ice for me wasn''t the big evening concerts—it was the small peer-mentor coffee mornings. Being paired with a third-year engineering student who walked us to our first lab and explained which textbooks were actually worth buying took away so much anxiety.

Speaker 2: To be honest, the orientation timetable felt exhausting. Every day was packed with back-to-back campus tours, library briefings, and club fairs from nine in the morning until late at night. By Thursday I was so worn out that I skipped the academic writing workshop, which I actually needed, just to catch up on sleep in my dorm room.

Speaker 3: My favourite part of the week was the city museum and gallery pass included in our welcome pack. Having free entry during orientation encouraged a few of us from my corridor to explore downtown together on Saturday afternoon. It helped us see the city as our new home rather than just staying trapped inside the university bubble.

Speaker 4: I think the IT setup session could have been organized far better. Two hundred of us were crammed into one lecture hall trying to connect to the campus Wi-Fi at the exact same time, so the network crashed for forty minutes. A simple step-by-step video sent before we arrived would have saved everyone an hour of frustration.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Overcrowded technical sessions caused unnecessary delays.
B. Guidance from older students eased early worries.
C. Exploring local culture off-campus helped new students settle in.
D. Too many scheduled events left students overly tired.
E. Dining hall meals during orientation lacked variety.
F. Sports trials were poorly advertised to first-years.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 2 found the packed timetable exhausting and skipped a useful workshop to sleep.', 'medium', 'ml-l-05-p3', 'First-Year Reflections on University Orientation Week', NULL),
('f1200000-0000-4000-8000-00000000009d'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I arrived on campus feeling pretty nervous because I didn''t know a single person in my faculty. What really broke the ice for me wasn''t the big evening concerts—it was the small peer-mentor coffee mornings. Being paired with a third-year engineering student who walked us to our first lab and explained which textbooks were actually worth buying took away so much anxiety.

Speaker 2: To be honest, the orientation timetable felt exhausting. Every day was packed with back-to-back campus tours, library briefings, and club fairs from nine in the morning until late at night. By Thursday I was so worn out that I skipped the academic writing workshop, which I actually needed, just to catch up on sleep in my dorm room.

Speaker 3: My favourite part of the week was the city museum and gallery pass included in our welcome pack. Having free entry during orientation encouraged a few of us from my corridor to explore downtown together on Saturday afternoon. It helped us see the city as our new home rather than just staying trapped inside the university bubble.

Speaker 4: I think the IT setup session could have been organized far better. Two hundred of us were crammed into one lecture hall trying to connect to the campus Wi-Fi at the exact same time, so the network crashed for forty minutes. A simple step-by-step video sent before we arrived would have saved everyone an hour of frustration.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Overcrowded technical sessions caused unnecessary delays.
B. Guidance from older students eased early worries.
C. Exploring local culture off-campus helped new students settle in.
D. Too many scheduled events left students overly tired.
E. Dining hall meals during orientation lacked variety.
F. Sports trials were poorly advertised to first-years.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 3 loved using the museum and gallery pass to explore downtown with corridor mates.', 'medium', 'ml-l-05-p3', 'First-Year Reflections on University Orientation Week', NULL),
('f1200000-0000-4000-8000-00000000009e'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I arrived on campus feeling pretty nervous because I didn''t know a single person in my faculty. What really broke the ice for me wasn''t the big evening concerts—it was the small peer-mentor coffee mornings. Being paired with a third-year engineering student who walked us to our first lab and explained which textbooks were actually worth buying took away so much anxiety.

Speaker 2: To be honest, the orientation timetable felt exhausting. Every day was packed with back-to-back campus tours, library briefings, and club fairs from nine in the morning until late at night. By Thursday I was so worn out that I skipped the academic writing workshop, which I actually needed, just to catch up on sleep in my dorm room.

Speaker 3: My favourite part of the week was the city museum and gallery pass included in our welcome pack. Having free entry during orientation encouraged a few of us from my corridor to explore downtown together on Saturday afternoon. It helped us see the city as our new home rather than just staying trapped inside the university bubble.

Speaker 4: I think the IT setup session could have been organized far better. Two hundred of us were crammed into one lecture hall trying to connect to the campus Wi-Fi at the exact same time, so the network crashed for forty minutes. A simple step-by-step video sent before we arrived would have saved everyone an hour of frustration.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Overcrowded technical sessions caused unnecessary delays.
B. Guidance from older students eased early worries.
C. Exploring local culture off-campus helped new students settle in.
D. Too many scheduled events left students overly tired.
E. Dining hall meals during orientation lacked variety.
F. Sports trials were poorly advertised to first-years.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 4 says cramming 200 students into one hall for IT setup crashed the Wi-Fi for forty minutes.', 'medium', 'ml-l-05-p3', 'First-Year Reflections on University Orientation Week', NULL),
('f1200000-0000-4000-8000-00000000009f'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Art Gallery! Let''s trace the layout of our Main Wing on your floor plan so you can find every collection easily.

You enter through the Grand Foyer at the bottom center, where the Information and Ticket Desk faces you. To your left in the bottom-left corner is the Museum Shop, and straight ahead opens the sunlit Sculpture Atrium.

If you need to leave a coat or umbrella before looking around, turn right immediately inside the Grand Foyer. The Cloakroom & Lockers occupy the bottom-right space, right beside the entrance doors.

Now, return to the Sculpture Atrium and walk into the West Wing on your left. Directly above the Museum Shop in the middle-left room is the Landscape Painting Hall, famous for its nineteenth-century mountain scenes. Continue straight north into the top-left corner, and you''ll enter the Ceramic & Pottery Studio, where our live demonstrations are held.

Stepping back to the middle of the building, directly north of the Sculpture Atrium in the very center sits the Modern Photography Room, which has dimmed lighting to protect vintage prints. Directly behind it at the top-center of the plan is the Central Asian Textiles Gallery.

Finally, cross over to the East Wing on your right. In the middle-right room, directly opposite the Landscape Painting Hall, is the Student Exhibition Space, showcasing final-year degree projects. And if you continue up into the top-right corner, you''ll find the Quiet Sketching Lounge, where stools and drawing boards are provided free for anyone wishing to draw.', NULL, 'Where is the Cloakroom & Lockers area located?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning right immediately inside the Grand Foyer leads to the bottom-right space, Zone G.', 'medium', 'ml-l-05-p4', 'University Art Gallery Main Wing Floor Plan', '{"title":"University Art Gallery — Main Wing Floor Plan","entrance":"Grand Foyer Entrance (Bottom Center)","landmarks":["Information & Ticket Desk (just inside Grand Foyer)","Sculpture Atrium (center-bottom)","Museum Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner gallery beyond the West Wing"},{"label":"B","position":"top-center","hint":"North gallery directly behind the center hall"},{"label":"C","position":"top-right","hint":"North-east corner room"},{"label":"D","position":"middle-left","hint":"West Wing, directly above the Museum Shop"},{"label":"E","position":"center","hint":"Central hall north of the Sculpture Atrium"},{"label":"F","position":"middle-right","hint":"East Wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Grand Foyer Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000a0'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Art Gallery! Let''s trace the layout of our Main Wing on your floor plan so you can find every collection easily.

You enter through the Grand Foyer at the bottom center, where the Information and Ticket Desk faces you. To your left in the bottom-left corner is the Museum Shop, and straight ahead opens the sunlit Sculpture Atrium.

If you need to leave a coat or umbrella before looking around, turn right immediately inside the Grand Foyer. The Cloakroom & Lockers occupy the bottom-right space, right beside the entrance doors.

Now, return to the Sculpture Atrium and walk into the West Wing on your left. Directly above the Museum Shop in the middle-left room is the Landscape Painting Hall, famous for its nineteenth-century mountain scenes. Continue straight north into the top-left corner, and you''ll enter the Ceramic & Pottery Studio, where our live demonstrations are held.

Stepping back to the middle of the building, directly north of the Sculpture Atrium in the very center sits the Modern Photography Room, which has dimmed lighting to protect vintage prints. Directly behind it at the top-center of the plan is the Central Asian Textiles Gallery.

Finally, cross over to the East Wing on your right. In the middle-right room, directly opposite the Landscape Painting Hall, is the Student Exhibition Space, showcasing final-year degree projects. And if you continue up into the top-right corner, you''ll find the Quiet Sketching Lounge, where stools and drawing boards are provided free for anyone wishing to draw.', NULL, 'Which zone represents the Landscape Painting Hall?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Directly above the Museum Shop in the middle-left room is Zone D.', 'medium', 'ml-l-05-p4', 'University Art Gallery Main Wing Floor Plan', '{"title":"University Art Gallery — Main Wing Floor Plan","entrance":"Grand Foyer Entrance (Bottom Center)","landmarks":["Information & Ticket Desk (just inside Grand Foyer)","Sculpture Atrium (center-bottom)","Museum Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner gallery beyond the West Wing"},{"label":"B","position":"top-center","hint":"North gallery directly behind the center hall"},{"label":"C","position":"top-right","hint":"North-east corner room"},{"label":"D","position":"middle-left","hint":"West Wing, directly above the Museum Shop"},{"label":"E","position":"center","hint":"Central hall north of the Sculpture Atrium"},{"label":"F","position":"middle-right","hint":"East Wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Grand Foyer Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000a1'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Art Gallery! Let''s trace the layout of our Main Wing on your floor plan so you can find every collection easily.

You enter through the Grand Foyer at the bottom center, where the Information and Ticket Desk faces you. To your left in the bottom-left corner is the Museum Shop, and straight ahead opens the sunlit Sculpture Atrium.

If you need to leave a coat or umbrella before looking around, turn right immediately inside the Grand Foyer. The Cloakroom & Lockers occupy the bottom-right space, right beside the entrance doors.

Now, return to the Sculpture Atrium and walk into the West Wing on your left. Directly above the Museum Shop in the middle-left room is the Landscape Painting Hall, famous for its nineteenth-century mountain scenes. Continue straight north into the top-left corner, and you''ll enter the Ceramic & Pottery Studio, where our live demonstrations are held.

Stepping back to the middle of the building, directly north of the Sculpture Atrium in the very center sits the Modern Photography Room, which has dimmed lighting to protect vintage prints. Directly behind it at the top-center of the plan is the Central Asian Textiles Gallery.

Finally, cross over to the East Wing on your right. In the middle-right room, directly opposite the Landscape Painting Hall, is the Student Exhibition Space, showcasing final-year degree projects. And if you continue up into the top-right corner, you''ll find the Quiet Sketching Lounge, where stools and drawing boards are provided free for anyone wishing to draw.', NULL, 'Where is the Ceramic & Pottery Studio situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing straight north from the Landscape Painting Hall into the top-left corner leads to Zone A.', 'medium', 'ml-l-05-p4', 'University Art Gallery Main Wing Floor Plan', '{"title":"University Art Gallery — Main Wing Floor Plan","entrance":"Grand Foyer Entrance (Bottom Center)","landmarks":["Information & Ticket Desk (just inside Grand Foyer)","Sculpture Atrium (center-bottom)","Museum Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner gallery beyond the West Wing"},{"label":"B","position":"top-center","hint":"North gallery directly behind the center hall"},{"label":"C","position":"top-right","hint":"North-east corner room"},{"label":"D","position":"middle-left","hint":"West Wing, directly above the Museum Shop"},{"label":"E","position":"center","hint":"Central hall north of the Sculpture Atrium"},{"label":"F","position":"middle-right","hint":"East Wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Grand Foyer Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000a2'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Art Gallery! Let''s trace the layout of our Main Wing on your floor plan so you can find every collection easily.

You enter through the Grand Foyer at the bottom center, where the Information and Ticket Desk faces you. To your left in the bottom-left corner is the Museum Shop, and straight ahead opens the sunlit Sculpture Atrium.

If you need to leave a coat or umbrella before looking around, turn right immediately inside the Grand Foyer. The Cloakroom & Lockers occupy the bottom-right space, right beside the entrance doors.

Now, return to the Sculpture Atrium and walk into the West Wing on your left. Directly above the Museum Shop in the middle-left room is the Landscape Painting Hall, famous for its nineteenth-century mountain scenes. Continue straight north into the top-left corner, and you''ll enter the Ceramic & Pottery Studio, where our live demonstrations are held.

Stepping back to the middle of the building, directly north of the Sculpture Atrium in the very center sits the Modern Photography Room, which has dimmed lighting to protect vintage prints. Directly behind it at the top-center of the plan is the Central Asian Textiles Gallery.

Finally, cross over to the East Wing on your right. In the middle-right room, directly opposite the Landscape Painting Hall, is the Student Exhibition Space, showcasing final-year degree projects. And if you continue up into the top-right corner, you''ll find the Quiet Sketching Lounge, where stools and drawing boards are provided free for anyone wishing to draw.', NULL, 'Which zone is the Central Asian Textiles Gallery?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the central Modern Photography Room (E) at the top-center is Zone B.', 'medium', 'ml-l-05-p4', 'University Art Gallery Main Wing Floor Plan', '{"title":"University Art Gallery — Main Wing Floor Plan","entrance":"Grand Foyer Entrance (Bottom Center)","landmarks":["Information & Ticket Desk (just inside Grand Foyer)","Sculpture Atrium (center-bottom)","Museum Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner gallery beyond the West Wing"},{"label":"B","position":"top-center","hint":"North gallery directly behind the center hall"},{"label":"C","position":"top-right","hint":"North-east corner room"},{"label":"D","position":"middle-left","hint":"West Wing, directly above the Museum Shop"},{"label":"E","position":"center","hint":"Central hall north of the Sculpture Atrium"},{"label":"F","position":"middle-right","hint":"East Wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Grand Foyer Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000a3'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the University Art Gallery! Let''s trace the layout of our Main Wing on your floor plan so you can find every collection easily.

You enter through the Grand Foyer at the bottom center, where the Information and Ticket Desk faces you. To your left in the bottom-left corner is the Museum Shop, and straight ahead opens the sunlit Sculpture Atrium.

If you need to leave a coat or umbrella before looking around, turn right immediately inside the Grand Foyer. The Cloakroom & Lockers occupy the bottom-right space, right beside the entrance doors.

Now, return to the Sculpture Atrium and walk into the West Wing on your left. Directly above the Museum Shop in the middle-left room is the Landscape Painting Hall, famous for its nineteenth-century mountain scenes. Continue straight north into the top-left corner, and you''ll enter the Ceramic & Pottery Studio, where our live demonstrations are held.

Stepping back to the middle of the building, directly north of the Sculpture Atrium in the very center sits the Modern Photography Room, which has dimmed lighting to protect vintage prints. Directly behind it at the top-center of the plan is the Central Asian Textiles Gallery.

Finally, cross over to the East Wing on your right. In the middle-right room, directly opposite the Landscape Painting Hall, is the Student Exhibition Space, showcasing final-year degree projects. And if you continue up into the top-right corner, you''ll find the Quiet Sketching Lounge, where stools and drawing boards are provided free for anyone wishing to draw.', NULL, 'Where can visitors find the Student Exhibition Space?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right room of the East Wing, opposite Zone D, is Zone F.', 'medium', 'ml-l-05-p4', 'University Art Gallery Main Wing Floor Plan', '{"title":"University Art Gallery — Main Wing Floor Plan","entrance":"Grand Foyer Entrance (Bottom Center)","landmarks":["Information & Ticket Desk (just inside Grand Foyer)","Sculpture Atrium (center-bottom)","Museum Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner gallery beyond the West Wing"},{"label":"B","position":"top-center","hint":"North gallery directly behind the center hall"},{"label":"C","position":"top-right","hint":"North-east corner room"},{"label":"D","position":"middle-left","hint":"West Wing, directly above the Museum Shop"},{"label":"E","position":"center","hint":"Central hall north of the Sculpture Atrium"},{"label":"F","position":"middle-right","hint":"East Wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Grand Foyer Entrance"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000a4'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Have you seen the visitor feedback cards from our contemporary sculpture show, Samira?
Samira: Yes—people love the metalwork pieces, though nearly half the comments say the wall labels are hard to follow. Several visitors thought the technical terms sounded like they were written for art-history professors rather than undergraduates.
Curator: Fair point. We shouldn''t dumb down the concepts, of course, but we can rewrite the labels in plain language and add a short "look closer" question on each card to spark curiosity.
Samira: That''s a great balance—accessible without losing depth, and it should help first-time visitors feel much more confident engaging with contemporary sculpture throughout the gallery.

Extract 2
Advisor: Come in, Jasur. How are you finding your first three weeks in the architecture department?
Jasur: I''m enjoying the design studio, honestly, though I''m falling behind on the structural maths module. In high school I didn''t cover calculus in much detail, and the lectures move really fast.
Advisor: You''re definitely not the only one. Rather than struggling alone until midterms, I''d recommend booking two weekly drop-in sessions at the Maths Support Hub in Building B. The postgraduate tutors there specialize in bridging that exact gap.
Jasur: I didn''t know that existed—I''ll sign up this afternoon before my evening studio critique, and hopefully a couple of my classmates can join as well.

Extract 3
Director: Before we finalize the gallery''s spring loan request, we need to check the insurance conditions for the antique silk tapestries.
Assistant: The lender''s conservation team inspected our East Wing last week. They''re happy with our security cameras and humidity controls, yet they flagged the tall windows facing the courtyard—even with blinds, afternoon ultraviolet light could fade the dyes.
Director: Can we install UV-filtering film on the glass before March?
Assistant: Yes, a specialist glazier quoted two days'' work, which satisfies their condition completely, and the film is virtually invisible so natural gallery colours remain unchanged.', NULL, 'Extract 1: What criticism did visitors make about the sculpture exhibition?', '["The lighting in the gallery was too dim.","The wall labels used overly academic language.","There were too few metalwork sculptures.","The exhibition route was poorly signposted."]'::jsonb, 'The wall labels used overly academic language.', 'Samira notes nearly half the comments say the wall labels used technical terms suited to professors.', 'medium', 'ml-l-05-p5', 'Conversations on Curating Exhibitions & Student Support', NULL),
('f1200000-0000-4000-8000-0000000000a5'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Have you seen the visitor feedback cards from our contemporary sculpture show, Samira?
Samira: Yes—people love the metalwork pieces, though nearly half the comments say the wall labels are hard to follow. Several visitors thought the technical terms sounded like they were written for art-history professors rather than undergraduates.
Curator: Fair point. We shouldn''t dumb down the concepts, of course, but we can rewrite the labels in plain language and add a short "look closer" question on each card to spark curiosity.
Samira: That''s a great balance—accessible without losing depth, and it should help first-time visitors feel much more confident engaging with contemporary sculpture throughout the gallery.

Extract 2
Advisor: Come in, Jasur. How are you finding your first three weeks in the architecture department?
Jasur: I''m enjoying the design studio, honestly, though I''m falling behind on the structural maths module. In high school I didn''t cover calculus in much detail, and the lectures move really fast.
Advisor: You''re definitely not the only one. Rather than struggling alone until midterms, I''d recommend booking two weekly drop-in sessions at the Maths Support Hub in Building B. The postgraduate tutors there specialize in bridging that exact gap.
Jasur: I didn''t know that existed—I''ll sign up this afternoon before my evening studio critique, and hopefully a couple of my classmates can join as well.

Extract 3
Director: Before we finalize the gallery''s spring loan request, we need to check the insurance conditions for the antique silk tapestries.
Assistant: The lender''s conservation team inspected our East Wing last week. They''re happy with our security cameras and humidity controls, yet they flagged the tall windows facing the courtyard—even with blinds, afternoon ultraviolet light could fade the dyes.
Director: Can we install UV-filtering film on the glass before March?
Assistant: Yes, a specialist glazier quoted two days'' work, which satisfies their condition completely, and the film is virtually invisible so natural gallery colours remain unchanged.', NULL, 'Extract 1: How do the speakers decide to improve the labels?', '["Replace all text with audio QR codes","Use clearer wording and add a reflective prompt","Shorten each label to a single sentence","Ask undergraduate students to write them"]'::jsonb, 'Use clearer wording and add a reflective prompt', 'The curator suggests plain language plus a short ''look closer'' question on each card.', 'medium', 'ml-l-05-p5', 'Conversations on Curating Exhibitions & Student Support', NULL),
('f1200000-0000-4000-8000-0000000000a6'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Have you seen the visitor feedback cards from our contemporary sculpture show, Samira?
Samira: Yes—people love the metalwork pieces, though nearly half the comments say the wall labels are hard to follow. Several visitors thought the technical terms sounded like they were written for art-history professors rather than undergraduates.
Curator: Fair point. We shouldn''t dumb down the concepts, of course, but we can rewrite the labels in plain language and add a short "look closer" question on each card to spark curiosity.
Samira: That''s a great balance—accessible without losing depth, and it should help first-time visitors feel much more confident engaging with contemporary sculpture throughout the gallery.

Extract 2
Advisor: Come in, Jasur. How are you finding your first three weeks in the architecture department?
Jasur: I''m enjoying the design studio, honestly, though I''m falling behind on the structural maths module. In high school I didn''t cover calculus in much detail, and the lectures move really fast.
Advisor: You''re definitely not the only one. Rather than struggling alone until midterms, I''d recommend booking two weekly drop-in sessions at the Maths Support Hub in Building B. The postgraduate tutors there specialize in bridging that exact gap.
Jasur: I didn''t know that existed—I''ll sign up this afternoon before my evening studio critique, and hopefully a couple of my classmates can join as well.

Extract 3
Director: Before we finalize the gallery''s spring loan request, we need to check the insurance conditions for the antique silk tapestries.
Assistant: The lender''s conservation team inspected our East Wing last week. They''re happy with our security cameras and humidity controls, yet they flagged the tall windows facing the courtyard—even with blinds, afternoon ultraviolet light could fade the dyes.
Director: Can we install UV-filtering film on the glass before March?
Assistant: Yes, a specialist glazier quoted two days'' work, which satisfies their condition completely, and the film is virtually invisible so natural gallery colours remain unchanged.', NULL, 'Extract 2: Why is Jasur struggling with the structural maths module?', '["He missed the first two weeks of lectures.","He lacks a strong background in calculus.","The studio timetable clashes with his maths class.","The recommended textbook is out of print."]'::jsonb, 'He lacks a strong background in calculus.', 'Jasur explains he did not cover calculus in much detail in high school.', 'medium', 'ml-l-05-p5', 'Conversations on Curating Exhibitions & Student Support', NULL),
('f1200000-0000-4000-8000-0000000000a7'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Have you seen the visitor feedback cards from our contemporary sculpture show, Samira?
Samira: Yes—people love the metalwork pieces, though nearly half the comments say the wall labels are hard to follow. Several visitors thought the technical terms sounded like they were written for art-history professors rather than undergraduates.
Curator: Fair point. We shouldn''t dumb down the concepts, of course, but we can rewrite the labels in plain language and add a short "look closer" question on each card to spark curiosity.
Samira: That''s a great balance—accessible without losing depth, and it should help first-time visitors feel much more confident engaging with contemporary sculpture throughout the gallery.

Extract 2
Advisor: Come in, Jasur. How are you finding your first three weeks in the architecture department?
Jasur: I''m enjoying the design studio, honestly, though I''m falling behind on the structural maths module. In high school I didn''t cover calculus in much detail, and the lectures move really fast.
Advisor: You''re definitely not the only one. Rather than struggling alone until midterms, I''d recommend booking two weekly drop-in sessions at the Maths Support Hub in Building B. The postgraduate tutors there specialize in bridging that exact gap.
Jasur: I didn''t know that existed—I''ll sign up this afternoon before my evening studio critique, and hopefully a couple of my classmates can join as well.

Extract 3
Director: Before we finalize the gallery''s spring loan request, we need to check the insurance conditions for the antique silk tapestries.
Assistant: The lender''s conservation team inspected our East Wing last week. They''re happy with our security cameras and humidity controls, yet they flagged the tall windows facing the courtyard—even with blinds, afternoon ultraviolet light could fade the dyes.
Director: Can we install UV-filtering film on the glass before March?
Assistant: Yes, a specialist glazier quoted two days'' work, which satisfies their condition completely, and the film is virtually invisible so natural gallery colours remain unchanged.', NULL, 'Extract 2: What does the advisor suggest Jasur do?', '["Switch to an easier elective module","Form a study group with studio classmates","Attend weekly sessions at the Maths Support Hub","Ask the lecturer to slow down the pace"]'::jsonb, 'Attend weekly sessions at the Maths Support Hub', 'The advisor recommends booking two weekly drop-in sessions at the Maths Support Hub in Building B.', 'medium', 'ml-l-05-p5', 'Conversations on Curating Exhibitions & Student Support', NULL),
('f1200000-0000-4000-8000-0000000000a8'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Have you seen the visitor feedback cards from our contemporary sculpture show, Samira?
Samira: Yes—people love the metalwork pieces, though nearly half the comments say the wall labels are hard to follow. Several visitors thought the technical terms sounded like they were written for art-history professors rather than undergraduates.
Curator: Fair point. We shouldn''t dumb down the concepts, of course, but we can rewrite the labels in plain language and add a short "look closer" question on each card to spark curiosity.
Samira: That''s a great balance—accessible without losing depth, and it should help first-time visitors feel much more confident engaging with contemporary sculpture throughout the gallery.

Extract 2
Advisor: Come in, Jasur. How are you finding your first three weeks in the architecture department?
Jasur: I''m enjoying the design studio, honestly, though I''m falling behind on the structural maths module. In high school I didn''t cover calculus in much detail, and the lectures move really fast.
Advisor: You''re definitely not the only one. Rather than struggling alone until midterms, I''d recommend booking two weekly drop-in sessions at the Maths Support Hub in Building B. The postgraduate tutors there specialize in bridging that exact gap.
Jasur: I didn''t know that existed—I''ll sign up this afternoon before my evening studio critique, and hopefully a couple of my classmates can join as well.

Extract 3
Director: Before we finalize the gallery''s spring loan request, we need to check the insurance conditions for the antique silk tapestries.
Assistant: The lender''s conservation team inspected our East Wing last week. They''re happy with our security cameras and humidity controls, yet they flagged the tall windows facing the courtyard—even with blinds, afternoon ultraviolet light could fade the dyes.
Director: Can we install UV-filtering film on the glass before March?
Assistant: Yes, a specialist glazier quoted two days'' work, which satisfies their condition completely, and the film is virtually invisible so natural gallery colours remain unchanged.', NULL, 'Extract 3: What concern did the lender''s conservation team raise about the East Wing?', '["The humidity levels fluctuate too much.","Security cameras have blind spots near the door.","Afternoon sunlight could damage the tapestry dyes.","The display cases are not airtight."]'::jsonb, 'Afternoon sunlight could damage the tapestry dyes.', 'They flagged the tall windows because afternoon ultraviolet light could fade the dyes.', 'medium', 'ml-l-05-p5', 'Conversations on Curating Exhibitions & Student Support', NULL),
('f1200000-0000-4000-8000-0000000000a9'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Have you seen the visitor feedback cards from our contemporary sculpture show, Samira?
Samira: Yes—people love the metalwork pieces, though nearly half the comments say the wall labels are hard to follow. Several visitors thought the technical terms sounded like they were written for art-history professors rather than undergraduates.
Curator: Fair point. We shouldn''t dumb down the concepts, of course, but we can rewrite the labels in plain language and add a short "look closer" question on each card to spark curiosity.
Samira: That''s a great balance—accessible without losing depth, and it should help first-time visitors feel much more confident engaging with contemporary sculpture throughout the gallery.

Extract 2
Advisor: Come in, Jasur. How are you finding your first three weeks in the architecture department?
Jasur: I''m enjoying the design studio, honestly, though I''m falling behind on the structural maths module. In high school I didn''t cover calculus in much detail, and the lectures move really fast.
Advisor: You''re definitely not the only one. Rather than struggling alone until midterms, I''d recommend booking two weekly drop-in sessions at the Maths Support Hub in Building B. The postgraduate tutors there specialize in bridging that exact gap.
Jasur: I didn''t know that existed—I''ll sign up this afternoon before my evening studio critique, and hopefully a couple of my classmates can join as well.

Extract 3
Director: Before we finalize the gallery''s spring loan request, we need to check the insurance conditions for the antique silk tapestries.
Assistant: The lender''s conservation team inspected our East Wing last week. They''re happy with our security cameras and humidity controls, yet they flagged the tall windows facing the courtyard—even with blinds, afternoon ultraviolet light could fade the dyes.
Director: Can we install UV-filtering film on the glass before March?
Assistant: Yes, a specialist glazier quoted two days'' work, which satisfies their condition completely, and the film is virtually invisible so natural gallery colours remain unchanged.', NULL, 'Extract 3: How will the gallery meet the lender''s requirement?', '["By moving the tapestries to a windowless basement","By applying UV-filtering film to the windows","By keeping the courtyard blinds permanently shut","By reducing the exhibition length to two weeks"]'::jsonb, 'By applying UV-filtering film to the windows', 'A specialist glazier will install UV-filtering film on the glass in two days'' work.', 'medium', 'ml-l-05-p5', 'Conversations on Curating Exhibitions & Student Support', NULL),
('f1200000-0000-4000-8000-0000000000aa'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are exploring a distinctive institution that sits at the intersection of research, teaching, and public culture: the university art gallery and campus museum.

Long before public municipal museums existed in many cities, universities assembled teaching collections of paintings, coins, botanical specimens, and ethnographic objects. In the eighteenth and nineteenth centuries, however, these collections were often treated as private cabinets reserved for senior professors and visiting dignitaries. Undergraduate students rarely handled the objects, and local townspeople were seldom invited through the doors.

That model began to shift dramatically in the mid-twentieth century as educators recognized the power of object-based learning. Rather than memorizing dates from a textbook or staring at flat slides on a projector, students in history, chemistry, and design could examine brushstrokes, mineral pigments, and tool marks at close range. Today, a conservation student might analyse a sixteenth-century ceramic glaze under a microscope, while a literature class studies illuminated manuscripts to understand how books were physically produced.

Beyond formal coursework, campus galleries play a vital psychological role during the transition to university life. Orientation surveys consistently show that new students—especially those relocating from rural towns or abroad—experience intense loneliness during their first semester. Unlike noisy cafeterias or competitive sports clubs, an art gallery offers a calm, contemplative environment where visitors can spend time alone without feeling awkward, or strike up low-pressure conversations around a shared artwork.

Equally important is the gallery''s function as a bridge between academia and the wider city. Many residents view university campuses as intimidating gated worlds of jargon and exams. By hosting free weekend workshops, late-night openings, and school tours, campus museums invite neighbours inside, demystifying what happens in lecture halls and laboratories.

Looking ahead, university collections face urgent questions about provenance and digital access. Curators are increasingly publishing high-resolution catalogues online so scholars across the globe can inspect fragile drawings without risking damage during transit. Simultaneously, galleries are collaborating with descendant communities to research where historical artefacts originated, ensuring transparent storytelling and ethical stewardship. Far from being dusty attics of the past, campus museums are becoming dynamic laboratories for empathy, curiosity, and civic dialogue. Whether a first-year engineering student is sketching a bronze vessel for the first time or a retired resident is attending a Sunday afternoon lecture on textile preservation, these shared galleries demonstrate that university knowledge thrives brightest when it remains open, tactile, and deeply connected to the surrounding community.', NULL, 'Historically, university collections were often closed to townspeople and treated as private ______. (ONE WORD ONLY)', NULL, 'cabinets', 'The lecture notes these collections were often treated as private cabinets reserved for professors and dignitaries.', 'hard', 'ml-l-05-p6', 'Lecture: Why Campus Museums Matter in Higher Education', NULL),
('f1200000-0000-4000-8000-0000000000ab'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are exploring a distinctive institution that sits at the intersection of research, teaching, and public culture: the university art gallery and campus museum.

Long before public municipal museums existed in many cities, universities assembled teaching collections of paintings, coins, botanical specimens, and ethnographic objects. In the eighteenth and nineteenth centuries, however, these collections were often treated as private cabinets reserved for senior professors and visiting dignitaries. Undergraduate students rarely handled the objects, and local townspeople were seldom invited through the doors.

That model began to shift dramatically in the mid-twentieth century as educators recognized the power of object-based learning. Rather than memorizing dates from a textbook or staring at flat slides on a projector, students in history, chemistry, and design could examine brushstrokes, mineral pigments, and tool marks at close range. Today, a conservation student might analyse a sixteenth-century ceramic glaze under a microscope, while a literature class studies illuminated manuscripts to understand how books were physically produced.

Beyond formal coursework, campus galleries play a vital psychological role during the transition to university life. Orientation surveys consistently show that new students—especially those relocating from rural towns or abroad—experience intense loneliness during their first semester. Unlike noisy cafeterias or competitive sports clubs, an art gallery offers a calm, contemplative environment where visitors can spend time alone without feeling awkward, or strike up low-pressure conversations around a shared artwork.

Equally important is the gallery''s function as a bridge between academia and the wider city. Many residents view university campuses as intimidating gated worlds of jargon and exams. By hosting free weekend workshops, late-night openings, and school tours, campus museums invite neighbours inside, demystifying what happens in lecture halls and laboratories.

Looking ahead, university collections face urgent questions about provenance and digital access. Curators are increasingly publishing high-resolution catalogues online so scholars across the globe can inspect fragile drawings without risking damage during transit. Simultaneously, galleries are collaborating with descendant communities to research where historical artefacts originated, ensuring transparent storytelling and ethical stewardship. Far from being dusty attics of the past, campus museums are becoming dynamic laboratories for empathy, curiosity, and civic dialogue. Whether a first-year engineering student is sketching a bronze vessel for the first time or a retired resident is attending a Sunday afternoon lecture on textile preservation, these shared galleries demonstrate that university knowledge thrives brightest when it remains open, tactile, and deeply connected to the surrounding community.', NULL, 'Object-based learning lets chemistry and art students inspect mineral ______ up close. (ONE WORD ONLY)', NULL, 'pigments', 'Students could examine brushstrokes, mineral pigments, and tool marks at close range.', 'hard', 'ml-l-05-p6', 'Lecture: Why Campus Museums Matter in Higher Education', NULL),
('f1200000-0000-4000-8000-0000000000ac'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are exploring a distinctive institution that sits at the intersection of research, teaching, and public culture: the university art gallery and campus museum.

Long before public municipal museums existed in many cities, universities assembled teaching collections of paintings, coins, botanical specimens, and ethnographic objects. In the eighteenth and nineteenth centuries, however, these collections were often treated as private cabinets reserved for senior professors and visiting dignitaries. Undergraduate students rarely handled the objects, and local townspeople were seldom invited through the doors.

That model began to shift dramatically in the mid-twentieth century as educators recognized the power of object-based learning. Rather than memorizing dates from a textbook or staring at flat slides on a projector, students in history, chemistry, and design could examine brushstrokes, mineral pigments, and tool marks at close range. Today, a conservation student might analyse a sixteenth-century ceramic glaze under a microscope, while a literature class studies illuminated manuscripts to understand how books were physically produced.

Beyond formal coursework, campus galleries play a vital psychological role during the transition to university life. Orientation surveys consistently show that new students—especially those relocating from rural towns or abroad—experience intense loneliness during their first semester. Unlike noisy cafeterias or competitive sports clubs, an art gallery offers a calm, contemplative environment where visitors can spend time alone without feeling awkward, or strike up low-pressure conversations around a shared artwork.

Equally important is the gallery''s function as a bridge between academia and the wider city. Many residents view university campuses as intimidating gated worlds of jargon and exams. By hosting free weekend workshops, late-night openings, and school tours, campus museums invite neighbours inside, demystifying what happens in lecture halls and laboratories.

Looking ahead, university collections face urgent questions about provenance and digital access. Curators are increasingly publishing high-resolution catalogues online so scholars across the globe can inspect fragile drawings without risking damage during transit. Simultaneously, galleries are collaborating with descendant communities to research where historical artefacts originated, ensuring transparent storytelling and ethical stewardship. Far from being dusty attics of the past, campus museums are becoming dynamic laboratories for empathy, curiosity, and civic dialogue. Whether a first-year engineering student is sketching a bronze vessel for the first time or a retired resident is attending a Sunday afternoon lecture on textile preservation, these shared galleries demonstrate that university knowledge thrives brightest when it remains open, tactile, and deeply connected to the surrounding community.', NULL, 'Surveys reveal that many first-semester students relocating from afar struggle with ______. (ONE WORD ONLY)', NULL, 'loneliness', 'Orientation surveys show new students experience intense loneliness during their first semester.', 'hard', 'ml-l-05-p6', 'Lecture: Why Campus Museums Matter in Higher Education', NULL),
('f1200000-0000-4000-8000-0000000000ad'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are exploring a distinctive institution that sits at the intersection of research, teaching, and public culture: the university art gallery and campus museum.

Long before public municipal museums existed in many cities, universities assembled teaching collections of paintings, coins, botanical specimens, and ethnographic objects. In the eighteenth and nineteenth centuries, however, these collections were often treated as private cabinets reserved for senior professors and visiting dignitaries. Undergraduate students rarely handled the objects, and local townspeople were seldom invited through the doors.

That model began to shift dramatically in the mid-twentieth century as educators recognized the power of object-based learning. Rather than memorizing dates from a textbook or staring at flat slides on a projector, students in history, chemistry, and design could examine brushstrokes, mineral pigments, and tool marks at close range. Today, a conservation student might analyse a sixteenth-century ceramic glaze under a microscope, while a literature class studies illuminated manuscripts to understand how books were physically produced.

Beyond formal coursework, campus galleries play a vital psychological role during the transition to university life. Orientation surveys consistently show that new students—especially those relocating from rural towns or abroad—experience intense loneliness during their first semester. Unlike noisy cafeterias or competitive sports clubs, an art gallery offers a calm, contemplative environment where visitors can spend time alone without feeling awkward, or strike up low-pressure conversations around a shared artwork.

Equally important is the gallery''s function as a bridge between academia and the wider city. Many residents view university campuses as intimidating gated worlds of jargon and exams. By hosting free weekend workshops, late-night openings, and school tours, campus museums invite neighbours inside, demystifying what happens in lecture halls and laboratories.

Looking ahead, university collections face urgent questions about provenance and digital access. Curators are increasingly publishing high-resolution catalogues online so scholars across the globe can inspect fragile drawings without risking damage during transit. Simultaneously, galleries are collaborating with descendant communities to research where historical artefacts originated, ensuring transparent storytelling and ethical stewardship. Far from being dusty attics of the past, campus museums are becoming dynamic laboratories for empathy, curiosity, and civic dialogue. Whether a first-year engineering student is sketching a bronze vessel for the first time or a retired resident is attending a Sunday afternoon lecture on textile preservation, these shared galleries demonstrate that university knowledge thrives brightest when it remains open, tactile, and deeply connected to the surrounding community.', NULL, 'Campus museums help break down barriers between academia and local ______ by offering free events. (ONE WORD ONLY)', NULL, 'neighbours', 'By hosting free workshops and openings, campus museums invite neighbours inside.', 'hard', 'ml-l-05-p6', 'Lecture: Why Campus Museums Matter in Higher Education', NULL),
('f1200000-0000-4000-8000-0000000000ae'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are exploring a distinctive institution that sits at the intersection of research, teaching, and public culture: the university art gallery and campus museum.

Long before public municipal museums existed in many cities, universities assembled teaching collections of paintings, coins, botanical specimens, and ethnographic objects. In the eighteenth and nineteenth centuries, however, these collections were often treated as private cabinets reserved for senior professors and visiting dignitaries. Undergraduate students rarely handled the objects, and local townspeople were seldom invited through the doors.

That model began to shift dramatically in the mid-twentieth century as educators recognized the power of object-based learning. Rather than memorizing dates from a textbook or staring at flat slides on a projector, students in history, chemistry, and design could examine brushstrokes, mineral pigments, and tool marks at close range. Today, a conservation student might analyse a sixteenth-century ceramic glaze under a microscope, while a literature class studies illuminated manuscripts to understand how books were physically produced.

Beyond formal coursework, campus galleries play a vital psychological role during the transition to university life. Orientation surveys consistently show that new students—especially those relocating from rural towns or abroad—experience intense loneliness during their first semester. Unlike noisy cafeterias or competitive sports clubs, an art gallery offers a calm, contemplative environment where visitors can spend time alone without feeling awkward, or strike up low-pressure conversations around a shared artwork.

Equally important is the gallery''s function as a bridge between academia and the wider city. Many residents view university campuses as intimidating gated worlds of jargon and exams. By hosting free weekend workshops, late-night openings, and school tours, campus museums invite neighbours inside, demystifying what happens in lecture halls and laboratories.

Looking ahead, university collections face urgent questions about provenance and digital access. Curators are increasingly publishing high-resolution catalogues online so scholars across the globe can inspect fragile drawings without risking damage during transit. Simultaneously, galleries are collaborating with descendant communities to research where historical artefacts originated, ensuring transparent storytelling and ethical stewardship. Far from being dusty attics of the past, campus museums are becoming dynamic laboratories for empathy, curiosity, and civic dialogue. Whether a first-year engineering student is sketching a bronze vessel for the first time or a retired resident is attending a Sunday afternoon lecture on textile preservation, these shared galleries demonstrate that university knowledge thrives brightest when it remains open, tactile, and deeply connected to the surrounding community.', NULL, 'Publishing digital catalogues protects fragile drawings from damage during ______. (ONE WORD ONLY)', NULL, 'transit', 'Scholars can inspect fragile drawings online without risking damage during transit.', 'hard', 'ml-l-05-p6', 'Lecture: Why Campus Museums Matter in Higher Education', NULL),
('f1200000-0000-4000-8000-0000000000af'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, everyone. Today we are exploring a distinctive institution that sits at the intersection of research, teaching, and public culture: the university art gallery and campus museum.

Long before public municipal museums existed in many cities, universities assembled teaching collections of paintings, coins, botanical specimens, and ethnographic objects. In the eighteenth and nineteenth centuries, however, these collections were often treated as private cabinets reserved for senior professors and visiting dignitaries. Undergraduate students rarely handled the objects, and local townspeople were seldom invited through the doors.

That model began to shift dramatically in the mid-twentieth century as educators recognized the power of object-based learning. Rather than memorizing dates from a textbook or staring at flat slides on a projector, students in history, chemistry, and design could examine brushstrokes, mineral pigments, and tool marks at close range. Today, a conservation student might analyse a sixteenth-century ceramic glaze under a microscope, while a literature class studies illuminated manuscripts to understand how books were physically produced.

Beyond formal coursework, campus galleries play a vital psychological role during the transition to university life. Orientation surveys consistently show that new students—especially those relocating from rural towns or abroad—experience intense loneliness during their first semester. Unlike noisy cafeterias or competitive sports clubs, an art gallery offers a calm, contemplative environment where visitors can spend time alone without feeling awkward, or strike up low-pressure conversations around a shared artwork.

Equally important is the gallery''s function as a bridge between academia and the wider city. Many residents view university campuses as intimidating gated worlds of jargon and exams. By hosting free weekend workshops, late-night openings, and school tours, campus museums invite neighbours inside, demystifying what happens in lecture halls and laboratories.

Looking ahead, university collections face urgent questions about provenance and digital access. Curators are increasingly publishing high-resolution catalogues online so scholars across the globe can inspect fragile drawings without risking damage during transit. Simultaneously, galleries are collaborating with descendant communities to research where historical artefacts originated, ensuring transparent storytelling and ethical stewardship. Far from being dusty attics of the past, campus museums are becoming dynamic laboratories for empathy, curiosity, and civic dialogue. Whether a first-year engineering student is sketching a bronze vessel for the first time or a retired resident is attending a Sunday afternoon lecture on textile preservation, these shared galleries demonstrate that university knowledge thrives brightest when it remains open, tactile, and deeply connected to the surrounding community.', NULL, 'Galleries work with communities to investigate artefact ______ and ensure ethical stewardship. (ONE WORD ONLY)', NULL, 'provenance', 'University collections face urgent questions about provenance and digital access.', 'hard', 'ml-l-05-p6', 'Lecture: Why Campus Museums Matter in Higher Education', NULL)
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
