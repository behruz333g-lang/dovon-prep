-- Multilevel Listening Paper 7 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-0000000000d3'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, does the underwater glass tunnel open at nine with the rest of the aquarium?
Staff: Normally it does, yes, though our divers are cleaning the acrylic panels this morning, so it won''t open to visitors until ten-thirty. In the meantime, the coral reef gallery upstairs is already open.

Extract 2
Woman: Hi, I booked two family tickets online for the harbour boat tour, under the name Alimova. Can I collect the boarding passes here?
Man: Let me check. Yes, I see your booking for the two o''clock sailing. Just take this receipt to the kiosk on Pier Four twenty minutes before departure.

Extract 3
Announcement: Attention visitors. The scheduled sea lion feeding at the outdoor pool has been moved from eleven-fifteen to twelve noon due to a routine veterinary check. Guests holding morning seats may keep the same wristbands for the midday session.

Extract 4
Boy: Excuse me, how much is the audio guide for the historic ship exhibition?
Clerk: Standard guides are four pounds each, or six pounds if you''d like the family pack with two headsets. We also require a five-pound refundable deposit, which you get back when you return the device at the exit.

Extract 5
Woman: Hey Timur, are we still meeting inside the jellyfish room at three?
Man: Actually, my bus got stuck behind roadworks near the bridge, so I''m running about twenty minutes late. Why don''t you grab a coffee in the harbour café, and I''ll text you as soon as I''m through the ticket barrier?

Extract 6
Man: Reception speaking, how can I help?
Caller: Hello, I''m calling about the children''s rockpool workshop on Saturday. My son is six—is he old enough to join?
Man: The workshop is designed for ages seven to eleven, I''m afraid. However, we run a sensory touch-tank session for five- and six-year-olds every Sunday morning at ten.

Extract 7
Woman: Could you tell me where the lockers are? My backpack is too heavy to carry around the maritime museum.
Man: Certainly. Walk past the gift shop toward the main lifts, and you''ll see the blue lockers tucked behind the staircase on your left. They take a one-pound coin, which is returned when you unlock them.

