-- Phase 7: 100% Original, Exam-Authentic IELTS Academic & Uzbekistan Multilevel (CEFR) Seed Data
-- Idempotent: deterministic UUIDs with ON CONFLICT (id) DO NOTHING.
-- Counts:
--   IELTS:      30 Reading + 20 Listening + 6 Writing + 6 Speaking + 1 Mock + 4 Lessons
--   Multilevel: 30 Reading + 20 Listening + 6 Writing + 6 Speaking + 1 Mock + 4 Lessons

-- ============================================================================
-- 1. IELTS ACADEMIC READING (30 Questions across Passages 1, 2, 3)
-- ============================================================================
INSERT INTO public.exam_questions (id, exam_type, skill, part_number, question_type, passage_or_transcript, question_text, options_json, correct_answer, explanation, difficulty)
VALUES
-- Passage 1 (Part 1, 10 Qs): Urban Vertical Farming & Hydroponic Transitions
('a1000000-0000-4000-8000-000000000001','ielts','reading',1,'tfng',
$$Vertical agriculture has shifted over the past decade from speculative architectural sketches to commercial facilities supplying metropolitan supermarkets. By stacking nutrient-film hydroponic trays inside climate-controlled warehouses, operators reduce freshwater consumption by up to 92 percent compared with open-field lettuce cultivation. Yet electricity demand remains a stubborn bottleneck: artificial light-emitting diodes (LEDs) and continuous HVAC dehumidification often render indoor root vegetables and cereal crops economically unviable. Consequently, most profitable vertical farms still focus on fast-maturing leafy greens, culinary herbs, and microgreens that command high retail margins per kilogram.$$,
'Vertical farms use roughly 92 percent less freshwater than conventional open-field lettuce farms.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'A',
'The passage explicitly states that operators reduce freshwater consumption by up to 92 percent compared with open-field lettuce cultivation.','easy'),

('a1000000-0000-4000-8000-000000000002','ielts','reading',1,'tfng',
$$Vertical agriculture has shifted over the past decade from speculative architectural sketches to commercial facilities supplying metropolitan supermarkets. By stacking nutrient-film hydroponic trays inside climate-controlled warehouses, operators reduce freshwater consumption by up to 92 percent compared with open-field lettuce cultivation. Yet electricity demand remains a stubborn bottleneck: artificial light-emitting diodes (LEDs) and continuous HVAC dehumidification often render indoor root vegetables and cereal crops economically unviable. Consequently, most profitable vertical farms still focus on fast-maturing leafy greens, culinary herbs, and microgreens that command high retail margins per kilogram.$$,
'Indoor warehouse facilities currently produce wheat and rice more cheaply than traditional farms.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'B',
'The text notes that LEDs and HVAC dehumidification often render indoor root vegetables and cereal crops economically unviable, contradicting the claim.','easy'),

('a1000000-0000-4000-8000-000000000003','ielts','reading',1,'tfng',
$$Vertical agriculture has shifted over the past decade from speculative architectural sketches to commercial facilities supplying metropolitan supermarkets. By stacking nutrient-film hydroponic trays inside climate-controlled warehouses, operators reduce freshwater consumption by up to 92 percent compared with open-field lettuce cultivation. Yet electricity demand remains a stubborn bottleneck: artificial light-emitting diodes (LEDs) and continuous HVAC dehumidification often render indoor root vegetables and cereal crops economically unviable. Consequently, most profitable vertical farms still focus on fast-maturing leafy greens, culinary herbs, and microgreens that command high retail margins per kilogram.$$,
'Most supermarkets prefer vertical-farm herbs exclusively because of their longer shelf life.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'C',
'The passage mentions high retail margins per kilogram for leafy greens and herbs, but says nothing about shelf life driving supermarket preference.','medium'),

('a1000000-0000-4000-8000-000000000004','ielts','reading',1,'mcq',
$$Vertical agriculture has shifted over the past decade from speculative architectural sketches to commercial facilities supplying metropolitan supermarkets. By stacking nutrient-film hydroponic trays inside climate-controlled warehouses, operators reduce freshwater consumption by up to 92 percent compared with open-field lettuce cultivation. Yet electricity demand remains a stubborn bottleneck: artificial light-emitting diodes (LEDs) and continuous HVAC dehumidification often render indoor root vegetables and cereal crops economically unviable. Consequently, most profitable vertical farms still focus on fast-maturing leafy greens, culinary herbs, and microgreens that command high retail margins per kilogram.$$,
'What is identified as the primary financial obstacle preventing vertical farms from growing staple grains?',
'{"A":"High urban warehouse property taxes","B":"Continuous electricity demand for lighting and climate control","C":"Shortage of trained hydroponic technicians","D":"Consumer reluctance toward hydroponic produce"}'::jsonb,'B',
'The passage directly identifies electricity demand from artificial LEDs and HVAC dehumidification as the bottleneck making cereal crops unviable.','easy'),

('a1000000-0000-4000-8000-000000000005','ielts','reading',1,'gap_fill',
$$Vertical agriculture has shifted over the past decade from speculative architectural sketches to commercial facilities supplying metropolitan supermarkets. By stacking nutrient-film hydroponic trays inside climate-controlled warehouses, operators reduce freshwater consumption by up to 92 percent compared with open-field lettuce cultivation.$$,
'Complete with ONE WORD from the text: Hydroponic trays are stacked inside climate-controlled ______.',
NULL,'warehouses',
'The text reads: "inside climate-controlled warehouses".','easy'),

('a1000000-0000-4000-8000-000000000006','ielts','reading',1,'mcq',
$$Agronomist Helena Cho argues that pairing vertical farms with municipal district-heating loops could transform their cost structure. Waste thermal energy captured from nearby data centers can warm germination chambers in winter, while excess oxygen generated inside closed greenhouses can be vented into adjacent commercial offices. However, municipal zoning codes in many cities still classify hydroponic warehouses as heavy industrial plants rather than agricultural zones, delaying permits by up to eighteen months.$$,
'According to Helena Cho, how can vertical farms reduce winter operating expenses?',
'{"A":"By relocating outside metropolitan boundaries","B":"By utilizing waste heat from nearby data centers","C":"By eliminating germination chambers entirely","D":"By switching to solar-only greenhouses"}'::jsonb,'B',
'Cho suggests capturing waste thermal energy from nearby data centers to warm germination chambers during winter.','medium'),

('a1000000-0000-4000-8000-000000000007','ielts','reading',1,'tfng',
$$Agronomist Helena Cho argues that pairing vertical farms with municipal district-heating loops could transform their cost structure. Waste thermal energy captured from nearby data centers can warm germination chambers in winter, while excess oxygen generated inside closed greenhouses can be vented into adjacent commercial offices. However, municipal zoning codes in many cities still classify hydroponic warehouses as heavy industrial plants rather than agricultural zones, delaying permits by up to eighteen months.$$,
'Current city zoning regulations often treat indoor hydroponic facilities the same way as heavy factories.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'A',
'The passage states municipal zoning codes still classify hydroponic warehouses as heavy industrial plants.','easy'),

('a1000000-0000-4000-8000-000000000008','ielts','reading',1,'gap_fill',
$$However, municipal zoning codes in many cities still classify hydroponic warehouses as heavy industrial plants rather than agricultural zones, delaying permits by up to eighteen months.$$,
'Complete with ONE WORD: Misclassification under zoning codes can delay building ______ by up to 18 months.',
NULL,'permits',
'The final clause states: "delaying permits by up to eighteen months".','easy'),

('a1000000-0000-4000-8000-000000000009','ielts','reading',1,'matching',
$$Field trials conducted in Singapore and Rotterdam reveal contrasting strengths between hybrid sunlight greenhouses and fully enclosed LED towers. Hybrid rooftop greenhouses cut lighting electricity bills by 47 percent during summer months, whereas enclosed towers maintain identical harvest weights year-round regardless of cloud cover or winter frost.$$,
'Which benefit applies specifically to fully enclosed LED towers in the Rotterdam and Singapore trials?',
'{"A":"47 percent summer electricity reduction","B":"Consistent harvest weights regardless of weather","C":"Zero HVAC dehumidification cost","D":"Lower rooftop structural reinforcement"}'::jsonb,'B',
'Enclosed towers maintain identical harvest weights year-round regardless of cloud cover or winter frost.','medium'),

('a1000000-0000-4000-8000-000000000010','ielts','reading',1,'mcq',
$$Field trials conducted in Singapore and Rotterdam reveal contrasting strengths between hybrid sunlight greenhouses and fully enclosed LED towers. Hybrid rooftop greenhouses cut lighting electricity bills by 47 percent during summer months, whereas enclosed towers maintain identical harvest weights year-round regardless of cloud cover or winter frost.$$,
'What is the main contrast highlighted in this paragraph?',
'{"A":"Labor costs in Singapore versus Rotterdam","B":"Seasonal energy savings versus year-round yield stability","C":"Organic certification standards in Europe and Asia","D":"Water recycling efficiency in rooftop versus basement farms"}'::jsonb,'B',
'Hybrid greenhouses save lighting electricity in summer, while enclosed towers deliver stable year-round yields regardless of weather.','medium'),

-- Passage 2 (Part 2, 10 Qs): Acoustic Ecology & Whale Communication
('a1000000-0000-4000-8000-000000000011','ielts','reading',2,'mcq',
$$Low-frequency sound travels roughly four times faster in seawater than in air, allowing baleen whales to coordinate migrations across entire ocean basins. Over the past sixty years, however, commercial container shipping has doubled background ambient noise along major Pacific corridors every decade. Marine acoustician Dr. Tariq Mansour found that blue whales responded to passing cargo vessels not merely by calling louder—known as the Lombard effect—but by shifting calls into narrow quiet intervals between propeller wakes.$$,
'What behavioral adaptation did Dr. Mansour observe in blue whales exposed to cargo ship noise?',
'{"A":"Abandoning Pacific migration corridors altogether","B":"Timing their vocalizations to fit quiet gaps between ships","C":"Lower-frequency clicks replacing traditional songs","D":"Diving deeper to avoid surface shipping lanes"}'::jsonb,'B',
'Mansour observed whales shifting calls into narrow quiet intervals between propeller wakes, in addition to calling louder.','medium'),

('a1000000-0000-4000-8000-000000000012','ielts','reading',2,'tfng',
$$Low-frequency sound travels roughly four times faster in seawater than in air, allowing baleen whales to coordinate migrations across entire ocean basins. Over the past sixty years, however, commercial container shipping has doubled background ambient noise along major Pacific corridors every decade. Marine acoustician Dr. Tariq Mansour found that blue whales responded to passing cargo vessels not merely by calling louder—known as the Lombard effect—but by shifting calls into narrow quiet intervals between propeller wakes.$$,
'Sound waves move more slowly through ocean water than through the atmosphere.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'B',
'The opening sentence states sound travels roughly four times faster in seawater than in air.','easy'),

('a1000000-0000-4000-8000-000000000013','ielts','reading',2,'gap_fill',
$$Marine acoustician Dr. Tariq Mansour found that blue whales responded to passing cargo vessels not merely by calling louder—known as the Lombard effect—but by shifting calls into narrow quiet intervals between propeller wakes.$$,
'Complete with ONE WORD: Calling louder in response to background noise is referred to as the ______ effect.',
NULL,'Lombard',
'The passage defines calling louder as "the Lombard effect".','medium'),

('a1000000-0000-4000-8000-000000000014','ielts','reading',2,'matching',
$$To mitigate acoustic masking without disrupting maritime trade, maritime engineers tested three interventions off Vancouver Island: (1) reducing vessel cruising speed by 11 percent, (2) installing curved composite propeller blades that suppress cavitation bubbles, and (3) rerouting tankers 15 nautical miles seaward of feeding banks. Speed reduction achieved an immediate 48 percent drop in underwater sound intensity and simultaneously cut bunker fuel usage.$$,
'Which intervention produced both acoustic relief and fuel savings without hardware retrofits?',
'{"A":"Installing curved composite propeller blades","B":"Slowing vessel cruising speed by 11 percent","C":"Rerouting tankers 15 nautical miles seaward","D":"Banning nighttime port departures"}'::jsonb,'B',
'Reducing cruising speed by 11 percent immediately dropped sound intensity by 48 percent and cut bunker fuel usage.','medium'),

('a1000000-0000-4000-8000-000000000015','ielts','reading',2,'tfng',
$$To mitigate acoustic masking without disrupting maritime trade, maritime engineers tested three interventions off Vancouver Island: (1) reducing vessel cruising speed by 11 percent, (2) installing curved composite propeller blades that suppress cavitation bubbles, and (3) rerouting tankers 15 nautical miles seaward of feeding banks.$$,
'Curved composite propeller blades are more expensive to manufacture than steel blades.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'C',
'Manufacturing cost of composite versus steel blades is never mentioned in the excerpt.','medium'),

