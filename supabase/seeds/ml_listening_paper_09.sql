-- Multilevel Listening Paper 9 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1200000-0000-4000-8000-000000000119'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, where can I watch the autonomous drone demonstration? The flyer says the north field, right?
Marshal: It was supposed to be outdoors, yes, but steady rain started twenty minutes ago, so the flight team moved the demo inside Hall B where there''s a netted safety cage.

Extract 2
Woman: Hi, I''m a fruit grower from Fergana, and I''d like to register for the afternoon drip-irrigation seminar.
Clerk: Welcome! That seminar is free for registered farmers, though you''ll need to scan your visitor pass at Door Three by one-forty-five to guarantee a headset for the translation channel.

Extract 3
Announcement: Attention exhibitors and guests. The regional honey and dried-fruit tasting counter in the Central Atrium will pause between twelve-thirty and one-fifteen while judges score the annual quality awards.

Extract 4
Man: Hello, how much is a day pass for the Agricultural Expo if I''m buying at the gate?
Cashier: A standard adult pass is nine pounds at the gate, or six pounds for agricultural college students with an ID card. Parking in the west meadow is included in both tickets.

Extract 5
Woman: Hey Jasur, are you coming over to the vertical-farming booth with us?
Man: Give me ten minutes—I''m waiting for my phone to charge at the solar bench outside. As soon as it hits thirty percent, I''ll meet you right by the hydroponic lettuce tower.

Extract 6
Man: Expo information desk, how can I help?
Caller: Good morning, I''m bringing a group of twelve high-school students tomorrow. Can we book a guided tour of the Innovation Hall?
Man: Groups of ten or more can certainly book a free forty-minute tour, provided you email us before four o''clock today so we can assign a guide.

Extract 7
Woman: Excuse me, is there somewhere quiet I can take a short video call with my supplier?
Man: Sure. Walk past the machinery stands toward the glass corridor, and you''ll find four soundproofed meeting pods on the right. They''re free to use for up to thirty minutes.