Extract 8
Staff: Just a quick reminder before you enter the deep-ocean cinema. Flash photography is strictly prohibited during the screening because it disturbs the light sensors, and please keep phones on silent until the house lights come back on.', NULL, 'Extract 1: Why is the underwater glass tunnel currently closed?', '["The coral reef gallery is being repaired.","Divers are cleaning the tunnel panels.","A private school group booked the morning.","The water pumps failed overnight."]'::jsonb, 'Divers are cleaning the tunnel panels.', 'The staff member explains that divers are cleaning the acrylic panels, so the tunnel opens at 10:30.', 'easy', 'ml-l-07-p1', 'Everyday Situations at the Aquarium & Maritime Center', NULL),
('f1200000-0000-4000-8000-0000000000d4'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, does the underwater glass tunnel open at nine with the rest of the aquarium?
Staff: Normally it does, yes, though our divers are cleaning the acrylic panels this morning, so it won''t open to visitors until ten-thirty. In the meantime, the coral reef gallery upstairs is already open.

Extract 2
Woman: Hi, I booked two family tickets online for the harbour boat tour, under the name Alimova. Can I collect the boarding passes here?
Man: Let me check. Yes, I see your booking for the two o''clock sailing. Just take this receipt to the kiosk on Pier Four twenty minutes before departure.

Extract 3
Announcement: Attention visitors. The scheduled sea lion feeding at the outdoor pool has been moved from eleven-fifteen to twelve noon due to a routine veterinary check. Guests holding morning seats may keep the same wristbands for the midday session.

Extract 4
Boy: Excuse me, how much is the audio guide for the historic ship exhibition?
Clerk: Standard guides are four pounds each, or six pounds if you''d like the family pack with two headsets. We also require a five-pound refundable deposit, which you get back when you return the device at the exit.

Extract 5
Woman: Hey Timur, are we still meeting inside the jellyfish room at three?
Man: Actually, my bus got stuck behind roadworks near the bridge, so I''m running about twenty minutes late. Why don''t you grab a coffee in the harbour café, and I''ll text you as soon as I''m through the ticket barrier?

Extract 6
Man: Reception speaking, how can I help?
Caller: Hello, I''m calling about the children''s rockpool workshop on Saturday. My son is six—is he old enough to join?
Man: The workshop is designed for ages seven to eleven, I''m afraid. However, we run a sensory touch-tank session for five- and six-year-olds every Sunday morning at ten.

Extract 7
Woman: Could you tell me where the lockers are? My backpack is too heavy to carry around the maritime museum.
Man: Certainly. Walk past the gift shop toward the main lifts, and you''ll see the blue lockers tucked behind the staircase on your left. They take a one-pound coin, which is returned when you unlock them.

Extract 8
Staff: Just a quick reminder before you enter the deep-ocean cinema. Flash photography is strictly prohibited during the screening because it disturbs the light sensors, and please keep phones on silent until the house lights come back on.', NULL, 'Extract 2: What should the woman do with her receipt?', '["Show it at the Pier Four kiosk before boarding","Exchange it at the main aquarium entrance","Scan it at the harbour café counter","Keep it until the boat returns to shore"]'::jsonb, 'Show it at the Pier Four kiosk before boarding', 'The man tells her to take the receipt to the kiosk on Pier Four twenty minutes before departure.', 'easy', 'ml-l-07-p1', 'Everyday Situations at the Aquarium & Maritime Center', NULL),
('f1200000-0000-4000-8000-0000000000d5'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, does the underwater glass tunnel open at nine with the rest of the aquarium?
Staff: Normally it does, yes, though our divers are cleaning the acrylic panels this morning, so it won''t open to visitors until ten-thirty. In the meantime, the coral reef gallery upstairs is already open.

Extract 2
Woman: Hi, I booked two family tickets online for the harbour boat tour, under the name Alimova. Can I collect the boarding passes here?
Man: Let me check. Yes, I see your booking for the two o''clock sailing. Just take this receipt to the kiosk on Pier Four twenty minutes before departure.

Extract 3
Announcement: Attention visitors. The scheduled sea lion feeding at the outdoor pool has been moved from eleven-fifteen to twelve noon due to a routine veterinary check. Guests holding morning seats may keep the same wristbands for the midday session.

Extract 4
Boy: Excuse me, how much is the audio guide for the historic ship exhibition?
Clerk: Standard guides are four pounds each, or six pounds if you''d like the family pack with two headsets. We also require a five-pound refundable deposit, which you get back when you return the device at the exit.

Extract 5
Woman: Hey Timur, are we still meeting inside the jellyfish room at three?
Man: Actually, my bus got stuck behind roadworks near the bridge, so I''m running about twenty minutes late. Why don''t you grab a coffee in the harbour café, and I''ll text you as soon as I''m through the ticket barrier?

Extract 6
Man: Reception speaking, how can I help?
Caller: Hello, I''m calling about the children''s rockpool workshop on Saturday. My son is six—is he old enough to join?
Man: The workshop is designed for ages seven to eleven, I''m afraid. However, we run a sensory touch-tank session for five- and six-year-olds every Sunday morning at ten.

Extract 7
Woman: Could you tell me where the lockers are? My backpack is too heavy to carry around the maritime museum.
Man: Certainly. Walk past the gift shop toward the main lifts, and you''ll see the blue lockers tucked behind the staircase on your left. They take a one-pound coin, which is returned when you unlock them.

Extract 8
Staff: Just a quick reminder before you enter the deep-ocean cinema. Flash photography is strictly prohibited during the screening because it disturbs the light sensors, and please keep phones on silent until the house lights come back on.', NULL, 'Extract 3: What has changed about the sea lion feeding?', '["It has been moved to an indoor tank.","Visitors need to buy new wristbands.","It will take place at twelve noon instead.","It has been cancelled for the whole day."]'::jsonb, 'It will take place at twelve noon instead.', 'The announcement states the feeding has been moved from 11:15 to 12:00 noon.', 'easy', 'ml-l-07-p1', 'Everyday Situations at the Aquarium & Maritime Center', NULL),
('f1200000-0000-4000-8000-0000000000d6'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, does the underwater glass tunnel open at nine with the rest of the aquarium?
Staff: Normally it does, yes, though our divers are cleaning the acrylic panels this morning, so it won''t open to visitors until ten-thirty. In the meantime, the coral reef gallery upstairs is already open.

Extract 2
Woman: Hi, I booked two family tickets online for the harbour boat tour, under the name Alimova. Can I collect the boarding passes here?
Man: Let me check. Yes, I see your booking for the two o''clock sailing. Just take this receipt to the kiosk on Pier Four twenty minutes before departure.

Extract 3
Announcement: Attention visitors. The scheduled sea lion feeding at the outdoor pool has been moved from eleven-fifteen to twelve noon due to a routine veterinary check. Guests holding morning seats may keep the same wristbands for the midday session.

Extract 4
Boy: Excuse me, how much is the audio guide for the historic ship exhibition?
Clerk: Standard guides are four pounds each, or six pounds if you''d like the family pack with two headsets. We also require a five-pound refundable deposit, which you get back when you return the device at the exit.

Extract 5
Woman: Hey Timur, are we still meeting inside the jellyfish room at three?
Man: Actually, my bus got stuck behind roadworks near the bridge, so I''m running about twenty minutes late. Why don''t you grab a coffee in the harbour café, and I''ll text you as soon as I''m through the ticket barrier?

Extract 6
Man: Reception speaking, how can I help?
Caller: Hello, I''m calling about the children''s rockpool workshop on Saturday. My son is six—is he old enough to join?
Man: The workshop is designed for ages seven to eleven, I''m afraid. However, we run a sensory touch-tank session for five- and six-year-olds every Sunday morning at ten.

Extract 7
Woman: Could you tell me where the lockers are? My backpack is too heavy to carry around the maritime museum.
Man: Certainly. Walk past the gift shop toward the main lifts, and you''ll see the blue lockers tucked behind the staircase on your left. They take a one-pound coin, which is returned when you unlock them.

Extract 8
Staff: Just a quick reminder before you enter the deep-ocean cinema. Flash photography is strictly prohibited during the screening because it disturbs the light sensors, and please keep phones on silent until the house lights come back on.', NULL, 'Extract 4: How much does a single audio guide cost, excluding the deposit?', '["Two pounds","Four pounds","Five pounds","Six pounds"]'::jsonb, 'Four pounds', 'Standard guides are four pounds each, while the five-pound deposit is refundable.', 'easy', 'ml-l-07-p1', 'Everyday Situations at the Aquarium & Maritime Center', NULL),
('f1200000-0000-4000-8000-0000000000d7'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, does the underwater glass tunnel open at nine with the rest of the aquarium?
Staff: Normally it does, yes, though our divers are cleaning the acrylic panels this morning, so it won''t open to visitors until ten-thirty. In the meantime, the coral reef gallery upstairs is already open.

Extract 2
Woman: Hi, I booked two family tickets online for the harbour boat tour, under the name Alimova. Can I collect the boarding passes here?
Man: Let me check. Yes, I see your booking for the two o''clock sailing. Just take this receipt to the kiosk on Pier Four twenty minutes before departure.

Extract 3
Announcement: Attention visitors. The scheduled sea lion feeding at the outdoor pool has been moved from eleven-fifteen to twelve noon due to a routine veterinary check. Guests holding morning seats may keep the same wristbands for the midday session.

Extract 4
Boy: Excuse me, how much is the audio guide for the historic ship exhibition?
Clerk: Standard guides are four pounds each, or six pounds if you''d like the family pack with two headsets. We also require a five-pound refundable deposit, which you get back when you return the device at the exit.

Extract 5
Woman: Hey Timur, are we still meeting inside the jellyfish room at three?
Man: Actually, my bus got stuck behind roadworks near the bridge, so I''m running about twenty minutes late. Why don''t you grab a coffee in the harbour café, and I''ll text you as soon as I''m through the ticket barrier?

Extract 6
Man: Reception speaking, how can I help?
Caller: Hello, I''m calling about the children''s rockpool workshop on Saturday. My son is six—is he old enough to join?
Man: The workshop is designed for ages seven to eleven, I''m afraid. However, we run a sensory touch-tank session for five- and six-year-olds every Sunday morning at ten.

Extract 7
Woman: Could you tell me where the lockers are? My backpack is too heavy to carry around the maritime museum.
Man: Certainly. Walk past the gift shop toward the main lifts, and you''ll see the blue lockers tucked behind the staircase on your left. They take a one-pound coin, which is returned when you unlock them.

Extract 8
Staff: Just a quick reminder before you enter the deep-ocean cinema. Flash photography is strictly prohibited during the screening because it disturbs the light sensors, and please keep phones on silent until the house lights come back on.', NULL, 'Extract 5: Why does Timur suggest meeting at the harbour café?', '["The jellyfish room is closed for cleaning.","He is delayed by traffic on his bus route.","He forgot his ticket at home.","He wants to have lunch before entering."]'::jsonb, 'He is delayed by traffic on his bus route.', 'Timur says his bus got stuck behind roadworks near the bridge and he is running twenty minutes late.', 'easy', 'ml-l-07-p1', 'Everyday Situations at the Aquarium & Maritime Center', NULL),
('f1200000-0000-4000-8000-0000000000d8'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, does the underwater glass tunnel open at nine with the rest of the aquarium?
Staff: Normally it does, yes, though our divers are cleaning the acrylic panels this morning, so it won''t open to visitors until ten-thirty. In the meantime, the coral reef gallery upstairs is already open.

Extract 2
Woman: Hi, I booked two family tickets online for the harbour boat tour, under the name Alimova. Can I collect the boarding passes here?
Man: Let me check. Yes, I see your booking for the two o''clock sailing. Just take this receipt to the kiosk on Pier Four twenty minutes before departure.

Extract 3
Announcement: Attention visitors. The scheduled sea lion feeding at the outdoor pool has been moved from eleven-fifteen to twelve noon due to a routine veterinary check. Guests holding morning seats may keep the same wristbands for the midday session.

Extract 4
Boy: Excuse me, how much is the audio guide for the historic ship exhibition?
Clerk: Standard guides are four pounds each, or six pounds if you''d like the family pack with two headsets. We also require a five-pound refundable deposit, which you get back when you return the device at the exit.

Extract 5
Woman: Hey Timur, are we still meeting inside the jellyfish room at three?
Man: Actually, my bus got stuck behind roadworks near the bridge, so I''m running about twenty minutes late. Why don''t you grab a coffee in the harbour café, and I''ll text you as soon as I''m through the ticket barrier?

Extract 6
Man: Reception speaking, how can I help?
Caller: Hello, I''m calling about the children''s rockpool workshop on Saturday. My son is six—is he old enough to join?
Man: The workshop is designed for ages seven to eleven, I''m afraid. However, we run a sensory touch-tank session for five- and six-year-olds every Sunday morning at ten.

Extract 7
Woman: Could you tell me where the lockers are? My backpack is too heavy to carry around the maritime museum.
Man: Certainly. Walk past the gift shop toward the main lifts, and you''ll see the blue lockers tucked behind the staircase on your left. They take a one-pound coin, which is returned when you unlock them.

Extract 8
Staff: Just a quick reminder before you enter the deep-ocean cinema. Flash photography is strictly prohibited during the screening because it disturbs the light sensors, and please keep phones on silent until the house lights come back on.', NULL, 'Extract 6: What option is available for the caller''s six-year-old son?', '["Joining the Saturday workshop with a parent","Attending a Sunday morning touch-tank session","Booking a private tour on Friday afternoon","Waiting until he turns eight next month"]'::jsonb, 'Attending a Sunday morning touch-tank session', 'The receptionist offers a sensory touch-tank session for five- and six-year-olds on Sunday at ten.', 'easy', 'ml-l-07-p1', 'Everyday Situations at the Aquarium & Maritime Center', NULL),
('f1200000-0000-4000-8000-0000000000d9'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, does the underwater glass tunnel open at nine with the rest of the aquarium?
Staff: Normally it does, yes, though our divers are cleaning the acrylic panels this morning, so it won''t open to visitors until ten-thirty. In the meantime, the coral reef gallery upstairs is already open.

Extract 2
Woman: Hi, I booked two family tickets online for the harbour boat tour, under the name Alimova. Can I collect the boarding passes here?
Man: Let me check. Yes, I see your booking for the two o''clock sailing. Just take this receipt to the kiosk on Pier Four twenty minutes before departure.

Extract 3
Announcement: Attention visitors. The scheduled sea lion feeding at the outdoor pool has been moved from eleven-fifteen to twelve noon due to a routine veterinary check. Guests holding morning seats may keep the same wristbands for the midday session.

Extract 4
Boy: Excuse me, how much is the audio guide for the historic ship exhibition?
Clerk: Standard guides are four pounds each, or six pounds if you''d like the family pack with two headsets. We also require a five-pound refundable deposit, which you get back when you return the device at the exit.

Extract 5
Woman: Hey Timur, are we still meeting inside the jellyfish room at three?
Man: Actually, my bus got stuck behind roadworks near the bridge, so I''m running about twenty minutes late. Why don''t you grab a coffee in the harbour café, and I''ll text you as soon as I''m through the ticket barrier?

Extract 6
Man: Reception speaking, how can I help?
Caller: Hello, I''m calling about the children''s rockpool workshop on Saturday. My son is six—is he old enough to join?
Man: The workshop is designed for ages seven to eleven, I''m afraid. However, we run a sensory touch-tank session for five- and six-year-olds every Sunday morning at ten.

Extract 7
Woman: Could you tell me where the lockers are? My backpack is too heavy to carry around the maritime museum.
Man: Certainly. Walk past the gift shop toward the main lifts, and you''ll see the blue lockers tucked behind the staircase on your left. They take a one-pound coin, which is returned when you unlock them.

Extract 8
Staff: Just a quick reminder before you enter the deep-ocean cinema. Flash photography is strictly prohibited during the screening because it disturbs the light sensors, and please keep phones on silent until the house lights come back on.', NULL, 'Extract 7: Where are the visitor lockers located?', '["Inside the gift shop","Outside the main entrance","Behind the staircase near the lifts","Next to the harbour café"]'::jsonb, 'Behind the staircase near the lifts', 'The man directs her past the gift shop toward the lifts, behind the staircase on the left.', 'easy', 'ml-l-07-p1', 'Everyday Situations at the Aquarium & Maritime Center', NULL),
('f1200000-0000-4000-8000-0000000000da'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, does the underwater glass tunnel open at nine with the rest of the aquarium?
Staff: Normally it does, yes, though our divers are cleaning the acrylic panels this morning, so it won''t open to visitors until ten-thirty. In the meantime, the coral reef gallery upstairs is already open.

Extract 2
Woman: Hi, I booked two family tickets online for the harbour boat tour, under the name Alimova. Can I collect the boarding passes here?
Man: Let me check. Yes, I see your booking for the two o''clock sailing. Just take this receipt to the kiosk on Pier Four twenty minutes before departure.

Extract 3
Announcement: Attention visitors. The scheduled sea lion feeding at the outdoor pool has been moved from eleven-fifteen to twelve noon due to a routine veterinary check. Guests holding morning seats may keep the same wristbands for the midday session.

Extract 4
Boy: Excuse me, how much is the audio guide for the historic ship exhibition?
Clerk: Standard guides are four pounds each, or six pounds if you''d like the family pack with two headsets. We also require a five-pound refundable deposit, which you get back when you return the device at the exit.

Extract 5
Woman: Hey Timur, are we still meeting inside the jellyfish room at three?
Man: Actually, my bus got stuck behind roadworks near the bridge, so I''m running about twenty minutes late. Why don''t you grab a coffee in the harbour café, and I''ll text you as soon as I''m through the ticket barrier?

Extract 6
Man: Reception speaking, how can I help?
Caller: Hello, I''m calling about the children''s rockpool workshop on Saturday. My son is six—is he old enough to join?
Man: The workshop is designed for ages seven to eleven, I''m afraid. However, we run a sensory touch-tank session for five- and six-year-olds every Sunday morning at ten.

Extract 7
Woman: Could you tell me where the lockers are? My backpack is too heavy to carry around the maritime museum.
Man: Certainly. Walk past the gift shop toward the main lifts, and you''ll see the blue lockers tucked behind the staircase on your left. They take a one-pound coin, which is returned when you unlock them.

Extract 8
Staff: Just a quick reminder before you enter the deep-ocean cinema. Flash photography is strictly prohibited during the screening because it disturbs the light sensors, and please keep phones on silent until the house lights come back on.', NULL, 'Extract 8: Why are visitors asked not to use flash photography in the cinema?', '["It frightens the fish in nearby tanks.","It interferes with the light sensors.","It damages the historic ship models.","It violates copyright rules for the film."]'::jsonb, 'It interferes with the light sensors.', 'The staff member says flash photography disturbs the light sensors during the screening.', 'easy', 'ml-l-07-p1', 'Everyday Situations at the Aquarium & Maritime Center', NULL),
('f1200000-0000-4000-8000-0000000000db'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for joining our volunteer team for World Oceans Day at the Aquarium and Maritime Center. Before the doors open to the public, let''s go over a few practical details so you can guide our guests smoothly.

First, our guest speaker, marine biologist Dr. Karimova, was originally scheduled to give her talk at ten-thirty in the main auditorium. However, her ferry was slightly delayed by fog, so the lecture will now begin at eleven o''clock. Please reassure early arrivals that the lobby exhibition is already open.

Second, at the welcome desk, children can pick up a free activity booklet. Last year we handed out blue stickers to mark completed stations, whereas this year every child receives a silver stamp at each marine gallery. Also, make sure you remind parents that pushchairs must be parked in the covered bay beside the ticket office before entering the narrow submarine exhibit.

Third, our outdoor coastal cleanup demonstration has been moved. Because of gusty winds along the pier, we are setting up the sorting tables inside the North Pavilion rather than on the open boardwalk. That space holds up to forty visitors at a time.

Fourth, if anyone asks about the historic lighthouse model workshop, it costs three pounds per person for materials—actually, sorry, that was last month''s weekend rate; today''s festival workshop is funded by the city council, so entry is completely free, though participants need to sign up at the desk by two-fifteen.

Finally, volunteers taking a lunch break can use the staff canteen on the second floor. Please wear your orange badge at all times so security staff recognize you immediately.', NULL, 'Dr. Karimova''s lecture will now begin at ______ o''clock. (ONE WORD AND/OR A NUMBER)', NULL, 'eleven', 'Although originally scheduled for 10:30, her lecture will now begin at eleven o''clock.', 'easy', 'ml-l-07-p2', 'World Oceans Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000000dc'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for joining our volunteer team for World Oceans Day at the Aquarium and Maritime Center. Before the doors open to the public, let''s go over a few practical details so you can guide our guests smoothly.

First, our guest speaker, marine biologist Dr. Karimova, was originally scheduled to give her talk at ten-thirty in the main auditorium. However, her ferry was slightly delayed by fog, so the lecture will now begin at eleven o''clock. Please reassure early arrivals that the lobby exhibition is already open.

Second, at the welcome desk, children can pick up a free activity booklet. Last year we handed out blue stickers to mark completed stations, whereas this year every child receives a silver stamp at each marine gallery. Also, make sure you remind parents that pushchairs must be parked in the covered bay beside the ticket office before entering the narrow submarine exhibit.

Third, our outdoor coastal cleanup demonstration has been moved. Because of gusty winds along the pier, we are setting up the sorting tables inside the North Pavilion rather than on the open boardwalk. That space holds up to forty visitors at a time.

Fourth, if anyone asks about the historic lighthouse model workshop, it costs three pounds per person for materials—actually, sorry, that was last month''s weekend rate; today''s festival workshop is funded by the city council, so entry is completely free, though participants need to sign up at the desk by two-fifteen.

Finally, volunteers taking a lunch break can use the staff canteen on the second floor. Please wear your orange badge at all times so security staff recognize you immediately.', NULL, 'Children completing gallery stations this year will collect a silver ______. (ONE WORD AND/OR A NUMBER)', NULL, 'stamp', 'The briefing states: ''this year every child receives a silver stamp at each marine gallery.''', 'easy', 'ml-l-07-p2', 'World Oceans Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000000dd'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for joining our volunteer team for World Oceans Day at the Aquarium and Maritime Center. Before the doors open to the public, let''s go over a few practical details so you can guide our guests smoothly.

First, our guest speaker, marine biologist Dr. Karimova, was originally scheduled to give her talk at ten-thirty in the main auditorium. However, her ferry was slightly delayed by fog, so the lecture will now begin at eleven o''clock. Please reassure early arrivals that the lobby exhibition is already open.

Second, at the welcome desk, children can pick up a free activity booklet. Last year we handed out blue stickers to mark completed stations, whereas this year every child receives a silver stamp at each marine gallery. Also, make sure you remind parents that pushchairs must be parked in the covered bay beside the ticket office before entering the narrow submarine exhibit.

Third, our outdoor coastal cleanup demonstration has been moved. Because of gusty winds along the pier, we are setting up the sorting tables inside the North Pavilion rather than on the open boardwalk. That space holds up to forty visitors at a time.

Fourth, if anyone asks about the historic lighthouse model workshop, it costs three pounds per person for materials—actually, sorry, that was last month''s weekend rate; today''s festival workshop is funded by the city council, so entry is completely free, though participants need to sign up at the desk by two-fifteen.

Finally, volunteers taking a lunch break can use the staff canteen on the second floor. Please wear your orange badge at all times so security staff recognize you immediately.', NULL, 'Parents should leave their ______ in the covered bay before visiting the submarine exhibit. (ONE WORD AND/OR A NUMBER)', NULL, 'pushchairs', 'Pushchairs must be parked in the covered bay beside the ticket office.', 'easy', 'ml-l-07-p2', 'World Oceans Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000000de'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for joining our volunteer team for World Oceans Day at the Aquarium and Maritime Center. Before the doors open to the public, let''s go over a few practical details so you can guide our guests smoothly.

First, our guest speaker, marine biologist Dr. Karimova, was originally scheduled to give her talk at ten-thirty in the main auditorium. However, her ferry was slightly delayed by fog, so the lecture will now begin at eleven o''clock. Please reassure early arrivals that the lobby exhibition is already open.

Second, at the welcome desk, children can pick up a free activity booklet. Last year we handed out blue stickers to mark completed stations, whereas this year every child receives a silver stamp at each marine gallery. Also, make sure you remind parents that pushchairs must be parked in the covered bay beside the ticket office before entering the narrow submarine exhibit.

Third, our outdoor coastal cleanup demonstration has been moved. Because of gusty winds along the pier, we are setting up the sorting tables inside the North Pavilion rather than on the open boardwalk. That space holds up to forty visitors at a time.

Fourth, if anyone asks about the historic lighthouse model workshop, it costs three pounds per person for materials—actually, sorry, that was last month''s weekend rate; today''s festival workshop is funded by the city council, so entry is completely free, though participants need to sign up at the desk by two-fifteen.

Finally, volunteers taking a lunch break can use the staff canteen on the second floor. Please wear your orange badge at all times so security staff recognize you immediately.', NULL, 'The coastal cleanup demonstration has been relocated to the ______ Pavilion. (ONE WORD AND/OR A NUMBER)', NULL, 'North', 'Because of gusty winds, the sorting tables are set up inside the North Pavilion.', 'easy', 'ml-l-07-p2', 'World Oceans Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000000df'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for joining our volunteer team for World Oceans Day at the Aquarium and Maritime Center. Before the doors open to the public, let''s go over a few practical details so you can guide our guests smoothly.

First, our guest speaker, marine biologist Dr. Karimova, was originally scheduled to give her talk at ten-thirty in the main auditorium. However, her ferry was slightly delayed by fog, so the lecture will now begin at eleven o''clock. Please reassure early arrivals that the lobby exhibition is already open.

Second, at the welcome desk, children can pick up a free activity booklet. Last year we handed out blue stickers to mark completed stations, whereas this year every child receives a silver stamp at each marine gallery. Also, make sure you remind parents that pushchairs must be parked in the covered bay beside the ticket office before entering the narrow submarine exhibit.

Third, our outdoor coastal cleanup demonstration has been moved. Because of gusty winds along the pier, we are setting up the sorting tables inside the North Pavilion rather than on the open boardwalk. That space holds up to forty visitors at a time.

Fourth, if anyone asks about the historic lighthouse model workshop, it costs three pounds per person for materials—actually, sorry, that was last month''s weekend rate; today''s festival workshop is funded by the city council, so entry is completely free, though participants need to sign up at the desk by two-fifteen.

Finally, volunteers taking a lunch break can use the staff canteen on the second floor. Please wear your orange badge at all times so security staff recognize you immediately.', NULL, 'The indoor demonstration space can hold a maximum of ______ visitors at once. (ONE WORD AND/OR A NUMBER)', NULL, 'forty', 'The speaker notes: ''That space holds up to forty visitors at a time.''', 'easy', 'ml-l-07-p2', 'World Oceans Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000000e0'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for joining our volunteer team for World Oceans Day at the Aquarium and Maritime Center. Before the doors open to the public, let''s go over a few practical details so you can guide our guests smoothly.

First, our guest speaker, marine biologist Dr. Karimova, was originally scheduled to give her talk at ten-thirty in the main auditorium. However, her ferry was slightly delayed by fog, so the lecture will now begin at eleven o''clock. Please reassure early arrivals that the lobby exhibition is already open.

Second, at the welcome desk, children can pick up a free activity booklet. Last year we handed out blue stickers to mark completed stations, whereas this year every child receives a silver stamp at each marine gallery. Also, make sure you remind parents that pushchairs must be parked in the covered bay beside the ticket office before entering the narrow submarine exhibit.

Third, our outdoor coastal cleanup demonstration has been moved. Because of gusty winds along the pier, we are setting up the sorting tables inside the North Pavilion rather than on the open boardwalk. That space holds up to forty visitors at a time.

Fourth, if anyone asks about the historic lighthouse model workshop, it costs three pounds per person for materials—actually, sorry, that was last month''s weekend rate; today''s festival workshop is funded by the city council, so entry is completely free, though participants need to sign up at the desk by two-fifteen.

Finally, volunteers taking a lunch break can use the staff canteen on the second floor. Please wear your orange badge at all times so security staff recognize you immediately.', NULL, 'Volunteers must wear their ______ badge throughout the day. (ONE WORD AND/OR A NUMBER)', NULL, 'orange', 'Volunteers are asked to ''wear your orange badge at all times.''', 'easy', 'ml-l-07-p2', 'World Oceans Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-0000000000e1'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I''ve visited quite a few maritime museums over the years, and usually the wall plaques are so dense with dates that you stop reading after twenty minutes. What made this new audio-visual tour stand out for me was how clearly the narration explained the life of ordinary sailors. Hearing short diary excerpts read aloud while standing beside the wooden hull really brought the nineteenth century to life without overwhelming me with technical jargon.

Speaker 2: Honestly, I found the tablet interface more distracting than helpful. Every time I walked near a display case, the sensor triggered a pop-up video automatically, even when I just wanted to look at the brass compasses in peace. When I tried to switch off the auto-play feature, the menu froze for half a minute. I ended up turning the volume down completely and relying on the printed map.

Speaker 3: My favourite part wasn''t the main shipwreck hall—it was the interactive depth-sonar game in the oceanography wing. My ten-year-old daughter and I spent nearly forty minutes mapping underwater ridges together on the touch screen. Neither of us expected to stay that long, yet it sparked a whole conversation on the train home about how research vessels chart the seabed.

Speaker 4: I think the museum team put real effort into the visuals, though the background soundscape in the storm gallery is far too loud. With thunder effects booming from overhead speakers, I could barely hear the narrator on my headset, and my elderly father had to step out early because the noise gave him a headache. Lowering the ambient volume would make the whole wing much more comfortable.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Automatic triggers and software freezes made the device frustrating.
B. The human stories in the narration made history feel vivid and accessible.
C. Excessive room volume interfered with hearing the commentary.
D. A hands-on mapping activity kept both parent and child engaged.
E. The ticket price for the audio-visual tour was unreasonably high.
F. There were not enough seating areas along the exhibition route.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 1 praises how diary excerpts brought ordinary sailors'' lives to life without technical jargon.', 'medium', 'ml-l-07-p3', 'Visitor Opinions on the New Maritime Audio-Visual Tour', NULL),
('f1200000-0000-4000-8000-0000000000e2'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I''ve visited quite a few maritime museums over the years, and usually the wall plaques are so dense with dates that you stop reading after twenty minutes. What made this new audio-visual tour stand out for me was how clearly the narration explained the life of ordinary sailors. Hearing short diary excerpts read aloud while standing beside the wooden hull really brought the nineteenth century to life without overwhelming me with technical jargon.

Speaker 2: Honestly, I found the tablet interface more distracting than helpful. Every time I walked near a display case, the sensor triggered a pop-up video automatically, even when I just wanted to look at the brass compasses in peace. When I tried to switch off the auto-play feature, the menu froze for half a minute. I ended up turning the volume down completely and relying on the printed map.

Speaker 3: My favourite part wasn''t the main shipwreck hall—it was the interactive depth-sonar game in the oceanography wing. My ten-year-old daughter and I spent nearly forty minutes mapping underwater ridges together on the touch screen. Neither of us expected to stay that long, yet it sparked a whole conversation on the train home about how research vessels chart the seabed.

Speaker 4: I think the museum team put real effort into the visuals, though the background soundscape in the storm gallery is far too loud. With thunder effects booming from overhead speakers, I could barely hear the narrator on my headset, and my elderly father had to step out early because the noise gave him a headache. Lowering the ambient volume would make the whole wing much more comfortable.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Automatic triggers and software freezes made the device frustrating.
B. The human stories in the narration made history feel vivid and accessible.
C. Excessive room volume interfered with hearing the commentary.
D. A hands-on mapping activity kept both parent and child engaged.
E. The ticket price for the audio-visual tour was unreasonably high.
F. There were not enough seating areas along the exhibition route.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 2 complains about pop-up videos triggering automatically and the menu freezing when trying to turn auto-play off.', 'medium', 'ml-l-07-p3', 'Visitor Opinions on the New Maritime Audio-Visual Tour', NULL),
('f1200000-0000-4000-8000-0000000000e3'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I''ve visited quite a few maritime museums over the years, and usually the wall plaques are so dense with dates that you stop reading after twenty minutes. What made this new audio-visual tour stand out for me was how clearly the narration explained the life of ordinary sailors. Hearing short diary excerpts read aloud while standing beside the wooden hull really brought the nineteenth century to life without overwhelming me with technical jargon.

Speaker 2: Honestly, I found the tablet interface more distracting than helpful. Every time I walked near a display case, the sensor triggered a pop-up video automatically, even when I just wanted to look at the brass compasses in peace. When I tried to switch off the auto-play feature, the menu froze for half a minute. I ended up turning the volume down completely and relying on the printed map.

Speaker 3: My favourite part wasn''t the main shipwreck hall—it was the interactive depth-sonar game in the oceanography wing. My ten-year-old daughter and I spent nearly forty minutes mapping underwater ridges together on the touch screen. Neither of us expected to stay that long, yet it sparked a whole conversation on the train home about how research vessels chart the seabed.

Speaker 4: I think the museum team put real effort into the visuals, though the background soundscape in the storm gallery is far too loud. With thunder effects booming from overhead speakers, I could barely hear the narrator on my headset, and my elderly father had to step out early because the noise gave him a headache. Lowering the ambient volume would make the whole wing much more comfortable.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Automatic triggers and software freezes made the device frustrating.
B. The human stories in the narration made history feel vivid and accessible.
C. Excessive room volume interfered with hearing the commentary.
D. A hands-on mapping activity kept both parent and child engaged.
E. The ticket price for the audio-visual tour was unreasonably high.
F. There were not enough seating areas along the exhibition route.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 3 and their daughter spent nearly forty minutes on the interactive depth-sonar mapping game.', 'medium', 'ml-l-07-p3', 'Visitor Opinions on the New Maritime Audio-Visual Tour', NULL),
('f1200000-0000-4000-8000-0000000000e4'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I''ve visited quite a few maritime museums over the years, and usually the wall plaques are so dense with dates that you stop reading after twenty minutes. What made this new audio-visual tour stand out for me was how clearly the narration explained the life of ordinary sailors. Hearing short diary excerpts read aloud while standing beside the wooden hull really brought the nineteenth century to life without overwhelming me with technical jargon.

Speaker 2: Honestly, I found the tablet interface more distracting than helpful. Every time I walked near a display case, the sensor triggered a pop-up video automatically, even when I just wanted to look at the brass compasses in peace. When I tried to switch off the auto-play feature, the menu froze for half a minute. I ended up turning the volume down completely and relying on the printed map.

Speaker 3: My favourite part wasn''t the main shipwreck hall—it was the interactive depth-sonar game in the oceanography wing. My ten-year-old daughter and I spent nearly forty minutes mapping underwater ridges together on the touch screen. Neither of us expected to stay that long, yet it sparked a whole conversation on the train home about how research vessels chart the seabed.

Speaker 4: I think the museum team put real effort into the visuals, though the background soundscape in the storm gallery is far too loud. With thunder effects booming from overhead speakers, I could barely hear the narrator on my headset, and my elderly father had to step out early because the noise gave him a headache. Lowering the ambient volume would make the whole wing much more comfortable.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Automatic triggers and software freezes made the device frustrating.
B. The human stories in the narration made history feel vivid and accessible.
C. Excessive room volume interfered with hearing the commentary.
D. A hands-on mapping activity kept both parent and child engaged.
E. The ticket price for the audio-visual tour was unreasonably high.
F. There were not enough seating areas along the exhibition route.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 4 says the booming storm soundscape drowned out the narrator and gave their father a headache.', 'medium', 'ml-l-07-p3', 'Visitor Opinions on the New Maritime Audio-Visual Tour', NULL),
('f1200000-0000-4000-8000-0000000000e5'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Aquarium and Maritime Center! Please unfold your ground-floor orientation map so we can trace the main galleries before you begin exploring.

You enter through the Main Entrance at the bottom center of the plan, right beside the Ticket Desk. Just ahead of you is the bright Harbour Rotunda, and tucked into the bottom-left corner is our Gift Shop.

If you''d like to drop off coats or check in a school group first, turn immediately right as you pass the Ticket Desk. That bottom-right room is the Group Cloakroom & Briefing Hall, conveniently placed near the doors so classes don''t crowd the main lobby.

Now walk back to the Harbour Rotunda and head left into the western wing. Directly above the Gift Shop in the middle-left section is the Coastal Touch Pool, where children can gently feel starfish under staff supervision. Continue straight north past the Touch Pool into the top-left corner, and you''ll reach the Jellyfish Glow Gallery, which is kept darkened so the tanks shine clearly.

Returning to the heart of the building, right in the center above the Harbour Rotunda stands our giant Central Kelp Tank, stretching two storeys high. Directly behind it at the very top-center of the map is the Deep-Ocean Cinema, where our twenty-minute documentary screens every half hour.

Finally, head across to the eastern wing on your right. In the middle-right hall, directly opposite the Coastal Touch Pool, we have the Historic Shipwrecks Exhibition, featuring recovered anchors and navigation instruments. And if you continue up into the top-right corner, you''ll find the Sea Turtle Rehabilitation Bay, where our vets care for rescued coastal turtles.', NULL, 'Where is the Group Cloakroom & Briefing Hall located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right past the Ticket Desk leads to the bottom-right room, which is Zone G.', 'medium', 'ml-l-07-p4', 'Aquarium & Maritime Center Ground-Floor Orientation', '{"title":"Aquarium & Maritime Center — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Ticket Desk (just inside Main Entrance)","Harbour Rotunda (center-bottom)","Gift Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner above the Touch Pool"},{"label":"B","position":"top-center","hint":"Directly north of the Central Kelp Tank"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West wing, just above the Gift Shop"},{"label":"E","position":"center","hint":"Middle of the building above Harbour Rotunda"},{"label":"F","position":"middle-right","hint":"East wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Ticket Desk"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000e6'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Aquarium and Maritime Center! Please unfold your ground-floor orientation map so we can trace the main galleries before you begin exploring.

You enter through the Main Entrance at the bottom center of the plan, right beside the Ticket Desk. Just ahead of you is the bright Harbour Rotunda, and tucked into the bottom-left corner is our Gift Shop.

If you''d like to drop off coats or check in a school group first, turn immediately right as you pass the Ticket Desk. That bottom-right room is the Group Cloakroom & Briefing Hall, conveniently placed near the doors so classes don''t crowd the main lobby.

Now walk back to the Harbour Rotunda and head left into the western wing. Directly above the Gift Shop in the middle-left section is the Coastal Touch Pool, where children can gently feel starfish under staff supervision. Continue straight north past the Touch Pool into the top-left corner, and you''ll reach the Jellyfish Glow Gallery, which is kept darkened so the tanks shine clearly.

Returning to the heart of the building, right in the center above the Harbour Rotunda stands our giant Central Kelp Tank, stretching two storeys high. Directly behind it at the very top-center of the map is the Deep-Ocean Cinema, where our twenty-minute documentary screens every half hour.

Finally, head across to the eastern wing on your right. In the middle-right hall, directly opposite the Coastal Touch Pool, we have the Historic Shipwrecks Exhibition, featuring recovered anchors and navigation instruments. And if you continue up into the top-right corner, you''ll find the Sea Turtle Rehabilitation Bay, where our vets care for rescued coastal turtles.', NULL, 'Which zone represents the Coastal Touch Pool?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Directly above the Gift Shop in the middle-left section is Zone D.', 'medium', 'ml-l-07-p4', 'Aquarium & Maritime Center Ground-Floor Orientation', '{"title":"Aquarium & Maritime Center — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Ticket Desk (just inside Main Entrance)","Harbour Rotunda (center-bottom)","Gift Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner above the Touch Pool"},{"label":"B","position":"top-center","hint":"Directly north of the Central Kelp Tank"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West wing, just above the Gift Shop"},{"label":"E","position":"center","hint":"Middle of the building above Harbour Rotunda"},{"label":"F","position":"middle-right","hint":"East wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Ticket Desk"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000e7'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Aquarium and Maritime Center! Please unfold your ground-floor orientation map so we can trace the main galleries before you begin exploring.

You enter through the Main Entrance at the bottom center of the plan, right beside the Ticket Desk. Just ahead of you is the bright Harbour Rotunda, and tucked into the bottom-left corner is our Gift Shop.

If you''d like to drop off coats or check in a school group first, turn immediately right as you pass the Ticket Desk. That bottom-right room is the Group Cloakroom & Briefing Hall, conveniently placed near the doors so classes don''t crowd the main lobby.

Now walk back to the Harbour Rotunda and head left into the western wing. Directly above the Gift Shop in the middle-left section is the Coastal Touch Pool, where children can gently feel starfish under staff supervision. Continue straight north past the Touch Pool into the top-left corner, and you''ll reach the Jellyfish Glow Gallery, which is kept darkened so the tanks shine clearly.

Returning to the heart of the building, right in the center above the Harbour Rotunda stands our giant Central Kelp Tank, stretching two storeys high. Directly behind it at the very top-center of the map is the Deep-Ocean Cinema, where our twenty-minute documentary screens every half hour.

Finally, head across to the eastern wing on your right. In the middle-right hall, directly opposite the Coastal Touch Pool, we have the Historic Shipwrecks Exhibition, featuring recovered anchors and navigation instruments. And if you continue up into the top-right corner, you''ll find the Sea Turtle Rehabilitation Bay, where our vets care for rescued coastal turtles.', NULL, 'Where can visitors find the Jellyfish Glow Gallery?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing north past the Touch Pool into the top-left corner leads to Zone A.', 'medium', 'ml-l-07-p4', 'Aquarium & Maritime Center Ground-Floor Orientation', '{"title":"Aquarium & Maritime Center — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Ticket Desk (just inside Main Entrance)","Harbour Rotunda (center-bottom)","Gift Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner above the Touch Pool"},{"label":"B","position":"top-center","hint":"Directly north of the Central Kelp Tank"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West wing, just above the Gift Shop"},{"label":"E","position":"center","hint":"Middle of the building above Harbour Rotunda"},{"label":"F","position":"middle-right","hint":"East wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Ticket Desk"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000e8'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Aquarium and Maritime Center! Please unfold your ground-floor orientation map so we can trace the main galleries before you begin exploring.

You enter through the Main Entrance at the bottom center of the plan, right beside the Ticket Desk. Just ahead of you is the bright Harbour Rotunda, and tucked into the bottom-left corner is our Gift Shop.

If you''d like to drop off coats or check in a school group first, turn immediately right as you pass the Ticket Desk. That bottom-right room is the Group Cloakroom & Briefing Hall, conveniently placed near the doors so classes don''t crowd the main lobby.

Now walk back to the Harbour Rotunda and head left into the western wing. Directly above the Gift Shop in the middle-left section is the Coastal Touch Pool, where children can gently feel starfish under staff supervision. Continue straight north past the Touch Pool into the top-left corner, and you''ll reach the Jellyfish Glow Gallery, which is kept darkened so the tanks shine clearly.

Returning to the heart of the building, right in the center above the Harbour Rotunda stands our giant Central Kelp Tank, stretching two storeys high. Directly behind it at the very top-center of the map is the Deep-Ocean Cinema, where our twenty-minute documentary screens every half hour.

Finally, head across to the eastern wing on your right. In the middle-right hall, directly opposite the Coastal Touch Pool, we have the Historic Shipwrecks Exhibition, featuring recovered anchors and navigation instruments. And if you continue up into the top-right corner, you''ll find the Sea Turtle Rehabilitation Bay, where our vets care for rescued coastal turtles.', NULL, 'Which zone is the Deep-Ocean Cinema?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the Central Kelp Tank (E) at the top-center of the map is Zone B.', 'medium', 'ml-l-07-p4', 'Aquarium & Maritime Center Ground-Floor Orientation', '{"title":"Aquarium & Maritime Center — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Ticket Desk (just inside Main Entrance)","Harbour Rotunda (center-bottom)","Gift Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner above the Touch Pool"},{"label":"B","position":"top-center","hint":"Directly north of the Central Kelp Tank"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West wing, just above the Gift Shop"},{"label":"E","position":"center","hint":"Middle of the building above Harbour Rotunda"},{"label":"F","position":"middle-right","hint":"East wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Ticket Desk"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000e9'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Aquarium and Maritime Center! Please unfold your ground-floor orientation map so we can trace the main galleries before you begin exploring.

You enter through the Main Entrance at the bottom center of the plan, right beside the Ticket Desk. Just ahead of you is the bright Harbour Rotunda, and tucked into the bottom-left corner is our Gift Shop.

If you''d like to drop off coats or check in a school group first, turn immediately right as you pass the Ticket Desk. That bottom-right room is the Group Cloakroom & Briefing Hall, conveniently placed near the doors so classes don''t crowd the main lobby.

Now walk back to the Harbour Rotunda and head left into the western wing. Directly above the Gift Shop in the middle-left section is the Coastal Touch Pool, where children can gently feel starfish under staff supervision. Continue straight north past the Touch Pool into the top-left corner, and you''ll reach the Jellyfish Glow Gallery, which is kept darkened so the tanks shine clearly.

Returning to the heart of the building, right in the center above the Harbour Rotunda stands our giant Central Kelp Tank, stretching two storeys high. Directly behind it at the very top-center of the map is the Deep-Ocean Cinema, where our twenty-minute documentary screens every half hour.

Finally, head across to the eastern wing on your right. In the middle-right hall, directly opposite the Coastal Touch Pool, we have the Historic Shipwrecks Exhibition, featuring recovered anchors and navigation instruments. And if you continue up into the top-right corner, you''ll find the Sea Turtle Rehabilitation Bay, where our vets care for rescued coastal turtles.', NULL, 'Where is the Historic Shipwrecks Exhibition situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right hall directly opposite the Coastal Touch Pool (D) is Zone F.', 'medium', 'ml-l-07-p4', 'Aquarium & Maritime Center Ground-Floor Orientation', '{"title":"Aquarium & Maritime Center — Ground Floor Plan","entrance":"Main Entrance (Bottom Center)","landmarks":["Ticket Desk (just inside Main Entrance)","Harbour Rotunda (center-bottom)","Gift Shop (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner above the Touch Pool"},{"label":"B","position":"top-center","hint":"Directly north of the Central Kelp Tank"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West wing, just above the Gift Shop"},{"label":"E","position":"center","hint":"Middle of the building above Harbour Rotunda"},{"label":"F","position":"middle-right","hint":"East wing, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the Ticket Desk"}]}'::jsonb),
('f1200000-0000-4000-8000-0000000000ea'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve reviewed the draft labels for the new Baltic estuary tank, and I''m worried visitors—especially families with younger children—might skim right past the salinity chart without taking anything in.
Nadia: I see what you mean—the numbers look like a dense textbook table right now. Instead of listing percentages in small print, what if we place a simple colour-coded dial next to the glass showing how freshwater rivers mix with salty seawater?
Curator: That''s much more intuitive, especially for younger students visiting on school trips. Keep the scientific data on the QR code link for university groups, though, so we don''t lose depth or academic accuracy.
Nadia: Agreed—I''ll revise the graphic panel and send you a proof before Friday''s print deadline.

Extract 2
Technician: Excuse me, Mr. Davis, the chiller unit on Tank Four has been drawing twenty percent more power than usual all this week, and the condenser fans are running almost nonstop.
Manager: Is the compressor failing, or is warm air leaking into the basement plant room from the loading bay?
Technician: Neither, actually. When contractors repainted the outer corridor on Monday, they stacked empty paint crates right against the rear intake grille, blocking airflow. Once we cleared the crates, the temperature stabilized immediately, though I''d like to paint yellow floor markings so nobody blocks that vent again.
Manager: Good catch—go ahead and order the floor tape today and log the incident in the maintenance book.

Extract 3
Student: Dr. Bekov, I''m applying for the summer aquarist internship, and I''m quite nervous because I''ve never worked in a large public aquarium before.
Dr. Bekov: That''s completely fine—we don''t expect undergraduates to have commercial tank experience. What really separates strong applicants is reliability during early-morning water-quality testing and clear, consistent note-taking when fish behaviour changes.
Student: I''ve kept freshwater aquariums at home for four years and logged water chemistry every week in a notebook. Should I mention that on my application?
Dr. Bekov: Definitely—concrete habits like daily logging matter far more to us than flashy coursework or memorized Latin names.', NULL, 'Extract 1: Why does the curator dislike the current salinity chart?', '["The numbers are scientifically inaccurate.","Visitors are likely to ignore it because it looks too dense.","The print deadline has already passed.","It is placed too high for children to read."]'::jsonb, 'Visitors are likely to ignore it because it looks too dense.', 'The curator worries visitors might skim past it, and Nadia agrees the numbers look like a textbook table.', 'medium', 'ml-l-07-p5', 'Conversations on Marine Conservation & Aquarium Operations', NULL),
('f1200000-0000-4000-8000-0000000000eb'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve reviewed the draft labels for the new Baltic estuary tank, and I''m worried visitors—especially families with younger children—might skim right past the salinity chart without taking anything in.
Nadia: I see what you mean—the numbers look like a dense textbook table right now. Instead of listing percentages in small print, what if we place a simple colour-coded dial next to the glass showing how freshwater rivers mix with salty seawater?
Curator: That''s much more intuitive, especially for younger students visiting on school trips. Keep the scientific data on the QR code link for university groups, though, so we don''t lose depth or academic accuracy.
Nadia: Agreed—I''ll revise the graphic panel and send you a proof before Friday''s print deadline.

Extract 2
Technician: Excuse me, Mr. Davis, the chiller unit on Tank Four has been drawing twenty percent more power than usual all this week, and the condenser fans are running almost nonstop.
Manager: Is the compressor failing, or is warm air leaking into the basement plant room from the loading bay?
Technician: Neither, actually. When contractors repainted the outer corridor on Monday, they stacked empty paint crates right against the rear intake grille, blocking airflow. Once we cleared the crates, the temperature stabilized immediately, though I''d like to paint yellow floor markings so nobody blocks that vent again.
Manager: Good catch—go ahead and order the floor tape today and log the incident in the maintenance book.

Extract 3
Student: Dr. Bekov, I''m applying for the summer aquarist internship, and I''m quite nervous because I''ve never worked in a large public aquarium before.
Dr. Bekov: That''s completely fine—we don''t expect undergraduates to have commercial tank experience. What really separates strong applicants is reliability during early-morning water-quality testing and clear, consistent note-taking when fish behaviour changes.
Student: I''ve kept freshwater aquariums at home for four years and logged water chemistry every week in a notebook. Should I mention that on my application?
Dr. Bekov: Definitely—concrete habits like daily logging matter far more to us than flashy coursework or memorized Latin names.', NULL, 'Extract 1: Where will the detailed scientific data be placed?', '["On a separate printed leaflet","Inside the gift shop guidebook","Behind a QR code link","On the main lobby screen"]'::jsonb, 'Behind a QR code link', 'The curator asks Nadia to keep the scientific data on the QR code link for university groups.', 'medium', 'ml-l-07-p5', 'Conversations on Marine Conservation & Aquarium Operations', NULL),
('f1200000-0000-4000-8000-0000000000ec'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve reviewed the draft labels for the new Baltic estuary tank, and I''m worried visitors—especially families with younger children—might skim right past the salinity chart without taking anything in.
Nadia: I see what you mean—the numbers look like a dense textbook table right now. Instead of listing percentages in small print, what if we place a simple colour-coded dial next to the glass showing how freshwater rivers mix with salty seawater?
Curator: That''s much more intuitive, especially for younger students visiting on school trips. Keep the scientific data on the QR code link for university groups, though, so we don''t lose depth or academic accuracy.
Nadia: Agreed—I''ll revise the graphic panel and send you a proof before Friday''s print deadline.

Extract 2
Technician: Excuse me, Mr. Davis, the chiller unit on Tank Four has been drawing twenty percent more power than usual all this week, and the condenser fans are running almost nonstop.
Manager: Is the compressor failing, or is warm air leaking into the basement plant room from the loading bay?
Technician: Neither, actually. When contractors repainted the outer corridor on Monday, they stacked empty paint crates right against the rear intake grille, blocking airflow. Once we cleared the crates, the temperature stabilized immediately, though I''d like to paint yellow floor markings so nobody blocks that vent again.
Manager: Good catch—go ahead and order the floor tape today and log the incident in the maintenance book.

Extract 3
Student: Dr. Bekov, I''m applying for the summer aquarist internship, and I''m quite nervous because I''ve never worked in a large public aquarium before.
Dr. Bekov: That''s completely fine—we don''t expect undergraduates to have commercial tank experience. What really separates strong applicants is reliability during early-morning water-quality testing and clear, consistent note-taking when fish behaviour changes.
Student: I''ve kept freshwater aquariums at home for four years and logged water chemistry every week in a notebook. Should I mention that on my application?
Dr. Bekov: Definitely—concrete habits like daily logging matter far more to us than flashy coursework or memorized Latin names.', NULL, 'Extract 2: What caused Tank Four''s chiller unit to use extra power?', '["A worn-out compressor inside the unit","Stacked crates obstructing the air intake","A broken thermostat in the plant room","Warm weather outside the building"]'::jsonb, 'Stacked crates obstructing the air intake', 'Painters stacked empty paint crates against the rear intake grille, blocking airflow.', 'medium', 'ml-l-07-p5', 'Conversations on Marine Conservation & Aquarium Operations', NULL),
('f1200000-0000-4000-8000-0000000000ed'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve reviewed the draft labels for the new Baltic estuary tank, and I''m worried visitors—especially families with younger children—might skim right past the salinity chart without taking anything in.
Nadia: I see what you mean—the numbers look like a dense textbook table right now. Instead of listing percentages in small print, what if we place a simple colour-coded dial next to the glass showing how freshwater rivers mix with salty seawater?
Curator: That''s much more intuitive, especially for younger students visiting on school trips. Keep the scientific data on the QR code link for university groups, though, so we don''t lose depth or academic accuracy.
Nadia: Agreed—I''ll revise the graphic panel and send you a proof before Friday''s print deadline.

Extract 2
Technician: Excuse me, Mr. Davis, the chiller unit on Tank Four has been drawing twenty percent more power than usual all this week, and the condenser fans are running almost nonstop.
Manager: Is the compressor failing, or is warm air leaking into the basement plant room from the loading bay?
Technician: Neither, actually. When contractors repainted the outer corridor on Monday, they stacked empty paint crates right against the rear intake grille, blocking airflow. Once we cleared the crates, the temperature stabilized immediately, though I''d like to paint yellow floor markings so nobody blocks that vent again.
Manager: Good catch—go ahead and order the floor tape today and log the incident in the maintenance book.

Extract 3
Student: Dr. Bekov, I''m applying for the summer aquarist internship, and I''m quite nervous because I''ve never worked in a large public aquarium before.
Dr. Bekov: That''s completely fine—we don''t expect undergraduates to have commercial tank experience. What really separates strong applicants is reliability during early-morning water-quality testing and clear, consistent note-taking when fish behaviour changes.
Student: I''ve kept freshwater aquariums at home for four years and logged water chemistry every week in a notebook. Should I mention that on my application?
Dr. Bekov: Definitely—concrete habits like daily logging matter far more to us than flashy coursework or memorized Latin names.', NULL, 'Extract 2: What preventive measure does the technician propose?', '["Moving the chiller unit to the roof","Installing a louder temperature alarm","Adding yellow floor markings near the vent","Locking the corridor during maintenance"]'::jsonb, 'Adding yellow floor markings near the vent', 'The technician wants to paint yellow floor markings so nobody blocks the vent again.', 'medium', 'ml-l-07-p5', 'Conversations on Marine Conservation & Aquarium Operations', NULL),
('f1200000-0000-4000-8000-0000000000ee'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve reviewed the draft labels for the new Baltic estuary tank, and I''m worried visitors—especially families with younger children—might skim right past the salinity chart without taking anything in.
Nadia: I see what you mean—the numbers look like a dense textbook table right now. Instead of listing percentages in small print, what if we place a simple colour-coded dial next to the glass showing how freshwater rivers mix with salty seawater?
Curator: That''s much more intuitive, especially for younger students visiting on school trips. Keep the scientific data on the QR code link for university groups, though, so we don''t lose depth or academic accuracy.
Nadia: Agreed—I''ll revise the graphic panel and send you a proof before Friday''s print deadline.

Extract 2
Technician: Excuse me, Mr. Davis, the chiller unit on Tank Four has been drawing twenty percent more power than usual all this week, and the condenser fans are running almost nonstop.
Manager: Is the compressor failing, or is warm air leaking into the basement plant room from the loading bay?
Technician: Neither, actually. When contractors repainted the outer corridor on Monday, they stacked empty paint crates right against the rear intake grille, blocking airflow. Once we cleared the crates, the temperature stabilized immediately, though I''d like to paint yellow floor markings so nobody blocks that vent again.
Manager: Good catch—go ahead and order the floor tape today and log the incident in the maintenance book.

Extract 3
Student: Dr. Bekov, I''m applying for the summer aquarist internship, and I''m quite nervous because I''ve never worked in a large public aquarium before.
Dr. Bekov: That''s completely fine—we don''t expect undergraduates to have commercial tank experience. What really separates strong applicants is reliability during early-morning water-quality testing and clear, consistent note-taking when fish behaviour changes.
Student: I''ve kept freshwater aquariums at home for four years and logged water chemistry every week in a notebook. Should I mention that on my application?
Dr. Bekov: Definitely—concrete habits like daily logging matter far more to us than flashy coursework or memorized Latin names.', NULL, 'Extract 3: What quality does Dr. Bekov value most in summer interns?', '["Prior employment at a large aquarium","Advanced university coursework in biology","Dependability with routine testing and careful records","Confidence speaking to large tour groups"]'::jsonb, 'Dependability with routine testing and careful records', 'Dr. Bekov emphasizes reliability during early-morning water-quality testing and clear note-taking.', 'medium', 'ml-l-07-p5', 'Conversations on Marine Conservation & Aquarium Operations', NULL),
('f1200000-0000-4000-8000-0000000000ef'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Curator: Nadia, I''ve reviewed the draft labels for the new Baltic estuary tank, and I''m worried visitors—especially families with younger children—might skim right past the salinity chart without taking anything in.
Nadia: I see what you mean—the numbers look like a dense textbook table right now. Instead of listing percentages in small print, what if we place a simple colour-coded dial next to the glass showing how freshwater rivers mix with salty seawater?
Curator: That''s much more intuitive, especially for younger students visiting on school trips. Keep the scientific data on the QR code link for university groups, though, so we don''t lose depth or academic accuracy.
Nadia: Agreed—I''ll revise the graphic panel and send you a proof before Friday''s print deadline.

Extract 2
Technician: Excuse me, Mr. Davis, the chiller unit on Tank Four has been drawing twenty percent more power than usual all this week, and the condenser fans are running almost nonstop.
Manager: Is the compressor failing, or is warm air leaking into the basement plant room from the loading bay?
Technician: Neither, actually. When contractors repainted the outer corridor on Monday, they stacked empty paint crates right against the rear intake grille, blocking airflow. Once we cleared the crates, the temperature stabilized immediately, though I''d like to paint yellow floor markings so nobody blocks that vent again.
Manager: Good catch—go ahead and order the floor tape today and log the incident in the maintenance book.

Extract 3
Student: Dr. Bekov, I''m applying for the summer aquarist internship, and I''m quite nervous because I''ve never worked in a large public aquarium before.
Dr. Bekov: That''s completely fine—we don''t expect undergraduates to have commercial tank experience. What really separates strong applicants is reliability during early-morning water-quality testing and clear, consistent note-taking when fish behaviour changes.
Student: I''ve kept freshwater aquariums at home for four years and logged water chemistry every week in a notebook. Should I mention that on my application?
Dr. Bekov: Definitely—concrete habits like daily logging matter far more to us than flashy coursework or memorized Latin names.', NULL, 'Extract 3: Why does Dr. Bekov encourage the student to mention their home aquariums?', '["It shows consistent practical habits like weekly logging.","The center needs help designing a new freshwater tank.","It proves the student can repair filtration pumps.","Few applicants have ever owned pets."]'::jsonb, 'It shows consistent practical habits like weekly logging.', 'Dr. Bekov says concrete habits like daily logging matter far more than flashy coursework.', 'medium', 'ml-l-07-p5', 'Conversations on Marine Conservation & Aquarium Operations', NULL),
('f1200000-0000-4000-8000-0000000000f0'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s marine engineering seminar, we are looking behind the scenes at how modern oceanariums design, build, and maintain massive underwater habitats that keep delicate sea creatures healthy while offering visitors an unobstructed view.

When public aquariums first became popular in the mid-nineteenth century, exhibition tanks were built with thick plate glass set into heavy cast-iron frames. While iron was strong, it corroded rapidly in saltwater, and plate glass shattered easily if water pressure spiked—limiting tanks to shallow depths of just one or two metres. Moreover, thick glass distorted light, making fish appear warped or blurred from certain angles.

Everything changed in the nineteen-seventies with the widespread adoption of cast acrylic. Unlike conventional glass, acrylic has nearly the same refractive index as water, meaning visitors can peer into a ten-metre-deep shark lagoon with almost zero visual distortion. Even more remarkably, acrylic panels can be chemically bonded on site, creating seamless curved tunnels that allow guests to walk directly beneath swimming rays and reef sharks.

Yet the viewing window is only a tiny fraction of an aquarium''s engineering. Behind every public gallery lies a vast network of pipes, pumps, and filtration chambers known as the life-support system. In coastal cities, engineers once pumped raw seawater straight from nearby harbours, only to discover that passing ships, industrial runoff, and seasonal algae blooms made coastal water dangerously unpredictable. Today, most major facilities operate closed-loop systems that manufacture artificial seawater from purified freshwater and mineral salts, recirculating and cleaning ninety-five percent of the water continuously.

Biological filtration is the silent hero of this closed loop. Fish waste produces toxic ammonia, which must be neutralized before it harms sensitive species. Water is therefore pumped through giant towers packed with porous ceramic beads coated in beneficial bacteria. These microscopic organisms convert harmful ammonia into relatively harmless compounds, mimicking the natural nitrogen cycle of an open coral reef.

Lighting design has undergone a similar revolution. Corals rely on microscopic algae living inside their tissues, which require very specific wavelengths of blue and ultraviolet light to photosynthesize. Early metal-halide lamps generated intense heat that warmed the water and consumed huge amounts of electricity. Modern aquariums use programmable LED arrays that simulate natural sunrise, passing clouds, and even lunar cycles—triggering seasonal spawning in captive corals for the first time in history.

Finally, contemporary marine centers must balance public spectacle with ethical stewardship. Rather than capturing wild adults from fragile reefs, leading institutions collaborate on captive breeding programs and rescue operations, turning every tank into a living laboratory for ocean conservation.', NULL, 'Nineteenth-century tanks used cast-iron frames that ______ quickly when exposed to saltwater. (ONE WORD ONLY)', NULL, 'corroded', 'The lecture notes that cast-iron frames ''corroded rapidly in saltwater.''', 'hard', 'ml-l-07-p6', 'Lecture: Engineering Modern Oceanarium Habitats', NULL),
('f1200000-0000-4000-8000-0000000000f1'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s marine engineering seminar, we are looking behind the scenes at how modern oceanariums design, build, and maintain massive underwater habitats that keep delicate sea creatures healthy while offering visitors an unobstructed view.

When public aquariums first became popular in the mid-nineteenth century, exhibition tanks were built with thick plate glass set into heavy cast-iron frames. While iron was strong, it corroded rapidly in saltwater, and plate glass shattered easily if water pressure spiked—limiting tanks to shallow depths of just one or two metres. Moreover, thick glass distorted light, making fish appear warped or blurred from certain angles.

Everything changed in the nineteen-seventies with the widespread adoption of cast acrylic. Unlike conventional glass, acrylic has nearly the same refractive index as water, meaning visitors can peer into a ten-metre-deep shark lagoon with almost zero visual distortion. Even more remarkably, acrylic panels can be chemically bonded on site, creating seamless curved tunnels that allow guests to walk directly beneath swimming rays and reef sharks.

Yet the viewing window is only a tiny fraction of an aquarium''s engineering. Behind every public gallery lies a vast network of pipes, pumps, and filtration chambers known as the life-support system. In coastal cities, engineers once pumped raw seawater straight from nearby harbours, only to discover that passing ships, industrial runoff, and seasonal algae blooms made coastal water dangerously unpredictable. Today, most major facilities operate closed-loop systems that manufacture artificial seawater from purified freshwater and mineral salts, recirculating and cleaning ninety-five percent of the water continuously.

Biological filtration is the silent hero of this closed loop. Fish waste produces toxic ammonia, which must be neutralized before it harms sensitive species. Water is therefore pumped through giant towers packed with porous ceramic beads coated in beneficial bacteria. These microscopic organisms convert harmful ammonia into relatively harmless compounds, mimicking the natural nitrogen cycle of an open coral reef.

Lighting design has undergone a similar revolution. Corals rely on microscopic algae living inside their tissues, which require very specific wavelengths of blue and ultraviolet light to photosynthesize. Early metal-halide lamps generated intense heat that warmed the water and consumed huge amounts of electricity. Modern aquariums use programmable LED arrays that simulate natural sunrise, passing clouds, and even lunar cycles—triggering seasonal spawning in captive corals for the first time in history.

Finally, contemporary marine centers must balance public spectacle with ethical stewardship. Rather than capturing wild adults from fragile reefs, leading institutions collaborate on captive breeding programs and rescue operations, turning every tank into a living laboratory for ocean conservation.', NULL, 'Cast acrylic allows visitors to view deep tanks with almost no visual ______. (ONE WORD ONLY)', NULL, 'distortion', 'Acrylic has nearly the same refractive index as water, giving ''almost zero visual distortion.''', 'hard', 'ml-l-07-p6', 'Lecture: Engineering Modern Oceanarium Habitats', NULL),
('f1200000-0000-4000-8000-0000000000f2'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s marine engineering seminar, we are looking behind the scenes at how modern oceanariums design, build, and maintain massive underwater habitats that keep delicate sea creatures healthy while offering visitors an unobstructed view.

When public aquariums first became popular in the mid-nineteenth century, exhibition tanks were built with thick plate glass set into heavy cast-iron frames. While iron was strong, it corroded rapidly in saltwater, and plate glass shattered easily if water pressure spiked—limiting tanks to shallow depths of just one or two metres. Moreover, thick glass distorted light, making fish appear warped or blurred from certain angles.

Everything changed in the nineteen-seventies with the widespread adoption of cast acrylic. Unlike conventional glass, acrylic has nearly the same refractive index as water, meaning visitors can peer into a ten-metre-deep shark lagoon with almost zero visual distortion. Even more remarkably, acrylic panels can be chemically bonded on site, creating seamless curved tunnels that allow guests to walk directly beneath swimming rays and reef sharks.

Yet the viewing window is only a tiny fraction of an aquarium''s engineering. Behind every public gallery lies a vast network of pipes, pumps, and filtration chambers known as the life-support system. In coastal cities, engineers once pumped raw seawater straight from nearby harbours, only to discover that passing ships, industrial runoff, and seasonal algae blooms made coastal water dangerously unpredictable. Today, most major facilities operate closed-loop systems that manufacture artificial seawater from purified freshwater and mineral salts, recirculating and cleaning ninety-five percent of the water continuously.

Biological filtration is the silent hero of this closed loop. Fish waste produces toxic ammonia, which must be neutralized before it harms sensitive species. Water is therefore pumped through giant towers packed with porous ceramic beads coated in beneficial bacteria. These microscopic organisms convert harmful ammonia into relatively harmless compounds, mimicking the natural nitrogen cycle of an open coral reef.

Lighting design has undergone a similar revolution. Corals rely on microscopic algae living inside their tissues, which require very specific wavelengths of blue and ultraviolet light to photosynthesize. Early metal-halide lamps generated intense heat that warmed the water and consumed huge amounts of electricity. Modern aquariums use programmable LED arrays that simulate natural sunrise, passing clouds, and even lunar cycles—triggering seasonal spawning in captive corals for the first time in history.

Finally, contemporary marine centers must balance public spectacle with ethical stewardship. Rather than capturing wild adults from fragile reefs, leading institutions collaborate on captive breeding programs and rescue operations, turning every tank into a living laboratory for ocean conservation.', NULL, 'Pumping seawater directly from harbours proved risky due to ships, runoff, and ______ blooms. (ONE WORD ONLY)', NULL, 'algae', 'The speaker mentions ''passing ships, industrial runoff, and seasonal algae blooms.''', 'hard', 'ml-l-07-p6', 'Lecture: Engineering Modern Oceanarium Habitats', NULL),
('f1200000-0000-4000-8000-0000000000f3'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s marine engineering seminar, we are looking behind the scenes at how modern oceanariums design, build, and maintain massive underwater habitats that keep delicate sea creatures healthy while offering visitors an unobstructed view.

When public aquariums first became popular in the mid-nineteenth century, exhibition tanks were built with thick plate glass set into heavy cast-iron frames. While iron was strong, it corroded rapidly in saltwater, and plate glass shattered easily if water pressure spiked—limiting tanks to shallow depths of just one or two metres. Moreover, thick glass distorted light, making fish appear warped or blurred from certain angles.

Everything changed in the nineteen-seventies with the widespread adoption of cast acrylic. Unlike conventional glass, acrylic has nearly the same refractive index as water, meaning visitors can peer into a ten-metre-deep shark lagoon with almost zero visual distortion. Even more remarkably, acrylic panels can be chemically bonded on site, creating seamless curved tunnels that allow guests to walk directly beneath swimming rays and reef sharks.

Yet the viewing window is only a tiny fraction of an aquarium''s engineering. Behind every public gallery lies a vast network of pipes, pumps, and filtration chambers known as the life-support system. In coastal cities, engineers once pumped raw seawater straight from nearby harbours, only to discover that passing ships, industrial runoff, and seasonal algae blooms made coastal water dangerously unpredictable. Today, most major facilities operate closed-loop systems that manufacture artificial seawater from purified freshwater and mineral salts, recirculating and cleaning ninety-five percent of the water continuously.

Biological filtration is the silent hero of this closed loop. Fish waste produces toxic ammonia, which must be neutralized before it harms sensitive species. Water is therefore pumped through giant towers packed with porous ceramic beads coated in beneficial bacteria. These microscopic organisms convert harmful ammonia into relatively harmless compounds, mimicking the natural nitrogen cycle of an open coral reef.

Lighting design has undergone a similar revolution. Corals rely on microscopic algae living inside their tissues, which require very specific wavelengths of blue and ultraviolet light to photosynthesize. Early metal-halide lamps generated intense heat that warmed the water and consumed huge amounts of electricity. Modern aquariums use programmable LED arrays that simulate natural sunrise, passing clouds, and even lunar cycles—triggering seasonal spawning in captive corals for the first time in history.

Finally, contemporary marine centers must balance public spectacle with ethical stewardship. Rather than capturing wild adults from fragile reefs, leading institutions collaborate on captive breeding programs and rescue operations, turning every tank into a living laboratory for ocean conservation.', NULL, 'Biological filter towers use porous ceramic ______ to house helpful bacteria. (ONE WORD ONLY)', NULL, 'beads', 'Water is pumped through towers packed with ''porous ceramic beads coated in beneficial bacteria.''', 'hard', 'ml-l-07-p6', 'Lecture: Engineering Modern Oceanarium Habitats', NULL),
('f1200000-0000-4000-8000-0000000000f4'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s marine engineering seminar, we are looking behind the scenes at how modern oceanariums design, build, and maintain massive underwater habitats that keep delicate sea creatures healthy while offering visitors an unobstructed view.

When public aquariums first became popular in the mid-nineteenth century, exhibition tanks were built with thick plate glass set into heavy cast-iron frames. While iron was strong, it corroded rapidly in saltwater, and plate glass shattered easily if water pressure spiked—limiting tanks to shallow depths of just one or two metres. Moreover, thick glass distorted light, making fish appear warped or blurred from certain angles.

Everything changed in the nineteen-seventies with the widespread adoption of cast acrylic. Unlike conventional glass, acrylic has nearly the same refractive index as water, meaning visitors can peer into a ten-metre-deep shark lagoon with almost zero visual distortion. Even more remarkably, acrylic panels can be chemically bonded on site, creating seamless curved tunnels that allow guests to walk directly beneath swimming rays and reef sharks.

Yet the viewing window is only a tiny fraction of an aquarium''s engineering. Behind every public gallery lies a vast network of pipes, pumps, and filtration chambers known as the life-support system. In coastal cities, engineers once pumped raw seawater straight from nearby harbours, only to discover that passing ships, industrial runoff, and seasonal algae blooms made coastal water dangerously unpredictable. Today, most major facilities operate closed-loop systems that manufacture artificial seawater from purified freshwater and mineral salts, recirculating and cleaning ninety-five percent of the water continuously.

Biological filtration is the silent hero of this closed loop. Fish waste produces toxic ammonia, which must be neutralized before it harms sensitive species. Water is therefore pumped through giant towers packed with porous ceramic beads coated in beneficial bacteria. These microscopic organisms convert harmful ammonia into relatively harmless compounds, mimicking the natural nitrogen cycle of an open coral reef.

Lighting design has undergone a similar revolution. Corals rely on microscopic algae living inside their tissues, which require very specific wavelengths of blue and ultraviolet light to photosynthesize. Early metal-halide lamps generated intense heat that warmed the water and consumed huge amounts of electricity. Modern aquariums use programmable LED arrays that simulate natural sunrise, passing clouds, and even lunar cycles—triggering seasonal spawning in captive corals for the first time in history.

Finally, contemporary marine centers must balance public spectacle with ethical stewardship. Rather than capturing wild adults from fragile reefs, leading institutions collaborate on captive breeding programs and rescue operations, turning every tank into a living laboratory for ocean conservation.', NULL, 'Programmable LED lights can even mimic ______ cycles to encourage corals to reproduce. (ONE WORD ONLY)', NULL, 'lunar', 'Modern LED arrays simulate sunrise, passing clouds, and ''even lunar cycles.''', 'hard', 'ml-l-07-p6', 'Lecture: Engineering Modern Oceanarium Habitats', NULL),
('f1200000-0000-4000-8000-0000000000f5'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good morning. In today''s marine engineering seminar, we are looking behind the scenes at how modern oceanariums design, build, and maintain massive underwater habitats that keep delicate sea creatures healthy while offering visitors an unobstructed view.

When public aquariums first became popular in the mid-nineteenth century, exhibition tanks were built with thick plate glass set into heavy cast-iron frames. While iron was strong, it corroded rapidly in saltwater, and plate glass shattered easily if water pressure spiked—limiting tanks to shallow depths of just one or two metres. Moreover, thick glass distorted light, making fish appear warped or blurred from certain angles.

Everything changed in the nineteen-seventies with the widespread adoption of cast acrylic. Unlike conventional glass, acrylic has nearly the same refractive index as water, meaning visitors can peer into a ten-metre-deep shark lagoon with almost zero visual distortion. Even more remarkably, acrylic panels can be chemically bonded on site, creating seamless curved tunnels that allow guests to walk directly beneath swimming rays and reef sharks.

Yet the viewing window is only a tiny fraction of an aquarium''s engineering. Behind every public gallery lies a vast network of pipes, pumps, and filtration chambers known as the life-support system. In coastal cities, engineers once pumped raw seawater straight from nearby harbours, only to discover that passing ships, industrial runoff, and seasonal algae blooms made coastal water dangerously unpredictable. Today, most major facilities operate closed-loop systems that manufacture artificial seawater from purified freshwater and mineral salts, recirculating and cleaning ninety-five percent of the water continuously.

Biological filtration is the silent hero of this closed loop. Fish waste produces toxic ammonia, which must be neutralized before it harms sensitive species. Water is therefore pumped through giant towers packed with porous ceramic beads coated in beneficial bacteria. These microscopic organisms convert harmful ammonia into relatively harmless compounds, mimicking the natural nitrogen cycle of an open coral reef.

Lighting design has undergone a similar revolution. Corals rely on microscopic algae living inside their tissues, which require very specific wavelengths of blue and ultraviolet light to photosynthesize. Early metal-halide lamps generated intense heat that warmed the water and consumed huge amounts of electricity. Modern aquariums use programmable LED arrays that simulate natural sunrise, passing clouds, and even lunar cycles—triggering seasonal spawning in captive corals for the first time in history.

Finally, contemporary marine centers must balance public spectacle with ethical stewardship. Rather than capturing wild adults from fragile reefs, leading institutions collaborate on captive breeding programs and rescue operations, turning every tank into a living laboratory for ocean conservation.', NULL, 'Leading aquariums prioritize captive ______ and rescue work over taking fish from the wild. (ONE WORD ONLY)', NULL, 'breeding', 'Institutions collaborate on ''captive breeding programs and rescue operations.''', 'hard', 'ml-l-07-p6', 'Lecture: Engineering Modern Oceanarium Habitats', NULL)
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