('a1000000-0000-4000-8000-000000000016','ielts','reading',2,'mcq',
$$A surprising secondary finding emerged when hydrophones remained deployed during a temporary port strike in 2023. Within 48 hours of reduced vessel traffic, juvenile humpback whales resumed complex social chirps normally heard only in sheltered breeding lagoons. Stress hormone metabolites measured in blubber biopsies dropped by 29 percent over the two-week lull, suggesting chronic shipping noise imposes physiological strain beyond simple communication interference.$$,
'What did researchers conclude from the 2023 port strike hydrophone and biopsy data?',
'{"A":"Juvenile whales permanently forgot breeding songs","B":"Shipping noise causes measurable physiological stress in addition to masking calls","C":"Blubber hormone levels increase when shipping stops","D":"Hydrophones malfunctioned in sheltered lagoons"}'::jsonb,'B',
'Lower stress hormone metabolites during the quiet period indicated chronic shipping noise imposes physiological strain beyond communication masking.','hard'),

('a1000000-0000-4000-8000-000000000017','ielts','reading',2,'gap_fill',
$$Stress hormone metabolites measured in blubber biopsies dropped by 29 percent over the two-week lull, suggesting chronic shipping noise imposes physiological strain beyond simple communication interference.$$,
'Complete with ONE WORD: Stress hormone levels were measured using tissue samples called blubber ______.',
NULL,'biopsies',
'The text explicitly states "blubber biopsies".','medium'),

('a1000000-0000-4000-8000-000000000018','ielts','reading',2,'mcq',
$$Acoustic masking affects invertebrates as well as cetaceans. Laboratory tanks exposed to recorded ferry engines showed hermit crabs taking nearly twice as long to inspect and occupy superior empty shells, leaving them vulnerable to shorebird predation during high-tide transitions.$$,
'Why did recorded ferry noise increase hermit crabs'' vulnerability to predators?',
'{"A":"It damaged their auditory organs permanently","B":"It delayed their selection and entry into protective shells","C":"It attracted shorebirds directly toward the tanks","D":"It prevented tides from rising normally"}'::jsonb,'B',
'Hermit crabs exposed to noise took nearly twice as long to inspect and occupy protective shells.','medium'),

('a1000000-0000-4000-8000-000000000019','ielts','reading',2,'tfng',
$$Acoustic masking affects invertebrates as well as cetaceans. Laboratory tanks exposed to recorded ferry engines showed hermit crabs taking nearly twice as long to inspect and occupy superior empty shells, leaving them vulnerable to shorebird predation during high-tide transitions.$$,
'Anthropogenic ocean noise impacts only large marine mammals.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'B',
'The passage explicitly proves invertebrates such as hermit crabs are also impaired by noise.','easy'),

('a1000000-0000-4000-8000-000000000020','ielts','reading',2,'matching',
$$Policy analysts recommend binding international standards through the International Maritime Organization (IMO). Because voluntary quiet-ship guidelines achieved under 18 percent fleet compliance in northern waters, economists advocate port-fee discounts tied to verified decibel ratings so shipowners recoup retrofit capital within four years.$$,
'Which mechanism do economists propose to raise fleet compliance above 18 percent?',
'{"A":"Voluntary pledges without financial incentives","B":"Port-fee discounts linked to certified underwater noise ratings","C":"Outright bans on all container vessels","D":"Subsidies exclusively for hermit crab hatcheries"}'::jsonb,'B',
'Economists advocate port-fee discounts tied to verified decibel ratings.','medium'),

-- Passage 3 (Part 3, 10 Qs): History of Cartography & Non-Linear Projection
('a1000000-0000-4000-8000-000000000021','ielts','reading',3,'mcq',
$$Every flat map of a spherical planet must compromise among shape, area, distance, and direction. Gerardus Mercator's 1569 cylindrical projection preserved local compass bearings—an indispensable gift to open-ocean navigators—at the severe price of inflating polar landmasses. Under Mercator, Greenland appears comparable in size to Africa, even though Africa's actual surface area exceeds Greenland's by roughly fourteenfold.$$,
'Why did sixteenth-century sailors value Mercator''s 1569 projection despite its size distortions?',
'{"A":"It depicted Africa fourteen times larger than Greenland","B":"It preserved accurate compass bearings for navigation","C":"It eliminated all polar projection curves","D":"It required cheaper parchment to print"}'::jsonb,'B',
'The passage notes Mercator preserved local compass bearings, making it indispensable to open-ocean navigators.','easy'),

('a1000000-0000-4000-8000-000000000022','ielts','reading',3,'tfng',
$$Every flat map of a spherical planet must compromise among shape, area, distance, and direction. Gerardus Mercator's 1569 cylindrical projection preserved local compass bearings—an indispensable gift to open-ocean navigators—at the severe price of inflating polar landmasses. Under Mercator, Greenland appears comparable in size to Africa, even though Africa's actual surface area exceeds Greenland's by roughly fourteenfold.$$,
'In reality, Africa covers approximately fourteen times as much surface area as Greenland.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'A',
'The text states Africa''s actual surface area exceeds Greenland''s by roughly fourteenfold.','easy'),

('a1000000-0000-4000-8000-000000000023','ielts','reading',3,'mcq',
$$In 1973, historian Arno Peters popularized an equal-area cylindrical map designed to restore proportional parity to equatorial nations. Critics within academic geography objected that Peters had merely revived an 1855 projection by James Gall and introduced awkward vertical stretching along the tropics. Nevertheless, the resulting controversy catalyzed broader public literacy about how geometric choices encode subtle geopolitical assumptions.$$,
'What criticism did academic geographers level against Arno Peters''s 1973 map?',
'{"A":"It exaggerated polar regions more than Mercator","B":"It lacked originality and visually stretched tropical regions","C":"It distorted ocean currents in the Southern Hemisphere","D":"It omitted national borders altogether"}'::jsonb,'B',
'Critics objected that Peters had revived James Gall''s 1855 projection and introduced awkward vertical stretching along the tropics.','hard'),

('a1000000-0000-4000-8000-000000000024','ielts','reading',3,'gap_fill',
$$Nevertheless, the resulting controversy catalyzed broader public literacy about how geometric choices encode subtle geopolitical assumptions.$$,
'Complete with ONE WORD: The debate over the Peters projection increased public ______ regarding map geometry.',
NULL,'literacy',
'The sentence states it "catalyzed broader public literacy".','hard'),

('a1000000-0000-4000-8000-000000000025','ielts','reading',3,'tfng',
$$Modern digital mapping engines appear to bypass static compromises by letting users zoom seamlessly across scales. Yet web tile platforms such as early Web Mercator still default to conformal cylindrical math at global zoom levels, meaning automated climate heatmaps can inadvertently visually overemphasize Arctic temperature anomalies relative to tropical deforestation zones unless equal-area grids are explicitly enforced.$$,
'Web Mercator displays global climate heatmaps with zero visual distortion at high latitudes.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'B',
'The text explains Web Mercator still defaults to conformal cylindrical math at global zoom levels and visually overemphasizes Arctic areas.','hard'),

('a1000000-0000-4000-8000-000000000026','ielts','reading',3,'mcq',
$$To counter this bias in scientific communication, cartographers J. Gott, D. Goldberg, and R. Vanderbei introduced a double-sided circular disk projection in 2021. Printing the Northern and Southern Hemispheres on opposite faces of a physical vinyl-record-like circle achieves the lowest composite distortion score ever recorded across distance, area, and isotropy metrics—though it cannot be viewed as a single flat wall poster without flipping.$$,
'What is the main practical trade-off of the 2021 double-sided disk projection?',
'{"A":"It produces the highest area error of any modern map","B":"Both hemispheres cannot be viewed simultaneously on one flat poster","C":"It omits polar coastlines completely","D":"It can only be rendered in Web Mercator browsers"}'::jsonb,'B',
'Because the two hemispheres sit on opposite sides, it cannot be viewed as a single flat wall poster without flipping.','hard'),

('a1000000-0000-4000-8000-000000000027','ielts','reading',3,'matching',
$$Cognitive psychologist Dr. Maya Lin tested 400 university students using either Equal Earth or standard Mercator wall maps over a semester. Students exposed exclusively to Mercator overestimated European land area by 38 percent on average, whereas the Equal Earth cohort estimated continental ratios within 9 percent of true values.$$,
'Which research outcome corresponds to the Equal Earth cohort in Dr. Lin''s experiment?',
'{"A":"Overestimated Europe by 38 percent","B":"Estimated continental ratios within 9 percent of actual sizes","C":"Preferred double-sided circular disks","D":"Memorized compass bearings faster"}'::jsonb,'B',
'The Equal Earth group estimated continental ratios within 9 percent of true values.','medium'),

('a1000000-0000-4000-8000-000000000028','ielts','reading',3,'gap_fill',
$$Cartographic historians also warn against viewing indigenous stick charts from the Marshall Islands as primitive curiosities. Woven from coconut-frond ribs and cowrie shells, these tactile instruments mapped ocean swell refraction patterns around atolls rather than static coastlines, allowing skilled navigators to read wave interference by feel inside a canoe hull at night.$$,
'Complete with ONE WORD: Marshall Islands stick charts were built to represent ocean swell ______ patterns.',
NULL,'refraction',
'The passage states: "mapped ocean swell refraction patterns around atolls".','hard'),

('a1000000-0000-4000-8000-000000000029','ielts','reading',3,'tfng',
$$Woven from coconut-frond ribs and cowrie shells, these tactile instruments mapped ocean swell refraction patterns around atolls rather than static coastlines, allowing skilled navigators to read wave interference by feel inside a canoe hull at night.$$,
'Marshallese navigators relied exclusively on visual inspection of stick charts under starlight.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'B',
'The passage states navigators read wave interference "by feel inside a canoe hull at night", not exclusively visually.','medium'),

('a1000000-0000-4000-8000-000000000030','ielts','reading',3,'mcq',
$$Taken together, these historical and contemporary developments demonstrate that mapmaking is never a neutral mirror of terrain. Instead, every projection embodies a deliberate choice about which spatial relationships matter most for the traveler, scientist, or citizen consulting it.$$,
'Which statement best summarizes the author''s central conclusion across Passage 3?',
'{"A":"Modern computers have rendered traditional projections obsolete","B":"Every map reflects purposeful mathematical priorities rather than pure neutrality","C":"Equal-area projections should replace all maritime navigation charts","D":"Stick charts were mathematically superior to European projections"}'::jsonb,'B',
'The concluding paragraph states mapmaking is never a neutral mirror and every projection embodies a deliberate choice about spatial priorities.','medium'),

-- ============================================================================
-- 2. IELTS LISTENING (20 Questions across Parts 1-4 with TTS transcripts)
-- ============================================================================
('a1000000-0000-4000-8000-000000000031','ielts','listening',1,'gap_fill',
$$Receptionist: Good morning, Greenfield Sports & Aquatics Centre. How can I help you?
Caller: Hi, I'd like to sign up for the evening lap-swimming membership starting next Monday.
Receptionist: Certainly. Our standard off-peak pass is 38 pounds, while the full evening lane pass is 54 pounds per month. Which option would you prefer?
Caller: Let's go with the evening lane pass, please. My surname is Kovalev—that's K-O-V-A-L-E-V—and my postcode is SW4 9TR.$$,
'Complete with ONE WORD: What is the caller''s surname?',
NULL,'Kovalev',
'The caller spells his surname as K-O-V-A-L-E-V.','easy'),

('a1000000-0000-4000-8000-000000000032','ielts','listening',1,'mcq',
$$Receptionist: Our standard off-peak pass is 38 pounds, while the full evening lane pass is 54 pounds per month. Wait—since you work at the nearby hospital, you qualify for our 10 percent medical staff discount, bringing the 54-pound pass down to 48 pounds 60 pence.
Caller: Oh, brilliant, I'll bring my ID badge on Monday.$$,
'How much will the caller pay per month for the evening lane pass after the discount?',
'{"A":"£38.00","B":"£48.60","C":"£54.00","D":"£45.00"}'::jsonb,'B',
'With the 10% medical staff discount, £54 drops to £48.60 per month.','easy'),

('a1000000-0000-4000-8000-000000000033','ielts','listening',1,'gap_fill',
$$Receptionist: Please remember our locker room locks require a one-pound coin or a reusable token, and pool induction starts promptly at 6:15 PM in the main lobby beside the cafe. Don't forget a silicone swim cap—towels are available for hire at reception.$$,
'Complete with ONE WORD: Pool induction takes place beside the ______ in the main lobby.',
NULL,'cafe',
'The receptionist specifies: "in the main lobby beside the cafe".','easy'),

('a1000000-0000-4000-8000-000000000034','ielts','listening',1,'mcq',
$$Caller: Is bicycle parking available outside?
Receptionist: Yes, we recently moved the bike racks from the front steps into the covered courtyard behind the tennis courts because of the resurfacing work on Oak Street.$$,
'Where are the bicycle racks currently located?',
'{"A":"On the front steps","B":"Inside the covered courtyard behind the tennis courts","C":"Along Oak Street","D":"Next to the swimming pool deck"}'::jsonb,'B',
'The bike racks were moved into the covered courtyard behind the tennis courts.','easy'),

