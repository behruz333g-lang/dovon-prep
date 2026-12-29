-- Multilevel Listening Paper 3 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-000000000047'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hello, can I take photos inside the Silk Road textile gallery?
Attendant: You''re welcome to use your phone without flash, sir. Tripods and camera flashes aren''t allowed because bright light fades the natural dyes on the older robes.

Extract 2
Student: Excuse me, is Professor Alimov''s office hours session still in Room 204?
Secretary: He moved to Room 312 on the third floor this semester. Actually, he''s in a faculty meeting until three, so you can leave your essay in the tray outside 312 or come back at three-fifteen.

Extract 3
Announcement: Visitors to the Regional History Museum, please note that the rooftop terrace café will close early at four o''clock today for a private university reception. The ground-floor espresso bar remains open until six as normal.

Extract 4
Man: Hi, I''m looking for the campus bookshop. Is it inside the library building?
Woman: Not anymore—they relocated it last autumn to the ground floor of the Student Union, right next to the pharmacy. Just cross the main quad and turn left at the clock tower.

Extract 5
Girl: Did you enjoy the pottery workshop at the museum?
Boy: It was fun, though my clay bowl cracked slightly in the kiln. The instructor said it''s still fine for holding keys or coins, just not hot soup! I''m glad I didn''t try to make a teapot.

Extract 6
Receptionist: Regional History Museum, how may I direct your call?
Caller: Hi, I''m bringing a school group of twenty-five students next Thursday. Do we need to book the audio guides in advance?
Receptionist: For groups over fifteen, yes, please reserve them at least forty-eight hours ahead so we can charge enough headsets.

Extract 7
Man: Excuse me, I think I dropped my museum ticket somewhere in the courtyard, and I need it to re-enter the coin exhibition.
Guard: No problem—if you paid by card at the desk, just show the cashier your confirmation email or the last four digits of your card and they''ll print a replacement.

