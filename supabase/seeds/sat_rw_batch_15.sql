-- =============================================================================
-- Dovon Prep Sprint 2 Batch: sat_rw_batch_15.sql (50 questions)
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
  (
    '00000000-0000-4000-d015-000000000001'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'easy',
    $qs$In 1928, Scottish bacteriologist Alexander Fleming noticed that a mold contaminating one of his petri dishes had cleared a halo of dead Staphylococcus bacteria around itself. Curious about the substance responsible, he isolated the mold's filtrate and named it penicillin. ______, Fleming struggled for years to purify enough of the compound for clinical trials, and his discovery remained largely overlooked until Oxford chemists developed mass-production techniques in the early 1940s.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"However","B":"Therefore","C":"Similarly","D":"For example"}$qs$::jsonb,
    'A',
    $qs$The first two sentences describe Fleming's promising discovery of penicillin, whereas the final sentence shifts to a contrasting setback: his years-long struggle to purify the compound and its subsequent neglect. 'However' logically signals this contrast. 'Therefore' falsely implies that discovering penicillin caused him to struggle; 'Similarly' implies an additional parallel success; and 'For example' introduces an illustration rather than a contrasting obstacle.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000002'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'easy',
    $qs$Coral reefs occupy less than one percent of the ocean floor, yet they shelter roughly a quarter of all known marine fish species. Rising sea temperatures, however, force corals to expel the microscopic algae that supply both their vivid colors and most of their energy. ______, prolonged marine heatwaves can leave vast stretches of reef bleached white and vulnerable to starvation.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Instead","B":"Consequently","C":"Meanwhile","D":"Nevertheless"}$qs$::jsonb,
    'B',
    $qs$The second sentence explains that rising temperatures cause corals to expel their energy-supplying algae, and the final sentence states the direct result: bleached, starving reefs. 'Consequently' accurately signals this cause-and-effect relationship. 'Instead' and 'Nevertheless' wrongly indicate contrast, while 'Meanwhile' merely indicates simultaneous timing rather than causation.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000003'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'easy',
    $qs$Botanists once assumed that the giant corpse flower, Amorphophallus titanum, relied solely on its rotting-flesh odor to attract carrion beetles for pollination. Field thermal imaging in Sumatra revealed another sensory lure at work during the plant's brief nocturnal bloom. ______, the flower's central spadix heats up to nearly human body temperature, helping volatilize its pungent scent molecules across the humid forest understory.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Earlier","B":"Regardless","C":"By contrast","D":"Specifically"}$qs$::jsonb,
    'D',
    $qs$The second sentence introduces 'another sensory lure' detected by thermal imaging, and the final sentence explains exactly what that lure is (the spadix heating up to disperse scent). 'Specifically' logically introduces this concrete detail. 'Regardless' and 'By contrast' imply opposition that is absent, and 'Earlier' creates an inaccurate chronological shift.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000004'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'easy',
    $qs$During the late nineteenth century, Parisian painter Berthe Morisot broke with academic tradition by portraying domestic interiors and suburban gardens with rapid, feathery brushstrokes. Her compositions often left small patches of raw canvas exposed to heighten the sensation of fleeting daylight. ______, fellow Impressionist Mary Cassatt rejected polished studio poses in favor of candid scenes capturing everyday family life.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"In conclusion","B":"Similarly","C":"Otherwise","D":"Nonetheless"}$qs$::jsonb,
    'B',
    $qs$Both Morisot and Cassatt rejected traditional academic painting techniques in favor of candid, modern approaches to everyday subjects. 'Similarly' logically links these parallel artistic practices. 'In conclusion' wrongly signals a summary of the paragraph, while 'Otherwise' and 'Nonetheless' imply contrast or contradiction.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000005'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'easy',
    $qs$Before mechanized refrigeration transformed global shipping in the 1880s, New England entrepreneurs built a lucrative international trade by harvesting frozen lake water each winter. Crews used horse-drawn plows to score thick ice sheets into uniform blocks before insulating them in sawdust inside double-walled wooden ships. ______, merchants delivered Boston ice to ports as distant as Havana, Rio de Janeiro, and Calcutta.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"On the other hand","B":"In addition","C":"Next","D":"Even so"}$qs$::jsonb,
    'C',
    $qs$The passage describes the sequential steps of the historic ice trade: crews cut and insulated the ice blocks, and then merchants shipped them abroad. 'Next' properly marks this chronological progression. 'On the other hand' and 'Even so' wrongly signal contrast, while 'In addition' treats the final step as an unrelated extra fact rather than the next stage in the process.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000006'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'easy',
    $qs$Ancient Roman engineers constructed concrete seawalls that have endured two millennia of pounding Mediterranean waves, whereas modern Portland-cement marine structures often crumble within decades. X-ray diffraction analyses of core samples from Italian harbors show that Roman builders mixed quicklime with volcanic ash and seawater. ______, chemical reactions over centuries grew interlocking mineral crystals that continually seal microscopic cracks.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Conversely","B":"For instance","C":"As a result","D":"At the same time"}$qs$::jsonb,
    'C',
    $qs$Mixing quicklime with volcanic ash and seawater triggered chemical reactions that formed crack-sealing crystals, explaining why Roman seawalls lasted so long. 'As a result' captures this direct cause-and-effect link. 'For instance' introduces an example rather than an outcome; 'Conversely' signals contrast; and 'At the same time' suggests mere coincidence rather than causation.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000007'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'medium',
    $qs$In 1974, astronomers Russell Hulse and Joseph Taylor discovered PSR B1913+16, a binary system in which two dense neutron stars orbit each other every 7.75 hours. Over subsequent years, the pair's orbital period gradually shrank, matching Albert Einstein's prediction that accelerating masses lose energy by radiating gravitational waves. ______, the discovery offered the first indirect empirical confirmation of gravitational radiation decades before detectors observed it directly.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"In addition","B":"By contrast","C":"Still","D":"In this way"}$qs$::jsonb,
    'D',
    $qs$The final sentence summarizes how the shrinking orbital period's match to Einstein's prediction functioned as the first indirect proof of gravitational waves. 'In this way' accurately connects the mechanism just described to its scientific significance. 'By contrast' and 'Still' indicate opposition, while 'In addition' implies a separate point rather than an explanation of what the observation achieved.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000008'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'medium',
    $qs$Because the outer walls of medieval Japanese castles were traditionally coated in thick white lime plaster, historians long assumed the finish served mainly to impress rival warlords and deter fire arrows. Recent conservation work at Himeji Castle suggests the bright coating performed a subtler structural duty as well. ______, its high reflectivity lowered daytime heat absorption inside wooden watchtowers, curbing timber warping during humid summers.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Meanwhile","B":"In fact","C":"Nevertheless","D":"Therefore"}$qs$::jsonb,
    'B',
    $qs$The second sentence states that the plaster served 'a subtler structural duty,' and the third sentence elaborates on and confirms what that duty actually was (reflecting heat to protect the wood). 'In fact' introduces this clarifying detail. 'Meanwhile' signals simultaneous unrelated events; 'Nevertheless' signals contrast; and 'Therefore' illogically treats the mechanism as an effect of the historians' recent work.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000009'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'medium',
    $qs$Classic Maya scribes painted vibrant bark-paper codices using mineral pigments mixed with plant gums, yet only four pre-Columbian books survived centuries of tropical humidity and colonial destruction. Those surviving manuscripts consist largely of astronomical almanacs and ritual calendars rather than historical chronicles. ______, researchers reconstruct Maya dynastic politics primarily from carved stone stelae and painted ceramic vessels.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Accordingly","B":"However","C":"For example","D":"Moreover"}$qs$::jsonb,
    'A',
    $qs$Because the few surviving Maya codices contain almanacs and calendars instead of political histories, researchers must rely on stone carvings and ceramics to study dynastic politics. 'Accordingly' expresses this logical consequence. 'However' implies contrast; 'For example' implies an illustration of ritual calendars; and 'Moreover' adds a reinforcing point without showing necessity.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000010'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'medium',
    $qs$When composer Clara Schumann debuted Robert Schumann's Piano Concerto in 1846, nineteenth-century critics routinely praised her technical command while dismissing her own original compositions as charming miniatures. Modern musicologists, revisiting her Piano Trio in G Minor and virtuosic solo works, have challenged that patronizing consensus. ______, contemporary orchestras increasingly program Clara Schumann's scores alongside those of Felix Mendelssohn and Johannes Brahms.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Otherwise","B":"Even so","C":"Today","D":"Instead"}$qs$::jsonb,
    'C',
    $qs$The passage moves from nineteenth-century critics' dismissive views to modern musicologists' reassessment and concludes with the current practice of contemporary orchestras. 'Today' appropriately marks this shift to the present era and aligns with 'contemporary orchestras.' 'Otherwise' and 'Even so' wrongly imply conflict with modern musicologists' views, while 'Instead' suggests an alternative rather than a current development.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000011'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'medium',
    $qs$Urban planners often widen arterial roads in hopes of eliminating rush-hour gridlock, expecting extra lanes to move existing vehicles faster. Transportation economists have repeatedly documented the opposite outcome, a phenomenon known as induced demand. When a highway gains capacity, drivers who previously took trains or traveled off-peak switch back to driving. ______, the newly expanded roadway soon becomes just as congested as before.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Granted","B":"In contrast","C":"For instance","D":"Ultimately"}$qs$::jsonb,
    'D',
    $qs$The final sentence describes the end outcome of the induced-demand cycle: after commuters switch back to driving, the wider road ends up just as jammed. 'Ultimately' signals this eventual result. 'In contrast' contradicts the preceding cause; 'For instance' treats the final outcome as a mere example; and 'Granted' introduces a concession rather than a conclusion.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000012'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'medium',
    $qs$Many migratory songbirds cross the Gulf of Mexico in a single nonstop flight lasting up to twenty hours, burning nearly half their body mass in stored fat. Ornithologists long wondered how the tiny flyers avoided fatal dehydration without stopping to drink along the way. ______, wind-tunnel measurements show that birds break down muscle protein during long flights to release water bound inside tissue.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Nevertheless","B":"In addition","C":"As it turns out","D":"Consequently"}$qs$::jsonb,
    'C',
    $qs$The second sentence poses a long-standing mystery (how birds avoid dehydration), and the final sentence reveals the unexpected answer discovered through wind-tunnel studies. 'As it turns out' effectively introduces this resolution to the puzzle. 'In addition' implies a second mystery; 'Nevertheless' implies contradiction; and 'Consequently' illogically suggests that wondering caused the wind-tunnel finding.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000013'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'medium',
    $qs$Unlike conventional silicon solar cells, which grow brittle under bending stress, perovskite films can be printed onto flexible plastic foils at relatively low temperatures. ______, early perovskite prototypes degraded rapidly when exposed to atmospheric moisture, preventing commercial deployment on rooftops. Recent encapsulation layers made from fluorinated polymers have begun closing that durability gap.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Still","B":"Therefore","C":"Likewise","D":"Specifically"}$qs$::jsonb,
    'A',
    $qs$The first sentence highlights an advantage of perovskite films (flexibility and low-temperature printing), while the second introduces a major drawback (rapid moisture degradation). 'Still' signals this concession/contrast. 'Therefore' and 'Likewise' illogically imply agreement or causation, and 'Specifically' falsely treats degradation as a detail of low-temperature printing.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000014'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'medium',
    $qs$During the fourteenth century, the West African Mali Empire controlled lucrative goldfields along the upper Niger River as well as trans-Saharan salt routes. To safeguard trade caravans and administer distant provinces, Mali's rulers maintained a standing cavalry force funded by customs duties. ______, the capital of Niani and scholarly centers like Timbuktu flourished, attracting jurists and astronomers from across the Islamic world.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Regardless","B":"In turn","C":"For example","D":"On the contrary"}$qs$::jsonb,
    'B',
    $qs$Control of lucrative trade routes and a protective cavalry enabled Mali's cities and centers of learning to prosper. 'In turn' smoothly conveys this sequential, cause-and-effect progression. 'Regardless' and 'On the contrary' introduce unwarranted opposition, while 'For example' inaccurately casts urban scholarly growth as an instance of maintaining cavalry.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000015'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'hard',
    $qs$In Herman Melville's 1851 novel Moby-Dick, Captain Ahab's obsessive pursuit of a white sperm whale dominates the narrative's moral tension. Few nineteenth-century reviewers, however, recognized the book's structural ambition; many dismissed its sprawling cetology chapters as tedious digressions. ______ later critics came to view those anatomical and historical catalogues as essential to the novel's encyclopedic portrait of human knowledge.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"By contrast,","B":"Even so,","C":"In effect,","D":"Accordingly,"}$qs$::jsonb,
    'A',
    $qs$The second sentence notes that nineteenth-century reviewers dismissed the cetology chapters as digressions, while the third states that later critics considered those exact chapters essential. 'By contrast,' directly contrasts the two critical perspectives (note there is no comma after the blank in the passage, so the comma inside the option is required). 'Even so,' implies the later critics held their view despite being nineteenth-century reviewers themselves; 'In effect,' signals restatement; and 'Accordingly,' wrongly implies nineteenth-century dismissal caused later praise.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000016'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'hard',
    $qs$Geologists studying the Permian–Triassic extinction 252 million years ago have traced the crisis to massive volcanic eruptions across Siberia that released vast quantities of carbon dioxide. Rapid ocean warming and acidification followed, wiping out more than eighty percent of marine species. ______, terrestrial ecosystems suffered nearly comparable devastation, as acid rain and ozone depletion stripped forests across ancient supercontinent Pangaea.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Even then","B":"For that reason","C":"In other words","D":"Meanwhile"}$qs$::jsonb,
    'D',
    $qs$The passage describes the marine catastrophe in the second sentence and shifts to concurrent devastation on land in the third sentence. 'Meanwhile' accurately indicates that terrestrial collapse happened alongside the marine extinction rather than as a consequence of marine species dying. 'Even then' implies an unexpected persistence; 'In other words' implies mere restatement of marine losses; and 'For that reason' falsely makes marine extinction the cause of acid rain on land.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000017'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'hard',
    $qs$To prevent invasive sea lampreys from decimating native lake trout in the Great Lakes, fisheries managers install low-head barriers across spawning tributaries each spring. Because lampreys lack strong jumping muscles, even modest vertical drops halt their upstream migration. Native trout and salmon, ______, can easily leap over the same barriers to reach gravel beds further upriver.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"moreover","B":"therefore","C":"though","D":"for example"}$qs$::jsonb,
    'C',
    $qs$Placed mid-sentence between commas, 'though' sets up the crucial contrast between lampreys (which cannot jump over the low-head barriers) and native trout and salmon (which easily clear them). 'Moreover' signals addition, 'therefore' signals consequence, and 'for example' signals illustration—none of which capture the opposing abilities of the two fish groups.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000018'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'hard',
    $qs$Acoustic engineers designing modern concert halls must balance clarity with reverberation: dry rooms let listeners distinguish rapid violin passages, whereas reverberant rooms wrap orchestral chords in warmth. Achieving both qualities simultaneously requires shaping side walls to reflect early sound waves laterally toward the audience within milliseconds. ______, listeners perceive crisp articulation without sacrificing the illusion of a vast, enveloping space.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"Granted","B":"In this way","C":"To be sure","D":"That said"}$qs$::jsonb,
    'B',
    $qs$The second sentence explains the acoustic design method (shaping side walls to reflect early sound waves laterally), and the third sentence states the resulting effect on the audience (perceiving crisp articulation alongside enveloping warmth). 'In this way' logically connects the method to its intended outcome. 'Granted,' 'To be sure,' and 'That said' all introduce concessions or contrasts rather than a causal result.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000019'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'hard',
    $qs$Conventional desalination plants push seawater through reverse-osmosis membranes under intense pressure, consuming huge amounts of electricity and discharging concentrated brine back into coastal bays. Researchers testing solar-powered interfacial evaporators place porous carbon sponges directly on the water surface so sunlight heats only a paper-thin liquid film. ______, the devices generate fresh water while leaving the underlying ocean cool and undisturbed.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"That is","B":"Even so","C":"In effect","D":"By this means"}$qs$::jsonb,
    'D',
    $qs$'By this means' indicates the method/mechanism just explained—heating only a thin surface film with porous carbon sponges is the means by which the devices generate fresh water without warming the bulk water. 'That is' introduces a restatement rather than an outcome; 'Even so' signals unexpected contrast; and 'In effect' means 'practically speaking' or 'virtually,' which does not fit a literal mechanical result.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000020'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Transitions$qs$,
    'hard',
    $qs$During the 1630s, Dutch spice merchants briefly drove prices for rare striped tulip bulbs to levels exceeding the cost of an Amsterdam canal house. Popular accounts often portray the 'Tulip Mania' crash of 1637 as a nationwide financial collapse that ruined the Dutch Republic. Economic historian Anne Goldgar's archival audits suggest otherwise, ______, showing that trading involved mostly wealthy florists and caused few bankruptcies.$qs$,
    $qs$Which choice completes the text with the most logical transition?$qs$,
    $qs${"A":"though","B":"consequently","C":"moreover","D":"specifically"}$qs$::jsonb,
    'A',
    $qs$The second sentence summarizes the popular belief that Tulip Mania caused nationwide ruin, whereas the third sentence introduces Goldgar's archival finding that few people went bankrupt. Placed mid-sentence, 'though' signals this contrast. 'Consequently' wrongly treats the archival challenge as a result of popular myths; 'moreover' implies agreement; and 'specifically' implies that Goldgar's findings illustrate nationwide ruin rather than refute it.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000021'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'easy',
    $qs$While researching a topic, a student has taken the following notes:
- The Svalbard Global Seed Vault opened in 2008 on the Norwegian island of Spitsbergen.
- It is built deep inside a permafrost mountain to safeguard duplicate crop seeds.
- The vault stores more than 1.2 million seed samples from nearly every country.
- Its mission is to back up regional seed banks in case of war, natural disaster, or equipment failure.$qs$,
    $qs$The student wants to introduce the Svalbard Global Seed Vault and explain its primary purpose. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Opened in 2008 on the Norwegian island of Spitsbergen, the Svalbard Global Seed Vault is a permafrost-mountain facility designed to back up regional seed banks against war, natural disasters, or equipment failure.","B":"The Svalbard Global Seed Vault currently holds more than 1.2 million duplicate seed samples collected from nearly every country around the globe.","C":"Built deep inside a permafrost mountain on Spitsbergen, the Svalbard Global Seed Vault opened in 2008 with contributions from nearly every country.","D":"Regional seed banks can lose valuable crop varieties when wars, natural disasters, or equipment failures strike."}$qs$::jsonb,
    'A',
    $qs$Choice A accomplishes both parts of the goal: it introduces the Svalbard Global Seed Vault (including its opening year and location) and clearly states its primary purpose (backing up regional seed banks against war, disasters, or equipment failure). Choice B mentions the sample count without stating the vault's purpose; Choice C notes its location and opening date but omits why it was built; and Choice D describes the threat to regional banks without introducing the vault.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000022'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'easy',
    $qs$While researching a topic, a student has taken the following notes:
- In 1953, Rosalind Franklin captured Photo 51, an X-ray diffraction image of DNA fibers.
- Photo 51 displayed a distinct X-shaped pattern characteristic of a helical structure.
- Maurice Wilkins showed the image to James Watson and Francis Crick without Franklin's knowledge.
- The X-shaped pattern helped Watson and Crick confirm DNA's double-helix model.$qs$,
    $qs$The student wants to emphasize the role Photo 51 played in determining the structure of DNA. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Rosalind Franklin captured Photo 51 in 1953 using X-ray diffraction on DNA fibers.","B":"Maurice Wilkins showed Rosalind Franklin's Photo 51 to James Watson and Francis Crick without her knowledge.","C":"Photo 51, an X-ray diffraction image taken by Rosalind Franklin in 1953, revealed an X-shaped pattern that helped James Watson and Francis Crick confirm DNA's double-helix structure.","D":"In 1953, James Watson and Francis Crick developed a double-helix model of DNA."}$qs$::jsonb,
    'C',
    $qs$Choice C directly fulfills the goal by explaining how Photo 51's X-shaped diffraction pattern helped Watson and Crick confirm DNA's double-helix structure. Choices A and B mention how the image was taken or shared without explaining its scientific impact on determining DNA's structure, while Choice D omits Photo 51 altogether.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000023'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'easy',
    $qs$While researching a topic, a student has taken the following notes:
- The Great Green Wall is an African-led initiative launched in 2007.
- Its goal is to restore 100 million hectares of degraded land across the Sahel by 2030.
- Participating communities plant drought-resistant native trees and dig crescent-shaped water-harvesting pits.
- The project spans eleven countries from Senegal in the west to Djibouti in the east.$qs$,
    $qs$The student wants to describe the geographic scale and main restoration target of the Great Green Wall. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Launched in 2007, the Great Green Wall relies on local communities to plant native trees and dig water-harvesting pits.","B":"Spanning eleven countries from Senegal to Djibouti, the Great Green Wall aims to restore 100 million hectares of degraded land across the Sahel by 2030.","C":"To combat land degradation in the Sahel, communities participating in the Great Green Wall dig crescent-shaped water-harvesting pits.","D":"The Great Green Wall is an African-led environmental initiative that began in 2007."}$qs$::jsonb,
    'B',
    $qs$Choice B satisfies both parts of the goal by specifying the project's geographic scale (eleven countries from Senegal to Djibouti across the Sahel) and its main restoration target (100 million hectares of degraded land by 2030). Choices A and C focus on planting and water-harvesting techniques instead of scale and target, and Choice D mentions only the launch year and leadership.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000024'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'easy',
    $qs$While researching a topic, a student has taken the following notes:
- Harpsichords and pianos are both stringed keyboard instruments.
- When a harpsichord key is pressed, a small quill or plectrum plucks the string.
- Because plucking applies a uniform force, harpsichord notes have little variation in volume.
- When a piano key is pressed, a felt hammer strikes the string, allowing players to vary loudness through finger pressure.$qs$,
    $qs$The student wants to contrast how harpsichords and pianos produce sound and control volume. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Both harpsichords and pianos are stringed keyboard instruments used in Western classical music.","B":"A harpsichord produces sound when a quill or plectrum plucks a string, resulting in little variation in volume.","C":"While a harpsichord plucks strings with a plectrum and yields uniform volume, a piano strikes strings with a felt hammer so performers can vary loudness by touch.","D":"Unlike earlier keyboard instruments, the piano uses felt hammers that strike strings when keys are pressed."}$qs$::jsonb,
    'C',
    $qs$Choice C explicitly contrasts both instruments on both sound production (plucking with a plectrum vs. striking with a felt hammer) and volume control (uniform volume vs. touch-sensitive loudness). Choice A mentions only a similarity, while Choices B and D describe only one instrument each.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000025'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'easy',
    $qs$While researching a topic, a student has taken the following notes:
- Constructed in the twelfth century, Angkor Wat in Cambodia is the largest religious monument in the world.
- Its central sandstone towers were originally dedicated to the Hindu god Vishnu.
- By the late thirteenth century, Cambodian rulers had converted the temple complex into a Buddhist shrine.
- Today, Angkor Wat's silhouette appears on Cambodia's national flag.$qs$,
    $qs$The student wants to highlight how Angkor Wat's religious function changed over time. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Built in Cambodia during the twelfth century, Angkor Wat is the world's largest religious monument.","B":"Angkor Wat's distinctive sandstone towers are featured today on Cambodia's national flag.","C":"By the late thirteenth century, Cambodian rulers actively maintained Angkor Wat as an important Buddhist shrine.","D":"Originally built in the twelfth century as a Hindu temple dedicated to Vishnu, Angkor Wat was later converted into a Buddhist shrine by the late thirteenth century."}$qs$::jsonb,
    'D',
    $qs$Choice D traces the shift in religious function over time, noting both its original dedication to the Hindu god Vishnu and its later conversion into a Buddhist shrine. Choices A and B omit the religious shift, and Choice C mentions only the later Buddhist phase without showing how it changed.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000026'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'easy',
    $qs$While researching a topic, a student has taken the following notes:
- Biochemist Katalin Karikó spent decades investigating synthetic messenger RNA (mRNA) for medical therapies.
- Early mRNA injections triggered severe inflammatory immune reactions in laboratory animals.
- In 2005, Karikó and Drew Weissman replaced uridine in mRNA with a modified nucleoside called pseudouridine.
- That modification prevented the inflammatory response and made mRNA vaccines viable.$qs$,
    $qs$The student wants to identify the obstacle Katalin Karikó faced in mRNA research and explain how she helped overcome it. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Early synthetic mRNA triggered dangerous inflammation, an obstacle Katalin Karikó and Drew Weissman overcame in 2005 by substituting pseudouridine for uridine.","B":"Biochemist Katalin Karikó spent decades researching how synthetic messenger RNA could be used in medical therapies.","C":"In 2005, Katalin Karikó and Drew Weissman worked with a modified nucleoside called pseudouridine.","D":"Replacing uridine with pseudouridine eventually helped make modern mRNA vaccines viable."}$qs$::jsonb,
    'A',
    $qs$Choice A meets both elements of the goal: it names the obstacle (severe inflammatory reactions triggered by early mRNA) and explains how Karikó and Weissman overcame it (substituting pseudouridine for uridine in 2005). Choices B and C omit the obstacle and solution, and Choice D omits the obstacle and Karikó's name.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000027'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'easy',
    $qs$While researching a topic, a student has taken the following notes:
- Kelp forests along the California coast absorb carbon and shelter hundreds of marine species.
- Sea urchins graze voraciously on kelp holdfasts when left unchecked.
- Sea otters are a keystone predator that feeds heavily on sea urchins.
- Where sea otter populations recover, urchin numbers drop and kelp forests rebound.$qs$,
    $qs$The student wants to explain how sea otters indirectly support California kelp forests. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"California kelp forests absorb carbon and provide shelter for hundreds of different marine species.","B":"Because sea urchins graze voraciously on kelp holdfasts, unchecked urchin populations can damage coastal ecosystems.","C":"By preying heavily on kelp-eating sea urchins, sea otters keep urchin numbers in check and allow California kelp forests to rebound.","D":"Sea otters are considered a keystone predator along the coast of California."}$qs$::jsonb,
    'C',
    $qs$Choice C clearly explains the indirect ecological chain: sea otters prey on sea urchins, which would otherwise eat kelp holdfasts, thereby allowing kelp forests to recover. Choices A, B, and D each present isolated pieces of information without connecting sea otters to kelp recovery.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000028'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'easy',
    $qs$While researching a topic, a student has taken the following notes:
- In 1938, poet Gwendolyn Brooks began publishing poetry regularly in the Chicago Defender newspaper.
- Her 1945 debut collection, A Street in Bronzeville, depicted the daily lives of Black residents on Chicago's South Side.
- In 1950, Brooks won the Pulitzer Prize for Poetry for her second book, Annie Allen.
- She was the first Black writer to receive a Pulitzer Prize.$qs$,
    $qs$The student wants to highlight a historic milestone in Gwendolyn Brooks's career. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Gwendolyn Brooks began publishing poetry regularly in the Chicago Defender in 1938.","B":"Gwendolyn Brooks's 1945 debut book, A Street in Bronzeville, portrayed Black residents on Chicago's South Side.","C":"Annie Allen was the second published poetry collection written by Chicago author Gwendolyn Brooks.","D":"When Gwendolyn Brooks won the 1950 Pulitzer Prize for Poetry for Annie Allen, she became the first Black writer to earn a Pulitzer Prize."}$qs$::jsonb,
    'D',
    $qs$Choice D directly highlights the historic milestone: Brooks winning the 1950 Pulitzer Prize for Annie Allen and becoming the first Black writer to receive the award. Choices A, B, and C mention earlier publications or book order without stating the historic achievement.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000029'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'easy',
    $qs$While researching a topic, a student has taken the following notes:
- The James Webb Space Telescope (JWST) observes the universe primarily in infrared wavelengths.
- Infrared light can pass through dense cosmic dust clouds that block visible light.
- The Hubble Space Telescope observes mainly in ultraviolet and visible light.
- JWST orbits roughly 1.5 million kilometers from Earth, whereas Hubble orbits about 540 kilometers above Earth's surface.$qs$,
    $qs$The student wants to explain why the James Webb Space Telescope can see through cosmic dust clouds that block the Hubble Space Telescope. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"The James Webb Space Telescope orbits 1.5 million kilometers from Earth, much farther out than the Hubble Space Telescope.","B":"Whereas Hubble observes mainly in ultraviolet and visible light, JWST operates primarily in infrared wavelengths that can penetrate dense cosmic dust clouds.","C":"Unlike the James Webb Space Telescope, the Hubble Space Telescope orbits roughly 540 kilometers above Earth's surface.","D":"Dense cosmic dust clouds prevent visible-light telescopes from observing certain distant regions of space."}$qs$::jsonb,
    'B',
    $qs$Choice B directly answers the prompt by contrasting Hubble's ultraviolet/visible wavelengths with JWST's infrared wavelengths and noting that infrared light penetrates dust clouds. Choices A and C compare orbital distances instead of wavelengths, and Choice D omits JWST altogether.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000030'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- Paleontologist Mary Anning excavated marine reptile fossils along England's Dorset cliffs in the early 1800s.
- In 1823, Anning uncovered the first complete skeleton of a plesiosaur, a long-necked marine reptile.
- Leading male geologists initially suspected the skeleton was a forgery because of its unusually long neck.
- French anatomist Georges Cuvier examined Anning's specimen in 1824 and confirmed its authenticity.$qs$,
    $qs$The student wants to introduce Mary Anning's 1823 plesiosaur discovery to an audience unfamiliar with plesiosaurs and note the initial skepticism it met. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"In 1823, Mary Anning unearthed the first complete skeleton of a plesiosaur—a long-necked marine reptile—though leading male geologists initially doubted it was genuine.","B":"When Mary Anning excavated England's Dorset cliffs in 1823, French anatomist Georges Cuvier later confirmed her specimen's authenticity.","C":"Leading male geologists in the 1820s initially suspected that Mary Anning's long-necked plesiosaur skeleton was a forgery.","D":"Plesiosaurs were long-necked marine reptiles whose fossils were excavated along England's Dorset cliffs during the early 1800s."}$qs$::jsonb,
    'A',
    $qs$Choice A fulfills all three requirements: it introduces Anning's 1823 discovery, defines a plesiosaur ('a long-necked marine reptile') for an unfamiliar audience, and mentions the geologists' initial skepticism. Choice B omits the definition of plesiosaur and the skepticism; Choice C omits the 1823 discovery context and does not clearly define a plesiosaur as a marine reptile; and Choice D omits Anning and the skepticism.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000031'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- Traditional acoustic surveys of bat populations rely on researchers walking forest trails with handheld ultrasonic detectors.