('a1000000-0000-4000-8000-000000000035','ielts','listening',1,'gap_fill',
$$Receptionist: Your membership card will be ready on Tuesday, and if you need to pause your plan while traveling, simply submit a notice at least seven days before the billing date.$$,
'Complete with ONE WORD: Members must give seven days'' ______ before the billing date to pause.',
NULL,'notice',
'The receptionist instructs: "submit a notice at least seven days before the billing date".','easy'),

('a1000000-0000-4000-8000-000000000036','ielts','listening',2,'mcq',
$$Museum Guide: Welcome everyone to the Maritime Heritage Dockyard. Before we board the restored 1904 steam tugboat, please note a brief schedule change. The rope-making workshop scheduled for 11:00 has moved from the East Shed to the North Boiler Hall, while the navigation instruments talk remains in Gallery Two.$$,
'Where will the 11:00 rope-making workshop take place today?',
'{"A":"The East Shed","B":"Gallery Two","C":"The North Boiler Hall","D":"On board the steam tugboat"}'::jsonb,'C',
'The guide announces it moved from the East Shed to the North Boiler Hall.','medium'),

('a1000000-0000-4000-8000-000000000037','ielts','listening',2,'mcq',
$$Museum Guide: Notice the brass chronometers displayed in Gallery Two. Prior to the 1760s, determining longitude accurately at sea was nearly impossible because pendulum clocks lost time on pitching wooden decks. John Harrison's marine timekeeper solved this by using temperature-compensated balance springs instead of a pendulum.$$,
'Why did traditional pendulum clocks fail aboard ships?',
'{"A":"Salt air corroded brass gears within days","B":"Ship motion disrupted the pendulum''s swing","C":"Cabin temperatures stayed too low","D":"Sailors lacked keys to wind them"}'::jsonb,'B',
'Pendulum clocks lost time on pitching wooden decks due to the motion of the sea.','medium'),

('a1000000-0000-4000-8000-000000000038','ielts','listening',2,'gap_fill',
$$Museum Guide: All visitors carrying heavy backpacks are kindly asked to leave them at the cloakroom opposite the ticket desk. Flash photography is permitted outdoors on the pier, but strictly prohibited inside the archive room to protect fragile parchment logs.$$,
'Complete with ONE WORD: Flash photography is forbidden inside the ______ room.',
NULL,'archive',
'The guide explains flash photography is prohibited inside the archive room.','easy'),

('a1000000-0000-4000-8000-000000000039','ielts','listening',2,'matching',
$$Museum Guide: Let me highlight three volunteers you can speak with this afternoon: Miriam oversees our youth model-boat club, David coordinates oral history recordings with retired dockworkers, and Priya manages the digital ship-registry database.$$,
'Which museum initiative does David coordinate?',
'{"A":"Youth model-boat club","B":"Oral history recordings with retired dockworkers","C":"Digital ship-registry database","D":"Restoring the 1904 steam engine"}'::jsonb,'B',
'David coordinates oral history recordings with retired dockworkers.','medium'),

('a1000000-0000-4000-8000-000000000040','ielts','listening',2,'mcq',
$$Museum Guide: Finally, the ferry shuttle back to the city pier departs every twenty minutes until 5:30 PM, after which a coastal bus service operates from Gate B.$$,
'How should visitors return to the city center after 5:30 PM?',
'{"A":"By the 6:00 PM ferry shuttle","B":"By coastal bus from Gate B","C":"By water taxi at the East Shed","D":"On foot along the pier"}'::jsonb,'B',
'After 5:30 PM, the ferry stops and a coastal bus operates from Gate B.','medium'),

('a1000000-0000-4000-8000-000000000041','ielts','listening',3,'mcq',
$$Tutor: So Maya and Liam, let's review your draft research proposal on urban heat-island mitigation.
Maya: Initially we wanted to test white reflective roof paint across twenty schools, but the city facilities office couldn't grant roof access before October.
Liam: So we narrowed the field component to measuring surface temperatures across six shaded bus shelters versus six unshaded concrete stops using handheld infrared thermometers.$$,
'Why did Maya and Liam abandon their original plan to test school roofs?',
'{"A":"Reflective paint proved too expensive","B":"Infrared thermometers could not measure roof tiles","C":"They could not obtain roof access in time","D":"Their tutor rejected the sample size"}'::jsonb,'C',
'Maya notes the city facilities office could not grant roof access before October.','medium'),

('a1000000-0000-4000-8000-000000000042','ielts','listening',3,'mcq',
$$Tutor: Good pivot. Have you calibrated the handheld sensors yet?
Liam: Yes—last week we compared all four thermometers in the campus lab against a reference water bath and found Sensor 3 consistently read 0.4 degrees high, so we'll exclude it and use Sensors 1, 2, and 4.$$,
'What did the students decide to do with Sensor 3?',
'{"A":"Recalibrate it with ice water","B":"Exclude it from field data collection","C":"Use it only for shaded bus stops","D":"Replace its battery before Friday"}'::jsonb,'B',
'Because Sensor 3 consistently read 0.4 degrees high, they decided to exclude it.','medium'),

('a1000000-0000-4000-8000-000000000043','ielts','listening',3,'gap_fill',
$$Tutor: Smart move. For the literature review section, check the 2022 Melbourne tram-corridor study. Their methodology shows how tree canopy density predicts pedestrian comfort better than ambient air temperature alone. Make sure to include a scatter plot comparing canopy percentage against surface heat.$$,
'Complete with ONE WORD: The tutor advises adding a ______ plot comparing canopy cover with surface heat.',
NULL,'scatter',
'The tutor explicitly recommends including a "scatter plot".','medium'),

('a1000000-0000-4000-8000-000000000044','ielts','listening',3,'mcq',
$$Maya: Should we attach raw CSV spreadsheets to the main report?
Tutor: Put raw CSV tables in Appendix B, and focus Chapter 3 strictly on statistical trends and error margins so the external examiner can read it smoothly.$$,
'Where does the tutor instruct the students to place raw CSV spreadsheets?',
'{"A":"In Chapter 3","B":"Inside the executive summary","C":"In Appendix B","D":"On a separate public website"}'::jsonb,'C',
'The tutor advises placing raw CSV tables in Appendix B.','easy'),

('a1000000-0000-4000-8000-000000000045','ielts','listening',3,'mcq',
$$Liam: One last thing—our presentation is next Thursday. Should both of us present the methodology?
Tutor: Divide it cleanly: Maya handles background context and sensor validation, while Liam presents the comparative temperature charts and policy recommendations.$$,
'Which section of Thursday''s presentation will Maya deliver?',
'{"A":"Comparative temperature charts","B":"Policy recommendations","C":"Background context and sensor validation","D":"Raw CSV appendix walkthrough"}'::jsonb,'C',
'The tutor assigns background context and sensor validation to Maya.','medium'),

('a1000000-0000-4000-8000-000000000046','ielts','listening',4,'mcq',
$$Lecturer: Today's lecture examines how mycorrhizal fungi form underground nutrient-exchange networks beneath temperate forests. Over 85 percent of terrestrial plant species rely on these thread-like hyphae to absorb phosphorus and nitrogen from soil particles too fine for plant roots alone. In return, host trees supply the fungi with up to 20 percent of the carbon sugars produced through photosynthesis.$$,
'What essential resource do host trees provide to mycorrhizal fungi?',
'{"A":"Phosphorus minerals","B":"Carbon sugars from photosynthesis","C":"Nitrogen gas from air pockets","D":"Protective bark tannins"}'::jsonb,'B',
'Host trees supply fungi with up to 20 percent of carbon sugars produced through photosynthesis.','medium'),

('a1000000-0000-4000-8000-000000000047','ielts','listening',4,'gap_fill',
$$Lecturer: Crucially, carbon-14 isotope tracing reveals that shaded seedlings growing beneath dense canopy often receive carbon compounds routed from neighboring mature trees via shared fungal filaments—a process ecologists call source-sink transfer.$$,
'Complete with ONE WORD: Isotopes traced carbon moving from mature trees to shaded ______.',
NULL,'seedlings',
'The lecturer states shaded seedlings receive carbon routed from mature trees.','hard'),

('a1000000-0000-4000-8000-000000000048','ielts','listening',4,'mcq',
$$Lecturer: However, clear-cutting forestry practices and excessive synthetic nitrogen fertilizers severely disrupt fungal diversity. When soils receive heavy industrial fertilizer, host trees allocate far less carbon underground, starving specialized fungal symbionts and making replanted saplings more vulnerable to summer drought.$$,
'Why does excessive synthetic nitrogen fertilizer weaken replanted saplings during droughts?',
'{"A":"It burns tree bark directly","B":"Trees reduce underground carbon support, starving beneficial fungi","C":"It attracts bark beetles","D":"It increases rainfall runoff on flat ground"}'::jsonb,'B',
'Heavy fertilizer causes trees to allocate less carbon underground, starving fungal symbionts that help saplings withstand drought.','hard'),

('a1000000-0000-4000-8000-000000000049','ielts','listening',4,'gap_fill',
$$Lecturer: Encouragingly, forestry trials in British Columbia found that preserving just eight mature "legacy" trees per hectare accelerates fungal recolonization by nearly three years compared with bare clear-cut plots.$$,
'Complete with ONE WORD: Keeping eight mature ______ trees per hectare speeds up fungal recovery.',
NULL,'legacy',
'The lecturer specifically refers to preserving mature "legacy" trees.','hard'),

('a1000000-0000-4000-8000-000000000050','ielts','listening',4,'mcq',
$$Lecturer: Before next week's seminar, please read Dr. Chen's meta-analysis critiquing oversimplified "mother tree" metaphors in popular media, so we can debate where robust field evidence ends and speculation begins.$$,
'Why did the lecturer assign Dr. Chen''s meta-analysis for next week''s seminar?',
'{"A":"To memorize species names of Canadian pines","B":"To evaluate limits of evidence behind popular media metaphors","C":"To learn how to apply synthetic nitrogen fertilizer","D":"To replace the midterm exam"}'::jsonb,'B',
'The lecturer wants students to debate where robust field evidence ends and popular speculation begins.','hard'),

-- ============================================================================
-- 3. MULTILEVEL (UZBEKISTAN CEFR) READING (30 Questions across Parts 1-5)
-- ============================================================================
('a2000000-0000-4000-8000-000000000001','multilevel','reading',1,'gap_fill',
$$Public libraries across Uzbekistan are modernizing rapidly. Many regional branches now offer high-speed Wi-Fi, quiet co-working desks, and digital subscriptions to academic journals so students can ______ for international exams without traveling to the capital.$$,
'Choose ONE WORD to complete the gap: "...so students can ______ for international exams..." (prepare / prevent / protect / pretend)',
NULL,'prepare',
'"Prepare for" is the standard collocation meaning to get ready for exams.','easy'),

('a2000000-0000-4000-8000-000000000002','multilevel','reading',1,'gap_fill',
$$Although remote work reduces daily commuting stress, managers report that spontaneous team creativity sometimes ______ when colleagues never meet face-to-face around a whiteboard.$$,
'Complete with ONE WORD from (suffers / succeeds / supplies / supports):',
NULL,'suffers',
'In context, team creativity experiences negative impact ("suffers") without face-to-face collaboration.','easy'),

('a2000000-0000-4000-8000-000000000003','multilevel','reading',1,'gap_fill',
$$Before signing any apartment rental agreement, tenants should inspect water pressure, heating radiators, and meter readings carefully in order to ______ unexpected repair disputes later.$$,
'Complete with ONE WORD from (avoid / admit / allow / attract):',
NULL,'avoid',
'"Avoid disputes" is the logical collocation for preventing future disagreements.','easy'),

('a2000000-0000-4000-8000-000000000004','multilevel','reading',1,'gap_fill',
$$Solar panels installed on rural clinic roofs have made vaccine refrigeration far more ______ during peak summer heatwaves when regional grid voltage fluctuates.$$,
'Complete with ONE WORD from (reliable / reckless / reluctant / remote):',
NULL,'reliable',
'Reliable refrigeration means consistent and dependable operation despite grid fluctuations.','medium'),

('a2000000-0000-4000-8000-000000000005','multilevel','reading',1,'gap_fill',
$$Because archaeological pottery fragments are extremely fragile, museum conservators use soft-bristle brushes rather than metal tools to ______ centuries-old desert dust.$$,
'Complete with ONE WORD from (remove / remain / remind / repeat):',
NULL,'remove',
'Soft-bristle brushes are used to carefully clean away ("remove") desert dust.','easy'),

('a2000000-0000-4000-8000-000000000006','multilevel','reading',1,'gap_fill',
$$Even modest daily walking—such as choosing stairs over elevators or getting off the metro one stop early—can significantly ______ cardiovascular health over six months.$$,
'Complete with ONE WORD from (improve / ignore / import / invent):',
NULL,'improve',
'Daily walking helps enhance ("improve") cardiovascular health.','easy'),