Extract 8
Woman: Are you taking the campus shuttle bus back to the dorms?
Man: I missed the five-thirty one by two minutes. The next shuttle isn''t until six-fifteen, so I''m going to walk through the park—it only takes twenty minutes anyway.', NULL, 'Extract 1: Under what condition may the visitor take photos in the textile gallery?', '["Only with a museum pass","Without using a flash or tripod","Only of the modern displays","After paying a photography fee"]'::jsonb, 'Without using a flash or tripod', 'The attendant allows phone photos without flash, as flash and tripods are prohibited.', 'easy', 'ml-l-03-p1', 'Everyday Situations at the Regional History Museum & Campus', NULL),
('f1200000-0000-4000-8000-000000000048'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hello, can I take photos inside the Silk Road textile gallery?
Attendant: You''re welcome to use your phone without flash, sir. Tripods and camera flashes aren''t allowed because bright light fades the natural dyes on the older robes.

Extract 2
Student: Excuse me, is Professor Alimov''s office hours session still in Room 204?
Secretary: He moved to Room 312 on the third floor this semester. Actually, he''s in a faculty meeting until three, so you can leave your essay in the tray outside 312 or come back at three-fifteen.

Extract 3
Announcement: Visitors to the Regional History Museum, please note that the rooftop terrace café will close early at four o''clock today for a private university reception. The ground-floor espresso bar remains open until six as normal.

Extract 4
Man: Hi, I''m looking for the campus bookshop. Is it inside the library building?
Woman: Not anymore—they relocated it last autumn to the ground floor of the Student Union, right next to the pharmacy. Just cross the main quad and turn left at the clock tower.

Extract 5
Girl: Did you enjoy the pottery workshop at the museum?
Boy: It was fun, though my clay bowl cracked slightly in the kiln. The instructor said it''s still fine for holding keys or coins, just not hot soup! I''m glad I didn''t try to make a teapot.

Extract 6
Receptionist: Regional History Museum, how may I direct your call?
Caller: Hi, I''m bringing a school group of twenty-five students next Thursday. Do we need to book the audio guides in advance?
Receptionist: For groups over fifteen, yes, please reserve them at least forty-eight hours ahead so we can charge enough headsets.

Extract 7
Man: Excuse me, I think I dropped my museum ticket somewhere in the courtyard, and I need it to re-enter the coin exhibition.
Guard: No problem—if you paid by card at the desk, just show the cashier your confirmation email or the last four digits of your card and they''ll print a replacement.

Extract 8
Woman: Are you taking the campus shuttle bus back to the dorms?
Man: I missed the five-thirty one by two minutes. The next shuttle isn''t until six-fifteen, so I''m going to walk through the park—it only takes twenty minutes anyway.', NULL, 'Extract 2: When can the student speak to Professor Alimov in person?', '["Right now in Room 204","At 3:00 p.m. in the faculty lounge","At 3:15 p.m. in Room 312","Tomorrow morning"]'::jsonb, 'At 3:15 p.m. in Room 312', 'His office is now Room 312, and he is in a meeting until 3:00, so the student can return at 3:15.', 'easy', 'ml-l-03-p1', 'Everyday Situations at the Regional History Museum & Campus', NULL),
('f1200000-0000-4000-8000-000000000049'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hello, can I take photos inside the Silk Road textile gallery?
Attendant: You''re welcome to use your phone without flash, sir. Tripods and camera flashes aren''t allowed because bright light fades the natural dyes on the older robes.

Extract 2
Student: Excuse me, is Professor Alimov''s office hours session still in Room 204?
Secretary: He moved to Room 312 on the third floor this semester. Actually, he''s in a faculty meeting until three, so you can leave your essay in the tray outside 312 or come back at three-fifteen.

Extract 3
Announcement: Visitors to the Regional History Museum, please note that the rooftop terrace café will close early at four o''clock today for a private university reception. The ground-floor espresso bar remains open until six as normal.

Extract 4
Man: Hi, I''m looking for the campus bookshop. Is it inside the library building?
Woman: Not anymore—they relocated it last autumn to the ground floor of the Student Union, right next to the pharmacy. Just cross the main quad and turn left at the clock tower.

Extract 5
Girl: Did you enjoy the pottery workshop at the museum?
Boy: It was fun, though my clay bowl cracked slightly in the kiln. The instructor said it''s still fine for holding keys or coins, just not hot soup! I''m glad I didn''t try to make a teapot.

Extract 6
Receptionist: Regional History Museum, how may I direct your call?
Caller: Hi, I''m bringing a school group of twenty-five students next Thursday. Do we need to book the audio guides in advance?
Receptionist: For groups over fifteen, yes, please reserve them at least forty-eight hours ahead so we can charge enough headsets.

Extract 7
Man: Excuse me, I think I dropped my museum ticket somewhere in the courtyard, and I need it to re-enter the coin exhibition.
Guard: No problem—if you paid by card at the desk, just show the cashier your confirmation email or the last four digits of your card and they''ll print a replacement.

Extract 8
Woman: Are you taking the campus shuttle bus back to the dorms?
Man: I missed the five-thirty one by two minutes. The next shuttle isn''t until six-fifteen, so I''m going to walk through the park—it only takes twenty minutes anyway.', NULL, 'Extract 3: Why is the rooftop terrace café closing at four o''clock?', '["Staff are cleaning the kitchen.","A private university event is being held there.","The weather forecast predicts rain.","The museum closes early on Wednesdays."]'::jsonb, 'A private university event is being held there.', 'It closes early at four for a private university reception.', 'easy', 'ml-l-03-p1', 'Everyday Situations at the Regional History Museum & Campus', NULL),
('f1200000-0000-4000-8000-00000000004a'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hello, can I take photos inside the Silk Road textile gallery?
Attendant: You''re welcome to use your phone without flash, sir. Tripods and camera flashes aren''t allowed because bright light fades the natural dyes on the older robes.

Extract 2
Student: Excuse me, is Professor Alimov''s office hours session still in Room 204?
Secretary: He moved to Room 312 on the third floor this semester. Actually, he''s in a faculty meeting until three, so you can leave your essay in the tray outside 312 or come back at three-fifteen.

Extract 3
Announcement: Visitors to the Regional History Museum, please note that the rooftop terrace café will close early at four o''clock today for a private university reception. The ground-floor espresso bar remains open until six as normal.

Extract 4
Man: Hi, I''m looking for the campus bookshop. Is it inside the library building?
Woman: Not anymore—they relocated it last autumn to the ground floor of the Student Union, right next to the pharmacy. Just cross the main quad and turn left at the clock tower.

Extract 5
Girl: Did you enjoy the pottery workshop at the museum?
Boy: It was fun, though my clay bowl cracked slightly in the kiln. The instructor said it''s still fine for holding keys or coins, just not hot soup! I''m glad I didn''t try to make a teapot.

Extract 6
Receptionist: Regional History Museum, how may I direct your call?
Caller: Hi, I''m bringing a school group of twenty-five students next Thursday. Do we need to book the audio guides in advance?
Receptionist: For groups over fifteen, yes, please reserve them at least forty-eight hours ahead so we can charge enough headsets.

Extract 7
Man: Excuse me, I think I dropped my museum ticket somewhere in the courtyard, and I need it to re-enter the coin exhibition.
Guard: No problem—if you paid by card at the desk, just show the cashier your confirmation email or the last four digits of your card and they''ll print a replacement.

Extract 8
Woman: Are you taking the campus shuttle bus back to the dorms?
Man: I missed the five-thirty one by two minutes. The next shuttle isn''t until six-fifteen, so I''m going to walk through the park—it only takes twenty minutes anyway.', NULL, 'Extract 4: Where is the campus bookshop located now?', '["Inside the main library","On the top floor of the clock tower","In the Student Union next to the pharmacy","Behind the main quad"]'::jsonb, 'In the Student Union next to the pharmacy', 'It relocated to the ground floor of the Student Union, right next to the pharmacy.', 'easy', 'ml-l-03-p1', 'Everyday Situations at the Regional History Museum & Campus', NULL),
('f1200000-0000-4000-8000-00000000004b'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hello, can I take photos inside the Silk Road textile gallery?
Attendant: You''re welcome to use your phone without flash, sir. Tripods and camera flashes aren''t allowed because bright light fades the natural dyes on the older robes.

Extract 2
Student: Excuse me, is Professor Alimov''s office hours session still in Room 204?
Secretary: He moved to Room 312 on the third floor this semester. Actually, he''s in a faculty meeting until three, so you can leave your essay in the tray outside 312 or come back at three-fifteen.

Extract 3
Announcement: Visitors to the Regional History Museum, please note that the rooftop terrace café will close early at four o''clock today for a private university reception. The ground-floor espresso bar remains open until six as normal.

Extract 4
Man: Hi, I''m looking for the campus bookshop. Is it inside the library building?
Woman: Not anymore—they relocated it last autumn to the ground floor of the Student Union, right next to the pharmacy. Just cross the main quad and turn left at the clock tower.

Extract 5
Girl: Did you enjoy the pottery workshop at the museum?
Boy: It was fun, though my clay bowl cracked slightly in the kiln. The instructor said it''s still fine for holding keys or coins, just not hot soup! I''m glad I didn''t try to make a teapot.

Extract 6
Receptionist: Regional History Museum, how may I direct your call?
Caller: Hi, I''m bringing a school group of twenty-five students next Thursday. Do we need to book the audio guides in advance?
Receptionist: For groups over fifteen, yes, please reserve them at least forty-eight hours ahead so we can charge enough headsets.

Extract 7
Man: Excuse me, I think I dropped my museum ticket somewhere in the courtyard, and I need it to re-enter the coin exhibition.
Guard: No problem—if you paid by card at the desk, just show the cashier your confirmation email or the last four digits of your card and they''ll print a replacement.

Extract 8
Woman: Are you taking the campus shuttle bus back to the dorms?
Man: I missed the five-thirty one by two minutes. The next shuttle isn''t until six-fifteen, so I''m going to walk through the park—it only takes twenty minutes anyway.', NULL, 'Extract 5: What happened to the boy''s clay bowl?', '["He dropped it on the way home.","It developed a small crack during firing.","The instructor kept it for an exhibition.","The glaze turned the wrong colour."]'::jsonb, 'It developed a small crack during firing.', 'The boy says his clay bowl cracked slightly in the kiln, though it can still hold keys or coins.', 'easy', 'ml-l-03-p1', 'Everyday Situations at the Regional History Museum & Campus', NULL),
('f1200000-0000-4000-8000-00000000004c'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hello, can I take photos inside the Silk Road textile gallery?
Attendant: You''re welcome to use your phone without flash, sir. Tripods and camera flashes aren''t allowed because bright light fades the natural dyes on the older robes.

Extract 2
Student: Excuse me, is Professor Alimov''s office hours session still in Room 204?
Secretary: He moved to Room 312 on the third floor this semester. Actually, he''s in a faculty meeting until three, so you can leave your essay in the tray outside 312 or come back at three-fifteen.

Extract 3
Announcement: Visitors to the Regional History Museum, please note that the rooftop terrace café will close early at four o''clock today for a private university reception. The ground-floor espresso bar remains open until six as normal.

Extract 4
Man: Hi, I''m looking for the campus bookshop. Is it inside the library building?
Woman: Not anymore—they relocated it last autumn to the ground floor of the Student Union, right next to the pharmacy. Just cross the main quad and turn left at the clock tower.

Extract 5
Girl: Did you enjoy the pottery workshop at the museum?
Boy: It was fun, though my clay bowl cracked slightly in the kiln. The instructor said it''s still fine for holding keys or coins, just not hot soup! I''m glad I didn''t try to make a teapot.

Extract 6
Receptionist: Regional History Museum, how may I direct your call?
Caller: Hi, I''m bringing a school group of twenty-five students next Thursday. Do we need to book the audio guides in advance?
Receptionist: For groups over fifteen, yes, please reserve them at least forty-eight hours ahead so we can charge enough headsets.

Extract 7
Man: Excuse me, I think I dropped my museum ticket somewhere in the courtyard, and I need it to re-enter the coin exhibition.
Guard: No problem—if you paid by card at the desk, just show the cashier your confirmation email or the last four digits of your card and they''ll print a replacement.

Extract 8
Woman: Are you taking the campus shuttle bus back to the dorms?
Man: I missed the five-thirty one by two minutes. The next shuttle isn''t until six-fifteen, so I''m going to walk through the park—it only takes twenty minutes anyway.', NULL, 'Extract 6: Why must the caller reserve audio guides in advance?', '["The museum only owns twenty headsets.","The school group exceeds fifteen people.","Audio guides are being updated next week.","School groups get a discount only if booked online."]'::jsonb, 'The school group exceeds fifteen people.', 'Groups over fifteen must reserve at least 48 hours ahead so staff can charge enough headsets.', 'easy', 'ml-l-03-p1', 'Everyday Situations at the Regional History Museum & Campus', NULL),
('f1200000-0000-4000-8000-00000000004d'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hello, can I take photos inside the Silk Road textile gallery?
Attendant: You''re welcome to use your phone without flash, sir. Tripods and camera flashes aren''t allowed because bright light fades the natural dyes on the older robes.

Extract 2
Student: Excuse me, is Professor Alimov''s office hours session still in Room 204?
Secretary: He moved to Room 312 on the third floor this semester. Actually, he''s in a faculty meeting until three, so you can leave your essay in the tray outside 312 or come back at three-fifteen.

Extract 3
Announcement: Visitors to the Regional History Museum, please note that the rooftop terrace café will close early at four o''clock today for a private university reception. The ground-floor espresso bar remains open until six as normal.

Extract 4
Man: Hi, I''m looking for the campus bookshop. Is it inside the library building?
Woman: Not anymore—they relocated it last autumn to the ground floor of the Student Union, right next to the pharmacy. Just cross the main quad and turn left at the clock tower.

Extract 5
Girl: Did you enjoy the pottery workshop at the museum?
Boy: It was fun, though my clay bowl cracked slightly in the kiln. The instructor said it''s still fine for holding keys or coins, just not hot soup! I''m glad I didn''t try to make a teapot.

Extract 6
Receptionist: Regional History Museum, how may I direct your call?
Caller: Hi, I''m bringing a school group of twenty-five students next Thursday. Do we need to book the audio guides in advance?
Receptionist: For groups over fifteen, yes, please reserve them at least forty-eight hours ahead so we can charge enough headsets.

Extract 7
Man: Excuse me, I think I dropped my museum ticket somewhere in the courtyard, and I need it to re-enter the coin exhibition.
Guard: No problem—if you paid by card at the desk, just show the cashier your confirmation email or the last four digits of your card and they''ll print a replacement.

Extract 8
Woman: Are you taking the campus shuttle bus back to the dorms?
Man: I missed the five-thirty one by two minutes. The next shuttle isn''t until six-fifteen, so I''m going to walk through the park—it only takes twenty minutes anyway.', NULL, 'Extract 7: How can the man get a replacement museum ticket?', '["By buying a half-price pass","By showing his email or card digits at the desk","By asking the courtyard attendant","By waiting for lost property to open"]'::jsonb, 'By showing his email or card digits at the desk', 'The guard says if he paid by card, showing the confirmation email or last four card digits will get a replacement.', 'easy', 'ml-l-03-p1', 'Everyday Situations at the Regional History Museum & Campus', NULL),
('f1200000-0000-4000-8000-00000000004e'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Hello, can I take photos inside the Silk Road textile gallery?
Attendant: You''re welcome to use your phone without flash, sir. Tripods and camera flashes aren''t allowed because bright light fades the natural dyes on the older robes.

Extract 2
Student: Excuse me, is Professor Alimov''s office hours session still in Room 204?
Secretary: He moved to Room 312 on the third floor this semester. Actually, he''s in a faculty meeting until three, so you can leave your essay in the tray outside 312 or come back at three-fifteen.

Extract 3
Announcement: Visitors to the Regional History Museum, please note that the rooftop terrace café will close early at four o''clock today for a private university reception. The ground-floor espresso bar remains open until six as normal.

Extract 4
Man: Hi, I''m looking for the campus bookshop. Is it inside the library building?
Woman: Not anymore—they relocated it last autumn to the ground floor of the Student Union, right next to the pharmacy. Just cross the main quad and turn left at the clock tower.

Extract 5
Girl: Did you enjoy the pottery workshop at the museum?
Boy: It was fun, though my clay bowl cracked slightly in the kiln. The instructor said it''s still fine for holding keys or coins, just not hot soup! I''m glad I didn''t try to make a teapot.

Extract 6
Receptionist: Regional History Museum, how may I direct your call?
Caller: Hi, I''m bringing a school group of twenty-five students next Thursday. Do we need to book the audio guides in advance?
Receptionist: For groups over fifteen, yes, please reserve them at least forty-eight hours ahead so we can charge enough headsets.

Extract 7
Man: Excuse me, I think I dropped my museum ticket somewhere in the courtyard, and I need it to re-enter the coin exhibition.
Guard: No problem—if you paid by card at the desk, just show the cashier your confirmation email or the last four digits of your card and they''ll print a replacement.

Extract 8
Woman: Are you taking the campus shuttle bus back to the dorms?
Man: I missed the five-thirty one by two minutes. The next shuttle isn''t until six-fifteen, so I''m going to walk through the park—it only takes twenty minutes anyway.', NULL, 'Extract 8: Why does the man decide to walk back to the dorms?', '["The shuttle bus is out of service.","He wants to buy coffee in the park.","Walking is faster than waiting for the next bus.","The 5:30 bus was completely full."]'::jsonb, 'Walking is faster than waiting for the next bus.', 'He missed the 5:30 bus, the next is at 6:15 (45 minutes away), and walking takes only 20 minutes.', 'easy', 'ml-l-03-p1', 'Everyday Situations at the Regional History Museum & Campus', NULL),
('f1200000-0000-4000-8000-00000000004f'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, first-year history students, and welcome to the Regional History Museum, which partners closely with our university department. Before we tour the storage rooms, I''d like to share some practical details about using the archive this term.

First, to request rare manuscripts, you''ll need to activate your archive pass. On the registration form, please enter your student number—not your library barcode, we switched systems in August—so your university ID number is what grants access.

Second, the reading room is open Monday through Friday from nine until six. We used to open on Saturdays as well, but due to budget adjustments, weekend access has been suspended until further notice.

Third, when handling nineteenth-century maps or letters, pens are strictly prohibited. You may bring a laptop and a soft pencil, and you must store coats and umbrellas in the lockers outside. Oh, and please silence your phone, though you are allowed to take reference photos if you turn off the flash.

Fourth, we are hosting a guest lecture series on Central Asian architecture every Wednesday afternoon. The first talk takes place in Lecture Hall Four—sorry, that hall is being painted this week, so we''ve moved it to the Seminar Room on the second floor.

Fifth, students interested in a paid summer internship helping digitize glass-plate negatives should submit a one-page cover letter by the fifteenth of March. Last year the deadline was the end of February, so you have a bit more breathing room this spring.

Finally, if you have questions about citations, our senior archivist, Mrs. Rakhimova, holds drop-in hours every Thursday morning from ten to twelve.', NULL, 'Students must enter their university ______ number to activate an archive pass. (ONE WORD AND/OR A NUMBER)', NULL, 'ID', 'The speaker clarifies: ''your university ID number is what grants access.''', 'easy', 'ml-l-03-p2', 'University Orientation & Museum Archive Briefing', NULL),
('f1200000-0000-4000-8000-000000000050'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, first-year history students, and welcome to the Regional History Museum, which partners closely with our university department. Before we tour the storage rooms, I''d like to share some practical details about using the archive this term.

First, to request rare manuscripts, you''ll need to activate your archive pass. On the registration form, please enter your student number—not your library barcode, we switched systems in August—so your university ID number is what grants access.

Second, the reading room is open Monday through Friday from nine until six. We used to open on Saturdays as well, but due to budget adjustments, weekend access has been suspended until further notice.

Third, when handling nineteenth-century maps or letters, pens are strictly prohibited. You may bring a laptop and a soft pencil, and you must store coats and umbrellas in the lockers outside. Oh, and please silence your phone, though you are allowed to take reference photos if you turn off the flash.

Fourth, we are hosting a guest lecture series on Central Asian architecture every Wednesday afternoon. The first talk takes place in Lecture Hall Four—sorry, that hall is being painted this week, so we''ve moved it to the Seminar Room on the second floor.

Fifth, students interested in a paid summer internship helping digitize glass-plate negatives should submit a one-page cover letter by the fifteenth of March. Last year the deadline was the end of February, so you have a bit more breathing room this spring.

Finally, if you have questions about citations, our senior archivist, Mrs. Rakhimova, holds drop-in hours every Thursday morning from ten to twelve.', NULL, 'The archive reading room is currently closed on ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Saturdays', 'The room is open Monday through Friday; weekend access on Saturdays has been suspended.', 'easy', 'ml-l-03-p2', 'University Orientation & Museum Archive Briefing', NULL),
('f1200000-0000-4000-8000-000000000051'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, first-year history students, and welcome to the Regional History Museum, which partners closely with our university department. Before we tour the storage rooms, I''d like to share some practical details about using the archive this term.

First, to request rare manuscripts, you''ll need to activate your archive pass. On the registration form, please enter your student number—not your library barcode, we switched systems in August—so your university ID number is what grants access.

Second, the reading room is open Monday through Friday from nine until six. We used to open on Saturdays as well, but due to budget adjustments, weekend access has been suspended until further notice.

Third, when handling nineteenth-century maps or letters, pens are strictly prohibited. You may bring a laptop and a soft pencil, and you must store coats and umbrellas in the lockers outside. Oh, and please silence your phone, though you are allowed to take reference photos if you turn off the flash.

Fourth, we are hosting a guest lecture series on Central Asian architecture every Wednesday afternoon. The first talk takes place in Lecture Hall Four—sorry, that hall is being painted this week, so we''ve moved it to the Seminar Room on the second floor.

Fifth, students interested in a paid summer internship helping digitize glass-plate negatives should submit a one-page cover letter by the fifteenth of March. Last year the deadline was the end of February, so you have a bit more breathing room this spring.

Finally, if you have questions about citations, our senior archivist, Mrs. Rakhimova, holds drop-in hours every Thursday morning from ten to twelve.', NULL, 'Inside the reading room, researchers may only write with a soft ______. (ONE WORD AND/OR A NUMBER)', NULL, 'pencil', 'Pens are strictly prohibited; students may bring a laptop and a soft pencil.', 'easy', 'ml-l-03-p2', 'University Orientation & Museum Archive Briefing', NULL),
('f1200000-0000-4000-8000-000000000052'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, first-year history students, and welcome to the Regional History Museum, which partners closely with our university department. Before we tour the storage rooms, I''d like to share some practical details about using the archive this term.

First, to request rare manuscripts, you''ll need to activate your archive pass. On the registration form, please enter your student number—not your library barcode, we switched systems in August—so your university ID number is what grants access.

Second, the reading room is open Monday through Friday from nine until six. We used to open on Saturdays as well, but due to budget adjustments, weekend access has been suspended until further notice.

Third, when handling nineteenth-century maps or letters, pens are strictly prohibited. You may bring a laptop and a soft pencil, and you must store coats and umbrellas in the lockers outside. Oh, and please silence your phone, though you are allowed to take reference photos if you turn off the flash.

Fourth, we are hosting a guest lecture series on Central Asian architecture every Wednesday afternoon. The first talk takes place in Lecture Hall Four—sorry, that hall is being painted this week, so we''ve moved it to the Seminar Room on the second floor.

Fifth, students interested in a paid summer internship helping digitize glass-plate negatives should submit a one-page cover letter by the fifteenth of March. Last year the deadline was the end of February, so you have a bit more breathing room this spring.

Finally, if you have questions about citations, our senior archivist, Mrs. Rakhimova, holds drop-in hours every Thursday morning from ten to twelve.', NULL, 'Wednesday''s architecture lecture has been relocated to the ______ Room. (ONE WORD AND/OR A NUMBER)', NULL, 'Seminar', 'Because Lecture Hall Four is being painted, the talk moved to the Seminar Room.', 'easy', 'ml-l-03-p2', 'University Orientation & Museum Archive Briefing', NULL),
('f1200000-0000-4000-8000-000000000053'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, first-year history students, and welcome to the Regional History Museum, which partners closely with our university department. Before we tour the storage rooms, I''d like to share some practical details about using the archive this term.

First, to request rare manuscripts, you''ll need to activate your archive pass. On the registration form, please enter your student number—not your library barcode, we switched systems in August—so your university ID number is what grants access.

Second, the reading room is open Monday through Friday from nine until six. We used to open on Saturdays as well, but due to budget adjustments, weekend access has been suspended until further notice.

Third, when handling nineteenth-century maps or letters, pens are strictly prohibited. You may bring a laptop and a soft pencil, and you must store coats and umbrellas in the lockers outside. Oh, and please silence your phone, though you are allowed to take reference photos if you turn off the flash.

Fourth, we are hosting a guest lecture series on Central Asian architecture every Wednesday afternoon. The first talk takes place in Lecture Hall Four—sorry, that hall is being painted this week, so we''ve moved it to the Seminar Room on the second floor.

Fifth, students interested in a paid summer internship helping digitize glass-plate negatives should submit a one-page cover letter by the fifteenth of March. Last year the deadline was the end of February, so you have a bit more breathing room this spring.

Finally, if you have questions about citations, our senior archivist, Mrs. Rakhimova, holds drop-in hours every Thursday morning from ten to twelve.', NULL, 'Applications for the summer internship are due on the fifteenth of ______. (ONE WORD AND/OR A NUMBER)', NULL, 'March', 'Unlike last year''s February deadline, cover letters are due on the fifteenth of March.', 'easy', 'ml-l-03-p2', 'University Orientation & Museum Archive Briefing', NULL),
('f1200000-0000-4000-8000-000000000054'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, first-year history students, and welcome to the Regional History Museum, which partners closely with our university department. Before we tour the storage rooms, I''d like to share some practical details about using the archive this term.

First, to request rare manuscripts, you''ll need to activate your archive pass. On the registration form, please enter your student number—not your library barcode, we switched systems in August—so your university ID number is what grants access.

Second, the reading room is open Monday through Friday from nine until six. We used to open on Saturdays as well, but due to budget adjustments, weekend access has been suspended until further notice.

Third, when handling nineteenth-century maps or letters, pens are strictly prohibited. You may bring a laptop and a soft pencil, and you must store coats and umbrellas in the lockers outside. Oh, and please silence your phone, though you are allowed to take reference photos if you turn off the flash.

Fourth, we are hosting a guest lecture series on Central Asian architecture every Wednesday afternoon. The first talk takes place in Lecture Hall Four—sorry, that hall is being painted this week, so we''ve moved it to the Seminar Room on the second floor.

Fifth, students interested in a paid summer internship helping digitize glass-plate negatives should submit a one-page cover letter by the fifteenth of March. Last year the deadline was the end of February, so you have a bit more breathing room this spring.

Finally, if you have questions about citations, our senior archivist, Mrs. Rakhimova, holds drop-in hours every Thursday morning from ten to twelve.', NULL, 'Mrs. Rakhimova offers drop-in citation help every ______ morning. (ONE WORD AND/OR A NUMBER)', NULL, 'Thursday', 'The senior archivist holds drop-in hours every Thursday morning from ten to twelve.', 'easy', 'ml-l-03-p2', 'University Orientation & Museum Archive Briefing', NULL),
('f1200000-0000-4000-8000-000000000055'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I used the Regional History Museum''s new 3D virtual tour while writing my term paper on medieval ceramics, and it saved me hours. Being able to zoom right in on a glaze crack or read a museum label from my desk at midnight was brilliant. Of course it doesn''t replace seeing the real thing, yet for detailed essay research, having high-resolution access at home is unbeatable.

Speaker 2: Honestly, I tried the virtual walkthrough for ten minutes and gave up. The controls felt clumsy—every time I clicked an arrow to turn down a corridor, the camera spun too far and I lost my bearings. If they offered a simple clickable floor plan instead of trying to mimic a video game, I''d probably use it much more often.

Speaker 3: What impressed me was the audio commentary option built into the online tour. My grandmother lives two hundred kilometres away and struggles to walk long distances, so we sat together on the sofa and explored the entire Silk Road wing on a tablet. It gave her the chance to experience an exhibition she''d never otherwise visit.

Speaker 4: I think the museum spent a fortune on fancy graphics while neglecting basic accuracy. On the virtual Bronze Age display, two spearheads had their labels swapped, and one timeline date contradicted the textbook we use in class. Until curators proofread the digital captions properly, I wouldn''t trust it for exam revision.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Navigation controls make moving through the virtual rooms frustrating.
B. High-resolution zoom makes the online tour very practical for academic research.
C. Virtual tours allow people with limited mobility to enjoy exhibitions.
D. Errors in the written descriptions make the resource unreliable.
E. Interactive quizzes for children are the best feature.
F. Slow internet speeds prevent the 3D models from loading.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 1 highlights zooming in on ceramics at midnight for detailed essay research.', 'medium', 'ml-l-03-p3', 'Student Views on Virtual Museum Tours', NULL),
('f1200000-0000-4000-8000-000000000056'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I used the Regional History Museum''s new 3D virtual tour while writing my term paper on medieval ceramics, and it saved me hours. Being able to zoom right in on a glaze crack or read a museum label from my desk at midnight was brilliant. Of course it doesn''t replace seeing the real thing, yet for detailed essay research, having high-resolution access at home is unbeatable.

Speaker 2: Honestly, I tried the virtual walkthrough for ten minutes and gave up. The controls felt clumsy—every time I clicked an arrow to turn down a corridor, the camera spun too far and I lost my bearings. If they offered a simple clickable floor plan instead of trying to mimic a video game, I''d probably use it much more often.

Speaker 3: What impressed me was the audio commentary option built into the online tour. My grandmother lives two hundred kilometres away and struggles to walk long distances, so we sat together on the sofa and explored the entire Silk Road wing on a tablet. It gave her the chance to experience an exhibition she''d never otherwise visit.

Speaker 4: I think the museum spent a fortune on fancy graphics while neglecting basic accuracy. On the virtual Bronze Age display, two spearheads had their labels swapped, and one timeline date contradicted the textbook we use in class. Until curators proofread the digital captions properly, I wouldn''t trust it for exam revision.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Navigation controls make moving through the virtual rooms frustrating.
B. High-resolution zoom makes the online tour very practical for academic research.
C. Virtual tours allow people with limited mobility to enjoy exhibitions.
D. Errors in the written descriptions make the resource unreliable.
E. Interactive quizzes for children are the best feature.
F. Slow internet speeds prevent the 3D models from loading.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 2 found the controls clumsy, saying the camera spun too far and made them lose their bearings.', 'medium', 'ml-l-03-p3', 'Student Views on Virtual Museum Tours', NULL),
('f1200000-0000-4000-8000-000000000057'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I used the Regional History Museum''s new 3D virtual tour while writing my term paper on medieval ceramics, and it saved me hours. Being able to zoom right in on a glaze crack or read a museum label from my desk at midnight was brilliant. Of course it doesn''t replace seeing the real thing, yet for detailed essay research, having high-resolution access at home is unbeatable.

Speaker 2: Honestly, I tried the virtual walkthrough for ten minutes and gave up. The controls felt clumsy—every time I clicked an arrow to turn down a corridor, the camera spun too far and I lost my bearings. If they offered a simple clickable floor plan instead of trying to mimic a video game, I''d probably use it much more often.

Speaker 3: What impressed me was the audio commentary option built into the online tour. My grandmother lives two hundred kilometres away and struggles to walk long distances, so we sat together on the sofa and explored the entire Silk Road wing on a tablet. It gave her the chance to experience an exhibition she''d never otherwise visit.

Speaker 4: I think the museum spent a fortune on fancy graphics while neglecting basic accuracy. On the virtual Bronze Age display, two spearheads had their labels swapped, and one timeline date contradicted the textbook we use in class. Until curators proofread the digital captions properly, I wouldn''t trust it for exam revision.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Navigation controls make moving through the virtual rooms frustrating.
B. High-resolution zoom makes the online tour very practical for academic research.
C. Virtual tours allow people with limited mobility to enjoy exhibitions.
D. Errors in the written descriptions make the resource unreliable.
E. Interactive quizzes for children are the best feature.
F. Slow internet speeds prevent the 3D models from loading.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 3 explored the wing with their grandmother, who struggles to walk long distances.', 'medium', 'ml-l-03-p3', 'Student Views on Virtual Museum Tours', NULL),
('f1200000-0000-4000-8000-000000000058'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I used the Regional History Museum''s new 3D virtual tour while writing my term paper on medieval ceramics, and it saved me hours. Being able to zoom right in on a glaze crack or read a museum label from my desk at midnight was brilliant. Of course it doesn''t replace seeing the real thing, yet for detailed essay research, having high-resolution access at home is unbeatable.

Speaker 2: Honestly, I tried the virtual walkthrough for ten minutes and gave up. The controls felt clumsy—every time I clicked an arrow to turn down a corridor, the camera spun too far and I lost my bearings. If they offered a simple clickable floor plan instead of trying to mimic a video game, I''d probably use it much more often.

Speaker 3: What impressed me was the audio commentary option built into the online tour. My grandmother lives two hundred kilometres away and struggles to walk long distances, so we sat together on the sofa and explored the entire Silk Road wing on a tablet. It gave her the chance to experience an exhibition she''d never otherwise visit.

Speaker 4: I think the museum spent a fortune on fancy graphics while neglecting basic accuracy. On the virtual Bronze Age display, two spearheads had their labels swapped, and one timeline date contradicted the textbook we use in class. Until curators proofread the digital captions properly, I wouldn''t trust it for exam revision.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Navigation controls make moving through the virtual rooms frustrating.
B. High-resolution zoom makes the online tour very practical for academic research.
C. Virtual tours allow people with limited mobility to enjoy exhibitions.
D. Errors in the written descriptions make the resource unreliable.
E. Interactive quizzes for children are the best feature.
F. Slow internet speeds prevent the 3D models from loading.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 4 spotted swapped labels and a wrong timeline date, saying they wouldn''t trust it for revision.', 'medium', 'ml-l-03-p3', 'Student Views on Virtual Museum Tours', NULL),
('f1200000-0000-4000-8000-000000000059'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Regional History Museum! Let''s trace the layout of our Main Wing on your printed map before you begin your self-guided tour this afternoon.

You start your visit in the Museum Foyer at the bottom center of the plan, where the Information Desk stands directly ahead of the main doors. To your right in the bottom-right corner is the Museum Shop, where you can pick up postcards and history guides, and beyond the glass doors in the very center of the building lies the open-air Sculpture Courtyard.

If you''d like to inspect the Bronze Age Tools first, turn immediately left as you enter the Foyer—the Bronze Age Gallery occupies the bottom-left corner, featuring stone axes and early copper ornaments.

From there, walk north along the western corridor beside the Sculpture Courtyard. In the middle-left room, you''ll step into the Silk Road Textiles Gallery, which is kept dimly lit to protect the delicate natural dyes on the fabrics. Continue straight up to the top-left corner, and you''ll find the Ancient Coin Vault, housed behind a thick steel security door.

Turning east along the northern side of the courtyard, directly above the Sculpture Courtyard at the top-center of your map is the Medieval Ceramics Hall, famous for its turquoise-glazed bowls. Keep walking into the top-right corner to reach the Temporary Photography Exhibition, which changes its theme every three months.

Finally, head south down the eastern corridor. In the middle-right gallery, directly opposite the Silk Road Textiles across the courtyard, is the Cartography & Old Maps Room. And tucked neatly between the Sculpture Courtyard and the Museum Shop in the center-right is our quiet Reading Alcove.', NULL, 'Where is the Bronze Age Gallery located?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'Turning immediately left from the Foyer leads to the bottom-left corner, which is Zone F.', 'medium', 'ml-l-03-p4', 'Regional History Museum Main Wing Map', '{"title":"Regional History Museum — Main Wing","entrance":"Museum Foyer (Bottom Center)","landmarks":["Information Desk (just inside Museum Foyer)","Sculpture Courtyard (center)","Museum Shop (bottom-right)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner"},{"label":"B","position":"top-center","hint":"North of the Sculpture Courtyard"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West gallery beside the Courtyard"},{"label":"E","position":"middle-right","hint":"East gallery opposite Zone D"},{"label":"F","position":"bottom-left","hint":"To the left of the Museum Foyer"},{"label":"G","position":"center-right","hint":"Between the Courtyard and Museum Shop"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000005a'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Regional History Museum! Let''s trace the layout of our Main Wing on your printed map before you begin your self-guided tour this afternoon.

You start your visit in the Museum Foyer at the bottom center of the plan, where the Information Desk stands directly ahead of the main doors. To your right in the bottom-right corner is the Museum Shop, where you can pick up postcards and history guides, and beyond the glass doors in the very center of the building lies the open-air Sculpture Courtyard.

If you''d like to inspect the Bronze Age Tools first, turn immediately left as you enter the Foyer—the Bronze Age Gallery occupies the bottom-left corner, featuring stone axes and early copper ornaments.

From there, walk north along the western corridor beside the Sculpture Courtyard. In the middle-left room, you''ll step into the Silk Road Textiles Gallery, which is kept dimly lit to protect the delicate natural dyes on the fabrics. Continue straight up to the top-left corner, and you''ll find the Ancient Coin Vault, housed behind a thick steel security door.

Turning east along the northern side of the courtyard, directly above the Sculpture Courtyard at the top-center of your map is the Medieval Ceramics Hall, famous for its turquoise-glazed bowls. Keep walking into the top-right corner to reach the Temporary Photography Exhibition, which changes its theme every three months.

Finally, head south down the eastern corridor. In the middle-right gallery, directly opposite the Silk Road Textiles across the courtyard, is the Cartography & Old Maps Room. And tucked neatly between the Sculpture Courtyard and the Museum Shop in the center-right is our quiet Reading Alcove.', NULL, 'Which zone represents the Silk Road Textiles Gallery?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Walking north along the western corridor beside the Courtyard leads to the middle-left room, Zone D.', 'medium', 'ml-l-03-p4', 'Regional History Museum Main Wing Map', '{"title":"Regional History Museum — Main Wing","entrance":"Museum Foyer (Bottom Center)","landmarks":["Information Desk (just inside Museum Foyer)","Sculpture Courtyard (center)","Museum Shop (bottom-right)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner"},{"label":"B","position":"top-center","hint":"North of the Sculpture Courtyard"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West gallery beside the Courtyard"},{"label":"E","position":"middle-right","hint":"East gallery opposite Zone D"},{"label":"F","position":"bottom-left","hint":"To the left of the Museum Foyer"},{"label":"G","position":"center-right","hint":"Between the Courtyard and Museum Shop"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000005b'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Regional History Museum! Let''s trace the layout of our Main Wing on your printed map before you begin your self-guided tour this afternoon.

You start your visit in the Museum Foyer at the bottom center of the plan, where the Information Desk stands directly ahead of the main doors. To your right in the bottom-right corner is the Museum Shop, where you can pick up postcards and history guides, and beyond the glass doors in the very center of the building lies the open-air Sculpture Courtyard.

If you''d like to inspect the Bronze Age Tools first, turn immediately left as you enter the Foyer—the Bronze Age Gallery occupies the bottom-left corner, featuring stone axes and early copper ornaments.

From there, walk north along the western corridor beside the Sculpture Courtyard. In the middle-left room, you''ll step into the Silk Road Textiles Gallery, which is kept dimly lit to protect the delicate natural dyes on the fabrics. Continue straight up to the top-left corner, and you''ll find the Ancient Coin Vault, housed behind a thick steel security door.

Turning east along the northern side of the courtyard, directly above the Sculpture Courtyard at the top-center of your map is the Medieval Ceramics Hall, famous for its turquoise-glazed bowls. Keep walking into the top-right corner to reach the Temporary Photography Exhibition, which changes its theme every three months.

Finally, head south down the eastern corridor. In the middle-right gallery, directly opposite the Silk Road Textiles across the courtyard, is the Cartography & Old Maps Room. And tucked neatly between the Sculpture Courtyard and the Museum Shop in the center-right is our quiet Reading Alcove.', NULL, 'Where can visitors find the Ancient Coin Vault?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing north from the textiles gallery into the top-left corner leads to Zone A.', 'medium', 'ml-l-03-p4', 'Regional History Museum Main Wing Map', '{"title":"Regional History Museum — Main Wing","entrance":"Museum Foyer (Bottom Center)","landmarks":["Information Desk (just inside Museum Foyer)","Sculpture Courtyard (center)","Museum Shop (bottom-right)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner"},{"label":"B","position":"top-center","hint":"North of the Sculpture Courtyard"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West gallery beside the Courtyard"},{"label":"E","position":"middle-right","hint":"East gallery opposite Zone D"},{"label":"F","position":"bottom-left","hint":"To the left of the Museum Foyer"},{"label":"G","position":"center-right","hint":"Between the Courtyard and Museum Shop"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000005c'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Regional History Museum! Let''s trace the layout of our Main Wing on your printed map before you begin your self-guided tour this afternoon.

You start your visit in the Museum Foyer at the bottom center of the plan, where the Information Desk stands directly ahead of the main doors. To your right in the bottom-right corner is the Museum Shop, where you can pick up postcards and history guides, and beyond the glass doors in the very center of the building lies the open-air Sculpture Courtyard.

If you''d like to inspect the Bronze Age Tools first, turn immediately left as you enter the Foyer—the Bronze Age Gallery occupies the bottom-left corner, featuring stone axes and early copper ornaments.

From there, walk north along the western corridor beside the Sculpture Courtyard. In the middle-left room, you''ll step into the Silk Road Textiles Gallery, which is kept dimly lit to protect the delicate natural dyes on the fabrics. Continue straight up to the top-left corner, and you''ll find the Ancient Coin Vault, housed behind a thick steel security door.

Turning east along the northern side of the courtyard, directly above the Sculpture Courtyard at the top-center of your map is the Medieval Ceramics Hall, famous for its turquoise-glazed bowls. Keep walking into the top-right corner to reach the Temporary Photography Exhibition, which changes its theme every three months.

Finally, head south down the eastern corridor. In the middle-right gallery, directly opposite the Silk Road Textiles across the courtyard, is the Cartography & Old Maps Room. And tucked neatly between the Sculpture Courtyard and the Museum Shop in the center-right is our quiet Reading Alcove.', NULL, 'Which zone is the Medieval Ceramics Hall?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly above the Sculpture Courtyard at the top-center is Zone B.', 'medium', 'ml-l-03-p4', 'Regional History Museum Main Wing Map', '{"title":"Regional History Museum — Main Wing","entrance":"Museum Foyer (Bottom Center)","landmarks":["Information Desk (just inside Museum Foyer)","Sculpture Courtyard (center)","Museum Shop (bottom-right)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner"},{"label":"B","position":"top-center","hint":"North of the Sculpture Courtyard"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West gallery beside the Courtyard"},{"label":"E","position":"middle-right","hint":"East gallery opposite Zone D"},{"label":"F","position":"bottom-left","hint":"To the left of the Museum Foyer"},{"label":"G","position":"center-right","hint":"Between the Courtyard and Museum Shop"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000005d'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Regional History Museum! Let''s trace the layout of our Main Wing on your printed map before you begin your self-guided tour this afternoon.

You start your visit in the Museum Foyer at the bottom center of the plan, where the Information Desk stands directly ahead of the main doors. To your right in the bottom-right corner is the Museum Shop, where you can pick up postcards and history guides, and beyond the glass doors in the very center of the building lies the open-air Sculpture Courtyard.

If you''d like to inspect the Bronze Age Tools first, turn immediately left as you enter the Foyer—the Bronze Age Gallery occupies the bottom-left corner, featuring stone axes and early copper ornaments.

From there, walk north along the western corridor beside the Sculpture Courtyard. In the middle-left room, you''ll step into the Silk Road Textiles Gallery, which is kept dimly lit to protect the delicate natural dyes on the fabrics. Continue straight up to the top-left corner, and you''ll find the Ancient Coin Vault, housed behind a thick steel security door.

Turning east along the northern side of the courtyard, directly above the Sculpture Courtyard at the top-center of your map is the Medieval Ceramics Hall, famous for its turquoise-glazed bowls. Keep walking into the top-right corner to reach the Temporary Photography Exhibition, which changes its theme every three months.

Finally, head south down the eastern corridor. In the middle-right gallery, directly opposite the Silk Road Textiles across the courtyard, is the Cartography & Old Maps Room. And tucked neatly between the Sculpture Courtyard and the Museum Shop in the center-right is our quiet Reading Alcove.', NULL, 'Where is the Cartography & Old Maps Room situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'E', 'In the middle-right gallery opposite the Silk Road Textiles (D) is Zone E.', 'medium', 'ml-l-03-p4', 'Regional History Museum Main Wing Map', '{"title":"Regional History Museum — Main Wing","entrance":"Museum Foyer (Bottom Center)","landmarks":["Information Desk (just inside Museum Foyer)","Sculpture Courtyard (center)","Museum Shop (bottom-right)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner"},{"label":"B","position":"top-center","hint":"North of the Sculpture Courtyard"},{"label":"C","position":"top-right","hint":"North-east corner"},{"label":"D","position":"middle-left","hint":"West gallery beside the Courtyard"},{"label":"E","position":"middle-right","hint":"East gallery opposite Zone D"},{"label":"F","position":"bottom-left","hint":"To the left of the Museum Foyer"},{"label":"G","position":"center-right","hint":"Between the Courtyard and Museum Shop"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000005e'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Anvar, your dissertation proposal on nineteenth-century irrigation canals is clearly written and shows real enthusiasm for archival work, though the geographical scope feels far too wide for an undergraduate thesis.
Anvar: I wanted to compare three separate river valleys to highlight regional engineering differences across the entire province and see how local communities managed water rights.
Tutor: That''s an admirable ambition, yet you only have twelve weeks to complete the archival fieldwork and write fifteen thousand words. Narrow it down to a single valley—say, the Zarafshan basin—and you''ll produce a much sharper historical analysis without burning out before May.

Extract 2
Curator: Have you noticed how weekend visitors keep walking straight past the early twentieth-century radio sets without even pausing to read the brass plaque beside them?
Assistant: Yes, I saw that happen three times this morning alone. Maybe the tall oak glass case is positioned too far from the main pathway through the central gallery.
Curator: Actually, it''s not the position in the room—it''s that silent, motionless objects behind glass rarely grab modern visitors'' attention for very long. If we add a small listening post with headphones playing an original nineteen-thirty weather broadcast, people will pause and connect with the historical display immediately.

Extract 3
Librarian: Good afternoon, you''re looking for the regional census records from 1897 for your history seminar paper, aren''t you? I pulled the folder reference for you earlier this morning.
Researcher: Yes, I need to check household population figures and listed occupations for two remote mountain villages in the eastern district. Are those heavy leather-bound volumes still stored on microfilm reels in the basement?
Librarian: They used to be, though our digitization team finished scanning every single page last winter. You can browse the searchable PDFs on any reading-room terminal here, and I''d also recommend checking the handwritten margin notes—they often record local crop failures that the official summary tables leave out.', NULL, 'Extract 1: What problem does the tutor identify in Anvar''s dissertation proposal?', '["His writing style is too informal.","His topic covers too large a geographic area.","His chosen river valley lacks historical records.","His word count estimate is too short."]'::jsonb, 'His topic covers too large a geographic area.', 'The tutor says ''the geographical scope feels far too wide'' for twelve weeks of work.', 'medium', 'ml-l-03-p5', 'Academic & Curatorial Conversations on Campus', NULL),
('f1200000-0000-4000-8000-00000000005f'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Anvar, your dissertation proposal on nineteenth-century irrigation canals is clearly written and shows real enthusiasm for archival work, though the geographical scope feels far too wide for an undergraduate thesis.
Anvar: I wanted to compare three separate river valleys to highlight regional engineering differences across the entire province and see how local communities managed water rights.
Tutor: That''s an admirable ambition, yet you only have twelve weeks to complete the archival fieldwork and write fifteen thousand words. Narrow it down to a single valley—say, the Zarafshan basin—and you''ll produce a much sharper historical analysis without burning out before May.

Extract 2
Curator: Have you noticed how weekend visitors keep walking straight past the early twentieth-century radio sets without even pausing to read the brass plaque beside them?
Assistant: Yes, I saw that happen three times this morning alone. Maybe the tall oak glass case is positioned too far from the main pathway through the central gallery.
Curator: Actually, it''s not the position in the room—it''s that silent, motionless objects behind glass rarely grab modern visitors'' attention for very long. If we add a small listening post with headphones playing an original nineteen-thirty weather broadcast, people will pause and connect with the historical display immediately.

Extract 3
Librarian: Good afternoon, you''re looking for the regional census records from 1897 for your history seminar paper, aren''t you? I pulled the folder reference for you earlier this morning.
Researcher: Yes, I need to check household population figures and listed occupations for two remote mountain villages in the eastern district. Are those heavy leather-bound volumes still stored on microfilm reels in the basement?
Librarian: They used to be, though our digitization team finished scanning every single page last winter. You can browse the searchable PDFs on any reading-room terminal here, and I''d also recommend checking the handwritten margin notes—they often record local crop failures that the official summary tables leave out.', NULL, 'Extract 1: What does the tutor advise Anvar to do?', '["Request a four-week extension","Focus his research on a single valley","Work with another student on the fieldwork","Switch to a twentieth-century topic"]'::jsonb, 'Focus his research on a single valley', 'The tutor recommends narrowing it down to a single valley like the Zarafshan basin.', 'medium', 'ml-l-03-p5', 'Academic & Curatorial Conversations on Campus', NULL),
('f1200000-0000-4000-8000-000000000060'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Anvar, your dissertation proposal on nineteenth-century irrigation canals is clearly written and shows real enthusiasm for archival work, though the geographical scope feels far too wide for an undergraduate thesis.
Anvar: I wanted to compare three separate river valleys to highlight regional engineering differences across the entire province and see how local communities managed water rights.
Tutor: That''s an admirable ambition, yet you only have twelve weeks to complete the archival fieldwork and write fifteen thousand words. Narrow it down to a single valley—say, the Zarafshan basin—and you''ll produce a much sharper historical analysis without burning out before May.

Extract 2
Curator: Have you noticed how weekend visitors keep walking straight past the early twentieth-century radio sets without even pausing to read the brass plaque beside them?
Assistant: Yes, I saw that happen three times this morning alone. Maybe the tall oak glass case is positioned too far from the main pathway through the central gallery.
Curator: Actually, it''s not the position in the room—it''s that silent, motionless objects behind glass rarely grab modern visitors'' attention for very long. If we add a small listening post with headphones playing an original nineteen-thirty weather broadcast, people will pause and connect with the historical display immediately.

Extract 3
Librarian: Good afternoon, you''re looking for the regional census records from 1897 for your history seminar paper, aren''t you? I pulled the folder reference for you earlier this morning.
Researcher: Yes, I need to check household population figures and listed occupations for two remote mountain villages in the eastern district. Are those heavy leather-bound volumes still stored on microfilm reels in the basement?
Librarian: They used to be, though our digitization team finished scanning every single page last winter. You can browse the searchable PDFs on any reading-room terminal here, and I''d also recommend checking the handwritten margin notes—they often record local crop failures that the official summary tables leave out.', NULL, 'Extract 2: Why does the curator think visitors ignore the radio display?', '["The glass case is placed in a dark corner.","The labels are printed in small text.","Static silent objects fail to capture interest.","Visitors are not interested in twentieth-century history."]'::jsonb, 'Static silent objects fail to capture interest.', 'The curator says ''silent objects behind glass rarely grab attention.''', 'medium', 'ml-l-03-p5', 'Academic & Curatorial Conversations on Campus', NULL),
('f1200000-0000-4000-8000-000000000061'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Anvar, your dissertation proposal on nineteenth-century irrigation canals is clearly written and shows real enthusiasm for archival work, though the geographical scope feels far too wide for an undergraduate thesis.
Anvar: I wanted to compare three separate river valleys to highlight regional engineering differences across the entire province and see how local communities managed water rights.
Tutor: That''s an admirable ambition, yet you only have twelve weeks to complete the archival fieldwork and write fifteen thousand words. Narrow it down to a single valley—say, the Zarafshan basin—and you''ll produce a much sharper historical analysis without burning out before May.

Extract 2
Curator: Have you noticed how weekend visitors keep walking straight past the early twentieth-century radio sets without even pausing to read the brass plaque beside them?
Assistant: Yes, I saw that happen three times this morning alone. Maybe the tall oak glass case is positioned too far from the main pathway through the central gallery.
Curator: Actually, it''s not the position in the room—it''s that silent, motionless objects behind glass rarely grab modern visitors'' attention for very long. If we add a small listening post with headphones playing an original nineteen-thirty weather broadcast, people will pause and connect with the historical display immediately.

Extract 3
Librarian: Good afternoon, you''re looking for the regional census records from 1897 for your history seminar paper, aren''t you? I pulled the folder reference for you earlier this morning.
Researcher: Yes, I need to check household population figures and listed occupations for two remote mountain villages in the eastern district. Are those heavy leather-bound volumes still stored on microfilm reels in the basement?
Librarian: They used to be, though our digitization team finished scanning every single page last winter. You can browse the searchable PDFs on any reading-room terminal here, and I''d also recommend checking the handwritten margin notes—they often record local crop failures that the official summary tables leave out.', NULL, 'Extract 2: How does the curator plan to improve the radio exhibition?', '["Move the case closer to the entrance","Add an audio station playing an old broadcast","Remove the glass so visitors can touch the dials","Replace the radios with television sets"]'::jsonb, 'Add an audio station playing an old broadcast', 'The curator suggests adding a listening post playing a 1930 weather broadcast.', 'medium', 'ml-l-03-p5', 'Academic & Curatorial Conversations on Campus', NULL),
('f1200000-0000-4000-8000-000000000062'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Anvar, your dissertation proposal on nineteenth-century irrigation canals is clearly written and shows real enthusiasm for archival work, though the geographical scope feels far too wide for an undergraduate thesis.
Anvar: I wanted to compare three separate river valleys to highlight regional engineering differences across the entire province and see how local communities managed water rights.
Tutor: That''s an admirable ambition, yet you only have twelve weeks to complete the archival fieldwork and write fifteen thousand words. Narrow it down to a single valley—say, the Zarafshan basin—and you''ll produce a much sharper historical analysis without burning out before May.

Extract 2
Curator: Have you noticed how weekend visitors keep walking straight past the early twentieth-century radio sets without even pausing to read the brass plaque beside them?
Assistant: Yes, I saw that happen three times this morning alone. Maybe the tall oak glass case is positioned too far from the main pathway through the central gallery.
Curator: Actually, it''s not the position in the room—it''s that silent, motionless objects behind glass rarely grab modern visitors'' attention for very long. If we add a small listening post with headphones playing an original nineteen-thirty weather broadcast, people will pause and connect with the historical display immediately.

Extract 3
Librarian: Good afternoon, you''re looking for the regional census records from 1897 for your history seminar paper, aren''t you? I pulled the folder reference for you earlier this morning.
Researcher: Yes, I need to check household population figures and listed occupations for two remote mountain villages in the eastern district. Are those heavy leather-bound volumes still stored on microfilm reels in the basement?
Librarian: They used to be, though our digitization team finished scanning every single page last winter. You can browse the searchable PDFs on any reading-room terminal here, and I''d also recommend checking the handwritten margin notes—they often record local crop failures that the official summary tables leave out.', NULL, 'Extract 3: In what format are the 1897 census records now available?', '["Original paper bound volumes","Microfilm reels","Scanned digital PDFs","Printed summary booklets"]'::jsonb, 'Scanned digital PDFs', 'The librarian explains they finished scanning them last winter and researchers can browse the PDFs.', 'medium', 'ml-l-03-p5', 'Academic & Curatorial Conversations on Campus', NULL),
('f1200000-0000-4000-8000-000000000063'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Tutor: Anvar, your dissertation proposal on nineteenth-century irrigation canals is clearly written and shows real enthusiasm for archival work, though the geographical scope feels far too wide for an undergraduate thesis.
Anvar: I wanted to compare three separate river valleys to highlight regional engineering differences across the entire province and see how local communities managed water rights.
Tutor: That''s an admirable ambition, yet you only have twelve weeks to complete the archival fieldwork and write fifteen thousand words. Narrow it down to a single valley—say, the Zarafshan basin—and you''ll produce a much sharper historical analysis without burning out before May.

Extract 2
Curator: Have you noticed how weekend visitors keep walking straight past the early twentieth-century radio sets without even pausing to read the brass plaque beside them?
Assistant: Yes, I saw that happen three times this morning alone. Maybe the tall oak glass case is positioned too far from the main pathway through the central gallery.
Curator: Actually, it''s not the position in the room—it''s that silent, motionless objects behind glass rarely grab modern visitors'' attention for very long. If we add a small listening post with headphones playing an original nineteen-thirty weather broadcast, people will pause and connect with the historical display immediately.

Extract 3
Librarian: Good afternoon, you''re looking for the regional census records from 1897 for your history seminar paper, aren''t you? I pulled the folder reference for you earlier this morning.
Researcher: Yes, I need to check household population figures and listed occupations for two remote mountain villages in the eastern district. Are those heavy leather-bound volumes still stored on microfilm reels in the basement?
Librarian: They used to be, though our digitization team finished scanning every single page last winter. You can browse the searchable PDFs on any reading-room terminal here, and I''d also recommend checking the handwritten margin notes—they often record local crop failures that the official summary tables leave out.', NULL, 'Extract 3: Why does the librarian recommend reading the margin notes?', '["They list the names of the census collectors.","They contain details omitted from the main tables.","They correct arithmetic mistakes in the totals.","They are easier to read than the printed columns."]'::jsonb, 'They contain details omitted from the main tables.', 'Margin notes often record local crop failures that official summary tables leave out.', 'medium', 'ml-l-03-p5', 'Academic & Curatorial Conversations on Campus', NULL),
('f1200000-0000-4000-8000-000000000064'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Welcome to today''s afternoon lecture on museum conservation. When visitors admire a centuries-old silk robe or an illuminated manuscript behind thick glass, they rarely pause to consider the invisible chemical battle taking place inside that display case. Every organic material—whether cotton, wool, animal parchment, or rag paper—begins to deteriorate the moment it is created, and a conservator''s primary job is to slow that natural decay as gracefully as possible.

The single most destructive agent in any historical gallery is light, particularly high-energy ultraviolet radiation. Even brief exposure to unfiltered sunlight triggers photochemical reactions that break down protein fibres in silk and fade delicate botanical dyes beyond any possibility of recovery. For this reason, historic textile galleries operate at remarkably low illumination levels, often no brighter than fifty lux—roughly the soft glow of a dim candlelit corridor. Motion sensors are increasingly installed so that gallery spotlights switch on only when a visitor steps into the room.

Equally critical to long-term preservation is climate stability. Organic artefacts continuously absorb and release moisture in response to the surrounding air. If relative humidity swings sharply between a damp rainy morning and a dry, heated afternoon, painted wooden panels warp and brittle parchment pages buckle. Worse still, excessive dampness encourages mould growth, which stains paper permanently and weakens woven threads. Modern museums therefore rely on tightly sealed, buffered display cases containing conditioned silica gel to keep humidity steady year-round.

When a fragile artefact arrives at the conservation studio in poor condition, any physical intervention follows a strict ethical rule: reversibility. Any adhesive, stitching thread, or backing fabric applied by a modern specialist must be safely removable in the future without harming the original historical piece. Rather than using rigid synthetic glues that turn yellow and brittle over decades, textile conservators often stitch delicate garments onto sheer nylon netting using fine silk thread, providing gentle physical support while leaving every historical seam clearly visible.

Finally, modern conservation is no longer confined to physical repair in a quiet workshop. High-resolution multispectral imaging allows scholars to read faded iron-gall ink on damaged medieval manuscripts without ever touching the fragile pages or risking further tearing. By capturing narrow light wavelengths invisible to the human eye, specialized overhead cameras can reveal faded or erased text hidden beneath later writing, turning damaged archival fragments into newly legible historical evidence for future generations of researchers, students, and museum visitors around the world.', NULL, 'Organic museum artefacts begin to ______ from the moment they are produced. (ONE WORD ONLY)', NULL, 'deteriorate', 'The lecturer states that every organic material ''begins to deteriorate the moment it is created.''', 'hard', 'ml-l-03-p6', 'Lecture: Conservation of Ancient Textiles and Manuscripts', NULL),
('f1200000-0000-4000-8000-000000000065'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Welcome to today''s afternoon lecture on museum conservation. When visitors admire a centuries-old silk robe or an illuminated manuscript behind thick glass, they rarely pause to consider the invisible chemical battle taking place inside that display case. Every organic material—whether cotton, wool, animal parchment, or rag paper—begins to deteriorate the moment it is created, and a conservator''s primary job is to slow that natural decay as gracefully as possible.

The single most destructive agent in any historical gallery is light, particularly high-energy ultraviolet radiation. Even brief exposure to unfiltered sunlight triggers photochemical reactions that break down protein fibres in silk and fade delicate botanical dyes beyond any possibility of recovery. For this reason, historic textile galleries operate at remarkably low illumination levels, often no brighter than fifty lux—roughly the soft glow of a dim candlelit corridor. Motion sensors are increasingly installed so that gallery spotlights switch on only when a visitor steps into the room.

Equally critical to long-term preservation is climate stability. Organic artefacts continuously absorb and release moisture in response to the surrounding air. If relative humidity swings sharply between a damp rainy morning and a dry, heated afternoon, painted wooden panels warp and brittle parchment pages buckle. Worse still, excessive dampness encourages mould growth, which stains paper permanently and weakens woven threads. Modern museums therefore rely on tightly sealed, buffered display cases containing conditioned silica gel to keep humidity steady year-round.

When a fragile artefact arrives at the conservation studio in poor condition, any physical intervention follows a strict ethical rule: reversibility. Any adhesive, stitching thread, or backing fabric applied by a modern specialist must be safely removable in the future without harming the original historical piece. Rather than using rigid synthetic glues that turn yellow and brittle over decades, textile conservators often stitch delicate garments onto sheer nylon netting using fine silk thread, providing gentle physical support while leaving every historical seam clearly visible.

Finally, modern conservation is no longer confined to physical repair in a quiet workshop. High-resolution multispectral imaging allows scholars to read faded iron-gall ink on damaged medieval manuscripts without ever touching the fragile pages or risking further tearing. By capturing narrow light wavelengths invisible to the human eye, specialized overhead cameras can reveal faded or erased text hidden beneath later writing, turning damaged archival fragments into newly legible historical evidence for future generations of researchers, students, and museum visitors around the world.', NULL, 'Unfiltered sunlight breaks down ______ fibres inside historic silk garments. (ONE WORD ONLY)', NULL, 'protein', 'Chemical reactions ''break down protein fibres in silk and fade botanical dyes.''', 'hard', 'ml-l-03-p6', 'Lecture: Conservation of Ancient Textiles and Manuscripts', NULL),
('f1200000-0000-4000-8000-000000000066'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Welcome to today''s afternoon lecture on museum conservation. When visitors admire a centuries-old silk robe or an illuminated manuscript behind thick glass, they rarely pause to consider the invisible chemical battle taking place inside that display case. Every organic material—whether cotton, wool, animal parchment, or rag paper—begins to deteriorate the moment it is created, and a conservator''s primary job is to slow that natural decay as gracefully as possible.

The single most destructive agent in any historical gallery is light, particularly high-energy ultraviolet radiation. Even brief exposure to unfiltered sunlight triggers photochemical reactions that break down protein fibres in silk and fade delicate botanical dyes beyond any possibility of recovery. For this reason, historic textile galleries operate at remarkably low illumination levels, often no brighter than fifty lux—roughly the soft glow of a dim candlelit corridor. Motion sensors are increasingly installed so that gallery spotlights switch on only when a visitor steps into the room.

Equally critical to long-term preservation is climate stability. Organic artefacts continuously absorb and release moisture in response to the surrounding air. If relative humidity swings sharply between a damp rainy morning and a dry, heated afternoon, painted wooden panels warp and brittle parchment pages buckle. Worse still, excessive dampness encourages mould growth, which stains paper permanently and weakens woven threads. Modern museums therefore rely on tightly sealed, buffered display cases containing conditioned silica gel to keep humidity steady year-round.

When a fragile artefact arrives at the conservation studio in poor condition, any physical intervention follows a strict ethical rule: reversibility. Any adhesive, stitching thread, or backing fabric applied by a modern specialist must be safely removable in the future without harming the original historical piece. Rather than using rigid synthetic glues that turn yellow and brittle over decades, textile conservators often stitch delicate garments onto sheer nylon netting using fine silk thread, providing gentle physical support while leaving every historical seam clearly visible.

Finally, modern conservation is no longer confined to physical repair in a quiet workshop. High-resolution multispectral imaging allows scholars to read faded iron-gall ink on damaged medieval manuscripts without ever touching the fragile pages or risking further tearing. By capturing narrow light wavelengths invisible to the human eye, specialized overhead cameras can reveal faded or erased text hidden beneath later writing, turning damaged archival fragments into newly legible historical evidence for future generations of researchers, students, and museum visitors around the world.', NULL, 'Sudden changes in relative humidity can cause parchment pages to ______. (ONE WORD ONLY)', NULL, 'buckle', 'If humidity swings sharply, ''wooden panels warp and parchment pages buckle.''', 'hard', 'ml-l-03-p6', 'Lecture: Conservation of Ancient Textiles and Manuscripts', NULL),
('f1200000-0000-4000-8000-000000000067'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Welcome to today''s afternoon lecture on museum conservation. When visitors admire a centuries-old silk robe or an illuminated manuscript behind thick glass, they rarely pause to consider the invisible chemical battle taking place inside that display case. Every organic material—whether cotton, wool, animal parchment, or rag paper—begins to deteriorate the moment it is created, and a conservator''s primary job is to slow that natural decay as gracefully as possible.

The single most destructive agent in any historical gallery is light, particularly high-energy ultraviolet radiation. Even brief exposure to unfiltered sunlight triggers photochemical reactions that break down protein fibres in silk and fade delicate botanical dyes beyond any possibility of recovery. For this reason, historic textile galleries operate at remarkably low illumination levels, often no brighter than fifty lux—roughly the soft glow of a dim candlelit corridor. Motion sensors are increasingly installed so that gallery spotlights switch on only when a visitor steps into the room.

Equally critical to long-term preservation is climate stability. Organic artefacts continuously absorb and release moisture in response to the surrounding air. If relative humidity swings sharply between a damp rainy morning and a dry, heated afternoon, painted wooden panels warp and brittle parchment pages buckle. Worse still, excessive dampness encourages mould growth, which stains paper permanently and weakens woven threads. Modern museums therefore rely on tightly sealed, buffered display cases containing conditioned silica gel to keep humidity steady year-round.

When a fragile artefact arrives at the conservation studio in poor condition, any physical intervention follows a strict ethical rule: reversibility. Any adhesive, stitching thread, or backing fabric applied by a modern specialist must be safely removable in the future without harming the original historical piece. Rather than using rigid synthetic glues that turn yellow and brittle over decades, textile conservators often stitch delicate garments onto sheer nylon netting using fine silk thread, providing gentle physical support while leaving every historical seam clearly visible.

Finally, modern conservation is no longer confined to physical repair in a quiet workshop. High-resolution multispectral imaging allows scholars to read faded iron-gall ink on damaged medieval manuscripts without ever touching the fragile pages or risking further tearing. By capturing narrow light wavelengths invisible to the human eye, specialized overhead cameras can reveal faded or erased text hidden beneath later writing, turning damaged archival fragments into newly legible historical evidence for future generations of researchers, students, and museum visitors around the world.', NULL, 'High dampness promotes ______ growth that permanently stains historic paper. (ONE WORD ONLY)', NULL, 'mould', 'Excessive dampness ''encourages mould growth, which stains paper permanently.''', 'hard', 'ml-l-03-p6', 'Lecture: Conservation of Ancient Textiles and Manuscripts', NULL),
('f1200000-0000-4000-8000-000000000068'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Welcome to today''s afternoon lecture on museum conservation. When visitors admire a centuries-old silk robe or an illuminated manuscript behind thick glass, they rarely pause to consider the invisible chemical battle taking place inside that display case. Every organic material—whether cotton, wool, animal parchment, or rag paper—begins to deteriorate the moment it is created, and a conservator''s primary job is to slow that natural decay as gracefully as possible.

The single most destructive agent in any historical gallery is light, particularly high-energy ultraviolet radiation. Even brief exposure to unfiltered sunlight triggers photochemical reactions that break down protein fibres in silk and fade delicate botanical dyes beyond any possibility of recovery. For this reason, historic textile galleries operate at remarkably low illumination levels, often no brighter than fifty lux—roughly the soft glow of a dim candlelit corridor. Motion sensors are increasingly installed so that gallery spotlights switch on only when a visitor steps into the room.

Equally critical to long-term preservation is climate stability. Organic artefacts continuously absorb and release moisture in response to the surrounding air. If relative humidity swings sharply between a damp rainy morning and a dry, heated afternoon, painted wooden panels warp and brittle parchment pages buckle. Worse still, excessive dampness encourages mould growth, which stains paper permanently and weakens woven threads. Modern museums therefore rely on tightly sealed, buffered display cases containing conditioned silica gel to keep humidity steady year-round.

When a fragile artefact arrives at the conservation studio in poor condition, any physical intervention follows a strict ethical rule: reversibility. Any adhesive, stitching thread, or backing fabric applied by a modern specialist must be safely removable in the future without harming the original historical piece. Rather than using rigid synthetic glues that turn yellow and brittle over decades, textile conservators often stitch delicate garments onto sheer nylon netting using fine silk thread, providing gentle physical support while leaving every historical seam clearly visible.

Finally, modern conservation is no longer confined to physical repair in a quiet workshop. High-resolution multispectral imaging allows scholars to read faded iron-gall ink on damaged medieval manuscripts without ever touching the fragile pages or risking further tearing. By capturing narrow light wavelengths invisible to the human eye, specialized overhead cameras can reveal faded or erased text hidden beneath later writing, turning damaged archival fragments into newly legible historical evidence for future generations of researchers, students, and museum visitors around the world.', NULL, 'Modern conservation treatments must follow the ethical principle of ______. (ONE WORD ONLY)', NULL, 'reversibility', 'Intervention follows ''a strict ethical rule: reversibility.''', 'hard', 'ml-l-03-p6', 'Lecture: Conservation of Ancient Textiles and Manuscripts', NULL),
('f1200000-0000-4000-8000-000000000069'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Welcome to today''s afternoon lecture on museum conservation. When visitors admire a centuries-old silk robe or an illuminated manuscript behind thick glass, they rarely pause to consider the invisible chemical battle taking place inside that display case. Every organic material—whether cotton, wool, animal parchment, or rag paper—begins to deteriorate the moment it is created, and a conservator''s primary job is to slow that natural decay as gracefully as possible.

The single most destructive agent in any historical gallery is light, particularly high-energy ultraviolet radiation. Even brief exposure to unfiltered sunlight triggers photochemical reactions that break down protein fibres in silk and fade delicate botanical dyes beyond any possibility of recovery. For this reason, historic textile galleries operate at remarkably low illumination levels, often no brighter than fifty lux—roughly the soft glow of a dim candlelit corridor. Motion sensors are increasingly installed so that gallery spotlights switch on only when a visitor steps into the room.

Equally critical to long-term preservation is climate stability. Organic artefacts continuously absorb and release moisture in response to the surrounding air. If relative humidity swings sharply between a damp rainy morning and a dry, heated afternoon, painted wooden panels warp and brittle parchment pages buckle. Worse still, excessive dampness encourages mould growth, which stains paper permanently and weakens woven threads. Modern museums therefore rely on tightly sealed, buffered display cases containing conditioned silica gel to keep humidity steady year-round.

When a fragile artefact arrives at the conservation studio in poor condition, any physical intervention follows a strict ethical rule: reversibility. Any adhesive, stitching thread, or backing fabric applied by a modern specialist must be safely removable in the future without harming the original historical piece. Rather than using rigid synthetic glues that turn yellow and brittle over decades, textile conservators often stitch delicate garments onto sheer nylon netting using fine silk thread, providing gentle physical support while leaving every historical seam clearly visible.

Finally, modern conservation is no longer confined to physical repair in a quiet workshop. High-resolution multispectral imaging allows scholars to read faded iron-gall ink on damaged medieval manuscripts without ever touching the fragile pages or risking further tearing. By capturing narrow light wavelengths invisible to the human eye, specialized overhead cameras can reveal faded or erased text hidden beneath later writing, turning damaged archival fragments into newly legible historical evidence for future generations of researchers, students, and museum visitors around the world.', NULL, 'Multispectral cameras can uncover ______ text hidden beneath newer writing on manuscripts. (ONE WORD ONLY)', NULL, 'erased', 'Cameras can ''reveal erased text beneath later writing.''', 'hard', 'ml-l-03-p6', 'Lecture: Conservation of Ancient Textiles and Manuscripts', NULL)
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
