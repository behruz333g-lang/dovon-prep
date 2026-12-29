-- Multilevel Reading Paper 6 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1100000-0000-4000-8000-0000000000b0'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Across crowded metropolises, flat concrete rooftops and neglected vacant lots are being transformed into productive urban gardens. Using raised wooden [1]__________ filled with lightweight compost, city residents cultivate tomatoes, herbs, and leafy greens just steps away from their apartments. Because produce is harvested hours before it reaches the dinner table, rooftop vegetables retain more [2]__________ and flavor than crops shipped across continents.

Urban farms also deliver practical environmental benefits to the buildings beneath them. A layer of soil and living plants absorbs solar radiation, keeping top-floor apartments noticeably [3]__________ during summer heatwaves and cutting monthly air-conditioning bills for residents. During heavy storms, deep garden beds soak up excess [4]__________, reducing pressure on overwhelmed street drains and preventing minor neighborhood flooding.

Social researchers note that community gardens do more than supply fresh food. Neighbors of different ages and backgrounds work side by side, sharing seeds, tools, and cooking [5]__________. Local schools frequently bring students to these green spaces for hands-on science lessons about insects, soil health, and [6]__________ cycles, helping young city dwellers reconnect with how their meals are grown and encouraging healthier eating habits across entire neighborhoods.', NULL, 'Blank [1]: Complete the text using ONE WORD ONLY.', NULL, 'beds', '''Raised wooden beds'' is the standard gardening term for framed soil planters.', 'easy', 'ml-r-06-p1', 'Growing Food on City Rooftops', NULL),
('f1100000-0000-4000-8000-0000000000b1'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Across crowded metropolises, flat concrete rooftops and neglected vacant lots are being transformed into productive urban gardens. Using raised wooden [1]__________ filled with lightweight compost, city residents cultivate tomatoes, herbs, and leafy greens just steps away from their apartments. Because produce is harvested hours before it reaches the dinner table, rooftop vegetables retain more [2]__________ and flavor than crops shipped across continents.

Urban farms also deliver practical environmental benefits to the buildings beneath them. A layer of soil and living plants absorbs solar radiation, keeping top-floor apartments noticeably [3]__________ during summer heatwaves and cutting monthly air-conditioning bills for residents. During heavy storms, deep garden beds soak up excess [4]__________, reducing pressure on overwhelmed street drains and preventing minor neighborhood flooding.

Social researchers note that community gardens do more than supply fresh food. Neighbors of different ages and backgrounds work side by side, sharing seeds, tools, and cooking [5]__________. Local schools frequently bring students to these green spaces for hands-on science lessons about insects, soil health, and [6]__________ cycles, helping young city dwellers reconnect with how their meals are grown and encouraging healthier eating habits across entire neighborhoods.', NULL, 'Blank [2]: Complete the text using ONE WORD ONLY.', NULL, 'nutrients', 'Freshly harvested vegetables retain more ''nutrients'' (vitamins/minerals) and flavor than long-distance shipped produce.', 'easy', 'ml-r-06-p1', 'Growing Food on City Rooftops', NULL),
('f1100000-0000-4000-8000-0000000000b2'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Across crowded metropolises, flat concrete rooftops and neglected vacant lots are being transformed into productive urban gardens. Using raised wooden [1]__________ filled with lightweight compost, city residents cultivate tomatoes, herbs, and leafy greens just steps away from their apartments. Because produce is harvested hours before it reaches the dinner table, rooftop vegetables retain more [2]__________ and flavor than crops shipped across continents.

Urban farms also deliver practical environmental benefits to the buildings beneath them. A layer of soil and living plants absorbs solar radiation, keeping top-floor apartments noticeably [3]__________ during summer heatwaves and cutting monthly air-conditioning bills for residents. During heavy storms, deep garden beds soak up excess [4]__________, reducing pressure on overwhelmed street drains and preventing minor neighborhood flooding.

Social researchers note that community gardens do more than supply fresh food. Neighbors of different ages and backgrounds work side by side, sharing seeds, tools, and cooking [5]__________. Local schools frequently bring students to these green spaces for hands-on science lessons about insects, soil health, and [6]__________ cycles, helping young city dwellers reconnect with how their meals are grown and encouraging healthier eating habits across entire neighborhoods.', NULL, 'Blank [3]: Complete the text using ONE WORD ONLY.', NULL, 'cooler', 'Absorbing solar radiation keeps top-floor apartments ''cooler'' during heatwaves, lowering air-conditioning bills.', 'easy', 'ml-r-06-p1', 'Growing Food on City Rooftops', NULL),
('f1100000-0000-4000-8000-0000000000b3'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Across crowded metropolises, flat concrete rooftops and neglected vacant lots are being transformed into productive urban gardens. Using raised wooden [1]__________ filled with lightweight compost, city residents cultivate tomatoes, herbs, and leafy greens just steps away from their apartments. Because produce is harvested hours before it reaches the dinner table, rooftop vegetables retain more [2]__________ and flavor than crops shipped across continents.

Urban farms also deliver practical environmental benefits to the buildings beneath them. A layer of soil and living plants absorbs solar radiation, keeping top-floor apartments noticeably [3]__________ during summer heatwaves and cutting monthly air-conditioning bills for residents. During heavy storms, deep garden beds soak up excess [4]__________, reducing pressure on overwhelmed street drains and preventing minor neighborhood flooding.

Social researchers note that community gardens do more than supply fresh food. Neighbors of different ages and backgrounds work side by side, sharing seeds, tools, and cooking [5]__________. Local schools frequently bring students to these green spaces for hands-on science lessons about insects, soil health, and [6]__________ cycles, helping young city dwellers reconnect with how their meals are grown and encouraging healthier eating habits across entire neighborhoods.', NULL, 'Blank [4]: Complete the text using ONE WORD ONLY.', NULL, 'rainwater', 'During heavy storms, garden soil soaks up excess ''rainwater'' before it floods street drains.', 'easy', 'ml-r-06-p1', 'Growing Food on City Rooftops', NULL),
('f1100000-0000-4000-8000-0000000000b4'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Across crowded metropolises, flat concrete rooftops and neglected vacant lots are being transformed into productive urban gardens. Using raised wooden [1]__________ filled with lightweight compost, city residents cultivate tomatoes, herbs, and leafy greens just steps away from their apartments. Because produce is harvested hours before it reaches the dinner table, rooftop vegetables retain more [2]__________ and flavor than crops shipped across continents.

Urban farms also deliver practical environmental benefits to the buildings beneath them. A layer of soil and living plants absorbs solar radiation, keeping top-floor apartments noticeably [3]__________ during summer heatwaves and cutting monthly air-conditioning bills for residents. During heavy storms, deep garden beds soak up excess [4]__________, reducing pressure on overwhelmed street drains and preventing minor neighborhood flooding.

Social researchers note that community gardens do more than supply fresh food. Neighbors of different ages and backgrounds work side by side, sharing seeds, tools, and cooking [5]__________. Local schools frequently bring students to these green spaces for hands-on science lessons about insects, soil health, and [6]__________ cycles, helping young city dwellers reconnect with how their meals are grown and encouraging healthier eating habits across entire neighborhoods.', NULL, 'Blank [5]: Complete the text using ONE WORD ONLY.', NULL, 'recipes', 'Gardeners share seeds, tools, and cooking ''recipes'' with their neighbors.', 'easy', 'ml-r-06-p1', 'Growing Food on City Rooftops', NULL),
('f1100000-0000-4000-8000-0000000000b5'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Across crowded metropolises, flat concrete rooftops and neglected vacant lots are being transformed into productive urban gardens. Using raised wooden [1]__________ filled with lightweight compost, city residents cultivate tomatoes, herbs, and leafy greens just steps away from their apartments. Because produce is harvested hours before it reaches the dinner table, rooftop vegetables retain more [2]__________ and flavor than crops shipped across continents.

Urban farms also deliver practical environmental benefits to the buildings beneath them. A layer of soil and living plants absorbs solar radiation, keeping top-floor apartments noticeably [3]__________ during summer heatwaves and cutting monthly air-conditioning bills for residents. During heavy storms, deep garden beds soak up excess [4]__________, reducing pressure on overwhelmed street drains and preventing minor neighborhood flooding.

Social researchers note that community gardens do more than supply fresh food. Neighbors of different ages and backgrounds work side by side, sharing seeds, tools, and cooking [5]__________. Local schools frequently bring students to these green spaces for hands-on science lessons about insects, soil health, and [6]__________ cycles, helping young city dwellers reconnect with how their meals are grown and encouraging healthier eating habits across entire neighborhoods.', NULL, 'Blank [6]: Complete the text using ONE WORD ONLY.', NULL, 'plant', '''Plant cycles'' (or growth cycles) fits science lessons alongside insects in a garden.', 'medium', 'ml-r-06-p1', 'Growing Food on City Rooftops', NULL),
('f1100000-0000-4000-8000-0000000000b6'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten museum tours (A–J) and match each visitor (1–8) to the most suitable tour.

A. Glazed Earth: Silk Road Ceramics (90 minutes)
Daily at 11:00. Explores blue-and-white porcelain and medieval pottery. Step-free elevator access throughout. Audio headsets available in Uzbek, Russian, and English.

B. Starlight & Astrolabes (60 minutes)
Tuesday and Thursday evenings at 18:30. Covers ancient astronomical instruments and star maps. Includes a rooftop telescope viewing session if skies are clear. Not suitable for children under 12.

C. Threads of Oasis (75 minutes)
Weekends at 14:00. Highlights traditional ikat weaving and embroidered robes. Ends with a 20-minute hands-on fabric dyeing demonstration. Small groups capped at 10 people.

D. Giants of the Cretaceous (45 minutes)
Saturdays and Sundays at 10:30. Designed especially for families with young children (ages 5–10). Interactive fossil touch-table and quiz booklet included.

E. Concrete & Canvas: 20th-Century Art (90 minutes)
Fridays at 17:00. Examines modernist painting and brutalist architecture models. Led by a senior curator; includes lively group discussion. No photography permitted in the gallery.

F. Coins of the Caravans (60 minutes)
Wednesdays at 15:00. Focuses on silver and gold coinage from ancient trade empires. Magnifying glasses provided at each display case. Quiet, lecture-style pace for serious history enthusiasts.

G. Twilight Behind the Scenes (120 minutes)
First Saturday of each month at 19:00. Exclusive access to the conservation laboratory where specialists restore damaged manuscripts. Requires closed-toe shoes and advance security registration.

H. Echoes of Bronze (60 minutes)
Daily at 13:00. Walks through ancient weaponry, ceremonial cauldrons, and early metallurgy. Tactile replica objects available for visitors with visual impairments.

I. Miniature Worlds (50 minutes)
Mondays and Wednesdays at 11:30. Showcases illuminated book paintings and calligraphy tools. Free for university art students; complimentary postcard set at the exit.

J. Soundscapes of Heritage (75 minutes)
Sundays at 16:00. Features traditional dutar and tanbur instruments alongside live five-minute musical performances by conservatory students. Wheelchair accessible.', NULL, '1. Dilshod is taking his seven-year-old son to the museum on Sunday morning. He wants a short, interactive tour where kids can touch real fossils.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'D', 'Giants of the Cretaceous (D) runs Sunday mornings at 10:30 for ages 5–10, lasts 45 minutes, and includes a fossil touch-table.', 'medium', 'ml-r-06-p2', 'National Museum Guided Tours', NULL),
('f1100000-0000-4000-8000-0000000000b7'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten museum tours (A–J) and match each visitor (1–8) to the most suitable tour.

A. Glazed Earth: Silk Road Ceramics (90 minutes)
Daily at 11:00. Explores blue-and-white porcelain and medieval pottery. Step-free elevator access throughout. Audio headsets available in Uzbek, Russian, and English.

B. Starlight & Astrolabes (60 minutes)
Tuesday and Thursday evenings at 18:30. Covers ancient astronomical instruments and star maps. Includes a rooftop telescope viewing session if skies are clear. Not suitable for children under 12.

C. Threads of Oasis (75 minutes)
Weekends at 14:00. Highlights traditional ikat weaving and embroidered robes. Ends with a 20-minute hands-on fabric dyeing demonstration. Small groups capped at 10 people.

D. Giants of the Cretaceous (45 minutes)
Saturdays and Sundays at 10:30. Designed especially for families with young children (ages 5–10). Interactive fossil touch-table and quiz booklet included.

E. Concrete & Canvas: 20th-Century Art (90 minutes)
Fridays at 17:00. Examines modernist painting and brutalist architecture models. Led by a senior curator; includes lively group discussion. No photography permitted in the gallery.

F. Coins of the Caravans (60 minutes)
Wednesdays at 15:00. Focuses on silver and gold coinage from ancient trade empires. Magnifying glasses provided at each display case. Quiet, lecture-style pace for serious history enthusiasts.

G. Twilight Behind the Scenes (120 minutes)
First Saturday of each month at 19:00. Exclusive access to the conservation laboratory where specialists restore damaged manuscripts. Requires closed-toe shoes and advance security registration.

H. Echoes of Bronze (60 minutes)
Daily at 13:00. Walks through ancient weaponry, ceremonial cauldrons, and early metallurgy. Tactile replica objects available for visitors with visual impairments.

I. Miniature Worlds (50 minutes)
Mondays and Wednesdays at 11:30. Showcases illuminated book paintings and calligraphy tools. Free for university art students; complimentary postcard set at the exit.

J. Soundscapes of Heritage (75 minutes)
Sundays at 16:00. Features traditional dutar and tanbur instruments alongside live five-minute musical performances by conservatory students. Wheelchair accessible.', NULL, '2. Gulnora uses a wheelchair and wants to learn about medieval ceramics on a weekday morning. She prefers listening to commentary in Uzbek.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'A', 'Glazed Earth (A) runs daily at 11:00, covers medieval pottery/ceramics, has step-free elevator access, and offers Uzbek audio headsets.', 'medium', 'ml-r-06-p2', 'National Museum Guided Tours', NULL),
('f1100000-0000-4000-8000-0000000000b8'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten museum tours (A–J) and match each visitor (1–8) to the most suitable tour.

A. Glazed Earth: Silk Road Ceramics (90 minutes)
Daily at 11:00. Explores blue-and-white porcelain and medieval pottery. Step-free elevator access throughout. Audio headsets available in Uzbek, Russian, and English.

B. Starlight & Astrolabes (60 minutes)
Tuesday and Thursday evenings at 18:30. Covers ancient astronomical instruments and star maps. Includes a rooftop telescope viewing session if skies are clear. Not suitable for children under 12.

C. Threads of Oasis (75 minutes)
Weekends at 14:00. Highlights traditional ikat weaving and embroidered robes. Ends with a 20-minute hands-on fabric dyeing demonstration. Small groups capped at 10 people.

D. Giants of the Cretaceous (45 minutes)
Saturdays and Sundays at 10:30. Designed especially for families with young children (ages 5–10). Interactive fossil touch-table and quiz booklet included.

E. Concrete & Canvas: 20th-Century Art (90 minutes)
Fridays at 17:00. Examines modernist painting and brutalist architecture models. Led by a senior curator; includes lively group discussion. No photography permitted in the gallery.

F. Coins of the Caravans (60 minutes)
Wednesdays at 15:00. Focuses on silver and gold coinage from ancient trade empires. Magnifying glasses provided at each display case. Quiet, lecture-style pace for serious history enthusiasts.

G. Twilight Behind the Scenes (120 minutes)
First Saturday of each month at 19:00. Exclusive access to the conservation laboratory where specialists restore damaged manuscripts. Requires closed-toe shoes and advance security registration.

H. Echoes of Bronze (60 minutes)
Daily at 13:00. Walks through ancient weaponry, ceremonial cauldrons, and early metallurgy. Tactile replica objects available for visitors with visual impairments.

I. Miniature Worlds (50 minutes)
Mondays and Wednesdays at 11:30. Showcases illuminated book paintings and calligraphy tools. Free for university art students; complimentary postcard set at the exit.

J. Soundscapes of Heritage (75 minutes)
Sundays at 16:00. Features traditional dutar and tanbur instruments alongside live five-minute musical performances by conservatory students. Wheelchair accessible.', NULL, '3. Otabek works until 17:30 on weekdays and is fascinated by ancient astronomy. He would love to look through a telescope on a Thursday evening.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'B', 'Starlight & Astrolabes (B) runs Thursday evenings at 18:30, covers ancient astronomy, and includes rooftop telescope viewing.', 'medium', 'ml-r-06-p2', 'National Museum Guided Tours', NULL),
('f1100000-0000-4000-8000-0000000000b9'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten museum tours (A–J) and match each visitor (1–8) to the most suitable tour.

A. Glazed Earth: Silk Road Ceramics (90 minutes)
Daily at 11:00. Explores blue-and-white porcelain and medieval pottery. Step-free elevator access throughout. Audio headsets available in Uzbek, Russian, and English.

B. Starlight & Astrolabes (60 minutes)
Tuesday and Thursday evenings at 18:30. Covers ancient astronomical instruments and star maps. Includes a rooftop telescope viewing session if skies are clear. Not suitable for children under 12.

C. Threads of Oasis (75 minutes)
Weekends at 14:00. Highlights traditional ikat weaving and embroidered robes. Ends with a 20-minute hands-on fabric dyeing demonstration. Small groups capped at 10 people.

D. Giants of the Cretaceous (45 minutes)
Saturdays and Sundays at 10:30. Designed especially for families with young children (ages 5–10). Interactive fossil touch-table and quiz booklet included.

E. Concrete & Canvas: 20th-Century Art (90 minutes)
Fridays at 17:00. Examines modernist painting and brutalist architecture models. Led by a senior curator; includes lively group discussion. No photography permitted in the gallery.

F. Coins of the Caravans (60 minutes)
Wednesdays at 15:00. Focuses on silver and gold coinage from ancient trade empires. Magnifying glasses provided at each display case. Quiet, lecture-style pace for serious history enthusiasts.

G. Twilight Behind the Scenes (120 minutes)
First Saturday of each month at 19:00. Exclusive access to the conservation laboratory where specialists restore damaged manuscripts. Requires closed-toe shoes and advance security registration.

H. Echoes of Bronze (60 minutes)
Daily at 13:00. Walks through ancient weaponry, ceremonial cauldrons, and early metallurgy. Tactile replica objects available for visitors with visual impairments.

I. Miniature Worlds (50 minutes)
Mondays and Wednesdays at 11:30. Showcases illuminated book paintings and calligraphy tools. Free for university art students; complimentary postcard set at the exit.

J. Soundscapes of Heritage (75 minutes)
Sundays at 16:00. Features traditional dutar and tanbur instruments alongside live five-minute musical performances by conservatory students. Wheelchair accessible.', NULL, '4. Zarina studies textile design and is only free on weekends. She wants a small-group tour that includes a practical dyeing demonstration.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'C', 'Threads of Oasis (C) runs on weekends, caps groups at 10, and ends with a hands-on fabric dyeing demonstration.', 'medium', 'ml-r-06-p2', 'National Museum Guided Tours', NULL),
('f1100000-0000-4000-8000-0000000000ba'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten museum tours (A–J) and match each visitor (1–8) to the most suitable tour.

A. Glazed Earth: Silk Road Ceramics (90 minutes)
Daily at 11:00. Explores blue-and-white porcelain and medieval pottery. Step-free elevator access throughout. Audio headsets available in Uzbek, Russian, and English.

B. Starlight & Astrolabes (60 minutes)
Tuesday and Thursday evenings at 18:30. Covers ancient astronomical instruments and star maps. Includes a rooftop telescope viewing session if skies are clear. Not suitable for children under 12.

C. Threads of Oasis (75 minutes)
Weekends at 14:00. Highlights traditional ikat weaving and embroidered robes. Ends with a 20-minute hands-on fabric dyeing demonstration. Small groups capped at 10 people.

D. Giants of the Cretaceous (45 minutes)
Saturdays and Sundays at 10:30. Designed especially for families with young children (ages 5–10). Interactive fossil touch-table and quiz booklet included.

E. Concrete & Canvas: 20th-Century Art (90 minutes)
Fridays at 17:00. Examines modernist painting and brutalist architecture models. Led by a senior curator; includes lively group discussion. No photography permitted in the gallery.

F. Coins of the Caravans (60 minutes)
Wednesdays at 15:00. Focuses on silver and gold coinage from ancient trade empires. Magnifying glasses provided at each display case. Quiet, lecture-style pace for serious history enthusiasts.

G. Twilight Behind the Scenes (120 minutes)
First Saturday of each month at 19:00. Exclusive access to the conservation laboratory where specialists restore damaged manuscripts. Requires closed-toe shoes and advance security registration.

H. Echoes of Bronze (60 minutes)
Daily at 13:00. Walks through ancient weaponry, ceremonial cauldrons, and early metallurgy. Tactile replica objects available for visitors with visual impairments.

I. Miniature Worlds (50 minutes)
Mondays and Wednesdays at 11:30. Showcases illuminated book paintings and calligraphy tools. Free for university art students; complimentary postcard set at the exit.

J. Soundscapes of Heritage (75 minutes)
Sundays at 16:00. Features traditional dutar and tanbur instruments alongside live five-minute musical performances by conservatory students. Wheelchair accessible.', NULL, '5. Shohruh is an art history student who wants to see calligraphy and miniature paintings on Monday morning without paying an entry fee.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'I', 'Miniature Worlds (I) runs Mondays at 11:30, showcases calligraphy and miniature paintings, and is free for university art students.', 'medium', 'ml-r-06-p2', 'National Museum Guided Tours', NULL),
('f1100000-0000-4000-8000-0000000000bb'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten museum tours (A–J) and match each visitor (1–8) to the most suitable tour.

A. Glazed Earth: Silk Road Ceramics (90 minutes)
Daily at 11:00. Explores blue-and-white porcelain and medieval pottery. Step-free elevator access throughout. Audio headsets available in Uzbek, Russian, and English.

B. Starlight & Astrolabes (60 minutes)
Tuesday and Thursday evenings at 18:30. Covers ancient astronomical instruments and star maps. Includes a rooftop telescope viewing session if skies are clear. Not suitable for children under 12.

C. Threads of Oasis (75 minutes)
Weekends at 14:00. Highlights traditional ikat weaving and embroidered robes. Ends with a 20-minute hands-on fabric dyeing demonstration. Small groups capped at 10 people.

D. Giants of the Cretaceous (45 minutes)
Saturdays and Sundays at 10:30. Designed especially for families with young children (ages 5–10). Interactive fossil touch-table and quiz booklet included.

E. Concrete & Canvas: 20th-Century Art (90 minutes)
Fridays at 17:00. Examines modernist painting and brutalist architecture models. Led by a senior curator; includes lively group discussion. No photography permitted in the gallery.

F. Coins of the Caravans (60 minutes)
Wednesdays at 15:00. Focuses on silver and gold coinage from ancient trade empires. Magnifying glasses provided at each display case. Quiet, lecture-style pace for serious history enthusiasts.

G. Twilight Behind the Scenes (120 minutes)
First Saturday of each month at 19:00. Exclusive access to the conservation laboratory where specialists restore damaged manuscripts. Requires closed-toe shoes and advance security registration.

H. Echoes of Bronze (60 minutes)
Daily at 13:00. Walks through ancient weaponry, ceremonial cauldrons, and early metallurgy. Tactile replica objects available for visitors with visual impairments.

I. Miniature Worlds (50 minutes)
Mondays and Wednesdays at 11:30. Showcases illuminated book paintings and calligraphy tools. Free for university art students; complimentary postcard set at the exit.

J. Soundscapes of Heritage (75 minutes)
Sundays at 16:00. Features traditional dutar and tanbur instruments alongside live five-minute musical performances by conservatory students. Wheelchair accessible.', NULL, '6. Nodira is a retired librarian who wants to see how museum specialists repair old manuscripts. She is happy to register ahead for an evening weekend visit.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'G', 'Twilight Behind the Scenes (G) runs Saturday evenings, visits the manuscript conservation lab, and requires advance registration.', 'medium', 'ml-r-06-p2', 'National Museum Guided Tours', NULL),
('f1100000-0000-4000-8000-0000000000bc'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten museum tours (A–J) and match each visitor (1–8) to the most suitable tour.

A. Glazed Earth: Silk Road Ceramics (90 minutes)
Daily at 11:00. Explores blue-and-white porcelain and medieval pottery. Step-free elevator access throughout. Audio headsets available in Uzbek, Russian, and English.

B. Starlight & Astrolabes (60 minutes)
Tuesday and Thursday evenings at 18:30. Covers ancient astronomical instruments and star maps. Includes a rooftop telescope viewing session if skies are clear. Not suitable for children under 12.

C. Threads of Oasis (75 minutes)
Weekends at 14:00. Highlights traditional ikat weaving and embroidered robes. Ends with a 20-minute hands-on fabric dyeing demonstration. Small groups capped at 10 people.

D. Giants of the Cretaceous (45 minutes)
Saturdays and Sundays at 10:30. Designed especially for families with young children (ages 5–10). Interactive fossil touch-table and quiz booklet included.

E. Concrete & Canvas: 20th-Century Art (90 minutes)
Fridays at 17:00. Examines modernist painting and brutalist architecture models. Led by a senior curator; includes lively group discussion. No photography permitted in the gallery.

F. Coins of the Caravans (60 minutes)
Wednesdays at 15:00. Focuses on silver and gold coinage from ancient trade empires. Magnifying glasses provided at each display case. Quiet, lecture-style pace for serious history enthusiasts.

G. Twilight Behind the Scenes (120 minutes)
First Saturday of each month at 19:00. Exclusive access to the conservation laboratory where specialists restore damaged manuscripts. Requires closed-toe shoes and advance security registration.

H. Echoes of Bronze (60 minutes)
Daily at 13:00. Walks through ancient weaponry, ceremonial cauldrons, and early metallurgy. Tactile replica objects available for visitors with visual impairments.

I. Miniature Worlds (50 minutes)
Mondays and Wednesdays at 11:30. Showcases illuminated book paintings and calligraphy tools. Free for university art students; complimentary postcard set at the exit.

J. Soundscapes of Heritage (75 minutes)
Sundays at 16:00. Features traditional dutar and tanbur instruments alongside live five-minute musical performances by conservatory students. Wheelchair accessible.', NULL, '7. Akmal loves classical folk music and wants to hear live traditional instruments on a Sunday afternoon. He is accompanying a friend who uses a wheelchair.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'J', 'Soundscapes of Heritage (J) runs Sundays at 16:00, features live dutar and tanbur performances, and is wheelchair accessible.', 'medium', 'ml-r-06-p2', 'National Museum Guided Tours', NULL),
('f1100000-0000-4000-8000-0000000000bd'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten museum tours (A–J) and match each visitor (1–8) to the most suitable tour.

A. Glazed Earth: Silk Road Ceramics (90 minutes)
Daily at 11:00. Explores blue-and-white porcelain and medieval pottery. Step-free elevator access throughout. Audio headsets available in Uzbek, Russian, and English.

B. Starlight & Astrolabes (60 minutes)
Tuesday and Thursday evenings at 18:30. Covers ancient astronomical instruments and star maps. Includes a rooftop telescope viewing session if skies are clear. Not suitable for children under 12.

C. Threads of Oasis (75 minutes)
Weekends at 14:00. Highlights traditional ikat weaving and embroidered robes. Ends with a 20-minute hands-on fabric dyeing demonstration. Small groups capped at 10 people.

D. Giants of the Cretaceous (45 minutes)
Saturdays and Sundays at 10:30. Designed especially for families with young children (ages 5–10). Interactive fossil touch-table and quiz booklet included.

E. Concrete & Canvas: 20th-Century Art (90 minutes)
Fridays at 17:00. Examines modernist painting and brutalist architecture models. Led by a senior curator; includes lively group discussion. No photography permitted in the gallery.

F. Coins of the Caravans (60 minutes)
Wednesdays at 15:00. Focuses on silver and gold coinage from ancient trade empires. Magnifying glasses provided at each display case. Quiet, lecture-style pace for serious history enthusiasts.

G. Twilight Behind the Scenes (120 minutes)
First Saturday of each month at 19:00. Exclusive access to the conservation laboratory where specialists restore damaged manuscripts. Requires closed-toe shoes and advance security registration.

H. Echoes of Bronze (60 minutes)
Daily at 13:00. Walks through ancient weaponry, ceremonial cauldrons, and early metallurgy. Tactile replica objects available for visitors with visual impairments.

I. Miniature Worlds (50 minutes)
Mondays and Wednesdays at 11:30. Showcases illuminated book paintings and calligraphy tools. Free for university art students; complimentary postcard set at the exit.

J. Soundscapes of Heritage (75 minutes)
Sundays at 16:00. Features traditional dutar and tanbur instruments alongside live five-minute musical performances by conservatory students. Wheelchair accessible.', NULL, '8. Feruza is a numismatics collector who wants a quiet, detailed look at ancient silver coins on a Wednesday afternoon.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'F', 'Coins of the Caravans (F) runs Wednesdays at 15:00, focuses on ancient coinage with magnifying glasses, and has a quiet pace.', 'medium', 'ml-r-06-p2', 'National Museum Guided Tours', NULL),
('f1100000-0000-4000-8000-0000000000be'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Environmental risks of black soot on sea ice
B. Shorter voyages between East Asia and Europe
C. Why icebreakers remain essential for commercial ships
D. International safety rules for polar waters
E. Gaps in emergency rescue along remote coasts
F. Drilling for natural gas beneath thawing tundra
G. How melting permafrost damages railway lines
H. Shrinking summer ice opens seasonal corridors

Paragraph I
For centuries, the frozen Arctic Ocean barred commercial vessels from sailing directly across the top of the globe. Over the past four decades, however, satellite measurements have recorded a steep decline in both the area and thickness of summer sea ice. Each September, open-water channels along the northern Eurasian coast and through the Canadian archipelago stay ice-free weeks longer than they did in the 1980s, turning once-legendary passages into seasonal shipping lanes.

Paragraph II
The primary commercial attraction of Arctic routes is simple geometry. A container ship traveling from Yokohama or Shanghai to Rotterdam via the Suez Canal covers roughly 21,000 kilometers. By sailing north along the Russian Arctic coast instead, the same vessel can trim the journey by more than a third, saving ten to fourteen days at sea and burning substantially less bunker fuel per voyage.

Paragraph III
Yet "ice-free" does not mean risk-free. Shifting winds can drive thick multi-year floes back into narrow straits within hours, trapping ordinary cargo hulls. Consequently, merchant ships transiting polar waters must hire powerful nuclear- or diesel-powered icebreakers to carve open leads ahead of them. Because these escort fees and specialized hull insurance are expensive, only high-value or time-sensitive cargoes currently find the northern shortcut profitable.

Paragraph IV
Beyond economic calculations, scientists warn that increased ship traffic accelerates regional warming. Diesel engines emit tiny particles of black carbon—essentially soot—that settle onto bright white snow and ice. Whereas clean snow reflects most incoming sunlight back into space, darkened surfaces absorb heat, causing nearby ice to melt even faster and creating a self-reinforcing warming loop.

Paragraph V
Operating thousands of kilometers from major ports also exposes severe logistical weaknesses. Along vast stretches of Arctic coastline, deep-water harbors, accurate nautical charts, and satellite communications remain sparse. If a vessel suffers engine failure or an oil spill during an autumn storm, rescue helicopters and cleanup barges may take days to arrive—a delay that freezing temperatures make especially dangerous for crews and wildlife alike.

Paragraph VI
To address these hazards, the International Maritime Organization adopted the mandatory Polar Code in 2017. The treaty requires vessels entering high-latitude waters to carry reinforced hulls, cold-weather survival gear, and officers trained specifically in ice navigation. It also bans the discharge of untreated oil and plastic waste, establishing a baseline legal framework as polar traffic slowly grows.', NULL, 'Paragraph I', '["A","B","C","D","E","F","G","H"]'::jsonb, 'H', 'Paragraph I describes how declining summer sea ice has opened seasonal shipping corridors.', 'medium', 'ml-r-06-p3', 'Navigating the Changing Arctic', NULL),
('f1100000-0000-4000-8000-0000000000bf'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Environmental risks of black soot on sea ice
B. Shorter voyages between East Asia and Europe
C. Why icebreakers remain essential for commercial ships
D. International safety rules for polar waters
E. Gaps in emergency rescue along remote coasts
F. Drilling for natural gas beneath thawing tundra
G. How melting permafrost damages railway lines
H. Shrinking summer ice opens seasonal corridors

Paragraph I
For centuries, the frozen Arctic Ocean barred commercial vessels from sailing directly across the top of the globe. Over the past four decades, however, satellite measurements have recorded a steep decline in both the area and thickness of summer sea ice. Each September, open-water channels along the northern Eurasian coast and through the Canadian archipelago stay ice-free weeks longer than they did in the 1980s, turning once-legendary passages into seasonal shipping lanes.

Paragraph II
The primary commercial attraction of Arctic routes is simple geometry. A container ship traveling from Yokohama or Shanghai to Rotterdam via the Suez Canal covers roughly 21,000 kilometers. By sailing north along the Russian Arctic coast instead, the same vessel can trim the journey by more than a third, saving ten to fourteen days at sea and burning substantially less bunker fuel per voyage.

Paragraph III
Yet "ice-free" does not mean risk-free. Shifting winds can drive thick multi-year floes back into narrow straits within hours, trapping ordinary cargo hulls. Consequently, merchant ships transiting polar waters must hire powerful nuclear- or diesel-powered icebreakers to carve open leads ahead of them. Because these escort fees and specialized hull insurance are expensive, only high-value or time-sensitive cargoes currently find the northern shortcut profitable.

Paragraph IV
Beyond economic calculations, scientists warn that increased ship traffic accelerates regional warming. Diesel engines emit tiny particles of black carbon—essentially soot—that settle onto bright white snow and ice. Whereas clean snow reflects most incoming sunlight back into space, darkened surfaces absorb heat, causing nearby ice to melt even faster and creating a self-reinforcing warming loop.

Paragraph V
Operating thousands of kilometers from major ports also exposes severe logistical weaknesses. Along vast stretches of Arctic coastline, deep-water harbors, accurate nautical charts, and satellite communications remain sparse. If a vessel suffers engine failure or an oil spill during an autumn storm, rescue helicopters and cleanup barges may take days to arrive—a delay that freezing temperatures make especially dangerous for crews and wildlife alike.

Paragraph VI
To address these hazards, the International Maritime Organization adopted the mandatory Polar Code in 2017. The treaty requires vessels entering high-latitude waters to carry reinforced hulls, cold-weather survival gear, and officers trained specifically in ice navigation. It also bans the discharge of untreated oil and plastic waste, establishing a baseline legal framework as polar traffic slowly grows.', NULL, 'Paragraph II', '["A","B","C","D","E","F","G","H"]'::jsonb, 'B', 'Paragraph II compares distances between East Asia and Europe, showing how Arctic routes cut voyage length and fuel use.', 'medium', 'ml-r-06-p3', 'Navigating the Changing Arctic', NULL),
('f1100000-0000-4000-8000-0000000000c0'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Environmental risks of black soot on sea ice
B. Shorter voyages between East Asia and Europe
C. Why icebreakers remain essential for commercial ships
D. International safety rules for polar waters
E. Gaps in emergency rescue along remote coasts
F. Drilling for natural gas beneath thawing tundra
G. How melting permafrost damages railway lines
H. Shrinking summer ice opens seasonal corridors

Paragraph I
For centuries, the frozen Arctic Ocean barred commercial vessels from sailing directly across the top of the globe. Over the past four decades, however, satellite measurements have recorded a steep decline in both the area and thickness of summer sea ice. Each September, open-water channels along the northern Eurasian coast and through the Canadian archipelago stay ice-free weeks longer than they did in the 1980s, turning once-legendary passages into seasonal shipping lanes.

Paragraph II
The primary commercial attraction of Arctic routes is simple geometry. A container ship traveling from Yokohama or Shanghai to Rotterdam via the Suez Canal covers roughly 21,000 kilometers. By sailing north along the Russian Arctic coast instead, the same vessel can trim the journey by more than a third, saving ten to fourteen days at sea and burning substantially less bunker fuel per voyage.

Paragraph III
Yet "ice-free" does not mean risk-free. Shifting winds can drive thick multi-year floes back into narrow straits within hours, trapping ordinary cargo hulls. Consequently, merchant ships transiting polar waters must hire powerful nuclear- or diesel-powered icebreakers to carve open leads ahead of them. Because these escort fees and specialized hull insurance are expensive, only high-value or time-sensitive cargoes currently find the northern shortcut profitable.

Paragraph IV
Beyond economic calculations, scientists warn that increased ship traffic accelerates regional warming. Diesel engines emit tiny particles of black carbon—essentially soot—that settle onto bright white snow and ice. Whereas clean snow reflects most incoming sunlight back into space, darkened surfaces absorb heat, causing nearby ice to melt even faster and creating a self-reinforcing warming loop.

Paragraph V
Operating thousands of kilometers from major ports also exposes severe logistical weaknesses. Along vast stretches of Arctic coastline, deep-water harbors, accurate nautical charts, and satellite communications remain sparse. If a vessel suffers engine failure or an oil spill during an autumn storm, rescue helicopters and cleanup barges may take days to arrive—a delay that freezing temperatures make especially dangerous for crews and wildlife alike.

Paragraph VI
To address these hazards, the International Maritime Organization adopted the mandatory Polar Code in 2017. The treaty requires vessels entering high-latitude waters to carry reinforced hulls, cold-weather survival gear, and officers trained specifically in ice navigation. It also bans the discharge of untreated oil and plastic waste, establishing a baseline legal framework as polar traffic slowly grows.', NULL, 'Paragraph III', '["A","B","C","D","E","F","G","H"]'::jsonb, 'C', 'Paragraph III explains why shifting ice floes force merchant ships to rely on expensive icebreaker escorts.', 'medium', 'ml-r-06-p3', 'Navigating the Changing Arctic', NULL),
('f1100000-0000-4000-8000-0000000000c1'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Environmental risks of black soot on sea ice
B. Shorter voyages between East Asia and Europe
C. Why icebreakers remain essential for commercial ships
D. International safety rules for polar waters
E. Gaps in emergency rescue along remote coasts
F. Drilling for natural gas beneath thawing tundra
G. How melting permafrost damages railway lines
H. Shrinking summer ice opens seasonal corridors

Paragraph I
For centuries, the frozen Arctic Ocean barred commercial vessels from sailing directly across the top of the globe. Over the past four decades, however, satellite measurements have recorded a steep decline in both the area and thickness of summer sea ice. Each September, open-water channels along the northern Eurasian coast and through the Canadian archipelago stay ice-free weeks longer than they did in the 1980s, turning once-legendary passages into seasonal shipping lanes.

Paragraph II
The primary commercial attraction of Arctic routes is simple geometry. A container ship traveling from Yokohama or Shanghai to Rotterdam via the Suez Canal covers roughly 21,000 kilometers. By sailing north along the Russian Arctic coast instead, the same vessel can trim the journey by more than a third, saving ten to fourteen days at sea and burning substantially less bunker fuel per voyage.

Paragraph III
Yet "ice-free" does not mean risk-free. Shifting winds can drive thick multi-year floes back into narrow straits within hours, trapping ordinary cargo hulls. Consequently, merchant ships transiting polar waters must hire powerful nuclear- or diesel-powered icebreakers to carve open leads ahead of them. Because these escort fees and specialized hull insurance are expensive, only high-value or time-sensitive cargoes currently find the northern shortcut profitable.

Paragraph IV
Beyond economic calculations, scientists warn that increased ship traffic accelerates regional warming. Diesel engines emit tiny particles of black carbon—essentially soot—that settle onto bright white snow and ice. Whereas clean snow reflects most incoming sunlight back into space, darkened surfaces absorb heat, causing nearby ice to melt even faster and creating a self-reinforcing warming loop.

Paragraph V
Operating thousands of kilometers from major ports also exposes severe logistical weaknesses. Along vast stretches of Arctic coastline, deep-water harbors, accurate nautical charts, and satellite communications remain sparse. If a vessel suffers engine failure or an oil spill during an autumn storm, rescue helicopters and cleanup barges may take days to arrive—a delay that freezing temperatures make especially dangerous for crews and wildlife alike.

Paragraph VI
To address these hazards, the International Maritime Organization adopted the mandatory Polar Code in 2017. The treaty requires vessels entering high-latitude waters to carry reinforced hulls, cold-weather survival gear, and officers trained specifically in ice navigation. It also bans the discharge of untreated oil and plastic waste, establishing a baseline legal framework as polar traffic slowly grows.', NULL, 'Paragraph IV', '["A","B","C","D","E","F","G","H"]'::jsonb, 'A', 'Paragraph IV focuses on black carbon (soot) settling on white ice, reducing reflectivity and accelerating melting.', 'medium', 'ml-r-06-p3', 'Navigating the Changing Arctic', NULL),
('f1100000-0000-4000-8000-0000000000c2'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Environmental risks of black soot on sea ice
B. Shorter voyages between East Asia and Europe
C. Why icebreakers remain essential for commercial ships
D. International safety rules for polar waters
E. Gaps in emergency rescue along remote coasts
F. Drilling for natural gas beneath thawing tundra
G. How melting permafrost damages railway lines
H. Shrinking summer ice opens seasonal corridors

Paragraph I
For centuries, the frozen Arctic Ocean barred commercial vessels from sailing directly across the top of the globe. Over the past four decades, however, satellite measurements have recorded a steep decline in both the area and thickness of summer sea ice. Each September, open-water channels along the northern Eurasian coast and through the Canadian archipelago stay ice-free weeks longer than they did in the 1980s, turning once-legendary passages into seasonal shipping lanes.

Paragraph II
The primary commercial attraction of Arctic routes is simple geometry. A container ship traveling from Yokohama or Shanghai to Rotterdam via the Suez Canal covers roughly 21,000 kilometers. By sailing north along the Russian Arctic coast instead, the same vessel can trim the journey by more than a third, saving ten to fourteen days at sea and burning substantially less bunker fuel per voyage.

Paragraph III
Yet "ice-free" does not mean risk-free. Shifting winds can drive thick multi-year floes back into narrow straits within hours, trapping ordinary cargo hulls. Consequently, merchant ships transiting polar waters must hire powerful nuclear- or diesel-powered icebreakers to carve open leads ahead of them. Because these escort fees and specialized hull insurance are expensive, only high-value or time-sensitive cargoes currently find the northern shortcut profitable.

Paragraph IV
Beyond economic calculations, scientists warn that increased ship traffic accelerates regional warming. Diesel engines emit tiny particles of black carbon—essentially soot—that settle onto bright white snow and ice. Whereas clean snow reflects most incoming sunlight back into space, darkened surfaces absorb heat, causing nearby ice to melt even faster and creating a self-reinforcing warming loop.

Paragraph V
Operating thousands of kilometers from major ports also exposes severe logistical weaknesses. Along vast stretches of Arctic coastline, deep-water harbors, accurate nautical charts, and satellite communications remain sparse. If a vessel suffers engine failure or an oil spill during an autumn storm, rescue helicopters and cleanup barges may take days to arrive—a delay that freezing temperatures make especially dangerous for crews and wildlife alike.

Paragraph VI
To address these hazards, the International Maritime Organization adopted the mandatory Polar Code in 2017. The treaty requires vessels entering high-latitude waters to carry reinforced hulls, cold-weather survival gear, and officers trained specifically in ice navigation. It also bans the discharge of untreated oil and plastic waste, establishing a baseline legal framework as polar traffic slowly grows.', NULL, 'Paragraph V', '["A","B","C","D","E","F","G","H"]'::jsonb, 'E', 'Paragraph V highlights the lack of ports, charts, and rapid rescue capacity along remote Arctic coasts.', 'medium', 'ml-r-06-p3', 'Navigating the Changing Arctic', NULL),
('f1100000-0000-4000-8000-0000000000c3'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. Environmental risks of black soot on sea ice
B. Shorter voyages between East Asia and Europe
C. Why icebreakers remain essential for commercial ships
D. International safety rules for polar waters
E. Gaps in emergency rescue along remote coasts
F. Drilling for natural gas beneath thawing tundra
G. How melting permafrost damages railway lines
H. Shrinking summer ice opens seasonal corridors

Paragraph I
For centuries, the frozen Arctic Ocean barred commercial vessels from sailing directly across the top of the globe. Over the past four decades, however, satellite measurements have recorded a steep decline in both the area and thickness of summer sea ice. Each September, open-water channels along the northern Eurasian coast and through the Canadian archipelago stay ice-free weeks longer than they did in the 1980s, turning once-legendary passages into seasonal shipping lanes.

Paragraph II
The primary commercial attraction of Arctic routes is simple geometry. A container ship traveling from Yokohama or Shanghai to Rotterdam via the Suez Canal covers roughly 21,000 kilometers. By sailing north along the Russian Arctic coast instead, the same vessel can trim the journey by more than a third, saving ten to fourteen days at sea and burning substantially less bunker fuel per voyage.

Paragraph III
Yet "ice-free" does not mean risk-free. Shifting winds can drive thick multi-year floes back into narrow straits within hours, trapping ordinary cargo hulls. Consequently, merchant ships transiting polar waters must hire powerful nuclear- or diesel-powered icebreakers to carve open leads ahead of them. Because these escort fees and specialized hull insurance are expensive, only high-value or time-sensitive cargoes currently find the northern shortcut profitable.

Paragraph IV
Beyond economic calculations, scientists warn that increased ship traffic accelerates regional warming. Diesel engines emit tiny particles of black carbon—essentially soot—that settle onto bright white snow and ice. Whereas clean snow reflects most incoming sunlight back into space, darkened surfaces absorb heat, causing nearby ice to melt even faster and creating a self-reinforcing warming loop.

Paragraph V
Operating thousands of kilometers from major ports also exposes severe logistical weaknesses. Along vast stretches of Arctic coastline, deep-water harbors, accurate nautical charts, and satellite communications remain sparse. If a vessel suffers engine failure or an oil spill during an autumn storm, rescue helicopters and cleanup barges may take days to arrive—a delay that freezing temperatures make especially dangerous for crews and wildlife alike.

Paragraph VI
To address these hazards, the International Maritime Organization adopted the mandatory Polar Code in 2017. The treaty requires vessels entering high-latitude waters to carry reinforced hulls, cold-weather survival gear, and officers trained specifically in ice navigation. It also bans the discharge of untreated oil and plastic waste, establishing a baseline legal framework as polar traffic slowly grows.', NULL, 'Paragraph VI', '["A","B","C","D","E","F","G","H"]'::jsonb, 'D', 'Paragraph VI summarizes the Polar Code, an international safety and environmental treaty for polar shipping.', 'medium', 'ml-r-06-p3', 'Navigating the Changing Arctic', NULL),
('f1100000-0000-4000-8000-0000000000c4'::uuid, 'multilevel', 'reading', 4, 'mcq', 'For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child''s weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.', NULL, '1. Why did early twentieth-century psychologists mistakenly believe bilingualism caused mental confusion?', '["A. Brain scans at the time showed damaged prefrontal cortexes","B. Intelligence tests were often given in the child''s weaker language","C. Bilingual children refused to speak in school classrooms","D. Early researchers only studied adults over the age of sixty"]'::jsonb, 'B. Intelligence tests were often given in the child''s weaker language', 'Paragraph 1 states that early intelligence tests were ''often administered unfairly in a child''s weaker language,'' producing misleading claims.', 'medium', 'ml-r-06-p4', 'Inside the Bilingual Brain', NULL),
('f1100000-0000-4000-8000-0000000000c5'::uuid, 'multilevel', 'reading', 4, 'mcq', 'For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child''s weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.', NULL, '2. According to the third paragraph, what does fluent code-switching demonstrate?', '["A. A speaker''s inability to remember basic grammar rules","B. A deliberate, rule-governed skill that expresses nuance and identity","C. A sign that the prefrontal cortex is failing to inhibit words","D. A habit found only among late adult language learners"]'::jsonb, 'B. A deliberate, rule-governed skill that expresses nuance and identity', 'Paragraph 3 explains that fluent bilinguals switch at precise structural boundaries, obeying both languages'' grammar to convey nuance or identity.', 'medium', 'ml-r-06-p4', 'Inside the Bilingual Brain', NULL),
('f1100000-0000-4000-8000-0000000000c6'::uuid, 'multilevel', 'reading', 4, 'mcq', 'For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child''s weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.', NULL, '3. What have larger meta-analyses revealed about the ''bilingual advantage'' on laboratory puzzles?', '["A. The advantages are smaller and less consistent than early studies claimed","B. Bilinguals perform significantly worse than monolinguals on all attention tasks","C. Only people who speak four or more languages show any executive control","D. Laboratory puzzles accurately predict dementia onset in young adults"]'::jsonb, 'A. The advantages are smaller and less consistent than early studies claimed', 'Paragraph 5 notes that larger meta-analyses found differences on artificial lab tasks to be ''modest or inconsistent across populations.''', 'hard', 'ml-r-06-p4', 'Inside the Bilingual Brain', NULL),
('f1100000-0000-4000-8000-0000000000c7'::uuid, 'multilevel', 'reading', 4, 'mcq', 'For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child''s weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.', NULL, '4. How does lifelong bilingualism appear to affect aging brains in paragraph six?', '["A. It completely prevents physical brain pathology from forming","B. It delays the outward symptoms of dementia by building cognitive reserve","C. It forces older adults to forget their first language","D. It works only for people who learned their second language after retirement"]'::jsonb, 'B. It delays the outward symptoms of dementia by building cognitive reserve', 'Paragraph 6 explains that bilingualism builds cognitive reserve, helping the brain compensate and delaying dementia symptoms by four to five years.', 'hard', 'ml-r-06-p4', 'Inside the Bilingual Brain', NULL),
('f1100000-0000-4000-8000-0000000000c8'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child''s weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.', NULL, '5. When a bilingual person speaks one language, the other language is completely switched off in the brain.', '["True","False","No Information"]'::jsonb, 'False', 'Paragraph 2 states that ''both languages remain simultaneously active in the brain, even if the conversation uses only one of them.''', 'easy', 'ml-r-06-p4', 'Inside the Bilingual Brain', NULL),
('f1100000-0000-4000-8000-0000000000c9'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child''s weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.', NULL, '6. Adult learners often pick up explicit grammar rules faster than young children.', '["True","False","No Information"]'::jsonb, 'True', 'Paragraph 4 states that ''adults often grasp explicit grammar rules and abstract vocabulary faster because their analytical skills are already mature.''', 'medium', 'ml-r-06-p4', 'Inside the Bilingual Brain', NULL),
('f1100000-0000-4000-8000-0000000000ca'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child''s weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.', NULL, '7. Most European governments now require primary schools to teach at least three languages.', '["True","False","No Information"]'::jsonb, 'No Information', 'The passage does not mention European government school curriculum mandates.', 'medium', 'ml-r-06-p4', 'Inside the Bilingual Brain', NULL),
('f1100000-0000-4000-8000-0000000000cb'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child''s weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.', NULL, '8. Regular daily practice is more important than age alone in achieving long-term fluency.', '["True","False","No Information"]'::jsonb, 'True', 'Paragraph 4 explicitly states: ''In both groups, regular daily use—rather than age alone—determines long-term fluency.''', 'easy', 'ml-r-06-p4', 'Inside the Bilingual Brain', NULL),
('f1100000-0000-4000-8000-0000000000cc'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For much of the early twentieth century, educators in several Western countries strongly discouraged immigrant families from raising children with two languages. Early intelligence tests—often administered unfairly in a child''s weaker language without accounting for cultural background—led psychologists to claim that bilingualism caused "mental confusion" and delayed academic progress. Today, decades of neuroimaging, behavioral experiments, and controlled linguistic research have decisively overturned that view, revealing that managing two linguistic systems is a natural human capacity with subtle, measurable cognitive effects.

When a bilingual speaker listens to a sentence or prepares to speak, both languages remain simultaneously active in the brain, even if the conversation uses only one of them. To prevent words from the unintended language from slipping out mid-sentence, the brain relies on its executive control network, centered in the prefrontal cortex. This regulatory system continuously selects the target vocabulary while inhibiting competing terms, acting much like a mental traffic controller directing busy intersections without conscious effort from the speaker.

A common misconception is that mixing two languages in a single conversation—a practice linguists call "code-switching"—reflects laziness or incomplete mastery of either tongue. Detailed grammatical analyses across dozens of language pairs show the opposite: fluent bilinguals switch languages at precise structural boundaries, obeying the syntactic rules of both tongues simultaneously. Far from signaling confusion, code-switching often conveys social warmth, shared cultural identity, or specialized nuance that a single language cannot capture as concisely or naturally in everyday speech.

Researchers also distinguish between early simultaneous bilinguals, who acquire two languages from infancy, and late sequential learners, who study a second language in adolescence or adulthood. While young children typically achieve native-like pronunciation and intuitive rhythm more effortlessly, adult learners often grasp explicit grammar rules, formal register, and abstract vocabulary faster because their analytical skills and world knowledge are already mature. In both groups, regular daily use across varied social contexts—rather than age alone—determines long-term fluency and communicative confidence.

In recent years, intense debate has surrounded the "bilingual advantage" hypothesis—the idea that lifelong language switching strengthens general executive functions such as task-switching, working memory, and selective attention. Early small-sample studies reported striking gains on laboratory puzzles among bilingual children and young adults. Larger meta-analyses covering thousands of participants across multiple countries, however, have found that these differences on artificial lab tasks are modest or inconsistent across populations, sparking lively methodological discussions among cognitive psychologists.

Where evidence remains notably stronger is in healthy aging. Multiple clinical reviews of hospital records across different continents indicate that lifelong bilinguals tend to experience the behavioral symptoms of dementia roughly four to five years later than monolingual patients with comparable levels of underlying brain pathology. Neuroscientists suggest that decades of juggling two languages build "cognitive reserve"—extra neural flexibility and alternative network connections that help the aging brain compensate around damaged pathways. Even when physical signs of decline appear on scans, daily cognitive functioning remains remarkably resilient. Thus, while speaking two languages may not turn anyone into a superhero on laboratory tests, it offers enduring social, cultural, and neurological benefits throughout life.', NULL, '9. Clinical studies of dementia delay were conducted exclusively in North American hospitals.', '["True","False","No Information"]'::jsonb, 'False', 'Paragraph 6 mentions ''Multiple clinical reviews of hospital records across different continents.''', 'medium', 'ml-r-06-p4', 'Inside the Bilingual Brain', NULL),
('f1100000-0000-4000-8000-0000000000cd'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Beneath the planet''s cool outer crust lies a vast reservoir of thermal energy, generated partly by residual heat from Earth''s formation and partly by the slow radioactive decay of minerals deep in the mantle. Modern geothermal power plants tap into this underground furnace by drilling deep wells into permeable rock formations saturated with superheated water or pressurized steam. As the hot fluid rises rapidly to the surface, it expands to spin turbines connected to electrical generators before being cooled and pumped back underground to sustain reservoir pressure and prevent mineral depletion.

Unlike solar panels and wind turbines, which fluctuate with passing clouds or calm weather, geothermal plants deliver steady baseload electricity twenty-four hours a day, regardless of seasonal shifts. In volcanically active nations such as Iceland, Kenya, New Zealand, and Indonesia, deep geothermal reservoirs already supply a substantial share of national power and municipal district heating. Iceland''s capital, Reykjavik, routes naturally heated water directly under city sidewalks to melt winter snow and warm commercial greenhouses year-round, reducing reliance on imported fossil fuels.

Traditionally, commercial geothermal energy was restricted to narrow zones near tectonic plate boundaries where molten magma sits close to the surface. To unlock this thermal resource elsewhere, engineers are developing Enhanced Geothermal Systems (EGS). Rather than searching for natural hot springs or permeable geysers, EGS projects drill several kilometers down into solid, dry crystalline rock and inject high-pressure water to open tiny fractures. The water circulates through the heated rock network, absorbs thermal energy, and returns to the surface through a second production well, effectively creating an artificial underground radiator.

Despite its clean, low-carbon profile, deep geothermal development carries technical and environmental risks that require careful engineering management. Drilling several kilometers into high-temperature, abrasive rock formations is capital-intensive and wears out steel drill bits rapidly. More importantly, injecting pressurized fluids into deep geological fault lines can trigger minor earthquakes—a phenomenon known as induced seismicity—which led to the permanent suspension of an early EGS pilot project in Switzerland after local residents felt unsettling tremors. Modern operators now use real-time seismic monitoring, detailed subsurface mapping, and gradual pressure adjustments to keep tremors safely below perceptible levels.

Looking ahead, geothermal energy is poised to play a vital, complementary role alongside intermittent solar and wind resources in decarbonizing national and regional power grids. Beyond large-scale utility electricity generation, closed-loop binary plants can operate efficiently at moderate underground temperatures, while shallow ground-source heat pumps can reliably warm and cool residential buildings, public schools, and commercial offices almost anywhere on Earth. By pairing geological innovation with strict safety oversight and transparent community engagement, engineers hope to turn the steady heat beneath our feet into a dependable, long-term pillar of clean energy for future generations.', NULL, 'Complete the summary using ONE WORD ONLY from the passage for each answer.

1. Earth''s internal heat comes from its formation as well as the radioactive ________ of mantle minerals.', NULL, 'decay', 'Paragraph 1 mentions ''the slow radioactive decay of minerals in the mantle''.', 'easy', 'ml-r-06-p5', 'Tapping Earth''s Internal Heat: Geothermal Power', NULL),
('f1100000-0000-4000-8000-0000000000ce'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Beneath the planet''s cool outer crust lies a vast reservoir of thermal energy, generated partly by residual heat from Earth''s formation and partly by the slow radioactive decay of minerals deep in the mantle. Modern geothermal power plants tap into this underground furnace by drilling deep wells into permeable rock formations saturated with superheated water or pressurized steam. As the hot fluid rises rapidly to the surface, it expands to spin turbines connected to electrical generators before being cooled and pumped back underground to sustain reservoir pressure and prevent mineral depletion.

Unlike solar panels and wind turbines, which fluctuate with passing clouds or calm weather, geothermal plants deliver steady baseload electricity twenty-four hours a day, regardless of seasonal shifts. In volcanically active nations such as Iceland, Kenya, New Zealand, and Indonesia, deep geothermal reservoirs already supply a substantial share of national power and municipal district heating. Iceland''s capital, Reykjavik, routes naturally heated water directly under city sidewalks to melt winter snow and warm commercial greenhouses year-round, reducing reliance on imported fossil fuels.

Traditionally, commercial geothermal energy was restricted to narrow zones near tectonic plate boundaries where molten magma sits close to the surface. To unlock this thermal resource elsewhere, engineers are developing Enhanced Geothermal Systems (EGS). Rather than searching for natural hot springs or permeable geysers, EGS projects drill several kilometers down into solid, dry crystalline rock and inject high-pressure water to open tiny fractures. The water circulates through the heated rock network, absorbs thermal energy, and returns to the surface through a second production well, effectively creating an artificial underground radiator.

Despite its clean, low-carbon profile, deep geothermal development carries technical and environmental risks that require careful engineering management. Drilling several kilometers into high-temperature, abrasive rock formations is capital-intensive and wears out steel drill bits rapidly. More importantly, injecting pressurized fluids into deep geological fault lines can trigger minor earthquakes—a phenomenon known as induced seismicity—which led to the permanent suspension of an early EGS pilot project in Switzerland after local residents felt unsettling tremors. Modern operators now use real-time seismic monitoring, detailed subsurface mapping, and gradual pressure adjustments to keep tremors safely below perceptible levels.

Looking ahead, geothermal energy is poised to play a vital, complementary role alongside intermittent solar and wind resources in decarbonizing national and regional power grids. Beyond large-scale utility electricity generation, closed-loop binary plants can operate efficiently at moderate underground temperatures, while shallow ground-source heat pumps can reliably warm and cool residential buildings, public schools, and commercial offices almost anywhere on Earth. By pairing geological innovation with strict safety oversight and transparent community engagement, engineers hope to turn the steady heat beneath our feet into a dependable, long-term pillar of clean energy for future generations.', NULL, '2. Because it does not depend on weather, geothermal power provides reliable ________ electricity around the clock.', NULL, 'baseload', 'Paragraph 2 states that ''geothermal plants deliver steady baseload electricity twenty-four hours a day''.', 'medium', 'ml-r-06-p5', 'Tapping Earth''s Internal Heat: Geothermal Power', NULL),
('f1100000-0000-4000-8000-0000000000cf'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Beneath the planet''s cool outer crust lies a vast reservoir of thermal energy, generated partly by residual heat from Earth''s formation and partly by the slow radioactive decay of minerals deep in the mantle. Modern geothermal power plants tap into this underground furnace by drilling deep wells into permeable rock formations saturated with superheated water or pressurized steam. As the hot fluid rises rapidly to the surface, it expands to spin turbines connected to electrical generators before being cooled and pumped back underground to sustain reservoir pressure and prevent mineral depletion.

Unlike solar panels and wind turbines, which fluctuate with passing clouds or calm weather, geothermal plants deliver steady baseload electricity twenty-four hours a day, regardless of seasonal shifts. In volcanically active nations such as Iceland, Kenya, New Zealand, and Indonesia, deep geothermal reservoirs already supply a substantial share of national power and municipal district heating. Iceland''s capital, Reykjavik, routes naturally heated water directly under city sidewalks to melt winter snow and warm commercial greenhouses year-round, reducing reliance on imported fossil fuels.

Traditionally, commercial geothermal energy was restricted to narrow zones near tectonic plate boundaries where molten magma sits close to the surface. To unlock this thermal resource elsewhere, engineers are developing Enhanced Geothermal Systems (EGS). Rather than searching for natural hot springs or permeable geysers, EGS projects drill several kilometers down into solid, dry crystalline rock and inject high-pressure water to open tiny fractures. The water circulates through the heated rock network, absorbs thermal energy, and returns to the surface through a second production well, effectively creating an artificial underground radiator.

Despite its clean, low-carbon profile, deep geothermal development carries technical and environmental risks that require careful engineering management. Drilling several kilometers into high-temperature, abrasive rock formations is capital-intensive and wears out steel drill bits rapidly. More importantly, injecting pressurized fluids into deep geological fault lines can trigger minor earthquakes—a phenomenon known as induced seismicity—which led to the permanent suspension of an early EGS pilot project in Switzerland after local residents felt unsettling tremors. Modern operators now use real-time seismic monitoring, detailed subsurface mapping, and gradual pressure adjustments to keep tremors safely below perceptible levels.

Looking ahead, geothermal energy is poised to play a vital, complementary role alongside intermittent solar and wind resources in decarbonizing national and regional power grids. Beyond large-scale utility electricity generation, closed-loop binary plants can operate efficiently at moderate underground temperatures, while shallow ground-source heat pumps can reliably warm and cool residential buildings, public schools, and commercial offices almost anywhere on Earth. By pairing geological innovation with strict safety oversight and transparent community engagement, engineers hope to turn the steady heat beneath our feet into a dependable, long-term pillar of clean energy for future generations.', NULL, '3. Enhanced Geothermal Systems pump pressurized water into deep dry rock to create small ________.', NULL, 'fractures', 'Paragraph 3 states that EGS projects ''inject high-pressure water to open tiny fractures''.', 'medium', 'ml-r-06-p5', 'Tapping Earth''s Internal Heat: Geothermal Power', NULL),
('f1100000-0000-4000-8000-0000000000d0'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Beneath the planet''s cool outer crust lies a vast reservoir of thermal energy, generated partly by residual heat from Earth''s formation and partly by the slow radioactive decay of minerals deep in the mantle. Modern geothermal power plants tap into this underground furnace by drilling deep wells into permeable rock formations saturated with superheated water or pressurized steam. As the hot fluid rises rapidly to the surface, it expands to spin turbines connected to electrical generators before being cooled and pumped back underground to sustain reservoir pressure and prevent mineral depletion.

Unlike solar panels and wind turbines, which fluctuate with passing clouds or calm weather, geothermal plants deliver steady baseload electricity twenty-four hours a day, regardless of seasonal shifts. In volcanically active nations such as Iceland, Kenya, New Zealand, and Indonesia, deep geothermal reservoirs already supply a substantial share of national power and municipal district heating. Iceland''s capital, Reykjavik, routes naturally heated water directly under city sidewalks to melt winter snow and warm commercial greenhouses year-round, reducing reliance on imported fossil fuels.

Traditionally, commercial geothermal energy was restricted to narrow zones near tectonic plate boundaries where molten magma sits close to the surface. To unlock this thermal resource elsewhere, engineers are developing Enhanced Geothermal Systems (EGS). Rather than searching for natural hot springs or permeable geysers, EGS projects drill several kilometers down into solid, dry crystalline rock and inject high-pressure water to open tiny fractures. The water circulates through the heated rock network, absorbs thermal energy, and returns to the surface through a second production well, effectively creating an artificial underground radiator.

Despite its clean, low-carbon profile, deep geothermal development carries technical and environmental risks that require careful engineering management. Drilling several kilometers into high-temperature, abrasive rock formations is capital-intensive and wears out steel drill bits rapidly. More importantly, injecting pressurized fluids into deep geological fault lines can trigger minor earthquakes—a phenomenon known as induced seismicity—which led to the permanent suspension of an early EGS pilot project in Switzerland after local residents felt unsettling tremors. Modern operators now use real-time seismic monitoring, detailed subsurface mapping, and gradual pressure adjustments to keep tremors safely below perceptible levels.

Looking ahead, geothermal energy is poised to play a vital, complementary role alongside intermittent solar and wind resources in decarbonizing national and regional power grids. Beyond large-scale utility electricity generation, closed-loop binary plants can operate efficiently at moderate underground temperatures, while shallow ground-source heat pumps can reliably warm and cool residential buildings, public schools, and commercial offices almost anywhere on Earth. By pairing geological innovation with strict safety oversight and transparent community engagement, engineers hope to turn the steady heat beneath our feet into a dependable, long-term pillar of clean energy for future generations.', NULL, '4. To prevent noticeable tremors, modern operators rely on real-time ________ monitoring and careful pressure control.', NULL, 'seismic', 'Paragraph 4 explains that operators ''use real-time seismic monitoring and gradual pressure adjustments''.', 'medium', 'ml-r-06-p5', 'Tapping Earth''s Internal Heat: Geothermal Power', NULL),
('f1100000-0000-4000-8000-0000000000d1'::uuid, 'multilevel', 'reading', 5, 'mcq', 'Beneath the planet''s cool outer crust lies a vast reservoir of thermal energy, generated partly by residual heat from Earth''s formation and partly by the slow radioactive decay of minerals deep in the mantle. Modern geothermal power plants tap into this underground furnace by drilling deep wells into permeable rock formations saturated with superheated water or pressurized steam. As the hot fluid rises rapidly to the surface, it expands to spin turbines connected to electrical generators before being cooled and pumped back underground to sustain reservoir pressure and prevent mineral depletion.

Unlike solar panels and wind turbines, which fluctuate with passing clouds or calm weather, geothermal plants deliver steady baseload electricity twenty-four hours a day, regardless of seasonal shifts. In volcanically active nations such as Iceland, Kenya, New Zealand, and Indonesia, deep geothermal reservoirs already supply a substantial share of national power and municipal district heating. Iceland''s capital, Reykjavik, routes naturally heated water directly under city sidewalks to melt winter snow and warm commercial greenhouses year-round, reducing reliance on imported fossil fuels.

Traditionally, commercial geothermal energy was restricted to narrow zones near tectonic plate boundaries where molten magma sits close to the surface. To unlock this thermal resource elsewhere, engineers are developing Enhanced Geothermal Systems (EGS). Rather than searching for natural hot springs or permeable geysers, EGS projects drill several kilometers down into solid, dry crystalline rock and inject high-pressure water to open tiny fractures. The water circulates through the heated rock network, absorbs thermal energy, and returns to the surface through a second production well, effectively creating an artificial underground radiator.

Despite its clean, low-carbon profile, deep geothermal development carries technical and environmental risks that require careful engineering management. Drilling several kilometers into high-temperature, abrasive rock formations is capital-intensive and wears out steel drill bits rapidly. More importantly, injecting pressurized fluids into deep geological fault lines can trigger minor earthquakes—a phenomenon known as induced seismicity—which led to the permanent suspension of an early EGS pilot project in Switzerland after local residents felt unsettling tremors. Modern operators now use real-time seismic monitoring, detailed subsurface mapping, and gradual pressure adjustments to keep tremors safely below perceptible levels.

Looking ahead, geothermal energy is poised to play a vital, complementary role alongside intermittent solar and wind resources in decarbonizing national and regional power grids. Beyond large-scale utility electricity generation, closed-loop binary plants can operate efficiently at moderate underground temperatures, while shallow ground-source heat pumps can reliably warm and cool residential buildings, public schools, and commercial offices almost anywhere on Earth. By pairing geological innovation with strict safety oversight and transparent community engagement, engineers hope to turn the steady heat beneath our feet into a dependable, long-term pillar of clean energy for future generations.', NULL, '5. Why does the author mention the Swiss pilot project in paragraph four?', '["A. To show that Europe has no natural hot springs","B. To give a real example of induced seismicity halting a project","C. To praise Switzerland for generating all its power geothermally","D. To explain why steel drill bits are cheaper in mountainous regions"]'::jsonb, 'B. To give a real example of induced seismicity halting a project', 'Paragraph 4 cites the suspension of the Swiss EGS pilot project as an example of induced seismicity caused by fluid injection.', 'medium', 'ml-r-06-p5', 'Tapping Earth''s Internal Heat: Geothermal Power', NULL),
('f1100000-0000-4000-8000-0000000000d2'::uuid, 'multilevel', 'reading', 5, 'mcq', 'Beneath the planet''s cool outer crust lies a vast reservoir of thermal energy, generated partly by residual heat from Earth''s formation and partly by the slow radioactive decay of minerals deep in the mantle. Modern geothermal power plants tap into this underground furnace by drilling deep wells into permeable rock formations saturated with superheated water or pressurized steam. As the hot fluid rises rapidly to the surface, it expands to spin turbines connected to electrical generators before being cooled and pumped back underground to sustain reservoir pressure and prevent mineral depletion.

Unlike solar panels and wind turbines, which fluctuate with passing clouds or calm weather, geothermal plants deliver steady baseload electricity twenty-four hours a day, regardless of seasonal shifts. In volcanically active nations such as Iceland, Kenya, New Zealand, and Indonesia, deep geothermal reservoirs already supply a substantial share of national power and municipal district heating. Iceland''s capital, Reykjavik, routes naturally heated water directly under city sidewalks to melt winter snow and warm commercial greenhouses year-round, reducing reliance on imported fossil fuels.

Traditionally, commercial geothermal energy was restricted to narrow zones near tectonic plate boundaries where molten magma sits close to the surface. To unlock this thermal resource elsewhere, engineers are developing Enhanced Geothermal Systems (EGS). Rather than searching for natural hot springs or permeable geysers, EGS projects drill several kilometers down into solid, dry crystalline rock and inject high-pressure water to open tiny fractures. The water circulates through the heated rock network, absorbs thermal energy, and returns to the surface through a second production well, effectively creating an artificial underground radiator.

Despite its clean, low-carbon profile, deep geothermal development carries technical and environmental risks that require careful engineering management. Drilling several kilometers into high-temperature, abrasive rock formations is capital-intensive and wears out steel drill bits rapidly. More importantly, injecting pressurized fluids into deep geological fault lines can trigger minor earthquakes—a phenomenon known as induced seismicity—which led to the permanent suspension of an early EGS pilot project in Switzerland after local residents felt unsettling tremors. Modern operators now use real-time seismic monitoring, detailed subsurface mapping, and gradual pressure adjustments to keep tremors safely below perceptible levels.

Looking ahead, geothermal energy is poised to play a vital, complementary role alongside intermittent solar and wind resources in decarbonizing national and regional power grids. Beyond large-scale utility electricity generation, closed-loop binary plants can operate efficiently at moderate underground temperatures, while shallow ground-source heat pumps can reliably warm and cool residential buildings, public schools, and commercial offices almost anywhere on Earth. By pairing geological innovation with strict safety oversight and transparent community engagement, engineers hope to turn the steady heat beneath our feet into a dependable, long-term pillar of clean energy for future generations.', NULL, '6. What advantage do shallow ground-source heat pumps have according to the final paragraph?', '["A. They can heat and cool homes almost anywhere, even without deep volcanic reservoirs","B. They produce more baseload electricity than nuclear reactors","C. They eliminate the need for any electrical wiring in buildings","D. They prevent earthquakes along tectonic plate boundaries"]'::jsonb, 'A. They can heat and cool homes almost anywhere, even without deep volcanic reservoirs', 'Paragraph 5 notes that even where electricity generation is too costly, shallow heat pumps can heat and cool buildings almost anywhere on Earth.', 'medium', 'ml-r-06-p5', 'Tapping Earth''s Internal Heat: Geothermal Power', NULL)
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