('a2000000-0000-4000-8000-000000000007','multilevel','reading',2,'matching',
$$Club Notice A — Silk Road Photography Walk: Meet Saturday 07:30 at Registan Square. Bring any smartphone or DSLR; we focus on morning shadows and architectural symmetry. Free for university students.
Club Notice B — Python & Data Saturday Lab: Open to absolute beginners. Laptops provided in Room 204 from 14:00 to 16:30. Registration closes Thursday at noon.
Club Notice C — Bilingual Debate Society: Weekly English–Uzbek parliamentary debates on technology and society every Wednesday 18:00. Audience members welcome without prior signup.$$,
'Which club requires participants to register in advance before Thursday noon?',
'{"A":"Silk Road Photography Walk","B":"Python & Data Saturday Lab","C":"Bilingual Debate Society","D":"None of the clubs"}'::jsonb,'B',
'Club Notice B explicitly states registration closes Thursday at noon.','easy'),

('a2000000-0000-4000-8000-000000000008','multilevel','reading',2,'matching',
$$Club Notice A — Silk Road Photography Walk: Meet Saturday 07:30 at Registan Square. Bring any smartphone or DSLR; we focus on morning shadows and architectural symmetry. Free for university students.
Club Notice B — Python & Data Saturday Lab: Open to absolute beginners. Laptops provided in Room 204 from 14:00 to 16:30. Registration closes Thursday at noon.
Club Notice C — Bilingual Debate Society: Weekly English–Uzbek parliamentary debates on technology and society every Wednesday 18:00. Audience members welcome without prior signup.$$,
'Which option suits someone who wants to attend on a weekday evening without signing up beforehand?',
'{"A":"Silk Road Photography Walk","B":"Python & Data Saturday Lab","C":"Bilingual Debate Society","D":"Both A and B"}'::jsonb,'C',
'Club Notice C meets Wednesday at 18:00 and welcomes attendees without prior signup.','easy'),

('a2000000-0000-4000-8000-000000000009','multilevel','reading',2,'matching',
$$Job Ad A — Junior Logistics Coordinator: Manage customs paperwork for fruit exports. Fluent Russian and basic Excel required; shifts start at 08:00 near Tashkent Airport.
Job Ad B — Weekend Barista Trainer: Teach espresso extraction and milk steaming on Saturdays and Sundays. Paid training; ideal for college students.
Job Ad C — Academic English Proofreader: Edit research abstracts remotely from home. Flexible deadlines; requires IELTS 7.5+ or CEFR C1 certificate.$$,
'Which position allows working from home with flexible hours for someone holding a C1 certificate?',
'{"A":"Junior Logistics Coordinator","B":"Weekend Barista Trainer","C":"Academic English Proofreader","D":"All three positions"}'::jsonb,'C',
'Job Ad C explicitly states remote work from home, flexible deadlines, and a C1/IELTS 7.5+ requirement.','easy'),

('a2000000-0000-4000-8000-000000000010','multilevel','reading',2,'matching',
$$App Review 1 (FocusTimer): Blocks distracting social media feeds during 25-minute study sprints, though it lacks shared study rooms.
App Review 2 (LexiCard): Generates spaced-repetition flashcards directly from English news articles and exports lists to PDF.
App Review 3 (TransitUZ): Displays live metro arrival estimates and calculates bus transfer fares offline.$$,
'Which app would best help a learner review vocabulary collected from online reading?',
'{"A":"FocusTimer","B":"LexiCard","C":"TransitUZ","D":"FocusTimer & TransitUZ"}'::jsonb,'B',
'LexiCard generates spaced-repetition flashcards directly from English news articles.','easy'),

('a2000000-0000-4000-8000-000000000011','multilevel','reading',2,'matching',
$$Course 1: "Academic Writing Intensive" — 6 weeks focusing on thesis clarity, paragraph cohesion, and avoiding informal phrasing. Minimum entry: B1.
Course 2: "Public Speaking Confidence" — Small-group presentations with video feedback every Tuesday evening. Open to all levels.
Course 3: "Rapid Grammar Clinic" — 2-week diagnostic workshop targeting conditionals, passive voice, and relative clauses.$$,
'Which course specifically targets grammar structures such as conditionals and passive voice in a two-week format?',
'{"A":"Academic Writing Intensive","B":"Public Speaking Confidence","C":"Rapid Grammar Clinic","D":"None listed"}'::jsonb,'C',
'Course 3 is a 2-week workshop targeting conditionals, passive voice, and relative clauses.','easy'),

('a2000000-0000-4000-8000-000000000012','multilevel','reading',2,'matching',
$$Hotel Policy A: Free cancellation up to 48 hours before check-in; breakfast included at 07:00–10:00.
Hotel Policy B: Non-refundable discount rate; airport shuttle included upon request 24 hours in advance.
Hotel Policy C: Pets permitted in ground-floor garden rooms for a flat cleaning fee; late check-out until 15:00.$$,
'Which policy is best for a traveler with a dog who needs a 14:30 departure?',
'{"A":"Hotel Policy A","B":"Hotel Policy B","C":"Hotel Policy C","D":"Hotel Policy A or B"}'::jsonb,'C',
'Hotel Policy C allows pets in ground-floor rooms and offers late check-out until 15:00.','easy'),

('a2000000-0000-4000-8000-000000000013','multilevel','reading',3,'mcq',
$$Paragraph: Until recently, municipal planners treated urban trees primarily as decorative ornaments along boulevards. Today, satellite thermal imaging demonstrates that a mature avenue of plane trees lowers adjacent asphalt surface temperatures by up to 11 degrees Celsius, directly cutting peak afternoon air-conditioning demand inside neighboring apartment blocks.$$,
'Choose the best heading for this paragraph:',
'{"A":"Decorative species in historical gardens","B":"How urban tree canopies cool city buildings","C":"Rising prices of apartment electricity","D":"Problems caused by falling autumn leaves"}'::jsonb,'B',
'The paragraph focuses on how mature street trees cool asphalt and reduce air-conditioning demand.','medium'),

('a2000000-0000-4000-8000-000000000014','multilevel','reading',3,'mcq',
$$Paragraph: While traditional encyclopedias relied on small panels of salaried editors, collaborative online knowledge bases update breaking discoveries within minutes. However, open editing introduces uneven citation quality, requiring readers to verify primary sources rather than accepting every summary uncritically.$$,
'Choose the best heading for this paragraph:',
'{"A":"Why print encyclopedias went bankrupt","B":"Speed versus verification in collaborative references","C":"Training salaried newspaper journalists","D":"How to edit academic textbooks"}'::jsonb,'B',
'The text contrasts rapid collaborative updates against the need to verify citations and primary sources.','medium'),

('a2000000-0000-4000-8000-000000000015','multilevel','reading',3,'mcq',
$$Paragraph: In arid foothill villages, ancient underground water channels known as karez carry snowmelt dozens of kilometers beneath baked desert soil. Because the water flows away from direct sunlight and wind, evaporation losses remain minimal compared with open concrete canals.$$,
'Choose the best heading for this paragraph:',
'{"A":"Preventing desert evaporation with underground channels","B":"Concrete canal construction in modern cities","C":"Measuring annual mountain snowfall","D":"Agricultural subsidies for cotton growers"}'::jsonb,'A',
'The paragraph explains how underground karez channels minimize evaporation in arid regions.','medium'),

('a2000000-0000-4000-8000-000000000016','multilevel','reading',3,'mcq',
$$Paragraph: Cognitive studies show that rereading highlighted textbook pages feels productive because familiar sentences slide smoothly through working memory. Yet active self-testing—closing the book and recalling key arguments aloud—consistently doubles long-term retention one month later.$$,
'Choose the best heading for this paragraph:',
'{"A":"Choosing brightly colored study markers","B":"Why active recall outperforms passive rereading","C":"Shortening textbook chapters for schools","D":"Sleeping eight hours before final exams"}'::jsonb,'B',
'The core point is that active self-testing doubles retention compared with passive rereading.','medium'),

('a2000000-0000-4000-8000-000000000017','multilevel','reading',3,'mcq',
$$Paragraph: Micro-mobility schemes offering shared electric scooters initially promised to replace short car trips. City surveys revealed a more nuanced reality: nearly half of scooter riders shifted from walking or public buses rather than private automobiles, prompting transport authorities to pair scooter zones with bus-lane priority.$$,
'Choose the best heading for this paragraph:',
'{"A":"Banning private automobiles downtown","B":"Real modal shifts behind shared electric scooters","C":"Battery manufacturing costs in Asia","D":"Designing wider bicycle helmets"}'::jsonb,'B',
'The paragraph analyzes which transport modes riders actually switched from when using e-scooters.','hard'),

('a2000000-0000-4000-8000-000000000018','multilevel','reading',3,'mcq',
$$Paragraph: Sourdough fermentation relies on wild lactobacilli and natural yeasts rather than commercial baker's yeast. During a slow 14-hour rise, organic acids break down phytates in whole-grain flour, enabling the human digestive tract to absorb iron and zinc more efficiently.$$,
'Choose the best heading for this paragraph:',
'{"A":"Industrial yeast factories in Europe","B":"Nutritional benefits of slow sourdough fermentation","C":"Exporting whole-grain wheat","D":"Baking bread at lower oven temperatures"}'::jsonb,'B',
'Slow sourdough fermentation breaks down phytates and improves mineral absorption.','medium'),

('a2000000-0000-4000-8000-000000000019','multilevel','reading',4,'mcq',
$$Long Passage (Part 4): In 2019, engineers in Tashkent's textile research institute began experimenting with recycled cotton scraps mixed with mulberry bark fibers to produce durable packaging paper. Traditional chemical pulping consumes vast amounts of fresh water and chlorine bleach. By adopting an enzymatic steam process, the research team reduced water usage by 64 percent and eliminated chlorine discharge entirely. Local e-commerce retailers piloted the resulting kraft mailers for clothing deliveries and reported tear resistance equal to imported virgin-pulp envelopes, though unit costs remained 12 percent higher until factory scale-up began in 2024.$$,
'How did the research team eliminate chlorine discharge from paper production?',
'{"A":"By importing virgin-pulp envelopes","B":"By replacing chemical pulping with an enzymatic steam process","C":"By mixing plastic resin with cotton scraps","D":"By moving factories away from rivers"}'::jsonb,'B',
'The passage states they adopted an enzymatic steam process, eliminating chlorine discharge entirely.','medium'),

('a2000000-0000-4000-8000-000000000020','multilevel','reading',4,'mcq',
$$Long Passage (Part 4): Local e-commerce retailers piloted the resulting kraft mailers for clothing deliveries and reported tear resistance equal to imported virgin-pulp envelopes, though unit costs remained 12 percent higher until factory scale-up began in 2024.$$,
'What initial drawback did the recycled cotton-mulberry mailers face during the retail pilot?',
'{"A":"Poor tear resistance during shipping","B":"A 12 percent higher cost per unit prior to scale-up","C":"Rejection by clothing customers","D":"Inability to hold printed shipping labels"}'::jsonb,'B',
'Unit costs remained 12 percent higher than virgin-pulp mailers until 2024 factory scale-up.','medium'),

('a2000000-0000-4000-8000-000000000021','multilevel','reading',4,'mcq',
$$Long Passage (Part 4 - cont.): Economists studying circular textile hubs emphasize that collection sorting often determines whether recycling succeeds. Undyed white cotton trimmings command double the resale price of mixed synthetic blends, because separating polyester threads chemically raises processing expenses. Consequently, garment factories that sort scraps directly at cutting tables turn waste disposal costs into steady secondary revenue.$$,
'Why do undyed white cotton trimmings sell for twice as much as mixed synthetic scraps?',
'{"A":"They weigh less during truck transport","B":"Separating polyester threads adds costly chemical steps","C":"Retailers only buy white paper envelopes","D":"Synthetic scraps cannot be burned for energy"}'::jsonb,'B',
'Mixed synthetic blends require expensive chemical separation of polyester threads.','hard'),

('a2000000-0000-4000-8000-000000000022','multilevel','reading',4,'mcq',
$$Long Passage (Part 4 - cont.): Consequently, garment factories that sort scraps directly at cutting tables turn waste disposal costs into steady secondary revenue.$$,
'What practical workflow change helps garment factories profit from textile scraps?',
'{"A":"Sorting fabric remnants right at the cutting tables","B":"Shipping unsorted waste overseas","C":"Stopping all polyester garment manufacturing","D":"Printing clothing catalogs on recycled paper"}'::jsonb,'A',
'Sorting scraps directly at cutting tables converts disposal expenses into secondary revenue.','medium'),

('a2000000-0000-4000-8000-000000000023','multilevel','reading',4,'mcq',
$$Long Passage (Part 4 - cont.): Industry observers caution that recycled packaging alone will not green apparel supply chains unless consumers also extend garment lifespans through repair and resale. Still, enzymatic mulberry-cotton paper offers a tangible regional model for turning agricultural and industrial byproducts into high-value goods.$$,
'What is the author''s overall tone toward enzymatic mulberry-cotton packaging?',
'{"A":"Completely dismissive","B":"Cautiously optimistic and balanced","C":"Indifferent to environmental metrics","D":"Convinced it solves every fashion industry problem"}'::jsonb,'B',
'The author notes it will not green apparel alone, yet calls it a tangible regional model—a balanced, cautiously optimistic tone.','hard'),

