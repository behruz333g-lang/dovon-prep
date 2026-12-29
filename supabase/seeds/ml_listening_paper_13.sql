-- Multilevel Listening Paper 13 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-0000000001a5'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, I''m hoping to book Practice Room Four for two hours this afternoon, but the touch-screen outside says it''s reserved for tuning.
Attendant: Let me check the technician''s schedule. Ah, he finished tuning the upright piano in Room Four an hour ahead of time, so it''s free from three o''clock onward. I can unlock it for you now if you scan your student ID.
Student: That''s great—here''s my card.

Extract 2
Woman: Hello, is this the book fair information desk? I left my canvas tote bag by the poetry stage around midday.
Man: Someone did hand in a canvas tote a few minutes ago, though this one has a blue ribbon tied to the handle and three hardcover novels inside.
Woman: Oh, mine has a green leather pocket on the front and only a notebook and an umbrella. I''ll check the café seating area instead.

Extract 3
Announcement: Attention conservatory visitors. Because of scheduled stage-lighting checks in the Grand Recital Hall, the afternoon chamber rehearsal will not take place there today. Audience members holding free passes are invited to attend the rehearsal in the Studio Theatre on the second floor at the same time.

Extract 4
Man: Good morning, I''d like to buy two tickets for the evening author talk and a copy of the festival anthology.
Woman: Certainly. Tickets for the talk are six pounds each, and the anthology is nine pounds. If you pay by card at this counter, you can collect the signed book directly from the author''s table after the session.

Extract 5
Woman: Hey Tariq, are we still meeting at the jazz ensemble workshop at four?
Man: Actually, my violin teacher asked me to stay behind for an extra sight-reading run-through before tomorrow''s jury exam. Could we meet at the book fair''s coffee van at five-thirty instead?
Woman: Of course—good luck with the run-through, and see you at five-thirty.

Extract 6
Man: Conservatory box office, good afternoon.
Caller: Hi, I reserved two balcony seats for Friday''s cello recital under the name Alimov. Could I move them to Saturday evening?
Man: Saturday''s recital is completely sold out, I''m afraid, though we do have two front-row seats left for Sunday afternoon at three.
Caller: Sunday at three suits us even better, thank you.

Extract 7
Woman: Excuse me, is the rare-books pavilion inside the main conservatory building?
Man: No, they set it up outdoors this year because of the extra stalls. Walk out through the glass courtyard doors, turn left past the fountain, and you''ll see the white marquee right beside the south lawn.