Extract 8
Coordinator: Quick reminder for anyone testing the electric compact tractor on the outdoor track: please wear the high-visibility vest provided at the gate, and keep your speed below ten kilometres per hour around the corners.', NULL, 'Extract 1: Why has the drone demonstration been moved to Hall B?', '["The north field is being used for tractor tests.","Rainy weather forced the team indoors.","The outdoor safety fence broke earlier.","More spectators arrived than expected."]'::jsonb, 'Rainy weather forced the team indoors.', 'The marshal explains that steady rain started twenty minutes ago, so the demo moved inside Hall B.', 'easy', 'ml-l-09-p1', 'Everyday Situations at the Agricultural Expo & Innovation Hall', NULL),
('f1200000-0000-4000-8000-00000000011a'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, where can I watch the autonomous drone demonstration? The flyer says the north field, right?
Marshal: It was supposed to be outdoors, yes, but steady rain started twenty minutes ago, so the flight team moved the demo inside Hall B where there''s a netted safety cage.

Extract 2
Woman: Hi, I''m a fruit grower from Fergana, and I''d like to register for the afternoon drip-irrigation seminar.
Clerk: Welcome! That seminar is free for registered farmers, though you''ll need to scan your visitor pass at Door Three by one-forty-five to guarantee a headset for the translation channel.

Extract 3
Announcement: Attention exhibitors and guests. The regional honey and dried-fruit tasting counter in the Central Atrium will pause between twelve-thirty and one-fifteen while judges score the annual quality awards.

Extract 4
Man: Hello, how much is a day pass for the Agricultural Expo if I''m buying at the gate?
Cashier: A standard adult pass is nine pounds at the gate, or six pounds for agricultural college students with an ID card. Parking in the west meadow is included in both tickets.

Extract 5
Woman: Hey Jasur, are you coming over to the vertical-farming booth with us?
Man: Give me ten minutes—I''m waiting for my phone to charge at the solar bench outside. As soon as it hits thirty percent, I''ll meet you right by the hydroponic lettuce tower.

Extract 6
Man: Expo information desk, how can I help?
Caller: Good morning, I''m bringing a group of twelve high-school students tomorrow. Can we book a guided tour of the Innovation Hall?
Man: Groups of ten or more can certainly book a free forty-minute tour, provided you email us before four o''clock today so we can assign a guide.

Extract 7
Woman: Excuse me, is there somewhere quiet I can take a short video call with my supplier?
Man: Sure. Walk past the machinery stands toward the glass corridor, and you''ll find four soundproofed meeting pods on the right. They''re free to use for up to thirty minutes.

Extract 8
Coordinator: Quick reminder for anyone testing the electric compact tractor on the outdoor track: please wear the high-visibility vest provided at the gate, and keep your speed below ten kilometres per hour around the corners.', NULL, 'Extract 2: Why should the woman scan her pass by one-forty-five?', '["To pay the farmer registration fee","To collect a printed irrigation manual","To secure a translation headset","To reserve a front-row seat"]'::jsonb, 'To secure a translation headset', 'The clerk says she needs to scan her visitor pass by 1:45 to guarantee a translation headset.', 'easy', 'ml-l-09-p1', 'Everyday Situations at the Agricultural Expo & Innovation Hall', NULL),
('f1200000-0000-4000-8000-00000000011b'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, where can I watch the autonomous drone demonstration? The flyer says the north field, right?
Marshal: It was supposed to be outdoors, yes, but steady rain started twenty minutes ago, so the flight team moved the demo inside Hall B where there''s a netted safety cage.

Extract 2
Woman: Hi, I''m a fruit grower from Fergana, and I''d like to register for the afternoon drip-irrigation seminar.
Clerk: Welcome! That seminar is free for registered farmers, though you''ll need to scan your visitor pass at Door Three by one-forty-five to guarantee a headset for the translation channel.

Extract 3
Announcement: Attention exhibitors and guests. The regional honey and dried-fruit tasting counter in the Central Atrium will pause between twelve-thirty and one-fifteen while judges score the annual quality awards.

Extract 4
Man: Hello, how much is a day pass for the Agricultural Expo if I''m buying at the gate?
Cashier: A standard adult pass is nine pounds at the gate, or six pounds for agricultural college students with an ID card. Parking in the west meadow is included in both tickets.

Extract 5
Woman: Hey Jasur, are you coming over to the vertical-farming booth with us?
Man: Give me ten minutes—I''m waiting for my phone to charge at the solar bench outside. As soon as it hits thirty percent, I''ll meet you right by the hydroponic lettuce tower.

Extract 6
Man: Expo information desk, how can I help?
Caller: Good morning, I''m bringing a group of twelve high-school students tomorrow. Can we book a guided tour of the Innovation Hall?
Man: Groups of ten or more can certainly book a free forty-minute tour, provided you email us before four o''clock today so we can assign a guide.

Extract 7
Woman: Excuse me, is there somewhere quiet I can take a short video call with my supplier?
Man: Sure. Walk past the machinery stands toward the glass corridor, and you''ll find four soundproofed meeting pods on the right. They''re free to use for up to thirty minutes.

Extract 8
Coordinator: Quick reminder for anyone testing the electric compact tractor on the outdoor track: please wear the high-visibility vest provided at the gate, and keep your speed below ten kilometres per hour around the corners.', NULL, 'Extract 3: Why will the honey tasting counter close temporarily at twelve-thirty?', '["Staff are restocking fresh samples.","Judges are evaluating entries for awards.","The Central Atrium is being cleaned.","The afternoon seminar is starting nearby."]'::jsonb, 'Judges are evaluating entries for awards.', 'The counter pauses from 12:30 to 1:15 while judges score the annual quality awards.', 'easy', 'ml-l-09-p1', 'Everyday Situations at the Agricultural Expo & Innovation Hall', NULL),
('f1200000-0000-4000-8000-00000000011c'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, where can I watch the autonomous drone demonstration? The flyer says the north field, right?
Marshal: It was supposed to be outdoors, yes, but steady rain started twenty minutes ago, so the flight team moved the demo inside Hall B where there''s a netted safety cage.

Extract 2
Woman: Hi, I''m a fruit grower from Fergana, and I''d like to register for the afternoon drip-irrigation seminar.
Clerk: Welcome! That seminar is free for registered farmers, though you''ll need to scan your visitor pass at Door Three by one-forty-five to guarantee a headset for the translation channel.

Extract 3
Announcement: Attention exhibitors and guests. The regional honey and dried-fruit tasting counter in the Central Atrium will pause between twelve-thirty and one-fifteen while judges score the annual quality awards.

Extract 4
Man: Hello, how much is a day pass for the Agricultural Expo if I''m buying at the gate?
Cashier: A standard adult pass is nine pounds at the gate, or six pounds for agricultural college students with an ID card. Parking in the west meadow is included in both tickets.

Extract 5
Woman: Hey Jasur, are you coming over to the vertical-farming booth with us?
Man: Give me ten minutes—I''m waiting for my phone to charge at the solar bench outside. As soon as it hits thirty percent, I''ll meet you right by the hydroponic lettuce tower.

Extract 6
Man: Expo information desk, how can I help?
Caller: Good morning, I''m bringing a group of twelve high-school students tomorrow. Can we book a guided tour of the Innovation Hall?
Man: Groups of ten or more can certainly book a free forty-minute tour, provided you email us before four o''clock today so we can assign a guide.

Extract 7
Woman: Excuse me, is there somewhere quiet I can take a short video call with my supplier?
Man: Sure. Walk past the machinery stands toward the glass corridor, and you''ll find four soundproofed meeting pods on the right. They''re free to use for up to thirty minutes.

Extract 8
Coordinator: Quick reminder for anyone testing the electric compact tractor on the outdoor track: please wear the high-visibility vest provided at the gate, and keep your speed below ten kilometres per hour around the corners.', NULL, 'Extract 4: How much does an agricultural college student pay at the gate?', '["Six pounds","Seven pounds","Nine pounds","Twelve pounds"]'::jsonb, 'Six pounds', 'The cashier states that agricultural college students with an ID card pay six pounds.', 'easy', 'ml-l-09-p1', 'Everyday Situations at the Agricultural Expo & Innovation Hall', NULL),
('f1200000-0000-4000-8000-00000000011d'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, where can I watch the autonomous drone demonstration? The flyer says the north field, right?
Marshal: It was supposed to be outdoors, yes, but steady rain started twenty minutes ago, so the flight team moved the demo inside Hall B where there''s a netted safety cage.

Extract 2
Woman: Hi, I''m a fruit grower from Fergana, and I''d like to register for the afternoon drip-irrigation seminar.
Clerk: Welcome! That seminar is free for registered farmers, though you''ll need to scan your visitor pass at Door Three by one-forty-five to guarantee a headset for the translation channel.

Extract 3
Announcement: Attention exhibitors and guests. The regional honey and dried-fruit tasting counter in the Central Atrium will pause between twelve-thirty and one-fifteen while judges score the annual quality awards.

Extract 4
Man: Hello, how much is a day pass for the Agricultural Expo if I''m buying at the gate?
Cashier: A standard adult pass is nine pounds at the gate, or six pounds for agricultural college students with an ID card. Parking in the west meadow is included in both tickets.

Extract 5
Woman: Hey Jasur, are you coming over to the vertical-farming booth with us?
Man: Give me ten minutes—I''m waiting for my phone to charge at the solar bench outside. As soon as it hits thirty percent, I''ll meet you right by the hydroponic lettuce tower.

Extract 6
Man: Expo information desk, how can I help?
Caller: Good morning, I''m bringing a group of twelve high-school students tomorrow. Can we book a guided tour of the Innovation Hall?
Man: Groups of ten or more can certainly book a free forty-minute tour, provided you email us before four o''clock today so we can assign a guide.

Extract 7
Woman: Excuse me, is there somewhere quiet I can take a short video call with my supplier?
Man: Sure. Walk past the machinery stands toward the glass corridor, and you''ll find four soundproofed meeting pods on the right. They''re free to use for up to thirty minutes.

Extract 8
Coordinator: Quick reminder for anyone testing the electric compact tractor on the outdoor track: please wear the high-visibility vest provided at the gate, and keep your speed below ten kilometres per hour around the corners.', NULL, 'Extract 5: Why is Jasur delaying joining the group at the vertical-farming booth?', '["He is buying lunch at the atrium.","He is waiting for his phone to charge.","He is speaking with a machinery exhibitor.","He lost his expo map outside."]'::jsonb, 'He is waiting for his phone to charge.', 'Jasur says he is waiting at the solar bench until his phone charges to thirty percent.', 'easy', 'ml-l-09-p1', 'Everyday Situations at the Agricultural Expo & Innovation Hall', NULL),
('f1200000-0000-4000-8000-00000000011e'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, where can I watch the autonomous drone demonstration? The flyer says the north field, right?
Marshal: It was supposed to be outdoors, yes, but steady rain started twenty minutes ago, so the flight team moved the demo inside Hall B where there''s a netted safety cage.

Extract 2
Woman: Hi, I''m a fruit grower from Fergana, and I''d like to register for the afternoon drip-irrigation seminar.
Clerk: Welcome! That seminar is free for registered farmers, though you''ll need to scan your visitor pass at Door Three by one-forty-five to guarantee a headset for the translation channel.

Extract 3
Announcement: Attention exhibitors and guests. The regional honey and dried-fruit tasting counter in the Central Atrium will pause between twelve-thirty and one-fifteen while judges score the annual quality awards.

Extract 4
Man: Hello, how much is a day pass for the Agricultural Expo if I''m buying at the gate?
Cashier: A standard adult pass is nine pounds at the gate, or six pounds for agricultural college students with an ID card. Parking in the west meadow is included in both tickets.

Extract 5
Woman: Hey Jasur, are you coming over to the vertical-farming booth with us?
Man: Give me ten minutes—I''m waiting for my phone to charge at the solar bench outside. As soon as it hits thirty percent, I''ll meet you right by the hydroponic lettuce tower.

Extract 6
Man: Expo information desk, how can I help?
Caller: Good morning, I''m bringing a group of twelve high-school students tomorrow. Can we book a guided tour of the Innovation Hall?
Man: Groups of ten or more can certainly book a free forty-minute tour, provided you email us before four o''clock today so we can assign a guide.

Extract 7
Woman: Excuse me, is there somewhere quiet I can take a short video call with my supplier?
Man: Sure. Walk past the machinery stands toward the glass corridor, and you''ll find four soundproofed meeting pods on the right. They''re free to use for up to thirty minutes.

Extract 8
Coordinator: Quick reminder for anyone testing the electric compact tractor on the outdoor track: please wear the high-visibility vest provided at the gate, and keep your speed below ten kilometres per hour around the corners.', NULL, 'Extract 6: What must the caller do to arrange a free guided tour for tomorrow?', '["Arrive thirty minutes before the expo opens","Pay a refundable deposit at the gate","Send an email before four o''clock today","Reduce the group size to ten students"]'::jsonb, 'Send an email before four o''clock today', 'The staff member says groups of ten or more can book a free tour if they email before 4:00 p.m. today.', 'easy', 'ml-l-09-p1', 'Everyday Situations at the Agricultural Expo & Innovation Hall', NULL),
('f1200000-0000-4000-8000-00000000011f'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, where can I watch the autonomous drone demonstration? The flyer says the north field, right?
Marshal: It was supposed to be outdoors, yes, but steady rain started twenty minutes ago, so the flight team moved the demo inside Hall B where there''s a netted safety cage.

Extract 2
Woman: Hi, I''m a fruit grower from Fergana, and I''d like to register for the afternoon drip-irrigation seminar.
Clerk: Welcome! That seminar is free for registered farmers, though you''ll need to scan your visitor pass at Door Three by one-forty-five to guarantee a headset for the translation channel.

Extract 3
Announcement: Attention exhibitors and guests. The regional honey and dried-fruit tasting counter in the Central Atrium will pause between twelve-thirty and one-fifteen while judges score the annual quality awards.

Extract 4
Man: Hello, how much is a day pass for the Agricultural Expo if I''m buying at the gate?
Cashier: A standard adult pass is nine pounds at the gate, or six pounds for agricultural college students with an ID card. Parking in the west meadow is included in both tickets.

Extract 5
Woman: Hey Jasur, are you coming over to the vertical-farming booth with us?
Man: Give me ten minutes—I''m waiting for my phone to charge at the solar bench outside. As soon as it hits thirty percent, I''ll meet you right by the hydroponic lettuce tower.

Extract 6
Man: Expo information desk, how can I help?
Caller: Good morning, I''m bringing a group of twelve high-school students tomorrow. Can we book a guided tour of the Innovation Hall?
Man: Groups of ten or more can certainly book a free forty-minute tour, provided you email us before four o''clock today so we can assign a guide.

Extract 7
Woman: Excuse me, is there somewhere quiet I can take a short video call with my supplier?
Man: Sure. Walk past the machinery stands toward the glass corridor, and you''ll find four soundproofed meeting pods on the right. They''re free to use for up to thirty minutes.

Extract 8
Coordinator: Quick reminder for anyone testing the electric compact tractor on the outdoor track: please wear the high-visibility vest provided at the gate, and keep your speed below ten kilometres per hour around the corners.', NULL, 'Extract 7: Where can the woman make a quiet video call?', '["Inside the machinery exhibition hall","At the outdoor solar benches","In the soundproofed pods off the glass corridor","Behind the main information desk"]'::jsonb, 'In the soundproofed pods off the glass corridor', 'The man directs her past the machinery stands to four soundproofed meeting pods on the right.', 'easy', 'ml-l-09-p1', 'Everyday Situations at the Agricultural Expo & Innovation Hall', NULL),
('f1200000-0000-4000-8000-000000000120'::uuid, 'multilevel', 'listening', 1, 'mcq', 'Extract 1
Visitor: Excuse me, where can I watch the autonomous drone demonstration? The flyer says the north field, right?
Marshal: It was supposed to be outdoors, yes, but steady rain started twenty minutes ago, so the flight team moved the demo inside Hall B where there''s a netted safety cage.

Extract 2
Woman: Hi, I''m a fruit grower from Fergana, and I''d like to register for the afternoon drip-irrigation seminar.
Clerk: Welcome! That seminar is free for registered farmers, though you''ll need to scan your visitor pass at Door Three by one-forty-five to guarantee a headset for the translation channel.

Extract 3
Announcement: Attention exhibitors and guests. The regional honey and dried-fruit tasting counter in the Central Atrium will pause between twelve-thirty and one-fifteen while judges score the annual quality awards.

Extract 4
Man: Hello, how much is a day pass for the Agricultural Expo if I''m buying at the gate?
Cashier: A standard adult pass is nine pounds at the gate, or six pounds for agricultural college students with an ID card. Parking in the west meadow is included in both tickets.

Extract 5
Woman: Hey Jasur, are you coming over to the vertical-farming booth with us?
Man: Give me ten minutes—I''m waiting for my phone to charge at the solar bench outside. As soon as it hits thirty percent, I''ll meet you right by the hydroponic lettuce tower.

Extract 6
Man: Expo information desk, how can I help?
Caller: Good morning, I''m bringing a group of twelve high-school students tomorrow. Can we book a guided tour of the Innovation Hall?
Man: Groups of ten or more can certainly book a free forty-minute tour, provided you email us before four o''clock today so we can assign a guide.

Extract 7
Woman: Excuse me, is there somewhere quiet I can take a short video call with my supplier?
Man: Sure. Walk past the machinery stands toward the glass corridor, and you''ll find four soundproofed meeting pods on the right. They''re free to use for up to thirty minutes.

Extract 8
Coordinator: Quick reminder for anyone testing the electric compact tractor on the outdoor track: please wear the high-visibility vest provided at the gate, and keep your speed below ten kilometres per hour around the corners.', NULL, 'Extract 8: What safety rule applies to drivers testing the electric tractor?', '["They must hold a commercial lorry licence.","They must wear a high-visibility vest.","They must drive only in straight lines.","They must complete a written test first."]'::jsonb, 'They must wear a high-visibility vest.', 'Drivers must wear the high-visibility vest provided at the gate and keep below 10 km/h on corners.', 'easy', 'ml-l-09-p1', 'Everyday Situations at the Agricultural Expo & Innovation Hall', NULL),
('f1200000-0000-4000-8000-000000000121'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the opening-day briefing for stewards and exhibitors at the Agricultural Expo and Innovation Hall. Before the gates open to regional growers and students, let''s check a few last-minute updates.

First, the opening speech by the Deputy Minister of Agriculture was printed in the programme for nine-thirty, but his convoy is arriving slightly earlier—no, actually, they asked for an extra fifteen minutes for press photos—so the ceremony will start at nine forty-five on the main stage.

Second, at the soil-testing clinic in Hall A, farmers can bring up to two samples from their fields for free rapid analysis. Please remind visitors that samples must be packed in a sealed plastic bag rather than paper envelopes, which tear easily when damp.

Third, the live greenhouse automation demo has been shifted. Because technicians are still calibrating the misting valves in Pavilion One, all morning sessions will run in Pavilion Three instead, which has stepped seating for fifty observers.

Fourth, regarding the Youth Agritech Pitch Competition at three o''clock: finalists originally had seven minutes each to present their prototypes, but because two extra university teams qualified yesterday, each speaker is now limited to five minutes so the awards finish before six.

Finally, exhibitors unloading heavy seed sacks or machinery parts must clear all delivery vans from the service lane by eight-thirty. Any vehicle left after that time will be directed to the gravel car park behind the grain silos, where a free shuttle runs every ten minutes.', NULL, 'The opening ceremony will now begin at nine ______ on the main stage. (ONE WORD AND/OR A NUMBER)', NULL, 'forty-five', 'Although printed for 9:30, the ceremony will start at nine forty-five.', 'easy', 'ml-l-09-p2', 'Agricultural Expo Exhibitor & Steward Briefing', NULL),
('f1200000-0000-4000-8000-000000000122'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the opening-day briefing for stewards and exhibitors at the Agricultural Expo and Innovation Hall. Before the gates open to regional growers and students, let''s check a few last-minute updates.

First, the opening speech by the Deputy Minister of Agriculture was printed in the programme for nine-thirty, but his convoy is arriving slightly earlier—no, actually, they asked for an extra fifteen minutes for press photos—so the ceremony will start at nine forty-five on the main stage.

Second, at the soil-testing clinic in Hall A, farmers can bring up to two samples from their fields for free rapid analysis. Please remind visitors that samples must be packed in a sealed plastic bag rather than paper envelopes, which tear easily when damp.

Third, the live greenhouse automation demo has been shifted. Because technicians are still calibrating the misting valves in Pavilion One, all morning sessions will run in Pavilion Three instead, which has stepped seating for fifty observers.

Fourth, regarding the Youth Agritech Pitch Competition at three o''clock: finalists originally had seven minutes each to present their prototypes, but because two extra university teams qualified yesterday, each speaker is now limited to five minutes so the awards finish before six.

Finally, exhibitors unloading heavy seed sacks or machinery parts must clear all delivery vans from the service lane by eight-thirty. Any vehicle left after that time will be directed to the gravel car park behind the grain silos, where a free shuttle runs every ten minutes.', NULL, 'Farmers bringing soil samples must pack them in a sealed ______ bag. (ONE WORD AND/OR A NUMBER)', NULL, 'plastic', 'Samples must be packed in a sealed plastic bag rather than paper envelopes.', 'easy', 'ml-l-09-p2', 'Agricultural Expo Exhibitor & Steward Briefing', NULL),
('f1200000-0000-4000-8000-000000000123'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the opening-day briefing for stewards and exhibitors at the Agricultural Expo and Innovation Hall. Before the gates open to regional growers and students, let''s check a few last-minute updates.

First, the opening speech by the Deputy Minister of Agriculture was printed in the programme for nine-thirty, but his convoy is arriving slightly earlier—no, actually, they asked for an extra fifteen minutes for press photos—so the ceremony will start at nine forty-five on the main stage.

Second, at the soil-testing clinic in Hall A, farmers can bring up to two samples from their fields for free rapid analysis. Please remind visitors that samples must be packed in a sealed plastic bag rather than paper envelopes, which tear easily when damp.

Third, the live greenhouse automation demo has been shifted. Because technicians are still calibrating the misting valves in Pavilion One, all morning sessions will run in Pavilion Three instead, which has stepped seating for fifty observers.

Fourth, regarding the Youth Agritech Pitch Competition at three o''clock: finalists originally had seven minutes each to present their prototypes, but because two extra university teams qualified yesterday, each speaker is now limited to five minutes so the awards finish before six.

Finally, exhibitors unloading heavy seed sacks or machinery parts must clear all delivery vans from the service lane by eight-thirty. Any vehicle left after that time will be directed to the gravel car park behind the grain silos, where a free shuttle runs every ten minutes.', NULL, 'Morning greenhouse automation demos will take place in Pavilion ______. (ONE WORD AND/OR A NUMBER)', NULL, 'Three', 'All morning sessions will run in Pavilion Three instead of Pavilion One.', 'easy', 'ml-l-09-p2', 'Agricultural Expo Exhibitor & Steward Briefing', NULL),
('f1200000-0000-4000-8000-000000000124'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the opening-day briefing for stewards and exhibitors at the Agricultural Expo and Innovation Hall. Before the gates open to regional growers and students, let''s check a few last-minute updates.

First, the opening speech by the Deputy Minister of Agriculture was printed in the programme for nine-thirty, but his convoy is arriving slightly earlier—no, actually, they asked for an extra fifteen minutes for press photos—so the ceremony will start at nine forty-five on the main stage.

Second, at the soil-testing clinic in Hall A, farmers can bring up to two samples from their fields for free rapid analysis. Please remind visitors that samples must be packed in a sealed plastic bag rather than paper envelopes, which tear easily when damp.

Third, the live greenhouse automation demo has been shifted. Because technicians are still calibrating the misting valves in Pavilion One, all morning sessions will run in Pavilion Three instead, which has stepped seating for fifty observers.

Fourth, regarding the Youth Agritech Pitch Competition at three o''clock: finalists originally had seven minutes each to present their prototypes, but because two extra university teams qualified yesterday, each speaker is now limited to five minutes so the awards finish before six.

Finally, exhibitors unloading heavy seed sacks or machinery parts must clear all delivery vans from the service lane by eight-thirty. Any vehicle left after that time will be directed to the gravel car park behind the grain silos, where a free shuttle runs every ten minutes.', NULL, 'The alternative pavilion provides stepped seating for ______ observers. (ONE WORD AND/OR A NUMBER)', NULL, 'fifty', 'Pavilion Three has stepped seating for fifty observers.', 'easy', 'ml-l-09-p2', 'Agricultural Expo Exhibitor & Steward Briefing', NULL),
('f1200000-0000-4000-8000-000000000125'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the opening-day briefing for stewards and exhibitors at the Agricultural Expo and Innovation Hall. Before the gates open to regional growers and students, let''s check a few last-minute updates.

First, the opening speech by the Deputy Minister of Agriculture was printed in the programme for nine-thirty, but his convoy is arriving slightly earlier—no, actually, they asked for an extra fifteen minutes for press photos—so the ceremony will start at nine forty-five on the main stage.

Second, at the soil-testing clinic in Hall A, farmers can bring up to two samples from their fields for free rapid analysis. Please remind visitors that samples must be packed in a sealed plastic bag rather than paper envelopes, which tear easily when damp.

Third, the live greenhouse automation demo has been shifted. Because technicians are still calibrating the misting valves in Pavilion One, all morning sessions will run in Pavilion Three instead, which has stepped seating for fifty observers.

Fourth, regarding the Youth Agritech Pitch Competition at three o''clock: finalists originally had seven minutes each to present their prototypes, but because two extra university teams qualified yesterday, each speaker is now limited to five minutes so the awards finish before six.

Finally, exhibitors unloading heavy seed sacks or machinery parts must clear all delivery vans from the service lane by eight-thirty. Any vehicle left after that time will be directed to the gravel car park behind the grain silos, where a free shuttle runs every ten minutes.', NULL, 'Each finalist in the Youth Agritech Pitch Competition now has ______ minutes to present. (ONE WORD AND/OR A NUMBER)', NULL, 'five', 'Because two extra teams qualified, each speaker is now limited to five minutes.', 'easy', 'ml-l-09-p2', 'Agricultural Expo Exhibitor & Steward Briefing', NULL),
('f1200000-0000-4000-8000-000000000126'::uuid, 'multilevel', 'listening', 2, 'gap_fill', 'Good morning everyone, and welcome to the opening-day briefing for stewards and exhibitors at the Agricultural Expo and Innovation Hall. Before the gates open to regional growers and students, let''s check a few last-minute updates.

First, the opening speech by the Deputy Minister of Agriculture was printed in the programme for nine-thirty, but his convoy is arriving slightly earlier—no, actually, they asked for an extra fifteen minutes for press photos—so the ceremony will start at nine forty-five on the main stage.

Second, at the soil-testing clinic in Hall A, farmers can bring up to two samples from their fields for free rapid analysis. Please remind visitors that samples must be packed in a sealed plastic bag rather than paper envelopes, which tear easily when damp.

Third, the live greenhouse automation demo has been shifted. Because technicians are still calibrating the misting valves in Pavilion One, all morning sessions will run in Pavilion Three instead, which has stepped seating for fifty observers.

Fourth, regarding the Youth Agritech Pitch Competition at three o''clock: finalists originally had seven minutes each to present their prototypes, but because two extra university teams qualified yesterday, each speaker is now limited to five minutes so the awards finish before six.

Finally, exhibitors unloading heavy seed sacks or machinery parts must clear all delivery vans from the service lane by eight-thirty. Any vehicle left after that time will be directed to the gravel car park behind the grain silos, where a free shuttle runs every ten minutes.', NULL, 'Late delivery vans will be moved to the ______ car park behind the silos. (ONE WORD AND/OR A NUMBER)', NULL, 'gravel', 'Vehicles left after 8:30 will be directed to the gravel car park behind the grain silos.', 'easy', 'ml-l-09-p2', 'Agricultural Expo Exhibitor & Steward Briefing', NULL),
('f1200000-0000-4000-8000-000000000127'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I came to the Innovation Hall mainly to compare soil-moisture sensors for my apple orchard, and what impressed me most wasn''t the sensors themselves—it was seeing actual water-saving figures from a local farm just twenty kilometres away. Having a real grower walk through his electricity and pump bills before and after installation convinced me far more than any glossy brochure ever could.

Speaker 2: Honestly, I left the drone-mapping booth feeling a bit misled. The presenter spent fifteen minutes showing stunning three-dimensional crop maps on a giant screen, yet refused to give a clear price for the annual software subscription until we handed over our phone numbers for a sales follow-up. Farmers need transparent costs up front, not a sales pitch.

Speaker 3: My favourite discovery today was a low-tech solar drying rack designed by three engineering students. Unlike most expensive equipment here that depends on constant internet access and cloud dashboards, this unit uses simple thermal vents that any village mechanic can easily repair with basic tools. Practicality like that matters hugely in rural districts.

Speaker 4: I think the exhibitors know their technology inside out, though the live demonstrations were hard to follow because of the terrible hall acoustics. Every time two machinery booths ran noisy generators simultaneously, the presenter''s voice echoed off the high concrete ceiling until you missed half the technical instructions. Adding small wireless earpieces for attendees would make the technical talks much clearer.', NULL, 'Speaker 1 — Choose the statement (A–F) that best matches Speaker 1''s view:
A. Simple, easily repairable designs are more practical for rural areas.
B. Real-world cost data from a nearby grower was the most persuasive evidence.
C. Background noise in the hall made technical explanations difficult to hear.
D. Exhibitors avoided giving clear pricing during demonstrations.
E. Government subsidies for new machinery are too slow to arrive.
F. Online registration for the expo took longer than expected.', '["A","B","C","D","E","F"]'::jsonb, 'B', 'Speaker 1 was convinced by seeing real water-saving figures and utility bills from a local farm.', 'medium', 'ml-l-09-p3', 'Farmer Perspectives on the New Smart-Irrigation Exhibits', NULL),
('f1200000-0000-4000-8000-000000000128'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I came to the Innovation Hall mainly to compare soil-moisture sensors for my apple orchard, and what impressed me most wasn''t the sensors themselves—it was seeing actual water-saving figures from a local farm just twenty kilometres away. Having a real grower walk through his electricity and pump bills before and after installation convinced me far more than any glossy brochure ever could.

Speaker 2: Honestly, I left the drone-mapping booth feeling a bit misled. The presenter spent fifteen minutes showing stunning three-dimensional crop maps on a giant screen, yet refused to give a clear price for the annual software subscription until we handed over our phone numbers for a sales follow-up. Farmers need transparent costs up front, not a sales pitch.

Speaker 3: My favourite discovery today was a low-tech solar drying rack designed by three engineering students. Unlike most expensive equipment here that depends on constant internet access and cloud dashboards, this unit uses simple thermal vents that any village mechanic can easily repair with basic tools. Practicality like that matters hugely in rural districts.

Speaker 4: I think the exhibitors know their technology inside out, though the live demonstrations were hard to follow because of the terrible hall acoustics. Every time two machinery booths ran noisy generators simultaneously, the presenter''s voice echoed off the high concrete ceiling until you missed half the technical instructions. Adding small wireless earpieces for attendees would make the technical talks much clearer.', NULL, 'Speaker 2 — Choose the statement (A–F) that best matches Speaker 2''s view:
A. Simple, easily repairable designs are more practical for rural areas.
B. Real-world cost data from a nearby grower was the most persuasive evidence.
C. Background noise in the hall made technical explanations difficult to hear.
D. Exhibitors avoided giving clear pricing during demonstrations.
E. Government subsidies for new machinery are too slow to arrive.
F. Online registration for the expo took longer than expected.', '["A","B","C","D","E","F"]'::jsonb, 'D', 'Speaker 2 felt misled because the presenter refused to give a clear software price without taking phone numbers.', 'medium', 'ml-l-09-p3', 'Farmer Perspectives on the New Smart-Irrigation Exhibits', NULL),
('f1200000-0000-4000-8000-000000000129'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I came to the Innovation Hall mainly to compare soil-moisture sensors for my apple orchard, and what impressed me most wasn''t the sensors themselves—it was seeing actual water-saving figures from a local farm just twenty kilometres away. Having a real grower walk through his electricity and pump bills before and after installation convinced me far more than any glossy brochure ever could.

Speaker 2: Honestly, I left the drone-mapping booth feeling a bit misled. The presenter spent fifteen minutes showing stunning three-dimensional crop maps on a giant screen, yet refused to give a clear price for the annual software subscription until we handed over our phone numbers for a sales follow-up. Farmers need transparent costs up front, not a sales pitch.

Speaker 3: My favourite discovery today was a low-tech solar drying rack designed by three engineering students. Unlike most expensive equipment here that depends on constant internet access and cloud dashboards, this unit uses simple thermal vents that any village mechanic can easily repair with basic tools. Practicality like that matters hugely in rural districts.

Speaker 4: I think the exhibitors know their technology inside out, though the live demonstrations were hard to follow because of the terrible hall acoustics. Every time two machinery booths ran noisy generators simultaneously, the presenter''s voice echoed off the high concrete ceiling until you missed half the technical instructions. Adding small wireless earpieces for attendees would make the technical talks much clearer.', NULL, 'Speaker 3 — Choose the statement (A–F) that best matches Speaker 3''s view:
A. Simple, easily repairable designs are more practical for rural areas.
B. Real-world cost data from a nearby grower was the most persuasive evidence.
C. Background noise in the hall made technical explanations difficult to hear.
D. Exhibitors avoided giving clear pricing during demonstrations.
E. Government subsidies for new machinery are too slow to arrive.
F. Online registration for the expo took longer than expected.', '["A","B","C","D","E","F"]'::jsonb, 'A', 'Speaker 3 praised the solar drying rack because any village mechanic can repair it with basic tools.', 'medium', 'ml-l-09-p3', 'Farmer Perspectives on the New Smart-Irrigation Exhibits', NULL),
('f1200000-0000-4000-8000-00000000012a'::uuid, 'multilevel', 'listening', 3, 'matching', 'Speaker 1: I came to the Innovation Hall mainly to compare soil-moisture sensors for my apple orchard, and what impressed me most wasn''t the sensors themselves—it was seeing actual water-saving figures from a local farm just twenty kilometres away. Having a real grower walk through his electricity and pump bills before and after installation convinced me far more than any glossy brochure ever could.

Speaker 2: Honestly, I left the drone-mapping booth feeling a bit misled. The presenter spent fifteen minutes showing stunning three-dimensional crop maps on a giant screen, yet refused to give a clear price for the annual software subscription until we handed over our phone numbers for a sales follow-up. Farmers need transparent costs up front, not a sales pitch.

Speaker 3: My favourite discovery today was a low-tech solar drying rack designed by three engineering students. Unlike most expensive equipment here that depends on constant internet access and cloud dashboards, this unit uses simple thermal vents that any village mechanic can easily repair with basic tools. Practicality like that matters hugely in rural districts.

Speaker 4: I think the exhibitors know their technology inside out, though the live demonstrations were hard to follow because of the terrible hall acoustics. Every time two machinery booths ran noisy generators simultaneously, the presenter''s voice echoed off the high concrete ceiling until you missed half the technical instructions. Adding small wireless earpieces for attendees would make the technical talks much clearer.', NULL, 'Speaker 4 — Choose the statement (A–F) that best matches Speaker 4''s view:
A. Simple, easily repairable designs are more practical for rural areas.
B. Real-world cost data from a nearby grower was the most persuasive evidence.
C. Background noise in the hall made technical explanations difficult to hear.
D. Exhibitors avoided giving clear pricing during demonstrations.
E. Government subsidies for new machinery are too slow to arrive.
F. Online registration for the expo took longer than expected.', '["A","B","C","D","E","F"]'::jsonb, 'C', 'Speaker 4 notes that generator noise and concrete echoes made it hard to hear presenters.', 'medium', 'ml-l-09-p3', 'Farmer Perspectives on the New Smart-Irrigation Exhibits', NULL),
('f1200000-0000-4000-8000-00000000012b'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Agricultural Expo and Innovation Hall! Take a moment to look at your floor plan so you can navigate all seven exhibition zones with ease.

You enter through the South Entrance at the bottom center, right beside Badge Check-In. Straight ahead is the lively Central Produce Atrium, and tucked into the bottom-left corner is the Farmers'' Tea Lounge, where complimentary green tea is served all day.

If you''re attending a private supplier meeting or need translation headsets, turn immediately right as you pass Badge Check-In. That bottom-right space is the Business & Press Hub, conveniently located right by the entrance.

Now walk back to the Central Produce Atrium and take the western aisle on your left. Directly above the Farmers'' Tea Lounge in the middle-left section is the Soil & Water Testing Lab, where specialists demonstrate rapid nutrient kits. Continue straight north past the lab into the top-left corner, and you''ll find the Drone & Robotics Arena, enclosed by high safety netting.

Returning to the center of the hall, standing directly above the Produce Atrium is our showpiece Vertical Farming Tower, glowing with pink and blue grow lights. Directly behind it at the very top-center of the map is the Innovation Pitch Stage, where student teams present new prototypes every hour.

Finally, cross over to the eastern aisle on your right. In the middle-right bay, directly opposite the Soil & Water Testing Lab, we have the Electric Machinery & Tractors Display. And if you continue up into the top-right corner, you''ll reach the Seed Bank & Heritage Crops Vault, showcasing drought-tolerant regional varieties.', NULL, 'Where is the Business & Press Hub located on the map?', '["A","B","C","D","E","F","G"]'::jsonb, 'G', 'Turning immediately right past Badge Check-In leads to the bottom-right space, Zone G.', 'medium', 'ml-l-09-p4', 'Agricultural Expo & Innovation Hall Floor Plan', '{"title":"Agricultural Expo & Innovation Hall — Main Floor Plan","entrance":"South Entrance (Bottom Center)","landmarks":["Badge Check-In (just inside South Entrance)","Central Produce Atrium (center-bottom)","Farmers'' Tea Lounge (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above Soil Lab"},{"label":"B","position":"top-center","hint":"Directly north of the Vertical Farming Tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West aisle, directly above Farmers'' Tea Lounge"},{"label":"E","position":"center","hint":"Middle of the hall above Central Produce Atrium"},{"label":"F","position":"middle-right","hint":"East aisle, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Badge Check-In"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000012c'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Agricultural Expo and Innovation Hall! Take a moment to look at your floor plan so you can navigate all seven exhibition zones with ease.

You enter through the South Entrance at the bottom center, right beside Badge Check-In. Straight ahead is the lively Central Produce Atrium, and tucked into the bottom-left corner is the Farmers'' Tea Lounge, where complimentary green tea is served all day.

If you''re attending a private supplier meeting or need translation headsets, turn immediately right as you pass Badge Check-In. That bottom-right space is the Business & Press Hub, conveniently located right by the entrance.

Now walk back to the Central Produce Atrium and take the western aisle on your left. Directly above the Farmers'' Tea Lounge in the middle-left section is the Soil & Water Testing Lab, where specialists demonstrate rapid nutrient kits. Continue straight north past the lab into the top-left corner, and you''ll find the Drone & Robotics Arena, enclosed by high safety netting.

Returning to the center of the hall, standing directly above the Produce Atrium is our showpiece Vertical Farming Tower, glowing with pink and blue grow lights. Directly behind it at the very top-center of the map is the Innovation Pitch Stage, where student teams present new prototypes every hour.

Finally, cross over to the eastern aisle on your right. In the middle-right bay, directly opposite the Soil & Water Testing Lab, we have the Electric Machinery & Tractors Display. And if you continue up into the top-right corner, you''ll reach the Seed Bank & Heritage Crops Vault, showcasing drought-tolerant regional varieties.', NULL, 'Which zone represents the Soil & Water Testing Lab?', '["A","B","C","D","E","F","G"]'::jsonb, 'D', 'Directly above the Farmers'' Tea Lounge in the middle-left section is Zone D.', 'medium', 'ml-l-09-p4', 'Agricultural Expo & Innovation Hall Floor Plan', '{"title":"Agricultural Expo & Innovation Hall — Main Floor Plan","entrance":"South Entrance (Bottom Center)","landmarks":["Badge Check-In (just inside South Entrance)","Central Produce Atrium (center-bottom)","Farmers'' Tea Lounge (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above Soil Lab"},{"label":"B","position":"top-center","hint":"Directly north of the Vertical Farming Tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West aisle, directly above Farmers'' Tea Lounge"},{"label":"E","position":"center","hint":"Middle of the hall above Central Produce Atrium"},{"label":"F","position":"middle-right","hint":"East aisle, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Badge Check-In"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000012d'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Agricultural Expo and Innovation Hall! Take a moment to look at your floor plan so you can navigate all seven exhibition zones with ease.

You enter through the South Entrance at the bottom center, right beside Badge Check-In. Straight ahead is the lively Central Produce Atrium, and tucked into the bottom-left corner is the Farmers'' Tea Lounge, where complimentary green tea is served all day.

If you''re attending a private supplier meeting or need translation headsets, turn immediately right as you pass Badge Check-In. That bottom-right space is the Business & Press Hub, conveniently located right by the entrance.

Now walk back to the Central Produce Atrium and take the western aisle on your left. Directly above the Farmers'' Tea Lounge in the middle-left section is the Soil & Water Testing Lab, where specialists demonstrate rapid nutrient kits. Continue straight north past the lab into the top-left corner, and you''ll find the Drone & Robotics Arena, enclosed by high safety netting.

Returning to the center of the hall, standing directly above the Produce Atrium is our showpiece Vertical Farming Tower, glowing with pink and blue grow lights. Directly behind it at the very top-center of the map is the Innovation Pitch Stage, where student teams present new prototypes every hour.

Finally, cross over to the eastern aisle on your right. In the middle-right bay, directly opposite the Soil & Water Testing Lab, we have the Electric Machinery & Tractors Display. And if you continue up into the top-right corner, you''ll reach the Seed Bank & Heritage Crops Vault, showcasing drought-tolerant regional varieties.', NULL, 'Where can visitors find the Drone & Robotics Arena?', '["A","B","C","D","E","F","G"]'::jsonb, 'A', 'Continuing north past the Soil Lab into the top-left corner leads to Zone A.', 'medium', 'ml-l-09-p4', 'Agricultural Expo & Innovation Hall Floor Plan', '{"title":"Agricultural Expo & Innovation Hall — Main Floor Plan","entrance":"South Entrance (Bottom Center)","landmarks":["Badge Check-In (just inside South Entrance)","Central Produce Atrium (center-bottom)","Farmers'' Tea Lounge (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above Soil Lab"},{"label":"B","position":"top-center","hint":"Directly north of the Vertical Farming Tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West aisle, directly above Farmers'' Tea Lounge"},{"label":"E","position":"center","hint":"Middle of the hall above Central Produce Atrium"},{"label":"F","position":"middle-right","hint":"East aisle, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Badge Check-In"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000012e'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Agricultural Expo and Innovation Hall! Take a moment to look at your floor plan so you can navigate all seven exhibition zones with ease.

You enter through the South Entrance at the bottom center, right beside Badge Check-In. Straight ahead is the lively Central Produce Atrium, and tucked into the bottom-left corner is the Farmers'' Tea Lounge, where complimentary green tea is served all day.

If you''re attending a private supplier meeting or need translation headsets, turn immediately right as you pass Badge Check-In. That bottom-right space is the Business & Press Hub, conveniently located right by the entrance.

Now walk back to the Central Produce Atrium and take the western aisle on your left. Directly above the Farmers'' Tea Lounge in the middle-left section is the Soil & Water Testing Lab, where specialists demonstrate rapid nutrient kits. Continue straight north past the lab into the top-left corner, and you''ll find the Drone & Robotics Arena, enclosed by high safety netting.

Returning to the center of the hall, standing directly above the Produce Atrium is our showpiece Vertical Farming Tower, glowing with pink and blue grow lights. Directly behind it at the very top-center of the map is the Innovation Pitch Stage, where student teams present new prototypes every hour.

Finally, cross over to the eastern aisle on your right. In the middle-right bay, directly opposite the Soil & Water Testing Lab, we have the Electric Machinery & Tractors Display. And if you continue up into the top-right corner, you''ll reach the Seed Bank & Heritage Crops Vault, showcasing drought-tolerant regional varieties.', NULL, 'Which zone is the Innovation Pitch Stage?', '["A","B","C","D","E","F","G"]'::jsonb, 'B', 'Directly behind the central Vertical Farming Tower (E) at the top-center is Zone B.', 'medium', 'ml-l-09-p4', 'Agricultural Expo & Innovation Hall Floor Plan', '{"title":"Agricultural Expo & Innovation Hall — Main Floor Plan","entrance":"South Entrance (Bottom Center)","landmarks":["Badge Check-In (just inside South Entrance)","Central Produce Atrium (center-bottom)","Farmers'' Tea Lounge (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above Soil Lab"},{"label":"B","position":"top-center","hint":"Directly north of the Vertical Farming Tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West aisle, directly above Farmers'' Tea Lounge"},{"label":"E","position":"center","hint":"Middle of the hall above Central Produce Atrium"},{"label":"F","position":"middle-right","hint":"East aisle, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Badge Check-In"}]}'::jsonb),
('f1200000-0000-4000-8000-00000000012f'::uuid, 'multilevel', 'listening', 4, 'matching', 'Welcome to the Agricultural Expo and Innovation Hall! Take a moment to look at your floor plan so you can navigate all seven exhibition zones with ease.

You enter through the South Entrance at the bottom center, right beside Badge Check-In. Straight ahead is the lively Central Produce Atrium, and tucked into the bottom-left corner is the Farmers'' Tea Lounge, where complimentary green tea is served all day.

If you''re attending a private supplier meeting or need translation headsets, turn immediately right as you pass Badge Check-In. That bottom-right space is the Business & Press Hub, conveniently located right by the entrance.

Now walk back to the Central Produce Atrium and take the western aisle on your left. Directly above the Farmers'' Tea Lounge in the middle-left section is the Soil & Water Testing Lab, where specialists demonstrate rapid nutrient kits. Continue straight north past the lab into the top-left corner, and you''ll find the Drone & Robotics Arena, enclosed by high safety netting.

Returning to the center of the hall, standing directly above the Produce Atrium is our showpiece Vertical Farming Tower, glowing with pink and blue grow lights. Directly behind it at the very top-center of the map is the Innovation Pitch Stage, where student teams present new prototypes every hour.

Finally, cross over to the eastern aisle on your right. In the middle-right bay, directly opposite the Soil & Water Testing Lab, we have the Electric Machinery & Tractors Display. And if you continue up into the top-right corner, you''ll reach the Seed Bank & Heritage Crops Vault, showcasing drought-tolerant regional varieties.', NULL, 'Where is the Electric Machinery & Tractors Display situated?', '["A","B","C","D","E","F","G"]'::jsonb, 'F', 'In the middle-right bay directly opposite the Soil & Water Testing Lab (D) is Zone F.', 'medium', 'ml-l-09-p4', 'Agricultural Expo & Innovation Hall Floor Plan', '{"title":"Agricultural Expo & Innovation Hall — Main Floor Plan","entrance":"South Entrance (Bottom Center)","landmarks":["Badge Check-In (just inside South Entrance)","Central Produce Atrium (center-bottom)","Farmers'' Tea Lounge (bottom-left)"],"zones":[{"label":"A","position":"top-left","hint":"North-west corner above Soil Lab"},{"label":"B","position":"top-center","hint":"Directly north of the Vertical Farming Tower"},{"label":"C","position":"top-right","hint":"Far north-east corner"},{"label":"D","position":"middle-left","hint":"West aisle, directly above Farmers'' Tea Lounge"},{"label":"E","position":"center","hint":"Middle of the hall above Central Produce Atrium"},{"label":"F","position":"middle-right","hint":"East aisle, opposite Zone D"},{"label":"G","position":"bottom-right","hint":"To the right of Badge Check-In"}]}'::jsonb),
('f1200000-0000-4000-8000-000000000130'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Agronomist: Dilnoza, I looked closely at the harvest trial data from your greenhouse tomato rows, and the fruit yield jumped fifteen percent after switching to subsurface drip lines.
Dilnoza: Yes, and what surprised me even more was how much weed growth dropped between the rows. Because water goes straight to the roots underground, the surface soil stays dry, so weeds never get a chance to sprout in the aisles.
Agronomist: That saves both irrigation water and manual weeding labour every single week during peak growing season. Are you planning to expand the system to your sweet pepper tunnels next spring?
Dilnoza: Definitely—we''re ordering the extra tubing and pressure regulators this month before winter prices rise.

Extract 2
Investor: I really like your solar-powered cold-storage unit for small orchards, Aziz, but the battery pack looks quite expensive for small village cooperatives on tight budgets.
Aziz: That''s a fair point, and we heard the same feedback during regional field trials. Instead of using oversized lithium batteries to run the compressor all night, we freeze blocks of salt-water gel during sunny afternoon hours. Those frozen thermal packs keep the insulated chamber at four degrees Celsius until morning at less than half the battery cost.
Investor: Clever—using thermal storage instead of pure electricity makes the routine maintenance far simpler for rural technicians and local farm mechanics too.

Extract 3
Coordinator: Dr. Umarov, several visiting growers asked why our printed expo booklet didn''t list chemical pesticide brands this year. Are we banning those companies from the exhibition hall?
Dr. Umarov: Not banning them, no—we simply reserved the main Innovation Hall this season for biological pest-control exhibits, like beneficial insects and pheromone traps. Growers who still want conventional chemical advice can easily visit the licensed advisory desk in the outer courtyard.
Coordinator: Got it—I''ll make sure our floor stewards direct anyone asking straight out to the courtyard desk without any unnecessary confusion or delay.', NULL, 'Extract 1: What unexpected benefit did Dilnoza notice from subsurface drip irrigation?', '["Tomatoes ripened three weeks earlier.","Fewer weeds grew between the plant rows.","Greenhouse humidity rose significantly.","Fertilizer costs were cut in half."]'::jsonb, 'Fewer weeds grew between the plant rows.', 'Dilnoza says keeping the surface soil dry meant weeds never got a chance to sprout.', 'medium', 'ml-l-09-p5', 'Conversations on Sustainable Farming & Agritech Trials', NULL),
('f1200000-0000-4000-8000-000000000131'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Agronomist: Dilnoza, I looked closely at the harvest trial data from your greenhouse tomato rows, and the fruit yield jumped fifteen percent after switching to subsurface drip lines.
Dilnoza: Yes, and what surprised me even more was how much weed growth dropped between the rows. Because water goes straight to the roots underground, the surface soil stays dry, so weeds never get a chance to sprout in the aisles.
Agronomist: That saves both irrigation water and manual weeding labour every single week during peak growing season. Are you planning to expand the system to your sweet pepper tunnels next spring?
Dilnoza: Definitely—we''re ordering the extra tubing and pressure regulators this month before winter prices rise.

Extract 2
Investor: I really like your solar-powered cold-storage unit for small orchards, Aziz, but the battery pack looks quite expensive for small village cooperatives on tight budgets.
Aziz: That''s a fair point, and we heard the same feedback during regional field trials. Instead of using oversized lithium batteries to run the compressor all night, we freeze blocks of salt-water gel during sunny afternoon hours. Those frozen thermal packs keep the insulated chamber at four degrees Celsius until morning at less than half the battery cost.
Investor: Clever—using thermal storage instead of pure electricity makes the routine maintenance far simpler for rural technicians and local farm mechanics too.

Extract 3
Coordinator: Dr. Umarov, several visiting growers asked why our printed expo booklet didn''t list chemical pesticide brands this year. Are we banning those companies from the exhibition hall?
Dr. Umarov: Not banning them, no—we simply reserved the main Innovation Hall this season for biological pest-control exhibits, like beneficial insects and pheromone traps. Growers who still want conventional chemical advice can easily visit the licensed advisory desk in the outer courtyard.
Coordinator: Got it—I''ll make sure our floor stewards direct anyone asking straight out to the courtyard desk without any unnecessary confusion or delay.', NULL, 'Extract 1: Why is Dilnoza ordering extra tubing before winter?', '["To replace damaged tomato lines","To avoid higher seasonal prices later","To qualify for a government grant","To test a new greenhouse roof"]'::jsonb, 'To avoid higher seasonal prices later', 'She says they are ordering extra tubing for the pepper tunnels before winter prices rise.', 'medium', 'ml-l-09-p5', 'Conversations on Sustainable Farming & Agritech Trials', NULL),
('f1200000-0000-4000-8000-000000000132'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Agronomist: Dilnoza, I looked closely at the harvest trial data from your greenhouse tomato rows, and the fruit yield jumped fifteen percent after switching to subsurface drip lines.
Dilnoza: Yes, and what surprised me even more was how much weed growth dropped between the rows. Because water goes straight to the roots underground, the surface soil stays dry, so weeds never get a chance to sprout in the aisles.
Agronomist: That saves both irrigation water and manual weeding labour every single week during peak growing season. Are you planning to expand the system to your sweet pepper tunnels next spring?
Dilnoza: Definitely—we''re ordering the extra tubing and pressure regulators this month before winter prices rise.

Extract 2
Investor: I really like your solar-powered cold-storage unit for small orchards, Aziz, but the battery pack looks quite expensive for small village cooperatives on tight budgets.
Aziz: That''s a fair point, and we heard the same feedback during regional field trials. Instead of using oversized lithium batteries to run the compressor all night, we freeze blocks of salt-water gel during sunny afternoon hours. Those frozen thermal packs keep the insulated chamber at four degrees Celsius until morning at less than half the battery cost.
Investor: Clever—using thermal storage instead of pure electricity makes the routine maintenance far simpler for rural technicians and local farm mechanics too.

Extract 3
Coordinator: Dr. Umarov, several visiting growers asked why our printed expo booklet didn''t list chemical pesticide brands this year. Are we banning those companies from the exhibition hall?
Dr. Umarov: Not banning them, no—we simply reserved the main Innovation Hall this season for biological pest-control exhibits, like beneficial insects and pheromone traps. Growers who still want conventional chemical advice can easily visit the licensed advisory desk in the outer courtyard.
Coordinator: Got it—I''ll make sure our floor stewards direct anyone asking straight out to the courtyard desk without any unnecessary confusion or delay.', NULL, 'Extract 2: How does Aziz keep his cold-storage unit cool overnight without huge batteries?', '["By connecting the unit to a diesel generator","By burying the storage chamber underground","By freezing salt-water gel blocks during the day","By opening rooftop vents after sunset"]'::jsonb, 'By freezing salt-water gel blocks during the day', 'Aziz freezes blocks of salt-water gel during sunny afternoon hours to keep the chamber at 4°C overnight.', 'medium', 'ml-l-09-p5', 'Conversations on Sustainable Farming & Agritech Trials', NULL),
('f1200000-0000-4000-8000-000000000133'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Agronomist: Dilnoza, I looked closely at the harvest trial data from your greenhouse tomato rows, and the fruit yield jumped fifteen percent after switching to subsurface drip lines.
Dilnoza: Yes, and what surprised me even more was how much weed growth dropped between the rows. Because water goes straight to the roots underground, the surface soil stays dry, so weeds never get a chance to sprout in the aisles.
Agronomist: That saves both irrigation water and manual weeding labour every single week during peak growing season. Are you planning to expand the system to your sweet pepper tunnels next spring?
Dilnoza: Definitely—we''re ordering the extra tubing and pressure regulators this month before winter prices rise.

Extract 2
Investor: I really like your solar-powered cold-storage unit for small orchards, Aziz, but the battery pack looks quite expensive for small village cooperatives on tight budgets.
Aziz: That''s a fair point, and we heard the same feedback during regional field trials. Instead of using oversized lithium batteries to run the compressor all night, we freeze blocks of salt-water gel during sunny afternoon hours. Those frozen thermal packs keep the insulated chamber at four degrees Celsius until morning at less than half the battery cost.
Investor: Clever—using thermal storage instead of pure electricity makes the routine maintenance far simpler for rural technicians and local farm mechanics too.

Extract 3
Coordinator: Dr. Umarov, several visiting growers asked why our printed expo booklet didn''t list chemical pesticide brands this year. Are we banning those companies from the exhibition hall?
Dr. Umarov: Not banning them, no—we simply reserved the main Innovation Hall this season for biological pest-control exhibits, like beneficial insects and pheromone traps. Growers who still want conventional chemical advice can easily visit the licensed advisory desk in the outer courtyard.
Coordinator: Got it—I''ll make sure our floor stewards direct anyone asking straight out to the courtyard desk without any unnecessary confusion or delay.', NULL, 'Extract 2: What extra advantage does the investor see in Aziz''s design?', '["It can fit onto the back of a pickup truck.","Rural technicians can maintain it more easily.","It generates surplus electricity for nearby homes.","It works even during weeks of cloudy weather."]'::jsonb, 'Rural technicians can maintain it more easily.', 'The investor notes that thermal storage makes maintenance far simpler for rural technicians.', 'medium', 'ml-l-09-p5', 'Conversations on Sustainable Farming & Agritech Trials', NULL),
('f1200000-0000-4000-8000-000000000134'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Agronomist: Dilnoza, I looked closely at the harvest trial data from your greenhouse tomato rows, and the fruit yield jumped fifteen percent after switching to subsurface drip lines.
Dilnoza: Yes, and what surprised me even more was how much weed growth dropped between the rows. Because water goes straight to the roots underground, the surface soil stays dry, so weeds never get a chance to sprout in the aisles.
Agronomist: That saves both irrigation water and manual weeding labour every single week during peak growing season. Are you planning to expand the system to your sweet pepper tunnels next spring?
Dilnoza: Definitely—we''re ordering the extra tubing and pressure regulators this month before winter prices rise.

Extract 2
Investor: I really like your solar-powered cold-storage unit for small orchards, Aziz, but the battery pack looks quite expensive for small village cooperatives on tight budgets.
Aziz: That''s a fair point, and we heard the same feedback during regional field trials. Instead of using oversized lithium batteries to run the compressor all night, we freeze blocks of salt-water gel during sunny afternoon hours. Those frozen thermal packs keep the insulated chamber at four degrees Celsius until morning at less than half the battery cost.
Investor: Clever—using thermal storage instead of pure electricity makes the routine maintenance far simpler for rural technicians and local farm mechanics too.

Extract 3
Coordinator: Dr. Umarov, several visiting growers asked why our printed expo booklet didn''t list chemical pesticide brands this year. Are we banning those companies from the exhibition hall?
Dr. Umarov: Not banning them, no—we simply reserved the main Innovation Hall this season for biological pest-control exhibits, like beneficial insects and pheromone traps. Growers who still want conventional chemical advice can easily visit the licensed advisory desk in the outer courtyard.
Coordinator: Got it—I''ll make sure our floor stewards direct anyone asking straight out to the courtyard desk without any unnecessary confusion or delay.', NULL, 'Extract 3: Why are chemical pesticide brands absent from the main Innovation Hall?', '["Chemical companies declined to attend the expo.","The main hall is dedicated to biological pest-control methods.","New regulations prohibited all pesticide advertising.","There was not enough floor space indoors."]'::jsonb, 'The main hall is dedicated to biological pest-control methods.', 'Dr. Umarov explains the main Innovation Hall is reserved for biological pest-control exhibits.', 'medium', 'ml-l-09-p5', 'Conversations on Sustainable Farming & Agritech Trials', NULL),
('f1200000-0000-4000-8000-000000000135'::uuid, 'multilevel', 'listening', 5, 'mcq', 'Extract 1
Agronomist: Dilnoza, I looked closely at the harvest trial data from your greenhouse tomato rows, and the fruit yield jumped fifteen percent after switching to subsurface drip lines.
Dilnoza: Yes, and what surprised me even more was how much weed growth dropped between the rows. Because water goes straight to the roots underground, the surface soil stays dry, so weeds never get a chance to sprout in the aisles.
Agronomist: That saves both irrigation water and manual weeding labour every single week during peak growing season. Are you planning to expand the system to your sweet pepper tunnels next spring?
Dilnoza: Definitely—we''re ordering the extra tubing and pressure regulators this month before winter prices rise.

Extract 2
Investor: I really like your solar-powered cold-storage unit for small orchards, Aziz, but the battery pack looks quite expensive for small village cooperatives on tight budgets.
Aziz: That''s a fair point, and we heard the same feedback during regional field trials. Instead of using oversized lithium batteries to run the compressor all night, we freeze blocks of salt-water gel during sunny afternoon hours. Those frozen thermal packs keep the insulated chamber at four degrees Celsius until morning at less than half the battery cost.
Investor: Clever—using thermal storage instead of pure electricity makes the routine maintenance far simpler for rural technicians and local farm mechanics too.

Extract 3
Coordinator: Dr. Umarov, several visiting growers asked why our printed expo booklet didn''t list chemical pesticide brands this year. Are we banning those companies from the exhibition hall?
Dr. Umarov: Not banning them, no—we simply reserved the main Innovation Hall this season for biological pest-control exhibits, like beneficial insects and pheromone traps. Growers who still want conventional chemical advice can easily visit the licensed advisory desk in the outer courtyard.
Coordinator: Got it—I''ll make sure our floor stewards direct anyone asking straight out to the courtyard desk without any unnecessary confusion or delay.', NULL, 'Extract 3: Where can farmers still get conventional chemical advice at the expo?', '["At the licensed advisory desk in the courtyard","Inside the Farmers'' Tea Lounge","On the Innovation Pitch Stage","In the expo printed booklet"]'::jsonb, 'At the licensed advisory desk in the courtyard', 'Growers seeking conventional chemical advice can visit the licensed advisory desk in the outer courtyard.', 'medium', 'ml-l-09-p5', 'Conversations on Sustainable Farming & Agritech Trials', NULL),
('f1200000-0000-4000-8000-000000000136'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, and thank you for attending today''s keynote lecture at the Innovation Hall. As global temperatures rise and river flows become less predictable, agriculture faces a defining challenge: producing more nutritious food while using dramatically less freshwater. Fortunately, a wave of practical engineering known as precision agriculture is transforming how farmers manage every drop of water and every kilogram of fertilizer.

For centuries, irrigation operated largely by guesswork and fixed calendars. Farmers flooded entire fields on set days of the week, regardless of whether the soil beneath was already saturated or parched. Much of that water evaporated under intense midday sun or drained deep below the root zone, carrying expensive nutrients into nearby streams and leaving patches of salt behind on the surface.

Precision agriculture replaces blanket schedules with targeted measurement. Modern systems begin with small capacitive probes buried at multiple depths inside the root zone. Rather than guessing when crops are thirsty, these sensors transmit real-time moisture readings to a farmer''s smartphone, triggering drip valves only when soil tension crosses a precise threshold. Combined with weather forecasts that pause watering ahead of approaching rainstorms, farms routinely cut water consumption by thirty to forty percent without sacrificing harvest weight.

Aerial imaging adds a second layer of insight. Lightweight multispectral cameras mounted on small drones—or aboard orbiting satellites—measure how strongly plant leaves reflect near-infrared light. Healthy crops with vigorous photosynthesis reflect infrared wavelengths brightly, whereas stressed plants suffering from clogged drip emitters or early fungal infections appear noticeably dimmer days before any wilting becomes visible to the human eye. Armed with these maps, a grower can walk straight to a single malfunctioning row instead of spraying chemicals across an entire valley.

Equally promising is the revival of covered and vertical farming for high-value leafy greens. Inside climate-controlled halls, plants grow in stacked trays bathed in tailored LED light while misting nozzles spray nutrient-rich water directly onto suspended roots. Because moisture cannot escape into open air, indoor farms capture condensation from the atmosphere and recirculate up to ninety-five percent of their water—allowing fresh herbs and salads to flourish in arid regions or even on former industrial warehouses.

Yet technology alone never guarantees success. The most transformative innovations are those co-designed with local growers, built from durable components that withstand dust and heat, and supported by fair, transparent pricing. When engineering meets practical field experience, sustainable farming becomes both ecologically sound and economically rewarding.', NULL, 'Traditional flood irrigation often caused excess water to evaporate or leave ______ on the soil surface. (ONE WORD ONLY)', NULL, 'salt', 'The lecture notes that flood irrigation left ''patches of salt behind on the surface.''', 'hard', 'ml-l-09-p6', 'Lecture: Precision Agriculture and Climate-Resilient Water Management', NULL),
('f1200000-0000-4000-8000-000000000137'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, and thank you for attending today''s keynote lecture at the Innovation Hall. As global temperatures rise and river flows become less predictable, agriculture faces a defining challenge: producing more nutritious food while using dramatically less freshwater. Fortunately, a wave of practical engineering known as precision agriculture is transforming how farmers manage every drop of water and every kilogram of fertilizer.

For centuries, irrigation operated largely by guesswork and fixed calendars. Farmers flooded entire fields on set days of the week, regardless of whether the soil beneath was already saturated or parched. Much of that water evaporated under intense midday sun or drained deep below the root zone, carrying expensive nutrients into nearby streams and leaving patches of salt behind on the surface.

Precision agriculture replaces blanket schedules with targeted measurement. Modern systems begin with small capacitive probes buried at multiple depths inside the root zone. Rather than guessing when crops are thirsty, these sensors transmit real-time moisture readings to a farmer''s smartphone, triggering drip valves only when soil tension crosses a precise threshold. Combined with weather forecasts that pause watering ahead of approaching rainstorms, farms routinely cut water consumption by thirty to forty percent without sacrificing harvest weight.

Aerial imaging adds a second layer of insight. Lightweight multispectral cameras mounted on small drones—or aboard orbiting satellites—measure how strongly plant leaves reflect near-infrared light. Healthy crops with vigorous photosynthesis reflect infrared wavelengths brightly, whereas stressed plants suffering from clogged drip emitters or early fungal infections appear noticeably dimmer days before any wilting becomes visible to the human eye. Armed with these maps, a grower can walk straight to a single malfunctioning row instead of spraying chemicals across an entire valley.

Equally promising is the revival of covered and vertical farming for high-value leafy greens. Inside climate-controlled halls, plants grow in stacked trays bathed in tailored LED light while misting nozzles spray nutrient-rich water directly onto suspended roots. Because moisture cannot escape into open air, indoor farms capture condensation from the atmosphere and recirculate up to ninety-five percent of their water—allowing fresh herbs and salads to flourish in arid regions or even on former industrial warehouses.

Yet technology alone never guarantees success. The most transformative innovations are those co-designed with local growers, built from durable components that withstand dust and heat, and supported by fair, transparent pricing. When engineering meets practical field experience, sustainable farming becomes both ecologically sound and economically rewarding.', NULL, 'Buried capacitive ______ measure soil moisture at different depths in the root zone. (ONE WORD ONLY)', NULL, 'probes', 'Modern systems use ''small capacitive probes buried at multiple depths inside the root zone.''', 'hard', 'ml-l-09-p6', 'Lecture: Precision Agriculture and Climate-Resilient Water Management', NULL),
('f1200000-0000-4000-8000-000000000138'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, and thank you for attending today''s keynote lecture at the Innovation Hall. As global temperatures rise and river flows become less predictable, agriculture faces a defining challenge: producing more nutritious food while using dramatically less freshwater. Fortunately, a wave of practical engineering known as precision agriculture is transforming how farmers manage every drop of water and every kilogram of fertilizer.

For centuries, irrigation operated largely by guesswork and fixed calendars. Farmers flooded entire fields on set days of the week, regardless of whether the soil beneath was already saturated or parched. Much of that water evaporated under intense midday sun or drained deep below the root zone, carrying expensive nutrients into nearby streams and leaving patches of salt behind on the surface.

Precision agriculture replaces blanket schedules with targeted measurement. Modern systems begin with small capacitive probes buried at multiple depths inside the root zone. Rather than guessing when crops are thirsty, these sensors transmit real-time moisture readings to a farmer''s smartphone, triggering drip valves only when soil tension crosses a precise threshold. Combined with weather forecasts that pause watering ahead of approaching rainstorms, farms routinely cut water consumption by thirty to forty percent without sacrificing harvest weight.

Aerial imaging adds a second layer of insight. Lightweight multispectral cameras mounted on small drones—or aboard orbiting satellites—measure how strongly plant leaves reflect near-infrared light. Healthy crops with vigorous photosynthesis reflect infrared wavelengths brightly, whereas stressed plants suffering from clogged drip emitters or early fungal infections appear noticeably dimmer days before any wilting becomes visible to the human eye. Armed with these maps, a grower can walk straight to a single malfunctioning row instead of spraying chemicals across an entire valley.

Equally promising is the revival of covered and vertical farming for high-value leafy greens. Inside climate-controlled halls, plants grow in stacked trays bathed in tailored LED light while misting nozzles spray nutrient-rich water directly onto suspended roots. Because moisture cannot escape into open air, indoor farms capture condensation from the atmosphere and recirculate up to ninety-five percent of their water—allowing fresh herbs and salads to flourish in arid regions or even on former industrial warehouses.

Yet technology alone never guarantees success. The most transformative innovations are those co-designed with local growers, built from durable components that withstand dust and heat, and supported by fair, transparent pricing. When engineering meets practical field experience, sustainable farming becomes both ecologically sound and economically rewarding.', NULL, 'Smart controllers can pause irrigation automatically when ______ are predicted. (ONE WORD ONLY)', NULL, 'rainstorms', 'Weather forecasts ''pause watering ahead of approaching rainstorms.''', 'hard', 'ml-l-09-p6', 'Lecture: Precision Agriculture and Climate-Resilient Water Management', NULL),
('f1200000-0000-4000-8000-000000000139'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, and thank you for attending today''s keynote lecture at the Innovation Hall. As global temperatures rise and river flows become less predictable, agriculture faces a defining challenge: producing more nutritious food while using dramatically less freshwater. Fortunately, a wave of practical engineering known as precision agriculture is transforming how farmers manage every drop of water and every kilogram of fertilizer.

For centuries, irrigation operated largely by guesswork and fixed calendars. Farmers flooded entire fields on set days of the week, regardless of whether the soil beneath was already saturated or parched. Much of that water evaporated under intense midday sun or drained deep below the root zone, carrying expensive nutrients into nearby streams and leaving patches of salt behind on the surface.

Precision agriculture replaces blanket schedules with targeted measurement. Modern systems begin with small capacitive probes buried at multiple depths inside the root zone. Rather than guessing when crops are thirsty, these sensors transmit real-time moisture readings to a farmer''s smartphone, triggering drip valves only when soil tension crosses a precise threshold. Combined with weather forecasts that pause watering ahead of approaching rainstorms, farms routinely cut water consumption by thirty to forty percent without sacrificing harvest weight.

Aerial imaging adds a second layer of insight. Lightweight multispectral cameras mounted on small drones—or aboard orbiting satellites—measure how strongly plant leaves reflect near-infrared light. Healthy crops with vigorous photosynthesis reflect infrared wavelengths brightly, whereas stressed plants suffering from clogged drip emitters or early fungal infections appear noticeably dimmer days before any wilting becomes visible to the human eye. Armed with these maps, a grower can walk straight to a single malfunctioning row instead of spraying chemicals across an entire valley.

Equally promising is the revival of covered and vertical farming for high-value leafy greens. Inside climate-controlled halls, plants grow in stacked trays bathed in tailored LED light while misting nozzles spray nutrient-rich water directly onto suspended roots. Because moisture cannot escape into open air, indoor farms capture condensation from the atmosphere and recirculate up to ninety-five percent of their water—allowing fresh herbs and salads to flourish in arid regions or even on former industrial warehouses.

Yet technology alone never guarantees success. The most transformative innovations are those co-designed with local growers, built from durable components that withstand dust and heat, and supported by fair, transparent pricing. When engineering meets practical field experience, sustainable farming becomes both ecologically sound and economically rewarding.', NULL, 'Multispectral cameras detect plant stress days before ______ becomes visible to farmers. (ONE WORD ONLY)', NULL, 'wilting', 'Stressed plants appear dimmer ''days before any wilting becomes visible to the human eye.''', 'hard', 'ml-l-09-p6', 'Lecture: Precision Agriculture and Climate-Resilient Water Management', NULL),
('f1200000-0000-4000-8000-00000000013a'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, and thank you for attending today''s keynote lecture at the Innovation Hall. As global temperatures rise and river flows become less predictable, agriculture faces a defining challenge: producing more nutritious food while using dramatically less freshwater. Fortunately, a wave of practical engineering known as precision agriculture is transforming how farmers manage every drop of water and every kilogram of fertilizer.

For centuries, irrigation operated largely by guesswork and fixed calendars. Farmers flooded entire fields on set days of the week, regardless of whether the soil beneath was already saturated or parched. Much of that water evaporated under intense midday sun or drained deep below the root zone, carrying expensive nutrients into nearby streams and leaving patches of salt behind on the surface.

Precision agriculture replaces blanket schedules with targeted measurement. Modern systems begin with small capacitive probes buried at multiple depths inside the root zone. Rather than guessing when crops are thirsty, these sensors transmit real-time moisture readings to a farmer''s smartphone, triggering drip valves only when soil tension crosses a precise threshold. Combined with weather forecasts that pause watering ahead of approaching rainstorms, farms routinely cut water consumption by thirty to forty percent without sacrificing harvest weight.

Aerial imaging adds a second layer of insight. Lightweight multispectral cameras mounted on small drones—or aboard orbiting satellites—measure how strongly plant leaves reflect near-infrared light. Healthy crops with vigorous photosynthesis reflect infrared wavelengths brightly, whereas stressed plants suffering from clogged drip emitters or early fungal infections appear noticeably dimmer days before any wilting becomes visible to the human eye. Armed with these maps, a grower can walk straight to a single malfunctioning row instead of spraying chemicals across an entire valley.

Equally promising is the revival of covered and vertical farming for high-value leafy greens. Inside climate-controlled halls, plants grow in stacked trays bathed in tailored LED light while misting nozzles spray nutrient-rich water directly onto suspended roots. Because moisture cannot escape into open air, indoor farms capture condensation from the atmosphere and recirculate up to ninety-five percent of their water—allowing fresh herbs and salads to flourish in arid regions or even on former industrial warehouses.

Yet technology alone never guarantees success. The most transformative innovations are those co-designed with local growers, built from durable components that withstand dust and heat, and supported by fair, transparent pricing. When engineering meets practical field experience, sustainable farming becomes both ecologically sound and economically rewarding.', NULL, 'Indoor vertical farms capture ______ from the air to recycle nearly all their water. (ONE WORD ONLY)', NULL, 'condensation', 'Indoor farms ''capture condensation from the atmosphere and recirculate up to ninety-five percent of their water.''', 'hard', 'ml-l-09-p6', 'Lecture: Precision Agriculture and Climate-Resilient Water Management', NULL),
('f1200000-0000-4000-8000-00000000013b'::uuid, 'multilevel', 'listening', 6, 'gap_fill', 'Good afternoon, and thank you for attending today''s keynote lecture at the Innovation Hall. As global temperatures rise and river flows become less predictable, agriculture faces a defining challenge: producing more nutritious food while using dramatically less freshwater. Fortunately, a wave of practical engineering known as precision agriculture is transforming how farmers manage every drop of water and every kilogram of fertilizer.

For centuries, irrigation operated largely by guesswork and fixed calendars. Farmers flooded entire fields on set days of the week, regardless of whether the soil beneath was already saturated or parched. Much of that water evaporated under intense midday sun or drained deep below the root zone, carrying expensive nutrients into nearby streams and leaving patches of salt behind on the surface.

Precision agriculture replaces blanket schedules with targeted measurement. Modern systems begin with small capacitive probes buried at multiple depths inside the root zone. Rather than guessing when crops are thirsty, these sensors transmit real-time moisture readings to a farmer''s smartphone, triggering drip valves only when soil tension crosses a precise threshold. Combined with weather forecasts that pause watering ahead of approaching rainstorms, farms routinely cut water consumption by thirty to forty percent without sacrificing harvest weight.

Aerial imaging adds a second layer of insight. Lightweight multispectral cameras mounted on small drones—or aboard orbiting satellites—measure how strongly plant leaves reflect near-infrared light. Healthy crops with vigorous photosynthesis reflect infrared wavelengths brightly, whereas stressed plants suffering from clogged drip emitters or early fungal infections appear noticeably dimmer days before any wilting becomes visible to the human eye. Armed with these maps, a grower can walk straight to a single malfunctioning row instead of spraying chemicals across an entire valley.

Equally promising is the revival of covered and vertical farming for high-value leafy greens. Inside climate-controlled halls, plants grow in stacked trays bathed in tailored LED light while misting nozzles spray nutrient-rich water directly onto suspended roots. Because moisture cannot escape into open air, indoor farms capture condensation from the atmosphere and recirculate up to ninety-five percent of their water—allowing fresh herbs and salads to flourish in arid regions or even on former industrial warehouses.

Yet technology alone never guarantees success. The most transformative innovations are those co-designed with local growers, built from durable components that withstand dust and heat, and supported by fair, transparent pricing. When engineering meets practical field experience, sustainable farming becomes both ecologically sound and economically rewarding.', NULL, 'Lasting agricultural tools must use ______ parts capable of handling dust and heat. (ONE WORD ONLY)', NULL, 'durable', 'The speaker emphasizes ''durable components that withstand dust and heat.''', 'hard', 'ml-l-09-p6', 'Lecture: Precision Agriculture and Climate-Resilient Water Management', NULL)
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