('a2000000-0000-4000-8000-000000000024','multilevel','reading',4,'gap_fill',
$$By adopting an enzymatic steam process, the research team reduced water usage by 64 percent and eliminated chlorine discharge entirely.$$,
'Complete with ONE WORD: Water consumption fell by 64 percent thanks to an ______ steam process.',
NULL,'enzymatic',
'The passage states "an enzymatic steam process".','medium'),

('a2000000-0000-4000-8000-000000000025','multilevel','reading',5,'tfng',
$$Fergana Valley ceramicists in Rishtan have preserved alkaline plant-ash glazing—known locally as ishkor—for over eight centuries. Unlike industrial lead glazes, authentic ishkor is extracted from wild desert shrubs harvested in late autumn and fired in wood-or-gas kilns to produce deep turquoise and cobalt tones. Because natural shrub ash contains trace minerals that vary slightly by harvest year, no two hand-thrown bowls emerge with identical crystalline speckles.$$,
'Authentic Rishtan ishkor glaze relies on lead compounds to achieve its turquoise color.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'B',
'The passage explicitly contrasts ishkor against industrial lead glazes, noting ishkor comes from wild desert shrub ash.','easy'),

('a2000000-0000-4000-8000-000000000026','multilevel','reading',5,'tfng',
$$Unlike industrial lead glazes, authentic ishkor is extracted from wild desert shrubs harvested in late autumn and fired in wood-or-gas kilns to produce deep turquoise and cobalt tones.$$,
'The desert shrubs used to make ishkor are gathered toward the end of autumn.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'A',
'The text states the shrubs are "harvested in late autumn".','easy'),

('a2000000-0000-4000-8000-000000000027','multilevel','reading',5,'tfng',
$$Because natural shrub ash contains trace minerals that vary slightly by harvest year, no two hand-thrown bowls emerge with identical crystalline speckles.$$,
'Artisans can guarantee every bowl from different harvests has identical glaze speckles.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'B',
'Because trace minerals vary by harvest year, no two bowls emerge with identical speckles.','medium'),

('a2000000-0000-4000-8000-000000000028','multilevel','reading',5,'tfng',
$$In recent years, master potters established apprenticeship studios combining traditional pigment grinding with online export storefronts serving collectors in Tokyo, London, and Seoul.$$,
'Japanese collectors purchase more Rishtan ceramics than buyers in London.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'C',
'The passage mentions collectors in Tokyo, London, and Seoul, without comparing purchase volumes between cities.','medium'),

('a2000000-0000-4000-8000-000000000029','multilevel','reading',5,'tfng',
$$Apprenticeship programs typically require three years of wheel-throwing and brush-calligraphy practice before a trainee signs finished platters independently.$$,
'Trainees in Rishtan apprenticeship programs usually spend three years practicing before signing platters on their own.',
'{"A":"TRUE","B":"FALSE","C":"NOT GIVEN","D":"CANNOT TELL"}'::jsonb,'A',
'The passage states apprenticeship programs typically require three years before a trainee signs finished platters independently.','medium'),

('a2000000-0000-4000-8000-000000000030','multilevel','reading',5,'gap_fill',
$$Apprenticeship programs typically require three years of wheel-throwing and brush-calligraphy practice before a trainee signs finished platters independently.$$,
'Complete with ONE WORD: Traditional Rishtan glazing extracted from desert shrubs is locally called ______.',
NULL,'ishkor',
'The passage introduces "alkaline plant-ash glazing—known locally as ishkor".','easy'),

-- ============================================================================
-- 4. MULTILEVEL LISTENING (20 Questions across Parts 1-6 with TTS transcripts)
-- ============================================================================
('a2000000-0000-4000-8000-000000000031','multilevel','listening',1,'mcq',
$$Woman: Excuse me, does the express train to Samarkand leave from Platform 4?
Man: It usually does, yes, but today there's maintenance on Track 4, so the 08:10 Afrosiyob is departing from Platform 2 instead. Hurry—boarding closes in five minutes!$$,
'Which platform must the woman go to for the 08:10 train?',
'{"A":"Platform 1","B":"Platform 2","C":"Platform 4","D":"Platform 5"}'::jsonb,'B',
'Because of maintenance on Track 4, today''s train departs from Platform 2.','easy'),

('a2000000-0000-4000-8000-000000000032','multilevel','listening',1,'mcq',
$$Caller: Hi, I ordered a winter jacket online on Tuesday, order number 482. Has it left the warehouse yet?
Agent: Let me check... Order 482 was packed this morning and handed to the courier. Since you live in Bukhara, delivery is scheduled for tomorrow afternoon before 4 PM.$$,
'When should the caller expect to receive order 482?',
'{"A":"Tuesday evening","B":"This morning","C":"Tomorrow before 4 PM","D":"Next Monday"}'::jsonb,'C',
'The agent states delivery in Bukhara is scheduled for tomorrow afternoon before 4 PM.','easy'),

('a2000000-0000-4000-8000-000000000033','multilevel','listening',1,'mcq',
$$Student: Are we submitting our biology lab report on paper or uploading a PDF?
Teacher: Neither this week—please record a 3-minute slide walkthrough and share the link in the class portal by Sunday midnight.$$,
'How must the student submit this week''s biology assignment?',
'{"A":"Printed paper in class","B":"A PDF email attachment","C":"A 3-minute recorded presentation link","D":"A handwritten notebook"}'::jsonb,'C',
'The teacher asks for a 3-minute slide walkthrough link in the class portal.','easy'),

('a2000000-0000-4000-8000-000000000034','multilevel','listening',2,'gap_fill',
$$Announcement: Attention travelers at Tashkent International Terminal. Passengers booked on Flight HY-301 to Istanbul should proceed immediately to Gate 14 for priority boarding. Please keep your passport and boarding pass ready, and note that liquid containers above 100 milliliters are not permitted through security.$$,
'Complete with ONE NUMBER: Passengers on Flight HY-301 should walk to Gate ______.',
NULL,'14',
'The announcement directs passengers to Gate 14.','easy'),

('a2000000-0000-4000-8000-000000000035','multilevel','listening',2,'gap_fill',
$$Podcast Host: Welcome back to Tech Career Today. Tonight we're joined by Nodira Akhmedova, who transitioned from high school math teaching to backend engineering at age twenty-nine. She completed a six-month Python bootcamp in the evenings while tutoring part-time.$$,
'Complete with ONE WORD: Before becoming a software engineer, Nodira taught high school ______.',
NULL,'math',
'The host notes she transitioned from high school math teaching.','easy'),

('a2000000-0000-4000-8000-000000000036','multilevel','listening',2,'gap_fill',
$$Pharmacy Notice: Our night window remains open until 11:30 PM daily. For prescription refills, please bring your doctor's signed slip or show the QR code inside your national health app. Weekend consultations with our senior pharmacist take place between 10 AM and 2 PM.$$,
'Complete with ONE WORD: Prescription refills require a doctor''s slip or a ______ code.',
NULL,'QR',
'The notice mentions showing the QR code inside the national health app.','easy'),

('a2000000-0000-4000-8000-000000000037','multilevel','listening',2,'gap_fill',
$$Botanical Garden Guide: Inside the Alpine Pavilion, temperatures are kept cool at 14 degrees Celsius all year to protect rare mountain tulips and wild peonies. Please stay strictly on the gravel paths so delicate root systems remain undisturbed.$$,
'Complete with ONE WORD: Visitors must stay on the ______ paths inside the Alpine Pavilion.',
NULL,'gravel',
'The guide requests visitors stay strictly on the gravel paths.','medium'),

('a2000000-0000-4000-8000-000000000038','multilevel','listening',3,'matching',
$$Speaker 1: Watching foreign films with English subtitles helped me catch natural idioms and sentence rhythm far better than memorizing word lists alone.
Speaker 2: Recording myself speaking for two minutes every morning felt awkward at first, yet listening back revealed grammar habits I never noticed in real time.
Speaker 3: Joining an international book club forced me to finish one chapter per week and defend my opinions during live discussions.$$,
'Which strategy did Speaker 2 find most effective for spotting personal grammar mistakes?',
'{"A":"Watching films with English subtitles","B":"Recording short daily monologues and listening back","C":"Joining an international book club","D":"Memorizing bilingual word lists"}'::jsonb,'B',
'Speaker 2 explains recording two-minute monologues and listening back revealed hidden grammar habits.','medium'),

('a2000000-0000-4000-8000-000000000039','multilevel','listening',3,'matching',
$$Speaker A: I swapped morning social media scrolling for ten minutes of stretching and noticed my neck stiffness vanished within a fortnight.
Speaker B: Packing lunches every Sunday saved me almost a third of my monthly dining budget and cut midday sluggishness.
Speaker C: Leaving my phone charging in the kitchen overnight drastically improved how deeply I slept.$$,
'What benefit did Speaker B gain from preparing meals on Sundays?',
'{"A":"Reduced neck stiffness","B":"Better sleep quality","C":"Significant monthly savings and steadier energy","D":"Shorter morning commutes"}'::jsonb,'C',
'Speaker B saved nearly a third of the dining budget and reduced midday sluggishness.','medium'),

('a2000000-0000-4000-8000-000000000040','multilevel','listening',3,'mcq',
$$Speaker D: Everyone assumes multitasking makes office workers faster, but when I batched email replies strictly at 11 AM and 4 PM, I finished complex engineering reports in half the usual time.$$,
'What helped Speaker D complete engineering reports twice as fast?',
'{"A":"Answering every email immediately","B":"Working late after 4 PM","C":"Checking email only at two scheduled times","D":"Delegating reports to interns"}'::jsonb,'C',
'Batching email replies at 11 AM and 4 PM eliminated constant task-switching.','medium'),

('a2000000-0000-4000-8000-000000000041','multilevel','listening',4,'mcq',
$$Tour Coordinator: Look at our new city park map. As you enter from Navoi Avenue at the bottom, the Fountain Plaza sits directly ahead. To your left is the Open-Air Amphitheater, while the Children's Science Pavilion is in the top-right corner beside the Rose Garden. The Bicycle Rental kiosk is located just right of the main entrance gate.$$,
'According to the tour coordinator, where is the Bicycle Rental kiosk situated?',
'{"A":"In the top-right corner","B":"Directly left of the Fountain Plaza","C":"Just to the right of the main entrance gate","D":"Behind the Open-Air Amphitheater"}'::jsonb,'C',
'The coordinator states the Bicycle Rental kiosk is just right of the main entrance gate.','medium'),

('a2000000-0000-4000-8000-000000000042','multilevel','listening',4,'mcq',
$$Tour Coordinator: Continuing north past the Fountain Plaza, you cross a wooden footbridge over the canal to reach the Boat Dock. Note that the Tea Terrace sits on the west bank of the canal before you cross the footbridge.$$,
'Which landmark do visitors pass BEFORE crossing the wooden footbridge?',
'{"A":"The Boat Dock","B":"The Tea Terrace on the west bank","C":"The North Gate parking lot","D":"The Rose Garden"}'::jsonb,'B',
'The Tea Terrace sits on the west bank before crossing the footbridge.','medium'),

('a2000000-0000-4000-8000-000000000043','multilevel','listening',4,'gap_fill',
$$Campus Map Guide: When exiting the Main Library, turn east past the Physics Courtyard to locate the Student Health Center—it's the two-story brick building right opposite the Athletics Track.$$,
'Complete with ONE WORD: The Student Health Center sits opposite the Athletics ______.',
NULL,'Track',
'The guide states it is right opposite the Athletics Track.','easy'),

('a2000000-0000-4000-8000-000000000044','multilevel','listening',5,'mcq',
$$Interviewer: Dr. Karimov, many parents worry that learning two languages simultaneously confuses young children. What does longitudinal brain imaging show?
Dr. Karimov: Quite the opposite. Although bilingual toddlers sometimes mix words from both languages within a single sentence—known as code-switching—their overall conceptual vocabulary matches or exceeds monolingual peers, and their prefrontal executive control networks strengthen earlier.$$,
'What does Dr. Karimov say about bilingual children who practice code-switching?',
'{"A":"It signals long-term language delay","B":"It prevents executive control development","C":"Their total conceptual vocabulary matches or exceeds monolinguals","D":"Parents should ban one language until age seven"}'::jsonb,'C',
'Dr. Karimov explains bilingual toddlers'' overall conceptual vocabulary matches or exceeds monolingual peers.','hard'),

('a2000000-0000-4000-8000-000000000045','multilevel','listening',5,'mcq',
$$Interviewer: So what practical advice do you offer families raising bilingual children?
Dr. Karimov: Consistency matters far more than perfection. Whether parents follow the "one-person, one-language" approach or designate home versus school languages, rich interactive conversation—reading stories and asking open-ended questions—drives fluency far better than passive screen exposure.$$,
'According to Dr. Karimov, what drives child bilingual fluency most effectively?',
'{"A":"Passive educational cartoons","B":"Strict grammar drills at age three","C":"Consistent interactive conversation and story reading","D":"Switching languages every hour"}'::jsonb,'C',
'Rich interactive conversation and reading stories outperform passive screen exposure.','medium'),

