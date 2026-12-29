-- Multilevel Reading Paper 4 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1100000-0000-4000-8000-00000000006a'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'In many sunny regions where firewood is scarce, solar cookers offer a practical and affordable alternative for preparing daily meals. The simplest model, known as a box cooker, uses angled [1]__________ lined with foil to direct sunlight onto a dark metal pot. Because dark surfaces absorb radiation efficiently, the pot warms up steadily inside a transparent glass or plastic cover that traps the [2]__________ inside.

Unlike open wood fires, solar ovens produce no indoor [3]__________, which dramatically reduces respiratory illnesses among people who spend hours near the stove. Families also save money and time because they no longer need to purchase charcoal or walk long distances to gather [4]__________ from local forests. On clear afternoons, a well-built parabolic cooker can boil water almost as quickly as a conventional gas burner.

However, solar cooking has clear limitations. Heavy [5]__________ or dust storms can block direct rays and slow down the cooking process, forcing households to keep a backup stove for rainy seasons. Even so, community workshops in rural [6]__________ across Central Asia and East Africa are teaching residents how to assemble durable cookers from locally available materials, turning abundant sunshine into a reliable kitchen resource.', NULL, 'Blank [1]: Complete the text using ONE WORD ONLY.', NULL, 'mirrors', 'Reflective ''mirrors'' or foil-lined panels direct sunlight onto the cooking pot; ''mirrors'' fits the plural verb ''direct'' and the optical description.', 'easy', 'ml-r-04-p1', 'Cooking with Sunlight', NULL),
('f1100000-0000-4000-8000-00000000006b'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'In many sunny regions where firewood is scarce, solar cookers offer a practical and affordable alternative for preparing daily meals. The simplest model, known as a box cooker, uses angled [1]__________ lined with foil to direct sunlight onto a dark metal pot. Because dark surfaces absorb radiation efficiently, the pot warms up steadily inside a transparent glass or plastic cover that traps the [2]__________ inside.

Unlike open wood fires, solar ovens produce no indoor [3]__________, which dramatically reduces respiratory illnesses among people who spend hours near the stove. Families also save money and time because they no longer need to purchase charcoal or walk long distances to gather [4]__________ from local forests. On clear afternoons, a well-built parabolic cooker can boil water almost as quickly as a conventional gas burner.

However, solar cooking has clear limitations. Heavy [5]__________ or dust storms can block direct rays and slow down the cooking process, forcing households to keep a backup stove for rainy seasons. Even so, community workshops in rural [6]__________ across Central Asia and East Africa are teaching residents how to assemble durable cookers from locally available materials, turning abundant sunshine into a reliable kitchen resource.', NULL, 'Blank [2]: Complete the text using ONE WORD ONLY.', NULL, 'heat', 'A transparent cover creates a greenhouse effect that traps ''heat'' inside the box.', 'easy', 'ml-r-04-p1', 'Cooking with Sunlight', NULL),
('f1100000-0000-4000-8000-00000000006c'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'In many sunny regions where firewood is scarce, solar cookers offer a practical and affordable alternative for preparing daily meals. The simplest model, known as a box cooker, uses angled [1]__________ lined with foil to direct sunlight onto a dark metal pot. Because dark surfaces absorb radiation efficiently, the pot warms up steadily inside a transparent glass or plastic cover that traps the [2]__________ inside.

Unlike open wood fires, solar ovens produce no indoor [3]__________, which dramatically reduces respiratory illnesses among people who spend hours near the stove. Families also save money and time because they no longer need to purchase charcoal or walk long distances to gather [4]__________ from local forests. On clear afternoons, a well-built parabolic cooker can boil water almost as quickly as a conventional gas burner.

However, solar cooking has clear limitations. Heavy [5]__________ or dust storms can block direct rays and slow down the cooking process, forcing households to keep a backup stove for rainy seasons. Even so, community workshops in rural [6]__________ across Central Asia and East Africa are teaching residents how to assemble durable cookers from locally available materials, turning abundant sunshine into a reliable kitchen resource.', NULL, 'Blank [3]: Complete the text using ONE WORD ONLY.', NULL, 'smoke', 'Open wood fires create indoor ''smoke'' that harms respiratory health; solar cookers eliminate it.', 'easy', 'ml-r-04-p1', 'Cooking with Sunlight', NULL),
('f1100000-0000-4000-8000-00000000006d'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'In many sunny regions where firewood is scarce, solar cookers offer a practical and affordable alternative for preparing daily meals. The simplest model, known as a box cooker, uses angled [1]__________ lined with foil to direct sunlight onto a dark metal pot. Because dark surfaces absorb radiation efficiently, the pot warms up steadily inside a transparent glass or plastic cover that traps the [2]__________ inside.

Unlike open wood fires, solar ovens produce no indoor [3]__________, which dramatically reduces respiratory illnesses among people who spend hours near the stove. Families also save money and time because they no longer need to purchase charcoal or walk long distances to gather [4]__________ from local forests. On clear afternoons, a well-built parabolic cooker can boil water almost as quickly as a conventional gas burner.

However, solar cooking has clear limitations. Heavy [5]__________ or dust storms can block direct rays and slow down the cooking process, forcing households to keep a backup stove for rainy seasons. Even so, community workshops in rural [6]__________ across Central Asia and East Africa are teaching residents how to assemble durable cookers from locally available materials, turning abundant sunshine into a reliable kitchen resource.', NULL, 'Blank [4]: Complete the text using ONE WORD ONLY.', NULL, 'fuel', 'People gather ''fuel'' (such as wood or twigs) from forests; ''fuel'' fits the uncountable noun slot after ''gather''.', 'easy', 'ml-r-04-p1', 'Cooking with Sunlight', NULL),
('f1100000-0000-4000-8000-00000000006e'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'In many sunny regions where firewood is scarce, solar cookers offer a practical and affordable alternative for preparing daily meals. The simplest model, known as a box cooker, uses angled [1]__________ lined with foil to direct sunlight onto a dark metal pot. Because dark surfaces absorb radiation efficiently, the pot warms up steadily inside a transparent glass or plastic cover that traps the [2]__________ inside.

Unlike open wood fires, solar ovens produce no indoor [3]__________, which dramatically reduces respiratory illnesses among people who spend hours near the stove. Families also save money and time because they no longer need to purchase charcoal or walk long distances to gather [4]__________ from local forests. On clear afternoons, a well-built parabolic cooker can boil water almost as quickly as a conventional gas burner.

However, solar cooking has clear limitations. Heavy [5]__________ or dust storms can block direct rays and slow down the cooking process, forcing households to keep a backup stove for rainy seasons. Even so, community workshops in rural [6]__________ across Central Asia and East Africa are teaching residents how to assemble durable cookers from locally available materials, turning abundant sunshine into a reliable kitchen resource.', NULL, 'Blank [5]: Complete the text using ONE WORD ONLY.', NULL, 'clouds', 'Plural ''clouds'' pairs with ''dust storms'' and the plural-compatible ''block direct rays''.', 'easy', 'ml-r-04-p1', 'Cooking with Sunlight', NULL),
('f1100000-0000-4000-8000-00000000006f'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'In many sunny regions where firewood is scarce, solar cookers offer a practical and affordable alternative for preparing daily meals. The simplest model, known as a box cooker, uses angled [1]__________ lined with foil to direct sunlight onto a dark metal pot. Because dark surfaces absorb radiation efficiently, the pot warms up steadily inside a transparent glass or plastic cover that traps the [2]__________ inside.

Unlike open wood fires, solar ovens produce no indoor [3]__________, which dramatically reduces respiratory illnesses among people who spend hours near the stove. Families also save money and time because they no longer need to purchase charcoal or walk long distances to gather [4]__________ from local forests. On clear afternoons, a well-built parabolic cooker can boil water almost as quickly as a conventional gas burner.

However, solar cooking has clear limitations. Heavy [5]__________ or dust storms can block direct rays and slow down the cooking process, forcing households to keep a backup stove for rainy seasons. Even so, community workshops in rural [6]__________ across Central Asia and East Africa are teaching residents how to assemble durable cookers from locally available materials, turning abundant sunshine into a reliable kitchen resource.', NULL, 'Blank [6]: Complete the text using ONE WORD ONLY.', NULL, 'villages', '''Rural villages'' is the natural collocation matching ''residents'' and regions across Central Asia and East Africa.', 'easy', 'ml-r-04-p1', 'Cooking with Sunlight', NULL),
('f1100000-0000-4000-8000-000000000070'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten language cafes (A–J) and match each person (1–8) to the most suitable cafe.

A. Polyglot Corner (Central District)
Open Tuesday and Thursday evenings (18:30–21:00). Focuses on Spanish and Italian conversation over espresso. Tables are grouped by level, including a welcoming beginner table. Entry is 25,000 UZS and includes one hot drink.

B. Silk Road Espresso (Old Town)
Hosts English and Turkish speaking circles every Sunday morning (10:00–12:30). Native-speaker volunteers lead casual discussions on travel and culture. Free entry for students with a valid ID; no prior booking required.

C. Maple Leaf Lounge (University Avenue)
Runs daily afternoon sessions (15:00–17:30) dedicated exclusively to English. Features a structured grammar clinic on Wednesdays and board games on Fridays. Quiet study booths are available upstairs for solo reading.

D. Veranda Bistro (Riverwalk)
Offers French and German conversation nights every Wednesday (19:00–21:30). Participants must be at least intermediate level, as no translation is permitted. Live acoustic guitar plays softly in the background.

E. Horizon Hub (Tech Park)
Meets Saturday mornings (09:30–12:00) for Korean and Japanese practice. Uses flashcards and role-play scenarios ideal for absolute beginners. Complimentary green tea is served, and laptops are welcome.

F. Courtyard Books & Tea (Botanical Quarter)
Organizes English debate and public speaking evenings on Mondays and Fridays (18:00–20:00). Aimed at upper-intermediate and advanced speakers preparing for interviews. Strictly quiet during daytime hours.

G. Meridian Cafe (Train Station Plaza)
Open late on Friday and Saturday nights (20:00–23:00) for multilingual speed-chatting in English, Russian, and German. High-energy atmosphere with timed ten-minute table rotations. Entry fee covers unlimited lemonade.

H. Nomad Table (Art Street)
Meets Sunday afternoons (14:00–16:30) for Spanish and French learners. Known for its relaxed pace, beginner-friendly visual prompts, and homemade pastries. Parents may bring children to the adjacent play corner.

I. Cedar & Mint (Hillside)
Holds Arabic and English exchange mornings every Saturday (10:30–13:00). Pairs learners one-on-one with native speakers for thirty-minute turns. Advance online registration is mandatory due to limited seating.

J. Lantern Room (Arts Square)
Runs Thursday evening (19:00–21:00) Korean conversation tables with K-drama discussion prompts. Best suited for intermediate learners who want to improve listening and slang. Paid parking is available behind the building.', NULL, '1. Dilnoza wants to practice English on Sunday mornings. She is a university student looking for free entry and prefers casual conversation led by native speakers.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'B', 'Silk Road Espresso (B) runs English circles on Sunday mornings, offers free entry for students, and has native-speaker volunteers leading casual discussions.', 'medium', 'ml-r-04-p2', 'City Language Cafes', NULL),
('f1100000-0000-4000-8000-000000000071'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten language cafes (A–J) and match each person (1–8) to the most suitable cafe.

A. Polyglot Corner (Central District)
Open Tuesday and Thursday evenings (18:30–21:00). Focuses on Spanish and Italian conversation over espresso. Tables are grouped by level, including a welcoming beginner table. Entry is 25,000 UZS and includes one hot drink.

B. Silk Road Espresso (Old Town)
Hosts English and Turkish speaking circles every Sunday morning (10:00–12:30). Native-speaker volunteers lead casual discussions on travel and culture. Free entry for students with a valid ID; no prior booking required.

C. Maple Leaf Lounge (University Avenue)
Runs daily afternoon sessions (15:00–17:30) dedicated exclusively to English. Features a structured grammar clinic on Wednesdays and board games on Fridays. Quiet study booths are available upstairs for solo reading.

D. Veranda Bistro (Riverwalk)
Offers French and German conversation nights every Wednesday (19:00–21:30). Participants must be at least intermediate level, as no translation is permitted. Live acoustic guitar plays softly in the background.

E. Horizon Hub (Tech Park)
Meets Saturday mornings (09:30–12:00) for Korean and Japanese practice. Uses flashcards and role-play scenarios ideal for absolute beginners. Complimentary green tea is served, and laptops are welcome.

F. Courtyard Books & Tea (Botanical Quarter)
Organizes English debate and public speaking evenings on Mondays and Fridays (18:00–20:00). Aimed at upper-intermediate and advanced speakers preparing for interviews. Strictly quiet during daytime hours.

G. Meridian Cafe (Train Station Plaza)
Open late on Friday and Saturday nights (20:00–23:00) for multilingual speed-chatting in English, Russian, and German. High-energy atmosphere with timed ten-minute table rotations. Entry fee covers unlimited lemonade.

H. Nomad Table (Art Street)
Meets Sunday afternoons (14:00–16:30) for Spanish and French learners. Known for its relaxed pace, beginner-friendly visual prompts, and homemade pastries. Parents may bring children to the adjacent play corner.

I. Cedar & Mint (Hillside)
Holds Arabic and English exchange mornings every Saturday (10:30–13:00). Pairs learners one-on-one with native speakers for thirty-minute turns. Advance online registration is mandatory due to limited seating.

J. Lantern Room (Arts Square)
Runs Thursday evening (19:00–21:00) Korean conversation tables with K-drama discussion prompts. Best suited for intermediate learners who want to improve listening and slang. Paid parking is available behind the building.', NULL, '2. Timur is an advanced English speaker preparing for job interviews. He works during the day and can only attend Monday or Friday evenings for structured debate.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'F', 'Courtyard Books & Tea (F) holds English debate evenings on Mondays and Fridays (18:00–20:00) specifically for upper-intermediate/advanced speakers preparing for interviews.', 'medium', 'ml-r-04-p2', 'City Language Cafes', NULL),
('f1100000-0000-4000-8000-000000000072'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten language cafes (A–J) and match each person (1–8) to the most suitable cafe.

A. Polyglot Corner (Central District)
Open Tuesday and Thursday evenings (18:30–21:00). Focuses on Spanish and Italian conversation over espresso. Tables are grouped by level, including a welcoming beginner table. Entry is 25,000 UZS and includes one hot drink.

B. Silk Road Espresso (Old Town)
Hosts English and Turkish speaking circles every Sunday morning (10:00–12:30). Native-speaker volunteers lead casual discussions on travel and culture. Free entry for students with a valid ID; no prior booking required.

C. Maple Leaf Lounge (University Avenue)
Runs daily afternoon sessions (15:00–17:30) dedicated exclusively to English. Features a structured grammar clinic on Wednesdays and board games on Fridays. Quiet study booths are available upstairs for solo reading.

D. Veranda Bistro (Riverwalk)
Offers French and German conversation nights every Wednesday (19:00–21:30). Participants must be at least intermediate level, as no translation is permitted. Live acoustic guitar plays softly in the background.

E. Horizon Hub (Tech Park)
Meets Saturday mornings (09:30–12:00) for Korean and Japanese practice. Uses flashcards and role-play scenarios ideal for absolute beginners. Complimentary green tea is served, and laptops are welcome.

F. Courtyard Books & Tea (Botanical Quarter)
Organizes English debate and public speaking evenings on Mondays and Fridays (18:00–20:00). Aimed at upper-intermediate and advanced speakers preparing for interviews. Strictly quiet during daytime hours.

G. Meridian Cafe (Train Station Plaza)
Open late on Friday and Saturday nights (20:00–23:00) for multilingual speed-chatting in English, Russian, and German. High-energy atmosphere with timed ten-minute table rotations. Entry fee covers unlimited lemonade.

H. Nomad Table (Art Street)
Meets Sunday afternoons (14:00–16:30) for Spanish and French learners. Known for its relaxed pace, beginner-friendly visual prompts, and homemade pastries. Parents may bring children to the adjacent play corner.

I. Cedar & Mint (Hillside)
Holds Arabic and English exchange mornings every Saturday (10:30–13:00). Pairs learners one-on-one with native speakers for thirty-minute turns. Advance online registration is mandatory due to limited seating.

J. Lantern Room (Arts Square)
Runs Thursday evening (19:00–21:00) Korean conversation tables with K-drama discussion prompts. Best suited for intermediate learners who want to improve listening and slang. Paid parking is available behind the building.', NULL, '3. Kamola has just started learning Spanish and is free on Tuesday evenings. She wants a beginner-friendly table where she can also order coffee.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'A', 'Polyglot Corner (A) offers Spanish on Tuesday evenings, has a beginner table, and includes a hot drink.', 'medium', 'ml-r-04-p2', 'City Language Cafes', NULL),
('f1100000-0000-4000-8000-000000000073'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten language cafes (A–J) and match each person (1–8) to the most suitable cafe.

A. Polyglot Corner (Central District)
Open Tuesday and Thursday evenings (18:30–21:00). Focuses on Spanish and Italian conversation over espresso. Tables are grouped by level, including a welcoming beginner table. Entry is 25,000 UZS and includes one hot drink.

B. Silk Road Espresso (Old Town)
Hosts English and Turkish speaking circles every Sunday morning (10:00–12:30). Native-speaker volunteers lead casual discussions on travel and culture. Free entry for students with a valid ID; no prior booking required.

C. Maple Leaf Lounge (University Avenue)
Runs daily afternoon sessions (15:00–17:30) dedicated exclusively to English. Features a structured grammar clinic on Wednesdays and board games on Fridays. Quiet study booths are available upstairs for solo reading.

D. Veranda Bistro (Riverwalk)
Offers French and German conversation nights every Wednesday (19:00–21:30). Participants must be at least intermediate level, as no translation is permitted. Live acoustic guitar plays softly in the background.

E. Horizon Hub (Tech Park)
Meets Saturday mornings (09:30–12:00) for Korean and Japanese practice. Uses flashcards and role-play scenarios ideal for absolute beginners. Complimentary green tea is served, and laptops are welcome.

F. Courtyard Books & Tea (Botanical Quarter)
Organizes English debate and public speaking evenings on Mondays and Fridays (18:00–20:00). Aimed at upper-intermediate and advanced speakers preparing for interviews. Strictly quiet during daytime hours.

G. Meridian Cafe (Train Station Plaza)
Open late on Friday and Saturday nights (20:00–23:00) for multilingual speed-chatting in English, Russian, and German. High-energy atmosphere with timed ten-minute table rotations. Entry fee covers unlimited lemonade.

H. Nomad Table (Art Street)
Meets Sunday afternoons (14:00–16:30) for Spanish and French learners. Known for its relaxed pace, beginner-friendly visual prompts, and homemade pastries. Parents may bring children to the adjacent play corner.

I. Cedar & Mint (Hillside)
Holds Arabic and English exchange mornings every Saturday (10:30–13:00). Pairs learners one-on-one with native speakers for thirty-minute turns. Advance online registration is mandatory due to limited seating.

J. Lantern Room (Arts Square)
Runs Thursday evening (19:00–21:00) Korean conversation tables with K-drama discussion prompts. Best suited for intermediate learners who want to improve listening and slang. Paid parking is available behind the building.', NULL, '4. Sardor wants to practice Arabic with a native speaker in a one-on-one format. He is only free on Saturday mornings and does not mind booking ahead.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'I', 'Cedar & Mint (I) holds Arabic and English exchange on Saturday mornings, pairs learners one-on-one with native speakers, and requires advance registration.', 'medium', 'ml-r-04-p2', 'City Language Cafes', NULL),
('f1100000-0000-4000-8000-000000000074'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten language cafes (A–J) and match each person (1–8) to the most suitable cafe.

A. Polyglot Corner (Central District)
Open Tuesday and Thursday evenings (18:30–21:00). Focuses on Spanish and Italian conversation over espresso. Tables are grouped by level, including a welcoming beginner table. Entry is 25,000 UZS and includes one hot drink.

B. Silk Road Espresso (Old Town)
Hosts English and Turkish speaking circles every Sunday morning (10:00–12:30). Native-speaker volunteers lead casual discussions on travel and culture. Free entry for students with a valid ID; no prior booking required.

C. Maple Leaf Lounge (University Avenue)
Runs daily afternoon sessions (15:00–17:30) dedicated exclusively to English. Features a structured grammar clinic on Wednesdays and board games on Fridays. Quiet study booths are available upstairs for solo reading.

D. Veranda Bistro (Riverwalk)
Offers French and German conversation nights every Wednesday (19:00–21:30). Participants must be at least intermediate level, as no translation is permitted. Live acoustic guitar plays softly in the background.

E. Horizon Hub (Tech Park)
Meets Saturday mornings (09:30–12:00) for Korean and Japanese practice. Uses flashcards and role-play scenarios ideal for absolute beginners. Complimentary green tea is served, and laptops are welcome.

F. Courtyard Books & Tea (Botanical Quarter)
Organizes English debate and public speaking evenings on Mondays and Fridays (18:00–20:00). Aimed at upper-intermediate and advanced speakers preparing for interviews. Strictly quiet during daytime hours.

G. Meridian Cafe (Train Station Plaza)
Open late on Friday and Saturday nights (20:00–23:00) for multilingual speed-chatting in English, Russian, and German. High-energy atmosphere with timed ten-minute table rotations. Entry fee covers unlimited lemonade.

H. Nomad Table (Art Street)
Meets Sunday afternoons (14:00–16:30) for Spanish and French learners. Known for its relaxed pace, beginner-friendly visual prompts, and homemade pastries. Parents may bring children to the adjacent play corner.

I. Cedar & Mint (Hillside)
Holds Arabic and English exchange mornings every Saturday (10:30–13:00). Pairs learners one-on-one with native speakers for thirty-minute turns. Advance online registration is mandatory due to limited seating.

J. Lantern Room (Arts Square)
Runs Thursday evening (19:00–21:00) Korean conversation tables with K-drama discussion prompts. Best suited for intermediate learners who want to improve listening and slang. Paid parking is available behind the building.', NULL, '5. Madina speaks intermediate French and prefers a strict immersion rule with no translation. She is available on Wednesday evenings.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'D', 'Veranda Bistro (D) offers French on Wednesday evenings for at least intermediate learners with no translation permitted.', 'medium', 'ml-r-04-p2', 'City Language Cafes', NULL),
('f1100000-0000-4000-8000-000000000075'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten language cafes (A–J) and match each person (1–8) to the most suitable cafe.

A. Polyglot Corner (Central District)
Open Tuesday and Thursday evenings (18:30–21:00). Focuses on Spanish and Italian conversation over espresso. Tables are grouped by level, including a welcoming beginner table. Entry is 25,000 UZS and includes one hot drink.

B. Silk Road Espresso (Old Town)
Hosts English and Turkish speaking circles every Sunday morning (10:00–12:30). Native-speaker volunteers lead casual discussions on travel and culture. Free entry for students with a valid ID; no prior booking required.

C. Maple Leaf Lounge (University Avenue)
Runs daily afternoon sessions (15:00–17:30) dedicated exclusively to English. Features a structured grammar clinic on Wednesdays and board games on Fridays. Quiet study booths are available upstairs for solo reading.

D. Veranda Bistro (Riverwalk)
Offers French and German conversation nights every Wednesday (19:00–21:30). Participants must be at least intermediate level, as no translation is permitted. Live acoustic guitar plays softly in the background.

E. Horizon Hub (Tech Park)
Meets Saturday mornings (09:30–12:00) for Korean and Japanese practice. Uses flashcards and role-play scenarios ideal for absolute beginners. Complimentary green tea is served, and laptops are welcome.

F. Courtyard Books & Tea (Botanical Quarter)
Organizes English debate and public speaking evenings on Mondays and Fridays (18:00–20:00). Aimed at upper-intermediate and advanced speakers preparing for interviews. Strictly quiet during daytime hours.

G. Meridian Cafe (Train Station Plaza)
Open late on Friday and Saturday nights (20:00–23:00) for multilingual speed-chatting in English, Russian, and German. High-energy atmosphere with timed ten-minute table rotations. Entry fee covers unlimited lemonade.

H. Nomad Table (Art Street)
Meets Sunday afternoons (14:00–16:30) for Spanish and French learners. Known for its relaxed pace, beginner-friendly visual prompts, and homemade pastries. Parents may bring children to the adjacent play corner.

I. Cedar & Mint (Hillside)
Holds Arabic and English exchange mornings every Saturday (10:30–13:00). Pairs learners one-on-one with native speakers for thirty-minute turns. Advance online registration is mandatory due to limited seating.

J. Lantern Room (Arts Square)
Runs Thursday evening (19:00–21:00) Korean conversation tables with K-drama discussion prompts. Best suited for intermediate learners who want to improve listening and slang. Paid parking is available behind the building.', NULL, '6. Jasur is a beginner in French who needs a relaxed Sunday afternoon session. He also needs a place where his young daughter can stay nearby.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'H', 'Nomad Table (H) meets Sunday afternoons for beginner-friendly French and has an adjacent play corner for children.', 'medium', 'ml-r-04-p2', 'City Language Cafes', NULL),
('f1100000-0000-4000-8000-000000000076'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten language cafes (A–J) and match each person (1–8) to the most suitable cafe.

A. Polyglot Corner (Central District)
Open Tuesday and Thursday evenings (18:30–21:00). Focuses on Spanish and Italian conversation over espresso. Tables are grouped by level, including a welcoming beginner table. Entry is 25,000 UZS and includes one hot drink.

B. Silk Road Espresso (Old Town)
Hosts English and Turkish speaking circles every Sunday morning (10:00–12:30). Native-speaker volunteers lead casual discussions on travel and culture. Free entry for students with a valid ID; no prior booking required.

C. Maple Leaf Lounge (University Avenue)
Runs daily afternoon sessions (15:00–17:30) dedicated exclusively to English. Features a structured grammar clinic on Wednesdays and board games on Fridays. Quiet study booths are available upstairs for solo reading.

D. Veranda Bistro (Riverwalk)
Offers French and German conversation nights every Wednesday (19:00–21:30). Participants must be at least intermediate level, as no translation is permitted. Live acoustic guitar plays softly in the background.

E. Horizon Hub (Tech Park)
Meets Saturday mornings (09:30–12:00) for Korean and Japanese practice. Uses flashcards and role-play scenarios ideal for absolute beginners. Complimentary green tea is served, and laptops are welcome.

F. Courtyard Books & Tea (Botanical Quarter)
Organizes English debate and public speaking evenings on Mondays and Fridays (18:00–20:00). Aimed at upper-intermediate and advanced speakers preparing for interviews. Strictly quiet during daytime hours.

G. Meridian Cafe (Train Station Plaza)
Open late on Friday and Saturday nights (20:00–23:00) for multilingual speed-chatting in English, Russian, and German. High-energy atmosphere with timed ten-minute table rotations. Entry fee covers unlimited lemonade.

H. Nomad Table (Art Street)
Meets Sunday afternoons (14:00–16:30) for Spanish and French learners. Known for its relaxed pace, beginner-friendly visual prompts, and homemade pastries. Parents may bring children to the adjacent play corner.

I. Cedar & Mint (Hillside)
Holds Arabic and English exchange mornings every Saturday (10:30–13:00). Pairs learners one-on-one with native speakers for thirty-minute turns. Advance online registration is mandatory due to limited seating.

J. Lantern Room (Arts Square)
Runs Thursday evening (19:00–21:00) Korean conversation tables with K-drama discussion prompts. Best suited for intermediate learners who want to improve listening and slang. Paid parking is available behind the building.', NULL, '7. Malika wants to improve her English grammar in the afternoon, and she also likes playing board games with other learners at the end of the week.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'C', 'Maple Leaf Lounge (C) runs daily afternoon English sessions with a Wednesday grammar clinic and Friday board games.', 'medium', 'ml-r-04-p2', 'City Language Cafes', NULL),
('f1100000-0000-4000-8000-000000000077'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten language cafes (A–J) and match each person (1–8) to the most suitable cafe.

A. Polyglot Corner (Central District)
Open Tuesday and Thursday evenings (18:30–21:00). Focuses on Spanish and Italian conversation over espresso. Tables are grouped by level, including a welcoming beginner table. Entry is 25,000 UZS and includes one hot drink.

B. Silk Road Espresso (Old Town)
Hosts English and Turkish speaking circles every Sunday morning (10:00–12:30). Native-speaker volunteers lead casual discussions on travel and culture. Free entry for students with a valid ID; no prior booking required.

C. Maple Leaf Lounge (University Avenue)
Runs daily afternoon sessions (15:00–17:30) dedicated exclusively to English. Features a structured grammar clinic on Wednesdays and board games on Fridays. Quiet study booths are available upstairs for solo reading.

D. Veranda Bistro (Riverwalk)
Offers French and German conversation nights every Wednesday (19:00–21:30). Participants must be at least intermediate level, as no translation is permitted. Live acoustic guitar plays softly in the background.

E. Horizon Hub (Tech Park)
Meets Saturday mornings (09:30–12:00) for Korean and Japanese practice. Uses flashcards and role-play scenarios ideal for absolute beginners. Complimentary green tea is served, and laptops are welcome.

F. Courtyard Books & Tea (Botanical Quarter)
Organizes English debate and public speaking evenings on Mondays and Fridays (18:00–20:00). Aimed at upper-intermediate and advanced speakers preparing for interviews. Strictly quiet during daytime hours.

G. Meridian Cafe (Train Station Plaza)
Open late on Friday and Saturday nights (20:00–23:00) for multilingual speed-chatting in English, Russian, and German. High-energy atmosphere with timed ten-minute table rotations. Entry fee covers unlimited lemonade.

H. Nomad Table (Art Street)
Meets Sunday afternoons (14:00–16:30) for Spanish and French learners. Known for its relaxed pace, beginner-friendly visual prompts, and homemade pastries. Parents may bring children to the adjacent play corner.

I. Cedar & Mint (Hillside)
Holds Arabic and English exchange mornings every Saturday (10:30–13:00). Pairs learners one-on-one with native speakers for thirty-minute turns. Advance online registration is mandatory due to limited seating.

J. Lantern Room (Arts Square)
Runs Thursday evening (19:00–21:00) Korean conversation tables with K-drama discussion prompts. Best suited for intermediate learners who want to improve listening and slang. Paid parking is available behind the building.', NULL, '8. Bobur is an intermediate Korean learner who wants to practice understanding everyday slang on Thursday nights and plans to drive there.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'J', 'Lantern Room (J) runs Thursday evening Korean tables for intermediate learners focusing on listening and slang, with parking behind the building.', 'medium', 'ml-r-04-p2', 'City Language Cafes', NULL),
('f1100000-0000-4000-8000-000000000078'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Overcoming changes in landscape elevation
B. How sediment threatens navigable depth
C. Early gravity-fed waterways for farming
D. Unexpected ecological consequences of linking waters
E. Automated sensors in modern water management
F. Lowering transport costs for bulk goods
G. Using underground tunnels for urban drainage
H. Military fortifications along river borders

Paragraph I
Long before steam engines or paved highways existed, ancient civilizations in Mesopotamia, Egypt, and the Indus Valley excavated shallow channels to divert river water toward dry fields. Engineers calculated gentle downward slopes so that water flowed steadily under gravity alone, without eroding the earthen banks. By extending fertile land miles beyond natural floodplains, these early canals supported dense populations and stable grain harvests across arid plains.

Paragraph II
Moving cargo across hilly terrain posed a far greater technical challenge than watering flat fields. The breakthrough came with the pound lock: a rectangular chamber fitted with watertight gates at both ends. When a barge enters from the lower level, the downstream gates close and sluice valves admit water from the upper reach until the vessel rises to match the higher canal. This simple hydraulic principle allowed boats to climb entire river valleys step by step.

Paragraph III
During the eighteenth and nineteenth centuries, industrializing nations invested heavily in canal networks because barges could haul coal, timber, and iron ore far more cheaply than horse-drawn wagons. A single horse walking along a towpath could pull a boat carrying thirty tons of freight, reducing friction to a fraction of road transport. Factories clustered along canal basins, transforming landlocked towns into thriving manufacturing hubs almost overnight.

Paragraph IV
Despite their economic value, artificial waterways require relentless upkeep. Rivers feeding a canal carry fine sand and clay that gradually settle on the bed, shrinking the channel until heavily loaded hulls scrape the bottom. Historically, crews used horse-drawn scoops to clear the mud; today, floating dredgers pump slurry onto nearby embankments. Without regular desilting, even a major commercial canal can become impassable within a few seasons.

Paragraph V
Connecting previously isolated watersheds also creates biological corridors that nature never intended. Fish, mollusks, and aquatic plants can migrate through locks or cling to ship hulls, establishing populations in new basins where they lack natural predators. In several Great Lakes waterways, for instance, invasive mussels have multiplied rapidly, clogging intake pipes and outcompeting native species for microscopic food.

Paragraph VI
Twenty-first-century canal authorities increasingly rely on digital telemetry rather than manual gatekeepers. Ultrasonic gauges mounted along embankments measure water levels, flow velocity, and salinity in real time, transmitting data to central control rooms. When heavy rainfall threatens to overtop a section, automated spillways open within seconds to release excess volume safely, protecting both surrounding farmland and historic stonework.', NULL, 'Paragraph I', '["A","B","C","D","E","F","G","H"]'::jsonb, 'C', 'Paragraph I describes ancient gravity-fed irrigation channels built to water dry fields and support agriculture.', 'medium', 'ml-r-04-p3', 'The Engineering of Canals', NULL),
('f1100000-0000-4000-8000-000000000079'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Overcoming changes in landscape elevation
B. How sediment threatens navigable depth
C. Early gravity-fed waterways for farming
D. Unexpected ecological consequences of linking waters
E. Automated sensors in modern water management
F. Lowering transport costs for bulk goods
G. Using underground tunnels for urban drainage
H. Military fortifications along river borders

Paragraph I
Long before steam engines or paved highways existed, ancient civilizations in Mesopotamia, Egypt, and the Indus Valley excavated shallow channels to divert river water toward dry fields. Engineers calculated gentle downward slopes so that water flowed steadily under gravity alone, without eroding the earthen banks. By extending fertile land miles beyond natural floodplains, these early canals supported dense populations and stable grain harvests across arid plains.

Paragraph II
Moving cargo across hilly terrain posed a far greater technical challenge than watering flat fields. The breakthrough came with the pound lock: a rectangular chamber fitted with watertight gates at both ends. When a barge enters from the lower level, the downstream gates close and sluice valves admit water from the upper reach until the vessel rises to match the higher canal. This simple hydraulic principle allowed boats to climb entire river valleys step by step.

Paragraph III
During the eighteenth and nineteenth centuries, industrializing nations invested heavily in canal networks because barges could haul coal, timber, and iron ore far more cheaply than horse-drawn wagons. A single horse walking along a towpath could pull a boat carrying thirty tons of freight, reducing friction to a fraction of road transport. Factories clustered along canal basins, transforming landlocked towns into thriving manufacturing hubs almost overnight.

Paragraph IV
Despite their economic value, artificial waterways require relentless upkeep. Rivers feeding a canal carry fine sand and clay that gradually settle on the bed, shrinking the channel until heavily loaded hulls scrape the bottom. Historically, crews used horse-drawn scoops to clear the mud; today, floating dredgers pump slurry onto nearby embankments. Without regular desilting, even a major commercial canal can become impassable within a few seasons.

Paragraph V
Connecting previously isolated watersheds also creates biological corridors that nature never intended. Fish, mollusks, and aquatic plants can migrate through locks or cling to ship hulls, establishing populations in new basins where they lack natural predators. In several Great Lakes waterways, for instance, invasive mussels have multiplied rapidly, clogging intake pipes and outcompeting native species for microscopic food.

Paragraph VI
Twenty-first-century canal authorities increasingly rely on digital telemetry rather than manual gatekeepers. Ultrasonic gauges mounted along embankments measure water levels, flow velocity, and salinity in real time, transmitting data to central control rooms. When heavy rainfall threatens to overtop a section, automated spillways open within seconds to release excess volume safely, protecting both surrounding farmland and historic stonework.', NULL, 'Paragraph II', '["A","B","C","D","E","F","G","H"]'::jsonb, 'A', 'Paragraph II explains how pound locks lift barges up hilly terrain to overcome changes in elevation.', 'medium', 'ml-r-04-p3', 'The Engineering of Canals', NULL),
('f1100000-0000-4000-8000-00000000007a'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Overcoming changes in landscape elevation
B. How sediment threatens navigable depth
C. Early gravity-fed waterways for farming
D. Unexpected ecological consequences of linking waters
E. Automated sensors in modern water management
F. Lowering transport costs for bulk goods
G. Using underground tunnels for urban drainage
H. Military fortifications along river borders

Paragraph I
Long before steam engines or paved highways existed, ancient civilizations in Mesopotamia, Egypt, and the Indus Valley excavated shallow channels to divert river water toward dry fields. Engineers calculated gentle downward slopes so that water flowed steadily under gravity alone, without eroding the earthen banks. By extending fertile land miles beyond natural floodplains, these early canals supported dense populations and stable grain harvests across arid plains.

Paragraph II
Moving cargo across hilly terrain posed a far greater technical challenge than watering flat fields. The breakthrough came with the pound lock: a rectangular chamber fitted with watertight gates at both ends. When a barge enters from the lower level, the downstream gates close and sluice valves admit water from the upper reach until the vessel rises to match the higher canal. This simple hydraulic principle allowed boats to climb entire river valleys step by step.

Paragraph III
During the eighteenth and nineteenth centuries, industrializing nations invested heavily in canal networks because barges could haul coal, timber, and iron ore far more cheaply than horse-drawn wagons. A single horse walking along a towpath could pull a boat carrying thirty tons of freight, reducing friction to a fraction of road transport. Factories clustered along canal basins, transforming landlocked towns into thriving manufacturing hubs almost overnight.

Paragraph IV
Despite their economic value, artificial waterways require relentless upkeep. Rivers feeding a canal carry fine sand and clay that gradually settle on the bed, shrinking the channel until heavily loaded hulls scrape the bottom. Historically, crews used horse-drawn scoops to clear the mud; today, floating dredgers pump slurry onto nearby embankments. Without regular desilting, even a major commercial canal can become impassable within a few seasons.

Paragraph V
Connecting previously isolated watersheds also creates biological corridors that nature never intended. Fish, mollusks, and aquatic plants can migrate through locks or cling to ship hulls, establishing populations in new basins where they lack natural predators. In several Great Lakes waterways, for instance, invasive mussels have multiplied rapidly, clogging intake pipes and outcompeting native species for microscopic food.

Paragraph VI
Twenty-first-century canal authorities increasingly rely on digital telemetry rather than manual gatekeepers. Ultrasonic gauges mounted along embankments measure water levels, flow velocity, and salinity in real time, transmitting data to central control rooms. When heavy rainfall threatens to overtop a section, automated spillways open within seconds to release excess volume safely, protecting both surrounding farmland and historic stonework.', NULL, 'Paragraph III', '["A","B","C","D","E","F","G","H"]'::jsonb, 'F', 'Paragraph III focuses on how canals dramatically lowered the cost of transporting heavy bulk goods like coal and iron.', 'medium', 'ml-r-04-p3', 'The Engineering of Canals', NULL),
('f1100000-0000-4000-8000-00000000007b'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Overcoming changes in landscape elevation
B. How sediment threatens navigable depth
C. Early gravity-fed waterways for farming
D. Unexpected ecological consequences of linking waters
E. Automated sensors in modern water management
F. Lowering transport costs for bulk goods
G. Using underground tunnels for urban drainage
H. Military fortifications along river borders

Paragraph I
Long before steam engines or paved highways existed, ancient civilizations in Mesopotamia, Egypt, and the Indus Valley excavated shallow channels to divert river water toward dry fields. Engineers calculated gentle downward slopes so that water flowed steadily under gravity alone, without eroding the earthen banks. By extending fertile land miles beyond natural floodplains, these early canals supported dense populations and stable grain harvests across arid plains.

Paragraph II
Moving cargo across hilly terrain posed a far greater technical challenge than watering flat fields. The breakthrough came with the pound lock: a rectangular chamber fitted with watertight gates at both ends. When a barge enters from the lower level, the downstream gates close and sluice valves admit water from the upper reach until the vessel rises to match the higher canal. This simple hydraulic principle allowed boats to climb entire river valleys step by step.

Paragraph III
During the eighteenth and nineteenth centuries, industrializing nations invested heavily in canal networks because barges could haul coal, timber, and iron ore far more cheaply than horse-drawn wagons. A single horse walking along a towpath could pull a boat carrying thirty tons of freight, reducing friction to a fraction of road transport. Factories clustered along canal basins, transforming landlocked towns into thriving manufacturing hubs almost overnight.

Paragraph IV
Despite their economic value, artificial waterways require relentless upkeep. Rivers feeding a canal carry fine sand and clay that gradually settle on the bed, shrinking the channel until heavily loaded hulls scrape the bottom. Historically, crews used horse-drawn scoops to clear the mud; today, floating dredgers pump slurry onto nearby embankments. Without regular desilting, even a major commercial canal can become impassable within a few seasons.

Paragraph V
Connecting previously isolated watersheds also creates biological corridors that nature never intended. Fish, mollusks, and aquatic plants can migrate through locks or cling to ship hulls, establishing populations in new basins where they lack natural predators. In several Great Lakes waterways, for instance, invasive mussels have multiplied rapidly, clogging intake pipes and outcompeting native species for microscopic food.

Paragraph VI
Twenty-first-century canal authorities increasingly rely on digital telemetry rather than manual gatekeepers. Ultrasonic gauges mounted along embankments measure water levels, flow velocity, and salinity in real time, transmitting data to central control rooms. When heavy rainfall threatens to overtop a section, automated spillways open within seconds to release excess volume safely, protecting both surrounding farmland and historic stonework.', NULL, 'Paragraph IV', '["A","B","C","D","E","F","G","H"]'::jsonb, 'B', 'Paragraph IV discusses how sand and clay (sediment) settle on the canal bed and must be dredged to maintain depth.', 'medium', 'ml-r-04-p3', 'The Engineering of Canals', NULL),
('f1100000-0000-4000-8000-00000000007c'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Overcoming changes in landscape elevation
B. How sediment threatens navigable depth
C. Early gravity-fed waterways for farming
D. Unexpected ecological consequences of linking waters
E. Automated sensors in modern water management
F. Lowering transport costs for bulk goods
G. Using underground tunnels for urban drainage
H. Military fortifications along river borders

Paragraph I
Long before steam engines or paved highways existed, ancient civilizations in Mesopotamia, Egypt, and the Indus Valley excavated shallow channels to divert river water toward dry fields. Engineers calculated gentle downward slopes so that water flowed steadily under gravity alone, without eroding the earthen banks. By extending fertile land miles beyond natural floodplains, these early canals supported dense populations and stable grain harvests across arid plains.

Paragraph II
Moving cargo across hilly terrain posed a far greater technical challenge than watering flat fields. The breakthrough came with the pound lock: a rectangular chamber fitted with watertight gates at both ends. When a barge enters from the lower level, the downstream gates close and sluice valves admit water from the upper reach until the vessel rises to match the higher canal. This simple hydraulic principle allowed boats to climb entire river valleys step by step.

Paragraph III
During the eighteenth and nineteenth centuries, industrializing nations invested heavily in canal networks because barges could haul coal, timber, and iron ore far more cheaply than horse-drawn wagons. A single horse walking along a towpath could pull a boat carrying thirty tons of freight, reducing friction to a fraction of road transport. Factories clustered along canal basins, transforming landlocked towns into thriving manufacturing hubs almost overnight.

Paragraph IV
Despite their economic value, artificial waterways require relentless upkeep. Rivers feeding a canal carry fine sand and clay that gradually settle on the bed, shrinking the channel until heavily loaded hulls scrape the bottom. Historically, crews used horse-drawn scoops to clear the mud; today, floating dredgers pump slurry onto nearby embankments. Without regular desilting, even a major commercial canal can become impassable within a few seasons.

Paragraph V
Connecting previously isolated watersheds also creates biological corridors that nature never intended. Fish, mollusks, and aquatic plants can migrate through locks or cling to ship hulls, establishing populations in new basins where they lack natural predators. In several Great Lakes waterways, for instance, invasive mussels have multiplied rapidly, clogging intake pipes and outcompeting native species for microscopic food.

Paragraph VI
Twenty-first-century canal authorities increasingly rely on digital telemetry rather than manual gatekeepers. Ultrasonic gauges mounted along embankments measure water levels, flow velocity, and salinity in real time, transmitting data to central control rooms. When heavy rainfall threatens to overtop a section, automated spillways open within seconds to release excess volume safely, protecting both surrounding farmland and historic stonework.', NULL, 'Paragraph V', '["A","B","C","D","E","F","G","H"]'::jsonb, 'D', 'Paragraph V describes how linking separate water basins allows invasive species to spread and disrupt ecosystems.', 'medium', 'ml-r-04-p3', 'The Engineering of Canals', NULL),
('f1100000-0000-4000-8000-00000000007d'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Overcoming changes in landscape elevation
B. How sediment threatens navigable depth
C. Early gravity-fed waterways for farming
D. Unexpected ecological consequences of linking waters
E. Automated sensors in modern water management
F. Lowering transport costs for bulk goods
G. Using underground tunnels for urban drainage
H. Military fortifications along river borders

Paragraph I
Long before steam engines or paved highways existed, ancient civilizations in Mesopotamia, Egypt, and the Indus Valley excavated shallow channels to divert river water toward dry fields. Engineers calculated gentle downward slopes so that water flowed steadily under gravity alone, without eroding the earthen banks. By extending fertile land miles beyond natural floodplains, these early canals supported dense populations and stable grain harvests across arid plains.

Paragraph II
Moving cargo across hilly terrain posed a far greater technical challenge than watering flat fields. The breakthrough came with the pound lock: a rectangular chamber fitted with watertight gates at both ends. When a barge enters from the lower level, the downstream gates close and sluice valves admit water from the upper reach until the vessel rises to match the higher canal. This simple hydraulic principle allowed boats to climb entire river valleys step by step.

Paragraph III
During the eighteenth and nineteenth centuries, industrializing nations invested heavily in canal networks because barges could haul coal, timber, and iron ore far more cheaply than horse-drawn wagons. A single horse walking along a towpath could pull a boat carrying thirty tons of freight, reducing friction to a fraction of road transport. Factories clustered along canal basins, transforming landlocked towns into thriving manufacturing hubs almost overnight.

Paragraph IV
Despite their economic value, artificial waterways require relentless upkeep. Rivers feeding a canal carry fine sand and clay that gradually settle on the bed, shrinking the channel until heavily loaded hulls scrape the bottom. Historically, crews used horse-drawn scoops to clear the mud; today, floating dredgers pump slurry onto nearby embankments. Without regular desilting, even a major commercial canal can become impassable within a few seasons.

Paragraph V
Connecting previously isolated watersheds also creates biological corridors that nature never intended. Fish, mollusks, and aquatic plants can migrate through locks or cling to ship hulls, establishing populations in new basins where they lack natural predators. In several Great Lakes waterways, for instance, invasive mussels have multiplied rapidly, clogging intake pipes and outcompeting native species for microscopic food.

Paragraph VI
Twenty-first-century canal authorities increasingly rely on digital telemetry rather than manual gatekeepers. Ultrasonic gauges mounted along embankments measure water levels, flow velocity, and salinity in real time, transmitting data to central control rooms. When heavy rainfall threatens to overtop a section, automated spillways open within seconds to release excess volume safely, protecting both surrounding farmland and historic stonework.', NULL, 'Paragraph VI', '["A","B","C","D","E","F","G","H"]'::jsonb, 'E', 'Paragraph VI explains how ultrasonic gauges and automated spillways manage modern canals in real time.', 'medium', 'ml-r-04-p3', 'The Engineering of Canals', NULL),
('f1100000-0000-4000-8000-00000000007e'::uuid, 'multilevel', 'reading', 4, 'mcq', 'In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.', NULL, '1. Why does the author quote Herbert Simon in the first paragraph?', '["A. To show that smartphones were already predicted in the 1970s","B. To establish that human attention becomes scarce when information is abundant","C. To criticize economists for ignoring digital advertising","D. To argue that data duplication is too expensive for platforms"]'::jsonb, 'B. To establish that human attention becomes scarce when information is abundant', 'Simon''s quote introduces the core economic principle that abundant information makes human attention the scarce, valuable resource.', 'medium', 'ml-r-04-p4', 'Pricing Human Focus in the Attention Economy', NULL),
('f1100000-0000-4000-8000-00000000007f'::uuid, 'multilevel', 'reading', 4, 'mcq', 'In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.', NULL, '2. According to the third paragraph, why are pull-to-refresh feeds so habit-forming?', '["A. They guarantee a reward every single time the user refreshes","B. They block all negative or polarizing content","C. Their unpredictable outcomes trigger dopamine-driven checking","D. They require users to pay a small fee per session"]'::jsonb, 'C. Their unpredictable outcomes trigger dopamine-driven checking', 'The passage explains that variable-ratio reinforcement creates unpredictable outcomes, triggering dopamine bursts that encourage habitual checking.', 'medium', 'ml-r-04-p4', 'Pricing Human Focus in the Attention Economy', NULL),
('f1100000-0000-4000-8000-000000000080'::uuid, 'multilevel', 'reading', 4, 'mcq', 'In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.', NULL, '3. What is ''attention residue'' as described in paragraph four?', '["A. A lingering decline in mental performance after switching tasks","B. The physical eye strain caused by bright smartphone screens","C. Unused advertising space left on a social media page","D. A technique used by researchers to measure reading speed"]'::jsonb, 'A. A lingering decline in mental performance after switching tasks', 'Attention residue is defined as ''a lingering mental drag that impairs reading comprehension and complex problem-solving'' after interruptions.', 'hard', 'ml-r-04-p4', 'Pricing Human Focus in the Attention Economy', NULL),
('f1100000-0000-4000-8000-000000000081'::uuid, 'multilevel', 'reading', 4, 'mcq', 'In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.', NULL, '4. What concern do defenders of personalized platforms raise in the final paragraph?', '["A. Chronological timelines are too difficult to program","B. Removing ad-funded models could make digital services unaffordable for many","C. Independent creators prefer paying for television commercials","D. Minors should be banned from using educational websites"]'::jsonb, 'B. Removing ad-funded models could make digital services unaffordable for many', 'Defenders warn that eliminating ad-funded platforms could restrict quality services to wealthy subscribers and widen the knowledge gap.', 'hard', 'ml-r-04-p4', 'Pricing Human Focus in the Attention Economy', NULL),
('f1100000-0000-4000-8000-000000000082'::uuid, 'multilevel', 'reading', 4, 'tfni', 'In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.', NULL, '5. Most major social networks earn money primarily by charging users a monthly subscription fee.', '["True","False","No Information"]'::jsonb, 'False', 'Paragraph 2 states that rather than charging a subscription fee, they offer services free of charge and sell targeted advertising.', 'easy', 'ml-r-04-p4', 'Pricing Human Focus in the Attention Economy', NULL),
('f1100000-0000-4000-8000-000000000083'::uuid, 'multilevel', 'reading', 4, 'tfni', 'In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.', NULL, '6. Algorithms optimized for engagement tend to promote emotional content over calm analysis.', '["True","False","No Information"]'::jsonb, 'True', 'Paragraph 4 states that algorithms tuned for engagement often amplify emotionally charged content because outrage and fear hold attention longer.', 'medium', 'ml-r-04-p4', 'Pricing Human Focus in the Attention Economy', NULL),
('f1100000-0000-4000-8000-000000000084'::uuid, 'multilevel', 'reading', 4, 'tfni', 'In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.', NULL, '7. Herbert Simon was the first researcher to conduct laboratory experiments on smartphone notifications.', '["True","False","No Information"]'::jsonb, 'False', 'Paragraph 1 explicitly notes that Simon wrote in 1971, ''long before smartphones or social media feeds existed.''', 'medium', 'ml-r-04-p4', 'Pricing Human Focus in the Attention Economy', NULL),
('f1100000-0000-4000-8000-000000000085'::uuid, 'multilevel', 'reading', 4, 'tfni', 'In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.', NULL, '8. Some European authorities have passed rules limiting manipulative interface designs for young users.', '["True","False","No Information"]'::jsonb, 'True', 'Paragraph 5 states that several European jurisdictions have introduced rules restricting ''dark patterns'', especially in products used by minors.', 'easy', 'ml-r-04-p4', 'Pricing Human Focus in the Attention Economy', NULL),
('f1100000-0000-4000-8000-000000000086'::uuid, 'multilevel', 'reading', 4, 'tfni', 'In 1971, economist and polymath Herbert Simon observed a paradox that has since become the defining condition of digital life: "a wealth of information creates a poverty of attention." Writing long before smartphones or social media feeds existed, Simon recognized that while data can be duplicated endlessly at near-zero cost, human cognitive capacity remains biologically fixed. Whenever information becomes abundant, the scarcest resource—and therefore the most valuable economic commodity—is the time and focus of the person consuming it.

Modern technology platforms have built multi-billion-dollar business models around capturing and monetizing this scarcity. Rather than charging users a direct subscription fee, most major social networks, video portals, and news aggregators offer their services free of charge, generating revenue by selling targeted advertising space. Under this arrangement, the longer a user remains engaged on a platform, the more advertisements can be displayed and the more behavioral data can be harvested to refine future predictions. Consequently, engineering teams are incentivized to maximize "time on site" and daily active minutes.

To achieve these engagement targets, designers frequently borrow principles from behavioral psychology, particularly variable-ratio reinforcement schedules. When a user pulls down to refresh a feed or checks notifications, the outcome is unpredictable: sometimes there is nothing new, while other times a gratifying message or viral clip appears. This uncertainty triggers small bursts of dopamine, encouraging habitual checking even when the person consciously intends to stop. Autoplay features, infinite scrolling, and red notification badges further lower the friction that might otherwise prompt a user to pause and step away.

Critics argue that this relentless competition for eyeballs carries steep social and cognitive costs. Laboratory studies indicate that frequent task-switching between notifications and deep work leaves behind "attention residue," a lingering mental drag that impairs reading comprehension and complex problem-solving for several minutes after each interruption. At a broader level, algorithms tuned purely for engagement often amplify emotionally charged or polarizing content, because outrage and fear consistently hold human attention longer than calm, nuanced analysis.

In response, a growing movement of researchers, software ethicists, and lawmakers is advocating for "humane technology" standards. Practical proposals include disabling autoplay by default, replacing algorithmic feeds with chronological timelines, requiring platforms to disclose how recommendation engines rank content, and introducing gentle reminders when a session exceeds a user-set daily limit. Several European jurisdictions have already introduced rules restricting manipulative interface patterns—known as "dark patterns"—especially in products used by minors, while independent browser extensions allow individuals to hide view counts and infinite feeds altogether.

Yet defenders of personalized platforms caution against simplistic solutions. They point out that recommendation algorithms also help independent creators find niche audiences and enable learners to discover educational resources they would never have searched for manually. Eliminating advertising-funded platforms altogether could restrict quality digital services to wealthy subscribers, widening the global knowledge gap between high-income and developing regions. Ultimately, managing the attention economy may depend less on abandoning digital tools than on redesigning their incentives so that user well-being, cognitive health, and genuine satisfaction, rather than mere minutes spent, become the primary measure of success.', NULL, '9. A majority of technology companies have already agreed to replace algorithmic feeds with chronological ones by 2030.', '["True","False","No Information"]'::jsonb, 'No Information', 'Chronological timelines are mentioned as a proposal by advocates, but no agreement or 2030 deadline by technology companies is mentioned.', 'medium', 'ml-r-04-p4', 'Pricing Human Focus in the Attention Economy', NULL),
('f1100000-0000-4000-8000-000000000087'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'When people picture pollination, they usually imagine managed honeybees bustling around wooden hives in commercial orchards. Yet ecologists emphasize that wild pollinators—including bumblebees, solitary mason bees, hoverflies, nocturnal moths, and certain flower-visiting beetles—carry out a substantial share of crop fertilization worldwide. Over the past three decades, long-term field surveys across Europe, North America, and parts of Asia have documented troubling drops in both the abundance and species diversity of these wild insects, raising urgent questions about how modern land use affects entire ecosystems.

No single culprit explains this decline; instead, wild pollinators face overlapping pressures that reinforce one another. The expansion of industrial monoculture—vast fields planted with a single crop such as wheat or maize—has replaced flower-rich meadows with uniform landscapes. For a solitary bee that emerges for only a few weeks each spring, a landscape devoid of wildflowers offers neither nectar for energy nor pollen for feeding larvae. Even when hedgerows survive, they are often fragmented into isolated patches too small to sustain viable populations.

Chemical pest control compounds the problem of habitat loss. Neonicotinoids, a class of systemic insecticides widely applied as seed coatings, are absorbed into the growing plant and appear in trace amounts within pollen and nectar. While low doses rarely kill bees outright, controlled trials show that chronic exposure impairs navigation, weakens immune responses, and reduces a queen''s ability to establish new colonies. Fungicides, once assumed harmless to insects, have also been found to increase bee susceptibility to lethal gut parasites.

Climate change introduces a subtler threat known as phenological mismatch. Many flowering plants rely on rising spring temperatures to trigger blooming, whereas some hibernating insects emerge according to day length or deeper soil warmth. When unseasonably warm winters cause blossoms to open weeks earlier than usual, emerging bees may arrive after peak nectar flow has already passed. Conversely, late frosts can destroy early blooms, leaving newly active insects without food at a critical moment in their life cycle. Shifting rainfall patterns further stress wildflower meadows by shortening the blooming window during dry summers.

Encouragingly, pollinator decline is one of the few ecological crises where local interventions yield rapid, measurable results. Planting native wildflower strips along field margins, reducing unnecessary mowing in municipal parks, leaving patches of bare, undisturbed soil for ground-nesting bees, and adopting integrated pest management can double wild bee numbers within just a few growing seasons. Urban balconies and roadside verges can also act as stepping stones connecting larger rural habitats. Because more than three-quarters of global food crops benefit to some degree from animal pollination—and because wild insects often pollinate orchards more effectively per visit than honeybees—safeguarding these small creatures is not merely an act of conservation; it is an essential investment in future food security and agricultural resilience.', NULL, 'Complete the summary using ONE WORD ONLY from the passage for each answer.

1. Large-scale ________ farming replaces diverse meadows with a single crop, leaving wild bees without enough food.', NULL, 'monoculture', 'Paragraph 2 refers to ''industrial monoculture—vast fields planted with a single crop''.', 'medium', 'ml-r-04-p5', 'The Quiet Crisis of Pollinator Decline', NULL),
('f1100000-0000-4000-8000-000000000088'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'When people picture pollination, they usually imagine managed honeybees bustling around wooden hives in commercial orchards. Yet ecologists emphasize that wild pollinators—including bumblebees, solitary mason bees, hoverflies, nocturnal moths, and certain flower-visiting beetles—carry out a substantial share of crop fertilization worldwide. Over the past three decades, long-term field surveys across Europe, North America, and parts of Asia have documented troubling drops in both the abundance and species diversity of these wild insects, raising urgent questions about how modern land use affects entire ecosystems.

No single culprit explains this decline; instead, wild pollinators face overlapping pressures that reinforce one another. The expansion of industrial monoculture—vast fields planted with a single crop such as wheat or maize—has replaced flower-rich meadows with uniform landscapes. For a solitary bee that emerges for only a few weeks each spring, a landscape devoid of wildflowers offers neither nectar for energy nor pollen for feeding larvae. Even when hedgerows survive, they are often fragmented into isolated patches too small to sustain viable populations.

Chemical pest control compounds the problem of habitat loss. Neonicotinoids, a class of systemic insecticides widely applied as seed coatings, are absorbed into the growing plant and appear in trace amounts within pollen and nectar. While low doses rarely kill bees outright, controlled trials show that chronic exposure impairs navigation, weakens immune responses, and reduces a queen''s ability to establish new colonies. Fungicides, once assumed harmless to insects, have also been found to increase bee susceptibility to lethal gut parasites.

Climate change introduces a subtler threat known as phenological mismatch. Many flowering plants rely on rising spring temperatures to trigger blooming, whereas some hibernating insects emerge according to day length or deeper soil warmth. When unseasonably warm winters cause blossoms to open weeks earlier than usual, emerging bees may arrive after peak nectar flow has already passed. Conversely, late frosts can destroy early blooms, leaving newly active insects without food at a critical moment in their life cycle. Shifting rainfall patterns further stress wildflower meadows by shortening the blooming window during dry summers.

Encouragingly, pollinator decline is one of the few ecological crises where local interventions yield rapid, measurable results. Planting native wildflower strips along field margins, reducing unnecessary mowing in municipal parks, leaving patches of bare, undisturbed soil for ground-nesting bees, and adopting integrated pest management can double wild bee numbers within just a few growing seasons. Urban balconies and roadside verges can also act as stepping stones connecting larger rural habitats. Because more than three-quarters of global food crops benefit to some degree from animal pollination—and because wild insects often pollinate orchards more effectively per visit than honeybees—safeguarding these small creatures is not merely an act of conservation; it is an essential investment in future food security and agricultural resilience.', NULL, '2. Trace amounts of neonicotinoid ________ can damage a bee''s navigation and immune system even without killing it immediately.', NULL, 'insecticides', 'Paragraph 3 describes neonicotinoids as ''a class of systemic insecticides''.', 'medium', 'ml-r-04-p5', 'The Quiet Crisis of Pollinator Decline', NULL),
('f1100000-0000-4000-8000-000000000089'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'When people picture pollination, they usually imagine managed honeybees bustling around wooden hives in commercial orchards. Yet ecologists emphasize that wild pollinators—including bumblebees, solitary mason bees, hoverflies, nocturnal moths, and certain flower-visiting beetles—carry out a substantial share of crop fertilization worldwide. Over the past three decades, long-term field surveys across Europe, North America, and parts of Asia have documented troubling drops in both the abundance and species diversity of these wild insects, raising urgent questions about how modern land use affects entire ecosystems.

No single culprit explains this decline; instead, wild pollinators face overlapping pressures that reinforce one another. The expansion of industrial monoculture—vast fields planted with a single crop such as wheat or maize—has replaced flower-rich meadows with uniform landscapes. For a solitary bee that emerges for only a few weeks each spring, a landscape devoid of wildflowers offers neither nectar for energy nor pollen for feeding larvae. Even when hedgerows survive, they are often fragmented into isolated patches too small to sustain viable populations.

Chemical pest control compounds the problem of habitat loss. Neonicotinoids, a class of systemic insecticides widely applied as seed coatings, are absorbed into the growing plant and appear in trace amounts within pollen and nectar. While low doses rarely kill bees outright, controlled trials show that chronic exposure impairs navigation, weakens immune responses, and reduces a queen''s ability to establish new colonies. Fungicides, once assumed harmless to insects, have also been found to increase bee susceptibility to lethal gut parasites.

Climate change introduces a subtler threat known as phenological mismatch. Many flowering plants rely on rising spring temperatures to trigger blooming, whereas some hibernating insects emerge according to day length or deeper soil warmth. When unseasonably warm winters cause blossoms to open weeks earlier than usual, emerging bees may arrive after peak nectar flow has already passed. Conversely, late frosts can destroy early blooms, leaving newly active insects without food at a critical moment in their life cycle. Shifting rainfall patterns further stress wildflower meadows by shortening the blooming window during dry summers.

Encouragingly, pollinator decline is one of the few ecological crises where local interventions yield rapid, measurable results. Planting native wildflower strips along field margins, reducing unnecessary mowing in municipal parks, leaving patches of bare, undisturbed soil for ground-nesting bees, and adopting integrated pest management can double wild bee numbers within just a few growing seasons. Urban balconies and roadside verges can also act as stepping stones connecting larger rural habitats. Because more than three-quarters of global food crops benefit to some degree from animal pollination—and because wild insects often pollinate orchards more effectively per visit than honeybees—safeguarding these small creatures is not merely an act of conservation; it is an essential investment in future food security and agricultural resilience.', NULL, '3. Rising temperatures can cause a timing mismatch when flowers open before hibernating ________ emerge.', NULL, 'insects', 'Paragraph 4 states that ''some hibernating insects emerge according to day length or deeper soil warmth''.', 'easy', 'ml-r-04-p5', 'The Quiet Crisis of Pollinator Decline', NULL),
('f1100000-0000-4000-8000-00000000008a'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'When people picture pollination, they usually imagine managed honeybees bustling around wooden hives in commercial orchards. Yet ecologists emphasize that wild pollinators—including bumblebees, solitary mason bees, hoverflies, nocturnal moths, and certain flower-visiting beetles—carry out a substantial share of crop fertilization worldwide. Over the past three decades, long-term field surveys across Europe, North America, and parts of Asia have documented troubling drops in both the abundance and species diversity of these wild insects, raising urgent questions about how modern land use affects entire ecosystems.

No single culprit explains this decline; instead, wild pollinators face overlapping pressures that reinforce one another. The expansion of industrial monoculture—vast fields planted with a single crop such as wheat or maize—has replaced flower-rich meadows with uniform landscapes. For a solitary bee that emerges for only a few weeks each spring, a landscape devoid of wildflowers offers neither nectar for energy nor pollen for feeding larvae. Even when hedgerows survive, they are often fragmented into isolated patches too small to sustain viable populations.

Chemical pest control compounds the problem of habitat loss. Neonicotinoids, a class of systemic insecticides widely applied as seed coatings, are absorbed into the growing plant and appear in trace amounts within pollen and nectar. While low doses rarely kill bees outright, controlled trials show that chronic exposure impairs navigation, weakens immune responses, and reduces a queen''s ability to establish new colonies. Fungicides, once assumed harmless to insects, have also been found to increase bee susceptibility to lethal gut parasites.

Climate change introduces a subtler threat known as phenological mismatch. Many flowering plants rely on rising spring temperatures to trigger blooming, whereas some hibernating insects emerge according to day length or deeper soil warmth. When unseasonably warm winters cause blossoms to open weeks earlier than usual, emerging bees may arrive after peak nectar flow has already passed. Conversely, late frosts can destroy early blooms, leaving newly active insects without food at a critical moment in their life cycle. Shifting rainfall patterns further stress wildflower meadows by shortening the blooming window during dry summers.

Encouragingly, pollinator decline is one of the few ecological crises where local interventions yield rapid, measurable results. Planting native wildflower strips along field margins, reducing unnecessary mowing in municipal parks, leaving patches of bare, undisturbed soil for ground-nesting bees, and adopting integrated pest management can double wild bee numbers within just a few growing seasons. Urban balconies and roadside verges can also act as stepping stones connecting larger rural habitats. Because more than three-quarters of global food crops benefit to some degree from animal pollination—and because wild insects often pollinate orchards more effectively per visit than honeybees—safeguarding these small creatures is not merely an act of conservation; it is an essential investment in future food security and agricultural resilience.', NULL, '4. Simple steps like cutting down on park mowing and planting native ________ strips can quickly boost wild bee populations.', NULL, 'wildflower', 'Paragraph 5 recommends ''Planting native wildflower strips along field margins''.', 'easy', 'ml-r-04-p5', 'The Quiet Crisis of Pollinator Decline', NULL),
('f1100000-0000-4000-8000-00000000008b'::uuid, 'multilevel', 'reading', 5, 'mcq', 'When people picture pollination, they usually imagine managed honeybees bustling around wooden hives in commercial orchards. Yet ecologists emphasize that wild pollinators—including bumblebees, solitary mason bees, hoverflies, nocturnal moths, and certain flower-visiting beetles—carry out a substantial share of crop fertilization worldwide. Over the past three decades, long-term field surveys across Europe, North America, and parts of Asia have documented troubling drops in both the abundance and species diversity of these wild insects, raising urgent questions about how modern land use affects entire ecosystems.

No single culprit explains this decline; instead, wild pollinators face overlapping pressures that reinforce one another. The expansion of industrial monoculture—vast fields planted with a single crop such as wheat or maize—has replaced flower-rich meadows with uniform landscapes. For a solitary bee that emerges for only a few weeks each spring, a landscape devoid of wildflowers offers neither nectar for energy nor pollen for feeding larvae. Even when hedgerows survive, they are often fragmented into isolated patches too small to sustain viable populations.

Chemical pest control compounds the problem of habitat loss. Neonicotinoids, a class of systemic insecticides widely applied as seed coatings, are absorbed into the growing plant and appear in trace amounts within pollen and nectar. While low doses rarely kill bees outright, controlled trials show that chronic exposure impairs navigation, weakens immune responses, and reduces a queen''s ability to establish new colonies. Fungicides, once assumed harmless to insects, have also been found to increase bee susceptibility to lethal gut parasites.

Climate change introduces a subtler threat known as phenological mismatch. Many flowering plants rely on rising spring temperatures to trigger blooming, whereas some hibernating insects emerge according to day length or deeper soil warmth. When unseasonably warm winters cause blossoms to open weeks earlier than usual, emerging bees may arrive after peak nectar flow has already passed. Conversely, late frosts can destroy early blooms, leaving newly active insects without food at a critical moment in their life cycle. Shifting rainfall patterns further stress wildflower meadows by shortening the blooming window during dry summers.

Encouragingly, pollinator decline is one of the few ecological crises where local interventions yield rapid, measurable results. Planting native wildflower strips along field margins, reducing unnecessary mowing in municipal parks, leaving patches of bare, undisturbed soil for ground-nesting bees, and adopting integrated pest management can double wild bee numbers within just a few growing seasons. Urban balconies and roadside verges can also act as stepping stones connecting larger rural habitats. Because more than three-quarters of global food crops benefit to some degree from animal pollination—and because wild insects often pollinate orchards more effectively per visit than honeybees—safeguarding these small creatures is not merely an act of conservation; it is an essential investment in future food security and agricultural resilience.', NULL, '5. Why does the author mention fungicides in the third paragraph?', '["A. To show they are an effective substitute for neonicotinoids","B. To demonstrate that chemicals once thought safe can still harm bees indirectly","C. To explain how farmers protect hedgerows from frost","D. To argue that gut parasites only affect managed honeybees"]'::jsonb, 'B. To demonstrate that chemicals once thought safe can still harm bees indirectly', 'Paragraph 3 notes that fungicides, ''once assumed harmless to insects,'' increase bee susceptibility to lethal gut parasites.', 'hard', 'ml-r-04-p5', 'The Quiet Crisis of Pollinator Decline', NULL),
('f1100000-0000-4000-8000-00000000008c'::uuid, 'multilevel', 'reading', 5, 'mcq', 'When people picture pollination, they usually imagine managed honeybees bustling around wooden hives in commercial orchards. Yet ecologists emphasize that wild pollinators—including bumblebees, solitary mason bees, hoverflies, nocturnal moths, and certain flower-visiting beetles—carry out a substantial share of crop fertilization worldwide. Over the past three decades, long-term field surveys across Europe, North America, and parts of Asia have documented troubling drops in both the abundance and species diversity of these wild insects, raising urgent questions about how modern land use affects entire ecosystems.

No single culprit explains this decline; instead, wild pollinators face overlapping pressures that reinforce one another. The expansion of industrial monoculture—vast fields planted with a single crop such as wheat or maize—has replaced flower-rich meadows with uniform landscapes. For a solitary bee that emerges for only a few weeks each spring, a landscape devoid of wildflowers offers neither nectar for energy nor pollen for feeding larvae. Even when hedgerows survive, they are often fragmented into isolated patches too small to sustain viable populations.

Chemical pest control compounds the problem of habitat loss. Neonicotinoids, a class of systemic insecticides widely applied as seed coatings, are absorbed into the growing plant and appear in trace amounts within pollen and nectar. While low doses rarely kill bees outright, controlled trials show that chronic exposure impairs navigation, weakens immune responses, and reduces a queen''s ability to establish new colonies. Fungicides, once assumed harmless to insects, have also been found to increase bee susceptibility to lethal gut parasites.

Climate change introduces a subtler threat known as phenological mismatch. Many flowering plants rely on rising spring temperatures to trigger blooming, whereas some hibernating insects emerge according to day length or deeper soil warmth. When unseasonably warm winters cause blossoms to open weeks earlier than usual, emerging bees may arrive after peak nectar flow has already passed. Conversely, late frosts can destroy early blooms, leaving newly active insects without food at a critical moment in their life cycle. Shifting rainfall patterns further stress wildflower meadows by shortening the blooming window during dry summers.

Encouragingly, pollinator decline is one of the few ecological crises where local interventions yield rapid, measurable results. Planting native wildflower strips along field margins, reducing unnecessary mowing in municipal parks, leaving patches of bare, undisturbed soil for ground-nesting bees, and adopting integrated pest management can double wild bee numbers within just a few growing seasons. Urban balconies and roadside verges can also act as stepping stones connecting larger rural habitats. Because more than three-quarters of global food crops benefit to some degree from animal pollination—and because wild insects often pollinate orchards more effectively per visit than honeybees—safeguarding these small creatures is not merely an act of conservation; it is an essential investment in future food security and agricultural resilience.', NULL, '6. What is the overall tone of the final paragraph?', '["A. Cautiously optimistic about practical recovery measures","B. Doubtful that local parks can support native insects","C. Critical of farmers who grow food crops for export","D. Resigned to the permanent loss of wild pollinators"]'::jsonb, 'A. Cautiously optimistic about practical recovery measures', 'The final paragraph opens with ''Encouragingly'' and highlights that local interventions yield ''rapid, measurable results.''', 'medium', 'ml-r-04-p5', 'The Quiet Crisis of Pollinator Decline', NULL)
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
