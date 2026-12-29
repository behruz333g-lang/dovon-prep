-- Multilevel Reading Paper 2 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1100000-0000-4000-8000-000000000024'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Every Saturday morning, dozens of local residents gather at the municipal botanical gardens, trading laptops and office desks for trowels and wheelbarrows. While professional horticulturists oversee rare greenhouse specimens, volunteers carry [1] ______ essential seasonal tasks such as weeding flowerbeds, mulching footpaths, and sowing native wildflowers. You do not need a background in botany to take [2] ______; new recruits receive a brief orientation on tool safety and plant identification before joining a team. Most participants say they initially signed up to spend more time outdoors, [3] ______ they soon discovered that working side by side with neighbours was equally rewarding. Regular gardening also offers measurable health benefits, [4] ______ gentle physical exercise to lower stress levels after a demanding workweek. In addition to maintaining the grounds, experienced volunteers help lead weekend tours for visiting schoolchildren, explaining [5] ______ pollinators like bees and butterflies depend on diverse urban habitats. Whether someone commits to two hours a month or every weekend, every pair of hands makes a visible difference [6] ______ the park''s living collection.', NULL, 'Blank [1]: Write ONE WORD ONLY that completes the phrasal verb ''carry ______'' (meaning ''perform'').', NULL, 'out', '''Carry out'' is a standard phrasal verb meaning to perform or complete tasks (''carry out essential seasonal tasks'').', 'easy', 'ml-r-02-p1', 'Rooted Together: Volunteering at the Botanical Gardens', NULL),
('f1100000-0000-4000-8000-000000000025'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Every Saturday morning, dozens of local residents gather at the municipal botanical gardens, trading laptops and office desks for trowels and wheelbarrows. While professional horticulturists oversee rare greenhouse specimens, volunteers carry [1] ______ essential seasonal tasks such as weeding flowerbeds, mulching footpaths, and sowing native wildflowers. You do not need a background in botany to take [2] ______; new recruits receive a brief orientation on tool safety and plant identification before joining a team. Most participants say they initially signed up to spend more time outdoors, [3] ______ they soon discovered that working side by side with neighbours was equally rewarding. Regular gardening also offers measurable health benefits, [4] ______ gentle physical exercise to lower stress levels after a demanding workweek. In addition to maintaining the grounds, experienced volunteers help lead weekend tours for visiting schoolchildren, explaining [5] ______ pollinators like bees and butterflies depend on diverse urban habitats. Whether someone commits to two hours a month or every weekend, every pair of hands makes a visible difference [6] ______ the park''s living collection.', NULL, 'Blank [2]: Write ONE WORD ONLY that completes the fixed expression ''take ______'' (meaning ''participate'').', NULL, 'part', '''Take part'' is a fixed collocation meaning to participate in an activity.', 'easy', 'ml-r-02-p1', 'Rooted Together: Volunteering at the Botanical Gardens', NULL),
('f1100000-0000-4000-8000-000000000026'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Every Saturday morning, dozens of local residents gather at the municipal botanical gardens, trading laptops and office desks for trowels and wheelbarrows. While professional horticulturists oversee rare greenhouse specimens, volunteers carry [1] ______ essential seasonal tasks such as weeding flowerbeds, mulching footpaths, and sowing native wildflowers. You do not need a background in botany to take [2] ______; new recruits receive a brief orientation on tool safety and plant identification before joining a team. Most participants say they initially signed up to spend more time outdoors, [3] ______ they soon discovered that working side by side with neighbours was equally rewarding. Regular gardening also offers measurable health benefits, [4] ______ gentle physical exercise to lower stress levels after a demanding workweek. In addition to maintaining the grounds, experienced volunteers help lead weekend tours for visiting schoolchildren, explaining [5] ______ pollinators like bees and butterflies depend on diverse urban habitats. Whether someone commits to two hours a month or every weekend, every pair of hands makes a visible difference [6] ______ the park''s living collection.', NULL, 'Blank [3]: Write ONE WORD ONLY that introduces an unexpected contrast or addition.', NULL, 'yet', '''Yet'' (or ''but'') links the initial motivation (being outdoors) with the additional discovery (social connection).', 'easy', 'ml-r-02-p1', 'Rooted Together: Volunteering at the Botanical Gardens', NULL),
('f1100000-0000-4000-8000-000000000027'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Every Saturday morning, dozens of local residents gather at the municipal botanical gardens, trading laptops and office desks for trowels and wheelbarrows. While professional horticulturists oversee rare greenhouse specimens, volunteers carry [1] ______ essential seasonal tasks such as weeding flowerbeds, mulching footpaths, and sowing native wildflowers. You do not need a background in botany to take [2] ______; new recruits receive a brief orientation on tool safety and plant identification before joining a team. Most participants say they initially signed up to spend more time outdoors, [3] ______ they soon discovered that working side by side with neighbours was equally rewarding. Regular gardening also offers measurable health benefits, [4] ______ gentle physical exercise to lower stress levels after a demanding workweek. In addition to maintaining the grounds, experienced volunteers help lead weekend tours for visiting schoolchildren, explaining [5] ______ pollinators like bees and butterflies depend on diverse urban habitats. Whether someone commits to two hours a month or every weekend, every pair of hands makes a visible difference [6] ______ the park''s living collection.', NULL, 'Blank [4]: Write ONE WORD ONLY that pairs with ''to'' in the range expression ''______ ... to ...''.', NULL, 'from', 'The preposition ''from'' pairs with ''to'' to show a range of benefits (''from gentle physical exercise to lower stress levels'').', 'easy', 'ml-r-02-p1', 'Rooted Together: Volunteering at the Botanical Gardens', NULL),
('f1100000-0000-4000-8000-000000000028'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Every Saturday morning, dozens of local residents gather at the municipal botanical gardens, trading laptops and office desks for trowels and wheelbarrows. While professional horticulturists oversee rare greenhouse specimens, volunteers carry [1] ______ essential seasonal tasks such as weeding flowerbeds, mulching footpaths, and sowing native wildflowers. You do not need a background in botany to take [2] ______; new recruits receive a brief orientation on tool safety and plant identification before joining a team. Most participants say they initially signed up to spend more time outdoors, [3] ______ they soon discovered that working side by side with neighbours was equally rewarding. Regular gardening also offers measurable health benefits, [4] ______ gentle physical exercise to lower stress levels after a demanding workweek. In addition to maintaining the grounds, experienced volunteers help lead weekend tours for visiting schoolchildren, explaining [5] ______ pollinators like bees and butterflies depend on diverse urban habitats. Whether someone commits to two hours a month or every weekend, every pair of hands makes a visible difference [6] ______ the park''s living collection.', NULL, 'Blank [5]: Write ONE WORD ONLY that introduces the reason/manner in ''explaining ______ pollinators depend on habitats''.', NULL, 'why', '''Why'' introduces the explanation of the reason pollinators rely on diverse urban habitats.', 'easy', 'ml-r-02-p1', 'Rooted Together: Volunteering at the Botanical Gardens', NULL),
('f1100000-0000-4000-8000-000000000029'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Every Saturday morning, dozens of local residents gather at the municipal botanical gardens, trading laptops and office desks for trowels and wheelbarrows. While professional horticulturists oversee rare greenhouse specimens, volunteers carry [1] ______ essential seasonal tasks such as weeding flowerbeds, mulching footpaths, and sowing native wildflowers. You do not need a background in botany to take [2] ______; new recruits receive a brief orientation on tool safety and plant identification before joining a team. Most participants say they initially signed up to spend more time outdoors, [3] ______ they soon discovered that working side by side with neighbours was equally rewarding. Regular gardening also offers measurable health benefits, [4] ______ gentle physical exercise to lower stress levels after a demanding workweek. In addition to maintaining the grounds, experienced volunteers help lead weekend tours for visiting schoolchildren, explaining [5] ______ pollinators like bees and butterflies depend on diverse urban habitats. Whether someone commits to two hours a month or every weekend, every pair of hands makes a visible difference [6] ______ the park''s living collection.', NULL, 'Blank [6]: Write ONE WORD ONLY that collocates with ''difference'' (''make a difference ______ something'').', NULL, 'to', 'The phrase ''make a difference to'' takes the preposition ''to'' when specifying what is positively affected.', 'easy', 'ml-r-02-p1', 'Rooted Together: Volunteering at the Botanical Gardens', NULL),
('f1100000-0000-4000-8000-00000000002a'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten internship advertisements (A–J) and match each student (Questions 7–14) to the single placement that satisfies all three of their requirements.

A. GreenGrid Energy
8-week paid internship (£380/week) | Bristol (on-site). Open to engineering or physics undergraduates; focus on solar battery modelling.

B. CivicPress Media
6-week unpaid journalism placement (travel expenses covered) | London or hybrid (2 days in office). Open to any degree; write local politics articles and edit podcasts.

C. Heritage Museums Trust
10-week paid curatorial internship (£350/week) | Edinburgh (on-site). Requires a history or archaeology background; catalogue medieval manuscripts and assist with exhibition lighting.

D. FreshHarvest AgriTech
8-week paid placement (£400/week) | Fully remote. For computer science or data students; build Python dashboards for greenhouse climate sensors.

E. BlueWave Marine Conservation
4-week unpaid field placement (free shared cottage accommodation included) | Cornwall coast. Open to biology or environmental science students; conduct rocky-shore species surveys.

F. FinTrack Advisory
12-week paid internship (£450/week) | Manchester (on-site). For economics or finance students; assist analysts with quarterly retail sector reports.

G. BrightStart Youth Charity
6-week paid placement (£320/week) | Birmingham (on-site). Open to all degree disciplines; organise summer literacy workshops for primary schoolchildren.

H. AeroCraft Design Studio
10-week paid industrial design internship (£410/week) | Coventry (on-site). Requires a CAD portfolio submission; prototype lightweight drone casings.

I. MedLink Clinical Research
8-week paid placement (£390/week) | Oxford (hybrid: 3 days office, 2 days home). For pharmacy or life sciences students; review patient trial datasets.

J. PolyglotEd Tech
6-week paid internship (£360/week) | Fully remote. Open to modern languages or linguistics students; test adaptive vocabulary exercises and record native-speaker audio prompts.', NULL, 'Question 7: Layla is studying linguistics, needs a fully remote role so she can stay at home, and must be paid.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'J', 'PolyglotEd Tech (J) is open to linguistics students, is fully remote, and pays £360/week.', 'easy', 'ml-r-02-p2', 'University Summer Internships & Placements Board', NULL),
('f1100000-0000-4000-8000-00000000002b'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten internship advertisements (A–J) and match each student (Questions 7–14) to the single placement that satisfies all three of their requirements.

A. GreenGrid Energy
8-week paid internship (£380/week) | Bristol (on-site). Open to engineering or physics undergraduates; focus on solar battery modelling.

B. CivicPress Media
6-week unpaid journalism placement (travel expenses covered) | London or hybrid (2 days in office). Open to any degree; write local politics articles and edit podcasts.

C. Heritage Museums Trust
10-week paid curatorial internship (£350/week) | Edinburgh (on-site). Requires a history or archaeology background; catalogue medieval manuscripts and assist with exhibition lighting.

D. FreshHarvest AgriTech
8-week paid placement (£400/week) | Fully remote. For computer science or data students; build Python dashboards for greenhouse climate sensors.

E. BlueWave Marine Conservation
4-week unpaid field placement (free shared cottage accommodation included) | Cornwall coast. Open to biology or environmental science students; conduct rocky-shore species surveys.

F. FinTrack Advisory
12-week paid internship (£450/week) | Manchester (on-site). For economics or finance students; assist analysts with quarterly retail sector reports.

G. BrightStart Youth Charity
6-week paid placement (£320/week) | Birmingham (on-site). Open to all degree disciplines; organise summer literacy workshops for primary schoolchildren.

H. AeroCraft Design Studio
10-week paid industrial design internship (£410/week) | Coventry (on-site). Requires a CAD portfolio submission; prototype lightweight drone casings.

I. MedLink Clinical Research
8-week paid placement (£390/week) | Oxford (hybrid: 3 days office, 2 days home). For pharmacy or life sciences students; review patient trial datasets.

J. PolyglotEd Tech
6-week paid internship (£360/week) | Fully remote. Open to modern languages or linguistics students; test adaptive vocabulary exercises and record native-speaker audio prompts.', NULL, 'Question 8: Kenji is a computer science student looking for a paid, fully remote placement involving sensor data dashboards.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'D', 'FreshHarvest AgriTech (D) is for computer science students, pays £400/week, is fully remote, and involves greenhouse sensor dashboards.', 'easy', 'ml-r-02-p2', 'University Summer Internships & Placements Board', NULL),
('f1100000-0000-4000-8000-00000000002c'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten internship advertisements (A–J) and match each student (Questions 7–14) to the single placement that satisfies all three of their requirements.

A. GreenGrid Energy
8-week paid internship (£380/week) | Bristol (on-site). Open to engineering or physics undergraduates; focus on solar battery modelling.

B. CivicPress Media
6-week unpaid journalism placement (travel expenses covered) | London or hybrid (2 days in office). Open to any degree; write local politics articles and edit podcasts.

C. Heritage Museums Trust
10-week paid curatorial internship (£350/week) | Edinburgh (on-site). Requires a history or archaeology background; catalogue medieval manuscripts and assist with exhibition lighting.

D. FreshHarvest AgriTech
8-week paid placement (£400/week) | Fully remote. For computer science or data students; build Python dashboards for greenhouse climate sensors.

E. BlueWave Marine Conservation
4-week unpaid field placement (free shared cottage accommodation included) | Cornwall coast. Open to biology or environmental science students; conduct rocky-shore species surveys.

F. FinTrack Advisory
12-week paid internship (£450/week) | Manchester (on-site). For economics or finance students; assist analysts with quarterly retail sector reports.

G. BrightStart Youth Charity
6-week paid placement (£320/week) | Birmingham (on-site). Open to all degree disciplines; organise summer literacy workshops for primary schoolchildren.

H. AeroCraft Design Studio
10-week paid industrial design internship (£410/week) | Coventry (on-site). Requires a CAD portfolio submission; prototype lightweight drone casings.

I. MedLink Clinical Research
8-week paid placement (£390/week) | Oxford (hybrid: 3 days office, 2 days home). For pharmacy or life sciences students; review patient trial datasets.

J. PolyglotEd Tech
6-week paid internship (£360/week) | Fully remote. Open to modern languages or linguistics students; test adaptive vocabulary exercises and record native-speaker audio prompts.', NULL, 'Question 9: Amara is studying history, wants a paid 10-week internship, and hopes to work with historical manuscripts.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'C', 'Heritage Museums Trust (C) requires a history background, lasts 10 weeks (paid £350/week), and involves cataloguing medieval manuscripts.', 'easy', 'ml-r-02-p2', 'University Summer Internships & Placements Board', NULL),
('f1100000-0000-4000-8000-00000000002d'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten internship advertisements (A–J) and match each student (Questions 7–14) to the single placement that satisfies all three of their requirements.

A. GreenGrid Energy
8-week paid internship (£380/week) | Bristol (on-site). Open to engineering or physics undergraduates; focus on solar battery modelling.

B. CivicPress Media
6-week unpaid journalism placement (travel expenses covered) | London or hybrid (2 days in office). Open to any degree; write local politics articles and edit podcasts.

C. Heritage Museums Trust
10-week paid curatorial internship (£350/week) | Edinburgh (on-site). Requires a history or archaeology background; catalogue medieval manuscripts and assist with exhibition lighting.

D. FreshHarvest AgriTech
8-week paid placement (£400/week) | Fully remote. For computer science or data students; build Python dashboards for greenhouse climate sensors.

E. BlueWave Marine Conservation
4-week unpaid field placement (free shared cottage accommodation included) | Cornwall coast. Open to biology or environmental science students; conduct rocky-shore species surveys.

F. FinTrack Advisory
12-week paid internship (£450/week) | Manchester (on-site). For economics or finance students; assist analysts with quarterly retail sector reports.

G. BrightStart Youth Charity
6-week paid placement (£320/week) | Birmingham (on-site). Open to all degree disciplines; organise summer literacy workshops for primary schoolchildren.

H. AeroCraft Design Studio
10-week paid industrial design internship (£410/week) | Coventry (on-site). Requires a CAD portfolio submission; prototype lightweight drone casings.

I. MedLink Clinical Research
8-week paid placement (£390/week) | Oxford (hybrid: 3 days office, 2 days home). For pharmacy or life sciences students; review patient trial datasets.

J. PolyglotEd Tech
6-week paid internship (£360/week) | Fully remote. Open to modern languages or linguistics students; test adaptive vocabulary exercises and record native-speaker audio prompts.', NULL, 'Question 10: Tom studies environmental science, can accept an unpaid role if accommodation is provided, and wants coastal fieldwork.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'E', 'BlueWave Marine Conservation (E) accepts environmental science students, includes free cottage accommodation, and runs rocky-shore surveys on the Cornwall coast.', 'easy', 'ml-r-02-p2', 'University Summer Internships & Placements Board', NULL),
('f1100000-0000-4000-8000-00000000002e'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten internship advertisements (A–J) and match each student (Questions 7–14) to the single placement that satisfies all three of their requirements.

A. GreenGrid Energy
8-week paid internship (£380/week) | Bristol (on-site). Open to engineering or physics undergraduates; focus on solar battery modelling.

B. CivicPress Media
6-week unpaid journalism placement (travel expenses covered) | London or hybrid (2 days in office). Open to any degree; write local politics articles and edit podcasts.

C. Heritage Museums Trust
10-week paid curatorial internship (£350/week) | Edinburgh (on-site). Requires a history or archaeology background; catalogue medieval manuscripts and assist with exhibition lighting.

D. FreshHarvest AgriTech
8-week paid placement (£400/week) | Fully remote. For computer science or data students; build Python dashboards for greenhouse climate sensors.

E. BlueWave Marine Conservation
4-week unpaid field placement (free shared cottage accommodation included) | Cornwall coast. Open to biology or environmental science students; conduct rocky-shore species surveys.

F. FinTrack Advisory
12-week paid internship (£450/week) | Manchester (on-site). For economics or finance students; assist analysts with quarterly retail sector reports.

G. BrightStart Youth Charity
6-week paid placement (£320/week) | Birmingham (on-site). Open to all degree disciplines; organise summer literacy workshops for primary schoolchildren.

H. AeroCraft Design Studio
10-week paid industrial design internship (£410/week) | Coventry (on-site). Requires a CAD portfolio submission; prototype lightweight drone casings.

I. MedLink Clinical Research
8-week paid placement (£390/week) | Oxford (hybrid: 3 days office, 2 days home). For pharmacy or life sciences students; review patient trial datasets.

J. PolyglotEd Tech
6-week paid internship (£360/week) | Fully remote. Open to modern languages or linguistics students; test adaptive vocabulary exercises and record native-speaker audio prompts.', NULL, 'Question 11: Priya is a pharmacy student who wants a hybrid work pattern and experience reviewing clinical trial datasets.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'I', 'MedLink Clinical Research (I) is for pharmacy students, offers a hybrid schedule (3 days office, 2 days home), and involves reviewing patient trial datasets.', 'easy', 'ml-r-02-p2', 'University Summer Internships & Placements Board', NULL),
('f1100000-0000-4000-8000-00000000002f'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten internship advertisements (A–J) and match each student (Questions 7–14) to the single placement that satisfies all three of their requirements.

A. GreenGrid Energy
8-week paid internship (£380/week) | Bristol (on-site). Open to engineering or physics undergraduates; focus on solar battery modelling.

B. CivicPress Media
6-week unpaid journalism placement (travel expenses covered) | London or hybrid (2 days in office). Open to any degree; write local politics articles and edit podcasts.

C. Heritage Museums Trust
10-week paid curatorial internship (£350/week) | Edinburgh (on-site). Requires a history or archaeology background; catalogue medieval manuscripts and assist with exhibition lighting.

D. FreshHarvest AgriTech
8-week paid placement (£400/week) | Fully remote. For computer science or data students; build Python dashboards for greenhouse climate sensors.

E. BlueWave Marine Conservation
4-week unpaid field placement (free shared cottage accommodation included) | Cornwall coast. Open to biology or environmental science students; conduct rocky-shore species surveys.

F. FinTrack Advisory
12-week paid internship (£450/week) | Manchester (on-site). For economics or finance students; assist analysts with quarterly retail sector reports.

G. BrightStart Youth Charity
6-week paid placement (£320/week) | Birmingham (on-site). Open to all degree disciplines; organise summer literacy workshops for primary schoolchildren.

H. AeroCraft Design Studio
10-week paid industrial design internship (£410/week) | Coventry (on-site). Requires a CAD portfolio submission; prototype lightweight drone casings.

I. MedLink Clinical Research
8-week paid placement (£390/week) | Oxford (hybrid: 3 days office, 2 days home). For pharmacy or life sciences students; review patient trial datasets.

J. PolyglotEd Tech
6-week paid internship (£360/week) | Fully remote. Open to modern languages or linguistics students; test adaptive vocabulary exercises and record native-speaker audio prompts.', NULL, 'Question 12: Owen is studying sociology, needs a paid summer role, and wants to run literacy activities for young children.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'G', 'BrightStart Youth Charity (G) is open to all disciplines (including sociology), pays £320/week, and focuses on primary school literacy workshops.', 'easy', 'ml-r-02-p2', 'University Summer Internships & Placements Board', NULL),
('f1100000-0000-4000-8000-000000000030'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten internship advertisements (A–J) and match each student (Questions 7–14) to the single placement that satisfies all three of their requirements.

A. GreenGrid Energy
8-week paid internship (£380/week) | Bristol (on-site). Open to engineering or physics undergraduates; focus on solar battery modelling.

B. CivicPress Media
6-week unpaid journalism placement (travel expenses covered) | London or hybrid (2 days in office). Open to any degree; write local politics articles and edit podcasts.

C. Heritage Museums Trust
10-week paid curatorial internship (£350/week) | Edinburgh (on-site). Requires a history or archaeology background; catalogue medieval manuscripts and assist with exhibition lighting.

D. FreshHarvest AgriTech
8-week paid placement (£400/week) | Fully remote. For computer science or data students; build Python dashboards for greenhouse climate sensors.

E. BlueWave Marine Conservation
4-week unpaid field placement (free shared cottage accommodation included) | Cornwall coast. Open to biology or environmental science students; conduct rocky-shore species surveys.

F. FinTrack Advisory
12-week paid internship (£450/week) | Manchester (on-site). For economics or finance students; assist analysts with quarterly retail sector reports.

G. BrightStart Youth Charity
6-week paid placement (£320/week) | Birmingham (on-site). Open to all degree disciplines; organise summer literacy workshops for primary schoolchildren.

H. AeroCraft Design Studio
10-week paid industrial design internship (£410/week) | Coventry (on-site). Requires a CAD portfolio submission; prototype lightweight drone casings.

I. MedLink Clinical Research
8-week paid placement (£390/week) | Oxford (hybrid: 3 days office, 2 days home). For pharmacy or life sciences students; review patient trial datasets.

J. PolyglotEd Tech
6-week paid internship (£360/week) | Fully remote. Open to modern languages or linguistics students; test adaptive vocabulary exercises and record native-speaker audio prompts.', NULL, 'Question 13: Zara is an industrial design student with a CAD portfolio who wants a paid 10-week role building prototypes.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'H', 'AeroCraft Design Studio (H) is a 10-week paid industrial design internship requiring a CAD portfolio to prototype drone casings.', 'easy', 'ml-r-02-p2', 'University Summer Internships & Placements Board', NULL),
('f1100000-0000-4000-8000-000000000031'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten internship advertisements (A–J) and match each student (Questions 7–14) to the single placement that satisfies all three of their requirements.

A. GreenGrid Energy
8-week paid internship (£380/week) | Bristol (on-site). Open to engineering or physics undergraduates; focus on solar battery modelling.

B. CivicPress Media
6-week unpaid journalism placement (travel expenses covered) | London or hybrid (2 days in office). Open to any degree; write local politics articles and edit podcasts.

C. Heritage Museums Trust
10-week paid curatorial internship (£350/week) | Edinburgh (on-site). Requires a history or archaeology background; catalogue medieval manuscripts and assist with exhibition lighting.

D. FreshHarvest AgriTech
8-week paid placement (£400/week) | Fully remote. For computer science or data students; build Python dashboards for greenhouse climate sensors.

E. BlueWave Marine Conservation
4-week unpaid field placement (free shared cottage accommodation included) | Cornwall coast. Open to biology or environmental science students; conduct rocky-shore species surveys.

F. FinTrack Advisory
12-week paid internship (£450/week) | Manchester (on-site). For economics or finance students; assist analysts with quarterly retail sector reports.

G. BrightStart Youth Charity
6-week paid placement (£320/week) | Birmingham (on-site). Open to all degree disciplines; organise summer literacy workshops for primary schoolchildren.

H. AeroCraft Design Studio
10-week paid industrial design internship (£410/week) | Coventry (on-site). Requires a CAD portfolio submission; prototype lightweight drone casings.

I. MedLink Clinical Research
8-week paid placement (£390/week) | Oxford (hybrid: 3 days office, 2 days home). For pharmacy or life sciences students; review patient trial datasets.

J. PolyglotEd Tech
6-week paid internship (£360/week) | Fully remote. Open to modern languages or linguistics students; test adaptive vocabulary exercises and record native-speaker audio prompts.', NULL, 'Question 14: Sam is studying economics, wants a 12-week paid placement, and is looking for financial analysis work in Manchester.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'F', 'FinTrack Advisory (F) is a 12-week paid (£450/week) placement in Manchester for economics students assisting with retail sector reports.', 'easy', 'ml-r-02-p2', 'University Summer Internships & Placements Board', NULL),
('f1100000-0000-4000-8000-000000000032'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How Central Asian weavers blended foreign motifs into local cloth
B. Synthetic dyes replacing natural pigments in the nineteenth century
C. Silk as currency, diplomatic gift, and status symbol
D. Archaeological preservation in arid desert tombs
E. The secret of sericulture and its gradual spread westward
F. Maritime shipping routes overtaking overland camel caravans
G. Natural sources behind the Silk Road''s vivid colours
H. The revival of ikat dyeing in modern fashion houses

Paragraph I
For centuries, Chinese artisans guarded the biological secret behind silk production: the cultivation of mulberry-eating Bombyx mori silkworms and the delicate unravelling of their cocoons into continuous filaments. Imperial edicts forbade the export of silkworm eggs or mulberry seeds on pain of death. Nevertheless, by the fifth and sixth centuries CE, knowledge of sericulture had quietly travelled westward along oasis towns into Sogdiana, Persia, and the Byzantine Empire—carried, according to legend, inside hollow bamboo walking sticks.

Paragraph II
Along the caravan routes, bolts of woven silk functioned as far more than luxury apparel. In oasis cities such as Turpan and Samarkand, standardised lengths of plain silk served as a trusted medium of exchange when silver coins were scarce, paying soldiers'' wages and settling tax bills. Rulers also dispatched diplomatic embassies laden with brocade robes to cement alliances with nomadic confederations, using fine textiles to project authority and reward loyalty across vast distances.

Paragraph III
Textiles excavated from Silk Road sites reveal an astonishing palette achieved entirely from plants, minerals, and insects. Dyers coaxed deep blues from fermented indigo leaves, fiery reds from madder roots and crushed cochineal-like scale insects, and luminous yellows from saffron stigmas or pomegranate rinds. Achieving colourfast shades required mordants—metallic salts such as alum—that chemically bound the dye molecules to silk and wool fibres so garments would not fade in harsh desert sunlight.

Paragraph IV
Weavers in Central Asia rarely copied imported patterns passively; instead, they fused artistic traditions from China, Sassanian Persia, and the Mediterranean into distinctive hybrids. Sogdian workshops, for instance, produced silk roundels framing winged horses, hunting monarchs, and lotus blossoms—combining Persian royal iconography with Chinese cloud scrolls and Hellenistic symmetry. These vibrant cloths travelled both east and west, influencing cathedral vestments in Europe and court robes in Nara, Japan.

Paragraph V
Remarkably, historians can study these fragile fabrics today thanks to the extreme climate of the Tarim Basin and surrounding deserts. In damp soils, organic proteins like silk and wool decompose within decades. Yet in dry desert cemeteries such as Astana, desiccated air and salty sand halted bacterial decay, preserving tunics, embroidered slippers, and woven banners for over a millennium with their stitches and dyes still legible.

Paragraph VI
In recent decades, traditional Central Asian resist-dyeing—known locally as abrbandi or ikat, in which warp threads are bound and dyed before weaving—has experienced a creative renaissance. Contemporary designers in Tashkent, Paris, and Milan collaborate with master artisans in Margilan to adapt bold, feathered geometric patterns for modern coats and interiors, ensuring that hand-loomed silk craftsmanship remains economically viable for younger generations.', NULL, 'Question 15: Choose the best heading for Paragraph I.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'E', 'Paragraph I describes how silkworm cultivation (sericulture) was guarded in China and gradually spread westward.', 'medium', 'ml-r-02-p3', 'Threads Across the Steppe: Silk Road Textiles', NULL),
('f1100000-0000-4000-8000-000000000033'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How Central Asian weavers blended foreign motifs into local cloth
B. Synthetic dyes replacing natural pigments in the nineteenth century
C. Silk as currency, diplomatic gift, and status symbol
D. Archaeological preservation in arid desert tombs
E. The secret of sericulture and its gradual spread westward
F. Maritime shipping routes overtaking overland camel caravans
G. Natural sources behind the Silk Road''s vivid colours
H. The revival of ikat dyeing in modern fashion houses

Paragraph I
For centuries, Chinese artisans guarded the biological secret behind silk production: the cultivation of mulberry-eating Bombyx mori silkworms and the delicate unravelling of their cocoons into continuous filaments. Imperial edicts forbade the export of silkworm eggs or mulberry seeds on pain of death. Nevertheless, by the fifth and sixth centuries CE, knowledge of sericulture had quietly travelled westward along oasis towns into Sogdiana, Persia, and the Byzantine Empire—carried, according to legend, inside hollow bamboo walking sticks.

Paragraph II
Along the caravan routes, bolts of woven silk functioned as far more than luxury apparel. In oasis cities such as Turpan and Samarkand, standardised lengths of plain silk served as a trusted medium of exchange when silver coins were scarce, paying soldiers'' wages and settling tax bills. Rulers also dispatched diplomatic embassies laden with brocade robes to cement alliances with nomadic confederations, using fine textiles to project authority and reward loyalty across vast distances.

Paragraph III
Textiles excavated from Silk Road sites reveal an astonishing palette achieved entirely from plants, minerals, and insects. Dyers coaxed deep blues from fermented indigo leaves, fiery reds from madder roots and crushed cochineal-like scale insects, and luminous yellows from saffron stigmas or pomegranate rinds. Achieving colourfast shades required mordants—metallic salts such as alum—that chemically bound the dye molecules to silk and wool fibres so garments would not fade in harsh desert sunlight.

Paragraph IV
Weavers in Central Asia rarely copied imported patterns passively; instead, they fused artistic traditions from China, Sassanian Persia, and the Mediterranean into distinctive hybrids. Sogdian workshops, for instance, produced silk roundels framing winged horses, hunting monarchs, and lotus blossoms—combining Persian royal iconography with Chinese cloud scrolls and Hellenistic symmetry. These vibrant cloths travelled both east and west, influencing cathedral vestments in Europe and court robes in Nara, Japan.

Paragraph V
Remarkably, historians can study these fragile fabrics today thanks to the extreme climate of the Tarim Basin and surrounding deserts. In damp soils, organic proteins like silk and wool decompose within decades. Yet in dry desert cemeteries such as Astana, desiccated air and salty sand halted bacterial decay, preserving tunics, embroidered slippers, and woven banners for over a millennium with their stitches and dyes still legible.

Paragraph VI
In recent decades, traditional Central Asian resist-dyeing—known locally as abrbandi or ikat, in which warp threads are bound and dyed before weaving—has experienced a creative renaissance. Contemporary designers in Tashkent, Paris, and Milan collaborate with master artisans in Margilan to adapt bold, feathered geometric patterns for modern coats and interiors, ensuring that hand-loomed silk craftsmanship remains economically viable for younger generations.', NULL, 'Question 16: Choose the best heading for Paragraph II.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'C', 'Paragraph II explains that silk bolts were used as currency for wages and taxes, as well as diplomatic gifts signalling status.', 'medium', 'ml-r-02-p3', 'Threads Across the Steppe: Silk Road Textiles', NULL),
('f1100000-0000-4000-8000-000000000034'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How Central Asian weavers blended foreign motifs into local cloth
B. Synthetic dyes replacing natural pigments in the nineteenth century
C. Silk as currency, diplomatic gift, and status symbol
D. Archaeological preservation in arid desert tombs
E. The secret of sericulture and its gradual spread westward
F. Maritime shipping routes overtaking overland camel caravans
G. Natural sources behind the Silk Road''s vivid colours
H. The revival of ikat dyeing in modern fashion houses

Paragraph I
For centuries, Chinese artisans guarded the biological secret behind silk production: the cultivation of mulberry-eating Bombyx mori silkworms and the delicate unravelling of their cocoons into continuous filaments. Imperial edicts forbade the export of silkworm eggs or mulberry seeds on pain of death. Nevertheless, by the fifth and sixth centuries CE, knowledge of sericulture had quietly travelled westward along oasis towns into Sogdiana, Persia, and the Byzantine Empire—carried, according to legend, inside hollow bamboo walking sticks.

Paragraph II
Along the caravan routes, bolts of woven silk functioned as far more than luxury apparel. In oasis cities such as Turpan and Samarkand, standardised lengths of plain silk served as a trusted medium of exchange when silver coins were scarce, paying soldiers'' wages and settling tax bills. Rulers also dispatched diplomatic embassies laden with brocade robes to cement alliances with nomadic confederations, using fine textiles to project authority and reward loyalty across vast distances.

Paragraph III
Textiles excavated from Silk Road sites reveal an astonishing palette achieved entirely from plants, minerals, and insects. Dyers coaxed deep blues from fermented indigo leaves, fiery reds from madder roots and crushed cochineal-like scale insects, and luminous yellows from saffron stigmas or pomegranate rinds. Achieving colourfast shades required mordants—metallic salts such as alum—that chemically bound the dye molecules to silk and wool fibres so garments would not fade in harsh desert sunlight.

Paragraph IV
Weavers in Central Asia rarely copied imported patterns passively; instead, they fused artistic traditions from China, Sassanian Persia, and the Mediterranean into distinctive hybrids. Sogdian workshops, for instance, produced silk roundels framing winged horses, hunting monarchs, and lotus blossoms—combining Persian royal iconography with Chinese cloud scrolls and Hellenistic symmetry. These vibrant cloths travelled both east and west, influencing cathedral vestments in Europe and court robes in Nara, Japan.

Paragraph V
Remarkably, historians can study these fragile fabrics today thanks to the extreme climate of the Tarim Basin and surrounding deserts. In damp soils, organic proteins like silk and wool decompose within decades. Yet in dry desert cemeteries such as Astana, desiccated air and salty sand halted bacterial decay, preserving tunics, embroidered slippers, and woven banners for over a millennium with their stitches and dyes still legible.

Paragraph VI
In recent decades, traditional Central Asian resist-dyeing—known locally as abrbandi or ikat, in which warp threads are bound and dyed before weaving—has experienced a creative renaissance. Contemporary designers in Tashkent, Paris, and Milan collaborate with master artisans in Margilan to adapt bold, feathered geometric patterns for modern coats and interiors, ensuring that hand-loomed silk craftsmanship remains economically viable for younger generations.', NULL, 'Question 17: Choose the best heading for Paragraph III.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'G', 'Paragraph III details the natural plant, mineral, and insect sources used to dye Silk Road textiles.', 'medium', 'ml-r-02-p3', 'Threads Across the Steppe: Silk Road Textiles', NULL),
('f1100000-0000-4000-8000-000000000035'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How Central Asian weavers blended foreign motifs into local cloth
B. Synthetic dyes replacing natural pigments in the nineteenth century
C. Silk as currency, diplomatic gift, and status symbol
D. Archaeological preservation in arid desert tombs
E. The secret of sericulture and its gradual spread westward
F. Maritime shipping routes overtaking overland camel caravans
G. Natural sources behind the Silk Road''s vivid colours
H. The revival of ikat dyeing in modern fashion houses

Paragraph I
For centuries, Chinese artisans guarded the biological secret behind silk production: the cultivation of mulberry-eating Bombyx mori silkworms and the delicate unravelling of their cocoons into continuous filaments. Imperial edicts forbade the export of silkworm eggs or mulberry seeds on pain of death. Nevertheless, by the fifth and sixth centuries CE, knowledge of sericulture had quietly travelled westward along oasis towns into Sogdiana, Persia, and the Byzantine Empire—carried, according to legend, inside hollow bamboo walking sticks.

Paragraph II
Along the caravan routes, bolts of woven silk functioned as far more than luxury apparel. In oasis cities such as Turpan and Samarkand, standardised lengths of plain silk served as a trusted medium of exchange when silver coins were scarce, paying soldiers'' wages and settling tax bills. Rulers also dispatched diplomatic embassies laden with brocade robes to cement alliances with nomadic confederations, using fine textiles to project authority and reward loyalty across vast distances.

Paragraph III
Textiles excavated from Silk Road sites reveal an astonishing palette achieved entirely from plants, minerals, and insects. Dyers coaxed deep blues from fermented indigo leaves, fiery reds from madder roots and crushed cochineal-like scale insects, and luminous yellows from saffron stigmas or pomegranate rinds. Achieving colourfast shades required mordants—metallic salts such as alum—that chemically bound the dye molecules to silk and wool fibres so garments would not fade in harsh desert sunlight.

Paragraph IV
Weavers in Central Asia rarely copied imported patterns passively; instead, they fused artistic traditions from China, Sassanian Persia, and the Mediterranean into distinctive hybrids. Sogdian workshops, for instance, produced silk roundels framing winged horses, hunting monarchs, and lotus blossoms—combining Persian royal iconography with Chinese cloud scrolls and Hellenistic symmetry. These vibrant cloths travelled both east and west, influencing cathedral vestments in Europe and court robes in Nara, Japan.

Paragraph V
Remarkably, historians can study these fragile fabrics today thanks to the extreme climate of the Tarim Basin and surrounding deserts. In damp soils, organic proteins like silk and wool decompose within decades. Yet in dry desert cemeteries such as Astana, desiccated air and salty sand halted bacterial decay, preserving tunics, embroidered slippers, and woven banners for over a millennium with their stitches and dyes still legible.

Paragraph VI
In recent decades, traditional Central Asian resist-dyeing—known locally as abrbandi or ikat, in which warp threads are bound and dyed before weaving—has experienced a creative renaissance. Contemporary designers in Tashkent, Paris, and Milan collaborate with master artisans in Margilan to adapt bold, feathered geometric patterns for modern coats and interiors, ensuring that hand-loomed silk craftsmanship remains economically viable for younger generations.', NULL, 'Question 18: Choose the best heading for Paragraph IV.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'A', 'Paragraph IV shows how Central Asian weavers combined Persian, Chinese, and Mediterranean motifs into hybrid designs.', 'medium', 'ml-r-02-p3', 'Threads Across the Steppe: Silk Road Textiles', NULL),
('f1100000-0000-4000-8000-000000000036'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How Central Asian weavers blended foreign motifs into local cloth
B. Synthetic dyes replacing natural pigments in the nineteenth century
C. Silk as currency, diplomatic gift, and status symbol
D. Archaeological preservation in arid desert tombs
E. The secret of sericulture and its gradual spread westward
F. Maritime shipping routes overtaking overland camel caravans
G. Natural sources behind the Silk Road''s vivid colours
H. The revival of ikat dyeing in modern fashion houses

Paragraph I
For centuries, Chinese artisans guarded the biological secret behind silk production: the cultivation of mulberry-eating Bombyx mori silkworms and the delicate unravelling of their cocoons into continuous filaments. Imperial edicts forbade the export of silkworm eggs or mulberry seeds on pain of death. Nevertheless, by the fifth and sixth centuries CE, knowledge of sericulture had quietly travelled westward along oasis towns into Sogdiana, Persia, and the Byzantine Empire—carried, according to legend, inside hollow bamboo walking sticks.

Paragraph II
Along the caravan routes, bolts of woven silk functioned as far more than luxury apparel. In oasis cities such as Turpan and Samarkand, standardised lengths of plain silk served as a trusted medium of exchange when silver coins were scarce, paying soldiers'' wages and settling tax bills. Rulers also dispatched diplomatic embassies laden with brocade robes to cement alliances with nomadic confederations, using fine textiles to project authority and reward loyalty across vast distances.

Paragraph III
Textiles excavated from Silk Road sites reveal an astonishing palette achieved entirely from plants, minerals, and insects. Dyers coaxed deep blues from fermented indigo leaves, fiery reds from madder roots and crushed cochineal-like scale insects, and luminous yellows from saffron stigmas or pomegranate rinds. Achieving colourfast shades required mordants—metallic salts such as alum—that chemically bound the dye molecules to silk and wool fibres so garments would not fade in harsh desert sunlight.

Paragraph IV
Weavers in Central Asia rarely copied imported patterns passively; instead, they fused artistic traditions from China, Sassanian Persia, and the Mediterranean into distinctive hybrids. Sogdian workshops, for instance, produced silk roundels framing winged horses, hunting monarchs, and lotus blossoms—combining Persian royal iconography with Chinese cloud scrolls and Hellenistic symmetry. These vibrant cloths travelled both east and west, influencing cathedral vestments in Europe and court robes in Nara, Japan.

Paragraph V
Remarkably, historians can study these fragile fabrics today thanks to the extreme climate of the Tarim Basin and surrounding deserts. In damp soils, organic proteins like silk and wool decompose within decades. Yet in dry desert cemeteries such as Astana, desiccated air and salty sand halted bacterial decay, preserving tunics, embroidered slippers, and woven banners for over a millennium with their stitches and dyes still legible.

Paragraph VI
In recent decades, traditional Central Asian resist-dyeing—known locally as abrbandi or ikat, in which warp threads are bound and dyed before weaving—has experienced a creative renaissance. Contemporary designers in Tashkent, Paris, and Milan collaborate with master artisans in Margilan to adapt bold, feathered geometric patterns for modern coats and interiors, ensuring that hand-loomed silk craftsmanship remains economically viable for younger generations.', NULL, 'Question 19: Choose the best heading for Paragraph V.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'D', 'Paragraph V explains how dry, salty desert burial sites in the Tarim Basin preserved fragile textiles for over a thousand years.', 'medium', 'ml-r-02-p3', 'Threads Across the Steppe: Silk Road Textiles', NULL),
('f1100000-0000-4000-8000-000000000037'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How Central Asian weavers blended foreign motifs into local cloth
B. Synthetic dyes replacing natural pigments in the nineteenth century
C. Silk as currency, diplomatic gift, and status symbol
D. Archaeological preservation in arid desert tombs
E. The secret of sericulture and its gradual spread westward
F. Maritime shipping routes overtaking overland camel caravans
G. Natural sources behind the Silk Road''s vivid colours
H. The revival of ikat dyeing in modern fashion houses

Paragraph I
For centuries, Chinese artisans guarded the biological secret behind silk production: the cultivation of mulberry-eating Bombyx mori silkworms and the delicate unravelling of their cocoons into continuous filaments. Imperial edicts forbade the export of silkworm eggs or mulberry seeds on pain of death. Nevertheless, by the fifth and sixth centuries CE, knowledge of sericulture had quietly travelled westward along oasis towns into Sogdiana, Persia, and the Byzantine Empire—carried, according to legend, inside hollow bamboo walking sticks.

Paragraph II
Along the caravan routes, bolts of woven silk functioned as far more than luxury apparel. In oasis cities such as Turpan and Samarkand, standardised lengths of plain silk served as a trusted medium of exchange when silver coins were scarce, paying soldiers'' wages and settling tax bills. Rulers also dispatched diplomatic embassies laden with brocade robes to cement alliances with nomadic confederations, using fine textiles to project authority and reward loyalty across vast distances.

Paragraph III
Textiles excavated from Silk Road sites reveal an astonishing palette achieved entirely from plants, minerals, and insects. Dyers coaxed deep blues from fermented indigo leaves, fiery reds from madder roots and crushed cochineal-like scale insects, and luminous yellows from saffron stigmas or pomegranate rinds. Achieving colourfast shades required mordants—metallic salts such as alum—that chemically bound the dye molecules to silk and wool fibres so garments would not fade in harsh desert sunlight.

Paragraph IV
Weavers in Central Asia rarely copied imported patterns passively; instead, they fused artistic traditions from China, Sassanian Persia, and the Mediterranean into distinctive hybrids. Sogdian workshops, for instance, produced silk roundels framing winged horses, hunting monarchs, and lotus blossoms—combining Persian royal iconography with Chinese cloud scrolls and Hellenistic symmetry. These vibrant cloths travelled both east and west, influencing cathedral vestments in Europe and court robes in Nara, Japan.

Paragraph V
Remarkably, historians can study these fragile fabrics today thanks to the extreme climate of the Tarim Basin and surrounding deserts. In damp soils, organic proteins like silk and wool decompose within decades. Yet in dry desert cemeteries such as Astana, desiccated air and salty sand halted bacterial decay, preserving tunics, embroidered slippers, and woven banners for over a millennium with their stitches and dyes still legible.

Paragraph VI
In recent decades, traditional Central Asian resist-dyeing—known locally as abrbandi or ikat, in which warp threads are bound and dyed before weaving—has experienced a creative renaissance. Contemporary designers in Tashkent, Paris, and Milan collaborate with master artisans in Margilan to adapt bold, feathered geometric patterns for modern coats and interiors, ensuring that hand-loomed silk craftsmanship remains economically viable for younger generations.', NULL, 'Question 20: Choose the best heading for Paragraph VI.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'H', 'Paragraph VI focuses on the modern revival of traditional ikat (abrbandi) dyeing through collaborations with contemporary fashion designers.', 'medium', 'ml-r-02-p3', 'Threads Across the Steppe: Silk Road Textiles', NULL),
('f1100000-0000-4000-8000-000000000038'::uuid, 'multilevel', 'reading', 4, 'mcq', 'When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.

At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to ''telepressure'': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.

Equally significant is the loss of ''ambient awareness''—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.

This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from ''proximity bias'', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.

Leading organisations have therefore moved beyond simplistic ''return-to-office'' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.', NULL, 'Question 21: According to Paragraph 2, what useful psychological function did the daily commute traditionally perform?', '["It allowed employees to catch up on emails before arriving.","It acted as a mental boundary separating work from home life.","It reduced the amount of open-plan noise in offices.","It prevented managers from monitoring response times."]'::jsonb, 'It acted as a mental boundary separating work from home life.', 'Paragraph 2 describes the physical commute as a ''psychological decompression chamber'' signalling when work began or ended.', 'hard', 'ml-r-02-p4', 'The Invisible Office: Psychological Realities of Remote Work', NULL),
('f1100000-0000-4000-8000-000000000039'::uuid, 'multilevel', 'reading', 4, 'mcq', 'When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.

At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to ''telepressure'': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.

Equally significant is the loss of ''ambient awareness''—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.

This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from ''proximity bias'', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.

Leading organisations have therefore moved beyond simplistic ''return-to-office'' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.', NULL, 'Question 22: What does research on distributed software teams in Paragraph 3 show?', '["Individual analytical work suffers severely when done from home.","Close teammates stop communicating altogether in remote settings.","Informal connections between different departments tend to weaken.","Video calls are more effective than coffee-machine chats for mentoring."]'::jsonb, 'Informal connections between different departments tend to weaken.', 'Paragraph 3 notes that cross-departmental collaboration becomes more siloed and ''weak ties across different divisions quietly atrophy''.', 'hard', 'ml-r-02-p4', 'The Invisible Office: Psychological Realities of Remote Work', NULL),
('f1100000-0000-4000-8000-00000000003a'::uuid, 'multilevel', 'reading', 4, 'mcq', 'When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.

At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to ''telepressure'': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.

Equally significant is the loss of ''ambient awareness''—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.

This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from ''proximity bias'', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.

Leading organisations have therefore moved beyond simplistic ''return-to-office'' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.', NULL, 'Question 23: Why are recent graduates more vulnerable in remote-only workplaces than senior staff?', '["They lack the technical skills needed for video-conferencing tools.","They miss observational learning and may be disadvantaged by proximity bias.","They are legally barred from working flexible hours in most firms.","They prefer open-plan offices to quiet home environments."]'::jsonb, 'They miss observational learning and may be disadvantaged by proximity bias.', 'Paragraph 4 explains that recent graduates miss watching experienced managers in action and risk losing out to in-person staff due to proximity bias.', 'hard', 'ml-r-02-p4', 'The Invisible Office: Psychological Realities of Remote Work', NULL),
('f1100000-0000-4000-8000-00000000003b'::uuid, 'multilevel', 'reading', 4, 'mcq', 'When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.

At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to ''telepressure'': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.

Equally significant is the loss of ''ambient awareness''—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.

This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from ''proximity bias'', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.

Leading organisations have therefore moved beyond simplistic ''return-to-office'' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.', NULL, 'Question 24: What do psychologists recommend in the final paragraph for building a healthy remote culture?', '["Installing activity-tracking software to ensure fair hours","Requiring all employees to return to the office five days a week","Setting clear expectations for response times and fair evaluation","Banning all written chat messages in favour of phone calls"]'::jsonb, 'Setting clear expectations for response times and fair evaluation', 'Paragraph 5 states that healthy remote culture depends on explicit norms around response times and transparent evaluation criteria rather than surveillance software.', 'hard', 'ml-r-02-p4', 'The Invisible Office: Psychological Realities of Remote Work', NULL),
('f1100000-0000-4000-8000-00000000003c'::uuid, 'multilevel', 'reading', 4, 'tfni', 'When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.

At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to ''telepressure'': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.

Equally significant is the loss of ''ambient awareness''—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.

This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from ''proximity bias'', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.

Leading organisations have therefore moved beyond simplistic ''return-to-office'' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.', NULL, 'Question 25: Early surveys during the initial shift to remote work mostly highlighted negative psychological effects.', '["True","False","No Information"]'::jsonb, 'False', 'Paragraph 1 states that early surveys ''painted an overwhelmingly rosy picture'', with workers reporting higher satisfaction.', 'hard', 'ml-r-02-p4', 'The Invisible Office: Psychological Realities of Remote Work', NULL),
('f1100000-0000-4000-8000-00000000003d'::uuid, 'multilevel', 'reading', 4, 'tfni', 'When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.

At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to ''telepressure'': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.

Equally significant is the loss of ''ambient awareness''—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.

This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from ''proximity bias'', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.

Leading organisations have therefore moved beyond simplistic ''return-to-office'' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.', NULL, 'Question 26: Employees who have high autonomy over their remote schedules sometimes end up working more hours than office staff.', '["True","False","No Information"]'::jsonb, 'True', 'Paragraph 2 explicitly notes that workers with the greatest scheduling autonomy ''often log longer hours than their office-bound peers''.', 'hard', 'ml-r-02-p4', 'The Invisible Office: Psychological Realities of Remote Work', NULL),
('f1100000-0000-4000-8000-00000000003e'::uuid, 'multilevel', 'reading', 4, 'tfni', 'When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.

At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to ''telepressure'': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.

Equally significant is the loss of ''ambient awareness''—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.

This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from ''proximity bias'', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.

Leading organisations have therefore moved beyond simplistic ''return-to-office'' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.', NULL, 'Question 27: Most software companies have permanently closed their physical headquarters since 2023.', '["True","False","No Information"]'::jsonb, 'No Information', 'The passage discusses distributed software teams and hybrid models, but gives no statistic or claim about most software companies closing headquarters.', 'hard', 'ml-r-02-p4', 'The Invisible Office: Psychological Realities of Remote Work', NULL),
('f1100000-0000-4000-8000-00000000003f'::uuid, 'multilevel', 'reading', 4, 'tfni', 'When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.

At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to ''telepressure'': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.

Equally significant is the loss of ''ambient awareness''—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.

This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from ''proximity bias'', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.

Leading organisations have therefore moved beyond simplistic ''return-to-office'' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.', NULL, 'Question 28: Senior employees can rely on professional relationships they formed before remote work became common.', '["True","False","No Information"]'::jsonb, 'True', 'Paragraph 4 states that senior employees who built strong reputations before going remote ''can coast on established social capital''.', 'hard', 'ml-r-02-p4', 'The Invisible Office: Psychological Realities of Remote Work', NULL),
('f1100000-0000-4000-8000-000000000040'::uuid, 'multilevel', 'reading', 4, 'tfni', 'When millions of knowledge workers shifted from glass-walled offices to kitchen tables during the early 2020s, early surveys painted an overwhelmingly rosy picture. Freed from exhausting daily commutes and open-plan noise, employees reported higher job satisfaction and greater control over their schedules. Yet as temporary emergency arrangements hardened into permanent hybrid and remote norms, organisational psychologists began observing a subtler, more ambivalent set of psychological consequences.

At the heart of this shift is the erosion of spatial and temporal boundaries. In a traditional workplace, the physical commute—however tedious—served as a psychological decompression chamber, signalling to the brain that professional duties had begun or ended. Without that transition, remote employees frequently fall prey to ''telepressure'': the internalised compulsion to respond immediately to chat pings and emails late into the evening, simply because the laptop sits three steps from the sofa. Paradoxically, workers who enjoy the greatest scheduling autonomy often log longer hours than their office-bound peers, struggling to grant themselves permission to log off.

Equally significant is the loss of ''ambient awareness''—the effortless flow of informal cues absorbed by sharing a physical room. Overhearing a colleague troubleshoot a client issue by the coffee machine, or noticing a teammate looking overwhelmed, fosters spontaneous mentoring and rapid trust-building. Remote teams, by contrast, communicate primarily through scheduled video calls and structured text channels. Research on distributed software teams indicates that while solo analytical tasks often thrive at home, cross-departmental collaboration becomes more siloed: employees continue messaging close teammates, yet weak ties across different divisions quietly atrophy.

This thinning of weak ties carries real career implications, particularly for early-career staff. Senior employees who built strong reputations before going remote can coast on established social capital. Recent graduates, however, miss out on observational learning—watching how experienced managers navigate tense negotiations or handle setbacks—and may suffer from ''proximity bias'', whereby supervisors unconsciously award promotions and high-profile projects to staff they see in person.

Leading organisations have therefore moved beyond simplistic ''return-to-office'' mandates or blanket remote policies. Instead, they are experimenting with intentional rhythms: designating specific days for collaborative brainstorming in person while protecting uninterrupted blocks of home-based deep work. Crucially, psychologists emphasise that healthy remote culture depends less on surveillance software—which reliably breeds resentment and burnout—than on explicit norms around response times and transparent criteria for performance evaluation.', NULL, 'Question 29: Surveillance software has been proven to double productivity among entry-level remote workers.', '["True","False","No Information"]'::jsonb, 'False', 'Paragraph 5 states that surveillance software ''reliably breeds resentment and burnout'', contradicting any claim of beneficial productivity.', 'hard', 'ml-r-02-p4', 'The Invisible Office: Psychological Realities of Remote Work', NULL),
('f1100000-0000-4000-8000-000000000041'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Tropical coral reefs occupy less than one percent of the ocean floor, yet they shelter roughly a quarter of all marine species. This biological abundance is particularly astonishing because tropical surface waters are notoriously nutrient-poor—often compared to marine deserts. The secret to the reef''s productivity lies in an ancient, tightly regulated partnership between stony coral animals and microscopic single-celled algae known as dinoflagellates, or zooxanthellae, which reside inside the coral''s translucent tissues.

Within this mutualistic exchange, both partners supply resources the other cannot easily obtain alone. The coral polyp provides a sunlit, sheltered habitat and delivers metabolic waste products—chiefly carbon dioxide, ammonium, and phosphorus—directly to its algal tenants. In return, the zooxanthellae harness sunlight through photosynthesis to manufacture sugars, glycerol, and amino acids, transferring up to ninety percent of their fixed carbon to the coral host. This steady stream of solar-derived energy fuels the coral''s rapid secretion of calcium carbonate skeletons, constructing the vast limestone architecture that protects coastlines from storm waves.

However, this partnership operates near its upper thermal threshold. When sea-surface temperatures rise even one to two degrees Celsius above normal summer maxima for several weeks, the photosynthetic machinery inside the algae begins to malfunction. Excess light energy overwhelms the algal chloroplasts, generating reactive oxygen species—chemically unstable molecules that damage cellular membranes and proteins in both symbionts. Faced with acute oxidative stress, the coral host expels the compromised algae from its tissues, leaving the underlying white skeleton visible through transparent flesh—a phenomenon termed coral bleaching.

A bleached coral is not immediately dead; rather, it is starving. Without its internal solar factories, the polyp must rely solely on catching passing plankton with its stinging tentacles, an energy intake rarely sufficient to sustain growth or reproduction. If ocean temperatures cool quickly, corals can reabsorb surviving algae and recover. Prolonged heatwaves, however, lead to widespread mortality. Intriguingly, marine biologists have discovered that certain coral colonies harbouring heat-tolerant algal strains—particularly members of the genus Durusdinium—resist bleaching better than neighbours hosting other clades, though often at the cost of slower skeletal growth under normal temperatures.', NULL, 'Summary Completion (ONE WORD ONLY from the passage) — Q30: Although tropical waters are low in nutrients, coral reefs thrive because microscopic ______ live inside coral tissues and share photosynthetic energy.', NULL, 'algae', 'Paragraph 1 identifies the microscopic partners living inside coral tissues as single-celled ''algae'' (zooxanthellae).', 'hard', 'ml-r-02-p5', 'Solar-Powered Reefs: The Fragile Mechanics of Coral Symbiosis', NULL),
('f1100000-0000-4000-8000-000000000042'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Tropical coral reefs occupy less than one percent of the ocean floor, yet they shelter roughly a quarter of all marine species. This biological abundance is particularly astonishing because tropical surface waters are notoriously nutrient-poor—often compared to marine deserts. The secret to the reef''s productivity lies in an ancient, tightly regulated partnership between stony coral animals and microscopic single-celled algae known as dinoflagellates, or zooxanthellae, which reside inside the coral''s translucent tissues.

Within this mutualistic exchange, both partners supply resources the other cannot easily obtain alone. The coral polyp provides a sunlit, sheltered habitat and delivers metabolic waste products—chiefly carbon dioxide, ammonium, and phosphorus—directly to its algal tenants. In return, the zooxanthellae harness sunlight through photosynthesis to manufacture sugars, glycerol, and amino acids, transferring up to ninety percent of their fixed carbon to the coral host. This steady stream of solar-derived energy fuels the coral''s rapid secretion of calcium carbonate skeletons, constructing the vast limestone architecture that protects coastlines from storm waves.

However, this partnership operates near its upper thermal threshold. When sea-surface temperatures rise even one to two degrees Celsius above normal summer maxima for several weeks, the photosynthetic machinery inside the algae begins to malfunction. Excess light energy overwhelms the algal chloroplasts, generating reactive oxygen species—chemically unstable molecules that damage cellular membranes and proteins in both symbionts. Faced with acute oxidative stress, the coral host expels the compromised algae from its tissues, leaving the underlying white skeleton visible through transparent flesh—a phenomenon termed coral bleaching.

A bleached coral is not immediately dead; rather, it is starving. Without its internal solar factories, the polyp must rely solely on catching passing plankton with its stinging tentacles, an energy intake rarely sufficient to sustain growth or reproduction. If ocean temperatures cool quickly, corals can reabsorb surviving algae and recover. Prolonged heatwaves, however, lead to widespread mortality. Intriguingly, marine biologists have discovered that certain coral colonies harbouring heat-tolerant algal strains—particularly members of the genus Durusdinium—resist bleaching better than neighbours hosting other clades, though often at the cost of slower skeletal growth under normal temperatures.', NULL, 'Summary Completion (ONE WORD ONLY from the passage) — Q31: Using up to ninety percent of the carbon supplied by their partners, corals build calcium carbonate ______ that form the reef structure.', NULL, 'skeletons', 'Paragraph 2 states that solar-derived energy fuels the coral''s rapid secretion of calcium carbonate ''skeletons''.', 'hard', 'ml-r-02-p5', 'Solar-Powered Reefs: The Fragile Mechanics of Coral Symbiosis', NULL),
('f1100000-0000-4000-8000-000000000043'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Tropical coral reefs occupy less than one percent of the ocean floor, yet they shelter roughly a quarter of all marine species. This biological abundance is particularly astonishing because tropical surface waters are notoriously nutrient-poor—often compared to marine deserts. The secret to the reef''s productivity lies in an ancient, tightly regulated partnership between stony coral animals and microscopic single-celled algae known as dinoflagellates, or zooxanthellae, which reside inside the coral''s translucent tissues.

Within this mutualistic exchange, both partners supply resources the other cannot easily obtain alone. The coral polyp provides a sunlit, sheltered habitat and delivers metabolic waste products—chiefly carbon dioxide, ammonium, and phosphorus—directly to its algal tenants. In return, the zooxanthellae harness sunlight through photosynthesis to manufacture sugars, glycerol, and amino acids, transferring up to ninety percent of their fixed carbon to the coral host. This steady stream of solar-derived energy fuels the coral''s rapid secretion of calcium carbonate skeletons, constructing the vast limestone architecture that protects coastlines from storm waves.

However, this partnership operates near its upper thermal threshold. When sea-surface temperatures rise even one to two degrees Celsius above normal summer maxima for several weeks, the photosynthetic machinery inside the algae begins to malfunction. Excess light energy overwhelms the algal chloroplasts, generating reactive oxygen species—chemically unstable molecules that damage cellular membranes and proteins in both symbionts. Faced with acute oxidative stress, the coral host expels the compromised algae from its tissues, leaving the underlying white skeleton visible through transparent flesh—a phenomenon termed coral bleaching.

A bleached coral is not immediately dead; rather, it is starving. Without its internal solar factories, the polyp must rely solely on catching passing plankton with its stinging tentacles, an energy intake rarely sufficient to sustain growth or reproduction. If ocean temperatures cool quickly, corals can reabsorb surviving algae and recover. Prolonged heatwaves, however, lead to widespread mortality. Intriguingly, marine biologists have discovered that certain coral colonies harbouring heat-tolerant algal strains—particularly members of the genus Durusdinium—resist bleaching better than neighbours hosting other clades, though often at the cost of slower skeletal growth under normal temperatures.', NULL, 'Summary Completion (ONE WORD ONLY from the passage) — Q32: Sustained ocean warming disrupts photosynthesis and creates reactive molecules that trigger oxidative ______, causing corals to expel their symbionts.', NULL, 'stress', 'Paragraph 3 states that faced with acute oxidative ''stress'', the coral host expels the compromised algae.', 'hard', 'ml-r-02-p5', 'Solar-Powered Reefs: The Fragile Mechanics of Coral Symbiosis', NULL),
('f1100000-0000-4000-8000-000000000044'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Tropical coral reefs occupy less than one percent of the ocean floor, yet they shelter roughly a quarter of all marine species. This biological abundance is particularly astonishing because tropical surface waters are notoriously nutrient-poor—often compared to marine deserts. The secret to the reef''s productivity lies in an ancient, tightly regulated partnership between stony coral animals and microscopic single-celled algae known as dinoflagellates, or zooxanthellae, which reside inside the coral''s translucent tissues.

Within this mutualistic exchange, both partners supply resources the other cannot easily obtain alone. The coral polyp provides a sunlit, sheltered habitat and delivers metabolic waste products—chiefly carbon dioxide, ammonium, and phosphorus—directly to its algal tenants. In return, the zooxanthellae harness sunlight through photosynthesis to manufacture sugars, glycerol, and amino acids, transferring up to ninety percent of their fixed carbon to the coral host. This steady stream of solar-derived energy fuels the coral''s rapid secretion of calcium carbonate skeletons, constructing the vast limestone architecture that protects coastlines from storm waves.

However, this partnership operates near its upper thermal threshold. When sea-surface temperatures rise even one to two degrees Celsius above normal summer maxima for several weeks, the photosynthetic machinery inside the algae begins to malfunction. Excess light energy overwhelms the algal chloroplasts, generating reactive oxygen species—chemically unstable molecules that damage cellular membranes and proteins in both symbionts. Faced with acute oxidative stress, the coral host expels the compromised algae from its tissues, leaving the underlying white skeleton visible through transparent flesh—a phenomenon termed coral bleaching.

A bleached coral is not immediately dead; rather, it is starving. Without its internal solar factories, the polyp must rely solely on catching passing plankton with its stinging tentacles, an energy intake rarely sufficient to sustain growth or reproduction. If ocean temperatures cool quickly, corals can reabsorb surviving algae and recover. Prolonged heatwaves, however, lead to widespread mortality. Intriguingly, marine biologists have discovered that certain coral colonies harbouring heat-tolerant algal strains—particularly members of the genus Durusdinium—resist bleaching better than neighbours hosting other clades, though often at the cost of slower skeletal growth under normal temperatures.', NULL, 'Summary Completion (ONE WORD ONLY from the passage) — Q33: While bleached corals can still capture ______ with their tentacles, this food source is rarely enough for long-term survival.', NULL, 'plankton', 'Paragraph 4 notes that without its algae, the polyp must rely solely on catching passing ''plankton'' with its tentacles.', 'hard', 'ml-r-02-p5', 'Solar-Powered Reefs: The Fragile Mechanics of Coral Symbiosis', NULL),
('f1100000-0000-4000-8000-000000000045'::uuid, 'multilevel', 'reading', 5, 'mcq', 'Tropical coral reefs occupy less than one percent of the ocean floor, yet they shelter roughly a quarter of all marine species. This biological abundance is particularly astonishing because tropical surface waters are notoriously nutrient-poor—often compared to marine deserts. The secret to the reef''s productivity lies in an ancient, tightly regulated partnership between stony coral animals and microscopic single-celled algae known as dinoflagellates, or zooxanthellae, which reside inside the coral''s translucent tissues.

Within this mutualistic exchange, both partners supply resources the other cannot easily obtain alone. The coral polyp provides a sunlit, sheltered habitat and delivers metabolic waste products—chiefly carbon dioxide, ammonium, and phosphorus—directly to its algal tenants. In return, the zooxanthellae harness sunlight through photosynthesis to manufacture sugars, glycerol, and amino acids, transferring up to ninety percent of their fixed carbon to the coral host. This steady stream of solar-derived energy fuels the coral''s rapid secretion of calcium carbonate skeletons, constructing the vast limestone architecture that protects coastlines from storm waves.

However, this partnership operates near its upper thermal threshold. When sea-surface temperatures rise even one to two degrees Celsius above normal summer maxima for several weeks, the photosynthetic machinery inside the algae begins to malfunction. Excess light energy overwhelms the algal chloroplasts, generating reactive oxygen species—chemically unstable molecules that damage cellular membranes and proteins in both symbionts. Faced with acute oxidative stress, the coral host expels the compromised algae from its tissues, leaving the underlying white skeleton visible through transparent flesh—a phenomenon termed coral bleaching.

A bleached coral is not immediately dead; rather, it is starving. Without its internal solar factories, the polyp must rely solely on catching passing plankton with its stinging tentacles, an energy intake rarely sufficient to sustain growth or reproduction. If ocean temperatures cool quickly, corals can reabsorb surviving algae and recover. Prolonged heatwaves, however, lead to widespread mortality. Intriguingly, marine biologists have discovered that certain coral colonies harbouring heat-tolerant algal strains—particularly members of the genus Durusdinium—resist bleaching better than neighbours hosting other clades, though often at the cost of slower skeletal growth under normal temperatures.', NULL, 'Question 34: Why does the author refer to tropical surface waters as ''marine deserts'' in Paragraph 1?', '["To emphasise that very little sunlight reaches tropical reefs","To highlight the paradox of rich ecosystems thriving in nutrient-scarce seas","To explain why coral reefs are mostly found near sandy coastlines","To show that marine species avoid living near the ocean surface"]'::jsonb, 'To highlight the paradox of rich ecosystems thriving in nutrient-scarce seas', 'Paragraph 1 contrasts the quarter of marine species sheltered by reefs with the notoriously nutrient-poor waters around them.', 'hard', 'ml-r-02-p5', 'Solar-Powered Reefs: The Fragile Mechanics of Coral Symbiosis', NULL),
('f1100000-0000-4000-8000-000000000046'::uuid, 'multilevel', 'reading', 5, 'mcq', 'Tropical coral reefs occupy less than one percent of the ocean floor, yet they shelter roughly a quarter of all marine species. This biological abundance is particularly astonishing because tropical surface waters are notoriously nutrient-poor—often compared to marine deserts. The secret to the reef''s productivity lies in an ancient, tightly regulated partnership between stony coral animals and microscopic single-celled algae known as dinoflagellates, or zooxanthellae, which reside inside the coral''s translucent tissues.

Within this mutualistic exchange, both partners supply resources the other cannot easily obtain alone. The coral polyp provides a sunlit, sheltered habitat and delivers metabolic waste products—chiefly carbon dioxide, ammonium, and phosphorus—directly to its algal tenants. In return, the zooxanthellae harness sunlight through photosynthesis to manufacture sugars, glycerol, and amino acids, transferring up to ninety percent of their fixed carbon to the coral host. This steady stream of solar-derived energy fuels the coral''s rapid secretion of calcium carbonate skeletons, constructing the vast limestone architecture that protects coastlines from storm waves.

However, this partnership operates near its upper thermal threshold. When sea-surface temperatures rise even one to two degrees Celsius above normal summer maxima for several weeks, the photosynthetic machinery inside the algae begins to malfunction. Excess light energy overwhelms the algal chloroplasts, generating reactive oxygen species—chemically unstable molecules that damage cellular membranes and proteins in both symbionts. Faced with acute oxidative stress, the coral host expels the compromised algae from its tissues, leaving the underlying white skeleton visible through transparent flesh—a phenomenon termed coral bleaching.

A bleached coral is not immediately dead; rather, it is starving. Without its internal solar factories, the polyp must rely solely on catching passing plankton with its stinging tentacles, an energy intake rarely sufficient to sustain growth or reproduction. If ocean temperatures cool quickly, corals can reabsorb surviving algae and recover. Prolonged heatwaves, however, lead to widespread mortality. Intriguingly, marine biologists have discovered that certain coral colonies harbouring heat-tolerant algal strains—particularly members of the genus Durusdinium—resist bleaching better than neighbours hosting other clades, though often at the cost of slower skeletal growth under normal temperatures.', NULL, 'Question 35: What trade-off is associated with corals hosting heat-tolerant Durusdinium algae?', '["They lose the ability to catch plankton during heatwaves.","They survive warming better, but tend to grow skeletons more slowly in normal conditions.","They expel their algae permanently even when temperatures drop.","They release toxic ammonium that harms nearby marine species."]'::jsonb, 'They survive warming better, but tend to grow skeletons more slowly in normal conditions.', 'Paragraph 4 states that Durusdinium resists bleaching better, ''though often at the cost of slower skeletal growth under normal temperatures''.', 'hard', 'ml-r-02-p5', 'Solar-Powered Reefs: The Fragile Mechanics of Coral Symbiosis', NULL)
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