('a2000000-0000-4000-8000-000000000046','multilevel','listening',5,'mcq',
$$Interviewer: Does adult language acquisition still yield cognitive benefits?
Dr. Karimov: Absolutely. Functional MRI studies confirm adults acquiring a second language in their forties and fifties increase gray-matter density in auditory and memory regions, delaying age-related cognitive decline by several years on average.$$,
'What benefit do adults gain from learning a second language in midlife?',
'{"A":"Increased gray-matter density and delayed cognitive decline","B":"Elimination of native accent within weeks","C":"Faster physical sprinting speed","D":"Zero effort needed for vocabulary retention"}'::jsonb,'A',
'Adult learners increase gray-matter density in auditory/memory regions and delay cognitive decline.','hard'),

('a2000000-0000-4000-8000-000000000047','multilevel','listening',6,'mcq',
$$Academic Lecture: Today we analyze pumped-storage hydroelectricity—often called the world's largest "water battery." Unlike lithium-ion battery farms that discharge over four hours, pumped-storage plants pump water uphill from a lower reservoir into an upper mountain basin whenever solar or wind farms generate surplus electricity. During evening peak demand, gates open and gravity drives turbines downward, achieving round-trip efficiency near 80 percent over a 60-year facility lifespan.$$,
'How does pumped-storage hydroelectricity store surplus solar and wind energy?',
'{"A":"In chemical lithium-ion cells","B":"By pumping water uphill into an upper reservoir","C":"By compressing natural gas underground","D":"By heating molten salt tanks"}'::jsonb,'B',
'Surplus electricity pumps water uphill into an upper mountain basin to store gravitational potential energy.','medium'),

('a2000000-0000-4000-8000-000000000048','multilevel','listening',6,'gap_fill',
$$During evening peak demand, gates open and gravity drives turbines downward, achieving round-trip efficiency near 80 percent over a 60-year facility lifespan.$$,
'Complete with ONE WORD: During peak demand, ______ pulls water downward through electricity-generating turbines.',
NULL,'gravity',
'The lecturer states "gravity drives turbines downward".','medium'),

('a2000000-0000-4000-8000-000000000049','multilevel','listening',6,'mcq',
$$Academic Lecture: Historically, pumped storage required damming active rivers, raising ecological objections. New "closed-loop" designs avoid natural rivers altogether by pairing flooded former coal mines or hillside quarries with sealed pipelines, cutting wildlife disruption dramatically.$$,
'Why do modern "closed-loop" pumped-storage projects cause less ecological disruption?',
'{"A":"They require no electricity to pump water","B":"They avoid damming active rivers by repurposing quarries or mines","C":"They release warm water into trout streams","D":"They operate only during winter"}'::jsonb,'B',
'Closed-loop systems avoid natural rivers by pairing former mines or quarries with sealed pipelines.','hard'),

('a2000000-0000-4000-8000-000000000050','multilevel','listening',6,'mcq',
$$Academic Lecture: Nevertheless, siting remains constrained by elevation drop and grid transmission lines—meaning pumped hydro complements rather than replaces modular battery packs inside dense cities.$$,
'What conclusion does the lecturer draw about pumped hydro versus urban battery packs?',
'{"A":"Pumped hydro will eliminate all lithium batteries by 2030","B":"Both technologies complement each other depending on geography","C":"Transmission lines are unnecessary for mountain dams","D":"Urban buildings should house water reservoirs on roofs"}'::jsonb,'B',
'Because siting depends on elevation and transmission lines, pumped hydro complements modular batteries.','hard')
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- 5. WRITING PROMPTS (6 IELTS + 6 Multilevel)
-- ============================================================================
INSERT INTO public.writing_prompts (id, exam_type, task_type, title, prompt_text, visual_data_json, min_words, sample_answer)
VALUES
-- IELTS (6)
('b1000000-0000-4000-8000-000000000001','ielts','ielts_t1','Renewable Electricity Share by Country (2015 vs 2025)',
$$The bar chart compares the percentage of total electricity generated from renewable sources in four countries in 2015 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.$$,
'{"chartType":"bar","title":"Renewable Electricity Share (%)","series":["2015","2025"],"data":[{"name":"Norway","2015":96,"2025":98},{"name":"Germany","2015":29,"2025":54},{"name":"Uzbekistan","2015":11,"2025":28},{"name":"Japan","2015":14,"2025":26}]}'::jsonb,
150,
$$The bar chart illustrates changes in the proportion of electricity generated from renewable sources across Norway, Germany, Uzbekistan, and Japan between 2015 and 2025.

Overall, every country expanded its share of clean electricity over the decade, with Germany experiencing the steepest percentage-point rise and Uzbekistan more than doubling its baseline figure. Norway remained the clear leader throughout both years.

In 2015, Norway already generated 96% of its power from renewables, rising marginally to 98% by 2025. By contrast, Germany recorded the largest expansion, climbing sharply from 29% to 54%—overtaking half of national electricity output.

Meanwhile, Uzbekistan and Japan began at much lower levels in 2015, at 11% and 14% respectively. Over the ten-year period, Uzbekistan rose more than twofold to reach 28%, narrowly surpassing Japan, which climbed by 12 percentage points to 26%.$$),

('b1000000-0000-4000-8000-000000000002','ielts','ielts_t1','Daily Digital vs Print Book Reading Hours (2018–2024)',
$$The line graph shows average weekly hours spent reading print books, e-books, and audiobooks among adults aged 18–35 between 2018 and 2024. Summarize the main trends and make comparisons.$$,
'{"chartType":"line","title":"Average Weekly Reading Hours (Ages 18–35)","series":["Print","Ebooks","Audio"],"data":[{"name":"2018","Print":4.2,"Ebooks":2.1,"Audio":0.8},{"name":"2020","Print":3.8,"Ebooks":3.0,"Audio":1.6},{"name":"2022","Print":3.5,"Ebooks":2.8,"Audio":2.5},{"name":"2024","Print":3.6,"Ebooks":2.7,"Audio":3.4}]}'::jsonb,
150,
$$The line graph tracks average weekly reading hours across three formats—print books, e-books, and audiobooks—among young adults aged 18 to 35 from 2018 to 2024.

Overall, while print retained a slight lead at the end of the period, audiobook consumption grew dramatically more than fourfold, nearly catching up with print by 2024. E-book usage peaked during 2020 before stabilizing slightly lower.

In 2018, print dominated at 4.2 hours per week, compared with 2.1 hours for e-books and just 0.8 hours for audiobooks. Print dipped gradually to 3.5 hours in 2022 before recovering slightly to 3.6 hours in 2024. Conversely, audiobooks climbed steadily every two years, reaching 3.4 hours in 2024. E-books rose temporarily to 3.0 hours in 2020 and settled at 2.7 hours by 2024.$$),

('b1000000-0000-4000-8000-000000000003','ielts','ielts_t1','University Library Budget Allocation (2020 vs 2025)',
$$The chart illustrates how a university library allocated its annual budget (in % of total spending) across Print Books, Digital Journals, Study Spaces, and Staff Training in 2020 and 2025. Summarize the key shifts.$$,
'{"chartType":"bar","title":"Library Budget Allocation (%)","series":["2020","2025"],"data":[{"name":"Print","2020":35,"2025":15},{"name":"Digital","2020":30,"2025":46},{"name":"Spaces","2020":20,"2025":25},{"name":"Training","2020":15,"2025":14}]}'::jsonb,
150,
$$The bar chart compares the distribution of annual university library expenditure across four categories in 2020 and 2025.

Overall, spending shifted decisively away from physical print acquisitions toward digital journal subscriptions and renovated study spaces, while staff training remained virtually unchanged.

In 2020, print books formed the largest category at 35%, closely followed by digital journals at 30%. Five years later, however, print spending fell by more than half to 15%, whereas digital resources surged to become the dominant share at 46%. Over the same span, investment in collaborative study spaces expanded modestly from 20% to 25%, while staff training stayed relatively stable, declining minimally from 15% to 14%.$$),

('b1000000-0000-4000-8000-000000000004','ielts','ielts_t2','AI Tutors vs Human Classroom Teachers',
$$Some educators argue that AI-powered adaptive software will eventually replace most secondary-school classroom instruction, while others maintain that human teachers remain irreplaceable. Discuss both views and give your own opinion.$$,
NULL,250,
$$Rapid advances in adaptive educational software have sparked intense debate over the future role of classroom teachers. While artificial intelligence can personalize drills at unprecedented speed, I believe human educators remain indispensable for mentorship, critical dialogue, and socio-emotional growth.

Proponents of AI-driven learning emphasize its unmatched diagnostic precision. Adaptive platforms analyze thousands of student responses instantaneously, pinpointing exact conceptual gaps in algebra or grammar and tailoring practice sets accordingly. In regions facing teacher shortages, such tools also democratize access to structured exam preparation around the clock at minimal marginal cost.

Nevertheless, authentic education extends far beyond algorithmic error correction. Human teachers read subtle classroom hesitation, adapt analogies on the spot, and foster collaborative debate that builds persuasive communication. Moreover, sustained academic motivation frequently stems from a mentor who recognizes personal setbacks and holds learners accountable—a relational bond no software interface can replicate.

In conclusion, rather than replacing classroom educators, adaptive AI should function as an intelligent teaching assistant that automates repetitive grading so teachers can devote greater energy to seminar discussion and individualized guidance.$$),

('b1000000-0000-4000-8000-000000000005','ielts','ielts_t2','Free Public Transport to Reduce Urban Traffic',
$$In many rapidly growing cities, traffic congestion and air pollution are worsening. Some policymakers propose making buses and metro trains completely free for all residents. To what extent do the advantages of this policy outweigh the disadvantages?$$,
NULL,250,
$$Urban congestion and vehicle emissions have prompted several municipalities to consider abolishing public transit fares altogether. Although fare-free buses and metro systems require substantial tax subsidies, I believe their environmental and social benefits outweigh the fiscal drawbacks when paired with targeted road pricing.

Eliminating ticket barriers immediately encourages car commuters to switch to rail and bus corridors, lowering tailpipe emissions and particulate pollution. Equally important, free transit acts as a direct economic lifeline for low-income households and university students, expanding access to distant workplaces and educational institutions without draining monthly wages.

Admittedly, critics warn that removing fare revenue strains municipal maintenance budgets and can induce overcrowding unless capacity scales simultaneously. Furthermore, studies from pilot cities suggest some fare-free riders switch from walking rather than private cars if service frequency remains slow.

Ultimately, however, cities can offset lost ticket revenue through modest congestion charges on private vehicles entering central districts, ensuring clean, frequent transit remains sustainable.$$),

('b1000000-0000-4000-8000-000000000006','ielts','ielts_t2','Preserving Traditional Crafts in a Globalized Economy',
$$As mass-produced goods dominate global markets, many traditional regional crafts are disappearing. Should governments actively subsidize heritage artisans, or let market demand determine which crafts survive? Give your opinion.$$,
NULL,250,
$$Globalization has flooded consumer markets with affordable factory-made products, placing centuries-old artisanal traditions under severe financial strain. While commercial viability must eventually sustain any craft, targeted public support is justified to preserve irreplaceable cultural heritage and rural livelihoods.

On one hand, market skeptics argue that artificial subsidies keep uncompetitive workshops afloat and divert scarce public funds from healthcare or digital infrastructure. From this viewpoint, crafts that adapt designs for modern homes will thrive naturally without state intervention.

Yet leaving heritage crafts purely to short-term price competition overlooks the vast asymmetry between handmade ceramics or silk weaving and automated factories. Once master artisans retire without apprentices, complex glazing formulas and regional motifs vanish permanently—eroding cultural identity and long-term tourism appeal. Modest grants for apprenticeship stipends, design training, and international e-commerce onboarding empower artisans to reach global collectors sustainably.

In summary, smart public investment should bridge the transition from traditional patronage to modern niche markets rather than allowing unique crafts to disappear silently.$$),

-- Multilevel (6)
('b2000000-0000-4000-8000-000000000001','multilevel','ml_t1_1','Task 1.1: Informal Note to a Study Partner',
$$You forgot your notebook in the university library before leaving for a weekend trip. Write an informal message to your friend Dilnoza:
• Explain where you think you left the notebook;
• Ask her to pick it up for you;
• Suggest when and where you will meet her on Monday to get it back.
Write 50–70 words.$$,
NULL,50,
$$Hi Dilnoza,

Hope your Friday is going well! I realized on the train that I left my blue SAT notebook on the second-floor silent desk near the window. Could you please pick it up from the desk or lost-and-found for me before 6 PM? Let's meet outside the main campus cafe at 8:45 AM on Monday so I can grab it. Thanks so much!

Aziz$$),