Extract 8
Announcement: Please remember to switch all mobile phones to silent mode before entering the recording studio corridor. Even vibration alerts can be picked up by the condenser microphones during live student auditions.', NULL, 'Extract 1: Why can the student use Practice Room Four this afternoon?', '["Another student cancelled their booking.","The piano technician finished early.","The touch-screen system had a display error.","An adjacent room is undergoing repairs."]'::jsonb, 'The piano technician finished early.', 'The attendant says the technician finished tuning the upright piano an hour ahead of time.', 'easy', 'ml-l-13-p1', 'Everyday Situations at the Music Conservatory & Book Fair', NULL),
('f1200000-0000-4000-8000-0000000001a6'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, I''m hoping to book Practice Room Four for two hours this afternoon, but the touch-screen outside says it''s reserved for tuning.
Attendant: Let me check the technician''s schedule. Ah, he finished tuning the upright piano in Room Four an hour ahead of time, so it''s free from three o''clock onward. I can unlock it for you now if you scan your student ID.
Student: That''s great—here''s my card.

Extract 2
Woman: Hello, is this the book fair information desk? I left my canvas tote bag by the poetry stage around midday.
Man: Someone did hand in a canvas tote a few minutes ago, though this one has a blue ribbon tied to the handle and three hardcover novels inside.
Woman: Oh, mine has a green leather pocket on the front and only a notebook and an umbrella. I''ll check the café seating area instead.

Extract 3
Announcement: Attention conservatory visitors. Because of scheduled stage-lighting checks in the Grand Recital Hall, the afternoon chamber rehearsal will not take place there today. Audience members holding free passes are invited to attend the rehearsal in the Studio Theatre on the second floor at the same time.

Extract 4
Man: Good morning, I''d like to buy two tickets for the evening author talk and a copy of the festival anthology.
Woman: Certainly. Tickets for the talk are six pounds each, and the anthology is nine pounds. If you pay by card at this counter, you can collect the signed book directly from the author''s table after the session.

Extract 5
Woman: Hey Tariq, are we still meeting at the jazz ensemble workshop at four?
Man: Actually, my violin teacher asked me to stay behind for an extra sight-reading run-through before tomorrow''s jury exam. Could we meet at the book fair''s coffee van at five-thirty instead?
Woman: Of course—good luck with the run-through, and see you at five-thirty.

Extract 6
Man: Conservatory box office, good afternoon.
Caller: Hi, I reserved two balcony seats for Friday''s cello recital under the name Alimov. Could I move them to Saturday evening?
Man: Saturday''s recital is completely sold out, I''m afraid, though we do have two front-row seats left for Sunday afternoon at three.
Caller: Sunday at three suits us even better, thank you.

Extract 7
Woman: Excuse me, is the rare-books pavilion inside the main conservatory building?
Man: No, they set it up outdoors this year because of the extra stalls. Walk out through the glass courtyard doors, turn left past the fountain, and you''ll see the white marquee right beside the south lawn.

Extract 8
Announcement: Please remember to switch all mobile phones to silent mode before entering the recording studio corridor. Even vibration alerts can be picked up by the condenser microphones during live student auditions.', NULL, 'Extract 2: Why does the woman decide to look in the café seating area?', '["The information desk is closing soon.","A staff member saw her bag near the café.","The bag handed in does not belong to her.","Her novels were already returned to the stage."]'::jsonb, 'The bag handed in does not belong to her.', 'The handed-in bag has a blue ribbon and hardcover novels, whereas hers has a green pocket, a notebook, and an umbrella.', 'easy', 'ml-l-13-p1', 'Everyday Situations at the Music Conservatory & Book Fair', NULL),
('f1200000-0000-4000-8000-0000000001a7'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, I''m hoping to book Practice Room Four for two hours this afternoon, but the touch-screen outside says it''s reserved for tuning.
Attendant: Let me check the technician''s schedule. Ah, he finished tuning the upright piano in Room Four an hour ahead of time, so it''s free from three o''clock onward. I can unlock it for you now if you scan your student ID.
Student: That''s great—here''s my card.

Extract 2
Woman: Hello, is this the book fair information desk? I left my canvas tote bag by the poetry stage around midday.
Man: Someone did hand in a canvas tote a few minutes ago, though this one has a blue ribbon tied to the handle and three hardcover novels inside.
Woman: Oh, mine has a green leather pocket on the front and only a notebook and an umbrella. I''ll check the café seating area instead.

Extract 3
Announcement: Attention conservatory visitors. Because of scheduled stage-lighting checks in the Grand Recital Hall, the afternoon chamber rehearsal will not take place there today. Audience members holding free passes are invited to attend the rehearsal in the Studio Theatre on the second floor at the same time.

Extract 4
Man: Good morning, I''d like to buy two tickets for the evening author talk and a copy of the festival anthology.
Woman: Certainly. Tickets for the talk are six pounds each, and the anthology is nine pounds. If you pay by card at this counter, you can collect the signed book directly from the author''s table after the session.

Extract 5
Woman: Hey Tariq, are we still meeting at the jazz ensemble workshop at four?
Man: Actually, my violin teacher asked me to stay behind for an extra sight-reading run-through before tomorrow''s jury exam. Could we meet at the book fair''s coffee van at five-thirty instead?
Woman: Of course—good luck with the run-through, and see you at five-thirty.

Extract 6
Man: Conservatory box office, good afternoon.
Caller: Hi, I reserved two balcony seats for Friday''s cello recital under the name Alimov. Could I move them to Saturday evening?
Man: Saturday''s recital is completely sold out, I''m afraid, though we do have two front-row seats left for Sunday afternoon at three.
Caller: Sunday at three suits us even better, thank you.

Extract 7
Woman: Excuse me, is the rare-books pavilion inside the main conservatory building?
Man: No, they set it up outdoors this year because of the extra stalls. Walk out through the glass courtyard doors, turn left past the fountain, and you''ll see the white marquee right beside the south lawn.

Extract 8
Announcement: Please remember to switch all mobile phones to silent mode before entering the recording studio corridor. Even vibration alerts can be picked up by the condenser microphones during live student auditions.', NULL, 'Extract 3: Where should pass holders go for the afternoon chamber rehearsal?', '["The Grand Recital Hall","The main courtyard marquee","The Studio Theatre on the second floor","The basement practice rooms"]'::jsonb, 'The Studio Theatre on the second floor', 'Because of lighting checks in the Grand Recital Hall, the rehearsal has moved to the Studio Theatre on the second floor.', 'easy', 'ml-l-13-p1', 'Everyday Situations at the Music Conservatory & Book Fair', NULL),
('f1200000-0000-4000-8000-0000000001a8'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, I''m hoping to book Practice Room Four for two hours this afternoon, but the touch-screen outside says it''s reserved for tuning.
Attendant: Let me check the technician''s schedule. Ah, he finished tuning the upright piano in Room Four an hour ahead of time, so it''s free from three o''clock onward. I can unlock it for you now if you scan your student ID.
Student: That''s great—here''s my card.

Extract 2
Woman: Hello, is this the book fair information desk? I left my canvas tote bag by the poetry stage around midday.
Man: Someone did hand in a canvas tote a few minutes ago, though this one has a blue ribbon tied to the handle and three hardcover novels inside.
Woman: Oh, mine has a green leather pocket on the front and only a notebook and an umbrella. I''ll check the café seating area instead.

Extract 3
Announcement: Attention conservatory visitors. Because of scheduled stage-lighting checks in the Grand Recital Hall, the afternoon chamber rehearsal will not take place there today. Audience members holding free passes are invited to attend the rehearsal in the Studio Theatre on the second floor at the same time.

Extract 4
Man: Good morning, I''d like to buy two tickets for the evening author talk and a copy of the festival anthology.
Woman: Certainly. Tickets for the talk are six pounds each, and the anthology is nine pounds. If you pay by card at this counter, you can collect the signed book directly from the author''s table after the session.

Extract 5
Woman: Hey Tariq, are we still meeting at the jazz ensemble workshop at four?
Man: Actually, my violin teacher asked me to stay behind for an extra sight-reading run-through before tomorrow''s jury exam. Could we meet at the book fair''s coffee van at five-thirty instead?
Woman: Of course—good luck with the run-through, and see you at five-thirty.

Extract 6
Man: Conservatory box office, good afternoon.
Caller: Hi, I reserved two balcony seats for Friday''s cello recital under the name Alimov. Could I move them to Saturday evening?
Man: Saturday''s recital is completely sold out, I''m afraid, though we do have two front-row seats left for Sunday afternoon at three.
Caller: Sunday at three suits us even better, thank you.

Extract 7
Woman: Excuse me, is the rare-books pavilion inside the main conservatory building?
Man: No, they set it up outdoors this year because of the extra stalls. Walk out through the glass courtyard doors, turn left past the fountain, and you''ll see the white marquee right beside the south lawn.

Extract 8
Announcement: Please remember to switch all mobile phones to silent mode before entering the recording studio corridor. Even vibration alerts can be picked up by the condenser microphones during live student auditions.', NULL, 'Extract 4: How much will the man pay in total?', '["Fifteen pounds","Eighteen pounds","Twenty-one pounds","Twenty-four pounds"]'::jsonb, 'Twenty-one pounds', 'Two tickets at six pounds each (12 pounds) plus the anthology (9 pounds) equals twenty-one pounds.', 'easy', 'ml-l-13-p1', 'Everyday Situations at the Music Conservatory & Book Fair', NULL),
('f1200000-0000-4000-8000-0000000001a9'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, I''m hoping to book Practice Room Four for two hours this afternoon, but the touch-screen outside says it''s reserved for tuning.
Attendant: Let me check the technician''s schedule. Ah, he finished tuning the upright piano in Room Four an hour ahead of time, so it''s free from three o''clock onward. I can unlock it for you now if you scan your student ID.
Student: That''s great—here''s my card.

Extract 2
Woman: Hello, is this the book fair information desk? I left my canvas tote bag by the poetry stage around midday.
Man: Someone did hand in a canvas tote a few minutes ago, though this one has a blue ribbon tied to the handle and three hardcover novels inside.
Woman: Oh, mine has a green leather pocket on the front and only a notebook and an umbrella. I''ll check the café seating area instead.

Extract 3
Announcement: Attention conservatory visitors. Because of scheduled stage-lighting checks in the Grand Recital Hall, the afternoon chamber rehearsal will not take place there today. Audience members holding free passes are invited to attend the rehearsal in the Studio Theatre on the second floor at the same time.

Extract 4
Man: Good morning, I''d like to buy two tickets for the evening author talk and a copy of the festival anthology.
Woman: Certainly. Tickets for the talk are six pounds each, and the anthology is nine pounds. If you pay by card at this counter, you can collect the signed book directly from the author''s table after the session.

Extract 5
Woman: Hey Tariq, are we still meeting at the jazz ensemble workshop at four?
Man: Actually, my violin teacher asked me to stay behind for an extra sight-reading run-through before tomorrow''s jury exam. Could we meet at the book fair''s coffee van at five-thirty instead?
Woman: Of course—good luck with the run-through, and see you at five-thirty.

Extract 6
Man: Conservatory box office, good afternoon.
Caller: Hi, I reserved two balcony seats for Friday''s cello recital under the name Alimov. Could I move them to Saturday evening?
Man: Saturday''s recital is completely sold out, I''m afraid, though we do have two front-row seats left for Sunday afternoon at three.
Caller: Sunday at three suits us even better, thank you.

Extract 7
Woman: Excuse me, is the rare-books pavilion inside the main conservatory building?
Man: No, they set it up outdoors this year because of the extra stalls. Walk out through the glass courtyard doors, turn left past the fountain, and you''ll see the white marquee right beside the south lawn.

Extract 8
Announcement: Please remember to switch all mobile phones to silent mode before entering the recording studio corridor. Even vibration alerts can be picked up by the condenser microphones during live student auditions.', NULL, 'Extract 5: Why does Tariq want to postpone meeting his friend?', '["He has an extra violin practice session.","The jazz workshop was cancelled.","He needs to buy a gift at the book fair.","His jury exam was moved to four o''clock."]'::jsonb, 'He has an extra violin practice session.', 'Tariq says his violin teacher asked him to stay for an extra sight-reading run-through.', 'easy', 'ml-l-13-p1', 'Everyday Situations at the Music Conservatory & Book Fair', NULL),
('f1200000-0000-4000-8000-0000000001aa'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, I''m hoping to book Practice Room Four for two hours this afternoon, but the touch-screen outside says it''s reserved for tuning.
Attendant: Let me check the technician''s schedule. Ah, he finished tuning the upright piano in Room Four an hour ahead of time, so it''s free from three o''clock onward. I can unlock it for you now if you scan your student ID.
Student: That''s great—here''s my card.

Extract 2
Woman: Hello, is this the book fair information desk? I left my canvas tote bag by the poetry stage around midday.
Man: Someone did hand in a canvas tote a few minutes ago, though this one has a blue ribbon tied to the handle and three hardcover novels inside.
Woman: Oh, mine has a green leather pocket on the front and only a notebook and an umbrella. I''ll check the café seating area instead.

Extract 3
Announcement: Attention conservatory visitors. Because of scheduled stage-lighting checks in the Grand Recital Hall, the afternoon chamber rehearsal will not take place there today. Audience members holding free passes are invited to attend the rehearsal in the Studio Theatre on the second floor at the same time.

Extract 4
Man: Good morning, I''d like to buy two tickets for the evening author talk and a copy of the festival anthology.
Woman: Certainly. Tickets for the talk are six pounds each, and the anthology is nine pounds. If you pay by card at this counter, you can collect the signed book directly from the author''s table after the session.

Extract 5
Woman: Hey Tariq, are we still meeting at the jazz ensemble workshop at four?
Man: Actually, my violin teacher asked me to stay behind for an extra sight-reading run-through before tomorrow''s jury exam. Could we meet at the book fair''s coffee van at five-thirty instead?
Woman: Of course—good luck with the run-through, and see you at five-thirty.

Extract 6
Man: Conservatory box office, good afternoon.
Caller: Hi, I reserved two balcony seats for Friday''s cello recital under the name Alimov. Could I move them to Saturday evening?
Man: Saturday''s recital is completely sold out, I''m afraid, though we do have two front-row seats left for Sunday afternoon at three.
Caller: Sunday at three suits us even better, thank you.

Extract 7
Woman: Excuse me, is the rare-books pavilion inside the main conservatory building?
Man: No, they set it up outdoors this year because of the extra stalls. Walk out through the glass courtyard doors, turn left past the fountain, and you''ll see the white marquee right beside the south lawn.

Extract 8
Announcement: Please remember to switch all mobile phones to silent mode before entering the recording studio corridor. Even vibration alerts can be picked up by the condenser microphones during live student auditions.', NULL, 'Extract 6: When will the caller attend the cello recital?', '["Friday evening","Saturday evening","Sunday afternoon","Sunday evening"]'::jsonb, 'Sunday afternoon', 'Saturday is sold out, so the caller accepts two seats for Sunday afternoon at three.', 'easy', 'ml-l-13-p1', 'Everyday Situations at the Music Conservatory & Book Fair', NULL),
('f1200000-0000-4000-8000-0000000001ab'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, I''m hoping to book Practice Room Four for two hours this afternoon, but the touch-screen outside says it''s reserved for tuning.
Attendant: Let me check the technician''s schedule. Ah, he finished tuning the upright piano in Room Four an hour ahead of time, so it''s free from three o''clock onward. I can unlock it for you now if you scan your student ID.
Student: That''s great—here''s my card.

Extract 2
Woman: Hello, is this the book fair information desk? I left my canvas tote bag by the poetry stage around midday.
Man: Someone did hand in a canvas tote a few minutes ago, though this one has a blue ribbon tied to the handle and three hardcover novels inside.
Woman: Oh, mine has a green leather pocket on the front and only a notebook and an umbrella. I''ll check the café seating area instead.

Extract 3
Announcement: Attention conservatory visitors. Because of scheduled stage-lighting checks in the Grand Recital Hall, the afternoon chamber rehearsal will not take place there today. Audience members holding free passes are invited to attend the rehearsal in the Studio Theatre on the second floor at the same time.

Extract 4
Man: Good morning, I''d like to buy two tickets for the evening author talk and a copy of the festival anthology.
Woman: Certainly. Tickets for the talk are six pounds each, and the anthology is nine pounds. If you pay by card at this counter, you can collect the signed book directly from the author''s table after the session.

Extract 5
Woman: Hey Tariq, are we still meeting at the jazz ensemble workshop at four?
Man: Actually, my violin teacher asked me to stay behind for an extra sight-reading run-through before tomorrow''s jury exam. Could we meet at the book fair''s coffee van at five-thirty instead?
Woman: Of course—good luck with the run-through, and see you at five-thirty.

Extract 6
Man: Conservatory box office, good afternoon.
Caller: Hi, I reserved two balcony seats for Friday''s cello recital under the name Alimov. Could I move them to Saturday evening?
Man: Saturday''s recital is completely sold out, I''m afraid, though we do have two front-row seats left for Sunday afternoon at three.
Caller: Sunday at three suits us even better, thank you.

Extract 7
Woman: Excuse me, is the rare-books pavilion inside the main conservatory building?
Man: No, they set it up outdoors this year because of the extra stalls. Walk out through the glass courtyard doors, turn left past the fountain, and you''ll see the white marquee right beside the south lawn.

Extract 8
Announcement: Please remember to switch all mobile phones to silent mode before entering the recording studio corridor. Even vibration alerts can be picked up by the condenser microphones during live student auditions.', NULL, 'Extract 7: Where is the rare-books pavilion located?', '["Inside the main conservatory lobby","In a white marquee beside the south lawn","Directly across from the fountain","On the upper floor of the conservatory"]'::jsonb, 'In a white marquee beside the south lawn', 'The man directs her past the fountain to the white marquee right beside the south lawn.', 'easy', 'ml-l-13-p1', 'Everyday Situations at the Music Conservatory & Book Fair', NULL),
('f1200000-0000-4000-8000-0000000001ac'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Student: Excuse me, I''m hoping to book Practice Room Four for two hours this afternoon, but the touch-screen outside says it''s reserved for tuning.
Attendant: Let me check the technician''s schedule. Ah, he finished tuning the upright piano in Room Four an hour ahead of time, so it''s free from three o''clock onward. I can unlock it for you now if you scan your student ID.
Student: That''s great—here''s my card.

Extract 2
Woman: Hello, is this the book fair information desk? I left my canvas tote bag by the poetry stage around midday.
Man: Someone did hand in a canvas tote a few minutes ago, though this one has a blue ribbon tied to the handle and three hardcover novels inside.
Woman: Oh, mine has a green leather pocket on the front and only a notebook and an umbrella. I''ll check the café seating area instead.

Extract 3
Announcement: Attention conservatory visitors. Because of scheduled stage-lighting checks in the Grand Recital Hall, the afternoon chamber rehearsal will not take place there today. Audience members holding free passes are invited to attend the rehearsal in the Studio Theatre on the second floor at the same time.

Extract 4
Man: Good morning, I''d like to buy two tickets for the evening author talk and a copy of the festival anthology.
Woman: Certainly. Tickets for the talk are six pounds each, and the anthology is nine pounds. If you pay by card at this counter, you can collect the signed book directly from the author''s table after the session.

Extract 5
Woman: Hey Tariq, are we still meeting at the jazz ensemble workshop at four?
Man: Actually, my violin teacher asked me to stay behind for an extra sight-reading run-through before tomorrow''s jury exam. Could we meet at the book fair''s coffee van at five-thirty instead?
Woman: Of course—good luck with the run-through, and see you at five-thirty.

Extract 6
Man: Conservatory box office, good afternoon.
Caller: Hi, I reserved two balcony seats for Friday''s cello recital under the name Alimov. Could I move them to Saturday evening?
Man: Saturday''s recital is completely sold out, I''m afraid, though we do have two front-row seats left for Sunday afternoon at three.
Caller: Sunday at three suits us even better, thank you.

Extract 7
Woman: Excuse me, is the rare-books pavilion inside the main conservatory building?
Man: No, they set it up outdoors this year because of the extra stalls. Walk out through the glass courtyard doors, turn left past the fountain, and you''ll see the white marquee right beside the south lawn.

Extract 8
Announcement: Please remember to switch all mobile phones to silent mode before entering the recording studio corridor. Even vibration alerts can be picked up by the condenser microphones during live student auditions.', NULL, 'Extract 8: Why must visitors silence their phones completely near the studio corridor?', '["Phones interfere with Wi-Fi signals.","Audition judges forbid any electronic devices.","Microphones can detect even phone vibrations.","Recording equipment is damaged by mobile signals."]'::jsonb, 'Microphones can detect even phone vibrations.', 'The announcement warns that even vibration alerts can be picked up by the condenser microphones.', 'easy', 'ml-l-13-p1', 'Everyday Situations at the Music Conservatory & Book Fair', NULL),
('f1200000-0000-4000-8000-0000000001ad'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the joint briefing for our Music Conservatory Open Day and Annual Book Fair. Before the doors open to the public, please note a few late adjustments to the printed schedule.

First, the opening brass fanfare was listed on our posters for nine-fifteen, but the ensemble''s percussionist is delayed on the morning train, so we have moved it to ten o''clock on the front steps. Visitors arriving early can browse the secondhand paperback tables right away.

Second, at the volunteer check-in desk, we initially planned to issue orange badges, yet the printing company delivered the wrong box. Instead, every steward should wear a silver badge so guests can spot you easily in the crowds.

Third, the children''s storytelling hour has outgrown the small reading nook. Rather than hosting it in the conservatory library, we have relocated the session to the glasshouse, which offers plenty of cushions and shade.

Fourth, Professor Azizova''s lecture on Central Asian folk melodies will take place at two-thirty in Room Twelve. Last year we charged a small admission fee, but thanks to a cultural foundation grant, attendance is completely free today, though seating is capped at forty guests.

Fifth, please remind authors and musicians who need to store heavy instrument cases or boxes of books that the supervised cloakroom stays open until seven in the evening. Items must be collected before then because the building alarm activates automatically.

Finally, if anyone asks about the charity book swap, tell them they can exchange up to five paperbacks at the gazebo near the north gate, provided every book is in clean condition.', NULL, 'The opening brass fanfare will now begin at ______ a.m. on the front steps. (ONE WORD AND/OR A NUMBER)', NULL, 'ten', 'Although posters say 9:15, the speaker explains it has been moved to ten o''clock.', 'easy', 'ml-l-13-p2', 'Book Fair & Conservatory Open Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000001ae'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the joint briefing for our Music Conservatory Open Day and Annual Book Fair. Before the doors open to the public, please note a few late adjustments to the printed schedule.

First, the opening brass fanfare was listed on our posters for nine-fifteen, but the ensemble''s percussionist is delayed on the morning train, so we have moved it to ten o''clock on the front steps. Visitors arriving early can browse the secondhand paperback tables right away.

Second, at the volunteer check-in desk, we initially planned to issue orange badges, yet the printing company delivered the wrong box. Instead, every steward should wear a silver badge so guests can spot you easily in the crowds.

Third, the children''s storytelling hour has outgrown the small reading nook. Rather than hosting it in the conservatory library, we have relocated the session to the glasshouse, which offers plenty of cushions and shade.

Fourth, Professor Azizova''s lecture on Central Asian folk melodies will take place at two-thirty in Room Twelve. Last year we charged a small admission fee, but thanks to a cultural foundation grant, attendance is completely free today, though seating is capped at forty guests.

Fifth, please remind authors and musicians who need to store heavy instrument cases or boxes of books that the supervised cloakroom stays open until seven in the evening. Items must be collected before then because the building alarm activates automatically.

Finally, if anyone asks about the charity book swap, tell them they can exchange up to five paperbacks at the gazebo near the north gate, provided every book is in clean condition.', NULL, 'Every steward is asked to wear a ______ badge for visibility. (ONE WORD AND/OR A NUMBER)', NULL, 'silver', 'Instead of orange badges, every steward should wear a silver badge.', 'easy', 'ml-l-13-p2', 'Book Fair & Conservatory Open Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000001af'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the joint briefing for our Music Conservatory Open Day and Annual Book Fair. Before the doors open to the public, please note a few late adjustments to the printed schedule.

First, the opening brass fanfare was listed on our posters for nine-fifteen, but the ensemble''s percussionist is delayed on the morning train, so we have moved it to ten o''clock on the front steps. Visitors arriving early can browse the secondhand paperback tables right away.

Second, at the volunteer check-in desk, we initially planned to issue orange badges, yet the printing company delivered the wrong box. Instead, every steward should wear a silver badge so guests can spot you easily in the crowds.

Third, the children''s storytelling hour has outgrown the small reading nook. Rather than hosting it in the conservatory library, we have relocated the session to the glasshouse, which offers plenty of cushions and shade.

Fourth, Professor Azizova''s lecture on Central Asian folk melodies will take place at two-thirty in Room Twelve. Last year we charged a small admission fee, but thanks to a cultural foundation grant, attendance is completely free today, though seating is capped at forty guests.

Fifth, please remind authors and musicians who need to store heavy instrument cases or boxes of books that the supervised cloakroom stays open until seven in the evening. Items must be collected before then because the building alarm activates automatically.

Finally, if anyone asks about the charity book swap, tell them they can exchange up to five paperbacks at the gazebo near the north gate, provided every book is in clean condition.', NULL, 'The children''s storytelling hour has been moved to the ______. (ONE WORD AND/OR A NUMBER)', NULL, 'glasshouse', 'The session has been relocated from the library to the glasshouse.', 'easy', 'ml-l-13-p2', 'Book Fair & Conservatory Open Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000001b0'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the joint briefing for our Music Conservatory Open Day and Annual Book Fair. Before the doors open to the public, please note a few late adjustments to the printed schedule.

First, the opening brass fanfare was listed on our posters for nine-fifteen, but the ensemble''s percussionist is delayed on the morning train, so we have moved it to ten o''clock on the front steps. Visitors arriving early can browse the secondhand paperback tables right away.

Second, at the volunteer check-in desk, we initially planned to issue orange badges, yet the printing company delivered the wrong box. Instead, every steward should wear a silver badge so guests can spot you easily in the crowds.

Third, the children''s storytelling hour has outgrown the small reading nook. Rather than hosting it in the conservatory library, we have relocated the session to the glasshouse, which offers plenty of cushions and shade.

Fourth, Professor Azizova''s lecture on Central Asian folk melodies will take place at two-thirty in Room Twelve. Last year we charged a small admission fee, but thanks to a cultural foundation grant, attendance is completely free today, though seating is capped at forty guests.

Fifth, please remind authors and musicians who need to store heavy instrument cases or boxes of books that the supervised cloakroom stays open until seven in the evening. Items must be collected before then because the building alarm activates automatically.

Finally, if anyone asks about the charity book swap, tell them they can exchange up to five paperbacks at the gazebo near the north gate, provided every book is in clean condition.', NULL, 'Professor Azizova''s lecture will be held in Room ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Twelve', 'The lecture takes place at 2:30 in Room Twelve.', 'easy', 'ml-l-13-p2', 'Book Fair & Conservatory Open Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000001b1'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the joint briefing for our Music Conservatory Open Day and Annual Book Fair. Before the doors open to the public, please note a few late adjustments to the printed schedule.

First, the opening brass fanfare was listed on our posters for nine-fifteen, but the ensemble''s percussionist is delayed on the morning train, so we have moved it to ten o''clock on the front steps. Visitors arriving early can browse the secondhand paperback tables right away.

Second, at the volunteer check-in desk, we initially planned to issue orange badges, yet the printing company delivered the wrong box. Instead, every steward should wear a silver badge so guests can spot you easily in the crowds.

Third, the children''s storytelling hour has outgrown the small reading nook. Rather than hosting it in the conservatory library, we have relocated the session to the glasshouse, which offers plenty of cushions and shade.

Fourth, Professor Azizova''s lecture on Central Asian folk melodies will take place at two-thirty in Room Twelve. Last year we charged a small admission fee, but thanks to a cultural foundation grant, attendance is completely free today, though seating is capped at forty guests.

Fifth, please remind authors and musicians who need to store heavy instrument cases or boxes of books that the supervised cloakroom stays open until seven in the evening. Items must be collected before then because the building alarm activates automatically.

Finally, if anyone asks about the charity book swap, tell them they can exchange up to five paperbacks at the gazebo near the north gate, provided every book is in clean condition.', NULL, 'Seating for the folk melodies lecture is limited to ______ guests. (ONE WORD AND/OR A NUMBER)', NULL, 'forty', 'The speaker notes that seating is capped at forty guests.', 'easy', 'ml-l-13-p2', 'Book Fair & Conservatory Open Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000001b2'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning, everyone, and welcome to the joint briefing for our Music Conservatory Open Day and Annual Book Fair. Before the doors open to the public, please note a few late adjustments to the printed schedule.

First, the opening brass fanfare was listed on our posters for nine-fifteen, but the ensemble''s percussionist is delayed on the morning train, so we have moved it to ten o''clock on the front steps. Visitors arriving early can browse the secondhand paperback tables right away.

Second, at the volunteer check-in desk, we initially planned to issue orange badges, yet the printing company delivered the wrong box. Instead, every steward should wear a silver badge so guests can spot you easily in the crowds.

Third, the children''s storytelling hour has outgrown the small reading nook. Rather than hosting it in the conservatory library, we have relocated the session to the glasshouse, which offers plenty of cushions and shade.

Fourth, Professor Azizova''s lecture on Central Asian folk melodies will take place at two-thirty in Room Twelve. Last year we charged a small admission fee, but thanks to a cultural foundation grant, attendance is completely free today, though seating is capped at forty guests.

Fifth, please remind authors and musicians who need to store heavy instrument cases or boxes of books that the supervised cloakroom stays open until seven in the evening. Items must be collected before then because the building alarm activates automatically.

Finally, if anyone asks about the charity book swap, tell them they can exchange up to five paperbacks at the gazebo near the north gate, provided every book is in clean condition.', NULL, 'Visitors may exchange up to ______ clean paperbacks at the charity book swap. (ONE WORD AND/OR A NUMBER)', NULL, 'five', 'Guests can exchange up to five paperbacks at the gazebo near the north gate.', 'easy', 'ml-l-13-p2', 'Book Fair & Conservatory Open Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000001b3'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I came mainly for the independent publishers'' stalls, and I was genuinely impressed by how thoughtfully the layout was planned. Instead of cramming every table into one noisy hall, they placed the poetry and translated-fiction stands in quieter alcoves near the courtyard. I could actually chat with editors about upcoming releases without shouting over a brass band, which made browsing far more enjoyable than at previous city fairs.

Speaker 2: To be honest, the ticketed evening concert left me a bit frustrated. The chamber orchestra itself played brilliantly, of course, but the programme started twenty-five minutes late with no explanation from the stage. Because of that delay, I missed my last commuter train home and had to pay for a taxi. A simple announcement or an earlier start time would have prevented the whole hassle.

Speaker 3: What stood out for me was the panel pairing a film composer with a historical novelist. I hadn''t expected two people from such different fields to share so many habits, yet hearing them compare how they build tension—one through silence and chords, the other through pacing and dialogue—gave me fresh ideas for my own songwriting. I took three pages of notes during that single hour.

Speaker 4: I brought my nine-year-old nephew along, assuming there would be plenty of hands-on activities, since the flyer promised a family-friendly afternoon. While the instrument petting zoo was fun, almost every book-binding workshop required pre-registration weeks in advance, and there were no spare places on the day. We ended up wandering around for an hour before heading home earlier than planned.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Poor timekeeping caused an inconvenient journey home.
B. Hearing experts from different arts compare methods was inspiring.
C. Separating noisy events from book stalls improved the atmosphere.
D. Popular children''s workshops lacked walk-in availability.
E. Acoustic problems ruined the sound quality in the main hall.
F. Food and drink prices inside the venue were unreasonably high.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 1 praises the layout that placed poetry and fiction stalls in quieter alcoves away from loud music.', 'medium', 'ml-l-13-p3', 'Visitor Reactions to the Evening Literary & Music Festival', NULL),
('f1200000-0000-4000-8000-0000000001b4'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I came mainly for the independent publishers'' stalls, and I was genuinely impressed by how thoughtfully the layout was planned. Instead of cramming every table into one noisy hall, they placed the poetry and translated-fiction stands in quieter alcoves near the courtyard. I could actually chat with editors about upcoming releases without shouting over a brass band, which made browsing far more enjoyable than at previous city fairs.

Speaker 2: To be honest, the ticketed evening concert left me a bit frustrated. The chamber orchestra itself played brilliantly, of course, but the programme started twenty-five minutes late with no explanation from the stage. Because of that delay, I missed my last commuter train home and had to pay for a taxi. A simple announcement or an earlier start time would have prevented the whole hassle.

Speaker 3: What stood out for me was the panel pairing a film composer with a historical novelist. I hadn''t expected two people from such different fields to share so many habits, yet hearing them compare how they build tension—one through silence and chords, the other through pacing and dialogue—gave me fresh ideas for my own songwriting. I took three pages of notes during that single hour.

Speaker 4: I brought my nine-year-old nephew along, assuming there would be plenty of hands-on activities, since the flyer promised a family-friendly afternoon. While the instrument petting zoo was fun, almost every book-binding workshop required pre-registration weeks in advance, and there were no spare places on the day. We ended up wandering around for an hour before heading home earlier than planned.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Poor timekeeping caused an inconvenient journey home.
B. Hearing experts from different arts compare methods was inspiring.
C. Separating noisy events from book stalls improved the atmosphere.
D. Popular children''s workshops lacked walk-in availability.
E. Acoustic problems ruined the sound quality in the main hall.
F. Food and drink prices inside the venue were unreasonably high.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 2 says the concert started 25 minutes late, causing them to miss their last train and pay for a taxi.', 'medium', 'ml-l-13-p3', 'Visitor Reactions to the Evening Literary & Music Festival', NULL),
('f1200000-0000-4000-8000-0000000001b5'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I came mainly for the independent publishers'' stalls, and I was genuinely impressed by how thoughtfully the layout was planned. Instead of cramming every table into one noisy hall, they placed the poetry and translated-fiction stands in quieter alcoves near the courtyard. I could actually chat with editors about upcoming releases without shouting over a brass band, which made browsing far more enjoyable than at previous city fairs.

Speaker 2: To be honest, the ticketed evening concert left me a bit frustrated. The chamber orchestra itself played brilliantly, of course, but the programme started twenty-five minutes late with no explanation from the stage. Because of that delay, I missed my last commuter train home and had to pay for a taxi. A simple announcement or an earlier start time would have prevented the whole hassle.

Speaker 3: What stood out for me was the panel pairing a film composer with a historical novelist. I hadn''t expected two people from such different fields to share so many habits, yet hearing them compare how they build tension—one through silence and chords, the other through pacing and dialogue—gave me fresh ideas for my own songwriting. I took three pages of notes during that single hour.

Speaker 4: I brought my nine-year-old nephew along, assuming there would be plenty of hands-on activities, since the flyer promised a family-friendly afternoon. While the instrument petting zoo was fun, almost every book-binding workshop required pre-registration weeks in advance, and there were no spare places on the day. We ended up wandering around for an hour before heading home earlier than planned.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Poor timekeeping caused an inconvenient journey home.
B. Hearing experts from different arts compare methods was inspiring.
C. Separating noisy events from book stalls improved the atmosphere.
D. Popular children''s workshops lacked walk-in availability.
E. Acoustic problems ruined the sound quality in the main hall.
F. Food and drink prices inside the venue were unreasonably high.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 3 found the discussion between a film composer and a historical novelist inspiring for songwriting.', 'medium', 'ml-l-13-p3', 'Visitor Reactions to the Evening Literary & Music Festival', NULL),
('f1200000-0000-4000-8000-0000000001b6'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I came mainly for the independent publishers'' stalls, and I was genuinely impressed by how thoughtfully the layout was planned. Instead of cramming every table into one noisy hall, they placed the poetry and translated-fiction stands in quieter alcoves near the courtyard. I could actually chat with editors about upcoming releases without shouting over a brass band, which made browsing far more enjoyable than at previous city fairs.

Speaker 2: To be honest, the ticketed evening concert left me a bit frustrated. The chamber orchestra itself played brilliantly, of course, but the programme started twenty-five minutes late with no explanation from the stage. Because of that delay, I missed my last commuter train home and had to pay for a taxi. A simple announcement or an earlier start time would have prevented the whole hassle.

Speaker 3: What stood out for me was the panel pairing a film composer with a historical novelist. I hadn''t expected two people from such different fields to share so many habits, yet hearing them compare how they build tension—one through silence and chords, the other through pacing and dialogue—gave me fresh ideas for my own songwriting. I took three pages of notes during that single hour.

Speaker 4: I brought my nine-year-old nephew along, assuming there would be plenty of hands-on activities, since the flyer promised a family-friendly afternoon. While the instrument petting zoo was fun, almost every book-binding workshop required pre-registration weeks in advance, and there were no spare places on the day. We ended up wandering around for an hour before heading home earlier than planned.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Poor timekeeping caused an inconvenient journey home.
B. Hearing experts from different arts compare methods was inspiring.
C. Separating noisy events from book stalls improved the atmosphere.
D. Popular children''s workshops lacked walk-in availability.
E. Acoustic problems ruined the sound quality in the main hall.
F. Food and drink prices inside the venue were unreasonably high.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 4 notes that book-binding workshops required advance booking and had no spare places on the day.', 'medium', 'ml-l-13-p3', 'Visitor Reactions to the Evening Literary & Music Festival', NULL),
('f1200000-0000-4000-8000-0000000001b7'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Conservatory Courtyard for this weekend''s Book Fair! Let''s orient ourselves on your site map before the author signings begin.

You''ve entered through the South Gate at the bottom center of the plan, right beside the Information Kiosk. Directly ahead is the paved Fountain Plaza, and to your left in the bottom-left corner lies the shaded Outdoor Reading Lawn.

If you''re dropping off coats or instrument cases, turn immediately right as you pass the Information Kiosk—the Cloakroom & Bag Check occupies the bottom-right space, convenient for visitors arriving from the tram stop.

Now walk back to the Fountain Plaza and follow the western walkway along your left. Just above the Outdoor Reading Lawn in the middle-left area is the Independent Press Pavilion, where twenty small publishers have set up tables. Keep walking straight north past that pavilion into the top-left corner, and you''ll reach the Rare & Antiquarian Books Tent, which is climate-controlled.

Returning to the middle of the grounds, right in the center above the Fountain Plaza stands the Acoustic Stage, where folk musicians perform every hour. Directly behind the stage at the very top-center of the map is the Children''s Storytelling Marquee, easily recognized by its colourful bunting.

Finally, head over to the eastern side on your right. In the middle-right space, directly opposite the Independent Press Pavilion across the plaza, you''ll find the Author Signing Terrace. And if you continue up into the top-right corner, you''ll reach the Sheet Music & Vinyl Stall, always popular with conservatory students.', NULL, 'Where is the Cloakroom & Bag Check located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right from the Information Kiosk leads to the bottom-right space, Zone G.', 'medium', 'ml-l-13-p4', 'Conservatory Courtyard & Book Fair Grounds Map', '{"title":"Conservatory Courtyard & Book Fair — Site Plan","entrance":"South Gate (Bottom Center)","landmarks":["Information Kiosk (just inside South Gate)","Fountain Plaza (center-bottom)","Outdoor Reading Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the lawn"},{"label":"B","position":"top-center","hint":"Directly north of the central pavilion"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West walkway, just above the Outdoor Reading Lawn"},{"label":"E","position":"center","hint":"Central space above Fountain Plaza"},{"label":"F","position":"middle-right","hint":"East walkway, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001b8'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Conservatory Courtyard for this weekend''s Book Fair! Let''s orient ourselves on your site map before the author signings begin.

You''ve entered through the South Gate at the bottom center of the plan, right beside the Information Kiosk. Directly ahead is the paved Fountain Plaza, and to your left in the bottom-left corner lies the shaded Outdoor Reading Lawn.

If you''re dropping off coats or instrument cases, turn immediately right as you pass the Information Kiosk—the Cloakroom & Bag Check occupies the bottom-right space, convenient for visitors arriving from the tram stop.

Now walk back to the Fountain Plaza and follow the western walkway along your left. Just above the Outdoor Reading Lawn in the middle-left area is the Independent Press Pavilion, where twenty small publishers have set up tables. Keep walking straight north past that pavilion into the top-left corner, and you''ll reach the Rare & Antiquarian Books Tent, which is climate-controlled.

Returning to the middle of the grounds, right in the center above the Fountain Plaza stands the Acoustic Stage, where folk musicians perform every hour. Directly behind the stage at the very top-center of the map is the Children''s Storytelling Marquee, easily recognized by its colourful bunting.

Finally, head over to the eastern side on your right. In the middle-right space, directly opposite the Independent Press Pavilion across the plaza, you''ll find the Author Signing Terrace. And if you continue up into the top-right corner, you''ll reach the Sheet Music & Vinyl Stall, always popular with conservatory students.', NULL, 'Which zone represents the Independent Press Pavilion?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Just above the Outdoor Reading Lawn in the middle-left area is Zone D.', 'medium', 'ml-l-13-p4', 'Conservatory Courtyard & Book Fair Grounds Map', '{"title":"Conservatory Courtyard & Book Fair — Site Plan","entrance":"South Gate (Bottom Center)","landmarks":["Information Kiosk (just inside South Gate)","Fountain Plaza (center-bottom)","Outdoor Reading Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the lawn"},{"label":"B","position":"top-center","hint":"Directly north of the central pavilion"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West walkway, just above the Outdoor Reading Lawn"},{"label":"E","position":"center","hint":"Central space above Fountain Plaza"},{"label":"F","position":"middle-right","hint":"East walkway, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001b9'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Conservatory Courtyard for this weekend''s Book Fair! Let''s orient ourselves on your site map before the author signings begin.

You''ve entered through the South Gate at the bottom center of the plan, right beside the Information Kiosk. Directly ahead is the paved Fountain Plaza, and to your left in the bottom-left corner lies the shaded Outdoor Reading Lawn.

If you''re dropping off coats or instrument cases, turn immediately right as you pass the Information Kiosk—the Cloakroom & Bag Check occupies the bottom-right space, convenient for visitors arriving from the tram stop.

Now walk back to the Fountain Plaza and follow the western walkway along your left. Just above the Outdoor Reading Lawn in the middle-left area is the Independent Press Pavilion, where twenty small publishers have set up tables. Keep walking straight north past that pavilion into the top-left corner, and you''ll reach the Rare & Antiquarian Books Tent, which is climate-controlled.

Returning to the middle of the grounds, right in the center above the Fountain Plaza stands the Acoustic Stage, where folk musicians perform every hour. Directly behind the stage at the very top-center of the map is the Children''s Storytelling Marquee, easily recognized by its colourful bunting.

Finally, head over to the eastern side on your right. In the middle-right space, directly opposite the Independent Press Pavilion across the plaza, you''ll find the Author Signing Terrace. And if you continue up into the top-right corner, you''ll reach the Sheet Music & Vinyl Stall, always popular with conservatory students.', NULL, 'Where can visitors find the Rare & Antiquarian Books Tent?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Walking north past the Independent Press Pavilion into the top-left corner leads to Zone A.', 'medium', 'ml-l-13-p4', 'Conservatory Courtyard & Book Fair Grounds Map', '{"title":"Conservatory Courtyard & Book Fair — Site Plan","entrance":"South Gate (Bottom Center)","landmarks":["Information Kiosk (just inside South Gate)","Fountain Plaza (center-bottom)","Outdoor Reading Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the lawn"},{"label":"B","position":"top-center","hint":"Directly north of the central pavilion"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West walkway, just above the Outdoor Reading Lawn"},{"label":"E","position":"center","hint":"Central space above Fountain Plaza"},{"label":"F","position":"middle-right","hint":"East walkway, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001ba'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Conservatory Courtyard for this weekend''s Book Fair! Let''s orient ourselves on your site map before the author signings begin.

You''ve entered through the South Gate at the bottom center of the plan, right beside the Information Kiosk. Directly ahead is the paved Fountain Plaza, and to your left in the bottom-left corner lies the shaded Outdoor Reading Lawn.

If you''re dropping off coats or instrument cases, turn immediately right as you pass the Information Kiosk—the Cloakroom & Bag Check occupies the bottom-right space, convenient for visitors arriving from the tram stop.

Now walk back to the Fountain Plaza and follow the western walkway along your left. Just above the Outdoor Reading Lawn in the middle-left area is the Independent Press Pavilion, where twenty small publishers have set up tables. Keep walking straight north past that pavilion into the top-left corner, and you''ll reach the Rare & Antiquarian Books Tent, which is climate-controlled.

Returning to the middle of the grounds, right in the center above the Fountain Plaza stands the Acoustic Stage, where folk musicians perform every hour. Directly behind the stage at the very top-center of the map is the Children''s Storytelling Marquee, easily recognized by its colourful bunting.

Finally, head over to the eastern side on your right. In the middle-right space, directly opposite the Independent Press Pavilion across the plaza, you''ll find the Author Signing Terrace. And if you continue up into the top-right corner, you''ll reach the Sheet Music & Vinyl Stall, always popular with conservatory students.', NULL, 'Which zone is the Children''s Storytelling Marquee?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the central Acoustic Stage (E) at the top-center is Zone B.', 'medium', 'ml-l-13-p4', 'Conservatory Courtyard & Book Fair Grounds Map', '{"title":"Conservatory Courtyard & Book Fair — Site Plan","entrance":"South Gate (Bottom Center)","landmarks":["Information Kiosk (just inside South Gate)","Fountain Plaza (center-bottom)","Outdoor Reading Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the lawn"},{"label":"B","position":"top-center","hint":"Directly north of the central pavilion"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West walkway, just above the Outdoor Reading Lawn"},{"label":"E","position":"center","hint":"Central space above Fountain Plaza"},{"label":"F","position":"middle-right","hint":"East walkway, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001bb'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Conservatory Courtyard for this weekend''s Book Fair! Let''s orient ourselves on your site map before the author signings begin.

You''ve entered through the South Gate at the bottom center of the plan, right beside the Information Kiosk. Directly ahead is the paved Fountain Plaza, and to your left in the bottom-left corner lies the shaded Outdoor Reading Lawn.

If you''re dropping off coats or instrument cases, turn immediately right as you pass the Information Kiosk—the Cloakroom & Bag Check occupies the bottom-right space, convenient for visitors arriving from the tram stop.

Now walk back to the Fountain Plaza and follow the western walkway along your left. Just above the Outdoor Reading Lawn in the middle-left area is the Independent Press Pavilion, where twenty small publishers have set up tables. Keep walking straight north past that pavilion into the top-left corner, and you''ll reach the Rare & Antiquarian Books Tent, which is climate-controlled.

Returning to the middle of the grounds, right in the center above the Fountain Plaza stands the Acoustic Stage, where folk musicians perform every hour. Directly behind the stage at the very top-center of the map is the Children''s Storytelling Marquee, easily recognized by its colourful bunting.

Finally, head over to the eastern side on your right. In the middle-right space, directly opposite the Independent Press Pavilion across the plaza, you''ll find the Author Signing Terrace. And if you continue up into the top-right corner, you''ll reach the Sheet Music & Vinyl Stall, always popular with conservatory students.', NULL, 'Where is the Author Signing Terrace situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right space directly opposite the Independent Press Pavilion (D) is Zone F.', 'medium', 'ml-l-13-p4', 'Conservatory Courtyard & Book Fair Grounds Map', '{"title":"Conservatory Courtyard & Book Fair — Site Plan","entrance":"South Gate (Bottom Center)","landmarks":["Information Kiosk (just inside South Gate)","Fountain Plaza (center-bottom)","Outdoor Reading Lawn (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the lawn"},{"label":"B","position":"top-center","hint":"Directly north of the central pavilion"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West walkway, just above the Outdoor Reading Lawn"},{"label":"E","position":"center","hint":"Central space above Fountain Plaza"},{"label":"F","position":"middle-right","hint":"East walkway, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gate"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000001bc'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Editor: Thanks for sending over the revised manuscript, Daniel. The chapters on nineteenth-century choral societies are much tighter now, though I''m still concerned about the opening section.
Daniel: Really? I thought readers would appreciate the detailed tour of European concert halls before we dive into the composers themselves.
Editor: The descriptions are vivid, certainly, yet thirty pages of architectural history before a single musical example appears may test a general reader''s patience. What if we condense that into a brisk eight-page prologue and weave the remaining hall details into the composer chapters?
Daniel: That makes sense—it keeps the momentum going without losing the atmosphere.

Extract 2
Dean: Miriam, we need to review the budget for our conservatory''s digital sheet-music archive. Licensing fees from major publishers rose fourteen percent this year, and the board wants us to avoid cutting student ensemble funding.
Miriam: I''ve analysed last semester''s download logs. Nearly a third of our annual subscription budget goes to a bundle of contemporary orchestral scores that only two postgraduate students accessed all year. If we switch those specific titles to pay-per-use requests and keep the core subscription for chamber and solo repertoire, we save enough to cover the fee hike.
Dean: Would that delay students who need a score urgently for a masterclass?
Miriam: Not at all—single-title digital licences clear within two hours of library approval.

Extract 3
Student: Professor, I''m worried about my chamber trio''s recital next Thursday. Our cellist insists on playing the finale at a much faster tempo than we practised last month, and it''s throwing off my piano entries.
Professor: Have you discussed why he wants to push the pace? Sometimes string players speed up when they''re nervous about sustaining long bow strokes.
Student: Actually, he says the faster tempo sounds more exciting for the audience, whereas I feel it blurs the inner harmonies.
Professor: Bring both recordings to tomorrow''s coaching session. Hearing yourselves back side by side usually settles tempo disputes far faster than arguing across the music stand.', NULL, 'Extract 1: Why does the editor want to shorten the opening section?', '["The architectural facts are inaccurate.","It delays the introduction of musical content too long.","The publisher cannot afford to print extra pages.","Readers prefer illustrations to written descriptions."]'::jsonb, 'It delays the introduction of musical content too long.', 'The editor says thirty pages of architectural history before a musical example may test a general reader''s patience.', 'medium', 'ml-l-13-p5', 'Conversations on Music Publishing & Conservatory Training', NULL),
('f1200000-0000-4000-8000-0000000001bd'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Editor: Thanks for sending over the revised manuscript, Daniel. The chapters on nineteenth-century choral societies are much tighter now, though I''m still concerned about the opening section.
Daniel: Really? I thought readers would appreciate the detailed tour of European concert halls before we dive into the composers themselves.
Editor: The descriptions are vivid, certainly, yet thirty pages of architectural history before a single musical example appears may test a general reader''s patience. What if we condense that into a brisk eight-page prologue and weave the remaining hall details into the composer chapters?
Daniel: That makes sense—it keeps the momentum going without losing the atmosphere.

Extract 2
Dean: Miriam, we need to review the budget for our conservatory''s digital sheet-music archive. Licensing fees from major publishers rose fourteen percent this year, and the board wants us to avoid cutting student ensemble funding.
Miriam: I''ve analysed last semester''s download logs. Nearly a third of our annual subscription budget goes to a bundle of contemporary orchestral scores that only two postgraduate students accessed all year. If we switch those specific titles to pay-per-use requests and keep the core subscription for chamber and solo repertoire, we save enough to cover the fee hike.
Dean: Would that delay students who need a score urgently for a masterclass?
Miriam: Not at all—single-title digital licences clear within two hours of library approval.

Extract 3
Student: Professor, I''m worried about my chamber trio''s recital next Thursday. Our cellist insists on playing the finale at a much faster tempo than we practised last month, and it''s throwing off my piano entries.
Professor: Have you discussed why he wants to push the pace? Sometimes string players speed up when they''re nervous about sustaining long bow strokes.
Student: Actually, he says the faster tempo sounds more exciting for the audience, whereas I feel it blurs the inner harmonies.
Professor: Bring both recordings to tomorrow''s coaching session. Hearing yourselves back side by side usually settles tempo disputes far faster than arguing across the music stand.', NULL, 'Extract 1: What do Daniel and the editor agree to do with the hall descriptions?', '["Move them to an online appendix","Delete them from the book entirely","Condense them and spread them across later chapters","Replace them with short composer biographies"]'::jsonb, 'Condense them and spread them across later chapters', 'They agree on an eight-page prologue and weaving the remaining details into the composer chapters.', 'medium', 'ml-l-13-p5', 'Conversations on Music Publishing & Conservatory Training', NULL),
('f1200000-0000-4000-8000-0000000001be'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Editor: Thanks for sending over the revised manuscript, Daniel. The chapters on nineteenth-century choral societies are much tighter now, though I''m still concerned about the opening section.
Daniel: Really? I thought readers would appreciate the detailed tour of European concert halls before we dive into the composers themselves.
Editor: The descriptions are vivid, certainly, yet thirty pages of architectural history before a single musical example appears may test a general reader''s patience. What if we condense that into a brisk eight-page prologue and weave the remaining hall details into the composer chapters?
Daniel: That makes sense—it keeps the momentum going without losing the atmosphere.

Extract 2
Dean: Miriam, we need to review the budget for our conservatory''s digital sheet-music archive. Licensing fees from major publishers rose fourteen percent this year, and the board wants us to avoid cutting student ensemble funding.
Miriam: I''ve analysed last semester''s download logs. Nearly a third of our annual subscription budget goes to a bundle of contemporary orchestral scores that only two postgraduate students accessed all year. If we switch those specific titles to pay-per-use requests and keep the core subscription for chamber and solo repertoire, we save enough to cover the fee hike.
Dean: Would that delay students who need a score urgently for a masterclass?
Miriam: Not at all—single-title digital licences clear within two hours of library approval.

Extract 3
Student: Professor, I''m worried about my chamber trio''s recital next Thursday. Our cellist insists on playing the finale at a much faster tempo than we practised last month, and it''s throwing off my piano entries.
Professor: Have you discussed why he wants to push the pace? Sometimes string players speed up when they''re nervous about sustaining long bow strokes.
Student: Actually, he says the faster tempo sounds more exciting for the audience, whereas I feel it blurs the inner harmonies.
Professor: Bring both recordings to tomorrow''s coaching session. Hearing yourselves back side by side usually settles tempo disputes far faster than arguing across the music stand.', NULL, 'Extract 2: What problem is the conservatory trying to solve?', '["Rising sheet-music licensing costs","Low student attendance at ensemble rehearsals","Outdated computers in the music library","Slow internet speeds for downloading scores"]'::jsonb, 'Rising sheet-music licensing costs', 'The Dean notes that licensing fees rose fourteen percent and they must avoid cutting ensemble funding.', 'medium', 'ml-l-13-p5', 'Conversations on Music Publishing & Conservatory Training', NULL),
('f1200000-0000-4000-8000-0000000001bf'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Editor: Thanks for sending over the revised manuscript, Daniel. The chapters on nineteenth-century choral societies are much tighter now, though I''m still concerned about the opening section.
Daniel: Really? I thought readers would appreciate the detailed tour of European concert halls before we dive into the composers themselves.
Editor: The descriptions are vivid, certainly, yet thirty pages of architectural history before a single musical example appears may test a general reader''s patience. What if we condense that into a brisk eight-page prologue and weave the remaining hall details into the composer chapters?
Daniel: That makes sense—it keeps the momentum going without losing the atmosphere.

Extract 2
Dean: Miriam, we need to review the budget for our conservatory''s digital sheet-music archive. Licensing fees from major publishers rose fourteen percent this year, and the board wants us to avoid cutting student ensemble funding.
Miriam: I''ve analysed last semester''s download logs. Nearly a third of our annual subscription budget goes to a bundle of contemporary orchestral scores that only two postgraduate students accessed all year. If we switch those specific titles to pay-per-use requests and keep the core subscription for chamber and solo repertoire, we save enough to cover the fee hike.
Dean: Would that delay students who need a score urgently for a masterclass?
Miriam: Not at all—single-title digital licences clear within two hours of library approval.

Extract 3
Student: Professor, I''m worried about my chamber trio''s recital next Thursday. Our cellist insists on playing the finale at a much faster tempo than we practised last month, and it''s throwing off my piano entries.
Professor: Have you discussed why he wants to push the pace? Sometimes string players speed up when they''re nervous about sustaining long bow strokes.
Student: Actually, he says the faster tempo sounds more exciting for the audience, whereas I feel it blurs the inner harmonies.
Professor: Bring both recordings to tomorrow''s coaching session. Hearing yourselves back side by side usually settles tempo disputes far faster than arguing across the music stand.', NULL, 'Extract 2: How does Miriam propose to reduce archive spending?', '["By cancelling all digital subscriptions","By charging postgraduates for individual downloads","By moving rarely used orchestral scores to pay-per-use","By asking publishers for an academic discount"]'::jsonb, 'By moving rarely used orchestral scores to pay-per-use', 'Miriam proposes switching the rarely accessed orchestral bundle to pay-per-use requests while keeping core repertoire.', 'medium', 'ml-l-13-p5', 'Conversations on Music Publishing & Conservatory Training', NULL),
('f1200000-0000-4000-8000-0000000001c0'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Editor: Thanks for sending over the revised manuscript, Daniel. The chapters on nineteenth-century choral societies are much tighter now, though I''m still concerned about the opening section.
Daniel: Really? I thought readers would appreciate the detailed tour of European concert halls before we dive into the composers themselves.
Editor: The descriptions are vivid, certainly, yet thirty pages of architectural history before a single musical example appears may test a general reader''s patience. What if we condense that into a brisk eight-page prologue and weave the remaining hall details into the composer chapters?
Daniel: That makes sense—it keeps the momentum going without losing the atmosphere.

Extract 2
Dean: Miriam, we need to review the budget for our conservatory''s digital sheet-music archive. Licensing fees from major publishers rose fourteen percent this year, and the board wants us to avoid cutting student ensemble funding.
Miriam: I''ve analysed last semester''s download logs. Nearly a third of our annual subscription budget goes to a bundle of contemporary orchestral scores that only two postgraduate students accessed all year. If we switch those specific titles to pay-per-use requests and keep the core subscription for chamber and solo repertoire, we save enough to cover the fee hike.
Dean: Would that delay students who need a score urgently for a masterclass?
Miriam: Not at all—single-title digital licences clear within two hours of library approval.

Extract 3
Student: Professor, I''m worried about my chamber trio''s recital next Thursday. Our cellist insists on playing the finale at a much faster tempo than we practised last month, and it''s throwing off my piano entries.
Professor: Have you discussed why he wants to push the pace? Sometimes string players speed up when they''re nervous about sustaining long bow strokes.
Student: Actually, he says the faster tempo sounds more exciting for the audience, whereas I feel it blurs the inner harmonies.
Professor: Bring both recordings to tomorrow''s coaching session. Hearing yourselves back side by side usually settles tempo disputes far faster than arguing across the music stand.', NULL, 'Extract 3: Why is the cellist playing the finale faster?', '["He wants to finish the recital sooner.","He feels a quicker pace is more thrilling for listeners.","He is anxious about his bowing technique.","He misread the tempo marking on the score."]'::jsonb, 'He feels a quicker pace is more thrilling for listeners.', 'The student says the cellist believes the faster tempo sounds more exciting for the audience.', 'medium', 'ml-l-13-p5', 'Conversations on Music Publishing & Conservatory Training', NULL),
('f1200000-0000-4000-8000-0000000001c1'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Editor: Thanks for sending over the revised manuscript, Daniel. The chapters on nineteenth-century choral societies are much tighter now, though I''m still concerned about the opening section.
Daniel: Really? I thought readers would appreciate the detailed tour of European concert halls before we dive into the composers themselves.
Editor: The descriptions are vivid, certainly, yet thirty pages of architectural history before a single musical example appears may test a general reader''s patience. What if we condense that into a brisk eight-page prologue and weave the remaining hall details into the composer chapters?
Daniel: That makes sense—it keeps the momentum going without losing the atmosphere.

Extract 2
Dean: Miriam, we need to review the budget for our conservatory''s digital sheet-music archive. Licensing fees from major publishers rose fourteen percent this year, and the board wants us to avoid cutting student ensemble funding.
Miriam: I''ve analysed last semester''s download logs. Nearly a third of our annual subscription budget goes to a bundle of contemporary orchestral scores that only two postgraduate students accessed all year. If we switch those specific titles to pay-per-use requests and keep the core subscription for chamber and solo repertoire, we save enough to cover the fee hike.
Dean: Would that delay students who need a score urgently for a masterclass?
Miriam: Not at all—single-title digital licences clear within two hours of library approval.

Extract 3
Student: Professor, I''m worried about my chamber trio''s recital next Thursday. Our cellist insists on playing the finale at a much faster tempo than we practised last month, and it''s throwing off my piano entries.
Professor: Have you discussed why he wants to push the pace? Sometimes string players speed up when they''re nervous about sustaining long bow strokes.
Student: Actually, he says the faster tempo sounds more exciting for the audience, whereas I feel it blurs the inner harmonies.
Professor: Bring both recordings to tomorrow''s coaching session. Hearing yourselves back side by side usually settles tempo disputes far faster than arguing across the music stand.', NULL, 'Extract 3: What does the professor advise the student to do?', '["Let the cellist choose the final tempo","Practise the piano part separately with a metronome","Compare recorded versions of both tempos in coaching","Postpone the recital until next month"]'::jsonb, 'Compare recorded versions of both tempos in coaching', 'The professor suggests bringing both recordings to tomorrow''s coaching session to hear them side by side.', 'medium', 'ml-l-13-p5', 'Conversations on Music Publishing & Conservatory Training', NULL),
('f1200000-0000-4000-8000-0000000001c2'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are tracing the remarkable history of the miniature pocket score—a modest publishing innovation that transformed how ordinary listeners, conservatory students, and conductors engaged with orchestral music from the late nineteenth century onward.

Before the eighteen-eighties, full orchestral scores were enormous, luxury folio volumes printed primarily for professional conductors and wealthy patrons. Because a single symphony score could be nearly half a metre tall and cost several weeks'' wages, music students rarely owned one; instead, they relied on simplified piano transcriptions or hurried trips to a conservatory reading room. This scarcity meant that following the intricate interplay of woodwinds and strings during a live performance remained the privilege of a small elite.

Everything shifted when music publishers in Leipzig and Vienna began experimenting with photo-lithographic reduction. By shrinking engraved master plates onto compact, inexpensive paperbacks that slipped easily into a coat pocket, firms such as Eulenburg and Peters made complete symphonic scores affordable for students and amateur concertgoers alike. Suddenly, a listener sitting in the upper gallery could track a subtle clarinet motif or anticipate a brass entry in real time.

However, miniaturization introduced serious typographic challenges. Simply reducing a large conductor''s score to a quarter of its original dimensions often turned dense violin passages and tiny dynamic markings into an unreadable smudge. Experienced engravers therefore had to redraw crowded staves, widen bar lines, and adopt a crisp, condensed typeface so that performers could still decipher accidentals under dim concert-hall lighting.

Beyond the concert hall, pocket scores reshaped classroom pedagogy and music criticism. Harmony professors could assign every student in a seminar the exact same edition, allowing classes to dissect orchestration choices bar by bar rather than relying on vague verbal summaries. Meanwhile, newspaper reviewers began citing specific rehearsal letters and instrument pairings in their columns, raising the analytical standard of public musical debate.

In the twentieth century, publishers added brief analytical prefaces at the front of each volume, summarizing the work''s thematic structure and historical premiere. Yet even these compact companions faced new competition with the arrival of high-resolution digital tablets. Many contemporary musicians now read scores on backlit screens equipped with wireless foot pedals for hands-free page turns. Nevertheless, paper pocket scores remain cherished in conservatories worldwide—partly because pencil annotations stay visible without software updates, partly because two-page spreads let pianists and conductors glance ahead seamlessly, and partly because holding a physical score invites sustained, distraction-free concentration during long hours of private study.', NULL, 'Before the 1880s, full orchestral scores were expensive volumes meant mainly for conductors and wealthy ______. (ONE WORD ONLY)', NULL, 'patrons', 'The lecture states full scores were ''printed primarily for professional conductors and wealthy patrons.''', 'hard', 'ml-l-13-p6', 'Lecture: How Pocket Scores Changed Musical Literacy', NULL),
('f1200000-0000-4000-8000-0000000001c3'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are tracing the remarkable history of the miniature pocket score—a modest publishing innovation that transformed how ordinary listeners, conservatory students, and conductors engaged with orchestral music from the late nineteenth century onward.

Before the eighteen-eighties, full orchestral scores were enormous, luxury folio volumes printed primarily for professional conductors and wealthy patrons. Because a single symphony score could be nearly half a metre tall and cost several weeks'' wages, music students rarely owned one; instead, they relied on simplified piano transcriptions or hurried trips to a conservatory reading room. This scarcity meant that following the intricate interplay of woodwinds and strings during a live performance remained the privilege of a small elite.

Everything shifted when music publishers in Leipzig and Vienna began experimenting with photo-lithographic reduction. By shrinking engraved master plates onto compact, inexpensive paperbacks that slipped easily into a coat pocket, firms such as Eulenburg and Peters made complete symphonic scores affordable for students and amateur concertgoers alike. Suddenly, a listener sitting in the upper gallery could track a subtle clarinet motif or anticipate a brass entry in real time.

However, miniaturization introduced serious typographic challenges. Simply reducing a large conductor''s score to a quarter of its original dimensions often turned dense violin passages and tiny dynamic markings into an unreadable smudge. Experienced engravers therefore had to redraw crowded staves, widen bar lines, and adopt a crisp, condensed typeface so that performers could still decipher accidentals under dim concert-hall lighting.

Beyond the concert hall, pocket scores reshaped classroom pedagogy and music criticism. Harmony professors could assign every student in a seminar the exact same edition, allowing classes to dissect orchestration choices bar by bar rather than relying on vague verbal summaries. Meanwhile, newspaper reviewers began citing specific rehearsal letters and instrument pairings in their columns, raising the analytical standard of public musical debate.

In the twentieth century, publishers added brief analytical prefaces at the front of each volume, summarizing the work''s thematic structure and historical premiere. Yet even these compact companions faced new competition with the arrival of high-resolution digital tablets. Many contemporary musicians now read scores on backlit screens equipped with wireless foot pedals for hands-free page turns. Nevertheless, paper pocket scores remain cherished in conservatories worldwide—partly because pencil annotations stay visible without software updates, partly because two-page spreads let pianists and conductors glance ahead seamlessly, and partly because holding a physical score invites sustained, distraction-free concentration during long hours of private study.', NULL, 'Publishers in Leipzig and Vienna used photo-lithographic reduction to print compact scores on inexpensive ______. (ONE WORD ONLY)', NULL, 'paperbacks', 'They shrank engraved master plates onto ''compact, inexpensive paperbacks.''', 'hard', 'ml-l-13-p6', 'Lecture: How Pocket Scores Changed Musical Literacy', NULL),
('f1200000-0000-4000-8000-0000000001c4'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are tracing the remarkable history of the miniature pocket score—a modest publishing innovation that transformed how ordinary listeners, conservatory students, and conductors engaged with orchestral music from the late nineteenth century onward.

Before the eighteen-eighties, full orchestral scores were enormous, luxury folio volumes printed primarily for professional conductors and wealthy patrons. Because a single symphony score could be nearly half a metre tall and cost several weeks'' wages, music students rarely owned one; instead, they relied on simplified piano transcriptions or hurried trips to a conservatory reading room. This scarcity meant that following the intricate interplay of woodwinds and strings during a live performance remained the privilege of a small elite.

Everything shifted when music publishers in Leipzig and Vienna began experimenting with photo-lithographic reduction. By shrinking engraved master plates onto compact, inexpensive paperbacks that slipped easily into a coat pocket, firms such as Eulenburg and Peters made complete symphonic scores affordable for students and amateur concertgoers alike. Suddenly, a listener sitting in the upper gallery could track a subtle clarinet motif or anticipate a brass entry in real time.

However, miniaturization introduced serious typographic challenges. Simply reducing a large conductor''s score to a quarter of its original dimensions often turned dense violin passages and tiny dynamic markings into an unreadable smudge. Experienced engravers therefore had to redraw crowded staves, widen bar lines, and adopt a crisp, condensed typeface so that performers could still decipher accidentals under dim concert-hall lighting.

Beyond the concert hall, pocket scores reshaped classroom pedagogy and music criticism. Harmony professors could assign every student in a seminar the exact same edition, allowing classes to dissect orchestration choices bar by bar rather than relying on vague verbal summaries. Meanwhile, newspaper reviewers began citing specific rehearsal letters and instrument pairings in their columns, raising the analytical standard of public musical debate.

In the twentieth century, publishers added brief analytical prefaces at the front of each volume, summarizing the work''s thematic structure and historical premiere. Yet even these compact companions faced new competition with the arrival of high-resolution digital tablets. Many contemporary musicians now read scores on backlit screens equipped with wireless foot pedals for hands-free page turns. Nevertheless, paper pocket scores remain cherished in conservatories worldwide—partly because pencil annotations stay visible without software updates, partly because two-page spreads let pianists and conductors glance ahead seamlessly, and partly because holding a physical score invites sustained, distraction-free concentration during long hours of private study.', NULL, 'Engravers had to adopt a clear, condensed ______ so notes stayed legible in dim halls. (ONE WORD ONLY)', NULL, 'typeface', 'Experienced engravers adopted ''a crisp, condensed typeface'' for legibility.', 'hard', 'ml-l-13-p6', 'Lecture: How Pocket Scores Changed Musical Literacy', NULL),
('f1200000-0000-4000-8000-0000000001c5'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are tracing the remarkable history of the miniature pocket score—a modest publishing innovation that transformed how ordinary listeners, conservatory students, and conductors engaged with orchestral music from the late nineteenth century onward.

Before the eighteen-eighties, full orchestral scores were enormous, luxury folio volumes printed primarily for professional conductors and wealthy patrons. Because a single symphony score could be nearly half a metre tall and cost several weeks'' wages, music students rarely owned one; instead, they relied on simplified piano transcriptions or hurried trips to a conservatory reading room. This scarcity meant that following the intricate interplay of woodwinds and strings during a live performance remained the privilege of a small elite.

Everything shifted when music publishers in Leipzig and Vienna began experimenting with photo-lithographic reduction. By shrinking engraved master plates onto compact, inexpensive paperbacks that slipped easily into a coat pocket, firms such as Eulenburg and Peters made complete symphonic scores affordable for students and amateur concertgoers alike. Suddenly, a listener sitting in the upper gallery could track a subtle clarinet motif or anticipate a brass entry in real time.

However, miniaturization introduced serious typographic challenges. Simply reducing a large conductor''s score to a quarter of its original dimensions often turned dense violin passages and tiny dynamic markings into an unreadable smudge. Experienced engravers therefore had to redraw crowded staves, widen bar lines, and adopt a crisp, condensed typeface so that performers could still decipher accidentals under dim concert-hall lighting.

Beyond the concert hall, pocket scores reshaped classroom pedagogy and music criticism. Harmony professors could assign every student in a seminar the exact same edition, allowing classes to dissect orchestration choices bar by bar rather than relying on vague verbal summaries. Meanwhile, newspaper reviewers began citing specific rehearsal letters and instrument pairings in their columns, raising the analytical standard of public musical debate.

In the twentieth century, publishers added brief analytical prefaces at the front of each volume, summarizing the work''s thematic structure and historical premiere. Yet even these compact companions faced new competition with the arrival of high-resolution digital tablets. Many contemporary musicians now read scores on backlit screens equipped with wireless foot pedals for hands-free page turns. Nevertheless, paper pocket scores remain cherished in conservatories worldwide—partly because pencil annotations stay visible without software updates, partly because two-page spreads let pianists and conductors glance ahead seamlessly, and partly because holding a physical score invites sustained, distraction-free concentration during long hours of private study.', NULL, 'Uniform editions allowed harmony seminars to examine ______ decisions bar by bar. (ONE WORD ONLY)', NULL, 'orchestration', 'Uniform editions allowed classes ''to dissect orchestration choices bar by bar.''', 'hard', 'ml-l-13-p6', 'Lecture: How Pocket Scores Changed Musical Literacy', NULL),
('f1200000-0000-4000-8000-0000000001c6'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are tracing the remarkable history of the miniature pocket score—a modest publishing innovation that transformed how ordinary listeners, conservatory students, and conductors engaged with orchestral music from the late nineteenth century onward.

Before the eighteen-eighties, full orchestral scores were enormous, luxury folio volumes printed primarily for professional conductors and wealthy patrons. Because a single symphony score could be nearly half a metre tall and cost several weeks'' wages, music students rarely owned one; instead, they relied on simplified piano transcriptions or hurried trips to a conservatory reading room. This scarcity meant that following the intricate interplay of woodwinds and strings during a live performance remained the privilege of a small elite.

Everything shifted when music publishers in Leipzig and Vienna began experimenting with photo-lithographic reduction. By shrinking engraved master plates onto compact, inexpensive paperbacks that slipped easily into a coat pocket, firms such as Eulenburg and Peters made complete symphonic scores affordable for students and amateur concertgoers alike. Suddenly, a listener sitting in the upper gallery could track a subtle clarinet motif or anticipate a brass entry in real time.

However, miniaturization introduced serious typographic challenges. Simply reducing a large conductor''s score to a quarter of its original dimensions often turned dense violin passages and tiny dynamic markings into an unreadable smudge. Experienced engravers therefore had to redraw crowded staves, widen bar lines, and adopt a crisp, condensed typeface so that performers could still decipher accidentals under dim concert-hall lighting.

Beyond the concert hall, pocket scores reshaped classroom pedagogy and music criticism. Harmony professors could assign every student in a seminar the exact same edition, allowing classes to dissect orchestration choices bar by bar rather than relying on vague verbal summaries. Meanwhile, newspaper reviewers began citing specific rehearsal letters and instrument pairings in their columns, raising the analytical standard of public musical debate.

In the twentieth century, publishers added brief analytical prefaces at the front of each volume, summarizing the work''s thematic structure and historical premiere. Yet even these compact companions faced new competition with the arrival of high-resolution digital tablets. Many contemporary musicians now read scores on backlit screens equipped with wireless foot pedals for hands-free page turns. Nevertheless, paper pocket scores remain cherished in conservatories worldwide—partly because pencil annotations stay visible without software updates, partly because two-page spreads let pianists and conductors glance ahead seamlessly, and partly because holding a physical score invites sustained, distraction-free concentration during long hours of private study.', NULL, 'Twentieth-century pocket scores often included short analytical ______ outlining the piece''s structure. (ONE WORD ONLY)', NULL, 'prefaces', 'Publishers added ''brief analytical prefaces at the front of each volume.''', 'hard', 'ml-l-13-p6', 'Lecture: How Pocket Scores Changed Musical Literacy', NULL),
('f1200000-0000-4000-8000-0000000001c7'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are tracing the remarkable history of the miniature pocket score—a modest publishing innovation that transformed how ordinary listeners, conservatory students, and conductors engaged with orchestral music from the late nineteenth century onward.

Before the eighteen-eighties, full orchestral scores were enormous, luxury folio volumes printed primarily for professional conductors and wealthy patrons. Because a single symphony score could be nearly half a metre tall and cost several weeks'' wages, music students rarely owned one; instead, they relied on simplified piano transcriptions or hurried trips to a conservatory reading room. This scarcity meant that following the intricate interplay of woodwinds and strings during a live performance remained the privilege of a small elite.

Everything shifted when music publishers in Leipzig and Vienna began experimenting with photo-lithographic reduction. By shrinking engraved master plates onto compact, inexpensive paperbacks that slipped easily into a coat pocket, firms such as Eulenburg and Peters made complete symphonic scores affordable for students and amateur concertgoers alike. Suddenly, a listener sitting in the upper gallery could track a subtle clarinet motif or anticipate a brass entry in real time.

However, miniaturization introduced serious typographic challenges. Simply reducing a large conductor''s score to a quarter of its original dimensions often turned dense violin passages and tiny dynamic markings into an unreadable smudge. Experienced engravers therefore had to redraw crowded staves, widen bar lines, and adopt a crisp, condensed typeface so that performers could still decipher accidentals under dim concert-hall lighting.

Beyond the concert hall, pocket scores reshaped classroom pedagogy and music criticism. Harmony professors could assign every student in a seminar the exact same edition, allowing classes to dissect orchestration choices bar by bar rather than relying on vague verbal summaries. Meanwhile, newspaper reviewers began citing specific rehearsal letters and instrument pairings in their columns, raising the analytical standard of public musical debate.

In the twentieth century, publishers added brief analytical prefaces at the front of each volume, summarizing the work''s thematic structure and historical premiere. Yet even these compact companions faced new competition with the arrival of high-resolution digital tablets. Many contemporary musicians now read scores on backlit screens equipped with wireless foot pedals for hands-free page turns. Nevertheless, paper pocket scores remain cherished in conservatories worldwide—partly because pencil annotations stay visible without software updates, partly because two-page spreads let pianists and conductors glance ahead seamlessly, and partly because holding a physical score invites sustained, distraction-free concentration during long hours of private study.', NULL, 'Many musicians still prefer printed pocket scores because their ______ notes do not depend on software. (ONE WORD ONLY)', NULL, 'pencil', 'Paper scores remain cherished partly because ''pencil annotations stay visible without software updates.''', 'hard', 'ml-l-13-p6', 'Lecture: How Pocket Scores Changed Musical Literacy', NULL)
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