- Trail surveys often miss canopy-dwelling species that fly high above ground level.
- Biologist Elena Vance deployed automated ultrasonic microphones strapped to weather balloons 40 meters above a Costa Rican forest.
- Vance's balloon array recorded 38 percent more bat species than simultaneous ground-based transects.$qs$,
    $qs$The student wants to emphasize a difference in methodology between traditional bat surveys and Elena Vance's study, along with its quantitative result. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Ground-based bat surveys using handheld ultrasonic detectors often miss species that forage high in the forest canopy.","B":"Elena Vance's survey in Costa Rica revealed 38 percent more bat species than researchers had previously expected to find there.","C":"Biologist Elena Vance suspended automated ultrasonic microphones from weather balloons 40 meters above a Costa Rican forest to study canopy bats.","D":"In a Costa Rican forest, biologist Elena Vance recorded 38 percent more bat species by using automated microphones mounted on weather balloons 40 meters up rather than relying on ground-level trail walks."}$qs$::jsonb,
    'D',
    $qs$Choice D clearly contrasts the two methodologies (weather-balloon microphones at 40 meters vs. ground-level trail walks) and provides the exact quantitative result (38 percent more bat species). Choice A omits Vance's method and result; Choice C omits the comparison to ground surveys and the 38 percent figure; and Choice B misstates the comparison ('previously expected' instead of 'simultaneous ground-based transects').$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000032'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- In 1966, architect Robert Venturi published Complexity and Contradiction in Architecture.
- The book challenged modernist architecture's strict minimalism and rejection of historical ornament.
- Ironically, Venturi's own early career included working in the office of modernist master Eero Saarinen.
- Venturi advocated 'messy vitality' and playfully referenced classical motifs in buildings like the Vanna Venturi House.$qs$,
    $qs$The student wants to highlight an unexpected irony in Robert Venturi's architectural career. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Robert Venturi's 1966 book Complexity and Contradiction in Architecture championed 'messy vitality' and historical ornament over minimalist design.","B":"In designs such as the Vanna Venturi House, architect Robert Venturi incorporated playful references to classical architectural motifs.","C":"Although Robert Venturi became famous for challenging modernist minimalism in his 1966 book, he had ironically launched his early career in the office of leading modernist Eero Saarinen.","D":"Modernist architects rejected historical ornament in favor of strict minimalism until Robert Venturi published his influential 1966 book."}$qs$::jsonb,
    'C',
    $qs$Choice C captures the unexpected irony by contrasting Venturi's anti-modernist critique in his 1966 book with his early apprenticeship under modernist master Eero Saarinen. Choices A and B omit Saarinen and the irony, while Choice D omits Venturi's personal background.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000033'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- During the fourteenth-century Black Death, European cities lost roughly 30 to 50 percent of their populations.
- Surviving agricultural laborers became scarce relative to available farmland.
- Between 1350 and 1400, real wages for English farmworkers rose by roughly 40 to 60 percent.
- Economic historians note that higher earnings enabled many peasants to purchase land or demand lower rents.$qs$,
    $qs$The student wants to explain the economic impact of Black Death population losses on surviving English farmworkers using specific figures from the notes. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Because the Black Death killed 30 to 50 percent of Europe's urban residents, labor became scarce and real wages for English farmworkers jumped 40 to 60 percent between 1350 and 1400.","B":"Between 1350 and 1400, many English peasants used higher wages to buy farmland or negotiate lower rents with landlords.","C":"During the fourteenth century, the Black Death reduced European city populations by 30 to 50 percent, creating widespread demographic upheaval.","D":"Real wages for English farmworkers increased significantly during the late fourteenth century as farmland sat uncultivated."}$qs$::jsonb,
    'A',
    $qs$Choice A links the cause (30 to 50 percent population loss causing labor scarcity) directly to its economic impact on English farmworkers using both specific figures (40 to 60 percent wage increase between 1350 and 1400). Choice B omits the cause and wage percentages; Choice C omits the wage impact on farmworkers; and Choice D omits all quantitative figures.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000034'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- Stradivarius violins crafted around 1700 remain prized for their projection and tonal warmth.
- Dendrochronology determines a violin's age by measuring annual growth-ring widths in its spruce top plate.
- Researcher Henri Grissino-Mayer compared Stradivarius ring patterns with European climate records.
- He found that the spruce trees grew during the Maunder Minimum (1645–1715), a cold period that produced unusually dense, uniform wood.$qs$,
    $qs$The student wants to introduce Henri Grissino-Mayer's research and explain how a cold climate period may account for Stradivarius violins' acoustic reputation. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Henri Grissino-Mayer studied European climate records from the Maunder Minimum, a cold period lasting from 1645 to 1715.","B":"Dendrochronology measures the width of annual growth rings in a violin's spruce top plate to establish when the tree was felled.","C":"Stradivarius violins built around 1700 are celebrated by musicians today for their remarkable tonal warmth and projection.","D":"Using dendrochronology to match violin growth rings with climate records, Henri Grissino-Mayer found that Stradivarius spruce grew during the cold Maunder Minimum (1645–1715), yielding dense, uniform wood linked to the instruments' prized tone."}$qs$::jsonb,
    'D',
    $qs$Choice D introduces Grissino-Mayer and his tree-ring/climate method, identifies the cold Maunder Minimum (1645–1715), and connects that climate to the dense, uniform wood behind Stradivarius violins' acoustic reputation. Choices A, B, and C each cover only one isolated detail.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000035'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- In 1911, archaeologist Hiram Bingham publicized Machu Picchu, an Inca citadel in the Peruvian Andes.
- Local Quechua farmer Melchor Arteaga actually guided Bingham to the overgrown stone ruins.
- Earlier maps from 1874 indicate that German prospector Augusto Berns had already marked the site decades before Bingham arrived.
- Today, historians emphasize that Machu Picchu was never truly 'lost' to indigenous Andean communities.$qs$,
    $qs$The student wants to challenge the claim that Hiram Bingham 'discovered' Machu Picchu by highlighting an earlier chronology and local knowledge. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Although Hiram Bingham publicized Machu Picchu in 1911, local farmer Melchor Arteaga guided him there and an 1874 map shows Augusto Berns had already marked the site decades earlier.","B":"In 1911, archaeologist Hiram Bingham traveled into the Peruvian Andes to document the overgrown Inca citadel of Machu Picchu.","C":"Today, historians recognize that Machu Picchu was an important Inca site located high in the Peruvian Andes.","D":"Quechua farmer Melchor Arteaga knew the location of Machu Picchu's stone ruins and led Hiram Bingham up the mountain in 1911."}$qs$::jsonb,
    'A',
    $qs$Choice A directly challenges the 'discovery' narrative using both required elements: local knowledge (Melchor Arteaga guiding Bingham) and earlier chronology (the 1874 map showing Augusto Berns had marked the site decades earlier). Choices B and C omit both elements, and Choice D omits the 1874 map chronology.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000036'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- Mycelium is the branching underground network of fungal threads that forms mushrooms.
