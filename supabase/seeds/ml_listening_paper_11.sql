-- Multilevel Listening Paper 11 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-00000000015f'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''d like to book a pair of binoculars for the dawn birdwatching walk tomorrow.
Man: Let me check our reserve cabinet. We have two pairs left, and you can borrow them free of charge if you leave your membership card at the desk until noon.
Woman: Perfect, I''ll bring my card first thing in the morning.

Extract 2
Man: Hi, I think I dropped my silver thermos along the wooden boardwalk near the reed beds. Has anyone brought it in?
Woman: We had a flask handed in an hour ago, though it''s dark green with a carabiner clipped to the lid.
Man: Oh, mine is plain silver with a dent near the base. I''ll retrace my steps toward the heron hide.

Extract 3
Announcement: Attention wetland visitors. Because of high water levels following last night''s rain, the lower gravel path beside the south pond is closed until further notice. Please follow the yellow-arrow signs onto the raised timber boardwalk instead.

Extract 4
Woman: Good afternoon. Could we rent a family rowing boat for an hour on the main lagoon?
Man: Certainly. Boat hire is fourteen pounds for the hour, plus a three-pound fee for each waterproof life jacket if you need them—though children''s jackets are included free. You''ll just need to be back at the jetty by four-thirty.

Extract 5
Man: Hey Layla, are we still meeting at the wetland observation tower at five?
Woman: Actually, the top deck is being repainted today and smells strongly of varnish. Let''s meet at the Willow Tea Hut by the car park instead—they have outdoor tables overlooking the pond.
Man: Sounds much nicer—see you there at five.

Extract 6
Woman: Civic Complex reception, how can I help?
Caller: Hello, I signed up for Saturday''s guided wetland photography walk at nine, under the name Alimov. Could I move to Sunday''s session?
Woman: Sunday''s nine o''clock walk is already full, I''m afraid, but we have space on Sunday afternoon at two-thirty.
Caller: Two-thirty on Sunday suits me well, thank you.

Extract 7
Man: Excuse me, where do we catch the electric shuttle back to the Civic Complex main building?
Woman: It used to pick up outside the Visitor Kiosk, before they repaved the turning circle last week. Now you''ll find the shuttle stop beside the bicycle racks at the east gate.