('b2000000-0000-4000-8000-000000000002','multilevel','ml_t1_1','Task 1.1: Congratulating a Friend on Scholarship',
$$Your close friend Sardor recently won a summer exchange scholarship abroad. Write an informal email to him:
• Congratulate him warmly;
• Ask two questions about the program or city he will visit;
• Offer to help him prepare before departure.
Write 50–70 words.$$,
NULL,50,
$$Hey Sardor,

Huge congratulations on winning the summer exchange scholarship! All those late evenings preparing essays really paid off. Which city will you be staying in, and what courses are you planning to take at the university? If you need any help packing or practicing your arrival presentation before your flight, just let me know. Let's celebrate with coffee this weekend!

Best,
Kamola$$),

('b2000000-0000-4000-8000-000000000003','multilevel','ml_t1_2','Task 1.2: Formal Complaint to Course Coordinator',
$$You enrolled in an evening English speaking course, but the classroom air-conditioning has been broken for two weeks and the group size exceeds the promised limit of 10 students. Write a formal letter to the Academic Coordinator requesting improvements. Write 120–150 words.$$,
NULL,120,
$$Dear Academic Coordinator,

I am writing to express concern regarding two ongoing issues in my Tuesday/Thursday evening B2 Speaking group (Room 302).

Firstly, the classroom air-conditioning unit has remained non-functional for the past two weeks, making evening sessions excessively warm and difficult to concentrate in. Secondly, when I registered, the center guaranteed a maximum class size of ten learners; however, sixteen students are currently attending, which sharply reduces individual speaking time during pair activities.

I would appreciate it if your maintenance team could repair the ventilation system promptly and if you could split the cohort into two smaller groups as originally advertised. Please let me know what steps will be taken before next Tuesday's lesson.

Yours faithfully,
Javohir Tursunov$$),

('b2000000-0000-4000-8000-000000000004','multilevel','ml_t1_2','Task 1.2: Formal Application for Volunteer Translator',
$$A city youth science festival is seeking bilingual English–Uzbek volunteers to assist international guest speakers. Write a formal email to the Festival Director explaining your relevant experience and availability. Write 120–150 words.$$,
NULL,120,
$$Dear Festival Director,

I am writing to apply for the position of Bilingual English–Uzbek Volunteer at the upcoming Tashkent Youth Science Festival.

Currently a second-year Computer Science undergraduate with a C1 English proficiency certificate, I have previously served as a student liaison during our university's robotics hackathon, where I translated technical Q&A sessions and guided visiting lecturers around campus. Working efficiently under tight schedules and welcoming international guests warmly are strengths I would bring to your team.

I am fully available across all three festival days from 08:30 to 18:00 and can attend next Wednesday's orientation briefing. Thank you for considering my application; I look forward to contributing to a smooth and memorable event.

Yours sincerely,
Madina Karimova$$),

('b2000000-0000-4000-8000-000000000005','multilevel','ml_t2','Task 2: Opinion Essay — Smartphones in Secondary Schools',
$$Some parents believe secondary schools should prohibit smartphones throughout the entire school day, while others argue phones are useful educational tools when managed properly. Write a forum essay stating your opinion with clear reasons and examples. Write 180–200 words.$$,
NULL,180,
$$Whether smartphones belong inside secondary classrooms has become a pressing debate for parents and educators alike. In my view, schools should restrict phones during lessons while allowing structured, teacher-supervised use for specific digital tasks.

Admittedly, unrestricted smartphone access undermines concentration. Constant notifications tempt adolescents to check messaging apps mid-lecture, and research consistently links background phone presence with lower comprehension scores. Furthermore, banning casual use during breaks encourages face-to-face socializing instead of solitary scrolling.

On the other hand, an absolute school-wide prohibition overlooks valuable pedagogical opportunities. Under clear rules, students can use smartphones to scan QR vocabulary flashcards, join real-time classroom quizzes, or record pronunciation exercises during language lessons—especially in schools lacking dedicated computer labs.

Therefore, the most balanced policy is neither chaos nor total confiscation: collecting phones inside classroom pouches during regular instruction while permitting supervised digital sessions maximizes focus without sacrificing modern learning tools.$$),

('b2000000-0000-4000-8000-000000000006','multilevel','ml_t2','Task 2: Working Part-Time During University Studies',
$$Many university students take part-time jobs alongside full-time coursework. Do the benefits of part-time employment during university outweigh the drawbacks? Write an opinion essay (180–200 words).$$,
NULL,180,
$$Balancing part-time employment with university lectures has become increasingly common among undergraduates. Although working excessive hours can strain academic performance, I believe modest part-time work offers far more advantages than drawbacks.

First and foremost, practical work experience bridges the gap between lecture theory and real industry expectations. Students who intern at software firms, tutor younger learners, or assist in retail learn time management, workplace communication, and financial independence—skills rarely graded on written exams. Moreover, earning a modest income relieves financial pressure on families and helps cover textbooks or exam fees.

Of course, taking night shifts exceeding twenty-five hours per week frequently leads to missed deadlines and chronic fatigue. For this reason, universities and students alike should treat fifteen hours per week as a sensible ceiling during term time, prioritizing flexible campus or remote roles.

In conclusion, provided academic study remains the primary commitment, part-time work equips undergraduates with maturity, practical networks, and financial confidence before graduation.$$)
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- 6. SPEAKING PROMPTS (6 IELTS + 6 Multilevel)
-- ============================================================================
INSERT INTO public.speaking_prompts (id, exam_type, part_label, topic, cue_card_bullets_json, prep_sec, speak_sec, sample_answer, follow_up_questions_json)
VALUES
('c1000000-0000-4000-8000-000000000001','ielts','Part 1','Hometown & Daily Routine',
'["Describe the neighborhood you grew up in.","Mention what you enjoy most about your daily routine.","Explain one change you would like to make to your city."]'::jsonb,
0,90,
$$I grew up in a leafy residential district near a large park, which always felt calm despite being only twenty minutes from downtown. What I appreciate most about my current morning routine is walking for twenty minutes before opening my laptop—it clears my head completely. If I could change one thing about my city, I would add shaded bike lanes along major avenues so commuting feels safer during spring and autumn.$$,
'["Do you prefer mornings or evenings for studying?","How has your neighborhood changed over the last five years?"]'::jsonb),

('c1000000-0000-4000-8000-000000000002','ielts','Part 2','A Skill That Took Patience to Learn',
'["What the skill was","Why you decided to learn it","How you practiced and overcame difficulties","And explain how you felt once you mastered it"]'::jsonb,
60,120,
$$I would like to talk about learning how to swim properly with rhythmic breathing two years ago. Although I could float casually as a child, swimming full 50-meter laps without getting exhausted seemed intimidating. I joined an evening adult class three times a week. For the first month, I kept lifting my head too high, which slowed me down and strained my neck. My coach filmed a short underwater clip so I could finally see my alignment mistakes. After six weeks of slow kickboard drills, everything clicked—gliding across an entire pool smoothly gave me tremendous confidence in tackling other steep learning curves.$$,
'["Why do some adults feel hesitant to learn new physical skills?"]'::jsonb),

('c1000000-0000-4000-8000-000000000003','ielts','Part 2','An Inspiring Documentary or Book',
'["What the title and subject were","Where you encountered it","What core insight stood out to you","And explain why you would recommend it to others"]'::jsonb,
60,120,
$$One documentary that left a lasting impression on me is a science series exploring how coastal cities adapt to rising sea levels through restored mangrove wetlands rather than concrete seawalls. I watched it during a semester break last winter. What struck me most was seeing engineers and marine biologists work side by side with local fishermen to plant thousands of saplings. Instead of treating nature as an obstacle, living shorelines absorbed storm waves while reviving crab fisheries. I would strongly recommend it because it turns a frightening global problem into practical, hopeful engineering.$$,
'["Do documentaries change public behavior as effectively as school classes?"]'::jsonb),

('c1000000-0000-4000-8000-000000000004','ielts','Part 3','Technology & Concentration',
'["Compare deep reading habits today with twenty years ago.","Evaluate whether notifications harm long-term focus."]'::jsonb,
0,120,
$$Compared with twenty years ago, readers today process vastly higher volumes of short updates, yet often struggle to sustain unbroken attention across complex forty-page chapters. Constant algorithmic feeds train the brain to expect immediate novelty every few seconds. Nevertheless, technology itself is not purely detrimental—features such as focus timers, distraction blockers, and distraction-free e-readers allow disciplined learners to recreate quiet reading environments when paired with intentional habits.$$,
'["Should workplaces ban after-hours messaging?","How can schools teach digital self-regulation?"]'::jsonb),

('c1000000-0000-4000-8000-000000000005','ielts','Part 3','Public Parks & Urban Mental Health',
'["Discuss why green spaces matter in high-density cities.","Consider how local budgets should balance housing and parks."]'::jsonb,
0,120,
$$In dense metropolitan areas, public parks act as shared living rooms where residents exercise, decompress from screen fatigue, and socialize across generations without spending money. Even brief twenty-minute walks under tree canopies measurably lower cortisol levels. While urban land is undeniably scarce and housing remains urgent, eliminating green corridors proves shortsighted—instead, planners can integrate pocket parks, green rooftops, and car-free pedestrian boulevards alongside medium-rise housing.$$,
'["Are people more willing to protect parks they helped design?"]'::jsonb),

('c1000000-0000-4000-8000-000000000006','ielts','Part 1','Reading & Libraries',
'["What types of articles or books do you enjoy?","Did you visit libraries often as a child?"]'::jsonb,
0,90,
$$I gravitate toward popular science books and long-form journalism about urban design and astronomy because they explain complex ideas through vivid real-world stories. As a child, my grandmother took me to our local library every Saturday morning, and choosing three paperbacks felt like a weekly treasure hunt.$$,
'["Do you prefer audiobooks or printed pages?"]'::jsonb),

('c2000000-0000-4000-8000-000000000001','multilevel','Part 1.1','Warm-Up: Study Habits & Weekends',
'["How do you usually organize your weekly study schedule?","What do you like doing on weekends to relax?"]'::jsonb,
0,60,
$$I divide my week into focused 90-minute morning blocks for reading and mock practice, reserving evenings for vocabulary flashcards. On weekends, I recharge by playing football with friends and sharing dinner with my family—having one screen-free afternoon keeps me motivated for Monday.$$,
'["Do you prefer studying alone or in a group?"]'::jsonb),

('c2000000-0000-4000-8000-000000000002','multilevel','Part 1.2','Picture Comparison: Remote Study vs Library',
'["Compare Picture A (student studying with headphones in a noisy cafe) and Picture B (students collaborating silently in a bright university library).","Say which environment you prefer for exam prep and why."]'::jsonb,
30,90,
$$Both pictures show young learners preparing with laptops, yet the atmospheres differ sharply. In the first scene, a student works alone at a busy coffee shop with headphones, enjoying casual background energy. By contrast, the second photograph captures a quiet academic library where classmates share reference books at a large table. Personally, I strongly prefer the library setting when preparing for timed exams because quiet peer presence keeps me disciplined without cafe distractions.$$,
'["When might a cafe actually feel better than a library?"]'::jsonb),

('c2000000-0000-4000-8000-000000000003','multilevel','Part 2','Cue Card: A Memorable Teacher or Mentor',
'["Who this mentor was","What subject or skill they taught you","One memorable piece of advice they gave you","How they influenced your goals"]'::jsonb,
60,120,
$$My tenth-grade mathematics teacher, Mr. Alimov, completely transformed how I approach difficult problems. Whenever students froze on unfamiliar geometry proofs, he never gave the formula away immediately; instead, he asked us to draw the shape twice as big and label every angle we knew. His best advice was: "Confusing problems are usually three simple steps hiding behind scary notation." That habit helped me stay calm during timed mock exams and inspired me to aim for an engineering degree.$$,
'["What qualities make a teacher memorable beyond subject knowledge?"]'::jsonb),

('c2000000-0000-4000-8000-000000000004','multilevel','Part 3','Discussion: Online vs In-Person University Degrees',
'["Discuss two advantages and two drawbacks of fully online university degrees.","Explain whether hybrid learning is the best compromise."]'::jsonb,
30,120,
$$Online degree programs offer remarkable geographic flexibility and lower living expenses, enabling talented students in smaller towns to access lectures from top professors without relocating. On the downside, studying entirely behind a screen weakens spontaneous hallway networking, laboratory teamwork, and consistent self-discipline. For those reasons, a hybrid model—combining flexible recorded theory lectures with in-person seminars and lab projects—delivers both accessibility and authentic campus mentorship.$$,
'["Will employers value online degrees equally in ten years?"]'::jsonb),

('c2000000-0000-4000-8000-000000000005','multilevel','Part 1.2','Picture Comparison: Cycling vs Driving in Cities',
'["Compare Picture A (commuters cycling along a tree-lined bike path) and Picture B (cars stuck in bumper-to-bumper highway traffic).","Discuss which option cities should prioritize."]'::jsonb,
30,90,
$$While the first image highlights calm commuters cycling alongside greenery, the second illustrates stressed drivers idling in heavy highway congestion. Although private cars remain convenient for families carrying heavy groceries or traveling long suburban distances, cities clearly benefit by prioritizing protected bike lanes and reliable buses inside central districts.$$,
'["What weather challenges affect cyclists in your region?"]'::jsonb),

