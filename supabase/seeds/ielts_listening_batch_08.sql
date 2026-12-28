-- IELTS Academic Listening Batch 8 (40 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title
) VALUES
('e1200000-0000-4000-8000-000000000119'::uuid, 'ielts', 'listening', 1, 'gap_fill', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'Pool length at Harbourside Leisure Centre: ________ metres', NULL, 'twenty-five', 'The advisor mentions ''the gym and the twenty-five-metre pool from six thirty in the morning''.', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-00000000011a'::uuid, 'ielts', 'listening', 1, 'mcq', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'When are off-peak members NOT allowed to use the facilities?', '["Weekday mornings","Weekday early afternoons","Saturdays","Sundays"]'::jsonb, 'Saturdays', 'Samira states: ''Saturdays are peak-only, I''m afraid.''', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-00000000011b'::uuid, 'ielts', 'listening', 1, 'gap_fill', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'Off-peak monthly membership fee: £________', NULL, 'thirty-nine', 'The advisor confirms: ''whereas the off-peak plan is thirty-nine pounds per month.''', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-00000000011c'::uuid, 'ielts', 'listening', 1, 'gap_fill', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'One-off joining fee (includes induction): £________', NULL, 'twenty-five', 'Samira explains: ''There is also a one-off joining fee of twenty-five pounds, which covers your induction session''.', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-00000000011d'::uuid, 'ielts', 'listening', 1, 'mcq', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'Which class requires an additional £6 payment per session?', '["Aqua aerobics","Circuit training","Specialist pilates","Spin cycling"]'::jsonb, 'Specialist pilates', 'The advisor says: ''Specialist pilates classes cost an extra six pounds per session.''', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-00000000011e'::uuid, 'ielts', 'listening', 1, 'gap_fill', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'Caller''s surname: Owen ________', NULL, 'Gallagher', 'The caller gives and spells his surname: ''Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.''', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-00000000011f'::uuid, 'ielts', 'listening', 1, 'gap_fill', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'Caller''s address: Flat 4, 17 ________ Grove', NULL, 'Chestnut', 'Owen provides his address: ''Flat four, seventeen Chestnut Grove.''', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-000000000120'::uuid, 'ielts', 'listening', 1, 'gap_fill', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'Contact telephone number: ________', NULL, '07700 900412', 'Owen states his phone number: ''Yes, it''s 07700 900412.''', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-000000000121'::uuid, 'ielts', 'listening', 1, 'gap_fill', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'Booked induction appointment: ________ at 10:30', NULL, 'Thursday', 'Owen selects the slot: ''Thursday at ten thirty works well.''', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-000000000122'::uuid, 'ielts', 'listening', 1, 'mcq', 'Advisor: Good afternoon, Harbourside Leisure Centre, Samira speaking. How can I help you?
Caller: Hello, Samira. I''ve just moved into the neighbourhood and I''d like to ask about your gym and swimming pool memberships.
Advisor: Welcome to the area! We have a few different plans depending on when you want to use the facilities. Are you looking for full-time access, or would off-peak hours work for you?
Caller: I work from home most days, so off-peak would actually suit me fine. What are the off-peak hours?
Advisor: Off-peak members can use the gym and the twenty-five-metre pool from six thirty in the morning until four in the afternoon on weekdays, plus all day on Sundays. Saturdays are peak-only, I''m afraid.
Caller: That''s plenty of time for me. How much is the off-peak monthly fee?
Advisor: Normally our all-access plan is fifty-two pounds a month, whereas the off-peak plan is thirty-nine pounds per month. There is also a one-off joining fee of twenty-five pounds, which covers your induction session with a fitness instructor.
Caller: Does the membership include group classes like yoga or spin?
Advisor: Good question. Aqua aerobics and circuit training are included in the off-peak plan, as long as the class starts before four p.m. Specialist pilates classes cost an extra six pounds per session.
Caller: Okay, that''s clear. Could I book a tour and induction before signing up?
Advisor: Of course. Let me take your details. What''s your name, please?
Caller: It''s Owen Gallagher. That''s G-A-L-L-A-G-H-E-R.
Advisor: Thank you, Owen. And what''s your street address for our postcode check?
Caller: Flat four, seventeen Chestnut Grove.
Advisor: Great. And a contact phone number?
Caller: Yes, it''s 07700 900412.
Advisor: Lovely. We have an induction slot open this Thursday at ten thirty, or Friday at two fifteen. Which do you prefer?
Caller: Thursday at ten thirty works well. What should I bring with me?
Advisor: Just clean trainers, a padlock for the changing-room lockers—or you can buy one at reception for four pounds—and a towel. Oh, and if you''re using the pool, remember that swimming caps are compulsory in the lap lanes.
Caller: Got it—trainers, padlock, towel, and a swimming cap. Thanks for your help, Samira!', NULL, 'What is compulsory for swimmers using the lap lanes?', '["Goggles","Swimming caps","Flip-flops","Nose clips"]'::jsonb, 'Swimming caps', 'Samira reminds him: ''remember that swimming caps are compulsory in the lap lanes.''', 'easy', 'ielts-l-08-p1', 'Fitness and Swimming Pool Membership Inquiry'),
('e1200000-0000-4000-8000-000000000123'::uuid, 'ielts', 'listening', 2, 'gap_fill', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'The Meadowbrook Seed Bank was founded in ________.', NULL, '1998', 'Dr Cho states: ''Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections''.', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-000000000124'::uuid, 'ielts', 'listening', 2, 'mcq', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'How does Meadowbrook differ from commercial agricultural seed banks?', '["It only stores seeds from tropical rainforests","It focuses on native wildflowers, herbs, and endangered trees","It sells hybrid wheat and maize to local farmers","It freezes seeds without drying them first"]'::jsonb, 'It focuses on native wildflowers, herbs, and endangered trees', 'Dr Cho explains: ''Unlike commercial agricultural banks that focus on staple crops... our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.''', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-000000000125'::uuid, 'ielts', 'listening', 2, 'gap_fill', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'Seeds are dehydrated at ________ percent relative humidity before freezing.', NULL, 'fifteen', 'The speaker says: ''Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells''.', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-000000000126'::uuid, 'ielts', 'listening', 2, 'mcq', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'Why are seeds X-rayed during processing?', '["To sterilise the outer seed coat","To measure moisture content accurately","To check that embryos are intact","To separate seeds by weight"]'::jsonb, 'To check that embryos are intact', 'Dr Cho states that seeds are ''X-rayed to check that embryos are intact''.', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-000000000127'::uuid, 'ielts', 'listening', 2, 'gap_fill', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'Temperature inside the underground cold vaults: minus ________ degrees Celsius', NULL, 'twenty', 'The transcript notes: ''entering our underground cold vaults at minus twenty degrees Celsius.''', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-000000000128'::uuid, 'ielts', 'listening', 2, 'matching', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'Match Gallery One (''The Cryogenic Vault'') to its main feature.', '["Observation window into the working freezer store","Wind-tunnel models of spinning and parachute seeds","Archaeological barley and medicinal plant touchscreens","Drone footage of rewilded quarries","Live germination lab demonstration"]'::jsonb, 'Observation window into the working freezer store', 'Dr Cho explains: ''Gallery One... Here you can peer through a triple-glazed observation window directly into our working freezer store''.', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-000000000129'::uuid, 'ielts', 'listening', 2, 'matching', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'Match Gallery Two (''Seeds in Motion'') to its main feature.', '["Observation window into the working freezer store","Wind-tunnel models of spinning and parachute seeds","Archaeological barley and medicinal plant touchscreens","Drone footage of rewilded quarries","Live germination lab demonstration"]'::jsonb, 'Wind-tunnel models of spinning and parachute seeds', 'The speaker notes: ''Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models... parachute-seed launcher''.', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-00000000012a'::uuid, 'ielts', 'listening', 2, 'matching', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'Match Gallery Three (''Ancient Grains and Remedies'') to its main feature.', '["Observation window into the working freezer store","Wind-tunnel models of spinning and parachute seeds","Archaeological barley and medicinal plant touchscreens","Drone footage of rewilded quarries","Live germination lab demonstration"]'::jsonb, 'Archaeological barley and medicinal plant touchscreens', 'Dr Cho states: ''Gallery Three... displays three-thousand-year-old barley seeds... alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.''', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-00000000012b'::uuid, 'ielts', 'listening', 2, 'matching', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'Match Gallery Four (''Restoration in Action'') to its main feature.', '["Observation window into the working freezer store","Wind-tunnel models of spinning and parachute seeds","Archaeological barley and medicinal plant touchscreens","Drone footage of rewilded quarries","Live germination lab demonstration"]'::jsonb, 'Drone footage of rewilded quarries', 'The speaker says: ''Gallery Four... You can see before-and-after drone footage of disused quarries transformed into orchid meadows''.', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-00000000012c'::uuid, 'ielts', 'listening', 2, 'gap_fill', 'Hello and welcome to the Meadowbrook Botanical Seed Bank. I''m Dr Clara Cho, lead curator of our new public exhibition, "Vaults of Biodiversity." Before you explore the galleries at your own pace, let me explain what this facility does and highlight the main exhibits.

Founded in 1998, the Meadowbrook Seed Bank currently safeguards over forty-five thousand wild plant collections from temperate grasslands and coastal wetlands. Unlike commercial agricultural banks that focus on staple crops like wheat or maize, our mission is preserving native wildflowers, rare medicinal herbs, and endangered tree species.

When field botanists bring in freshly harvested seed pods, the first step happens in the drying room. Seeds must be gently dehydrated at fifteen percent relative humidity so ice crystals won''t rupture their cells when frozen. Once dried, they are cleaned by air-column separators, X-rayed to check that embryos are intact, and sealed inside foil-lined glass jars before entering our underground cold vaults at minus twenty degrees Celsius.

Now, let''s look at the four exhibition galleries on your map. Gallery One, right behind the ticket desk, is called "The Cryogenic Vault." Here you can peer through a triple-glazed observation window directly into our working freezer store and watch automated retrieval arms select sample trays.

Gallery Two, "Seeds in Motion," features high-speed photography and wind-tunnel models showing how maple samaras spin like helicopter blades and how burdock burrs inspired hook-and-loop fasteners. Kids especially love testing the parachute-seed launcher there.

Moving clockwise, Gallery Three is "Ancient Grains and Remedies." It displays three-thousand-year-old barley seeds recovered from archaeological excavations alongside interactive touchscreens detailing how willow bark and foxglove contributed to modern medicines.

Finally, Gallery Four, "Restoration in Action," showcases local rewilding projects. You can see before-and-after drone footage of disused quarries transformed into orchid meadows using seed mixtures supplied by our bank.

One quick note before you head in: our live germination lab demonstration takes place on the hour in the glasshouse courtyard, and audio guides in five languages are available free from the information kiosk. Enjoy your visit!', NULL, 'Audio guides are available free in ________ languages at the information kiosk.', NULL, 'five', 'Dr Cho concludes: ''audio guides in five languages are available free from the information kiosk.''', 'medium', 'ielts-l-08-p2', 'Botanical Seed Bank Public Exhibition'),
('e1200000-0000-4000-8000-00000000012d'::uuid, 'ielts', 'listening', 3, 'gap_fill', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'Total number of speakers in the balanced test corpus: ________', NULL, 'four hundred', 'Maya states: ''We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers''.', 'medium', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-00000000012e'::uuid, 'ielts', 'listening', 3, 'gap_fill', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'Average word error rate for Glaswegian or West African English accents: ________ percent', NULL, 'nineteen', 'Theo reports: ''For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.''', 'hard', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-00000000012f'::uuid, 'ielts', 'listening', 3, 'mcq', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'According to Maya, what caused most of the recognition errors?', '["Poor microphone hardware in test recordings","Unfamiliarity with rare technical vocabulary","Mishearing everyday vowels and consonant clusters due to acoustic training data","Excessive background traffic noise in the corpus"]'::jsonb, 'Mishearing everyday vowels and consonant clusters due to acoustic training data', 'Maya explains: ''Mostly the acoustic training data... they were mishearing everyday vowels and consonant clusters''.', 'hard', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-000000000130'::uuid, 'ielts', 'listening', 3, 'gap_fill', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'In medical dictation tests, language models replaced regional idioms with common ________.', NULL, 'corporate phrases', 'Theo notes: ''the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases''.', 'hard', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-000000000131'::uuid, 'ielts', 'listening', 3, 'mcq', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'Why does Maya recommend fine-tuning open-weight models instead of training from scratch?', '["Open-weight models have zero licensing restrictions","Training from scratch requires enormous GPU clusters","Fine-tuning eliminates the need for any accent datasets","Open-weight models already support every regional dialect"]'::jsonb, 'Training from scratch requires enormous GPU clusters', 'Maya says fine-tuning is ''far more realistic than training a transformer from scratch, which requires enormous GPU clusters.''', 'hard', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-000000000132'::uuid, 'ielts', 'listening', 3, 'gap_fill', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'Example of a targeted accent dataset mentioned by Maya: Mozilla''s ________', NULL, 'Common Voice', 'Maya refers to ''targeted accent datasets—such as Mozilla''s Common Voice''.', 'medium', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-000000000133'::uuid, 'ielts', 'listening', 3, 'mcq', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'What parameters did Theo''s team vary during data augmentation?', '["Sentence length, punctuation, and spelling","Pitch, speaking rate, and background noise","Audio file format and compression bitrate","Speaker gender and microphone distance"]'::jsonb, 'Pitch, speaking rate, and background noise', 'Theo explains: ''By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third''.', 'hard', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-000000000134'::uuid, 'ielts', 'listening', 3, 'gap_fill', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'Professor Evans warns them to address ________ in their ethics paragraph.', NULL, 'speaker consent', 'The lecturer cautions: ''make sure your ethics paragraph addresses speaker consent.''', 'hard', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-000000000135'::uuid, 'ielts', 'listening', 3, 'matching', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'Who will add a subsection on dataset provenance and consent auditing?', '["Maya","Theo","Professor Evans","Both Maya and Theo"]'::jsonb, 'Maya', 'Maya responds: ''Good catch. We''ll add a subsection on dataset provenance and consent auditing.''', 'medium', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-000000000136'::uuid, 'ielts', 'listening', 3, 'matching', 'Lecturer: Right, Maya and Theo, thanks for sending over your draft evaluation of commercial speech-to-text APIs. Let''s unpack your findings on demographic bias before you finalise the methodology section.
Maya: Sure, Professor Evans. We tested three widely used automatic speech recognition engines against a balanced corpus of four hundred speakers—covering regional UK accents, second-language English speakers, and varied age groups.
Theo: What jumped out immediately was the word error rate gap. For standard southern British English, all three systems averaged around four percent errors. For speakers with Glaswegian or West African English accents, error rates jumped to nineteen percent on average.
Lecturer: That''s a stark disparity. Did you isolate whether the problem stems from acoustic modelling or the language model''s vocabulary assumptions?
Maya: Mostly the acoustic training data. When we inspected the error logs, the systems weren''t failing on rare technical terms—they were mishearing everyday vowels and consonant clusters, turning words like "film" into "fill" or dropping final consonants.
Theo: Though the language models didn''t help either! In one medical dictation test, the system repeatedly replaced unfamiliar regional idioms with statistically common corporate phrases, which completely distorted clinical notes.
Lecturer: Good observation. Now, in your discussion section, you propose two mitigation strategies. Which one do you think is more practical for smaller software teams?
Maya: Fine-tuning existing open-weight models using targeted accent datasets—such as Mozilla''s Common Voice—is far more realistic than training a transformer from scratch, which requires enormous GPU clusters.
Theo: Agreed, plus data augmentation helps. By artificially varying pitch, speaking rate, and background noise during fine-tuning, we cut the accent error gap by nearly a third in our pilot run—without collecting a single extra recording.
Lecturer: A one-third reduction just from augmentation is impressive. One caution, though: make sure your ethics paragraph addresses speaker consent. Crowd-sourced voice datasets sometimes lack clear documentation on whether contributors agreed to commercial testing.
Maya: Good catch. We''ll add a subsection on dataset provenance and consent auditing.
Theo: And I''ll re-run the statistical significance tests on the elderly speaker subset tonight so our confidence intervals are watertight.', NULL, 'Who will re-run statistical significance tests on the elderly speaker subset?', '["Maya","Theo","Professor Evans","Both Maya and Theo"]'::jsonb, 'Theo', 'Theo says: ''And I''ll re-run the statistical significance tests on the elderly speaker subset tonight''.', 'medium', 'ielts-l-08-p3', 'Computer Science Tutorial on Voice Recognition Bias'),
('e1200000-0000-4000-8000-000000000137'::uuid, 'ielts', 'listening', 4, 'gap_fill', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'Approximate number of described orchid species worldwide: over ________', NULL, 'twenty-eight thousand', 'The lecturer states: ''With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages''.', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids'),
('e1200000-0000-4000-8000-000000000138'::uuid, 'ielts', 'listening', 4, 'gap_fill', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'Darwin predicted a Madagascan moth with a thirty-centimetre ________.', NULL, 'proboscis', 'The speaker mentions Darwin ''famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis''.', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids'),
('e1200000-0000-4000-8000-000000000139'::uuid, 'ielts', 'listening', 4, 'gap_fill', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'Proportion of orchid species that offer no nectar reward: roughly ________', NULL, 'one-third', 'The lecturer explains: ''roughly one-third of all species offer no nectar reward whatsoever.''', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids'),
('e1200000-0000-4000-8000-00000000013a'::uuid, 'ielts', 'listening', 4, 'gap_fill', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'Sticky pollen packets attached to visiting insects are called ________.', NULL, 'pollinia', 'The speaker defines them: ''luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.''', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids'),
('e1200000-0000-4000-8000-00000000013b'::uuid, 'ielts', 'listening', 4, 'mcq', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'How do Ophrys bee orchids attract male solitary bees?', '["By producing unusually high volumes of sugary nectar","By emitting waxy compounds that mimic female mating pheromones","By vibrating their petals to imitate bee wingbeats","By providing shelter inside hollow stems overnight"]'::jsonb, 'By emitting waxy compounds that mimic female mating pheromones', 'The lecturer explains that Ophrys orchids ''produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees.''', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids'),
('e1200000-0000-4000-8000-00000000013c'::uuid, 'ielts', 'listening', 4, 'gap_fill', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'Male bees are tricked into attempting ________ with the orchid lip.', NULL, 'pseudocopulation', 'The transcript states: ''the flower tricks male bees into attempting pseudocopulation.''', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids'),
('e1200000-0000-4000-8000-00000000013d'::uuid, 'ielts', 'listening', 4, 'mcq', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'What is ''phenological mismatch'' as described in the lecture?', '["Two orchid species competing for the same soil nutrients","Pollinators emerging out of sync with orchid flowering times","Insects developing resistance to plant chemical scents","Orchids hybridising with unrelated wildflower species"]'::jsonb, 'Pollinators emerging out of sync with orchid flowering times', 'The lecturer defines phenological mismatch: ''if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out''.', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids'),
('e1200000-0000-4000-8000-00000000013e'::uuid, 'ielts', 'listening', 4, 'gap_fill', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'Conservationists are moving from single-species protection to ________ restoration.', NULL, 'network-based', 'The speaker notes: ''Conservationists are therefore shifting from single-species protection to network-based restoration.''', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids'),
('e1200000-0000-4000-8000-00000000013f'::uuid, 'ielts', 'listening', 4, 'gap_fill', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'Managers plant supporting ________ around reserves to sustain pollinators.', NULL, 'nectar flora', 'The lecturer explains that ''planting supporting nectar flora around orchid reserves'' ensures pollinators have reliable food.', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids'),
('e1200000-0000-4000-8000-000000000140'::uuid, 'ielts', 'listening', 4, 'mcq', 'Welcome to today''s evolutionary biology lecture. We''re exploring one of nature''s most intricate partnerships: the co-evolution of orchids and their animal pollinators.

With over twenty-eight thousand described species, the orchid family—Orchidaceae—is among the most diverse plant lineages on Earth. Charles Darwin himself devoted an entire book in 1862 to orchid fertilisation, famously predicting the existence of an unknown Madagascan moth with a thirty-centimetre proboscis simply by measuring the nectar spur of the star orchid, Angraecum sesquipedale. Forty years later, entomologists discovered that exact moth, validating co-evolutionary theory.

What makes orchids particularly fascinating is that roughly one-third of all species offer no nectar reward whatsoever. Instead, they rely on deception. Some species, known as food-deceptive orchids, mimic the bright colours and sweet scents of nectar-rich neighbours, luring naive bumblebees just long enough to attach sticky pollen packets—called pollinia—onto the insect''s thorax.

Even more extraordinary is sexual deception, perfected by European bee orchids of the genus Ophrys. These flowers produce a complex blend of cuticular hydrocarbons—waxy chemical compounds—that precisely mimic the mating pheromones of female solitary bees. Combined with a velvety, dark-patterned lip that resembles a female bee''s abdomen, the flower tricks male bees into attempting pseudocopulation. During this brief encounter, pollinia are glued to the male''s head or back, ready to be transferred to the next orchid he visits.

However, extreme specialisation carries a severe ecological risk. When a plant depends on a single pollinator species, any decline in that insect''s population—due to habitat fragmentation, pesticide drift, or climate-driven shifts in emergence timing—can trigger reproductive collapse for the orchid. Ecologists call this phenomenon phenological mismatch: if warmer springs cause bees to emerge two weeks before the orchids bloom, both partners lose out, though the orchid suffers far more acutely.

Conservationists are therefore shifting from single-species protection to network-based restoration. By mapping plant-pollinator interaction webs and planting supporting nectar flora around orchid reserves, land managers ensure that specialised pollinators have reliable food sources before and after the brief orchid flowering window.

In summary, orchid-pollinator co-evolution illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.', NULL, 'What is the main takeaway of the lecture''s conclusion?', '["Orchids will soon evolve to self-pollinate without insects","Hyper-specialised mutualisms are both remarkable and ecologically fragile","Artificial hand-pollination is the only way to save European orchids","Darwin''s original 1862 predictions have largely been disproven"]'::jsonb, 'Hyper-specialised mutualisms are both remarkable and ecologically fragile', 'The lecturer concludes that orchid co-evolution ''illustrates both the creative power of natural selection and the fragility of hyper-specialised mutualisms in a rapidly changing climate.''', 'hard', 'ielts-l-08-p4', 'Lecture on Pollinator Co-evolution with Orchids')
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
  passage_title = EXCLUDED.passage_title;