Extract 8
Woman: Remember to wipe muddy boots on the bristle mats before stepping into the Glass Conservatory. The automated floor scrubbers are out for servicing until Thursday, so staff are asking everyone to keep the tiled walkways clean.', NULL, 'Extract 1: What must the woman leave at the desk to borrow binoculars?', '["A refundable cash deposit","Her membership card","Her driving licence","A signed booking form"]'::jsonb, 'Her membership card', 'The man says she can borrow binoculars free if she leaves her membership card at the desk until noon.', 'easy', 'ml-l-11-p1', 'Everyday Situations at the Civic Recreation Complex & Wetland', NULL),
('f1200000-0000-4000-8000-000000000160'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''d like to book a pair of binoculars for the dawn birdwatching walk tomorrow.
Man: Let me check our reserve cabinet. We have two pairs left, and you can borrow them free of charge if you leave your membership card at the desk until noon.
Woman: Perfect, I''ll bring my card first thing in the morning.

Extract 2
Man: Hi, I think I dropped my silver thermos along the wooden boardwalk near the reed beds. Has anyone brought it in?
Woman: We had a flask handed in an hour ago, though it''s dark green with a carabiner clipped to the lid.
Man: Oh, mine is plain silver with a dent near the base. I''ll retrace my steps toward the heron hide.

Extract 3
Announcement: Attention wetland visitors. Because of high water levels following last night''s rain, the lower gravel path beside the south pond is closed until further notice. Please follow the yellow-arrow signs onto the raised timber boardwalk instead.

Extract 4
Woman: Good afternoon. Could we rent a family rowing boat for an hour on the main lagoon?
Man: Certainly. Boat hire is fourteen pounds for the hour, plus a three-pound fee for each waterproof life jacket if you need them—though children''s jackets are included free. You''ll just need to be back at the jetty by four-thirty.

Extract 5
Man: Hey Layla, are we still meeting at the wetland observation tower at five?
Woman: Actually, the top deck is being repainted today and smells strongly of varnish. Let''s meet at the Willow Tea Hut by the car park instead—they have outdoor tables overlooking the pond.
Man: Sounds much nicer—see you there at five.

Extract 6
Woman: Civic Complex reception, how can I help?
Caller: Hello, I signed up for Saturday''s guided wetland photography walk at nine, under the name Alimov. Could I move to Sunday''s session?
Woman: Sunday''s nine o''clock walk is already full, I''m afraid, but we have space on Sunday afternoon at two-thirty.
Caller: Two-thirty on Sunday suits me well, thank you.

Extract 7
Man: Excuse me, where do we catch the electric shuttle back to the Civic Complex main building?
Woman: It used to pick up outside the Visitor Kiosk, before they repaved the turning circle last week. Now you''ll find the shuttle stop beside the bicycle racks at the east gate.

Extract 8
Woman: Remember to wipe muddy boots on the bristle mats before stepping into the Glass Conservatory. The automated floor scrubbers are out for servicing until Thursday, so staff are asking everyone to keep the tiled walkways clean.', NULL, 'Extract 2: Why does the man walk back toward the heron hide?', '["The lost property desk is closed.","His thermos was spotted by a ranger.","The handed-in flask is not his.","He also left his camera there."]'::jsonb, 'The handed-in flask is not his.', 'The handed-in flask is dark green with a carabiner, whereas his is plain silver with a dent near the base.', 'easy', 'ml-l-11-p1', 'Everyday Situations at the Civic Recreation Complex & Wetland', NULL),
('f1200000-0000-4000-8000-000000000161'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''d like to book a pair of binoculars for the dawn birdwatching walk tomorrow.
Man: Let me check our reserve cabinet. We have two pairs left, and you can borrow them free of charge if you leave your membership card at the desk until noon.
Woman: Perfect, I''ll bring my card first thing in the morning.

Extract 2
Man: Hi, I think I dropped my silver thermos along the wooden boardwalk near the reed beds. Has anyone brought it in?
Woman: We had a flask handed in an hour ago, though it''s dark green with a carabiner clipped to the lid.
Man: Oh, mine is plain silver with a dent near the base. I''ll retrace my steps toward the heron hide.

Extract 3
Announcement: Attention wetland visitors. Because of high water levels following last night''s rain, the lower gravel path beside the south pond is closed until further notice. Please follow the yellow-arrow signs onto the raised timber boardwalk instead.

Extract 4
Woman: Good afternoon. Could we rent a family rowing boat for an hour on the main lagoon?
Man: Certainly. Boat hire is fourteen pounds for the hour, plus a three-pound fee for each waterproof life jacket if you need them—though children''s jackets are included free. You''ll just need to be back at the jetty by four-thirty.

Extract 5
Man: Hey Layla, are we still meeting at the wetland observation tower at five?
Woman: Actually, the top deck is being repainted today and smells strongly of varnish. Let''s meet at the Willow Tea Hut by the car park instead—they have outdoor tables overlooking the pond.
Man: Sounds much nicer—see you there at five.

Extract 6
Woman: Civic Complex reception, how can I help?
Caller: Hello, I signed up for Saturday''s guided wetland photography walk at nine, under the name Alimov. Could I move to Sunday''s session?
Woman: Sunday''s nine o''clock walk is already full, I''m afraid, but we have space on Sunday afternoon at two-thirty.
Caller: Two-thirty on Sunday suits me well, thank you.

Extract 7
Man: Excuse me, where do we catch the electric shuttle back to the Civic Complex main building?
Woman: It used to pick up outside the Visitor Kiosk, before they repaved the turning circle last week. Now you''ll find the shuttle stop beside the bicycle racks at the east gate.

Extract 8
Woman: Remember to wipe muddy boots on the bristle mats before stepping into the Glass Conservatory. The automated floor scrubbers are out for servicing until Thursday, so staff are asking everyone to keep the tiled walkways clean.', NULL, 'Extract 3: Why should visitors use the raised timber boardwalk?', '["The gravel path is flooded.","Bird nesting season has begun.","Rangers are repairing the jetty.","The south pond is being drained."]'::jsonb, 'The gravel path is flooded.', 'High water levels after overnight rain closed the lower gravel path, so visitors must use the raised boardwalk.', 'easy', 'ml-l-11-p1', 'Everyday Situations at the Civic Recreation Complex & Wetland', NULL),
('f1200000-0000-4000-8000-000000000162'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''d like to book a pair of binoculars for the dawn birdwatching walk tomorrow.
Man: Let me check our reserve cabinet. We have two pairs left, and you can borrow them free of charge if you leave your membership card at the desk until noon.
Woman: Perfect, I''ll bring my card first thing in the morning.

Extract 2
Man: Hi, I think I dropped my silver thermos along the wooden boardwalk near the reed beds. Has anyone brought it in?
Woman: We had a flask handed in an hour ago, though it''s dark green with a carabiner clipped to the lid.
Man: Oh, mine is plain silver with a dent near the base. I''ll retrace my steps toward the heron hide.

Extract 3
Announcement: Attention wetland visitors. Because of high water levels following last night''s rain, the lower gravel path beside the south pond is closed until further notice. Please follow the yellow-arrow signs onto the raised timber boardwalk instead.

Extract 4
Woman: Good afternoon. Could we rent a family rowing boat for an hour on the main lagoon?
Man: Certainly. Boat hire is fourteen pounds for the hour, plus a three-pound fee for each waterproof life jacket if you need them—though children''s jackets are included free. You''ll just need to be back at the jetty by four-thirty.

Extract 5
Man: Hey Layla, are we still meeting at the wetland observation tower at five?
Woman: Actually, the top deck is being repainted today and smells strongly of varnish. Let''s meet at the Willow Tea Hut by the car park instead—they have outdoor tables overlooking the pond.
Man: Sounds much nicer—see you there at five.

Extract 6
Woman: Civic Complex reception, how can I help?
Caller: Hello, I signed up for Saturday''s guided wetland photography walk at nine, under the name Alimov. Could I move to Sunday''s session?
Woman: Sunday''s nine o''clock walk is already full, I''m afraid, but we have space on Sunday afternoon at two-thirty.
Caller: Two-thirty on Sunday suits me well, thank you.

Extract 7
Man: Excuse me, where do we catch the electric shuttle back to the Civic Complex main building?
Woman: It used to pick up outside the Visitor Kiosk, before they repaved the turning circle last week. Now you''ll find the shuttle stop beside the bicycle racks at the east gate.

Extract 8
Woman: Remember to wipe muddy boots on the bristle mats before stepping into the Glass Conservatory. The automated floor scrubbers are out for servicing until Thursday, so staff are asking everyone to keep the tiled walkways clean.', NULL, 'Extract 4: Which items are provided at no extra cost for the boat rental?', '["Adult life jackets","Waterproof maps","Children''s life jackets","Extra wooden oars"]'::jsonb, 'Children''s life jackets', 'The man states there is a three-pound fee for life jackets, ''though children''s jackets are included free.''', 'easy', 'ml-l-11-p1', 'Everyday Situations at the Civic Recreation Complex & Wetland', NULL),
('f1200000-0000-4000-8000-000000000163'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''d like to book a pair of binoculars for the dawn birdwatching walk tomorrow.
Man: Let me check our reserve cabinet. We have two pairs left, and you can borrow them free of charge if you leave your membership card at the desk until noon.
Woman: Perfect, I''ll bring my card first thing in the morning.

Extract 2
Man: Hi, I think I dropped my silver thermos along the wooden boardwalk near the reed beds. Has anyone brought it in?
Woman: We had a flask handed in an hour ago, though it''s dark green with a carabiner clipped to the lid.
Man: Oh, mine is plain silver with a dent near the base. I''ll retrace my steps toward the heron hide.

Extract 3
Announcement: Attention wetland visitors. Because of high water levels following last night''s rain, the lower gravel path beside the south pond is closed until further notice. Please follow the yellow-arrow signs onto the raised timber boardwalk instead.

Extract 4
Woman: Good afternoon. Could we rent a family rowing boat for an hour on the main lagoon?
Man: Certainly. Boat hire is fourteen pounds for the hour, plus a three-pound fee for each waterproof life jacket if you need them—though children''s jackets are included free. You''ll just need to be back at the jetty by four-thirty.

Extract 5
Man: Hey Layla, are we still meeting at the wetland observation tower at five?
Woman: Actually, the top deck is being repainted today and smells strongly of varnish. Let''s meet at the Willow Tea Hut by the car park instead—they have outdoor tables overlooking the pond.
Man: Sounds much nicer—see you there at five.

Extract 6
Woman: Civic Complex reception, how can I help?
Caller: Hello, I signed up for Saturday''s guided wetland photography walk at nine, under the name Alimov. Could I move to Sunday''s session?
Woman: Sunday''s nine o''clock walk is already full, I''m afraid, but we have space on Sunday afternoon at two-thirty.
Caller: Two-thirty on Sunday suits me well, thank you.

Extract 7
Man: Excuse me, where do we catch the electric shuttle back to the Civic Complex main building?
Woman: It used to pick up outside the Visitor Kiosk, before they repaved the turning circle last week. Now you''ll find the shuttle stop beside the bicycle racks at the east gate.

Extract 8
Woman: Remember to wipe muddy boots on the bristle mats before stepping into the Glass Conservatory. The automated floor scrubbers are out for servicing until Thursday, so staff are asking everyone to keep the tiled walkways clean.', NULL, 'Extract 5: Why does Layla suggest meeting at the Willow Tea Hut?', '["The observation tower is closed for rain.","Fresh paint fumes make the tower unpleasant.","The car park beside the tower is full.","She wants to buy tickets at the tea hut."]'::jsonb, 'Fresh paint fumes make the tower unpleasant.', 'Layla says the top deck of the observation tower is being repainted and smells strongly of varnish.', 'easy', 'ml-l-11-p1', 'Everyday Situations at the Civic Recreation Complex & Wetland', NULL),
('f1200000-0000-4000-8000-000000000164'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''d like to book a pair of binoculars for the dawn birdwatching walk tomorrow.
Man: Let me check our reserve cabinet. We have two pairs left, and you can borrow them free of charge if you leave your membership card at the desk until noon.
Woman: Perfect, I''ll bring my card first thing in the morning.

Extract 2
Man: Hi, I think I dropped my silver thermos along the wooden boardwalk near the reed beds. Has anyone brought it in?
Woman: We had a flask handed in an hour ago, though it''s dark green with a carabiner clipped to the lid.
Man: Oh, mine is plain silver with a dent near the base. I''ll retrace my steps toward the heron hide.

Extract 3
Announcement: Attention wetland visitors. Because of high water levels following last night''s rain, the lower gravel path beside the south pond is closed until further notice. Please follow the yellow-arrow signs onto the raised timber boardwalk instead.

Extract 4
Woman: Good afternoon. Could we rent a family rowing boat for an hour on the main lagoon?
Man: Certainly. Boat hire is fourteen pounds for the hour, plus a three-pound fee for each waterproof life jacket if you need them—though children''s jackets are included free. You''ll just need to be back at the jetty by four-thirty.

Extract 5
Man: Hey Layla, are we still meeting at the wetland observation tower at five?
Woman: Actually, the top deck is being repainted today and smells strongly of varnish. Let''s meet at the Willow Tea Hut by the car park instead—they have outdoor tables overlooking the pond.
Man: Sounds much nicer—see you there at five.

Extract 6
Woman: Civic Complex reception, how can I help?
Caller: Hello, I signed up for Saturday''s guided wetland photography walk at nine, under the name Alimov. Could I move to Sunday''s session?
Woman: Sunday''s nine o''clock walk is already full, I''m afraid, but we have space on Sunday afternoon at two-thirty.
Caller: Two-thirty on Sunday suits me well, thank you.

Extract 7
Man: Excuse me, where do we catch the electric shuttle back to the Civic Complex main building?
Woman: It used to pick up outside the Visitor Kiosk, before they repaved the turning circle last week. Now you''ll find the shuttle stop beside the bicycle racks at the east gate.

Extract 8
Woman: Remember to wipe muddy boots on the bristle mats before stepping into the Glass Conservatory. The automated floor scrubbers are out for servicing until Thursday, so staff are asking everyone to keep the tiled walkways clean.', NULL, 'Extract 6: When will the caller attend the guided photography walk?', '["Saturday at 9:00 a.m.","Sunday at 9:00 a.m.","Saturday at 2:30 p.m.","Sunday at 2:30 p.m."]'::jsonb, 'Sunday at 2:30 p.m.', 'Sunday at 9:00 is full, so the caller takes the available space on Sunday afternoon at 2:30.', 'easy', 'ml-l-11-p1', 'Everyday Situations at the Civic Recreation Complex & Wetland', NULL),
('f1200000-0000-4000-8000-000000000165'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''d like to book a pair of binoculars for the dawn birdwatching walk tomorrow.
Man: Let me check our reserve cabinet. We have two pairs left, and you can borrow them free of charge if you leave your membership card at the desk until noon.
Woman: Perfect, I''ll bring my card first thing in the morning.

Extract 2
Man: Hi, I think I dropped my silver thermos along the wooden boardwalk near the reed beds. Has anyone brought it in?
Woman: We had a flask handed in an hour ago, though it''s dark green with a carabiner clipped to the lid.
Man: Oh, mine is plain silver with a dent near the base. I''ll retrace my steps toward the heron hide.

Extract 3
Announcement: Attention wetland visitors. Because of high water levels following last night''s rain, the lower gravel path beside the south pond is closed until further notice. Please follow the yellow-arrow signs onto the raised timber boardwalk instead.

Extract 4
Woman: Good afternoon. Could we rent a family rowing boat for an hour on the main lagoon?
Man: Certainly. Boat hire is fourteen pounds for the hour, plus a three-pound fee for each waterproof life jacket if you need them—though children''s jackets are included free. You''ll just need to be back at the jetty by four-thirty.

Extract 5
Man: Hey Layla, are we still meeting at the wetland observation tower at five?
Woman: Actually, the top deck is being repainted today and smells strongly of varnish. Let''s meet at the Willow Tea Hut by the car park instead—they have outdoor tables overlooking the pond.
Man: Sounds much nicer—see you there at five.

Extract 6
Woman: Civic Complex reception, how can I help?
Caller: Hello, I signed up for Saturday''s guided wetland photography walk at nine, under the name Alimov. Could I move to Sunday''s session?
Woman: Sunday''s nine o''clock walk is already full, I''m afraid, but we have space on Sunday afternoon at two-thirty.
Caller: Two-thirty on Sunday suits me well, thank you.

Extract 7
Man: Excuse me, where do we catch the electric shuttle back to the Civic Complex main building?
Woman: It used to pick up outside the Visitor Kiosk, before they repaved the turning circle last week. Now you''ll find the shuttle stop beside the bicycle racks at the east gate.

Extract 8
Woman: Remember to wipe muddy boots on the bristle mats before stepping into the Glass Conservatory. The automated floor scrubbers are out for servicing until Thursday, so staff are asking everyone to keep the tiled walkways clean.', NULL, 'Extract 7: Where is the electric shuttle stop currently located?', '["Outside the Visitor Kiosk","At the turning circle","Beside the bicycle racks at the east gate","Inside the underground car park"]'::jsonb, 'Beside the bicycle racks at the east gate', 'Since repaving the turning circle, the shuttle stop moved beside the bicycle racks at the east gate.', 'easy', 'ml-l-11-p1', 'Everyday Situations at the Civic Recreation Complex & Wetland', NULL),
('f1200000-0000-4000-8000-000000000166'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Woman: Excuse me, I''d like to book a pair of binoculars for the dawn birdwatching walk tomorrow.
Man: Let me check our reserve cabinet. We have two pairs left, and you can borrow them free of charge if you leave your membership card at the desk until noon.
Woman: Perfect, I''ll bring my card first thing in the morning.

Extract 2
Man: Hi, I think I dropped my silver thermos along the wooden boardwalk near the reed beds. Has anyone brought it in?
Woman: We had a flask handed in an hour ago, though it''s dark green with a carabiner clipped to the lid.
Man: Oh, mine is plain silver with a dent near the base. I''ll retrace my steps toward the heron hide.

Extract 3
Announcement: Attention wetland visitors. Because of high water levels following last night''s rain, the lower gravel path beside the south pond is closed until further notice. Please follow the yellow-arrow signs onto the raised timber boardwalk instead.

Extract 4
Woman: Good afternoon. Could we rent a family rowing boat for an hour on the main lagoon?
Man: Certainly. Boat hire is fourteen pounds for the hour, plus a three-pound fee for each waterproof life jacket if you need them—though children''s jackets are included free. You''ll just need to be back at the jetty by four-thirty.

Extract 5
Man: Hey Layla, are we still meeting at the wetland observation tower at five?
Woman: Actually, the top deck is being repainted today and smells strongly of varnish. Let''s meet at the Willow Tea Hut by the car park instead—they have outdoor tables overlooking the pond.
Man: Sounds much nicer—see you there at five.

Extract 6
Woman: Civic Complex reception, how can I help?
Caller: Hello, I signed up for Saturday''s guided wetland photography walk at nine, under the name Alimov. Could I move to Sunday''s session?
Woman: Sunday''s nine o''clock walk is already full, I''m afraid, but we have space on Sunday afternoon at two-thirty.
Caller: Two-thirty on Sunday suits me well, thank you.

Extract 7
Man: Excuse me, where do we catch the electric shuttle back to the Civic Complex main building?
Woman: It used to pick up outside the Visitor Kiosk, before they repaved the turning circle last week. Now you''ll find the shuttle stop beside the bicycle racks at the east gate.

Extract 8
Woman: Remember to wipe muddy boots on the bristle mats before stepping into the Glass Conservatory. The automated floor scrubbers are out for servicing until Thursday, so staff are asking everyone to keep the tiled walkways clean.', NULL, 'Extract 8: Why are visitors asked to wipe their boots before entering the Glass Conservatory?', '["New carpets were laid yesterday.","Floor-cleaning machines are under repair.","Mud damages the rare plant roots.","Staff are filming a promotional video."]'::jsonb, 'Floor-cleaning machines are under repair.', 'The automated floor scrubbers are out for servicing until Thursday.', 'easy', 'ml-l-11-p1', 'Everyday Situations at the Civic Recreation Complex & Wetland', NULL),
('f1200000-0000-4000-8000-000000000167'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for helping out at the Civic Recreation Complex''s annual Wetland Awareness Day. Before the school buses pull in, let''s go over a few updated arrangements so our visitors get the right details.

First, the guided reed-bed walk was printed in last month''s leaflet as leaving at nine-fifteen, but the chief ecologist is delayed on the motorway, so it will now depart at ten o''clock from the wooden bridge. Please let early arrivals know that the indoor aquarium gallery is already open.

Second, regarding the family pond-dipping station: children do not need to bring their own nets or buckets, as the ranger team provides sanitized kits. However, every volunteer stationed near the water must wear an orange vest—not the green cap we issued for the park clean-up, we need high-visibility orange vests on the bank today.

Third, the afternoon wildlife illustration class has been relocated because the Lakeside Pavilion is hosting a civic council meeting. Instead of the Pavilion, the class will take place in the Orchard Classroom behind the conservatory, which has large north windows and space for twenty-five easels.

Fourth, our wetland water-quality talk with Dr. Hassan starts at one-forty-five in Hall Two. Tickets were originally priced at four pounds, yet a regional environmental charity covered the cost, so admission is free—just remind guests to pick up a coloured token, since seating is capped at fifty people.

Finally, for drivers asking about overflow parking, the gravel meadow opposite the cricket pitch stays open until seven in the evening. Please remind them to follow the white flag markers when exiting onto the main road.', NULL, 'The guided reed-bed walk will now depart at ______ a.m. from the wooden bridge. (ONE WORD AND/OR A NUMBER)', NULL, 'ten', 'Although the leaflet says 9:15, the speaker states it will now depart at ten o''clock.', 'easy', 'ml-l-11-p2', 'Civic Wetland & Recreation Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-000000000168'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for helping out at the Civic Recreation Complex''s annual Wetland Awareness Day. Before the school buses pull in, let''s go over a few updated arrangements so our visitors get the right details.

First, the guided reed-bed walk was printed in last month''s leaflet as leaving at nine-fifteen, but the chief ecologist is delayed on the motorway, so it will now depart at ten o''clock from the wooden bridge. Please let early arrivals know that the indoor aquarium gallery is already open.

Second, regarding the family pond-dipping station: children do not need to bring their own nets or buckets, as the ranger team provides sanitized kits. However, every volunteer stationed near the water must wear an orange vest—not the green cap we issued for the park clean-up, we need high-visibility orange vests on the bank today.

Third, the afternoon wildlife illustration class has been relocated because the Lakeside Pavilion is hosting a civic council meeting. Instead of the Pavilion, the class will take place in the Orchard Classroom behind the conservatory, which has large north windows and space for twenty-five easels.

Fourth, our wetland water-quality talk with Dr. Hassan starts at one-forty-five in Hall Two. Tickets were originally priced at four pounds, yet a regional environmental charity covered the cost, so admission is free—just remind guests to pick up a coloured token, since seating is capped at fifty people.

Finally, for drivers asking about overflow parking, the gravel meadow opposite the cricket pitch stays open until seven in the evening. Please remind them to follow the white flag markers when exiting onto the main road.', NULL, 'Volunteers working near the water must wear an orange ______. (ONE WORD AND/OR A NUMBER)', NULL, 'vest', 'Every volunteer stationed near the water must wear an orange vest.', 'easy', 'ml-l-11-p2', 'Civic Wetland & Recreation Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-000000000169'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for helping out at the Civic Recreation Complex''s annual Wetland Awareness Day. Before the school buses pull in, let''s go over a few updated arrangements so our visitors get the right details.

First, the guided reed-bed walk was printed in last month''s leaflet as leaving at nine-fifteen, but the chief ecologist is delayed on the motorway, so it will now depart at ten o''clock from the wooden bridge. Please let early arrivals know that the indoor aquarium gallery is already open.

Second, regarding the family pond-dipping station: children do not need to bring their own nets or buckets, as the ranger team provides sanitized kits. However, every volunteer stationed near the water must wear an orange vest—not the green cap we issued for the park clean-up, we need high-visibility orange vests on the bank today.

Third, the afternoon wildlife illustration class has been relocated because the Lakeside Pavilion is hosting a civic council meeting. Instead of the Pavilion, the class will take place in the Orchard Classroom behind the conservatory, which has large north windows and space for twenty-five easels.

Fourth, our wetland water-quality talk with Dr. Hassan starts at one-forty-five in Hall Two. Tickets were originally priced at four pounds, yet a regional environmental charity covered the cost, so admission is free—just remind guests to pick up a coloured token, since seating is capped at fifty people.

Finally, for drivers asking about overflow parking, the gravel meadow opposite the cricket pitch stays open until seven in the evening. Please remind them to follow the white flag markers when exiting onto the main road.', NULL, 'The wildlife illustration class has moved to the ______ Classroom. (ONE WORD AND/OR A NUMBER)', NULL, 'Orchard', 'Instead of the Lakeside Pavilion, the class will take place in the Orchard Classroom.', 'easy', 'ml-l-11-p2', 'Civic Wetland & Recreation Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-00000000016a'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for helping out at the Civic Recreation Complex''s annual Wetland Awareness Day. Before the school buses pull in, let''s go over a few updated arrangements so our visitors get the right details.

First, the guided reed-bed walk was printed in last month''s leaflet as leaving at nine-fifteen, but the chief ecologist is delayed on the motorway, so it will now depart at ten o''clock from the wooden bridge. Please let early arrivals know that the indoor aquarium gallery is already open.

Second, regarding the family pond-dipping station: children do not need to bring their own nets or buckets, as the ranger team provides sanitized kits. However, every volunteer stationed near the water must wear an orange vest—not the green cap we issued for the park clean-up, we need high-visibility orange vests on the bank today.

Third, the afternoon wildlife illustration class has been relocated because the Lakeside Pavilion is hosting a civic council meeting. Instead of the Pavilion, the class will take place in the Orchard Classroom behind the conservatory, which has large north windows and space for twenty-five easels.

Fourth, our wetland water-quality talk with Dr. Hassan starts at one-forty-five in Hall Two. Tickets were originally priced at four pounds, yet a regional environmental charity covered the cost, so admission is free—just remind guests to pick up a coloured token, since seating is capped at fifty people.

Finally, for drivers asking about overflow parking, the gravel meadow opposite the cricket pitch stays open until seven in the evening. Please remind them to follow the white flag markers when exiting onto the main road.', NULL, 'Dr. Hassan''s water-quality talk will take place in Hall ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Two', 'The talk starts at 1:45 in Hall Two.', 'easy', 'ml-l-11-p2', 'Civic Wetland & Recreation Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-00000000016b'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for helping out at the Civic Recreation Complex''s annual Wetland Awareness Day. Before the school buses pull in, let''s go over a few updated arrangements so our visitors get the right details.

First, the guided reed-bed walk was printed in last month''s leaflet as leaving at nine-fifteen, but the chief ecologist is delayed on the motorway, so it will now depart at ten o''clock from the wooden bridge. Please let early arrivals know that the indoor aquarium gallery is already open.

Second, regarding the family pond-dipping station: children do not need to bring their own nets or buckets, as the ranger team provides sanitized kits. However, every volunteer stationed near the water must wear an orange vest—not the green cap we issued for the park clean-up, we need high-visibility orange vests on the bank today.

Third, the afternoon wildlife illustration class has been relocated because the Lakeside Pavilion is hosting a civic council meeting. Instead of the Pavilion, the class will take place in the Orchard Classroom behind the conservatory, which has large north windows and space for twenty-five easels.

Fourth, our wetland water-quality talk with Dr. Hassan starts at one-forty-five in Hall Two. Tickets were originally priced at four pounds, yet a regional environmental charity covered the cost, so admission is free—just remind guests to pick up a coloured token, since seating is capped at fifty people.

Finally, for drivers asking about overflow parking, the gravel meadow opposite the cricket pitch stays open until seven in the evening. Please remind them to follow the white flag markers when exiting onto the main road.', NULL, 'Seating for Dr. Hassan''s talk is limited to ______ guests. (ONE WORD AND/OR A NUMBER)', NULL, 'fifty', 'Seating for the talk is capped at fifty people.', 'easy', 'ml-l-11-p2', 'Civic Wetland & Recreation Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-00000000016c'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and thank you for helping out at the Civic Recreation Complex''s annual Wetland Awareness Day. Before the school buses pull in, let''s go over a few updated arrangements so our visitors get the right details.

First, the guided reed-bed walk was printed in last month''s leaflet as leaving at nine-fifteen, but the chief ecologist is delayed on the motorway, so it will now depart at ten o''clock from the wooden bridge. Please let early arrivals know that the indoor aquarium gallery is already open.

Second, regarding the family pond-dipping station: children do not need to bring their own nets or buckets, as the ranger team provides sanitized kits. However, every volunteer stationed near the water must wear an orange vest—not the green cap we issued for the park clean-up, we need high-visibility orange vests on the bank today.

Third, the afternoon wildlife illustration class has been relocated because the Lakeside Pavilion is hosting a civic council meeting. Instead of the Pavilion, the class will take place in the Orchard Classroom behind the conservatory, which has large north windows and space for twenty-five easels.

Fourth, our wetland water-quality talk with Dr. Hassan starts at one-forty-five in Hall Two. Tickets were originally priced at four pounds, yet a regional environmental charity covered the cost, so admission is free—just remind guests to pick up a coloured token, since seating is capped at fifty people.

Finally, for drivers asking about overflow parking, the gravel meadow opposite the cricket pitch stays open until seven in the evening. Please remind them to follow the white flag markers when exiting onto the main road.', NULL, 'Drivers leaving the overflow meadow should follow the ______ flag markers. (ONE WORD AND/OR A NUMBER)', NULL, 'white', 'Drivers are reminded to follow the white flag markers when exiting.', 'easy', 'ml-l-11-p2', 'Civic Wetland & Recreation Day Volunteer Briefing', NULL),
('f1200000-0000-4000-8000-00000000016d'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I live two streets away from the Civic Recreation Complex, and turning that boggy wasteland into a managed wetland has transformed my daily routine. Before the restoration, I used to drive twenty minutes out of town just to find a quiet jogging loop. Now I run three laps around the perimeter boardwalk before breakfast, listening to reed warblers instead of traffic. Honestly, having clean, well-lit trails right on our doorstep is priceless.

Speaker 2: Don''t get me wrong, the ponds look lovely in photographs, yet the signage around the reserve is genuinely confusing for first-timers. Last Sunday I tried to reach the north bird hide, followed two arrows pointing across a meadow, and ended up back at the car park. Unless you download the PDF map before leaving home, it''s far too easy to take a wrong turn where the paths fork.

Speaker 3: What impressed me most wasn''t the scenery—it''s how thoughtfully the wetland handles heavy storms. During November''s downpour, our neighbourhood streets used to flood up to the kerbs every single year. This winter, the newly dug retention basins absorbed the runoff seamlessly, and not a single cellar on Elm Avenue got damp. Residents often overlook that engineering side, though it''s probably the park''s greatest achievement.

Speaker 4: I bring my eight-year-old twins here every Saturday, and while they adore the pond-dipping platforms, the café seating area is simply too small for weekend crowds. By eleven o''clock, every table is taken, and families end up balancing hot drinks on damp grass banks. Adding a covered picnic shelter near the playground would make a huge difference for parents.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Trail signs need improvement to prevent visitors getting lost.
B. The wetland''s drainage design protected nearby homes from flooding.
C. Refreshment seating is insufficient during busy weekends.
D. Convenient local trails improved their daily exercise habits.
E. Entry fees for the glass conservatory are unreasonable.
F. Dog walkers frequently disturb nesting birds.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 1 now jogs three laps around the wetland boardwalk before breakfast instead of driving out of town.', 'medium', 'ml-l-11-p3', 'Resident Opinions on the Restored Civic Wetland', NULL),
('f1200000-0000-4000-8000-00000000016e'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I live two streets away from the Civic Recreation Complex, and turning that boggy wasteland into a managed wetland has transformed my daily routine. Before the restoration, I used to drive twenty minutes out of town just to find a quiet jogging loop. Now I run three laps around the perimeter boardwalk before breakfast, listening to reed warblers instead of traffic. Honestly, having clean, well-lit trails right on our doorstep is priceless.

Speaker 2: Don''t get me wrong, the ponds look lovely in photographs, yet the signage around the reserve is genuinely confusing for first-timers. Last Sunday I tried to reach the north bird hide, followed two arrows pointing across a meadow, and ended up back at the car park. Unless you download the PDF map before leaving home, it''s far too easy to take a wrong turn where the paths fork.

Speaker 3: What impressed me most wasn''t the scenery—it''s how thoughtfully the wetland handles heavy storms. During November''s downpour, our neighbourhood streets used to flood up to the kerbs every single year. This winter, the newly dug retention basins absorbed the runoff seamlessly, and not a single cellar on Elm Avenue got damp. Residents often overlook that engineering side, though it''s probably the park''s greatest achievement.

Speaker 4: I bring my eight-year-old twins here every Saturday, and while they adore the pond-dipping platforms, the café seating area is simply too small for weekend crowds. By eleven o''clock, every table is taken, and families end up balancing hot drinks on damp grass banks. Adding a covered picnic shelter near the playground would make a huge difference for parents.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Trail signs need improvement to prevent visitors getting lost.
B. The wetland''s drainage design protected nearby homes from flooding.
C. Refreshment seating is insufficient during busy weekends.
D. Convenient local trails improved their daily exercise habits.
E. Entry fees for the glass conservatory are unreasonable.
F. Dog walkers frequently disturb nesting birds.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 2 says the signage is confusing and they ended up back at the car park after following arrows.', 'medium', 'ml-l-11-p3', 'Resident Opinions on the Restored Civic Wetland', NULL),
('f1200000-0000-4000-8000-00000000016f'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I live two streets away from the Civic Recreation Complex, and turning that boggy wasteland into a managed wetland has transformed my daily routine. Before the restoration, I used to drive twenty minutes out of town just to find a quiet jogging loop. Now I run three laps around the perimeter boardwalk before breakfast, listening to reed warblers instead of traffic. Honestly, having clean, well-lit trails right on our doorstep is priceless.

Speaker 2: Don''t get me wrong, the ponds look lovely in photographs, yet the signage around the reserve is genuinely confusing for first-timers. Last Sunday I tried to reach the north bird hide, followed two arrows pointing across a meadow, and ended up back at the car park. Unless you download the PDF map before leaving home, it''s far too easy to take a wrong turn where the paths fork.

Speaker 3: What impressed me most wasn''t the scenery—it''s how thoughtfully the wetland handles heavy storms. During November''s downpour, our neighbourhood streets used to flood up to the kerbs every single year. This winter, the newly dug retention basins absorbed the runoff seamlessly, and not a single cellar on Elm Avenue got damp. Residents often overlook that engineering side, though it''s probably the park''s greatest achievement.

Speaker 4: I bring my eight-year-old twins here every Saturday, and while they adore the pond-dipping platforms, the café seating area is simply too small for weekend crowds. By eleven o''clock, every table is taken, and families end up balancing hot drinks on damp grass banks. Adding a covered picnic shelter near the playground would make a huge difference for parents.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Trail signs need improvement to prevent visitors getting lost.
B. The wetland''s drainage design protected nearby homes from flooding.
C. Refreshment seating is insufficient during busy weekends.
D. Convenient local trails improved their daily exercise habits.
E. Entry fees for the glass conservatory are unreasonable.
F. Dog walkers frequently disturb nesting birds.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 3 praises the retention basins for absorbing storm runoff and keeping Elm Avenue cellars dry.', 'medium', 'ml-l-11-p3', 'Resident Opinions on the Restored Civic Wetland', NULL),
('f1200000-0000-4000-8000-000000000170'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I live two streets away from the Civic Recreation Complex, and turning that boggy wasteland into a managed wetland has transformed my daily routine. Before the restoration, I used to drive twenty minutes out of town just to find a quiet jogging loop. Now I run three laps around the perimeter boardwalk before breakfast, listening to reed warblers instead of traffic. Honestly, having clean, well-lit trails right on our doorstep is priceless.

Speaker 2: Don''t get me wrong, the ponds look lovely in photographs, yet the signage around the reserve is genuinely confusing for first-timers. Last Sunday I tried to reach the north bird hide, followed two arrows pointing across a meadow, and ended up back at the car park. Unless you download the PDF map before leaving home, it''s far too easy to take a wrong turn where the paths fork.

Speaker 3: What impressed me most wasn''t the scenery—it''s how thoughtfully the wetland handles heavy storms. During November''s downpour, our neighbourhood streets used to flood up to the kerbs every single year. This winter, the newly dug retention basins absorbed the runoff seamlessly, and not a single cellar on Elm Avenue got damp. Residents often overlook that engineering side, though it''s probably the park''s greatest achievement.

Speaker 4: I bring my eight-year-old twins here every Saturday, and while they adore the pond-dipping platforms, the café seating area is simply too small for weekend crowds. By eleven o''clock, every table is taken, and families end up balancing hot drinks on damp grass banks. Adding a covered picnic shelter near the playground would make a huge difference for parents.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Trail signs need improvement to prevent visitors getting lost.
B. The wetland''s drainage design protected nearby homes from flooding.
C. Refreshment seating is insufficient during busy weekends.
D. Convenient local trails improved their daily exercise habits.
E. Entry fees for the glass conservatory are unreasonable.
F. Dog walkers frequently disturb nesting birds.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 4 notes that the café seating area is too small for weekend crowds and suggests a covered picnic shelter.', 'medium', 'ml-l-11-p3', 'Resident Opinions on the Restored Civic Wetland', NULL),
('f1200000-0000-4000-8000-000000000171'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Civic Recreation Complex and Wetland Reserve! Please take a look at your site plan so we can trace the main facilities before you head out onto the trails.

You''ll arrive at the South Gatehouse at the bottom center of the map, where our Visitor Kiosk stands ready with trail maps. Straight ahead shimmers the Main Lagoon, and over to your left in the bottom-left corner is the Willow Tea Hut.

If you''ve brought bicycles or want to rent a family cruiser, turn immediately right just inside the South Gatehouse. The Cycle Hire & Repair Shed sits in the bottom-right corner, right next to the perimeter fence.

Now, walk past the Visitor Kiosk and follow the western bank on your left. Directly above the Willow Tea Hut, in the middle-left section overlooking the reeds, you''ll find the Timber Heron Hide—bring binoculars for this quiet spot. Keep walking straight north past the hide into the top-left corner, and you''ll reach the Outdoor Amphitheatre, where ranger talks are held in summer.

Returning to the center of the reserve, right in the middle of the map above the Main Lagoon sits the Glass Conservatory, linked by two arched footbridges. Directly behind it at the very top-center of the site is the Woodland Picnic Meadow, shaded by mature oaks.

Finally, head over to the eastern bank on your right. In the middle-right area, directly opposite the Heron Hide across the water, is the Boathouse & Rowing Jetty. And if you continue north into the top-right corner, you''ll discover the Children''s Nature Playground, built from fallen logs and rope bridges.', NULL, 'Where is the Cycle Hire & Repair Shed located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right inside the South Gatehouse leads to the bottom-right corner, Zone G.', 'medium', 'ml-l-11-p4', 'Civic Recreation Complex & Wetland Reserve Map', '{"title":"Civic Recreation Complex & Wetland — Site Plan","entrance":"South Gatehouse (Bottom Center)","landmarks":["Visitor Kiosk (just inside South Gatehouse)","Main Lagoon (center-bottom)","Willow Tea Hut (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the tea hut"},{"label":"B","position":"top-center","hint":"Directly north of the Main Lagoon"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West bank, above the Willow Tea Hut"},{"label":"E","position":"center","hint":"Central island/peninsula above the Main Lagoon"},{"label":"F","position":"middle-right","hint":"East bank, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gatehouse"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000172'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Civic Recreation Complex and Wetland Reserve! Please take a look at your site plan so we can trace the main facilities before you head out onto the trails.

You''ll arrive at the South Gatehouse at the bottom center of the map, where our Visitor Kiosk stands ready with trail maps. Straight ahead shimmers the Main Lagoon, and over to your left in the bottom-left corner is the Willow Tea Hut.

If you''ve brought bicycles or want to rent a family cruiser, turn immediately right just inside the South Gatehouse. The Cycle Hire & Repair Shed sits in the bottom-right corner, right next to the perimeter fence.

Now, walk past the Visitor Kiosk and follow the western bank on your left. Directly above the Willow Tea Hut, in the middle-left section overlooking the reeds, you''ll find the Timber Heron Hide—bring binoculars for this quiet spot. Keep walking straight north past the hide into the top-left corner, and you''ll reach the Outdoor Amphitheatre, where ranger talks are held in summer.

Returning to the center of the reserve, right in the middle of the map above the Main Lagoon sits the Glass Conservatory, linked by two arched footbridges. Directly behind it at the very top-center of the site is the Woodland Picnic Meadow, shaded by mature oaks.

Finally, head over to the eastern bank on your right. In the middle-right area, directly opposite the Heron Hide across the water, is the Boathouse & Rowing Jetty. And if you continue north into the top-right corner, you''ll discover the Children''s Nature Playground, built from fallen logs and rope bridges.', NULL, 'Which zone represents the Timber Heron Hide?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Directly above the Willow Tea Hut in the middle-left section is Zone D.', 'medium', 'ml-l-11-p4', 'Civic Recreation Complex & Wetland Reserve Map', '{"title":"Civic Recreation Complex & Wetland — Site Plan","entrance":"South Gatehouse (Bottom Center)","landmarks":["Visitor Kiosk (just inside South Gatehouse)","Main Lagoon (center-bottom)","Willow Tea Hut (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the tea hut"},{"label":"B","position":"top-center","hint":"Directly north of the Main Lagoon"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West bank, above the Willow Tea Hut"},{"label":"E","position":"center","hint":"Central island/peninsula above the Main Lagoon"},{"label":"F","position":"middle-right","hint":"East bank, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gatehouse"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000173'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Civic Recreation Complex and Wetland Reserve! Please take a look at your site plan so we can trace the main facilities before you head out onto the trails.

You''ll arrive at the South Gatehouse at the bottom center of the map, where our Visitor Kiosk stands ready with trail maps. Straight ahead shimmers the Main Lagoon, and over to your left in the bottom-left corner is the Willow Tea Hut.

If you''ve brought bicycles or want to rent a family cruiser, turn immediately right just inside the South Gatehouse. The Cycle Hire & Repair Shed sits in the bottom-right corner, right next to the perimeter fence.

Now, walk past the Visitor Kiosk and follow the western bank on your left. Directly above the Willow Tea Hut, in the middle-left section overlooking the reeds, you''ll find the Timber Heron Hide—bring binoculars for this quiet spot. Keep walking straight north past the hide into the top-left corner, and you''ll reach the Outdoor Amphitheatre, where ranger talks are held in summer.

Returning to the center of the reserve, right in the middle of the map above the Main Lagoon sits the Glass Conservatory, linked by two arched footbridges. Directly behind it at the very top-center of the site is the Woodland Picnic Meadow, shaded by mature oaks.

Finally, head over to the eastern bank on your right. In the middle-right area, directly opposite the Heron Hide across the water, is the Boathouse & Rowing Jetty. And if you continue north into the top-right corner, you''ll discover the Children''s Nature Playground, built from fallen logs and rope bridges.', NULL, 'Where can visitors find the Outdoor Amphitheatre?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Walking north past the Heron Hide into the top-left corner leads to Zone A.', 'medium', 'ml-l-11-p4', 'Civic Recreation Complex & Wetland Reserve Map', '{"title":"Civic Recreation Complex & Wetland — Site Plan","entrance":"South Gatehouse (Bottom Center)","landmarks":["Visitor Kiosk (just inside South Gatehouse)","Main Lagoon (center-bottom)","Willow Tea Hut (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the tea hut"},{"label":"B","position":"top-center","hint":"Directly north of the Main Lagoon"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West bank, above the Willow Tea Hut"},{"label":"E","position":"center","hint":"Central island/peninsula above the Main Lagoon"},{"label":"F","position":"middle-right","hint":"East bank, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gatehouse"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000174'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Civic Recreation Complex and Wetland Reserve! Please take a look at your site plan so we can trace the main facilities before you head out onto the trails.

You''ll arrive at the South Gatehouse at the bottom center of the map, where our Visitor Kiosk stands ready with trail maps. Straight ahead shimmers the Main Lagoon, and over to your left in the bottom-left corner is the Willow Tea Hut.

If you''ve brought bicycles or want to rent a family cruiser, turn immediately right just inside the South Gatehouse. The Cycle Hire & Repair Shed sits in the bottom-right corner, right next to the perimeter fence.

Now, walk past the Visitor Kiosk and follow the western bank on your left. Directly above the Willow Tea Hut, in the middle-left section overlooking the reeds, you''ll find the Timber Heron Hide—bring binoculars for this quiet spot. Keep walking straight north past the hide into the top-left corner, and you''ll reach the Outdoor Amphitheatre, where ranger talks are held in summer.

Returning to the center of the reserve, right in the middle of the map above the Main Lagoon sits the Glass Conservatory, linked by two arched footbridges. Directly behind it at the very top-center of the site is the Woodland Picnic Meadow, shaded by mature oaks.

Finally, head over to the eastern bank on your right. In the middle-right area, directly opposite the Heron Hide across the water, is the Boathouse & Rowing Jetty. And if you continue north into the top-right corner, you''ll discover the Children''s Nature Playground, built from fallen logs and rope bridges.', NULL, 'Which zone is the Woodland Picnic Meadow?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the central Glass Conservatory (E) at the top-center is Zone B.', 'medium', 'ml-l-11-p4', 'Civic Recreation Complex & Wetland Reserve Map', '{"title":"Civic Recreation Complex & Wetland — Site Plan","entrance":"South Gatehouse (Bottom Center)","landmarks":["Visitor Kiosk (just inside South Gatehouse)","Main Lagoon (center-bottom)","Willow Tea Hut (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the tea hut"},{"label":"B","position":"top-center","hint":"Directly north of the Main Lagoon"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West bank, above the Willow Tea Hut"},{"label":"E","position":"center","hint":"Central island/peninsula above the Main Lagoon"},{"label":"F","position":"middle-right","hint":"East bank, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gatehouse"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000175'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Civic Recreation Complex and Wetland Reserve! Please take a look at your site plan so we can trace the main facilities before you head out onto the trails.

You''ll arrive at the South Gatehouse at the bottom center of the map, where our Visitor Kiosk stands ready with trail maps. Straight ahead shimmers the Main Lagoon, and over to your left in the bottom-left corner is the Willow Tea Hut.

If you''ve brought bicycles or want to rent a family cruiser, turn immediately right just inside the South Gatehouse. The Cycle Hire & Repair Shed sits in the bottom-right corner, right next to the perimeter fence.

Now, walk past the Visitor Kiosk and follow the western bank on your left. Directly above the Willow Tea Hut, in the middle-left section overlooking the reeds, you''ll find the Timber Heron Hide—bring binoculars for this quiet spot. Keep walking straight north past the hide into the top-left corner, and you''ll reach the Outdoor Amphitheatre, where ranger talks are held in summer.

Returning to the center of the reserve, right in the middle of the map above the Main Lagoon sits the Glass Conservatory, linked by two arched footbridges. Directly behind it at the very top-center of the site is the Woodland Picnic Meadow, shaded by mature oaks.

Finally, head over to the eastern bank on your right. In the middle-right area, directly opposite the Heron Hide across the water, is the Boathouse & Rowing Jetty. And if you continue north into the top-right corner, you''ll discover the Children''s Nature Playground, built from fallen logs and rope bridges.', NULL, 'Where is the Boathouse & Rowing Jetty situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right area directly opposite the Heron Hide (D) is Zone F.', 'medium', 'ml-l-11-p4', 'Civic Recreation Complex & Wetland Reserve Map', '{"title":"Civic Recreation Complex & Wetland — Site Plan","entrance":"South Gatehouse (Bottom Center)","landmarks":["Visitor Kiosk (just inside South Gatehouse)","Main Lagoon (center-bottom)","Willow Tea Hut (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"Far north-west corner beyond the tea hut"},{"label":"B","position":"top-center","hint":"Directly north of the Main Lagoon"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West bank, above the Willow Tea Hut"},{"label":"E","position":"center","hint":"Central island/peninsula above the Main Lagoon"},{"label":"F","position":"middle-right","hint":"East bank, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of the South Gatehouse"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000176'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Ranger: David, I noticed the reed-cutting crew cleared almost half the western bank yesterday. Did we mean to take out that much vegetation before April?
Ecologist: Actually, yes—we deliberately alternated thirty-meter strips along the west bank. When old reeds collapse into the water every winter, they slowly turn the shallow pond into dry mud. Cutting half each season keeps open water for diving ducks while leaving dense stalks standing for nesting warblers.
Ranger: That makes sense. Should we leave the cut bundles piled near the footpath?
Ecologist: Better to haul them to the composting yard behind the depot; otherwise, nutrients wash straight back into the lagoon and trigger summer algae blooms.

Extract 2
Manager: Thanks for meeting, Sofia. Our summer kayaking lessons are hugely popular, yet parents keep asking why we don''t allow motorized rescue boats on the main lagoon during busy weekends.
Sofia: A petrol outboard motor stirs up bottom silt, clouds the water, and frightens wading birds off the mudflats. What we need is a quiet electric-trolling launch kept on standby at the jetty—it gives instructors fast emergency reach with zero exhaust and almost no wake.
Manager: Is the battery range enough for a full eight-hour weekend shift?
Sofia: Easily. We only launch it for rescues or towing tired beginners, and it recharges overnight from the solar panels on the boathouse roof.

Extract 3
Teacher: Excuse me, I''m bringing thirty primary pupils next Tuesday for the wetland science trail. Is there any chance we can eat packed lunches inside the Glass Conservatory if it rains?
Coordinator: Unfortunately, we can''t host school lunches inside the Conservatory because dropped crumbs attract mice that nibble our rare orchid seedlings.
Teacher: Oh, I completely understand. Where should we go if there''s a downpour?
Coordinator: We''ll reserve the heated Orchard Classroom for your group between twelve and one—it has long wooden tables, sink access for handwashing, and direct cover from the coach drop-off bay.', NULL, 'Extract 1: Why does the ecologist cut reeds in alternating strips?', '["To widen the footpath for joggers","To maintain open water without removing all nesting cover","To collect roofing material for the hides","To stop frogs from entering the main lagoon"]'::jsonb, 'To maintain open water without removing all nesting cover', 'Cutting half prevents the pond from silting into mud while leaving dense stalks for nesting warblers.', 'medium', 'ml-l-11-p5', 'Conversations on Wetland Ecology & Park Maintenance', NULL),
('f1200000-0000-4000-8000-000000000177'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Ranger: David, I noticed the reed-cutting crew cleared almost half the western bank yesterday. Did we mean to take out that much vegetation before April?
Ecologist: Actually, yes—we deliberately alternated thirty-meter strips along the west bank. When old reeds collapse into the water every winter, they slowly turn the shallow pond into dry mud. Cutting half each season keeps open water for diving ducks while leaving dense stalks standing for nesting warblers.
Ranger: That makes sense. Should we leave the cut bundles piled near the footpath?
Ecologist: Better to haul them to the composting yard behind the depot; otherwise, nutrients wash straight back into the lagoon and trigger summer algae blooms.

Extract 2
Manager: Thanks for meeting, Sofia. Our summer kayaking lessons are hugely popular, yet parents keep asking why we don''t allow motorized rescue boats on the main lagoon during busy weekends.
Sofia: A petrol outboard motor stirs up bottom silt, clouds the water, and frightens wading birds off the mudflats. What we need is a quiet electric-trolling launch kept on standby at the jetty—it gives instructors fast emergency reach with zero exhaust and almost no wake.
Manager: Is the battery range enough for a full eight-hour weekend shift?
Sofia: Easily. We only launch it for rescues or towing tired beginners, and it recharges overnight from the solar panels on the boathouse roof.

Extract 3
Teacher: Excuse me, I''m bringing thirty primary pupils next Tuesday for the wetland science trail. Is there any chance we can eat packed lunches inside the Glass Conservatory if it rains?
Coordinator: Unfortunately, we can''t host school lunches inside the Conservatory because dropped crumbs attract mice that nibble our rare orchid seedlings.
Teacher: Oh, I completely understand. Where should we go if there''s a downpour?
Coordinator: We''ll reserve the heated Orchard Classroom for your group between twelve and one—it has long wooden tables, sink access for handwashing, and direct cover from the coach drop-off bay.', NULL, 'Extract 1: Why must cut reeds be moved to the composting yard?', '["They block emergency vehicle access.","Visitors complained about the smell.","Leaving them beside the water can cause algae blooms.","Dry reeds create a summer fire hazard."]'::jsonb, 'Leaving them beside the water can cause algae blooms.', 'Nutrients from rotting bundles wash back into the lagoon and trigger summer algae blooms.', 'medium', 'ml-l-11-p5', 'Conversations on Wetland Ecology & Park Maintenance', NULL),
('f1200000-0000-4000-8000-000000000178'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Ranger: David, I noticed the reed-cutting crew cleared almost half the western bank yesterday. Did we mean to take out that much vegetation before April?
Ecologist: Actually, yes—we deliberately alternated thirty-meter strips along the west bank. When old reeds collapse into the water every winter, they slowly turn the shallow pond into dry mud. Cutting half each season keeps open water for diving ducks while leaving dense stalks standing for nesting warblers.
Ranger: That makes sense. Should we leave the cut bundles piled near the footpath?
Ecologist: Better to haul them to the composting yard behind the depot; otherwise, nutrients wash straight back into the lagoon and trigger summer algae blooms.

Extract 2
Manager: Thanks for meeting, Sofia. Our summer kayaking lessons are hugely popular, yet parents keep asking why we don''t allow motorized rescue boats on the main lagoon during busy weekends.
Sofia: A petrol outboard motor stirs up bottom silt, clouds the water, and frightens wading birds off the mudflats. What we need is a quiet electric-trolling launch kept on standby at the jetty—it gives instructors fast emergency reach with zero exhaust and almost no wake.
Manager: Is the battery range enough for a full eight-hour weekend shift?
Sofia: Easily. We only launch it for rescues or towing tired beginners, and it recharges overnight from the solar panels on the boathouse roof.

Extract 3
Teacher: Excuse me, I''m bringing thirty primary pupils next Tuesday for the wetland science trail. Is there any chance we can eat packed lunches inside the Glass Conservatory if it rains?
Coordinator: Unfortunately, we can''t host school lunches inside the Conservatory because dropped crumbs attract mice that nibble our rare orchid seedlings.
Teacher: Oh, I completely understand. Where should we go if there''s a downpour?
Coordinator: We''ll reserve the heated Orchard Classroom for your group between twelve and one—it has long wooden tables, sink access for handwashing, and direct cover from the coach drop-off bay.', NULL, 'Extract 2: Why does Sofia oppose using a petrol rescue boat on the lagoon?', '["Fuel costs exceed the kayaking budget.","It disturbs sediment, water clarity, and birds.","The jetty is too narrow for petrol engines.","Instructors lack the required boat licence."]'::jsonb, 'It disturbs sediment, water clarity, and birds.', 'Sofia explains a petrol motor stirs up bottom silt, clouds the water, and frightens wading birds.', 'medium', 'ml-l-11-p5', 'Conversations on Wetland Ecology & Park Maintenance', NULL),
('f1200000-0000-4000-8000-000000000179'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Ranger: David, I noticed the reed-cutting crew cleared almost half the western bank yesterday. Did we mean to take out that much vegetation before April?
Ecologist: Actually, yes—we deliberately alternated thirty-meter strips along the west bank. When old reeds collapse into the water every winter, they slowly turn the shallow pond into dry mud. Cutting half each season keeps open water for diving ducks while leaving dense stalks standing for nesting warblers.
Ranger: That makes sense. Should we leave the cut bundles piled near the footpath?
Ecologist: Better to haul them to the composting yard behind the depot; otherwise, nutrients wash straight back into the lagoon and trigger summer algae blooms.

Extract 2
Manager: Thanks for meeting, Sofia. Our summer kayaking lessons are hugely popular, yet parents keep asking why we don''t allow motorized rescue boats on the main lagoon during busy weekends.
Sofia: A petrol outboard motor stirs up bottom silt, clouds the water, and frightens wading birds off the mudflats. What we need is a quiet electric-trolling launch kept on standby at the jetty—it gives instructors fast emergency reach with zero exhaust and almost no wake.
Manager: Is the battery range enough for a full eight-hour weekend shift?
Sofia: Easily. We only launch it for rescues or towing tired beginners, and it recharges overnight from the solar panels on the boathouse roof.

Extract 3
Teacher: Excuse me, I''m bringing thirty primary pupils next Tuesday for the wetland science trail. Is there any chance we can eat packed lunches inside the Glass Conservatory if it rains?
Coordinator: Unfortunately, we can''t host school lunches inside the Conservatory because dropped crumbs attract mice that nibble our rare orchid seedlings.
Teacher: Oh, I completely understand. Where should we go if there''s a downpour?
Coordinator: We''ll reserve the heated Orchard Classroom for your group between twelve and one—it has long wooden tables, sink access for handwashing, and direct cover from the coach drop-off bay.', NULL, 'Extract 2: How will the proposed electric launch be powered?', '["By swappable batteries carried from reception","By a diesel generator behind the sheds","By solar panels mounted on the boathouse roof","By wind turbines near the cricket pitch"]'::jsonb, 'By solar panels mounted on the boathouse roof', 'Sofia states it recharges overnight from the solar panels on the boathouse roof.', 'medium', 'ml-l-11-p5', 'Conversations on Wetland Ecology & Park Maintenance', NULL),
('f1200000-0000-4000-8000-00000000017a'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Ranger: David, I noticed the reed-cutting crew cleared almost half the western bank yesterday. Did we mean to take out that much vegetation before April?
Ecologist: Actually, yes—we deliberately alternated thirty-meter strips along the west bank. When old reeds collapse into the water every winter, they slowly turn the shallow pond into dry mud. Cutting half each season keeps open water for diving ducks while leaving dense stalks standing for nesting warblers.
Ranger: That makes sense. Should we leave the cut bundles piled near the footpath?
Ecologist: Better to haul them to the composting yard behind the depot; otherwise, nutrients wash straight back into the lagoon and trigger summer algae blooms.

Extract 2
Manager: Thanks for meeting, Sofia. Our summer kayaking lessons are hugely popular, yet parents keep asking why we don''t allow motorized rescue boats on the main lagoon during busy weekends.
Sofia: A petrol outboard motor stirs up bottom silt, clouds the water, and frightens wading birds off the mudflats. What we need is a quiet electric-trolling launch kept on standby at the jetty—it gives instructors fast emergency reach with zero exhaust and almost no wake.
Manager: Is the battery range enough for a full eight-hour weekend shift?
Sofia: Easily. We only launch it for rescues or towing tired beginners, and it recharges overnight from the solar panels on the boathouse roof.

Extract 3
Teacher: Excuse me, I''m bringing thirty primary pupils next Tuesday for the wetland science trail. Is there any chance we can eat packed lunches inside the Glass Conservatory if it rains?
Coordinator: Unfortunately, we can''t host school lunches inside the Conservatory because dropped crumbs attract mice that nibble our rare orchid seedlings.
Teacher: Oh, I completely understand. Where should we go if there''s a downpour?
Coordinator: We''ll reserve the heated Orchard Classroom for your group between twelve and one—it has long wooden tables, sink access for handwashing, and direct cover from the coach drop-off bay.', NULL, 'Extract 3: Why are school lunches prohibited inside the Glass Conservatory?', '["There are no tables or chairs inside.","High humidity spoils packed food.","Food crumbs attract pests that damage orchids.","The space is reserved for adult art classes."]'::jsonb, 'Food crumbs attract pests that damage orchids.', 'Dropped crumbs attract mice that nibble the rare orchid seedlings.', 'medium', 'ml-l-11-p5', 'Conversations on Wetland Ecology & Park Maintenance', NULL),
('f1200000-0000-4000-8000-00000000017b'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Ranger: David, I noticed the reed-cutting crew cleared almost half the western bank yesterday. Did we mean to take out that much vegetation before April?
Ecologist: Actually, yes—we deliberately alternated thirty-meter strips along the west bank. When old reeds collapse into the water every winter, they slowly turn the shallow pond into dry mud. Cutting half each season keeps open water for diving ducks while leaving dense stalks standing for nesting warblers.
Ranger: That makes sense. Should we leave the cut bundles piled near the footpath?
Ecologist: Better to haul them to the composting yard behind the depot; otherwise, nutrients wash straight back into the lagoon and trigger summer algae blooms.

Extract 2
Manager: Thanks for meeting, Sofia. Our summer kayaking lessons are hugely popular, yet parents keep asking why we don''t allow motorized rescue boats on the main lagoon during busy weekends.
Sofia: A petrol outboard motor stirs up bottom silt, clouds the water, and frightens wading birds off the mudflats. What we need is a quiet electric-trolling launch kept on standby at the jetty—it gives instructors fast emergency reach with zero exhaust and almost no wake.
Manager: Is the battery range enough for a full eight-hour weekend shift?
Sofia: Easily. We only launch it for rescues or towing tired beginners, and it recharges overnight from the solar panels on the boathouse roof.

Extract 3
Teacher: Excuse me, I''m bringing thirty primary pupils next Tuesday for the wetland science trail. Is there any chance we can eat packed lunches inside the Glass Conservatory if it rains?
Coordinator: Unfortunately, we can''t host school lunches inside the Conservatory because dropped crumbs attract mice that nibble our rare orchid seedlings.
Teacher: Oh, I completely understand. Where should we go if there''s a downpour?
Coordinator: We''ll reserve the heated Orchard Classroom for your group between twelve and one—it has long wooden tables, sink access for handwashing, and direct cover from the coach drop-off bay.', NULL, 'Extract 3: What solution does the coordinator offer in case of rain?', '["Setting up gazebos beside the lagoon","Reserving the Orchard Classroom at lunchtime","Opening the Visitor Kiosk staff room","Allowing pupils to eat on the coach"]'::jsonb, 'Reserving the Orchard Classroom at lunchtime', 'The coordinator offers to reserve the heated Orchard Classroom between twelve and one.', 'medium', 'ml-l-11-p5', 'Conversations on Wetland Ecology & Park Maintenance', NULL),
('f1200000-0000-4000-8000-00000000017c'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a quiet but far-reaching revolution in municipal landscape design: the deliberate shift from manicured, concrete-edged city parks toward multifunctional "sponge parks" and constructed civic wetlands that actively manage urban stormwater while enriching local biodiversity and community wellbeing.

For much of the twentieth century, urban engineers treated rainwater as a nuisance to be expelled from streets as rapidly as possible. Roadways were graded steeply toward storm drains, and natural rivers were confined within rigid concrete channels. Whenever an unusually intense cloudburst struck, however, those narrow pipes overwhelmed downstream treatment plants, sending untreated urban runoff directly into local streams and estuaries.

Contemporary landscape architects invert that logic entirely. Instead of rushing water off the land, a civic wetland slows, spreads, and naturally filters it. At the top of a catchment, permeable pavements and sunken bioswales capture street runoff before it ever reaches a municipal sewer. As water enters the park, it passes first through a deep sediment forebay—a rocky basin that traps heavy grit, tyre dust, and fallen leaves so finer marsh zones downstream do not gradually clog.

From the forebay, water meanders gently through shallow planted terraces known as reed beds. Here, the submerged roots of cattails, irises, and sedges host dense colonies of microscopic bacteria that break down dissolved nitrates and urban oils naturally. Because the water moves slowly across broad, sunlit shelves, suspended clay particles settle out, leaving the outflow remarkably clear by the time it reaches the central recreation lagoon.

Designing such an ecological machine for public use requires balancing wildlife protection with human curiosity. Rather than erecting tall chain-link fences that alienate visitors, planners use natural moats and dense thorny shrubs to keep dogs and footsteps away from sensitive heron rookeries. Meanwhile, elevated timber boardwalks allow schoolchildren and joggers to cross right over the marsh without compacting the delicate peat soil underneath.

Even seasonal extremes are built into the blueprint. During dry summer weeks, when rapid evaporation lowers pond levels, wide stepping-stone terraces emerge as informal amphitheatres for outdoor concerts, community yoga, or evening sketching classes. During heavy autumn storms, those exact same stone terraces submerge safely to hold thousands of cubic meters of excess floodwater without damaging nearby pathways. By uniting hydraulic engineering, long-term ecological restoration, and everyday neighbourhood recreation in a single living landscape, civic wetlands prove that essential urban infrastructure can be simultaneously resilient, educational, and deeply restorative.', NULL, 'Traditional 20th-century engineering treated urban rainwater as a ______ to be removed quickly. (ONE WORD ONLY)', NULL, 'nuisance', 'The lecture states that urban engineers ''treated rainwater as a nuisance to be expelled as rapidly as possible.''', 'hard', 'ml-l-11-p6', 'Lecture: Designing Urban Sponge Parks & Civic Wetlands', NULL),
('f1200000-0000-4000-8000-00000000017d'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a quiet but far-reaching revolution in municipal landscape design: the deliberate shift from manicured, concrete-edged city parks toward multifunctional "sponge parks" and constructed civic wetlands that actively manage urban stormwater while enriching local biodiversity and community wellbeing.

For much of the twentieth century, urban engineers treated rainwater as a nuisance to be expelled from streets as rapidly as possible. Roadways were graded steeply toward storm drains, and natural rivers were confined within rigid concrete channels. Whenever an unusually intense cloudburst struck, however, those narrow pipes overwhelmed downstream treatment plants, sending untreated urban runoff directly into local streams and estuaries.

Contemporary landscape architects invert that logic entirely. Instead of rushing water off the land, a civic wetland slows, spreads, and naturally filters it. At the top of a catchment, permeable pavements and sunken bioswales capture street runoff before it ever reaches a municipal sewer. As water enters the park, it passes first through a deep sediment forebay—a rocky basin that traps heavy grit, tyre dust, and fallen leaves so finer marsh zones downstream do not gradually clog.

From the forebay, water meanders gently through shallow planted terraces known as reed beds. Here, the submerged roots of cattails, irises, and sedges host dense colonies of microscopic bacteria that break down dissolved nitrates and urban oils naturally. Because the water moves slowly across broad, sunlit shelves, suspended clay particles settle out, leaving the outflow remarkably clear by the time it reaches the central recreation lagoon.

Designing such an ecological machine for public use requires balancing wildlife protection with human curiosity. Rather than erecting tall chain-link fences that alienate visitors, planners use natural moats and dense thorny shrubs to keep dogs and footsteps away from sensitive heron rookeries. Meanwhile, elevated timber boardwalks allow schoolchildren and joggers to cross right over the marsh without compacting the delicate peat soil underneath.

Even seasonal extremes are built into the blueprint. During dry summer weeks, when rapid evaporation lowers pond levels, wide stepping-stone terraces emerge as informal amphitheatres for outdoor concerts, community yoga, or evening sketching classes. During heavy autumn storms, those exact same stone terraces submerge safely to hold thousands of cubic meters of excess floodwater without damaging nearby pathways. By uniting hydraulic engineering, long-term ecological restoration, and everyday neighbourhood recreation in a single living landscape, civic wetlands prove that essential urban infrastructure can be simultaneously resilient, educational, and deeply restorative.', NULL, 'At the park entrance, a rocky sediment ______ traps heavy grit and fallen leaves. (ONE WORD ONLY)', NULL, 'forebay', 'Water passes first through ''a deep sediment forebay'' that traps heavy grit and leaves.', 'hard', 'ml-l-11-p6', 'Lecture: Designing Urban Sponge Parks & Civic Wetlands', NULL),
('f1200000-0000-4000-8000-00000000017e'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a quiet but far-reaching revolution in municipal landscape design: the deliberate shift from manicured, concrete-edged city parks toward multifunctional "sponge parks" and constructed civic wetlands that actively manage urban stormwater while enriching local biodiversity and community wellbeing.

For much of the twentieth century, urban engineers treated rainwater as a nuisance to be expelled from streets as rapidly as possible. Roadways were graded steeply toward storm drains, and natural rivers were confined within rigid concrete channels. Whenever an unusually intense cloudburst struck, however, those narrow pipes overwhelmed downstream treatment plants, sending untreated urban runoff directly into local streams and estuaries.

Contemporary landscape architects invert that logic entirely. Instead of rushing water off the land, a civic wetland slows, spreads, and naturally filters it. At the top of a catchment, permeable pavements and sunken bioswales capture street runoff before it ever reaches a municipal sewer. As water enters the park, it passes first through a deep sediment forebay—a rocky basin that traps heavy grit, tyre dust, and fallen leaves so finer marsh zones downstream do not gradually clog.

From the forebay, water meanders gently through shallow planted terraces known as reed beds. Here, the submerged roots of cattails, irises, and sedges host dense colonies of microscopic bacteria that break down dissolved nitrates and urban oils naturally. Because the water moves slowly across broad, sunlit shelves, suspended clay particles settle out, leaving the outflow remarkably clear by the time it reaches the central recreation lagoon.

Designing such an ecological machine for public use requires balancing wildlife protection with human curiosity. Rather than erecting tall chain-link fences that alienate visitors, planners use natural moats and dense thorny shrubs to keep dogs and footsteps away from sensitive heron rookeries. Meanwhile, elevated timber boardwalks allow schoolchildren and joggers to cross right over the marsh without compacting the delicate peat soil underneath.

Even seasonal extremes are built into the blueprint. During dry summer weeks, when rapid evaporation lowers pond levels, wide stepping-stone terraces emerge as informal amphitheatres for outdoor concerts, community yoga, or evening sketching classes. During heavy autumn storms, those exact same stone terraces submerge safely to hold thousands of cubic meters of excess floodwater without damaging nearby pathways. By uniting hydraulic engineering, long-term ecological restoration, and everyday neighbourhood recreation in a single living landscape, civic wetlands prove that essential urban infrastructure can be simultaneously resilient, educational, and deeply restorative.', NULL, 'Microscopic ______ living on submerged plant roots break down dissolved nitrates and oils. (ONE WORD ONLY)', NULL, 'bacteria', 'Submerged roots ''host dense colonies of microscopic bacteria that break down dissolved nitrates.''', 'hard', 'ml-l-11-p6', 'Lecture: Designing Urban Sponge Parks & Civic Wetlands', NULL),
('f1200000-0000-4000-8000-00000000017f'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a quiet but far-reaching revolution in municipal landscape design: the deliberate shift from manicured, concrete-edged city parks toward multifunctional "sponge parks" and constructed civic wetlands that actively manage urban stormwater while enriching local biodiversity and community wellbeing.

For much of the twentieth century, urban engineers treated rainwater as a nuisance to be expelled from streets as rapidly as possible. Roadways were graded steeply toward storm drains, and natural rivers were confined within rigid concrete channels. Whenever an unusually intense cloudburst struck, however, those narrow pipes overwhelmed downstream treatment plants, sending untreated urban runoff directly into local streams and estuaries.

Contemporary landscape architects invert that logic entirely. Instead of rushing water off the land, a civic wetland slows, spreads, and naturally filters it. At the top of a catchment, permeable pavements and sunken bioswales capture street runoff before it ever reaches a municipal sewer. As water enters the park, it passes first through a deep sediment forebay—a rocky basin that traps heavy grit, tyre dust, and fallen leaves so finer marsh zones downstream do not gradually clog.

From the forebay, water meanders gently through shallow planted terraces known as reed beds. Here, the submerged roots of cattails, irises, and sedges host dense colonies of microscopic bacteria that break down dissolved nitrates and urban oils naturally. Because the water moves slowly across broad, sunlit shelves, suspended clay particles settle out, leaving the outflow remarkably clear by the time it reaches the central recreation lagoon.

Designing such an ecological machine for public use requires balancing wildlife protection with human curiosity. Rather than erecting tall chain-link fences that alienate visitors, planners use natural moats and dense thorny shrubs to keep dogs and footsteps away from sensitive heron rookeries. Meanwhile, elevated timber boardwalks allow schoolchildren and joggers to cross right over the marsh without compacting the delicate peat soil underneath.

Even seasonal extremes are built into the blueprint. During dry summer weeks, when rapid evaporation lowers pond levels, wide stepping-stone terraces emerge as informal amphitheatres for outdoor concerts, community yoga, or evening sketching classes. During heavy autumn storms, those exact same stone terraces submerge safely to hold thousands of cubic meters of excess floodwater without damaging nearby pathways. By uniting hydraulic engineering, long-term ecological restoration, and everyday neighbourhood recreation in a single living landscape, civic wetlands prove that essential urban infrastructure can be simultaneously resilient, educational, and deeply restorative.', NULL, 'Planners protect bird rookeries using natural moats and thorny ______ instead of chain-link fences. (ONE WORD ONLY)', NULL, 'shrubs', 'Planners use ''natural moats and dense thorny shrubs'' to keep dogs and footsteps away.', 'hard', 'ml-l-11-p6', 'Lecture: Designing Urban Sponge Parks & Civic Wetlands', NULL),
('f1200000-0000-4000-8000-000000000180'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a quiet but far-reaching revolution in municipal landscape design: the deliberate shift from manicured, concrete-edged city parks toward multifunctional "sponge parks" and constructed civic wetlands that actively manage urban stormwater while enriching local biodiversity and community wellbeing.

For much of the twentieth century, urban engineers treated rainwater as a nuisance to be expelled from streets as rapidly as possible. Roadways were graded steeply toward storm drains, and natural rivers were confined within rigid concrete channels. Whenever an unusually intense cloudburst struck, however, those narrow pipes overwhelmed downstream treatment plants, sending untreated urban runoff directly into local streams and estuaries.

Contemporary landscape architects invert that logic entirely. Instead of rushing water off the land, a civic wetland slows, spreads, and naturally filters it. At the top of a catchment, permeable pavements and sunken bioswales capture street runoff before it ever reaches a municipal sewer. As water enters the park, it passes first through a deep sediment forebay—a rocky basin that traps heavy grit, tyre dust, and fallen leaves so finer marsh zones downstream do not gradually clog.

From the forebay, water meanders gently through shallow planted terraces known as reed beds. Here, the submerged roots of cattails, irises, and sedges host dense colonies of microscopic bacteria that break down dissolved nitrates and urban oils naturally. Because the water moves slowly across broad, sunlit shelves, suspended clay particles settle out, leaving the outflow remarkably clear by the time it reaches the central recreation lagoon.

Designing such an ecological machine for public use requires balancing wildlife protection with human curiosity. Rather than erecting tall chain-link fences that alienate visitors, planners use natural moats and dense thorny shrubs to keep dogs and footsteps away from sensitive heron rookeries. Meanwhile, elevated timber boardwalks allow schoolchildren and joggers to cross right over the marsh without compacting the delicate peat soil underneath.

Even seasonal extremes are built into the blueprint. During dry summer weeks, when rapid evaporation lowers pond levels, wide stepping-stone terraces emerge as informal amphitheatres for outdoor concerts, community yoga, or evening sketching classes. During heavy autumn storms, those exact same stone terraces submerge safely to hold thousands of cubic meters of excess floodwater without damaging nearby pathways. By uniting hydraulic engineering, long-term ecological restoration, and everyday neighbourhood recreation in a single living landscape, civic wetlands prove that essential urban infrastructure can be simultaneously resilient, educational, and deeply restorative.', NULL, 'Elevated boardwalks let visitors cross the marsh without compacting the ______ soil. (ONE WORD ONLY)', NULL, 'peat', 'Elevated boardwalks let people cross ''without compacting the delicate peat soil underneath.''', 'hard', 'ml-l-11-p6', 'Lecture: Designing Urban Sponge Parks & Civic Wetlands', NULL),
('f1200000-0000-4000-8000-000000000181'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon. Today we are examining a quiet but far-reaching revolution in municipal landscape design: the deliberate shift from manicured, concrete-edged city parks toward multifunctional "sponge parks" and constructed civic wetlands that actively manage urban stormwater while enriching local biodiversity and community wellbeing.

For much of the twentieth century, urban engineers treated rainwater as a nuisance to be expelled from streets as rapidly as possible. Roadways were graded steeply toward storm drains, and natural rivers were confined within rigid concrete channels. Whenever an unusually intense cloudburst struck, however, those narrow pipes overwhelmed downstream treatment plants, sending untreated urban runoff directly into local streams and estuaries.

Contemporary landscape architects invert that logic entirely. Instead of rushing water off the land, a civic wetland slows, spreads, and naturally filters it. At the top of a catchment, permeable pavements and sunken bioswales capture street runoff before it ever reaches a municipal sewer. As water enters the park, it passes first through a deep sediment forebay—a rocky basin that traps heavy grit, tyre dust, and fallen leaves so finer marsh zones downstream do not gradually clog.

From the forebay, water meanders gently through shallow planted terraces known as reed beds. Here, the submerged roots of cattails, irises, and sedges host dense colonies of microscopic bacteria that break down dissolved nitrates and urban oils naturally. Because the water moves slowly across broad, sunlit shelves, suspended clay particles settle out, leaving the outflow remarkably clear by the time it reaches the central recreation lagoon.

Designing such an ecological machine for public use requires balancing wildlife protection with human curiosity. Rather than erecting tall chain-link fences that alienate visitors, planners use natural moats and dense thorny shrubs to keep dogs and footsteps away from sensitive heron rookeries. Meanwhile, elevated timber boardwalks allow schoolchildren and joggers to cross right over the marsh without compacting the delicate peat soil underneath.

Even seasonal extremes are built into the blueprint. During dry summer weeks, when rapid evaporation lowers pond levels, wide stepping-stone terraces emerge as informal amphitheatres for outdoor concerts, community yoga, or evening sketching classes. During heavy autumn storms, those exact same stone terraces submerge safely to hold thousands of cubic meters of excess floodwater without damaging nearby pathways. By uniting hydraulic engineering, long-term ecological restoration, and everyday neighbourhood recreation in a single living landscape, civic wetlands prove that essential urban infrastructure can be simultaneously resilient, educational, and deeply restorative.', NULL, 'In dry summers, exposed stepping-stone ______ double as seating for outdoor classes. (ONE WORD ONLY)', NULL, 'terraces', 'During dry weeks, ''wide stepping-stone terraces emerge as informal amphitheatres.''', 'hard', 'ml-l-11-p6', 'Lecture: Designing Urban Sponge Parks & Civic Wetlands', NULL)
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