- Materials engineers grow mycelium on agricultural waste such as hemp hulls inside custom molds.
- After heat-drying, the resulting composite weighs roughly one-tenth as much as standard concrete and insulates heat effectively.
- Unlike expanded polystyrene foam, mycelium composites biodegrade in soil within several weeks.$qs$,
    $qs$The student wants to introduce mycelium composites to readers unfamiliar with mycelium and highlight an environmental advantage over polystyrene foam. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Materials engineers cultivate mycelium on hemp hulls inside custom molds to produce lightweight building panels.","B":"Grown from mycelium—the branching underground network of fungal threads—these heat-dried composites offer an eco-friendly edge over polystyrene foam by biodegrading in soil within weeks.","C":"Heat-dried mycelium composites weigh only one-tenth as much as standard concrete and provide strong thermal insulation.","D":"Unlike expanded polystyrene foam, agricultural waste materials such as hemp hulls break down quickly in soil."}$qs$::jsonb,
    'B',
    $qs$Choice B defines mycelium for unfamiliar readers ('the branching underground network of fungal threads') and highlights the environmental advantage over polystyrene foam (biodegrading in soil within weeks). Choices A and C omit both the definition and the comparison to polystyrene, while Choice D misattributes biodegradability to raw hemp hulls rather than mycelium composites.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000037'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- Around 300 BCE, the Zapotec state built Monte Albán atop a leveled mountain ridge in Oaxaca, Mexico.
- Surveys of Monte Albán's central plaza reveal carved stone slabs depicting defeated captives.
- By contrast, the contemporaneous city of Teotihuacan in central Mexico featured grid-planned apartment compounds and few portraits of individual rulers.
- Archaeologists infer that Monte Albán and Teotihuacan organized political authority differently.$qs$,
    $qs$The student wants to contrast the archaeological evidence from Monte Albán and Teotihuacan to show how their political cultures differed. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Built around 300 BCE atop a mountain ridge in Oaxaca, the Zapotec capital of Monte Albán centered on a large public plaza.","B":"Both Monte Albán and Teotihuacan were influential urban centers in ancient Mexico around 300 BCE.","C":"Teotihuacan in central Mexico was organized around grid-planned apartment compounds and largely lacked portraits of individual rulers.","D":"Whereas Monte Albán's central plaza displayed carved slabs of defeated captives, Teotihuacan emphasized grid-planned apartment compounds with few depictions of individual rulers, pointing to distinct forms of political authority."}$qs$::jsonb,
    'D',
    $qs$Choice D contrasts specific archaeological evidence from both cities (Monte Albán's captive carvings vs. Teotihuacan's apartment grids and scarcity of ruler portraits) and connects that contrast to their different political cultures. Choices A and C examine only one city each, and Choice B emphasizes similarity rather than difference.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000038'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- Hydrologist Luna Leopold studied river meanders across North America in the 1960s.
- He measured how water velocity increases along the outer bank of a bend and slows along the inner bank.
- Faster outer-bank flow erodes soil, while slower inner-bank flow deposits sand and silt.
- Over decades, this twin process causes river channels to migrate sideways across floodplains rather than stay straight.$qs$,
    $qs$The student wants to explain the physical cause of river meander migration based on Luna Leopold's findings. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Hydrologist Luna Leopold researched how river meanders behaved across North America during the 1960s.","B":"According to Luna Leopold's measurements, rivers migrate sideways across floodplains because faster flow erodes soil along outer bends while slower flow deposits sediment along inner bends.","C":"Over decades, winding rivers gradually shift their courses across broad floodplains rather than remaining in straight channels.","D":"Water moving through a river bend travels at different speeds along the outer bank and the inner bank."}$qs$::jsonb,
    'B',
    $qs$Choice B attributes the explanation to Leopold and lays out the exact physical cause of sideways migration: faster outer-bank flow causes erosion while slower inner-bank flow causes deposition. Choices A, C, and D omit either the erosion/deposition mechanism or the resulting migration.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000039'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- Eighteenth-century botanist Jeanne Baret disguised herself as a man to join Louis-Antoine de Bougainville's 1766 circumnavigation.
- French naval regulations barred women from boarding expedition ships.
- Collecting thousands of plant specimens across South America and the Pacific, Baret documented a vibrant tropical vine in Brazil.
- She named the genus Bougainvillea after the expedition's commander, and it remains a popular ornamental plant today.$qs$,
    $qs$The student wants to explain why Jeanne Baret used a disguise in 1766 and mention a lasting botanical contribution from her voyage. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"To bypass French naval rules banning women from ships in 1766, Jeanne Baret disguised herself as a man and went on to collect thousands of specimens, including the Brazilian vine she named Bougainvillea.","B":"Jeanne Baret joined Louis-Antoine de Bougainville's 1766 expedition and gathered thousands of plant specimens across South America and the Pacific.","C":"The popular ornamental vine Bougainvillea was first documented in Brazil during Louis-Antoine de Bougainville's 1766 expedition.","D":"French naval regulations in the eighteenth century prohibited women from sailing aboard official exploration vessels."}$qs$::jsonb,
    'A',
    $qs$Choice A covers both parts of the goal: it explains why Baret wore a disguise (naval rules barring women) and cites her lasting botanical contribution (documenting and naming Bougainvillea). Choice B omits why she used a disguise and omits Bougainvillea; Choice C omits Baret and the disguise; and Choice D mentions only the regulation.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000040'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- Traditional indigo dyeing requires synthetic reducing agents to dissolve pigment in alkaline vats.
- Textile artist and chemist Aboubakar Fofana revives traditional West African fermented indigo vats in Mali.
- Fofana uses naturally occurring wood-ash lye and crushed leaves from native Lonchocarpus cyanescens vines.
- His fermented vats produce twelve distinct shades of blue without toxic chemical runoff.$qs$,
    $qs$The student wants to contrast Aboubakar Fofana's dyeing method with conventional industrial indigo dyeing. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Aboubakar Fofana works in Mali, where he revives traditional West African indigo fermentation techniques.","B":"Using wood-ash lye and crushed native vine leaves, Aboubakar Fofana achieves twelve shades of blue in Mali.","C":"Whereas conventional indigo dyeing relies on synthetic reducing agents, Aboubakar Fofana ferments native vine leaves with wood-ash lye to produce twelve blue shades without toxic runoff.","D":"Conventional indigo dyeing dissolves pigment in alkaline vats with the help of synthetic reducing agents."}$qs$::jsonb,
    'C',
    $qs$Choice C explicitly contrasts conventional dyeing (synthetic reducing agents) with Fofana's method (fermenting native vine leaves and wood-ash lye) and highlights the resulting pollution-free shades of blue. Choices A and B describe only Fofana's process, and Choice D describes only conventional dyeing.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000041'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'medium',
    $qs$While researching a topic, a student has taken the following notes:
- Exoplanet 55 Cancri e orbits a sunlike star every 18 hours, resulting in surface temperatures near 2,400 degrees Celsius.
- Astronomers long debated whether the rocky super-Earth retained any atmosphere despite intense stellar radiation.
- In 2024, infrared spectra from the James Webb Space Telescope detected carbon monoxide and carbon dioxide gases above the planet.
- Researchers propose that magma oceans constantly outgas new atmosphere to replace gas stripped away by the star.$qs$,
    $qs$The student wants to present the 2024 finding on 55 Cancri e and explain how scientists account for it despite the planet's extreme conditions. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Exoplanet 55 Cancri e completes an orbit every 18 hours and reaches scorching surface temperatures near 2,400 degrees Celsius.","B":"Scientists long wondered whether 55 Cancri e could hold onto any gases while orbiting so close to its sunlike star.","C":"In 2024, the James Webb Space Telescope used infrared spectra to analyze the atmosphere of the rocky super-Earth 55 Cancri e.","D":"Although intense radiation at 2,400 degrees Celsius strips gas from 55 Cancri e, 2024 JWST observations detected carbon monoxide and carbon dioxide—likely replenished continually by outgassing magma oceans."}$qs$::jsonb,
    'D',
    $qs$Choice D states the 2024 JWST finding (carbon monoxide and carbon dioxide gases) and provides scientists' explanation for how the atmosphere persists despite extreme heat and radiation (continual outgassing from magma oceans). Choices A, B, and C omit either the 2024 gas detection or the magma-ocean explanation.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000042'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'hard',
    $qs$While researching a topic, a student has taken the following notes:
- In the early 1900s, foresters routinely suppressed every wildfire in western US pine forests.
- Ponderosa pines naturally evolved thick, fire-resistant bark that shields mature trunks from low-intensity ground fires.
- Decades of fire suppression allowed shade-tolerant fir saplings and dead needles to accumulate into dense 'ladder fuels.'
- When fires eventually ignited in those overgrown stands, flames climbed the ladder fuels into tree canopies, turning mild burns into catastrophic crown fires.$qs$,
    $qs$The student wants to explain the unintended irony of early twentieth-century fire suppression in ponderosa pine forests. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Although mature ponderosa pines have thick bark that withstands low-intensity ground fires, early twentieth-century foresters extinguished every blaze.","B":"Decades of extinguishing wildfires allowed fir saplings and dead needles to build up beneath mature ponderosa pines.","C":"By extinguishing all wildfires to protect western forests, early foresters allowed dense ladder fuels to accumulate—ironically transforming naturally mild ground burns into catastrophic canopy fires.","D":"When flames reach dense stands of fir saplings and pine needles, low-intensity burns can spread rapidly upward into forest canopies."}$qs$::jsonb,
    'C',
    $qs$Choice C captures the full causal irony: foresters suppressed fires to protect the woods, yet that policy created ladder fuels that turned naturally mild burns into catastrophic crown fires. Choice A states the bark adaptation and suppression policy without explaining the catastrophic outcome; Choice B omits the resulting crown fires; and Choice D omits the fire-suppression policy that caused the fuel buildup.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000043'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'hard',
    $qs$While researching a topic, a student has taken the following notes:
- Classical Chinese landscape paintings use ink washes on silk or paper to suggest vast mountain mists without linear perspective.
- Instead of a single fixed viewpoint, painters employ 'shifting perspective,' guiding viewers' eyes upward along winding paths.
- Nineteenth-century European Impressionists often painted outdoors from a single vantage point to capture momentary sunlight.
- Art historian Wen Fong notes that Chinese scroll paintings invite slow, sequential travel rather than an instantaneous glance.$qs$,
    $qs$The student wants to contrast how viewers visually experience a classical Chinese landscape scroll versus a European Impressionist painting, incorporating Wen Fong's observation. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Classical Chinese landscape painters avoided linear perspective and instead used ink washes on silk or paper to evoke misty mountains.","B":"Whereas European Impressionists painted from a single vantage point to capture an instantaneous moment of light, classical Chinese scrolls use shifting perspective to invite what art historian Wen Fong calls slow, sequential visual travel.","C":"Art historian Wen Fong observes that classical Chinese landscape scrolls reward viewers who examine ink washes slowly along winding paths.","D":"Unlike nineteenth-century Impressionists who worked outdoors, classical Chinese artists depicted mountains from multiple shifting viewpoints."}$qs$::jsonb,
    'B',
    $qs$Choice B directly contrasts the viewer's visual experience of both traditions (a single vantage point / instantaneous moment vs. shifting perspective / slow, sequential travel) and attributes the insight to Wen Fong. Choices A and C address only Chinese scrolls, and Choice D focuses on where artists worked (outdoors vs. shifting viewpoints) while omitting Wen Fong's observation about viewer experience.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000044'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'hard',
    $qs$While researching a topic, a student has taken the following notes:
- In 1986, economists studied child-care pickups at ten Israeli daycares where parents frequently arrived late.
- When researchers introduced a small monetary fine for late pickups, tardiness surprisingly nearly doubled.
- Behavioral economists Uri Gneezy and Aldo Rustichini explained that the fine replaced a moral obligation with a market transaction.
- Once parents viewed lateness as a service they could buy cheaply, social guilt vanished—and tardiness stayed high even after the fine was canceled.$qs$,
    $qs$The student wants to highlight the counterintuitive result of the 1986 daycare study and summarize Gneezy and Rustichini's psychological explanation. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"According to Uri Gneezy and Aldo Rustichini, introducing a small late-pickup fine at Israeli daycares unexpectedly nearly doubled tardiness because parents treated the fee as a purchasable service rather than a moral failing.","B":"When Israeli daycares canceled a small monetary fine for late pickups, parents continued arriving late to collect their children.","C":"Economists studying ten Israeli daycares in 1986 discovered that parents frequently arrived late even before penalties existed.","D":"In 1986, Uri Gneezy and Aldo Rustichini argued that social guilt usually motivates parents to pick up children on time when no market price is attached."}$qs$::jsonb,
    'A',
    $qs$Choice A captures both the counterintuitive result (introducing a fine nearly doubled tardiness) and Gneezy and Rustichini's explanation (replacing moral obligation with a market transaction/purchasable service). Choice B mentions only the aftermath after cancellation; Choice C omits the fine and explanation; and Choice D omits the surprising doubling of lateness.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000045'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'hard',
    $qs$While researching a topic, a student has taken the following notes:
- The Antikythera mechanism is a corroded bronze gearwork recovered from a Roman-era shipwreck off Greece in 1901.
- For decades, historians assumed the 2,100-year-old artifact was a simple astrolabe for measuring star altitudes.
- In 2006, Tony Freeth's team used high-resolution X-ray tomography to peer inside thirty surviving interlocking bronze gears.
- The scans revealed that the device mechanically modeled lunar anomalies, eclipse cycles, and the four-year Olympiad calendar.$qs$,
    $qs$The student wants to emphasize how a new imaging methodology overturned earlier assumptions about the Antikythera mechanism's capabilities. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Recovered from a shipwreck in 1901, the 2,100-year-old Antikythera mechanism contains thirty interlocking bronze gears.","B":"Long dismissed as a simple astrolabe, the Antikythera mechanism was revealed by Tony Freeth's 2006 X-ray tomography scans to be a complex geared device modeling lunar anomalies, eclipses, and Olympiad cycles.","C":"Historians in the twentieth century mistakenly believed the Antikythera mechanism was used only to measure star altitudes.","D":"Using high-resolution X-ray tomography in 2006, Tony Freeth's research team inspected the internal gears of a shipwrecked bronze artifact."}$qs$::jsonb,
    'B',
    $qs$Choice B combines all required parts: the earlier assumption ('simple astrolabe'), the new methodology (2006 X-ray tomography scans), and the overturned capabilities it revealed (modeling lunar anomalies, eclipses, and Olympiad cycles). Choice A omits the imaging method and prior assumption; Choice C omits the 2006 scans and newly discovered capabilities; and Choice D omits both the prior assumption and what the scans revealed.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000046'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'hard',
    $qs$While researching a topic, a student has taken the following notes:
- Classic Italian violin varnish is famously luminous, yet chemical tests once failed to explain why it clung smoothly to maple backs.
- Chemist Jean-Philippe Echard analyzed five Stradivarius instruments using synchrotron micro-spectroscopy.
- He detected no exotic resins in the outer coat; instead, he found a thin priming layer of protein-rich animal glue and mineral oil beneath standard pine resin.
- That hidden undercoat sealed the wood pores and prevented outer varnish from sinking unevenly into the grain.$qs$,
    $qs$The student wants to explain Jean-Philippe Echard's finding about Stradivarius varnish to an audience unfamiliar with the puzzle researchers faced. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Chemists long struggled to explain why Stradivarius varnish appeared so uniform until Jean-Philippe Echard used micro-spectroscopy to discover a hidden primer of animal glue and mineral oil sealing the wood beneath ordinary pine resin.","B":"Jean-Philippe Echard examined five Stradivarius violins with synchrotron micro-spectroscopy and found no exotic resins in their outer coatings.","C":"Stradivarius violins owe their luminous appearance to a priming layer made of protein-rich animal glue and mineral oil.","D":"By sealing maple wood pores, an undercoat prevents outer varnish from sinking unevenly into the violin's grain."}$qs$::jsonb,
    'A',
    $qs$Choice A establishes the puzzle for unfamiliar readers (why Stradivarius varnish clung so smoothly and uniformly) and explains Echard's discovery (a hidden primer of animal glue and mineral oil beneath ordinary pine resin). Choice B stops at the absence of exotic resins without explaining what solved the puzzle; Choice C omits Echard and the prior mystery; and Choice D states only the general mechanism without naming Echard or Stradivarius violins.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000047'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'hard',
    $qs$While researching a topic, a student has taken the following notes:
- In 1929, Edwin Hubble measured galaxy redshifts and concluded that the universe was expanding.
- Two years earlier, in 1927, Belgian physicist Georges Lemaître had published equations deriving the expanding universe from Einstein's general relativity.
- Lemaître's 1927 paper appeared in French in a relatively obscure Brussels journal, leaving English-speaking astronomers unaware of it.
- In 2018, the International Astronomical Union voted to rename the expansion law the Hubble–Lemaître law.$qs$,
    $qs$The student wants to clarify an overlooked chronology in cosmology and note how the scientific community later addressed it. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Georges Lemaître published equations for an expanding universe in a 1927 French-language Brussels journal based on Einstein's general relativity.","B":"Because Georges Lemaître wrote in French in 1927, English-speaking astronomers remained unfamiliar with his general-relativity equations.","C":"In 2018, the International Astronomical Union voted to honor both Edwin Hubble and Georges Lemaître for their contributions to astronomy.","D":"Although Edwin Hubble popularized cosmic expansion in 1929, Georges Lemaître had derived the expansion two years earlier in an obscure French journal—an oversight the International Astronomical Union recognized in 2018 by renaming it the Hubble–Lemaître law."}$qs$::jsonb,
    'D',
    $qs$Choice D accurately sets out the overlooked chronology (Lemaître derived cosmic expansion in 1927, two years before Hubble's 1929 measurements, in an obscure French journal) and notes how the IAU later addressed it (renaming it the Hubble–Lemaître law in 2018). Choices A, B, and C each omit either Hubble's 1929 timing or the 2018 renaming.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000048'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'hard',
    $qs$While researching a topic, a student has taken the following notes:
- Mangroves are salt-tolerant coastal trees whose tangled prop roots trap sediment along tropical shorelines.
- Ecologists compared storm damage in neighboring villages in Odisha, India, during the 1999 super cyclone.
- Villages shielded by wide mangrove belts experienced less than half the housing destruction of villages behind cleared coastal dikes.
- Researchers warn that shrimp-farm expansion has cleared over a third of global mangrove area since 1980.$qs$,
    $qs$The student wants to use quantitative evidence from Odisha to argue for conserving mangroves, while noting a current threat to these ecosystems. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Mangroves are salt-tolerant tropical trees whose prop roots stabilize shorelines, yet shrimp farms have cleared over a third of them globally since 1980.","B":"During India's 1999 super cyclone, Odisha villages buffered by mangroves suffered less than half the housing destruction of villages behind cleared dikes—underscoring why conserving mangroves matters as shrimp farming has erased over a third of them since 1980.","C":"In 1999, villages in Odisha, India, protected by mangrove forests fared significantly better during a super cyclone than villages behind cleared coastal dikes.","D":"Because shrimp-farm expansion cleared more than a third of mangrove forests after 1980, coastal villages in India lost vital storm barriers."}$qs$::jsonb,
    'B',
    $qs$Choice B delivers the quantitative Odisha storm evidence ('less than half the housing destruction'), connects it to an argument for conservation, and specifies the current threat ('shrimp farming has erased over a third of them since 1980'). Choice A omits the Odisha storm evidence; Choice C omits the quantitative 'less than half' figure and the shrimp-farming threat; and Choice D misstates the notes by claiming Odisha villages had already lost their mangroves.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000049'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'hard',
    $qs$While researching a topic, a student has taken the following notes:
- Traditional lithium-ion battery recycling shreds spent cells and melts metals at temperatures above 1,400 degrees Celsius.
- High-heat smelting recovers cobalt and nickel effectively but burns off lithium into toxic slag and consumes vast energy.
- Direct recycling processes instead separate cathode powders using mild solvents at room temperature and restore their crystal structure.
- Pilot tests show direct recycling cuts greenhouse-gas emissions by roughly 50 percent compared with smelting while preserving battery-grade lithium.$qs$,
    $qs$The student wants to explain why direct recycling is both less destructive and lower-emission than conventional smelting, using specific evidence from the notes. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"Conventional lithium-ion battery smelting heats shredded cells above 1,400 degrees Celsius to extract cobalt and nickel.","B":"Direct recycling separates battery cathode powders using mild solvents at room temperature without requiring extreme heat.","C":"Instead of burning off lithium into toxic slag above 1,400 degrees Celsius like smelting, room-temperature direct recycling restores cathode crystals intact and cuts greenhouse-gas emissions by roughly 50 percent.","D":"Pilot tests demonstrate that direct recycling reduces emissions by roughly 50 percent compared with older methods of extracting nickel and cobalt."}$qs$::jsonb,
    'C',
    $qs$Choice C contrasts both processes specifically: it shows why direct recycling is less destructive (preserving cathode crystals/lithium at room temperature instead of burning lithium into toxic slag above 1,400°C) and lower-emission (cutting greenhouse gases by roughly 50 percent). Choices A, B, and D each leave out either the 50 percent emission reduction, the lithium/slag destruction contrast, or the smelting comparison.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d015-000000000050'::uuid,
    'reading_writing',
    $qs$Expression of Ideas$qs$,
    $qs$Rhetorical Synthesis$qs$,
    'hard',
    $qs$While researching a topic, a student has taken the following notes:
- In 1936, linguist Benjamin Lee Whorf studied Hopi verb tense and argued that the Hopi language lacks a concept of linear time.
- Whorf claimed speakers' native grammar rigidly determines how they perceive physical reality.
- Later Hopi linguist Ekkehart Malotki documented hundreds of Hopi temporal expressions, metaphors, and calendars in a 1983 study.
- Modern cognitive scientists favor a milder hypothesis: language habits can nudge attention without imprisoning thought.$qs$,
    $qs$The student wants to summarize how empirical linguistics refuted Benjamin Lee Whorf's strong claim about the Hopi language and shifted modern consensus. Which choice most effectively uses relevant information from the notes to accomplish this goal?$qs$,
    $qs${"A":"In 1936, linguist Benjamin Lee Whorf argued that grammar rigidly shapes perception because he believed the Hopi language lacked linear time.","B":"Ekkehart Malotki's 1983 documentation of hundreds of Hopi temporal expressions refuted Benjamin Lee Whorf's 1936 claim that Hopi lacks linear time, helping shift modern consensus toward the view that language nudges attention rather than imprisoning thought.","C":"Modern cognitive scientists generally agree that the grammar of a speaker's native language nudges attention without strictly determining perception.","D":"Although Ekkehart Malotki published a 1983 study on Hopi calendars and metaphors, Benjamin Lee Whorf had earlier argued that language determines thought."}$qs$::jsonb,
    'B',
    $qs$Choice B fulfills every aspect of the goal: it identifies Whorf's strong 1936 claim, explains how Malotki's 1983 empirical documentation refuted it, and summarizes the resulting shift in modern consensus. Choice A states only Whorf's claim; Choice C states only modern consensus; and Choice D fails to show that Malotki's evidence refuted Whorf or shifted modern consensus.$qs$,
    false,
    NULL
  )
ON CONFLICT (id) DO NOTHING;