('c2000000-0000-4000-8000-000000000006','multilevel','Part 3','Discussion: Youth Volunteering & Community Projects',
'["Why should secondary students participate in community volunteering?","Should volunteering be mandatory or optional?"]'::jsonb,
30,120,
$$Volunteering in local cleanups, literacy tutoring, or hospital assistance teaches teenagers empathy and project leadership outside textbook grades. However, making community service strictly mandatory risks turning genuine care into reluctant box-ticking; offering university bonus credits or recognition certificates encourages authentic participation much more effectively.$$,
'["What volunteer project is most needed in your neighborhood?"]'::jsonb)
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- 7. FULL MOCK EXAMS (1 IELTS + 1 Multilevel) & STRATEGY LESSONS (8 Total)
-- ============================================================================
INSERT INTO public.multi_exam_mocks (id, exam_type, title, description, listening_question_ids, reading_question_ids, writing_prompt_ids, speaking_prompt_ids)
VALUES
('d1000000-0000-4000-8000-000000000001','ielts','IELTS Academic Complete Mock #1',
'Timed IELTS Computer-Delivered Mock covering 20 Listening tasks (Parts 1–4) and 30 Academic Reading tasks (Passages 1–3).',
ARRAY[
  'a1000000-0000-4000-8000-000000000031'::uuid,'a1000000-0000-4000-8000-000000000032'::uuid,
  'a1000000-0000-4000-8000-000000000033'::uuid,'a1000000-0000-4000-8000-000000000034'::uuid,
  'a1000000-0000-4000-8000-000000000035'::uuid,'a1000000-0000-4000-8000-000000000036'::uuid,
  'a1000000-0000-4000-8000-000000000037'::uuid,'a1000000-0000-4000-8000-000000000038'::uuid,
  'a1000000-0000-4000-8000-000000000039'::uuid,'a1000000-0000-4000-8000-000000000040'::uuid,
  'a1000000-0000-4000-8000-000000000041'::uuid,'a1000000-0000-4000-8000-000000000042'::uuid,
  'a1000000-0000-4000-8000-000000000043'::uuid,'a1000000-0000-4000-8000-000000000044'::uuid,
  'a1000000-0000-4000-8000-000000000045'::uuid,'a1000000-0000-4000-8000-000000000046'::uuid,
  'a1000000-0000-4000-8000-000000000047'::uuid,'a1000000-0000-4000-8000-000000000048'::uuid,
  'a1000000-0000-4000-8000-000000000049'::uuid,'a1000000-0000-4000-8000-000000000050'::uuid
],
ARRAY[
  'a1000000-0000-4000-8000-000000000001'::uuid,'a1000000-0000-4000-8000-000000000002'::uuid,
  'a1000000-0000-4000-8000-000000000003'::uuid,'a1000000-0000-4000-8000-000000000004'::uuid,
  'a1000000-0000-4000-8000-000000000005'::uuid,'a1000000-0000-4000-8000-000000000006'::uuid,
  'a1000000-0000-4000-8000-000000000007'::uuid,'a1000000-0000-4000-8000-000000000008'::uuid,
  'a1000000-0000-4000-8000-000000000009'::uuid,'a1000000-0000-4000-8000-000000000010'::uuid,
  'a1000000-0000-4000-8000-000000000011'::uuid,'a1000000-0000-4000-8000-000000000012'::uuid,
  'a1000000-0000-4000-8000-000000000013'::uuid,'a1000000-0000-4000-8000-000000000014'::uuid,
  'a1000000-0000-4000-8000-000000000015'::uuid,'a1000000-0000-4000-8000-000000000016'::uuid,
  'a1000000-0000-4000-8000-000000000017'::uuid,'a1000000-0000-4000-8000-000000000018'::uuid,
  'a1000000-0000-4000-8000-000000000019'::uuid,'a1000000-0000-4000-8000-000000000020'::uuid,
  'a1000000-0000-4000-8000-000000000021'::uuid,'a1000000-0000-4000-8000-000000000022'::uuid,
  'a1000000-0000-4000-8000-000000000023'::uuid,'a1000000-0000-4000-8000-000000000024'::uuid,
  'a1000000-0000-4000-8000-000000000025'::uuid,'a1000000-0000-4000-8000-000000000026'::uuid,
  'a1000000-0000-4000-8000-000000000027'::uuid,'a1000000-0000-4000-8000-000000000028'::uuid,
  'a1000000-0000-4000-8000-000000000029'::uuid,'a1000000-0000-4000-8000-000000000030'::uuid
],
ARRAY['b1000000-0000-4000-8000-000000000001'::uuid,'b1000000-0000-4000-8000-000000000004'::uuid],
ARRAY['c1000000-0000-4000-8000-000000000002'::uuid]),

('d2000000-0000-4000-8000-000000000001','multilevel','Multilevel (CEFR) Complete Mock #1',
'Official-style Uzbekistan Multilevel Mock covering 20 Listening tasks (Parts 1–6) and 30 Reading tasks (Parts 1–5), scored 0–75 with B1/B2/C1 certification.',
ARRAY[
  'a2000000-0000-4000-8000-000000000031'::uuid,'a2000000-0000-4000-8000-000000000032'::uuid,
  'a2000000-0000-4000-8000-000000000033'::uuid,'a2000000-0000-4000-8000-000000000034'::uuid,
  'a2000000-0000-4000-8000-000000000035'::uuid,'a2000000-0000-4000-8000-000000000036'::uuid,
  'a2000000-0000-4000-8000-000000000037'::uuid,'a2000000-0000-4000-8000-000000000038'::uuid,
  'a2000000-0000-4000-8000-000000000039'::uuid,'a2000000-0000-4000-8000-000000000040'::uuid,
  'a2000000-0000-4000-8000-000000000041'::uuid,'a2000000-0000-4000-8000-000000000042'::uuid,
  'a2000000-0000-4000-8000-000000000043'::uuid,'a2000000-0000-4000-8000-000000000044'::uuid,
  'a2000000-0000-4000-8000-000000000045'::uuid,'a2000000-0000-4000-8000-000000000046'::uuid,
  'a2000000-0000-4000-8000-000000000047'::uuid,'a2000000-0000-4000-8000-000000000048'::uuid,
  'a2000000-0000-4000-8000-000000000049'::uuid,'a2000000-0000-4000-8000-000000000050'::uuid
],
ARRAY[
  'a2000000-0000-4000-8000-000000000001'::uuid,'a2000000-0000-4000-8000-000000000002'::uuid,
  'a2000000-0000-4000-8000-000000000003'::uuid,'a2000000-0000-4000-8000-000000000004'::uuid,
  'a2000000-0000-4000-8000-000000000005'::uuid,'a2000000-0000-4000-8000-000000000006'::uuid,
  'a2000000-0000-4000-8000-000000000007'::uuid,'a2000000-0000-4000-8000-000000000008'::uuid,
  'a2000000-0000-4000-8000-000000000009'::uuid,'a2000000-0000-4000-8000-000000000010'::uuid,
  'a2000000-0000-4000-8000-000000000011'::uuid,'a2000000-0000-4000-8000-000000000012'::uuid,
  'a2000000-0000-4000-8000-000000000013'::uuid,'a2000000-0000-4000-8000-000000000014'::uuid,
  'a2000000-0000-4000-8000-000000000015'::uuid,'a2000000-0000-4000-8000-000000000016'::uuid,
  'a2000000-0000-4000-8000-000000000017'::uuid,'a2000000-0000-4000-8000-000000000018'::uuid,
  'a2000000-0000-4000-8000-000000000019'::uuid,'a2000000-0000-4000-8000-000000000020'::uuid,
  'a2000000-0000-4000-8000-000000000021'::uuid,'a2000000-0000-4000-8000-000000000022'::uuid,
  'a2000000-0000-4000-8000-000000000023'::uuid,'a2000000-0000-4000-8000-000000000024'::uuid,
  'a2000000-0000-4000-8000-000000000025'::uuid,'a2000000-0000-4000-8000-000000000026'::uuid,
  'a2000000-0000-4000-8000-000000000027'::uuid,'a2000000-0000-4000-8000-000000000028'::uuid,
  'a2000000-0000-4000-8000-000000000029'::uuid,'a2000000-0000-4000-8000-000000000030'::uuid
],
ARRAY['b2000000-0000-4000-8000-000000000003'::uuid,'b2000000-0000-4000-8000-000000000005'::uuid],
ARRAY['c2000000-0000-4000-8000-000000000003'::uuid])
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.lessons (id, exam_type, section, domain, title, content_markdown, order_index)
VALUES
('e1000000-0000-4000-8000-000000000001','ielts','reading','True / False / Not Given',
'Mastering True / False / Not Given in IELTS Reading',
$$### Core Distinction: FALSE vs. NOT GIVEN

Many Band 6.5 candidates lose points by confusing **FALSE** with **NOT GIVEN**.

- **TRUE**: The passage explicitly confirms the claim using synonyms or paraphrases.
- **FALSE**: The passage directly **contradicts** the claim (e.g., *always* vs. *occasionally*, *faster* vs. *slower*).
- **NOT GIVEN**: The statement may sound logical in real life, but the text never confirms or denies it.

> Rule of thumb: If you cannot point to a sentence proving the **opposite**, choose **NOT GIVEN** rather than **FALSE**.$$,10),

('e1000000-0000-4000-8000-000000000002','ielts','listening','Signposting & Distractors',
'Spotting Distractors in IELTS Listening Parts 1–3',
$$### Watch for Self-Corrections

IELTS speakers routinely announce one detail and immediately revise it:

- *"Platform 4... oh wait, Track 4 is under repair, so use Platform 2."*
- *"Initially we booked 15th May, actually let's move that to 19th May."*

---

- Underline **word limits** (`ONE WORD AND/OR A NUMBER`) before the audio starts.
- Predict grammatical part of speech (plural noun, currency, surname spelling).$$,11),

('e1000000-0000-4000-8000-000000000003','ielts','writing','Task 1 Overview & Task 2 Thesis',
'Writing Band 8+ IELTS Introductions & Overviews',
$$### Task 1 Golden Rule: Never Skip the Overview

Without a clear 2-sentence overview highlighting overall trends, Task Achievement is capped at **Band 5.0**.

- Summarize **big picture highs, lows, and shifts** without listing every micro-percentage.
- Group countries or lines logically rather than describing year-by-year chronologically.$$,12),

('e1000000-0000-4000-8000-000000000004','ielts','speaking','Part 2 Fluency & Part 3 Abstraction',
'Structuring 2-Minute Part 2 Cue Cards Smoothly',
$$### 1-Minute Prep Formula

Write **keywords only** (never full sentences) across four corners of your scratchpad:

1. **Context** (when/where)
2. **Turning point / Challenge** (past continuous + past simple)
3. **Specific sensory detail**
4. **Reflection / Lesson learned**$$,13),

('e2000000-0000-4000-8000-000000000001','multilevel','reading','Multilevel Parts 1–5',
'Time Budgeting Across Multilevel Reading Parts 1–5',
$$### 60-Minute Pacing Strategy

Allocate minutes proportionally to difficulty:

- **Part 1 (Gap-fill):** 6 minutes — check collocations and verb tense.
- **Part 2 (Matching Texts):** 10 minutes — match exact constraints (price, day, age).
- **Part 3 (Headings):** 12 minutes — read first and last sentences for main idea.
- **Parts 4 & 5 (Long Text & TFNG):** 30 minutes — verify evidence word-for-word.$$,20),

('e2000000-0000-4000-8000-000000000002','multilevel','listening','Parts 4 & 6 Maps and Lectures',
'Navigating Map Labeling in Multilevel Listening Part 4',
$$### Spatial Anchors First

Before the recording begins:

- Locate the **entrance**, **compass points**, and **2–3 named landmarks**.
- Track left/right from the **speaker's walking direction**, not static top/bottom.$$,21),

('e2000000-0000-4000-8000-000000000003','multilevel','writing','Tasks 1.1, 1.2 & Task 2',
'Register Control: Task 1.1 Informal vs Task 1.2 Formal Letters',
$$### Match Register to Reader

- **Task 1.1 (50–70 words):** Friendly greeting (*Hi Dilnoza*), contractions (*I'm, let's*), natural sign-off.
- **Task 1.2 (120–150 words):** Formal salutation (*Dear Coordinator*), indirect requests (*I would appreciate it if...*), zero slang, **Yours sincerely/faithfully**.
- **Task 2 (180–200 words):** Clear thesis + 2 developed body paragraphs + concise conclusion.$$,22),

('e2000000-0000-4000-8000-000000000004','multilevel','speaking','Parts 1.2 & 3',
'Excelling in Picture Comparison (Part 1.2) & Discussion (Part 3)',
$$### 30-Second Picture Comparison Structure

1. **Both images show...** (1 sentence summary)
2. **Main contrast** (*Whereas Picture A shows..., Picture B highlights...*)
3. **Personal preference + reason** (*Personally, I'd choose... because...*)$$,23)
ON CONFLICT (id) DO NOTHING;
