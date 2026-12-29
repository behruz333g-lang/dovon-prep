-- Multilevel Reading Paper 1 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1100000-0000-4000-8000-000000000001'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Over the past decade, municipal planners across Europe and Central Asia have redesigned city centres to make cycling a practical alternative to private cars. In many congested capitals, commuters spend hours stuck in traffic, [1] ______ those who travel by bicycle often arrive at work faster and in better spirits. Creating a genuinely safe cycling network, however, requires far more than painting a white stripe along the edge of a busy road. Planners must separate bike lanes [2] ______ motorised traffic using physical kerbs or planted medians so that riders of all ages feel confident. Weather is frequently cited as a barrier, yet cities with harsh winters have demonstrated that regular snow clearance keeps ridership steady [3] ______ the coldest months. Employers also play a vital role by installing secure indoor bike racks and shower facilities [4] ______ staff who commute from distant suburbs. In addition to reducing carbon emissions, everyday cycling lowers healthcare costs by encouraging moderate physical activity. When local governments invest [5] ______ connected cycleways and affordable bike-sharing schemes, residents quickly discover that short trips are easier on two wheels. As a [6] ______, urban cycling is no longer viewed merely as a weekend hobby, but as an essential pillar of modern public transport.', NULL, 'Blank [1]: Write ONE WORD ONLY that best completes the contrast between drivers and cyclists.', NULL, 'whereas', '''Whereas'' introduces a direct contrast between drivers stuck in traffic and cyclists arriving faster (''while'' would also fit, but ''whereas'' is the standard formal contrast linker here).', 'easy', 'ml-r-01-p1', 'Two Wheels in the City: The Rise of Urban Cycling', NULL),
('f1100000-0000-4000-8000-000000000002'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Over the past decade, municipal planners across Europe and Central Asia have redesigned city centres to make cycling a practical alternative to private cars. In many congested capitals, commuters spend hours stuck in traffic, [1] ______ those who travel by bicycle often arrive at work faster and in better spirits. Creating a genuinely safe cycling network, however, requires far more than painting a white stripe along the edge of a busy road. Planners must separate bike lanes [2] ______ motorised traffic using physical kerbs or planted medians so that riders of all ages feel confident. Weather is frequently cited as a barrier, yet cities with harsh winters have demonstrated that regular snow clearance keeps ridership steady [3] ______ the coldest months. Employers also play a vital role by installing secure indoor bike racks and shower facilities [4] ______ staff who commute from distant suburbs. In addition to reducing carbon emissions, everyday cycling lowers healthcare costs by encouraging moderate physical activity. When local governments invest [5] ______ connected cycleways and affordable bike-sharing schemes, residents quickly discover that short trips are easier on two wheels. As a [6] ______, urban cycling is no longer viewed merely as a weekend hobby, but as an essential pillar of modern public transport.', NULL, 'Blank [2]: Write ONE WORD ONLY that collocates with ''separate'' to show division.', NULL, 'from', 'The verb ''separate'' takes the preposition ''from'' when indicating that two things are kept apart (''separate bike lanes from motorised traffic'').', 'easy', 'ml-r-01-p1', 'Two Wheels in the City: The Rise of Urban Cycling', NULL),
('f1100000-0000-4000-8000-000000000003'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Over the past decade, municipal planners across Europe and Central Asia have redesigned city centres to make cycling a practical alternative to private cars. In many congested capitals, commuters spend hours stuck in traffic, [1] ______ those who travel by bicycle often arrive at work faster and in better spirits. Creating a genuinely safe cycling network, however, requires far more than painting a white stripe along the edge of a busy road. Planners must separate bike lanes [2] ______ motorised traffic using physical kerbs or planted medians so that riders of all ages feel confident. Weather is frequently cited as a barrier, yet cities with harsh winters have demonstrated that regular snow clearance keeps ridership steady [3] ______ the coldest months. Employers also play a vital role by installing secure indoor bike racks and shower facilities [4] ______ staff who commute from distant suburbs. In addition to reducing carbon emissions, everyday cycling lowers healthcare costs by encouraging moderate physical activity. When local governments invest [5] ______ connected cycleways and affordable bike-sharing schemes, residents quickly discover that short trips are easier on two wheels. As a [6] ______, urban cycling is no longer viewed merely as a weekend hobby, but as an essential pillar of modern public transport.', NULL, 'Blank [3]: Write ONE WORD ONLY meaning ''from the beginning to the end of'' the coldest months.', NULL, 'throughout', '''Throughout'' means during the entire period of the coldest months, matching the idea of steady ridership despite winter.', 'easy', 'ml-r-01-p1', 'Two Wheels in the City: The Rise of Urban Cycling', NULL),
('f1100000-0000-4000-8000-000000000004'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Over the past decade, municipal planners across Europe and Central Asia have redesigned city centres to make cycling a practical alternative to private cars. In many congested capitals, commuters spend hours stuck in traffic, [1] ______ those who travel by bicycle often arrive at work faster and in better spirits. Creating a genuinely safe cycling network, however, requires far more than painting a white stripe along the edge of a busy road. Planners must separate bike lanes [2] ______ motorised traffic using physical kerbs or planted medians so that riders of all ages feel confident. Weather is frequently cited as a barrier, yet cities with harsh winters have demonstrated that regular snow clearance keeps ridership steady [3] ______ the coldest months. Employers also play a vital role by installing secure indoor bike racks and shower facilities [4] ______ staff who commute from distant suburbs. In addition to reducing carbon emissions, everyday cycling lowers healthcare costs by encouraging moderate physical activity. When local governments invest [5] ______ connected cycleways and affordable bike-sharing schemes, residents quickly discover that short trips are easier on two wheels. As a [6] ______, urban cycling is no longer viewed merely as a weekend hobby, but as an essential pillar of modern public transport.', NULL, 'Blank [4]: Write ONE WORD ONLY that indicates who the shower facilities are intended to benefit.', NULL, 'for', '''For'' indicates the intended beneficiaries of the indoor bike racks and shower facilities (''facilities for staff'').', 'easy', 'ml-r-01-p1', 'Two Wheels in the City: The Rise of Urban Cycling', NULL),
('f1100000-0000-4000-8000-000000000005'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Over the past decade, municipal planners across Europe and Central Asia have redesigned city centres to make cycling a practical alternative to private cars. In many congested capitals, commuters spend hours stuck in traffic, [1] ______ those who travel by bicycle often arrive at work faster and in better spirits. Creating a genuinely safe cycling network, however, requires far more than painting a white stripe along the edge of a busy road. Planners must separate bike lanes [2] ______ motorised traffic using physical kerbs or planted medians so that riders of all ages feel confident. Weather is frequently cited as a barrier, yet cities with harsh winters have demonstrated that regular snow clearance keeps ridership steady [3] ______ the coldest months. Employers also play a vital role by installing secure indoor bike racks and shower facilities [4] ______ staff who commute from distant suburbs. In addition to reducing carbon emissions, everyday cycling lowers healthcare costs by encouraging moderate physical activity. When local governments invest [5] ______ connected cycleways and affordable bike-sharing schemes, residents quickly discover that short trips are easier on two wheels. As a [6] ______, urban cycling is no longer viewed merely as a weekend hobby, but as an essential pillar of modern public transport.', NULL, 'Blank [5]: Write ONE WORD ONLY that completes the phrasal/prepositional verb ''invest ______''.', NULL, 'in', 'The verb ''invest'' collocates with the preposition ''in'' when referring to putting money or resources into infrastructure (''invest in connected cycleways'').', 'easy', 'ml-r-01-p1', 'Two Wheels in the City: The Rise of Urban Cycling', NULL),
('f1100000-0000-4000-8000-000000000006'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'Over the past decade, municipal planners across Europe and Central Asia have redesigned city centres to make cycling a practical alternative to private cars. In many congested capitals, commuters spend hours stuck in traffic, [1] ______ those who travel by bicycle often arrive at work faster and in better spirits. Creating a genuinely safe cycling network, however, requires far more than painting a white stripe along the edge of a busy road. Planners must separate bike lanes [2] ______ motorised traffic using physical kerbs or planted medians so that riders of all ages feel confident. Weather is frequently cited as a barrier, yet cities with harsh winters have demonstrated that regular snow clearance keeps ridership steady [3] ______ the coldest months. Employers also play a vital role by installing secure indoor bike racks and shower facilities [4] ______ staff who commute from distant suburbs. In addition to reducing carbon emissions, everyday cycling lowers healthcare costs by encouraging moderate physical activity. When local governments invest [5] ______ connected cycleways and affordable bike-sharing schemes, residents quickly discover that short trips are easier on two wheels. As a [6] ______, urban cycling is no longer viewed merely as a weekend hobby, but as an essential pillar of modern public transport.', NULL, 'Blank [6]: Write ONE WORD ONLY that completes the fixed concluding phrase ''As a ______''.', NULL, 'result', '''As a result'' is a fixed discourse marker introducing the consequence of local government investment and commuter adoption.', 'easy', 'ml-r-01-p1', 'Two Wheels in the City: The Rise of Urban Cycling', NULL),
('f1100000-0000-4000-8000-000000000007'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten course descriptions (A–J) and match each person (Questions 7–14) to the single course that meets all three of their requirements.

A. Culinary Foundations: Mediterranean Kitchen
Tuesdays 18:30–21:00 (8 weeks) | Central Culinary Studio | £140 (all ingredients included). Beginner-friendly, hands-on cooking classes in a group of up to 12 students.

B. Practical Bookkeeping & Small Business Tax
Mondays & Wednesdays 19:00–20:30 (6 weeks) | Online via live Zoom | £95. Designed for newcomers with no prior accounting background; includes a formal certificate of completion.

C. Conversational Spanish for Travellers
Thursdays 18:00–20:00 (10 weeks) | Westgate Adult College | £110. Focuses on small-group speaking practice for holidays and includes free digital audio flashcards.

D. Digital Photography & Lightroom Editing
Saturdays 10:00–13:00 (5 weeks) | Riverside Arts Centre | £130. Participants must bring their own DSLR or mirrorless camera; includes a guided outdoor field walk.

E. Urban Sketching & Watercolour Journaling
Wednesdays 18:30–20:30 (6 weeks) | Botanical Conservatory | £85. All paints, brushes, and sketchbooks are provided. No previous drawing experience is required.

F. Python Programming for Data Analysis
Tuesdays & Thursdays 19:00–21:00 (8 weeks) | TechHub East | £190. Requires basic spreadsheet familiarity and your own laptop; graduates complete a practical portfolio project.

G. Public Speaking & Executive Presence
Mondays 18:00–20:00 (6 weeks) | Central Business Annex | £150. Build workplace confidence through video-recorded practice speeches and personalised written feedback.

H. Acoustic Guitar for Absolute Beginners
Thursdays 19:00–20:30 (8 weeks) | Harmony Music Rooms | £100. Learn essential chords and strumming patterns; loaner guitars are available for use during class.

I. Restorative Yoga & Mindfulness
Sundays 17:30–19:00 (8 weeks) | Lotus Wellness Studio | £90. Gentle stress-relief sessions with mats provided and no tests or formal assessments.

J. Furniture Upcycling & Basic Carpentry
Saturdays 14:00–17:00 (4 weeks) | Millworks Makerspace | £160. Safety goggles and woodworking tools are supplied, and every student takes home a restored wooden piece.', NULL, 'Question 7: Nadia wants a weekday evening course in a visual art, needs all materials supplied so she does not have to buy anything, and has never drawn before.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'E', 'Course E meets on Wednesday evenings, supplies all paints and sketchbooks, and requires no prior drawing experience.', 'easy', 'ml-r-01-p2', 'Autumn Evening & Weekend Courses Directory', NULL),
('f1100000-0000-4000-8000-000000000008'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten course descriptions (A–J) and match each person (Questions 7–14) to the single course that meets all three of their requirements.

A. Culinary Foundations: Mediterranean Kitchen
Tuesdays 18:30–21:00 (8 weeks) | Central Culinary Studio | £140 (all ingredients included). Beginner-friendly, hands-on cooking classes in a group of up to 12 students.

B. Practical Bookkeeping & Small Business Tax
Mondays & Wednesdays 19:00–20:30 (6 weeks) | Online via live Zoom | £95. Designed for newcomers with no prior accounting background; includes a formal certificate of completion.

C. Conversational Spanish for Travellers
Thursdays 18:00–20:00 (10 weeks) | Westgate Adult College | £110. Focuses on small-group speaking practice for holidays and includes free digital audio flashcards.

D. Digital Photography & Lightroom Editing
Saturdays 10:00–13:00 (5 weeks) | Riverside Arts Centre | £130. Participants must bring their own DSLR or mirrorless camera; includes a guided outdoor field walk.

E. Urban Sketching & Watercolour Journaling
Wednesdays 18:30–20:30 (6 weeks) | Botanical Conservatory | £85. All paints, brushes, and sketchbooks are provided. No previous drawing experience is required.

F. Python Programming for Data Analysis
Tuesdays & Thursdays 19:00–21:00 (8 weeks) | TechHub East | £190. Requires basic spreadsheet familiarity and your own laptop; graduates complete a practical portfolio project.

G. Public Speaking & Executive Presence
Mondays 18:00–20:00 (6 weeks) | Central Business Annex | £150. Build workplace confidence through video-recorded practice speeches and personalised written feedback.

H. Acoustic Guitar for Absolute Beginners
Thursdays 19:00–20:30 (8 weeks) | Harmony Music Rooms | £100. Learn essential chords and strumming patterns; loaner guitars are available for use during class.

I. Restorative Yoga & Mindfulness
Sundays 17:30–19:00 (8 weeks) | Lotus Wellness Studio | £90. Gentle stress-relief sessions with mats provided and no tests or formal assessments.

J. Furniture Upcycling & Basic Carpentry
Saturdays 14:00–17:00 (4 weeks) | Millworks Makerspace | £160. Safety goggles and woodworking tools are supplied, and every student takes home a restored wooden piece.', NULL, 'Question 8: Tariq cannot commute to a classroom so he needs an online course, is happy to study twice a week, and wants a certificate when he finishes.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'B', 'Course B is delivered online via live Zoom, runs twice a week (Mondays and Wednesdays), and awards a certificate of completion.', 'easy', 'ml-r-01-p2', 'Autumn Evening & Weekend Courses Directory', NULL),
('f1100000-0000-4000-8000-000000000009'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten course descriptions (A–J) and match each person (Questions 7–14) to the single course that meets all three of their requirements.

A. Culinary Foundations: Mediterranean Kitchen
Tuesdays 18:30–21:00 (8 weeks) | Central Culinary Studio | £140 (all ingredients included). Beginner-friendly, hands-on cooking classes in a group of up to 12 students.

B. Practical Bookkeeping & Small Business Tax
Mondays & Wednesdays 19:00–20:30 (6 weeks) | Online via live Zoom | £95. Designed for newcomers with no prior accounting background; includes a formal certificate of completion.

C. Conversational Spanish for Travellers
Thursdays 18:00–20:00 (10 weeks) | Westgate Adult College | £110. Focuses on small-group speaking practice for holidays and includes free digital audio flashcards.

D. Digital Photography & Lightroom Editing
Saturdays 10:00–13:00 (5 weeks) | Riverside Arts Centre | £130. Participants must bring their own DSLR or mirrorless camera; includes a guided outdoor field walk.

E. Urban Sketching & Watercolour Journaling
Wednesdays 18:30–20:30 (6 weeks) | Botanical Conservatory | £85. All paints, brushes, and sketchbooks are provided. No previous drawing experience is required.

F. Python Programming for Data Analysis
Tuesdays & Thursdays 19:00–21:00 (8 weeks) | TechHub East | £190. Requires basic spreadsheet familiarity and your own laptop; graduates complete a practical portfolio project.

G. Public Speaking & Executive Presence
Mondays 18:00–20:00 (6 weeks) | Central Business Annex | £150. Build workplace confidence through video-recorded practice speeches and personalised written feedback.

H. Acoustic Guitar for Absolute Beginners
Thursdays 19:00–20:30 (8 weeks) | Harmony Music Rooms | £100. Learn essential chords and strumming patterns; loaner guitars are available for use during class.

I. Restorative Yoga & Mindfulness
Sundays 17:30–19:00 (8 weeks) | Lotus Wellness Studio | £90. Gentle stress-relief sessions with mats provided and no tests or formal assessments.

J. Furniture Upcycling & Basic Carpentry
Saturdays 14:00–17:00 (4 weeks) | Millworks Makerspace | £160. Safety goggles and woodworking tools are supplied, and every student takes home a restored wooden piece.', NULL, 'Question 9: Elena is only free at the weekend, wants to learn hands-on skills using woodworking tools, and would like to take a finished item home.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'J', 'Course J runs on Saturday afternoons, supplies woodworking tools, and lets every student take home a restored wooden piece.', 'easy', 'ml-r-01-p2', 'Autumn Evening & Weekend Courses Directory', NULL),
('f1100000-0000-4000-8000-00000000000a'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten course descriptions (A–J) and match each person (Questions 7–14) to the single course that meets all three of their requirements.

A. Culinary Foundations: Mediterranean Kitchen
Tuesdays 18:30–21:00 (8 weeks) | Central Culinary Studio | £140 (all ingredients included). Beginner-friendly, hands-on cooking classes in a group of up to 12 students.

B. Practical Bookkeeping & Small Business Tax
Mondays & Wednesdays 19:00–20:30 (6 weeks) | Online via live Zoom | £95. Designed for newcomers with no prior accounting background; includes a formal certificate of completion.

C. Conversational Spanish for Travellers
Thursdays 18:00–20:00 (10 weeks) | Westgate Adult College | £110. Focuses on small-group speaking practice for holidays and includes free digital audio flashcards.

D. Digital Photography & Lightroom Editing
Saturdays 10:00–13:00 (5 weeks) | Riverside Arts Centre | £130. Participants must bring their own DSLR or mirrorless camera; includes a guided outdoor field walk.

E. Urban Sketching & Watercolour Journaling
Wednesdays 18:30–20:30 (6 weeks) | Botanical Conservatory | £85. All paints, brushes, and sketchbooks are provided. No previous drawing experience is required.

F. Python Programming for Data Analysis
Tuesdays & Thursdays 19:00–21:00 (8 weeks) | TechHub East | £190. Requires basic spreadsheet familiarity and your own laptop; graduates complete a practical portfolio project.

G. Public Speaking & Executive Presence
Mondays 18:00–20:00 (6 weeks) | Central Business Annex | £150. Build workplace confidence through video-recorded practice speeches and personalised written feedback.

H. Acoustic Guitar for Absolute Beginners
Thursdays 19:00–20:30 (8 weeks) | Harmony Music Rooms | £100. Learn essential chords and strumming patterns; loaner guitars are available for use during class.

I. Restorative Yoga & Mindfulness
Sundays 17:30–19:00 (8 weeks) | Lotus Wellness Studio | £90. Gentle stress-relief sessions with mats provided and no tests or formal assessments.

J. Furniture Upcycling & Basic Carpentry
Saturdays 14:00–17:00 (4 weeks) | Millworks Makerspace | £160. Safety goggles and woodworking tools are supplied, and every student takes home a restored wooden piece.', NULL, 'Question 10: Marcus is only available on Monday evenings, wants to boost his confidence speaking at work, and wants video-recorded practice with written feedback.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'G', 'Course G takes place on Mondays, focuses on workplace executive presence, and includes video-recorded practice plus personalised written feedback.', 'easy', 'ml-r-01-p2', 'Autumn Evening & Weekend Courses Directory', NULL),
('f1100000-0000-4000-8000-00000000000b'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten course descriptions (A–J) and match each person (Questions 7–14) to the single course that meets all three of their requirements.

A. Culinary Foundations: Mediterranean Kitchen
Tuesdays 18:30–21:00 (8 weeks) | Central Culinary Studio | £140 (all ingredients included). Beginner-friendly, hands-on cooking classes in a group of up to 12 students.

B. Practical Bookkeeping & Small Business Tax
Mondays & Wednesdays 19:00–20:30 (6 weeks) | Online via live Zoom | £95. Designed for newcomers with no prior accounting background; includes a formal certificate of completion.

C. Conversational Spanish for Travellers
Thursdays 18:00–20:00 (10 weeks) | Westgate Adult College | £110. Focuses on small-group speaking practice for holidays and includes free digital audio flashcards.

D. Digital Photography & Lightroom Editing
Saturdays 10:00–13:00 (5 weeks) | Riverside Arts Centre | £130. Participants must bring their own DSLR or mirrorless camera; includes a guided outdoor field walk.

E. Urban Sketching & Watercolour Journaling
Wednesdays 18:30–20:30 (6 weeks) | Botanical Conservatory | £85. All paints, brushes, and sketchbooks are provided. No previous drawing experience is required.

F. Python Programming for Data Analysis
Tuesdays & Thursdays 19:00–21:00 (8 weeks) | TechHub East | £190. Requires basic spreadsheet familiarity and your own laptop; graduates complete a practical portfolio project.

G. Public Speaking & Executive Presence
Mondays 18:00–20:00 (6 weeks) | Central Business Annex | £150. Build workplace confidence through video-recorded practice speeches and personalised written feedback.

H. Acoustic Guitar for Absolute Beginners
Thursdays 19:00–20:30 (8 weeks) | Harmony Music Rooms | £100. Learn essential chords and strumming patterns; loaner guitars are available for use during class.

I. Restorative Yoga & Mindfulness
Sundays 17:30–19:00 (8 weeks) | Lotus Wellness Studio | £90. Gentle stress-relief sessions with mats provided and no tests or formal assessments.

J. Furniture Upcycling & Basic Carpentry
Saturdays 14:00–17:00 (4 weeks) | Millworks Makerspace | £160. Safety goggles and woodworking tools are supplied, and every student takes home a restored wooden piece.', NULL, 'Question 11: Sora already knows how to use spreadsheets, can attend classes two evenings a week, and wants to build a coding portfolio project.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'F', 'Course F meets on Tuesdays and Thursdays, requires basic spreadsheet familiarity, and ends with a practical Python portfolio project.', 'easy', 'ml-r-01-p2', 'Autumn Evening & Weekend Courses Directory', NULL),
('f1100000-0000-4000-8000-00000000000c'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten course descriptions (A–J) and match each person (Questions 7–14) to the single course that meets all three of their requirements.

A. Culinary Foundations: Mediterranean Kitchen
Tuesdays 18:30–21:00 (8 weeks) | Central Culinary Studio | £140 (all ingredients included). Beginner-friendly, hands-on cooking classes in a group of up to 12 students.

B. Practical Bookkeeping & Small Business Tax
Mondays & Wednesdays 19:00–20:30 (6 weeks) | Online via live Zoom | £95. Designed for newcomers with no prior accounting background; includes a formal certificate of completion.

C. Conversational Spanish for Travellers
Thursdays 18:00–20:00 (10 weeks) | Westgate Adult College | £110. Focuses on small-group speaking practice for holidays and includes free digital audio flashcards.

D. Digital Photography & Lightroom Editing
Saturdays 10:00–13:00 (5 weeks) | Riverside Arts Centre | £130. Participants must bring their own DSLR or mirrorless camera; includes a guided outdoor field walk.

E. Urban Sketching & Watercolour Journaling
Wednesdays 18:30–20:30 (6 weeks) | Botanical Conservatory | £85. All paints, brushes, and sketchbooks are provided. No previous drawing experience is required.

F. Python Programming for Data Analysis
Tuesdays & Thursdays 19:00–21:00 (8 weeks) | TechHub East | £190. Requires basic spreadsheet familiarity and your own laptop; graduates complete a practical portfolio project.

G. Public Speaking & Executive Presence
Mondays 18:00–20:00 (6 weeks) | Central Business Annex | £150. Build workplace confidence through video-recorded practice speeches and personalised written feedback.

H. Acoustic Guitar for Absolute Beginners
Thursdays 19:00–20:30 (8 weeks) | Harmony Music Rooms | £100. Learn essential chords and strumming patterns; loaner guitars are available for use during class.

I. Restorative Yoga & Mindfulness
Sundays 17:30–19:00 (8 weeks) | Lotus Wellness Studio | £90. Gentle stress-relief sessions with mats provided and no tests or formal assessments.

J. Furniture Upcycling & Basic Carpentry
Saturdays 14:00–17:00 (4 weeks) | Millworks Makerspace | £160. Safety goggles and woodworking tools are supplied, and every student takes home a restored wooden piece.', NULL, 'Question 12: David is free on Thursday evenings, wants to learn a musical instrument from scratch, and needs to borrow an instrument during lessons.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'H', 'Course H runs on Thursdays for absolute beginners and provides loaner acoustic guitars for class use.', 'easy', 'ml-r-01-p2', 'Autumn Evening & Weekend Courses Directory', NULL),
('f1100000-0000-4000-8000-00000000000d'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten course descriptions (A–J) and match each person (Questions 7–14) to the single course that meets all three of their requirements.

A. Culinary Foundations: Mediterranean Kitchen
Tuesdays 18:30–21:00 (8 weeks) | Central Culinary Studio | £140 (all ingredients included). Beginner-friendly, hands-on cooking classes in a group of up to 12 students.

B. Practical Bookkeeping & Small Business Tax
Mondays & Wednesdays 19:00–20:30 (6 weeks) | Online via live Zoom | £95. Designed for newcomers with no prior accounting background; includes a formal certificate of completion.

C. Conversational Spanish for Travellers
Thursdays 18:00–20:00 (10 weeks) | Westgate Adult College | £110. Focuses on small-group speaking practice for holidays and includes free digital audio flashcards.

D. Digital Photography & Lightroom Editing
Saturdays 10:00–13:00 (5 weeks) | Riverside Arts Centre | £130. Participants must bring their own DSLR or mirrorless camera; includes a guided outdoor field walk.

E. Urban Sketching & Watercolour Journaling
Wednesdays 18:30–20:30 (6 weeks) | Botanical Conservatory | £85. All paints, brushes, and sketchbooks are provided. No previous drawing experience is required.

F. Python Programming for Data Analysis
Tuesdays & Thursdays 19:00–21:00 (8 weeks) | TechHub East | £190. Requires basic spreadsheet familiarity and your own laptop; graduates complete a practical portfolio project.

G. Public Speaking & Executive Presence
Mondays 18:00–20:00 (6 weeks) | Central Business Annex | £150. Build workplace confidence through video-recorded practice speeches and personalised written feedback.

H. Acoustic Guitar for Absolute Beginners
Thursdays 19:00–20:30 (8 weeks) | Harmony Music Rooms | £100. Learn essential chords and strumming patterns; loaner guitars are available for use during class.

I. Restorative Yoga & Mindfulness
Sundays 17:30–19:00 (8 weeks) | Lotus Wellness Studio | £90. Gentle stress-relief sessions with mats provided and no tests or formal assessments.

J. Furniture Upcycling & Basic Carpentry
Saturdays 14:00–17:00 (4 weeks) | Millworks Makerspace | £160. Safety goggles and woodworking tools are supplied, and every student takes home a restored wooden piece.', NULL, 'Question 13: Claire is planning a trip abroad, wants small-group speaking practice rather than grammar lectures, and wants free audio study materials.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'C', 'Course C is tailored for travellers, focuses on small-group speaking practice, and includes free digital audio flashcards.', 'easy', 'ml-r-01-p2', 'Autumn Evening & Weekend Courses Directory', NULL),
('f1100000-0000-4000-8000-00000000000e'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the ten course descriptions (A–J) and match each person (Questions 7–14) to the single course that meets all three of their requirements.

A. Culinary Foundations: Mediterranean Kitchen
Tuesdays 18:30–21:00 (8 weeks) | Central Culinary Studio | £140 (all ingredients included). Beginner-friendly, hands-on cooking classes in a group of up to 12 students.

B. Practical Bookkeeping & Small Business Tax
Mondays & Wednesdays 19:00–20:30 (6 weeks) | Online via live Zoom | £95. Designed for newcomers with no prior accounting background; includes a formal certificate of completion.

C. Conversational Spanish for Travellers
Thursdays 18:00–20:00 (10 weeks) | Westgate Adult College | £110. Focuses on small-group speaking practice for holidays and includes free digital audio flashcards.

D. Digital Photography & Lightroom Editing
Saturdays 10:00–13:00 (5 weeks) | Riverside Arts Centre | £130. Participants must bring their own DSLR or mirrorless camera; includes a guided outdoor field walk.

E. Urban Sketching & Watercolour Journaling
Wednesdays 18:30–20:30 (6 weeks) | Botanical Conservatory | £85. All paints, brushes, and sketchbooks are provided. No previous drawing experience is required.

F. Python Programming for Data Analysis
Tuesdays & Thursdays 19:00–21:00 (8 weeks) | TechHub East | £190. Requires basic spreadsheet familiarity and your own laptop; graduates complete a practical portfolio project.

G. Public Speaking & Executive Presence
Mondays 18:00–20:00 (6 weeks) | Central Business Annex | £150. Build workplace confidence through video-recorded practice speeches and personalised written feedback.

H. Acoustic Guitar for Absolute Beginners
Thursdays 19:00–20:30 (8 weeks) | Harmony Music Rooms | £100. Learn essential chords and strumming patterns; loaner guitars are available for use during class.

I. Restorative Yoga & Mindfulness
Sundays 17:30–19:00 (8 weeks) | Lotus Wellness Studio | £90. Gentle stress-relief sessions with mats provided and no tests or formal assessments.

J. Furniture Upcycling & Basic Carpentry
Saturdays 14:00–17:00 (4 weeks) | Millworks Makerspace | £160. Safety goggles and woodworking tools are supplied, and every student takes home a restored wooden piece.', NULL, 'Question 14: Amir wants a relaxing Sunday evening activity with no exams or assessments, and needs mats to be provided at the venue.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'I', 'Course I is held on Sunday evenings for stress relief, provides mats, and has no tests or formal assessments.', 'easy', 'ml-r-01-p2', 'Autumn Evening & Weekend Courses Directory', NULL),
('f1100000-0000-4000-8000-00000000000f'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How salt shaped ancient trade routes and urban settlements
B. Modern industrial uses beyond the kitchen
C. Biological necessity in human and animal diets
D. The environmental cost of road de-icing
E. Taxation, monopolies, and political unrest
F. Preserving food before mechanical refrigeration
G. Traditional methods of harvesting salt from water and earth
H. Medical myths surrounding low-sodium diets

Paragraph I
Long before salt became an inexpensive pantry staple, its ability to draw moisture out of meat and fish made it indispensable for survival. In eras without electricity or chilled warehouses, fresh harvests spoiled within days. By packing pork, herring, or cabbage in coarse crystals, coastal communities and inland farmers alike could store protein and vegetables through harsh winters and long sea voyages. Naval powers routinely stockpiled barrels of salted provisions before launching expeditions, knowing that a reliable food supply was often more decisive than weaponry.

Paragraph II
Because salt deposits were unevenly distributed across the globe, controlling their movement generated immense wealth. Caravan trails across the Sahara carried slabs of rock salt from desert mines to West African kingdoms, where it was exchanged weight-for-weight for gold. Similarly, in Europe, the Via Salaria—literally the ''Salt Road''—linked coastal evaporation pans to Rome. Towns situated at river crossings or mountain passes along these corridors prospered by charging tolls, turning mineral scarcity into the foundation of lasting civic power.

Paragraph III
Rulers quickly realised that an essential commodity everyone needed was an ideal source of state revenue. From imperial China to eighteenth-century France, governments established strict monopolies over salt production and imposed heavy taxes on every household. The French gabelle forced citizens to purchase a fixed annual quota of taxed salt regardless of need, breeding deep resentment among the peasantry. Unsurprisingly, opposition to unfair salt levies became a rallying cry in several historic revolutions, including Mahatma Gandhi''s famous 1930 Salt March in India.

Paragraph IV
Extracting usable crystals has always depended on local geography and climate. In warm, arid coastlines, producers channelled seawater into shallow, terraced ponds and allowed the sun and wind to evaporate the liquid, leaving behind clean white crusts. Cooler, wetter regions could not rely on solar drying; instead, workers pumped underground brine into vast iron pans and boiled it over wood or coal fires. Meanwhile, in landlocked areas sitting atop ancient dried seabeds, miners carved deep shafts to chisel solid rock salt directly from subterranean seams.

Paragraph V
Today, only a small fraction of global salt output ever reaches a dining table. Chemical manufacturers consume millions of tonnes annually to produce chlorine, caustic soda, and plastics such as PVC. During winter storms in temperate countries, municipal crews spread vast quantities of rock salt across highways to lower the freezing point of water and prevent ice from bonding to asphalt. Water-treatment plants, textile dyers, and paper mills also depend on sodium chloride as a low-cost industrial reagent.

Paragraph VI
Salt''s enduring importance is rooted in basic physiology rather than culinary fashion. Sodium ions regulate fluid balance inside and outside cells, transmit electrical impulses along nerves, and enable muscle fibres to contract properly. Without adequate intake, humans experience fatigue, dizziness, and dangerous drops in blood pressure. Grazing herbivores such as deer and cattle face the same biological demand, instinctively travelling miles to lick exposed mineral outcrops whenever their plant-based diets fall short of sodium.', NULL, 'Question 15: Choose the best heading for Paragraph I.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'F', 'Paragraph I explains how salt prevented meat, fish, and vegetables from spoiling before electricity or refrigeration existed.', 'medium', 'ml-r-01-p3', 'White Gold: A Brief History of Salt', NULL),
('f1100000-0000-4000-8000-000000000010'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How salt shaped ancient trade routes and urban settlements
B. Modern industrial uses beyond the kitchen
C. Biological necessity in human and animal diets
D. The environmental cost of road de-icing
E. Taxation, monopolies, and political unrest
F. Preserving food before mechanical refrigeration
G. Traditional methods of harvesting salt from water and earth
H. Medical myths surrounding low-sodium diets

Paragraph I
Long before salt became an inexpensive pantry staple, its ability to draw moisture out of meat and fish made it indispensable for survival. In eras without electricity or chilled warehouses, fresh harvests spoiled within days. By packing pork, herring, or cabbage in coarse crystals, coastal communities and inland farmers alike could store protein and vegetables through harsh winters and long sea voyages. Naval powers routinely stockpiled barrels of salted provisions before launching expeditions, knowing that a reliable food supply was often more decisive than weaponry.

Paragraph II
Because salt deposits were unevenly distributed across the globe, controlling their movement generated immense wealth. Caravan trails across the Sahara carried slabs of rock salt from desert mines to West African kingdoms, where it was exchanged weight-for-weight for gold. Similarly, in Europe, the Via Salaria—literally the ''Salt Road''—linked coastal evaporation pans to Rome. Towns situated at river crossings or mountain passes along these corridors prospered by charging tolls, turning mineral scarcity into the foundation of lasting civic power.

Paragraph III
Rulers quickly realised that an essential commodity everyone needed was an ideal source of state revenue. From imperial China to eighteenth-century France, governments established strict monopolies over salt production and imposed heavy taxes on every household. The French gabelle forced citizens to purchase a fixed annual quota of taxed salt regardless of need, breeding deep resentment among the peasantry. Unsurprisingly, opposition to unfair salt levies became a rallying cry in several historic revolutions, including Mahatma Gandhi''s famous 1930 Salt March in India.

Paragraph IV
Extracting usable crystals has always depended on local geography and climate. In warm, arid coastlines, producers channelled seawater into shallow, terraced ponds and allowed the sun and wind to evaporate the liquid, leaving behind clean white crusts. Cooler, wetter regions could not rely on solar drying; instead, workers pumped underground brine into vast iron pans and boiled it over wood or coal fires. Meanwhile, in landlocked areas sitting atop ancient dried seabeds, miners carved deep shafts to chisel solid rock salt directly from subterranean seams.

Paragraph V
Today, only a small fraction of global salt output ever reaches a dining table. Chemical manufacturers consume millions of tonnes annually to produce chlorine, caustic soda, and plastics such as PVC. During winter storms in temperate countries, municipal crews spread vast quantities of rock salt across highways to lower the freezing point of water and prevent ice from bonding to asphalt. Water-treatment plants, textile dyers, and paper mills also depend on sodium chloride as a low-cost industrial reagent.

Paragraph VI
Salt''s enduring importance is rooted in basic physiology rather than culinary fashion. Sodium ions regulate fluid balance inside and outside cells, transmit electrical impulses along nerves, and enable muscle fibres to contract properly. Without adequate intake, humans experience fatigue, dizziness, and dangerous drops in blood pressure. Grazing herbivores such as deer and cattle face the same biological demand, instinctively travelling miles to lick exposed mineral outcrops whenever their plant-based diets fall short of sodium.', NULL, 'Question 16: Choose the best heading for Paragraph II.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'A', 'Paragraph II describes Saharan caravans, the Via Salaria, and how towns along salt trade corridors grew wealthy.', 'medium', 'ml-r-01-p3', 'White Gold: A Brief History of Salt', NULL),
('f1100000-0000-4000-8000-000000000011'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How salt shaped ancient trade routes and urban settlements
B. Modern industrial uses beyond the kitchen
C. Biological necessity in human and animal diets
D. The environmental cost of road de-icing
E. Taxation, monopolies, and political unrest
F. Preserving food before mechanical refrigeration
G. Traditional methods of harvesting salt from water and earth
H. Medical myths surrounding low-sodium diets

Paragraph I
Long before salt became an inexpensive pantry staple, its ability to draw moisture out of meat and fish made it indispensable for survival. In eras without electricity or chilled warehouses, fresh harvests spoiled within days. By packing pork, herring, or cabbage in coarse crystals, coastal communities and inland farmers alike could store protein and vegetables through harsh winters and long sea voyages. Naval powers routinely stockpiled barrels of salted provisions before launching expeditions, knowing that a reliable food supply was often more decisive than weaponry.

Paragraph II
Because salt deposits were unevenly distributed across the globe, controlling their movement generated immense wealth. Caravan trails across the Sahara carried slabs of rock salt from desert mines to West African kingdoms, where it was exchanged weight-for-weight for gold. Similarly, in Europe, the Via Salaria—literally the ''Salt Road''—linked coastal evaporation pans to Rome. Towns situated at river crossings or mountain passes along these corridors prospered by charging tolls, turning mineral scarcity into the foundation of lasting civic power.

Paragraph III
Rulers quickly realised that an essential commodity everyone needed was an ideal source of state revenue. From imperial China to eighteenth-century France, governments established strict monopolies over salt production and imposed heavy taxes on every household. The French gabelle forced citizens to purchase a fixed annual quota of taxed salt regardless of need, breeding deep resentment among the peasantry. Unsurprisingly, opposition to unfair salt levies became a rallying cry in several historic revolutions, including Mahatma Gandhi''s famous 1930 Salt March in India.

Paragraph IV
Extracting usable crystals has always depended on local geography and climate. In warm, arid coastlines, producers channelled seawater into shallow, terraced ponds and allowed the sun and wind to evaporate the liquid, leaving behind clean white crusts. Cooler, wetter regions could not rely on solar drying; instead, workers pumped underground brine into vast iron pans and boiled it over wood or coal fires. Meanwhile, in landlocked areas sitting atop ancient dried seabeds, miners carved deep shafts to chisel solid rock salt directly from subterranean seams.

Paragraph V
Today, only a small fraction of global salt output ever reaches a dining table. Chemical manufacturers consume millions of tonnes annually to produce chlorine, caustic soda, and plastics such as PVC. During winter storms in temperate countries, municipal crews spread vast quantities of rock salt across highways to lower the freezing point of water and prevent ice from bonding to asphalt. Water-treatment plants, textile dyers, and paper mills also depend on sodium chloride as a low-cost industrial reagent.

Paragraph VI
Salt''s enduring importance is rooted in basic physiology rather than culinary fashion. Sodium ions regulate fluid balance inside and outside cells, transmit electrical impulses along nerves, and enable muscle fibres to contract properly. Without adequate intake, humans experience fatigue, dizziness, and dangerous drops in blood pressure. Grazing herbivores such as deer and cattle face the same biological demand, instinctively travelling miles to lick exposed mineral outcrops whenever their plant-based diets fall short of sodium.', NULL, 'Question 17: Choose the best heading for Paragraph III.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'E', 'Paragraph III focuses on state salt monopolies, heavy taxes like the French gabelle, and political protests such as Gandhi''s Salt March.', 'medium', 'ml-r-01-p3', 'White Gold: A Brief History of Salt', NULL),
('f1100000-0000-4000-8000-000000000012'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How salt shaped ancient trade routes and urban settlements
B. Modern industrial uses beyond the kitchen
C. Biological necessity in human and animal diets
D. The environmental cost of road de-icing
E. Taxation, monopolies, and political unrest
F. Preserving food before mechanical refrigeration
G. Traditional methods of harvesting salt from water and earth
H. Medical myths surrounding low-sodium diets

Paragraph I
Long before salt became an inexpensive pantry staple, its ability to draw moisture out of meat and fish made it indispensable for survival. In eras without electricity or chilled warehouses, fresh harvests spoiled within days. By packing pork, herring, or cabbage in coarse crystals, coastal communities and inland farmers alike could store protein and vegetables through harsh winters and long sea voyages. Naval powers routinely stockpiled barrels of salted provisions before launching expeditions, knowing that a reliable food supply was often more decisive than weaponry.

Paragraph II
Because salt deposits were unevenly distributed across the globe, controlling their movement generated immense wealth. Caravan trails across the Sahara carried slabs of rock salt from desert mines to West African kingdoms, where it was exchanged weight-for-weight for gold. Similarly, in Europe, the Via Salaria—literally the ''Salt Road''—linked coastal evaporation pans to Rome. Towns situated at river crossings or mountain passes along these corridors prospered by charging tolls, turning mineral scarcity into the foundation of lasting civic power.

Paragraph III
Rulers quickly realised that an essential commodity everyone needed was an ideal source of state revenue. From imperial China to eighteenth-century France, governments established strict monopolies over salt production and imposed heavy taxes on every household. The French gabelle forced citizens to purchase a fixed annual quota of taxed salt regardless of need, breeding deep resentment among the peasantry. Unsurprisingly, opposition to unfair salt levies became a rallying cry in several historic revolutions, including Mahatma Gandhi''s famous 1930 Salt March in India.

Paragraph IV
Extracting usable crystals has always depended on local geography and climate. In warm, arid coastlines, producers channelled seawater into shallow, terraced ponds and allowed the sun and wind to evaporate the liquid, leaving behind clean white crusts. Cooler, wetter regions could not rely on solar drying; instead, workers pumped underground brine into vast iron pans and boiled it over wood or coal fires. Meanwhile, in landlocked areas sitting atop ancient dried seabeds, miners carved deep shafts to chisel solid rock salt directly from subterranean seams.

Paragraph V
Today, only a small fraction of global salt output ever reaches a dining table. Chemical manufacturers consume millions of tonnes annually to produce chlorine, caustic soda, and plastics such as PVC. During winter storms in temperate countries, municipal crews spread vast quantities of rock salt across highways to lower the freezing point of water and prevent ice from bonding to asphalt. Water-treatment plants, textile dyers, and paper mills also depend on sodium chloride as a low-cost industrial reagent.

Paragraph VI
Salt''s enduring importance is rooted in basic physiology rather than culinary fashion. Sodium ions regulate fluid balance inside and outside cells, transmit electrical impulses along nerves, and enable muscle fibres to contract properly. Without adequate intake, humans experience fatigue, dizziness, and dangerous drops in blood pressure. Grazing herbivores such as deer and cattle face the same biological demand, instinctively travelling miles to lick exposed mineral outcrops whenever their plant-based diets fall short of sodium.', NULL, 'Question 18: Choose the best heading for Paragraph IV.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'G', 'Paragraph IV compares solar evaporation ponds, boiled brine pans, and underground rock-salt mining.', 'medium', 'ml-r-01-p3', 'White Gold: A Brief History of Salt', NULL),
('f1100000-0000-4000-8000-000000000013'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How salt shaped ancient trade routes and urban settlements
B. Modern industrial uses beyond the kitchen
C. Biological necessity in human and animal diets
D. The environmental cost of road de-icing
E. Taxation, monopolies, and political unrest
F. Preserving food before mechanical refrigeration
G. Traditional methods of harvesting salt from water and earth
H. Medical myths surrounding low-sodium diets

Paragraph I
Long before salt became an inexpensive pantry staple, its ability to draw moisture out of meat and fish made it indispensable for survival. In eras without electricity or chilled warehouses, fresh harvests spoiled within days. By packing pork, herring, or cabbage in coarse crystals, coastal communities and inland farmers alike could store protein and vegetables through harsh winters and long sea voyages. Naval powers routinely stockpiled barrels of salted provisions before launching expeditions, knowing that a reliable food supply was often more decisive than weaponry.

Paragraph II
Because salt deposits were unevenly distributed across the globe, controlling their movement generated immense wealth. Caravan trails across the Sahara carried slabs of rock salt from desert mines to West African kingdoms, where it was exchanged weight-for-weight for gold. Similarly, in Europe, the Via Salaria—literally the ''Salt Road''—linked coastal evaporation pans to Rome. Towns situated at river crossings or mountain passes along these corridors prospered by charging tolls, turning mineral scarcity into the foundation of lasting civic power.

Paragraph III
Rulers quickly realised that an essential commodity everyone needed was an ideal source of state revenue. From imperial China to eighteenth-century France, governments established strict monopolies over salt production and imposed heavy taxes on every household. The French gabelle forced citizens to purchase a fixed annual quota of taxed salt regardless of need, breeding deep resentment among the peasantry. Unsurprisingly, opposition to unfair salt levies became a rallying cry in several historic revolutions, including Mahatma Gandhi''s famous 1930 Salt March in India.

Paragraph IV
Extracting usable crystals has always depended on local geography and climate. In warm, arid coastlines, producers channelled seawater into shallow, terraced ponds and allowed the sun and wind to evaporate the liquid, leaving behind clean white crusts. Cooler, wetter regions could not rely on solar drying; instead, workers pumped underground brine into vast iron pans and boiled it over wood or coal fires. Meanwhile, in landlocked areas sitting atop ancient dried seabeds, miners carved deep shafts to chisel solid rock salt directly from subterranean seams.

Paragraph V
Today, only a small fraction of global salt output ever reaches a dining table. Chemical manufacturers consume millions of tonnes annually to produce chlorine, caustic soda, and plastics such as PVC. During winter storms in temperate countries, municipal crews spread vast quantities of rock salt across highways to lower the freezing point of water and prevent ice from bonding to asphalt. Water-treatment plants, textile dyers, and paper mills also depend on sodium chloride as a low-cost industrial reagent.

Paragraph VI
Salt''s enduring importance is rooted in basic physiology rather than culinary fashion. Sodium ions regulate fluid balance inside and outside cells, transmit electrical impulses along nerves, and enable muscle fibres to contract properly. Without adequate intake, humans experience fatigue, dizziness, and dangerous drops in blood pressure. Grazing herbivores such as deer and cattle face the same biological demand, instinctively travelling miles to lick exposed mineral outcrops whenever their plant-based diets fall short of sodium.', NULL, 'Question 19: Choose the best heading for Paragraph V.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'B', 'Paragraph V outlines non-culinary industrial applications including chemicals, plastics, highway de-icing, and textile dyeing.', 'medium', 'ml-r-01-p3', 'White Gold: A Brief History of Salt', NULL),
('f1100000-0000-4000-8000-000000000014'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings that you do not need to use.

Headings:
A. How salt shaped ancient trade routes and urban settlements
B. Modern industrial uses beyond the kitchen
C. Biological necessity in human and animal diets
D. The environmental cost of road de-icing
E. Taxation, monopolies, and political unrest
F. Preserving food before mechanical refrigeration
G. Traditional methods of harvesting salt from water and earth
H. Medical myths surrounding low-sodium diets

Paragraph I
Long before salt became an inexpensive pantry staple, its ability to draw moisture out of meat and fish made it indispensable for survival. In eras without electricity or chilled warehouses, fresh harvests spoiled within days. By packing pork, herring, or cabbage in coarse crystals, coastal communities and inland farmers alike could store protein and vegetables through harsh winters and long sea voyages. Naval powers routinely stockpiled barrels of salted provisions before launching expeditions, knowing that a reliable food supply was often more decisive than weaponry.

Paragraph II
Because salt deposits were unevenly distributed across the globe, controlling their movement generated immense wealth. Caravan trails across the Sahara carried slabs of rock salt from desert mines to West African kingdoms, where it was exchanged weight-for-weight for gold. Similarly, in Europe, the Via Salaria—literally the ''Salt Road''—linked coastal evaporation pans to Rome. Towns situated at river crossings or mountain passes along these corridors prospered by charging tolls, turning mineral scarcity into the foundation of lasting civic power.

Paragraph III
Rulers quickly realised that an essential commodity everyone needed was an ideal source of state revenue. From imperial China to eighteenth-century France, governments established strict monopolies over salt production and imposed heavy taxes on every household. The French gabelle forced citizens to purchase a fixed annual quota of taxed salt regardless of need, breeding deep resentment among the peasantry. Unsurprisingly, opposition to unfair salt levies became a rallying cry in several historic revolutions, including Mahatma Gandhi''s famous 1930 Salt March in India.

Paragraph IV
Extracting usable crystals has always depended on local geography and climate. In warm, arid coastlines, producers channelled seawater into shallow, terraced ponds and allowed the sun and wind to evaporate the liquid, leaving behind clean white crusts. Cooler, wetter regions could not rely on solar drying; instead, workers pumped underground brine into vast iron pans and boiled it over wood or coal fires. Meanwhile, in landlocked areas sitting atop ancient dried seabeds, miners carved deep shafts to chisel solid rock salt directly from subterranean seams.

Paragraph V
Today, only a small fraction of global salt output ever reaches a dining table. Chemical manufacturers consume millions of tonnes annually to produce chlorine, caustic soda, and plastics such as PVC. During winter storms in temperate countries, municipal crews spread vast quantities of rock salt across highways to lower the freezing point of water and prevent ice from bonding to asphalt. Water-treatment plants, textile dyers, and paper mills also depend on sodium chloride as a low-cost industrial reagent.

Paragraph VI
Salt''s enduring importance is rooted in basic physiology rather than culinary fashion. Sodium ions regulate fluid balance inside and outside cells, transmit electrical impulses along nerves, and enable muscle fibres to contract properly. Without adequate intake, humans experience fatigue, dizziness, and dangerous drops in blood pressure. Grazing herbivores such as deer and cattle face the same biological demand, instinctively travelling miles to lick exposed mineral outcrops whenever their plant-based diets fall short of sodium.', NULL, 'Question 20: Choose the best heading for Paragraph VI.', '["A","B","C","D","E","F","G","H"]'::jsonb, 'C', 'Paragraph VI details why sodium is biologically essential for nerve impulses, muscle contraction, and fluid balance in humans and animals.', 'medium', 'ml-r-01-p3', 'White Gold: A Brief History of Salt', NULL),
('f1100000-0000-4000-8000-000000000015'::uuid, 'multilevel', 'reading', 4, 'mcq', 'For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.

A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is ''islanding''. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid''s smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.

Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.

Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn''s community microgrid—adoption has accelerated noticeably.

Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.', NULL, 'Question 21: According to the first paragraph, what is the main weakness of traditional centralised electricity grids?', '["They cannot use renewable sources such as solar or wind power.","Damage to a single distant line can cause widespread blackouts.","They require consumers to manage their own voltage levels.","Coal and natural gas stations are too expensive to build."]'::jsonb, 'Damage to a single distant line can cause widespread blackouts.', 'Paragraph 1 states that a single fallen transmission tower or wildfire can leave hundreds of thousands of homes without power for days.', 'medium', 'ml-r-01-p4', 'Powering the Neighbourhood: The Promise of Renewable Microgrids', NULL),
('f1100000-0000-4000-8000-000000000016'::uuid, 'multilevel', 'reading', 4, 'mcq', 'For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.

A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is ''islanding''. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid''s smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.

Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.

Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn''s community microgrid—adoption has accelerated noticeably.

Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.', NULL, 'Question 22: What does the term ''islanding'' refer to in the second paragraph?', '["Building solar power stations exclusively on coastal islands","Exporting surplus electricity to neighbouring countries","Automatically disconnecting from the main grid to run on local reserves","Replacing lithium-ion batteries with micro-hydro generators"]'::jsonb, 'Automatically disconnecting from the main grid to run on local reserves', 'Paragraph 2 defines islanding as the smart switch disconnecting within milliseconds during a main-line fault so local buildings run on local reserves.', 'medium', 'ml-r-01-p4', 'Powering the Neighbourhood: The Promise of Renewable Microgrids', NULL),
('f1100000-0000-4000-8000-000000000017'::uuid, 'multilevel', 'reading', 4, 'mcq', 'For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.

A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is ''islanding''. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid''s smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.

Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.

Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn''s community microgrid—adoption has accelerated noticeably.

Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.', NULL, 'Question 23: Why are microgrids especially attractive for isolated rural villages?', '["They avoid the high cost and energy loss of long transmission lines.","Rural residents use far more electricity than city dwellers.","Copper wiring is banned in mountainous and steppe regions.","National substations refuse to supply agricultural areas."]'::jsonb, 'They avoid the high cost and energy loss of long transmission lines.', 'Paragraph 3 explains that stringing long transmission lines is expensive and loses energy as heat, whereas local generation avoids both issues.', 'medium', 'ml-r-01-p4', 'Powering the Neighbourhood: The Promise of Renewable Microgrids', NULL),
('f1100000-0000-4000-8000-000000000018'::uuid, 'multilevel', 'reading', 4, 'mcq', 'For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.

A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is ''islanding''. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid''s smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.

Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.

Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn''s community microgrid—adoption has accelerated noticeably.

Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.', NULL, 'Question 24: What concern do critics raise in the final paragraph?', '["Batteries will overheat when neighbourhoods trade electricity.","Lower-income households could end up paying a higher share of grid upkeep.","National utility companies will stop building wind turbines altogether.","Two-way energy systems are technically impossible to regulate."]'::jsonb, 'Lower-income households could end up paying a higher share of grid upkeep.', 'Paragraph 5 warns that if wealthier areas buy less utility power, fixed maintenance costs could fall disproportionately on lower-income households.', 'medium', 'ml-r-01-p4', 'Powering the Neighbourhood: The Promise of Renewable Microgrids', NULL),
('f1100000-0000-4000-8000-000000000019'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.

A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is ''islanding''. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid''s smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.

Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.

Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn''s community microgrid—adoption has accelerated noticeably.

Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.', NULL, 'Question 25: Under normal operating conditions, a microgrid stays completely separated from the national electricity network.', '["True","False","No Information"]'::jsonb, 'False', 'Paragraph 2 states that under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus power and drawing backup.', 'medium', 'ml-r-01-p4', 'Powering the Neighbourhood: The Promise of Renewable Microgrids', NULL),
('f1100000-0000-4000-8000-00000000001a'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.

A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is ''islanding''. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid''s smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.

Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.

Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn''s community microgrid—adoption has accelerated noticeably.

Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.', NULL, 'Question 26: Lithium-ion batteries are significantly cheaper to manufacture than flow batteries.', '["True","False","No Information"]'::jsonb, 'No Information', 'The passage mentions both lithium-ion and flow batteries in Paragraph 2, but never compares their manufacturing costs.', 'medium', 'ml-r-01-p4', 'Powering the Neighbourhood: The Promise of Renewable Microgrids', NULL),
('f1100000-0000-4000-8000-00000000001b'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.

A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is ''islanding''. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid''s smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.

Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.

Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn''s community microgrid—adoption has accelerated noticeably.

Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.', NULL, 'Question 27: In some countries, existing laws prevent neighbours from selling excess solar power directly to each other.', '["True","False","No Information"]'::jsonb, 'True', 'Paragraph 4 explicitly notes that legacy utility laws in many countries prohibit neighbours from selling surplus rooftop electricity directly to one another.', 'medium', 'ml-r-01-p4', 'Powering the Neighbourhood: The Promise of Renewable Microgrids', NULL),
('f1100000-0000-4000-8000-00000000001c'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.

A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is ''islanding''. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid''s smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.

Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.

Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn''s community microgrid—adoption has accelerated noticeably.

Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.', NULL, 'Question 28: Brooklyn''s community microgrid was funded entirely by federal emergency grants.', '["True","False","No Information"]'::jsonb, 'No Information', 'Paragraph 4 mentions Brooklyn''s community microgrid as an example of peer-to-peer energy trading, without stating how it was funded.', 'medium', 'ml-r-01-p4', 'Powering the Neighbourhood: The Promise of Renewable Microgrids', NULL),
('f1100000-0000-4000-8000-00000000001d'::uuid, 'multilevel', 'reading', 4, 'tfni', 'For more than a century, electricity delivery has followed a simple, centralised blueprint: giant power stations burn coal or natural gas—or split uranium atoms—and push high-voltage current across hundreds of kilometres of overhead cables to passive consumers. While this model brought reliable lighting to entire nations, its fragility has become increasingly apparent. A single fallen transmission tower during a winter gale, or a wildfire scorching a rural corridor, can plunge hundreds of thousands of homes into darkness for days. In response, energy engineers and rural municipalities are turning toward renewable microgrids: localised electricity networks capable of generating, storing, and managing their own power.

A typical microgrid links rooftop solar panels, small wind turbines, or micro-hydro generators to a shared bank of lithium-ion or flow batteries, all orchestrated by automated control software. Under normal conditions, the microgrid remains connected to the wider national grid, exporting surplus midday solar electricity and drawing backup power if local output dips. Its defining capability, however, is ''islanding''. When sensors detect a voltage drop or physical damage on the main utility line, the microgrid''s smart switch disconnects within milliseconds, allowing hospitals, water pumps, and neighbourhood homes to continue operating seamlessly on local reserves.

Beyond emergency resilience, microgrids solve a chronic economic headache in remote regions. Extending high-voltage transmission lines across mountain valleys or sparsely populated steppe is extraordinarily expensive, and substantial energy is lost as heat along long cables. For an isolated agricultural village, installing a community solar-plus-battery microgrid is often far cheaper than stringing fifty kilometres of copper wire from the nearest substation. Moreover, because electricity is consumed metres away from where it is generated, transmission losses drop close to zero.

Nevertheless, scaling microgrids from pilot projects to mainstream infrastructure involves significant hurdles. Upfront capital costs remain steep, particularly for large-capacity battery banks capable of sustaining a community through several consecutive cloudy days. Regulatory frameworks also lag behind the technology: in many countries, legacy utility laws prohibit neighbours from selling surplus rooftop electricity directly to one another over local wires, forcing all transactions through a national distributor. Where reforms have allowed peer-to-peer energy trading—as in several Australian towns and Brooklyn''s community microgrid—adoption has accelerated noticeably.

Critics sometimes caution that widespread microgrids could erode the financial base of national grids. If wealthier neighbourhoods generate most of their own power and buy less from utility companies, fixed maintenance costs for poles and transformers might fall disproportionately on lower-income households who cannot afford solar installations. Grid planners therefore argue that microgrids should complement rather than replace national networks, functioning as resilient building blocks within a smarter, two-way energy system.', NULL, 'Question 29: Grid planners generally believe microgrids should work alongside national grids rather than abolish them.', '["True","False","No Information"]'::jsonb, 'True', 'The final sentence states that grid planners argue microgrids should complement rather than replace national networks.', 'medium', 'ml-r-01-p4', 'Powering the Neighbourhood: The Promise of Renewable Microgrids', NULL),
('f1100000-0000-4000-8000-00000000001e'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'For much of the twentieth century, neuroscientists regarded sleep as a passive state of neural shutdown—little more than an energy-saving pause between periods of waking activity. Over the past three decades, however, high-density electroencephalography and functional neuroimaging have overturned that assumption. Far from resting idly, the sleeping brain executes an intricate, multi-stage maintenance programme that is indispensable for converting fragile daily experiences into durable long-term memories.

This transformation, known as memory consolidation, relies on a precisely timed dialogue between two brain regions: the hippocampus and the neocortex. During waking hours, the hippocampus acts as a rapid-capture buffer, encoding new facts, faces, and spatial routes without overwriting older knowledge stored elsewhere. Yet the hippocampus has limited capacity. Once we enter deep slow-wave sleep, the brain generates synchronised electrical rhythms—specifically slow oscillations, thalamocortical spindles, and sharp-wave ripples—that repeatedly replay the day''s neural firing patterns at accelerated speed. Through this nocturnal rehearsal, information is gradually transferred from the temporary hippocampal store to distributed networks across the neocortex, where it becomes integrated with existing schemas.

Sleep does not treat all memories equally; it actively curates what is worth keeping. According to the synaptic homeostasis hypothesis, waking learning strengthens thousands of connections between neurons, pushing the brain toward metabolic saturation. During deep sleep, weaker, incidental synapses are selectively pruned back, while pathways tagged by emotional salience or deliberate effort are preserved and sharpened. This selective downscaling explains why a good night''s rest improves signal-to-noise ratio in recall, helping students retrieve core concepts without being distracted by trivial details.

Later in the night, rapid eye movement (REM) sleep takes centre stage, bringing vivid dreaming and a markedly different neurochemical environment. While slow-wave sleep excels at stabilising declarative facts and motor sequences, REM sleep appears specialised for associative integration—linking newly acquired ideas to distant, seemingly unrelated memories. In laboratory experiments, participants woken from REM sleep solve creative word-association puzzles significantly faster than those woken from deep non-REM sleep. Depriving volunteers of sleep on the night immediately following study impairs retention even if they are allowed two full recovery nights afterwards, demonstrating that the consolidation window is time-sensitive.', NULL, 'Summary Completion (ONE WORD ONLY from the passage) — Q30: Modern brain imaging has shown that sleep is not a passive shutdown, but an active process that turns fragile experiences into ______ memories.', NULL, 'durable', 'Paragraph 1 states that the sleeping brain converts fragile daily experiences into ''durable'' long-term memories.', 'hard', 'ml-r-01-p5', 'The Architecture of Night: How Sleep Consolidates Memory', NULL),
('f1100000-0000-4000-8000-00000000001f'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'For much of the twentieth century, neuroscientists regarded sleep as a passive state of neural shutdown—little more than an energy-saving pause between periods of waking activity. Over the past three decades, however, high-density electroencephalography and functional neuroimaging have overturned that assumption. Far from resting idly, the sleeping brain executes an intricate, multi-stage maintenance programme that is indispensable for converting fragile daily experiences into durable long-term memories.

This transformation, known as memory consolidation, relies on a precisely timed dialogue between two brain regions: the hippocampus and the neocortex. During waking hours, the hippocampus acts as a rapid-capture buffer, encoding new facts, faces, and spatial routes without overwriting older knowledge stored elsewhere. Yet the hippocampus has limited capacity. Once we enter deep slow-wave sleep, the brain generates synchronised electrical rhythms—specifically slow oscillations, thalamocortical spindles, and sharp-wave ripples—that repeatedly replay the day''s neural firing patterns at accelerated speed. Through this nocturnal rehearsal, information is gradually transferred from the temporary hippocampal store to distributed networks across the neocortex, where it becomes integrated with existing schemas.

Sleep does not treat all memories equally; it actively curates what is worth keeping. According to the synaptic homeostasis hypothesis, waking learning strengthens thousands of connections between neurons, pushing the brain toward metabolic saturation. During deep sleep, weaker, incidental synapses are selectively pruned back, while pathways tagged by emotional salience or deliberate effort are preserved and sharpened. This selective downscaling explains why a good night''s rest improves signal-to-noise ratio in recall, helping students retrieve core concepts without being distracted by trivial details.

Later in the night, rapid eye movement (REM) sleep takes centre stage, bringing vivid dreaming and a markedly different neurochemical environment. While slow-wave sleep excels at stabilising declarative facts and motor sequences, REM sleep appears specialised for associative integration—linking newly acquired ideas to distant, seemingly unrelated memories. In laboratory experiments, participants woken from REM sleep solve creative word-association puzzles significantly faster than those woken from deep non-REM sleep. Depriving volunteers of sleep on the night immediately following study impairs retention even if they are allowed two full recovery nights afterwards, demonstrating that the consolidation window is time-sensitive.', NULL, 'Summary Completion (ONE WORD ONLY from the passage) — Q31: During deep slow-wave sleep, coordinated electrical rhythms replay recent neural patterns, moving information from the hippocampus into networks in the ______.', NULL, 'neocortex', 'Paragraph 2 explains that information is transferred from the temporary hippocampal store to distributed networks across the ''neocortex''.', 'hard', 'ml-r-01-p5', 'The Architecture of Night: How Sleep Consolidates Memory', NULL),
('f1100000-0000-4000-8000-000000000020'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'For much of the twentieth century, neuroscientists regarded sleep as a passive state of neural shutdown—little more than an energy-saving pause between periods of waking activity. Over the past three decades, however, high-density electroencephalography and functional neuroimaging have overturned that assumption. Far from resting idly, the sleeping brain executes an intricate, multi-stage maintenance programme that is indispensable for converting fragile daily experiences into durable long-term memories.

This transformation, known as memory consolidation, relies on a precisely timed dialogue between two brain regions: the hippocampus and the neocortex. During waking hours, the hippocampus acts as a rapid-capture buffer, encoding new facts, faces, and spatial routes without overwriting older knowledge stored elsewhere. Yet the hippocampus has limited capacity. Once we enter deep slow-wave sleep, the brain generates synchronised electrical rhythms—specifically slow oscillations, thalamocortical spindles, and sharp-wave ripples—that repeatedly replay the day''s neural firing patterns at accelerated speed. Through this nocturnal rehearsal, information is gradually transferred from the temporary hippocampal store to distributed networks across the neocortex, where it becomes integrated with existing schemas.

Sleep does not treat all memories equally; it actively curates what is worth keeping. According to the synaptic homeostasis hypothesis, waking learning strengthens thousands of connections between neurons, pushing the brain toward metabolic saturation. During deep sleep, weaker, incidental synapses are selectively pruned back, while pathways tagged by emotional salience or deliberate effort are preserved and sharpened. This selective downscaling explains why a good night''s rest improves signal-to-noise ratio in recall, helping students retrieve core concepts without being distracted by trivial details.

Later in the night, rapid eye movement (REM) sleep takes centre stage, bringing vivid dreaming and a markedly different neurochemical environment. While slow-wave sleep excels at stabilising declarative facts and motor sequences, REM sleep appears specialised for associative integration—linking newly acquired ideas to distant, seemingly unrelated memories. In laboratory experiments, participants woken from REM sleep solve creative word-association puzzles significantly faster than those woken from deep non-REM sleep. Depriving volunteers of sleep on the night immediately following study impairs retention even if they are allowed two full recovery nights afterwards, demonstrating that the consolidation window is time-sensitive.', NULL, 'Summary Completion (ONE WORD ONLY from the passage) — Q32: To prevent metabolic overload, weaker connections formed during the day are ______ back during deep sleep, leaving important pathways sharper.', NULL, 'pruned', 'Paragraph 3 states that weaker, incidental synapses are selectively ''pruned'' back during deep sleep.', 'hard', 'ml-r-01-p5', 'The Architecture of Night: How Sleep Consolidates Memory', NULL),
('f1100000-0000-4000-8000-000000000021'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'For much of the twentieth century, neuroscientists regarded sleep as a passive state of neural shutdown—little more than an energy-saving pause between periods of waking activity. Over the past three decades, however, high-density electroencephalography and functional neuroimaging have overturned that assumption. Far from resting idly, the sleeping brain executes an intricate, multi-stage maintenance programme that is indispensable for converting fragile daily experiences into durable long-term memories.

This transformation, known as memory consolidation, relies on a precisely timed dialogue between two brain regions: the hippocampus and the neocortex. During waking hours, the hippocampus acts as a rapid-capture buffer, encoding new facts, faces, and spatial routes without overwriting older knowledge stored elsewhere. Yet the hippocampus has limited capacity. Once we enter deep slow-wave sleep, the brain generates synchronised electrical rhythms—specifically slow oscillations, thalamocortical spindles, and sharp-wave ripples—that repeatedly replay the day''s neural firing patterns at accelerated speed. Through this nocturnal rehearsal, information is gradually transferred from the temporary hippocampal store to distributed networks across the neocortex, where it becomes integrated with existing schemas.

Sleep does not treat all memories equally; it actively curates what is worth keeping. According to the synaptic homeostasis hypothesis, waking learning strengthens thousands of connections between neurons, pushing the brain toward metabolic saturation. During deep sleep, weaker, incidental synapses are selectively pruned back, while pathways tagged by emotional salience or deliberate effort are preserved and sharpened. This selective downscaling explains why a good night''s rest improves signal-to-noise ratio in recall, helping students retrieve core concepts without being distracted by trivial details.

Later in the night, rapid eye movement (REM) sleep takes centre stage, bringing vivid dreaming and a markedly different neurochemical environment. While slow-wave sleep excels at stabilising declarative facts and motor sequences, REM sleep appears specialised for associative integration—linking newly acquired ideas to distant, seemingly unrelated memories. In laboratory experiments, participants woken from REM sleep solve creative word-association puzzles significantly faster than those woken from deep non-REM sleep. Depriving volunteers of sleep on the night immediately following study impairs retention even if they are allowed two full recovery nights afterwards, demonstrating that the consolidation window is time-sensitive.', NULL, 'Summary Completion (ONE WORD ONLY from the passage) — Q33: Missing sleep on the first night after studying impairs ______, even if two recovery nights follow.', NULL, 'retention', 'Paragraph 4 states that depriving volunteers of sleep on the night immediately following study impairs ''retention'' even after recovery nights.', 'hard', 'ml-r-01-p5', 'The Architecture of Night: How Sleep Consolidates Memory', NULL),
('f1100000-0000-4000-8000-000000000022'::uuid, 'multilevel', 'reading', 5, 'mcq', 'For much of the twentieth century, neuroscientists regarded sleep as a passive state of neural shutdown—little more than an energy-saving pause between periods of waking activity. Over the past three decades, however, high-density electroencephalography and functional neuroimaging have overturned that assumption. Far from resting idly, the sleeping brain executes an intricate, multi-stage maintenance programme that is indispensable for converting fragile daily experiences into durable long-term memories.

This transformation, known as memory consolidation, relies on a precisely timed dialogue between two brain regions: the hippocampus and the neocortex. During waking hours, the hippocampus acts as a rapid-capture buffer, encoding new facts, faces, and spatial routes without overwriting older knowledge stored elsewhere. Yet the hippocampus has limited capacity. Once we enter deep slow-wave sleep, the brain generates synchronised electrical rhythms—specifically slow oscillations, thalamocortical spindles, and sharp-wave ripples—that repeatedly replay the day''s neural firing patterns at accelerated speed. Through this nocturnal rehearsal, information is gradually transferred from the temporary hippocampal store to distributed networks across the neocortex, where it becomes integrated with existing schemas.

Sleep does not treat all memories equally; it actively curates what is worth keeping. According to the synaptic homeostasis hypothesis, waking learning strengthens thousands of connections between neurons, pushing the brain toward metabolic saturation. During deep sleep, weaker, incidental synapses are selectively pruned back, while pathways tagged by emotional salience or deliberate effort are preserved and sharpened. This selective downscaling explains why a good night''s rest improves signal-to-noise ratio in recall, helping students retrieve core concepts without being distracted by trivial details.

Later in the night, rapid eye movement (REM) sleep takes centre stage, bringing vivid dreaming and a markedly different neurochemical environment. While slow-wave sleep excels at stabilising declarative facts and motor sequences, REM sleep appears specialised for associative integration—linking newly acquired ideas to distant, seemingly unrelated memories. In laboratory experiments, participants woken from REM sleep solve creative word-association puzzles significantly faster than those woken from deep non-REM sleep. Depriving volunteers of sleep on the night immediately following study impairs retention even if they are allowed two full recovery nights afterwards, demonstrating that the consolidation window is time-sensitive.', NULL, 'Question 34: Why does the author compare the hippocampus to a ''rapid-capture buffer'' in Paragraph 2?', '["It permanently stores every sensory detail a person encounters.","It holds new information temporarily so older neocortical memories are not overwritten.","It blocks electrical oscillations from reaching the neocortex during sleep.","It only functions during rapid eye movement dreaming."]'::jsonb, 'It holds new information temporarily so older neocortical memories are not overwritten.', 'Paragraph 2 explains that the hippocampus encodes new facts without overwriting older knowledge and has limited capacity before transferring them.', 'hard', 'ml-r-01-p5', 'The Architecture of Night: How Sleep Consolidates Memory', NULL),
('f1100000-0000-4000-8000-000000000023'::uuid, 'multilevel', 'reading', 5, 'mcq', 'For much of the twentieth century, neuroscientists regarded sleep as a passive state of neural shutdown—little more than an energy-saving pause between periods of waking activity. Over the past three decades, however, high-density electroencephalography and functional neuroimaging have overturned that assumption. Far from resting idly, the sleeping brain executes an intricate, multi-stage maintenance programme that is indispensable for converting fragile daily experiences into durable long-term memories.

This transformation, known as memory consolidation, relies on a precisely timed dialogue between two brain regions: the hippocampus and the neocortex. During waking hours, the hippocampus acts as a rapid-capture buffer, encoding new facts, faces, and spatial routes without overwriting older knowledge stored elsewhere. Yet the hippocampus has limited capacity. Once we enter deep slow-wave sleep, the brain generates synchronised electrical rhythms—specifically slow oscillations, thalamocortical spindles, and sharp-wave ripples—that repeatedly replay the day''s neural firing patterns at accelerated speed. Through this nocturnal rehearsal, information is gradually transferred from the temporary hippocampal store to distributed networks across the neocortex, where it becomes integrated with existing schemas.

Sleep does not treat all memories equally; it actively curates what is worth keeping. According to the synaptic homeostasis hypothesis, waking learning strengthens thousands of connections between neurons, pushing the brain toward metabolic saturation. During deep sleep, weaker, incidental synapses are selectively pruned back, while pathways tagged by emotional salience or deliberate effort are preserved and sharpened. This selective downscaling explains why a good night''s rest improves signal-to-noise ratio in recall, helping students retrieve core concepts without being distracted by trivial details.

Later in the night, rapid eye movement (REM) sleep takes centre stage, bringing vivid dreaming and a markedly different neurochemical environment. While slow-wave sleep excels at stabilising declarative facts and motor sequences, REM sleep appears specialised for associative integration—linking newly acquired ideas to distant, seemingly unrelated memories. In laboratory experiments, participants woken from REM sleep solve creative word-association puzzles significantly faster than those woken from deep non-REM sleep. Depriving volunteers of sleep on the night immediately following study impairs retention even if they are allowed two full recovery nights afterwards, demonstrating that the consolidation window is time-sensitive.', NULL, 'Question 35: What does the laboratory puzzle experiment in Paragraph 4 suggest about REM sleep?', '["It is less useful than slow-wave sleep for all cognitive tasks.","It helps the brain form creative links between new and distant ideas.","It prevents volunteers from recalling declarative facts learned earlier.","It can be fully replaced by two nights of recovery sleep."]'::jsonb, 'It helps the brain form creative links between new and distant ideas.', 'Paragraph 4 links REM sleep to associative integration and notes that participants woken from REM solve creative word-association puzzles faster.', 'hard', 'ml-r-01-p5', 'The Architecture of Night: How Sleep Consolidates Memory', NULL)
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
