-- Multilevel Reading Paper 5 (35 questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
) VALUES
('f1100000-0000-4000-8000-00000000008d'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'From Taipei and Bangkok to Marrakech and Tashkent, open-air night markets awaken just as office buildings lock their doors. Vendors set up folding tables beneath strings of glowing [1]__________, turning ordinary streets into lively corridors of color and aroma. For residents in warm climates, shopping after sunset offers welcome relief from the intense daytime [2]__________.

Food is usually the main attraction. Shoppers stroll past sizzling grills and steaming pots, sampling freshly baked flatbreads, skewered meats, and sweet [3]__________ made from seasonal fruit. Because ingredients are cooked right in front of customers, meals are served hot and prices remain low enough for families and students to dine out regularly.

Beyond street food, night markets provide a low-cost starting point for small [4]__________ selling handmade jewelry, ceramics, and textiles. Without the expense of a permanent shopfront, new business owners can test fresh designs and receive instant feedback from passersby. In recent years, city planners have begun upgrading market lighting and waste [5]__________ systems so these historic gathering places stay clean and safe, ensuring they remain vibrant social [6]__________ for both locals and curious travelers.', NULL, 'Blank [1]: Complete the text using ONE WORD ONLY.', NULL, 'lanterns', '''Strings of glowing lanterns'' (or lights) fits the atmospheric description of evening market stalls.', 'easy', 'ml-r-05-p1', 'Life After Sunset: The Night Market', NULL),
('f1100000-0000-4000-8000-00000000008e'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'From Taipei and Bangkok to Marrakech and Tashkent, open-air night markets awaken just as office buildings lock their doors. Vendors set up folding tables beneath strings of glowing [1]__________, turning ordinary streets into lively corridors of color and aroma. For residents in warm climates, shopping after sunset offers welcome relief from the intense daytime [2]__________.

Food is usually the main attraction. Shoppers stroll past sizzling grills and steaming pots, sampling freshly baked flatbreads, skewered meats, and sweet [3]__________ made from seasonal fruit. Because ingredients are cooked right in front of customers, meals are served hot and prices remain low enough for families and students to dine out regularly.

Beyond street food, night markets provide a low-cost starting point for small [4]__________ selling handmade jewelry, ceramics, and textiles. Without the expense of a permanent shopfront, new business owners can test fresh designs and receive instant feedback from passersby. In recent years, city planners have begun upgrading market lighting and waste [5]__________ systems so these historic gathering places stay clean and safe, ensuring they remain vibrant social [6]__________ for both locals and curious travelers.', NULL, 'Blank [2]: Complete the text using ONE WORD ONLY.', NULL, 'heat', 'Shopping after sunset in warm climates gives relief from intense daytime ''heat''.', 'easy', 'ml-r-05-p1', 'Life After Sunset: The Night Market', NULL),
('f1100000-0000-4000-8000-00000000008f'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'From Taipei and Bangkok to Marrakech and Tashkent, open-air night markets awaken just as office buildings lock their doors. Vendors set up folding tables beneath strings of glowing [1]__________, turning ordinary streets into lively corridors of color and aroma. For residents in warm climates, shopping after sunset offers welcome relief from the intense daytime [2]__________.

Food is usually the main attraction. Shoppers stroll past sizzling grills and steaming pots, sampling freshly baked flatbreads, skewered meats, and sweet [3]__________ made from seasonal fruit. Because ingredients are cooked right in front of customers, meals are served hot and prices remain low enough for families and students to dine out regularly.

Beyond street food, night markets provide a low-cost starting point for small [4]__________ selling handmade jewelry, ceramics, and textiles. Without the expense of a permanent shopfront, new business owners can test fresh designs and receive instant feedback from passersby. In recent years, city planners have begun upgrading market lighting and waste [5]__________ systems so these historic gathering places stay clean and safe, ensuring they remain vibrant social [6]__________ for both locals and curious travelers.', NULL, 'Blank [3]: Complete the text using ONE WORD ONLY.', NULL, 'desserts', '''Sweet desserts made from seasonal fruit'' contrasts naturally with savory flatbreads and skewered meats.', 'easy', 'ml-r-05-p1', 'Life After Sunset: The Night Market', NULL),
('f1100000-0000-4000-8000-000000000090'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'From Taipei and Bangkok to Marrakech and Tashkent, open-air night markets awaken just as office buildings lock their doors. Vendors set up folding tables beneath strings of glowing [1]__________, turning ordinary streets into lively corridors of color and aroma. For residents in warm climates, shopping after sunset offers welcome relief from the intense daytime [2]__________.

Food is usually the main attraction. Shoppers stroll past sizzling grills and steaming pots, sampling freshly baked flatbreads, skewered meats, and sweet [3]__________ made from seasonal fruit. Because ingredients are cooked right in front of customers, meals are served hot and prices remain low enough for families and students to dine out regularly.

Beyond street food, night markets provide a low-cost starting point for small [4]__________ selling handmade jewelry, ceramics, and textiles. Without the expense of a permanent shopfront, new business owners can test fresh designs and receive instant feedback from passersby. In recent years, city planners have begun upgrading market lighting and waste [5]__________ systems so these historic gathering places stay clean and safe, ensuring they remain vibrant social [6]__________ for both locals and curious travelers.', NULL, 'Blank [4]: Complete the text using ONE WORD ONLY.', NULL, 'artisans', 'People selling handmade jewelry, ceramics, and textiles are ''artisans'' (plural noun after ''small'').', 'medium', 'ml-r-05-p1', 'Life After Sunset: The Night Market', NULL),
('f1100000-0000-4000-8000-000000000091'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'From Taipei and Bangkok to Marrakech and Tashkent, open-air night markets awaken just as office buildings lock their doors. Vendors set up folding tables beneath strings of glowing [1]__________, turning ordinary streets into lively corridors of color and aroma. For residents in warm climates, shopping after sunset offers welcome relief from the intense daytime [2]__________.

Food is usually the main attraction. Shoppers stroll past sizzling grills and steaming pots, sampling freshly baked flatbreads, skewered meats, and sweet [3]__________ made from seasonal fruit. Because ingredients are cooked right in front of customers, meals are served hot and prices remain low enough for families and students to dine out regularly.

Beyond street food, night markets provide a low-cost starting point for small [4]__________ selling handmade jewelry, ceramics, and textiles. Without the expense of a permanent shopfront, new business owners can test fresh designs and receive instant feedback from passersby. In recent years, city planners have begun upgrading market lighting and waste [5]__________ systems so these historic gathering places stay clean and safe, ensuring they remain vibrant social [6]__________ for both locals and curious travelers.', NULL, 'Blank [5]: Complete the text using ONE WORD ONLY.', NULL, 'disposal', '''Waste disposal systems'' is the standard collocation matching ''stay clean and safe''.', 'medium', 'ml-r-05-p1', 'Life After Sunset: The Night Market', NULL),
('f1100000-0000-4000-8000-000000000092'::uuid, 'multilevel', 'reading', 1, 'gap_fill', 'From Taipei and Bangkok to Marrakech and Tashkent, open-air night markets awaken just as office buildings lock their doors. Vendors set up folding tables beneath strings of glowing [1]__________, turning ordinary streets into lively corridors of color and aroma. For residents in warm climates, shopping after sunset offers welcome relief from the intense daytime [2]__________.

Food is usually the main attraction. Shoppers stroll past sizzling grills and steaming pots, sampling freshly baked flatbreads, skewered meats, and sweet [3]__________ made from seasonal fruit. Because ingredients are cooked right in front of customers, meals are served hot and prices remain low enough for families and students to dine out regularly.

Beyond street food, night markets provide a low-cost starting point for small [4]__________ selling handmade jewelry, ceramics, and textiles. Without the expense of a permanent shopfront, new business owners can test fresh designs and receive instant feedback from passersby. In recent years, city planners have begun upgrading market lighting and waste [5]__________ systems so these historic gathering places stay clean and safe, ensuring they remain vibrant social [6]__________ for both locals and curious travelers.', NULL, 'Blank [6]: Complete the text using ONE WORD ONLY.', NULL, 'hubs', '''Vibrant social hubs'' completes the closing description of markets as community gathering spaces.', 'easy', 'ml-r-05-p1', 'Life After Sunset: The Night Market', NULL),
('f1100000-0000-4000-8000-000000000093'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten fitness clubs (A–J) and match each person (1–8) to the most suitable club.

A. Ironworks Gym (Industrial Avenue)
Open 24 hours a day, seven days a week. Equipped with Olympic lifting platforms, heavy dumbbells, and turf sled lanes. No group classes or pool, but offers discounted rates for night-shift workers.

B. AquaPulse Center (Lakefront)
Features a 25-meter heated indoor lap pool, a hydrotherapy sauna, and morning aqua-aerobics. Open 06:00–22:00 daily. Certified swim coaches are available for private bookings.

C. Peak Climb & Core (North Plaza)
Specializes in indoor bouldering walls and core-strength conditioning. Rents climbing shoes at the front desk. Hosts beginner orientation sessions every Saturday afternoon; closed on Mondays.

D. Lotus Studio (Garden Lane)
A calm, women-only space offering morning and evening yoga, Pilates, and guided stretching. Provides free herbal tea and cushioned mats. Located two minutes from the central metro station.

E. PulseBox Arena (Sports Street)
High-intensity boxing and kickboxing studio with evening group circuits (18:00–21:00). Gloves are included in the monthly pass. Loud music and energetic coaching; not suitable for quiet workouts.

F. Family Fit Club (Oakwood Suburb)
Full-service gym with cardio machines, group cycling, and a supervised kids'' playroom for children aged 3–10. Free parking lot outside. Open 07:00–21:00 every day.

G. Metro Express Fitness (Business District)
Compact strength and cardio studio designed for office workers. Offers 30-minute express lunchtime classes and free towel service. Strictly no monthly contracts—pay per visit.

H. GreenTrack Athletics (Parkside)
Combines an indoor weight room with direct access to a rubberized outdoor running track. Popular with marathon trainees. Includes a sports physiotherapist on site every Thursday.

I. SilverStride Wellness (Maple Square)
Tailored for older adults and beginners recovering from injury. Offers low-impact resistance machines, balance workshops, and blood-pressure checks. Quiet background music and wide walkways.

J. Student Active Hub (Campus Road)
Budget-friendly gym requiring a valid university ID. Includes basketball courts, basic weights, and weekend badminton tournaments. Open 08:00–23:00.', NULL, '1. Aziza is a mother of a five-year-old boy who wants to join a gym with group cycling classes. She plans to drive there and needs supervised childcare while she exercises.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'F', 'Family Fit Club (F) offers group cycling, free parking, and a supervised kids'' playroom for ages 3–10.', 'medium', 'ml-r-05-p2', 'Choosing a Fitness Club', NULL),
('f1100000-0000-4000-8000-000000000094'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten fitness clubs (A–J) and match each person (1–8) to the most suitable club.

A. Ironworks Gym (Industrial Avenue)
Open 24 hours a day, seven days a week. Equipped with Olympic lifting platforms, heavy dumbbells, and turf sled lanes. No group classes or pool, but offers discounted rates for night-shift workers.

B. AquaPulse Center (Lakefront)
Features a 25-meter heated indoor lap pool, a hydrotherapy sauna, and morning aqua-aerobics. Open 06:00–22:00 daily. Certified swim coaches are available for private bookings.

C. Peak Climb & Core (North Plaza)
Specializes in indoor bouldering walls and core-strength conditioning. Rents climbing shoes at the front desk. Hosts beginner orientation sessions every Saturday afternoon; closed on Mondays.

D. Lotus Studio (Garden Lane)
A calm, women-only space offering morning and evening yoga, Pilates, and guided stretching. Provides free herbal tea and cushioned mats. Located two minutes from the central metro station.

E. PulseBox Arena (Sports Street)
High-intensity boxing and kickboxing studio with evening group circuits (18:00–21:00). Gloves are included in the monthly pass. Loud music and energetic coaching; not suitable for quiet workouts.

F. Family Fit Club (Oakwood Suburb)
Full-service gym with cardio machines, group cycling, and a supervised kids'' playroom for children aged 3–10. Free parking lot outside. Open 07:00–21:00 every day.

G. Metro Express Fitness (Business District)
Compact strength and cardio studio designed for office workers. Offers 30-minute express lunchtime classes and free towel service. Strictly no monthly contracts—pay per visit.

H. GreenTrack Athletics (Parkside)
Combines an indoor weight room with direct access to a rubberized outdoor running track. Popular with marathon trainees. Includes a sports physiotherapist on site every Thursday.

I. SilverStride Wellness (Maple Square)
Tailored for older adults and beginners recovering from injury. Offers low-impact resistance machines, balance workshops, and blood-pressure checks. Quiet background music and wide walkways.

J. Student Active Hub (Campus Road)
Budget-friendly gym requiring a valid university ID. Includes basketball courts, basic weights, and weekend badminton tournaments. Open 08:00–23:00.', NULL, '2. Rustam works irregular hospital shifts and often finishes at 2:00 a.m. He wants a gym open around the clock with heavy free weights for powerlifting.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'A', 'Ironworks Gym (A) is open 24/7, features Olympic lifting platforms and heavy dumbbells, and suits night-shift schedules.', 'medium', 'ml-r-05-p2', 'Choosing a Fitness Club', NULL),
('f1100000-0000-4000-8000-000000000095'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten fitness clubs (A–J) and match each person (1–8) to the most suitable club.

A. Ironworks Gym (Industrial Avenue)
Open 24 hours a day, seven days a week. Equipped with Olympic lifting platforms, heavy dumbbells, and turf sled lanes. No group classes or pool, but offers discounted rates for night-shift workers.

B. AquaPulse Center (Lakefront)
Features a 25-meter heated indoor lap pool, a hydrotherapy sauna, and morning aqua-aerobics. Open 06:00–22:00 daily. Certified swim coaches are available for private bookings.

C. Peak Climb & Core (North Plaza)
Specializes in indoor bouldering walls and core-strength conditioning. Rents climbing shoes at the front desk. Hosts beginner orientation sessions every Saturday afternoon; closed on Mondays.

D. Lotus Studio (Garden Lane)
A calm, women-only space offering morning and evening yoga, Pilates, and guided stretching. Provides free herbal tea and cushioned mats. Located two minutes from the central metro station.

E. PulseBox Arena (Sports Street)
High-intensity boxing and kickboxing studio with evening group circuits (18:00–21:00). Gloves are included in the monthly pass. Loud music and energetic coaching; not suitable for quiet workouts.

F. Family Fit Club (Oakwood Suburb)
Full-service gym with cardio machines, group cycling, and a supervised kids'' playroom for children aged 3–10. Free parking lot outside. Open 07:00–21:00 every day.

G. Metro Express Fitness (Business District)
Compact strength and cardio studio designed for office workers. Offers 30-minute express lunchtime classes and free towel service. Strictly no monthly contracts—pay per visit.

H. GreenTrack Athletics (Parkside)
Combines an indoor weight room with direct access to a rubberized outdoor running track. Popular with marathon trainees. Includes a sports physiotherapist on site every Thursday.

I. SilverStride Wellness (Maple Square)
Tailored for older adults and beginners recovering from injury. Offers low-impact resistance machines, balance workshops, and blood-pressure checks. Quiet background music and wide walkways.

J. Student Active Hub (Campus Road)
Budget-friendly gym requiring a valid university ID. Includes basketball courts, basic weights, and weekend badminton tournaments. Open 08:00–23:00.', NULL, '3. Nargiza prefers a women-only environment where she can practice Pilates after work. She commutes by metro and does not own a yoga mat.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'D', 'Lotus Studio (D) is women-only, offers evening Pilates, provides cushioned mats, and is two minutes from the metro.', 'medium', 'ml-r-05-p2', 'Choosing a Fitness Club', NULL),
('f1100000-0000-4000-8000-000000000096'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten fitness clubs (A–J) and match each person (1–8) to the most suitable club.

A. Ironworks Gym (Industrial Avenue)
Open 24 hours a day, seven days a week. Equipped with Olympic lifting platforms, heavy dumbbells, and turf sled lanes. No group classes or pool, but offers discounted rates for night-shift workers.

B. AquaPulse Center (Lakefront)
Features a 25-meter heated indoor lap pool, a hydrotherapy sauna, and morning aqua-aerobics. Open 06:00–22:00 daily. Certified swim coaches are available for private bookings.

C. Peak Climb & Core (North Plaza)
Specializes in indoor bouldering walls and core-strength conditioning. Rents climbing shoes at the front desk. Hosts beginner orientation sessions every Saturday afternoon; closed on Mondays.

D. Lotus Studio (Garden Lane)
A calm, women-only space offering morning and evening yoga, Pilates, and guided stretching. Provides free herbal tea and cushioned mats. Located two minutes from the central metro station.

E. PulseBox Arena (Sports Street)
High-intensity boxing and kickboxing studio with evening group circuits (18:00–21:00). Gloves are included in the monthly pass. Loud music and energetic coaching; not suitable for quiet workouts.

F. Family Fit Club (Oakwood Suburb)
Full-service gym with cardio machines, group cycling, and a supervised kids'' playroom for children aged 3–10. Free parking lot outside. Open 07:00–21:00 every day.

G. Metro Express Fitness (Business District)
Compact strength and cardio studio designed for office workers. Offers 30-minute express lunchtime classes and free towel service. Strictly no monthly contracts—pay per visit.

H. GreenTrack Athletics (Parkside)
Combines an indoor weight room with direct access to a rubberized outdoor running track. Popular with marathon trainees. Includes a sports physiotherapist on site every Thursday.

I. SilverStride Wellness (Maple Square)
Tailored for older adults and beginners recovering from injury. Offers low-impact resistance machines, balance workshops, and blood-pressure checks. Quiet background music and wide walkways.

J. Student Active Hub (Campus Road)
Budget-friendly gym requiring a valid university ID. Includes basketball courts, basic weights, and weekend badminton tournaments. Open 08:00–23:00.', NULL, '4. Farrukh is training for a half-marathon and wants access to a proper running track as well as strength equipment. He also needs occasional advice from a physiotherapist.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'H', 'GreenTrack Athletics (H) has a weight room, outdoor running track, and an on-site sports physiotherapist on Thursdays.', 'medium', 'ml-r-05-p2', 'Choosing a Fitness Club', NULL),
('f1100000-0000-4000-8000-000000000097'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten fitness clubs (A–J) and match each person (1–8) to the most suitable club.

A. Ironworks Gym (Industrial Avenue)
Open 24 hours a day, seven days a week. Equipped with Olympic lifting platforms, heavy dumbbells, and turf sled lanes. No group classes or pool, but offers discounted rates for night-shift workers.

B. AquaPulse Center (Lakefront)
Features a 25-meter heated indoor lap pool, a hydrotherapy sauna, and morning aqua-aerobics. Open 06:00–22:00 daily. Certified swim coaches are available for private bookings.

C. Peak Climb & Core (North Plaza)
Specializes in indoor bouldering walls and core-strength conditioning. Rents climbing shoes at the front desk. Hosts beginner orientation sessions every Saturday afternoon; closed on Mondays.

D. Lotus Studio (Garden Lane)
A calm, women-only space offering morning and evening yoga, Pilates, and guided stretching. Provides free herbal tea and cushioned mats. Located two minutes from the central metro station.

E. PulseBox Arena (Sports Street)
High-intensity boxing and kickboxing studio with evening group circuits (18:00–21:00). Gloves are included in the monthly pass. Loud music and energetic coaching; not suitable for quiet workouts.

F. Family Fit Club (Oakwood Suburb)
Full-service gym with cardio machines, group cycling, and a supervised kids'' playroom for children aged 3–10. Free parking lot outside. Open 07:00–21:00 every day.

G. Metro Express Fitness (Business District)
Compact strength and cardio studio designed for office workers. Offers 30-minute express lunchtime classes and free towel service. Strictly no monthly contracts—pay per visit.

H. GreenTrack Athletics (Parkside)
Combines an indoor weight room with direct access to a rubberized outdoor running track. Popular with marathon trainees. Includes a sports physiotherapist on site every Thursday.

I. SilverStride Wellness (Maple Square)
Tailored for older adults and beginners recovering from injury. Offers low-impact resistance machines, balance workshops, and blood-pressure checks. Quiet background music and wide walkways.

J. Student Active Hub (Campus Road)
Budget-friendly gym requiring a valid university ID. Includes basketball courts, basic weights, and weekend badminton tournaments. Open 08:00–23:00.', NULL, '5. Lola works in an office downtown and only has time for a quick 30-minute workout during her lunch break. She does not want to sign a monthly contract.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'G', 'Metro Express Fitness (G) offers 30-minute lunchtime classes in the Business District with pay-per-visit pricing and no monthly contracts.', 'medium', 'ml-r-05-p2', 'Choosing a Fitness Club', NULL),
('f1100000-0000-4000-8000-000000000098'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten fitness clubs (A–J) and match each person (1–8) to the most suitable club.

A. Ironworks Gym (Industrial Avenue)
Open 24 hours a day, seven days a week. Equipped with Olympic lifting platforms, heavy dumbbells, and turf sled lanes. No group classes or pool, but offers discounted rates for night-shift workers.

B. AquaPulse Center (Lakefront)
Features a 25-meter heated indoor lap pool, a hydrotherapy sauna, and morning aqua-aerobics. Open 06:00–22:00 daily. Certified swim coaches are available for private bookings.

C. Peak Climb & Core (North Plaza)
Specializes in indoor bouldering walls and core-strength conditioning. Rents climbing shoes at the front desk. Hosts beginner orientation sessions every Saturday afternoon; closed on Mondays.

D. Lotus Studio (Garden Lane)
A calm, women-only space offering morning and evening yoga, Pilates, and guided stretching. Provides free herbal tea and cushioned mats. Located two minutes from the central metro station.

E. PulseBox Arena (Sports Street)
High-intensity boxing and kickboxing studio with evening group circuits (18:00–21:00). Gloves are included in the monthly pass. Loud music and energetic coaching; not suitable for quiet workouts.

F. Family Fit Club (Oakwood Suburb)
Full-service gym with cardio machines, group cycling, and a supervised kids'' playroom for children aged 3–10. Free parking lot outside. Open 07:00–21:00 every day.

G. Metro Express Fitness (Business District)
Compact strength and cardio studio designed for office workers. Offers 30-minute express lunchtime classes and free towel service. Strictly no monthly contracts—pay per visit.

H. GreenTrack Athletics (Parkside)
Combines an indoor weight room with direct access to a rubberized outdoor running track. Popular with marathon trainees. Includes a sports physiotherapist on site every Thursday.

I. SilverStride Wellness (Maple Square)
Tailored for older adults and beginners recovering from injury. Offers low-impact resistance machines, balance workshops, and blood-pressure checks. Quiet background music and wide walkways.

J. Student Active Hub (Campus Road)
Budget-friendly gym requiring a valid university ID. Includes basketball courts, basic weights, and weekend badminton tournaments. Open 08:00–23:00.', NULL, '6. Ravshan is 64 years old and recovering from knee surgery. He wants gentle resistance machines, balance training, and a calm atmosphere.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'I', 'SilverStride Wellness (I) is designed for older adults and injury recovery, featuring low-impact machines, balance workshops, and quiet music.', 'medium', 'ml-r-05-p2', 'Choosing a Fitness Club', NULL),
('f1100000-0000-4000-8000-000000000099'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten fitness clubs (A–J) and match each person (1–8) to the most suitable club.

A. Ironworks Gym (Industrial Avenue)
Open 24 hours a day, seven days a week. Equipped with Olympic lifting platforms, heavy dumbbells, and turf sled lanes. No group classes or pool, but offers discounted rates for night-shift workers.

B. AquaPulse Center (Lakefront)
Features a 25-meter heated indoor lap pool, a hydrotherapy sauna, and morning aqua-aerobics. Open 06:00–22:00 daily. Certified swim coaches are available for private bookings.

C. Peak Climb & Core (North Plaza)
Specializes in indoor bouldering walls and core-strength conditioning. Rents climbing shoes at the front desk. Hosts beginner orientation sessions every Saturday afternoon; closed on Mondays.

D. Lotus Studio (Garden Lane)
A calm, women-only space offering morning and evening yoga, Pilates, and guided stretching. Provides free herbal tea and cushioned mats. Located two minutes from the central metro station.

E. PulseBox Arena (Sports Street)
High-intensity boxing and kickboxing studio with evening group circuits (18:00–21:00). Gloves are included in the monthly pass. Loud music and energetic coaching; not suitable for quiet workouts.

F. Family Fit Club (Oakwood Suburb)
Full-service gym with cardio machines, group cycling, and a supervised kids'' playroom for children aged 3–10. Free parking lot outside. Open 07:00–21:00 every day.

G. Metro Express Fitness (Business District)
Compact strength and cardio studio designed for office workers. Offers 30-minute express lunchtime classes and free towel service. Strictly no monthly contracts—pay per visit.

H. GreenTrack Athletics (Parkside)
Combines an indoor weight room with direct access to a rubberized outdoor running track. Popular with marathon trainees. Includes a sports physiotherapist on site every Thursday.

I. SilverStride Wellness (Maple Square)
Tailored for older adults and beginners recovering from injury. Offers low-impact resistance machines, balance workshops, and blood-pressure checks. Quiet background music and wide walkways.

J. Student Active Hub (Campus Road)
Budget-friendly gym requiring a valid university ID. Includes basketball courts, basic weights, and weekend badminton tournaments. Open 08:00–23:00.', NULL, '7. Bekzod wants to try indoor rock climbing for the first time on a Saturday afternoon. He does not own climbing shoes yet.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'C', 'Peak Climb & Core (C) specializes in bouldering, rents climbing shoes, and holds beginner orientations on Saturday afternoons.', 'medium', 'ml-r-05-p2', 'Choosing a Fitness Club', NULL),
('f1100000-0000-4000-8000-00000000009a'::uuid, 'multilevel', 'reading', 2, 'matching', 'Read the descriptions of ten fitness clubs (A–J) and match each person (1–8) to the most suitable club.

A. Ironworks Gym (Industrial Avenue)
Open 24 hours a day, seven days a week. Equipped with Olympic lifting platforms, heavy dumbbells, and turf sled lanes. No group classes or pool, but offers discounted rates for night-shift workers.

B. AquaPulse Center (Lakefront)
Features a 25-meter heated indoor lap pool, a hydrotherapy sauna, and morning aqua-aerobics. Open 06:00–22:00 daily. Certified swim coaches are available for private bookings.

C. Peak Climb & Core (North Plaza)
Specializes in indoor bouldering walls and core-strength conditioning. Rents climbing shoes at the front desk. Hosts beginner orientation sessions every Saturday afternoon; closed on Mondays.

D. Lotus Studio (Garden Lane)
A calm, women-only space offering morning and evening yoga, Pilates, and guided stretching. Provides free herbal tea and cushioned mats. Located two minutes from the central metro station.

E. PulseBox Arena (Sports Street)
High-intensity boxing and kickboxing studio with evening group circuits (18:00–21:00). Gloves are included in the monthly pass. Loud music and energetic coaching; not suitable for quiet workouts.

F. Family Fit Club (Oakwood Suburb)
Full-service gym with cardio machines, group cycling, and a supervised kids'' playroom for children aged 3–10. Free parking lot outside. Open 07:00–21:00 every day.

G. Metro Express Fitness (Business District)
Compact strength and cardio studio designed for office workers. Offers 30-minute express lunchtime classes and free towel service. Strictly no monthly contracts—pay per visit.

H. GreenTrack Athletics (Parkside)
Combines an indoor weight room with direct access to a rubberized outdoor running track. Popular with marathon trainees. Includes a sports physiotherapist on site every Thursday.

I. SilverStride Wellness (Maple Square)
Tailored for older adults and beginners recovering from injury. Offers low-impact resistance machines, balance workshops, and blood-pressure checks. Quiet background music and wide walkways.

J. Student Active Hub (Campus Road)
Budget-friendly gym requiring a valid university ID. Includes basketball courts, basic weights, and weekend badminton tournaments. Open 08:00–23:00.', NULL, '8. Sevara wants to swim laps early in the morning before work and relax in a sauna afterward. She would also like to book a few sessions with a coach to fix her stroke.', '["A","B","C","D","E","F","G","H","I","J"]'::jsonb, 'B', 'AquaPulse Center (B) opens at 06:00, has a 25-meter heated lap pool, a sauna, and certified swim coaches.', 'medium', 'ml-r-05-p2', 'Choosing a Fitness Club', NULL),
('f1100000-0000-4000-8000-00000000009b'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. The chemistry of preserving fragile documents
B. Early Chinese invention from plant fibers
C. How timber replaced linen rags in the 1800s
D. Samarkand''s pivotal role along the Silk Road
E. Why stone tablets outlasted medieval parchment
F. Recycling challenges in modern packaging
G. Automated printing presses of the Renaissance
H. Water-powered mills transform European bookmaking

Paragraph I
Although fragments of fibrous writing sheets existed earlier, court official Cai Lun is traditionally credited with standardizing papermaking in Han Dynasty China around 105 CE. Using a boiled slurry of mulberry bark, hemp waste, and old fishnets, workers scooped thin layers onto bamboo screens and pressed them dry. Lighter than bamboo slips and far cheaper than silk, this new medium rapidly became the backbone of imperial administration.

Paragraph II
For centuries, the craft remained largely confined to East Asia until merchants and artisans carried the technique westward into Central Asia. By the eighth century, Samarkand had emerged as a renowned center of paper production, benefiting from abundant mountain streams and local flax crops. Merchants prized "Samarkand paper" for its smooth, glossy finish, and workshops there supplied manuscripts across the Islamic world from Baghdad to Cairo.

Paragraph III
When papermaking reached Spain and Italy in the twelfth and thirteenth centuries, European craftsmen introduced waterwheels to drive heavy wooden stampers. Instead of pounding fibers by hand, mills could beat discarded linen and cotton rags into pulp around the clock. This mechanical leap slashed production costs just as universities and merchant guilds began demanding vast quantities of affordable sheets for ledgers and legal deeds.

Paragraph IV
By the early nineteenth century, rising literacy and daily newspapers created a severe shortage of linen rags. Inventors turned to an abundant alternative: wood pulp. Grinding spruce logs and treating them with chemical baths allowed factories to feed continuous rolls of newsprint into steam-driven presses. Paper became cheap enough for everyday wrapping and pamphlets, though few realized the hidden flaw in this industrial triumph.

Paragraph V
Unlike durable rag paper, nineteenth-century wood-pulp sheets contained lignin and acidic sizing agents that caused pages to yellow and crumble within decades. Modern archivists have responded with mass deacidification chambers that neutralize harmful compounds using alkaline vapors. Libraries now store rare editions in climate-controlled vaults, ensuring that fragile twentieth-century newspapers survive alongside medieval rag-paper volumes that still look crisp today.

Paragraph VI
In the twenty-first century, digital screens have reduced demand for office stationery, yet global paper consumption remains near record highs due to e-commerce cardboard boxes. Recycling fibers helps cut deforestation, but each reprocessing cycle shortens cellulose strands until the pulp loses strength. Engineers are now blending agricultural straw and recovered packaging to produce sturdy cartons without relying exclusively on virgin timber.', NULL, 'Paragraph I', '["A","B","C","D","E","F","G","H"]'::jsonb, 'B', 'Paragraph I recounts Cai Lun''s standardization of papermaking in Han China using plant and hemp fibers.', 'medium', 'ml-r-05-p3', 'A Brief History of Paper', NULL),
('f1100000-0000-4000-8000-00000000009c'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. The chemistry of preserving fragile documents
B. Early Chinese invention from plant fibers
C. How timber replaced linen rags in the 1800s
D. Samarkand''s pivotal role along the Silk Road
E. Why stone tablets outlasted medieval parchment
F. Recycling challenges in modern packaging
G. Automated printing presses of the Renaissance
H. Water-powered mills transform European bookmaking

Paragraph I
Although fragments of fibrous writing sheets existed earlier, court official Cai Lun is traditionally credited with standardizing papermaking in Han Dynasty China around 105 CE. Using a boiled slurry of mulberry bark, hemp waste, and old fishnets, workers scooped thin layers onto bamboo screens and pressed them dry. Lighter than bamboo slips and far cheaper than silk, this new medium rapidly became the backbone of imperial administration.

Paragraph II
For centuries, the craft remained largely confined to East Asia until merchants and artisans carried the technique westward into Central Asia. By the eighth century, Samarkand had emerged as a renowned center of paper production, benefiting from abundant mountain streams and local flax crops. Merchants prized "Samarkand paper" for its smooth, glossy finish, and workshops there supplied manuscripts across the Islamic world from Baghdad to Cairo.

Paragraph III
When papermaking reached Spain and Italy in the twelfth and thirteenth centuries, European craftsmen introduced waterwheels to drive heavy wooden stampers. Instead of pounding fibers by hand, mills could beat discarded linen and cotton rags into pulp around the clock. This mechanical leap slashed production costs just as universities and merchant guilds began demanding vast quantities of affordable sheets for ledgers and legal deeds.

Paragraph IV
By the early nineteenth century, rising literacy and daily newspapers created a severe shortage of linen rags. Inventors turned to an abundant alternative: wood pulp. Grinding spruce logs and treating them with chemical baths allowed factories to feed continuous rolls of newsprint into steam-driven presses. Paper became cheap enough for everyday wrapping and pamphlets, though few realized the hidden flaw in this industrial triumph.

Paragraph V
Unlike durable rag paper, nineteenth-century wood-pulp sheets contained lignin and acidic sizing agents that caused pages to yellow and crumble within decades. Modern archivists have responded with mass deacidification chambers that neutralize harmful compounds using alkaline vapors. Libraries now store rare editions in climate-controlled vaults, ensuring that fragile twentieth-century newspapers survive alongside medieval rag-paper volumes that still look crisp today.

Paragraph VI
In the twenty-first century, digital screens have reduced demand for office stationery, yet global paper consumption remains near record highs due to e-commerce cardboard boxes. Recycling fibers helps cut deforestation, but each reprocessing cycle shortens cellulose strands until the pulp loses strength. Engineers are now blending agricultural straw and recovered packaging to produce sturdy cartons without relying exclusively on virgin timber.', NULL, 'Paragraph II', '["A","B","C","D","E","F","G","H"]'::jsonb, 'D', 'Paragraph II highlights Samarkand''s emergence as a major Silk Road papermaking hub supplying the Islamic world.', 'medium', 'ml-r-05-p3', 'A Brief History of Paper', NULL),
('f1100000-0000-4000-8000-00000000009d'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. The chemistry of preserving fragile documents
B. Early Chinese invention from plant fibers
C. How timber replaced linen rags in the 1800s
D. Samarkand''s pivotal role along the Silk Road
E. Why stone tablets outlasted medieval parchment
F. Recycling challenges in modern packaging
G. Automated printing presses of the Renaissance
H. Water-powered mills transform European bookmaking

Paragraph I
Although fragments of fibrous writing sheets existed earlier, court official Cai Lun is traditionally credited with standardizing papermaking in Han Dynasty China around 105 CE. Using a boiled slurry of mulberry bark, hemp waste, and old fishnets, workers scooped thin layers onto bamboo screens and pressed them dry. Lighter than bamboo slips and far cheaper than silk, this new medium rapidly became the backbone of imperial administration.

Paragraph II
For centuries, the craft remained largely confined to East Asia until merchants and artisans carried the technique westward into Central Asia. By the eighth century, Samarkand had emerged as a renowned center of paper production, benefiting from abundant mountain streams and local flax crops. Merchants prized "Samarkand paper" for its smooth, glossy finish, and workshops there supplied manuscripts across the Islamic world from Baghdad to Cairo.

Paragraph III
When papermaking reached Spain and Italy in the twelfth and thirteenth centuries, European craftsmen introduced waterwheels to drive heavy wooden stampers. Instead of pounding fibers by hand, mills could beat discarded linen and cotton rags into pulp around the clock. This mechanical leap slashed production costs just as universities and merchant guilds began demanding vast quantities of affordable sheets for ledgers and legal deeds.

Paragraph IV
By the early nineteenth century, rising literacy and daily newspapers created a severe shortage of linen rags. Inventors turned to an abundant alternative: wood pulp. Grinding spruce logs and treating them with chemical baths allowed factories to feed continuous rolls of newsprint into steam-driven presses. Paper became cheap enough for everyday wrapping and pamphlets, though few realized the hidden flaw in this industrial triumph.

Paragraph V
Unlike durable rag paper, nineteenth-century wood-pulp sheets contained lignin and acidic sizing agents that caused pages to yellow and crumble within decades. Modern archivists have responded with mass deacidification chambers that neutralize harmful compounds using alkaline vapors. Libraries now store rare editions in climate-controlled vaults, ensuring that fragile twentieth-century newspapers survive alongside medieval rag-paper volumes that still look crisp today.

Paragraph VI
In the twenty-first century, digital screens have reduced demand for office stationery, yet global paper consumption remains near record highs due to e-commerce cardboard boxes. Recycling fibers helps cut deforestation, but each reprocessing cycle shortens cellulose strands until the pulp loses strength. Engineers are now blending agricultural straw and recovered packaging to produce sturdy cartons without relying exclusively on virgin timber.', NULL, 'Paragraph III', '["A","B","C","D","E","F","G","H"]'::jsonb, 'H', 'Paragraph III describes how water-powered mills in Spain and Italy mechanized fiber beating and lowered costs.', 'medium', 'ml-r-05-p3', 'A Brief History of Paper', NULL),
('f1100000-0000-4000-8000-00000000009e'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. The chemistry of preserving fragile documents
B. Early Chinese invention from plant fibers
C. How timber replaced linen rags in the 1800s
D. Samarkand''s pivotal role along the Silk Road
E. Why stone tablets outlasted medieval parchment
F. Recycling challenges in modern packaging
G. Automated printing presses of the Renaissance
H. Water-powered mills transform European bookmaking

Paragraph I
Although fragments of fibrous writing sheets existed earlier, court official Cai Lun is traditionally credited with standardizing papermaking in Han Dynasty China around 105 CE. Using a boiled slurry of mulberry bark, hemp waste, and old fishnets, workers scooped thin layers onto bamboo screens and pressed them dry. Lighter than bamboo slips and far cheaper than silk, this new medium rapidly became the backbone of imperial administration.

Paragraph II
For centuries, the craft remained largely confined to East Asia until merchants and artisans carried the technique westward into Central Asia. By the eighth century, Samarkand had emerged as a renowned center of paper production, benefiting from abundant mountain streams and local flax crops. Merchants prized "Samarkand paper" for its smooth, glossy finish, and workshops there supplied manuscripts across the Islamic world from Baghdad to Cairo.

Paragraph III
When papermaking reached Spain and Italy in the twelfth and thirteenth centuries, European craftsmen introduced waterwheels to drive heavy wooden stampers. Instead of pounding fibers by hand, mills could beat discarded linen and cotton rags into pulp around the clock. This mechanical leap slashed production costs just as universities and merchant guilds began demanding vast quantities of affordable sheets for ledgers and legal deeds.

Paragraph IV
By the early nineteenth century, rising literacy and daily newspapers created a severe shortage of linen rags. Inventors turned to an abundant alternative: wood pulp. Grinding spruce logs and treating them with chemical baths allowed factories to feed continuous rolls of newsprint into steam-driven presses. Paper became cheap enough for everyday wrapping and pamphlets, though few realized the hidden flaw in this industrial triumph.

Paragraph V
Unlike durable rag paper, nineteenth-century wood-pulp sheets contained lignin and acidic sizing agents that caused pages to yellow and crumble within decades. Modern archivists have responded with mass deacidification chambers that neutralize harmful compounds using alkaline vapors. Libraries now store rare editions in climate-controlled vaults, ensuring that fragile twentieth-century newspapers survive alongside medieval rag-paper volumes that still look crisp today.

Paragraph VI
In the twenty-first century, digital screens have reduced demand for office stationery, yet global paper consumption remains near record highs due to e-commerce cardboard boxes. Recycling fibers helps cut deforestation, but each reprocessing cycle shortens cellulose strands until the pulp loses strength. Engineers are now blending agricultural straw and recovered packaging to produce sturdy cartons without relying exclusively on virgin timber.', NULL, 'Paragraph IV', '["A","B","C","D","E","F","G","H"]'::jsonb, 'C', 'Paragraph IV explains why 19th-century shortages of linen rags led factories to adopt wood pulp.', 'medium', 'ml-r-05-p3', 'A Brief History of Paper', NULL),
('f1100000-0000-4000-8000-00000000009f'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. The chemistry of preserving fragile documents
B. Early Chinese invention from plant fibers
C. How timber replaced linen rags in the 1800s
D. Samarkand''s pivotal role along the Silk Road
E. Why stone tablets outlasted medieval parchment
F. Recycling challenges in modern packaging
G. Automated printing presses of the Renaissance
H. Water-powered mills transform European bookmaking

Paragraph I
Although fragments of fibrous writing sheets existed earlier, court official Cai Lun is traditionally credited with standardizing papermaking in Han Dynasty China around 105 CE. Using a boiled slurry of mulberry bark, hemp waste, and old fishnets, workers scooped thin layers onto bamboo screens and pressed them dry. Lighter than bamboo slips and far cheaper than silk, this new medium rapidly became the backbone of imperial administration.

Paragraph II
For centuries, the craft remained largely confined to East Asia until merchants and artisans carried the technique westward into Central Asia. By the eighth century, Samarkand had emerged as a renowned center of paper production, benefiting from abundant mountain streams and local flax crops. Merchants prized "Samarkand paper" for its smooth, glossy finish, and workshops there supplied manuscripts across the Islamic world from Baghdad to Cairo.

Paragraph III
When papermaking reached Spain and Italy in the twelfth and thirteenth centuries, European craftsmen introduced waterwheels to drive heavy wooden stampers. Instead of pounding fibers by hand, mills could beat discarded linen and cotton rags into pulp around the clock. This mechanical leap slashed production costs just as universities and merchant guilds began demanding vast quantities of affordable sheets for ledgers and legal deeds.

Paragraph IV
By the early nineteenth century, rising literacy and daily newspapers created a severe shortage of linen rags. Inventors turned to an abundant alternative: wood pulp. Grinding spruce logs and treating them with chemical baths allowed factories to feed continuous rolls of newsprint into steam-driven presses. Paper became cheap enough for everyday wrapping and pamphlets, though few realized the hidden flaw in this industrial triumph.

Paragraph V
Unlike durable rag paper, nineteenth-century wood-pulp sheets contained lignin and acidic sizing agents that caused pages to yellow and crumble within decades. Modern archivists have responded with mass deacidification chambers that neutralize harmful compounds using alkaline vapors. Libraries now store rare editions in climate-controlled vaults, ensuring that fragile twentieth-century newspapers survive alongside medieval rag-paper volumes that still look crisp today.

Paragraph VI
In the twenty-first century, digital screens have reduced demand for office stationery, yet global paper consumption remains near record highs due to e-commerce cardboard boxes. Recycling fibers helps cut deforestation, but each reprocessing cycle shortens cellulose strands until the pulp loses strength. Engineers are now blending agricultural straw and recovered packaging to produce sturdy cartons without relying exclusively on virgin timber.', NULL, 'Paragraph V', '["A","B","C","D","E","F","G","H"]'::jsonb, 'A', 'Paragraph V focuses on the acidic degradation of wood-pulp paper and chemical deacidification used by archivists.', 'medium', 'ml-r-05-p3', 'A Brief History of Paper', NULL),
('f1100000-0000-4000-8000-0000000000a0'::uuid, 'multilevel', 'reading', 3, 'matching', 'Choose the most suitable heading (A–H) for each paragraph (I–VI). There are two extra headings which you do not need to use.

Headings:
A. The chemistry of preserving fragile documents
B. Early Chinese invention from plant fibers
C. How timber replaced linen rags in the 1800s
D. Samarkand''s pivotal role along the Silk Road
E. Why stone tablets outlasted medieval parchment
F. Recycling challenges in modern packaging
G. Automated printing presses of the Renaissance
H. Water-powered mills transform European bookmaking

Paragraph I
Although fragments of fibrous writing sheets existed earlier, court official Cai Lun is traditionally credited with standardizing papermaking in Han Dynasty China around 105 CE. Using a boiled slurry of mulberry bark, hemp waste, and old fishnets, workers scooped thin layers onto bamboo screens and pressed them dry. Lighter than bamboo slips and far cheaper than silk, this new medium rapidly became the backbone of imperial administration.

Paragraph II
For centuries, the craft remained largely confined to East Asia until merchants and artisans carried the technique westward into Central Asia. By the eighth century, Samarkand had emerged as a renowned center of paper production, benefiting from abundant mountain streams and local flax crops. Merchants prized "Samarkand paper" for its smooth, glossy finish, and workshops there supplied manuscripts across the Islamic world from Baghdad to Cairo.

Paragraph III
When papermaking reached Spain and Italy in the twelfth and thirteenth centuries, European craftsmen introduced waterwheels to drive heavy wooden stampers. Instead of pounding fibers by hand, mills could beat discarded linen and cotton rags into pulp around the clock. This mechanical leap slashed production costs just as universities and merchant guilds began demanding vast quantities of affordable sheets for ledgers and legal deeds.

Paragraph IV
By the early nineteenth century, rising literacy and daily newspapers created a severe shortage of linen rags. Inventors turned to an abundant alternative: wood pulp. Grinding spruce logs and treating them with chemical baths allowed factories to feed continuous rolls of newsprint into steam-driven presses. Paper became cheap enough for everyday wrapping and pamphlets, though few realized the hidden flaw in this industrial triumph.

Paragraph V
Unlike durable rag paper, nineteenth-century wood-pulp sheets contained lignin and acidic sizing agents that caused pages to yellow and crumble within decades. Modern archivists have responded with mass deacidification chambers that neutralize harmful compounds using alkaline vapors. Libraries now store rare editions in climate-controlled vaults, ensuring that fragile twentieth-century newspapers survive alongside medieval rag-paper volumes that still look crisp today.

Paragraph VI
In the twenty-first century, digital screens have reduced demand for office stationery, yet global paper consumption remains near record highs due to e-commerce cardboard boxes. Recycling fibers helps cut deforestation, but each reprocessing cycle shortens cellulose strands until the pulp loses strength. Engineers are now blending agricultural straw and recovered packaging to produce sturdy cartons without relying exclusively on virgin timber.', NULL, 'Paragraph VI', '["A","B","C","D","E","F","G","H"]'::jsonb, 'F', 'Paragraph VI examines modern packaging demand and the technical limits of repeatedly recycling short cellulose fibers.', 'medium', 'ml-r-05-p3', 'A Brief History of Paper', NULL),
('f1100000-0000-4000-8000-0000000000a1'::uuid, 'multilevel', 'reading', 4, 'mcq', 'Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.', NULL, '1. Why is it easier for young people to test a business idea today than twenty years ago?', '["A. Banks no longer ask borrowers for credit histories","B. Digital tools like cloud hosting and social storefronts reduce startup costs","C. Universities guarantee a salary to all student founders","D. Corporate experience is now illegal to require for loans"]'::jsonb, 'B. Digital tools like cloud hosting and social storefronts reduce startup costs', 'Paragraph 1 explains that cloud hosting, no-code builders, and social media storefronts lower the barriers to digital prototyping.', 'easy', 'ml-r-05-p4', 'Young Founders and the New Entrepreneurship', NULL),
('f1100000-0000-4000-8000-0000000000a2'::uuid, 'multilevel', 'reading', 4, 'mcq', 'Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.', NULL, '2. How do opportunity-driven startups differ from necessity-driven ones over five years?', '["A. They are more likely to employ extra workers and adopt new technology","B. They earn less household income in emerging economies","C. They rely exclusively on family savings rather than grants","D. They close twice as fast when formal jobs become available"]'::jsonb, 'A. They are more likely to employ extra workers and adopt new technology', 'Paragraph 2 states that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over five years.', 'medium', 'ml-r-05-p4', 'Young Founders and the New Entrepreneurship', NULL),
('f1100000-0000-4000-8000-0000000000a3'::uuid, 'multilevel', 'reading', 4, 'mcq', 'Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.', NULL, '3. According to the fifth paragraph, what is a frequent cause of small-business closure?', '["A. Refusing to use social media advertising","B. Weak financial recordkeeping","C. Hiring too many university graduates","D. Excessive government seed grants"]'::jsonb, 'B. Weak financial recordkeeping', 'Paragraph 5 notes that roughly half of small businesses close within five years, ''often due to poor financial recordkeeping rather than a weak product.''', 'medium', 'ml-r-05-p4', 'Young Founders and the New Entrepreneurship', NULL),
('f1100000-0000-4000-8000-0000000000a4'::uuid, 'multilevel', 'reading', 4, 'mcq', 'Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.', NULL, '4. What is the author''s main conclusion in the final paragraph?', '["A. Every secondary school student should be required to start a company","B. Entrepreneurship flourishes when education, capital, and fair rules work together","C. Corporate jobs are always safer and better than founding a startup","D. Digital literacy is only useful for software agencies"]'::jsonb, 'B. Entrepreneurship flourishes when education, capital, and fair rules work together', 'Paragraph 6 argues that sustainable youth entrepreneurship requires a balanced support system of practical skills, affordable capital, mentorship, and fair regulation.', 'hard', 'ml-r-05-p4', 'Young Founders and the New Entrepreneurship', NULL),
('f1100000-0000-4000-8000-0000000000a5'::uuid, 'multilevel', 'reading', 4, 'tfni', 'Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.', NULL, '5. Traditional banks eagerly lend large sums to young founders who have no property or credit history.', '["True","False","No Information"]'::jsonb, 'False', 'Paragraph 3 states that traditional banks are ''understandably cautious'' about lending to borrowers lacking credit histories or collateral.', 'easy', 'ml-r-05-p4', 'Young Founders and the New Entrepreneurship', NULL),
('f1100000-0000-4000-8000-0000000000a6'::uuid, 'multilevel', 'reading', 4, 'tfni', 'Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.', NULL, '6. Microfinance institutions sometimes use group accountability instead of physical collateral.', '["True","False","No Information"]'::jsonb, 'True', 'Paragraph 3 mentions uncollateralized loans ''backed by peer-group accountability rather than physical assets.''', 'medium', 'ml-r-05-p4', 'Young Founders and the New Entrepreneurship', NULL),
('f1100000-0000-4000-8000-0000000000a7'::uuid, 'multilevel', 'reading', 4, 'tfni', 'Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.', NULL, '7. In cultures that strongly stigmatize business failure, talented graduates often prefer stable corporate or government jobs.', '["True","False","No Information"]'::jsonb, 'True', 'Paragraph 4 explains that when bankruptcy is seen as a permanent stain, graduates gravitate toward safe civil-service or corporate roles.', 'medium', 'ml-r-05-p4', 'Young Founders and the New Entrepreneurship', NULL),
('f1100000-0000-4000-8000-0000000000a8'::uuid, 'multilevel', 'reading', 4, 'tfni', 'Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.', NULL, '8. Over 80 percent of university-incubated startups in Europe survive beyond ten years.', '["True","False","No Information"]'::jsonb, 'No Information', 'The passage mentions that roughly half of small businesses close within five years, but gives no survival statistic for European university incubators over ten years.', 'medium', 'ml-r-05-p4', 'Young Founders and the New Entrepreneurship', NULL),
('f1100000-0000-4000-8000-0000000000a9'::uuid, 'multilevel', 'reading', 4, 'tfni', 'Two decades ago, launching a commercial venture typically required years of corporate experience, substantial personal savings, or formal bank collateral. Today, university students and recent graduates are starting software agencies, sustainable fashion labels, and local logistics platforms well before turning twenty-five. Lower barriers to digital prototyping—such as affordable cloud hosting, intuitive no-code website builders, and targeted social media storefronts—mean that a small student team can test a viable product idea for little more than the cost of a laptop and a reliable internet connection.

However, economists draw a sharp distinction between "opportunity-driven" and "necessity-driven" youth entrepreneurship. Opportunity-driven founders spot an unmet market need and choose self-employment for its creative autonomy and growth potential. By contrast, necessity-driven founders enter business primarily because formal salaried jobs are scarce in their region. While both forms generate household income, studies across emerging economies show that opportunity-driven startups are far more likely to hire additional staff and invest in new technology over a five-year period.

Even when young entrepreneurs possess promising ideas, access to early-stage capital remains a stubborn obstacle. Traditional banks are understandably cautious about lending to borrowers who lack established credit histories, steady salaries, or property to pledge as security. In response, universities, non-profit foundations, and municipal governments have established startup incubators that pair modest seed grants with accounting clinics and legal mentorship. Microfinance institutions have also stepped in across rural and urban districts, offering small, uncollateralized loans backed by peer-group accountability rather than physical assets, while angel investor networks increasingly host pitch competitions on college campuses.

Cultural attitudes toward failure exert an equally powerful influence on whether young people dare to innovate. In ecosystems where a bankrupt venture is viewed as a permanent personal stain, talented graduates gravitate toward safe civil-service or corporate roles, depriving the private sector of ambitious problem-solvers. Conversely, regions with thriving startup cultures treat an unsuccessful first company as valuable field training—provided the founder analyzes what went wrong, preserves ethical standards, settles obligations transparently, and applies those hard-earned lessons to the next attempt.

Critics of the "everyone should be a founder" message warn against romanticizing startup life. Behind headline stories of overnight success lie sixty-hour workweeks, unpredictable cash flow, strained personal relationships, and high rates of burnout among twenty-somethings who lack health insurance, retirement savings, or experienced mentors. Moreover, roughly half of all small businesses close within five years, often due to poor financial recordkeeping, premature expansion, or misjudged customer demand rather than a weak core product.

Ultimately, sustainable youth entrepreneurship depends on a balanced support system rather than inspiring slogans alone. Secondary schools and vocational colleges that teach basic accounting, contract negotiation, customer research, and digital literacy equip students whether they later launch a company or join an established firm. Equally important are transparent business registration procedures and fair tax rules that do not penalize tiny startups in their first year of operation. When affordable capital, practical mentorship, and a predictable regulatory environment align, young founders can channel their energy into durable enterprises that create skilled jobs and strengthen local economies.', NULL, '9. All young founders enjoy flexible schedules and low stress compared with office employees.', '["True","False","No Information"]'::jsonb, 'False', 'Paragraph 5 highlights sixty-hour workweeks, unpredictable cash flow, and high burnout rates among young founders.', 'easy', 'ml-r-05-p4', 'Young Founders and the New Entrepreneurship', NULL),
('f1100000-0000-4000-8000-0000000000aa'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Light penetrates only a few hundred meters beneath the sunlit ocean surface, leaving the vast abyssal plains and deep trenches in perpetual darkness. In this sunless realm, sound—not sight—is the primary medium of communication, spatial navigation, and daily survival. Because cold seawater is far denser than air, acoustic waves travel roughly four times faster underwater, carrying the low-frequency calls of migrating baleen whales across entire ocean basins with remarkable clarity.

Oceanographers discovered during the twentieth century that a specific depth layer, known as the SOFAR channel, acts like a natural waveguide for underwater sound. Bounded by warmer, less dense surface waters above and crushing high-pressure abyssal depths below, sound waves entering this temperate zone bend back toward the center rather than scattering upward or downward against the seabed. As a result, a single acoustic pulse can travel thousands of kilometers across an ocean basin with remarkably little energy loss, a phenomenon first used to locate downed aircraft and later adapted for biological monitoring.

Marine life evolved over millions of years to exploit this intricate acoustic landscape. Humpback and blue whales sing complex, regionally distinct patterns to locate mates across vast distances; dolphins emit rapid, high-frequency clicks for echolocation to map prey in murky coastal water; and even tiny snapping shrimp produce crackling choruses that guide drifting larval fish back toward healthy coral reefs. Every thriving marine habitat possesses a recognizable acoustic signature that reflects the richness of its inhabitants.

In recent decades, however, human industrial activity has dramatically transformed the ocean''s soundscape. Commercial cargo ships, seismic airguns used in offshore oil and gas exploration, coastal pile-driving for wind farms, and naval sonar exercises generate continuous low-frequency noise that overlaps directly with the frequencies used by large whales. Researchers call this interference "acoustic masking": just as a loud crowd makes it difficult to hear a friend across a busy cafe, shipping noise shrinks the distance over which whales can detect one another''s calls, sometimes reducing their communication range by more than eighty percent. Chronic noise can also force migrating pods to detour around vital feeding grounds.

To monitor these changes, scientists deploy networks of underwater microphones called hydrophones anchored to the seabed or towed behind quiet research vessels. Recordings collected during brief slowdowns in maritime traffic—such as port strikes or voluntary speed-reduction trials—have revealed that stress-hormone levels in whale populations drop noticeably when ambient noise falls. Armed with this empirical evidence, naval engineers are now designing quieter propeller blades that minimize bubble collapse, while international maritime authorities are encouraging shipping companies to reduce cruising speeds near sensitive breeding grounds and coastal sanctuaries. Together, these practical measures demonstrate that modern acoustic engineering and thoughtful ocean regulation can help restore quiet to the deep ocean.', NULL, 'Complete the summary using ONE WORD ONLY from the passage for each answer.

1. Because seawater is much ________ than air, sound waves move about four times faster underwater.', NULL, 'denser', 'Paragraph 1 states: ''Because water is far denser than air, acoustic waves travel roughly four times faster underwater''.', 'easy', 'ml-r-05-p5', 'Listening to the Deep Ocean', NULL),
('f1100000-0000-4000-8000-0000000000ab'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Light penetrates only a few hundred meters beneath the sunlit ocean surface, leaving the vast abyssal plains and deep trenches in perpetual darkness. In this sunless realm, sound—not sight—is the primary medium of communication, spatial navigation, and daily survival. Because cold seawater is far denser than air, acoustic waves travel roughly four times faster underwater, carrying the low-frequency calls of migrating baleen whales across entire ocean basins with remarkable clarity.

Oceanographers discovered during the twentieth century that a specific depth layer, known as the SOFAR channel, acts like a natural waveguide for underwater sound. Bounded by warmer, less dense surface waters above and crushing high-pressure abyssal depths below, sound waves entering this temperate zone bend back toward the center rather than scattering upward or downward against the seabed. As a result, a single acoustic pulse can travel thousands of kilometers across an ocean basin with remarkably little energy loss, a phenomenon first used to locate downed aircraft and later adapted for biological monitoring.

Marine life evolved over millions of years to exploit this intricate acoustic landscape. Humpback and blue whales sing complex, regionally distinct patterns to locate mates across vast distances; dolphins emit rapid, high-frequency clicks for echolocation to map prey in murky coastal water; and even tiny snapping shrimp produce crackling choruses that guide drifting larval fish back toward healthy coral reefs. Every thriving marine habitat possesses a recognizable acoustic signature that reflects the richness of its inhabitants.

In recent decades, however, human industrial activity has dramatically transformed the ocean''s soundscape. Commercial cargo ships, seismic airguns used in offshore oil and gas exploration, coastal pile-driving for wind farms, and naval sonar exercises generate continuous low-frequency noise that overlaps directly with the frequencies used by large whales. Researchers call this interference "acoustic masking": just as a loud crowd makes it difficult to hear a friend across a busy cafe, shipping noise shrinks the distance over which whales can detect one another''s calls, sometimes reducing their communication range by more than eighty percent. Chronic noise can also force migrating pods to detour around vital feeding grounds.

To monitor these changes, scientists deploy networks of underwater microphones called hydrophones anchored to the seabed or towed behind quiet research vessels. Recordings collected during brief slowdowns in maritime traffic—such as port strikes or voluntary speed-reduction trials—have revealed that stress-hormone levels in whale populations drop noticeably when ambient noise falls. Armed with this empirical evidence, naval engineers are now designing quieter propeller blades that minimize bubble collapse, while international maritime authorities are encouraging shipping companies to reduce cruising speeds near sensitive breeding grounds and coastal sanctuaries. Together, these practical measures demonstrate that modern acoustic engineering and thoughtful ocean regulation can help restore quiet to the deep ocean.', NULL, '2. The SOFAR channel bends sound waves inward, allowing signals to travel thousands of kilometers with minimal ________ loss.', NULL, 'energy', 'Paragraph 2 notes that a pulse can travel thousands of kilometers ''with remarkably little energy loss''.', 'medium', 'ml-r-05-p5', 'Listening to the Deep Ocean', NULL),
('f1100000-0000-4000-8000-0000000000ac'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Light penetrates only a few hundred meters beneath the sunlit ocean surface, leaving the vast abyssal plains and deep trenches in perpetual darkness. In this sunless realm, sound—not sight—is the primary medium of communication, spatial navigation, and daily survival. Because cold seawater is far denser than air, acoustic waves travel roughly four times faster underwater, carrying the low-frequency calls of migrating baleen whales across entire ocean basins with remarkable clarity.

Oceanographers discovered during the twentieth century that a specific depth layer, known as the SOFAR channel, acts like a natural waveguide for underwater sound. Bounded by warmer, less dense surface waters above and crushing high-pressure abyssal depths below, sound waves entering this temperate zone bend back toward the center rather than scattering upward or downward against the seabed. As a result, a single acoustic pulse can travel thousands of kilometers across an ocean basin with remarkably little energy loss, a phenomenon first used to locate downed aircraft and later adapted for biological monitoring.

Marine life evolved over millions of years to exploit this intricate acoustic landscape. Humpback and blue whales sing complex, regionally distinct patterns to locate mates across vast distances; dolphins emit rapid, high-frequency clicks for echolocation to map prey in murky coastal water; and even tiny snapping shrimp produce crackling choruses that guide drifting larval fish back toward healthy coral reefs. Every thriving marine habitat possesses a recognizable acoustic signature that reflects the richness of its inhabitants.

In recent decades, however, human industrial activity has dramatically transformed the ocean''s soundscape. Commercial cargo ships, seismic airguns used in offshore oil and gas exploration, coastal pile-driving for wind farms, and naval sonar exercises generate continuous low-frequency noise that overlaps directly with the frequencies used by large whales. Researchers call this interference "acoustic masking": just as a loud crowd makes it difficult to hear a friend across a busy cafe, shipping noise shrinks the distance over which whales can detect one another''s calls, sometimes reducing their communication range by more than eighty percent. Chronic noise can also force migrating pods to detour around vital feeding grounds.

To monitor these changes, scientists deploy networks of underwater microphones called hydrophones anchored to the seabed or towed behind quiet research vessels. Recordings collected during brief slowdowns in maritime traffic—such as port strikes or voluntary speed-reduction trials—have revealed that stress-hormone levels in whale populations drop noticeably when ambient noise falls. Armed with this empirical evidence, naval engineers are now designing quieter propeller blades that minimize bubble collapse, while international maritime authorities are encouraging shipping companies to reduce cruising speeds near sensitive breeding grounds and coastal sanctuaries. Together, these practical measures demonstrate that modern acoustic engineering and thoughtful ocean regulation can help restore quiet to the deep ocean.', NULL, '3. Commercial ships and seismic airguns create ________ noise that overlaps with whale communication.', NULL, 'continuous', 'Paragraph 4 states that commercial ships and seismic airguns ''generate continuous low-frequency noise''.', 'medium', 'ml-r-05-p5', 'Listening to the Deep Ocean', NULL),
('f1100000-0000-4000-8000-0000000000ad'::uuid, 'multilevel', 'reading', 5, 'gap_fill', 'Light penetrates only a few hundred meters beneath the sunlit ocean surface, leaving the vast abyssal plains and deep trenches in perpetual darkness. In this sunless realm, sound—not sight—is the primary medium of communication, spatial navigation, and daily survival. Because cold seawater is far denser than air, acoustic waves travel roughly four times faster underwater, carrying the low-frequency calls of migrating baleen whales across entire ocean basins with remarkable clarity.

Oceanographers discovered during the twentieth century that a specific depth layer, known as the SOFAR channel, acts like a natural waveguide for underwater sound. Bounded by warmer, less dense surface waters above and crushing high-pressure abyssal depths below, sound waves entering this temperate zone bend back toward the center rather than scattering upward or downward against the seabed. As a result, a single acoustic pulse can travel thousands of kilometers across an ocean basin with remarkably little energy loss, a phenomenon first used to locate downed aircraft and later adapted for biological monitoring.

Marine life evolved over millions of years to exploit this intricate acoustic landscape. Humpback and blue whales sing complex, regionally distinct patterns to locate mates across vast distances; dolphins emit rapid, high-frequency clicks for echolocation to map prey in murky coastal water; and even tiny snapping shrimp produce crackling choruses that guide drifting larval fish back toward healthy coral reefs. Every thriving marine habitat possesses a recognizable acoustic signature that reflects the richness of its inhabitants.

In recent decades, however, human industrial activity has dramatically transformed the ocean''s soundscape. Commercial cargo ships, seismic airguns used in offshore oil and gas exploration, coastal pile-driving for wind farms, and naval sonar exercises generate continuous low-frequency noise that overlaps directly with the frequencies used by large whales. Researchers call this interference "acoustic masking": just as a loud crowd makes it difficult to hear a friend across a busy cafe, shipping noise shrinks the distance over which whales can detect one another''s calls, sometimes reducing their communication range by more than eighty percent. Chronic noise can also force migrating pods to detour around vital feeding grounds.

To monitor these changes, scientists deploy networks of underwater microphones called hydrophones anchored to the seabed or towed behind quiet research vessels. Recordings collected during brief slowdowns in maritime traffic—such as port strikes or voluntary speed-reduction trials—have revealed that stress-hormone levels in whale populations drop noticeably when ambient noise falls. Armed with this empirical evidence, naval engineers are now designing quieter propeller blades that minimize bubble collapse, while international maritime authorities are encouraging shipping companies to reduce cruising speeds near sensitive breeding grounds and coastal sanctuaries. Together, these practical measures demonstrate that modern acoustic engineering and thoughtful ocean regulation can help restore quiet to the deep ocean.', NULL, '4. Scientists anchor underwater microphones known as ________ to the ocean floor to record soundscapes.', NULL, 'hydrophones', 'Paragraph 5 states: ''scientists deploy networks of underwater microphones called hydrophones anchored to the seabed.''', 'easy', 'ml-r-05-p5', 'Listening to the Deep Ocean', NULL),
('f1100000-0000-4000-8000-0000000000ae'::uuid, 'multilevel', 'reading', 5, 'mcq', 'Light penetrates only a few hundred meters beneath the sunlit ocean surface, leaving the vast abyssal plains and deep trenches in perpetual darkness. In this sunless realm, sound—not sight—is the primary medium of communication, spatial navigation, and daily survival. Because cold seawater is far denser than air, acoustic waves travel roughly four times faster underwater, carrying the low-frequency calls of migrating baleen whales across entire ocean basins with remarkable clarity.

Oceanographers discovered during the twentieth century that a specific depth layer, known as the SOFAR channel, acts like a natural waveguide for underwater sound. Bounded by warmer, less dense surface waters above and crushing high-pressure abyssal depths below, sound waves entering this temperate zone bend back toward the center rather than scattering upward or downward against the seabed. As a result, a single acoustic pulse can travel thousands of kilometers across an ocean basin with remarkably little energy loss, a phenomenon first used to locate downed aircraft and later adapted for biological monitoring.

Marine life evolved over millions of years to exploit this intricate acoustic landscape. Humpback and blue whales sing complex, regionally distinct patterns to locate mates across vast distances; dolphins emit rapid, high-frequency clicks for echolocation to map prey in murky coastal water; and even tiny snapping shrimp produce crackling choruses that guide drifting larval fish back toward healthy coral reefs. Every thriving marine habitat possesses a recognizable acoustic signature that reflects the richness of its inhabitants.

In recent decades, however, human industrial activity has dramatically transformed the ocean''s soundscape. Commercial cargo ships, seismic airguns used in offshore oil and gas exploration, coastal pile-driving for wind farms, and naval sonar exercises generate continuous low-frequency noise that overlaps directly with the frequencies used by large whales. Researchers call this interference "acoustic masking": just as a loud crowd makes it difficult to hear a friend across a busy cafe, shipping noise shrinks the distance over which whales can detect one another''s calls, sometimes reducing their communication range by more than eighty percent. Chronic noise can also force migrating pods to detour around vital feeding grounds.

To monitor these changes, scientists deploy networks of underwater microphones called hydrophones anchored to the seabed or towed behind quiet research vessels. Recordings collected during brief slowdowns in maritime traffic—such as port strikes or voluntary speed-reduction trials—have revealed that stress-hormone levels in whale populations drop noticeably when ambient noise falls. Armed with this empirical evidence, naval engineers are now designing quieter propeller blades that minimize bubble collapse, while international maritime authorities are encouraging shipping companies to reduce cruising speeds near sensitive breeding grounds and coastal sanctuaries. Together, these practical measures demonstrate that modern acoustic engineering and thoughtful ocean regulation can help restore quiet to the deep ocean.', NULL, '5. Why does the author compare shipping noise to a loud crowd in a cafe?', '["A. To illustrate how background noise reduces the range of whale communication","B. To show that whales prefer gathering in busy coastal ports","C. To argue that dolphins are unaffected by commercial vessels","D. To explain why snapping shrimp are louder than cargo ships"]'::jsonb, 'A. To illustrate how background noise reduces the range of whale communication', 'The cafe analogy explains ''acoustic masking''—how background shipping noise shrinks the distance over which whales can hear each other.', 'medium', 'ml-r-05-p5', 'Listening to the Deep Ocean', NULL),
('f1100000-0000-4000-8000-0000000000af'::uuid, 'multilevel', 'reading', 5, 'mcq', 'Light penetrates only a few hundred meters beneath the sunlit ocean surface, leaving the vast abyssal plains and deep trenches in perpetual darkness. In this sunless realm, sound—not sight—is the primary medium of communication, spatial navigation, and daily survival. Because cold seawater is far denser than air, acoustic waves travel roughly four times faster underwater, carrying the low-frequency calls of migrating baleen whales across entire ocean basins with remarkable clarity.

Oceanographers discovered during the twentieth century that a specific depth layer, known as the SOFAR channel, acts like a natural waveguide for underwater sound. Bounded by warmer, less dense surface waters above and crushing high-pressure abyssal depths below, sound waves entering this temperate zone bend back toward the center rather than scattering upward or downward against the seabed. As a result, a single acoustic pulse can travel thousands of kilometers across an ocean basin with remarkably little energy loss, a phenomenon first used to locate downed aircraft and later adapted for biological monitoring.

Marine life evolved over millions of years to exploit this intricate acoustic landscape. Humpback and blue whales sing complex, regionally distinct patterns to locate mates across vast distances; dolphins emit rapid, high-frequency clicks for echolocation to map prey in murky coastal water; and even tiny snapping shrimp produce crackling choruses that guide drifting larval fish back toward healthy coral reefs. Every thriving marine habitat possesses a recognizable acoustic signature that reflects the richness of its inhabitants.

In recent decades, however, human industrial activity has dramatically transformed the ocean''s soundscape. Commercial cargo ships, seismic airguns used in offshore oil and gas exploration, coastal pile-driving for wind farms, and naval sonar exercises generate continuous low-frequency noise that overlaps directly with the frequencies used by large whales. Researchers call this interference "acoustic masking": just as a loud crowd makes it difficult to hear a friend across a busy cafe, shipping noise shrinks the distance over which whales can detect one another''s calls, sometimes reducing their communication range by more than eighty percent. Chronic noise can also force migrating pods to detour around vital feeding grounds.

To monitor these changes, scientists deploy networks of underwater microphones called hydrophones anchored to the seabed or towed behind quiet research vessels. Recordings collected during brief slowdowns in maritime traffic—such as port strikes or voluntary speed-reduction trials—have revealed that stress-hormone levels in whale populations drop noticeably when ambient noise falls. Armed with this empirical evidence, naval engineers are now designing quieter propeller blades that minimize bubble collapse, while international maritime authorities are encouraging shipping companies to reduce cruising speeds near sensitive breeding grounds and coastal sanctuaries. Together, these practical measures demonstrate that modern acoustic engineering and thoughtful ocean regulation can help restore quiet to the deep ocean.', NULL, '6. What did recordings during maritime traffic slowdowns demonstrate?', '["A. Whales stopped singing completely when ships left the area","B. Lower ambient noise was linked to reduced stress hormones in whales","C. Hydrophones cannot function properly without passing cargo vessels","D. Slower ship speeds permanently damage propeller blades"]'::jsonb, 'B. Lower ambient noise was linked to reduced stress hormones in whales', 'Paragraph 5 states that during traffic slowdowns, ''stress-hormone levels in whale populations drop noticeably when ambient noise falls.''', 'medium', 'ml-r-05-p5', 'Listening to the Deep Ocean', NULL)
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
