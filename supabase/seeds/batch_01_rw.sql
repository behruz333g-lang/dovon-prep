-- =============================================================================
-- Dovon Prep — 300-Question Bank: Batch 1 (50 Reading & Writing Questions)
-- Domains: Craft and Structure (40: 14E, 13M, 13H) + Information and Ideas (10: 3E, 4M, 3H)
-- IDs: 00000000-0000-4000-b001-000000000001 .. 00000000-0000-4000-b001-000000000050
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
-- === CRAFT AND STRUCTURE: EASY (0001 - 0014) ===
(
  $seed$00000000-0000-4000-b001-000000000001$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$Marine biologist Dr. Elena Vasquez expected the newly mapped coral reef off Belize to show severe bleaching after the warm summer. Instead, surveys revealed vibrant colonies thriving in deep-water currents, an outcome that ____ her team's earlier assumption that the reef was already in irreversible decline.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "validated", "B": "duplicated", "C": "contradicted", "D": "imitated"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: finding thriving coral colonies directly opposes ("contradicted") the earlier assumption of irreversible decline. A ("validated") is the strongest trap because it reverses the "Instead" contrast in the sentence.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000002$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$Although early wooden bicycles lacked pedals and brakes, they still attracted curious riders in nineteenth-century Paris. Critics dismissed the contraptions as a brief craze, predicting the trend would prove ____ once the novelty of coasting through public parks wore off.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "formidable", "B": "perpetual", "C": "indispensable", "D": "ephemeral"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: "ephemeral" means short-lived, matching "a brief craze" and "once the novelty... wore off." B ("perpetual") means permanent and reverses the critics' skeptical prediction.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000003$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$During the restoration of a seventeenth-century botanical atlas, conservators noticed that iron-gall ink had eaten tiny holes through several leaves. Rather than replacing the damaged pages, the curator opted to ____ the surviving paper fibers with translucent mulberry tissue so readers could still view the original script.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "discard", "B": "obscure", "C": "reinforce", "D": "engrave"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: applying translucent tissue stabilizes and strengthens ("reinforce") fragile fibers without hiding the ink. B ("obscure") contradicts the goal of keeping the original script readable.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000004$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$In many arid mountain valleys, spring snowmelt arrives in a sudden rush that overwhelms dry riverbeds. By constructing small stone check dams along upper gullies, local farmers slow runoff and allow moisture to seep underground, thereby turning a destructive flood into a ____ water reserve.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "hazardous", "B": "negligible", "C": "dependable", "D": "erratic"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: slowing destructive runoff so moisture recharges the ground converts an unpredictable threat into a steady ("dependable") reserve. D ("erratic") describes the flood before the dams were built, not the resulting reserve.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000005$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$Though composer Clara Ruiz spent four decades teaching conservatory students, she rarely promoted her own chamber pieces. Consequently, her string quartets remained ____ outside her hometown until a student ensemble recorded the complete cycle in 2018.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "flamboyant", "B": "controversial", "C": "ubiquitous", "D": "obscure"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: because Ruiz rarely promoted her work, her quartets stayed little known ("obscure") beyond her hometown. C ("ubiquitous") means found everywhere and contradicts the contrast with the later 2018 recording.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000006$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$The following passage is from a 1924 essay on urban parks: "A neighborhood square need not boast marble fountains to earn the affection of its residents; even a modest plot of clover and three shady elms can anchor daily community life." As used in the text, what does "anchor" most nearly mean?$seed$,
  $seed$As used in the text, what does the word "anchor" most nearly mean?$seed$,
  $seed${"A": "restrain", "B": "abandon", "C": "stabilize", "D": "measure"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: a neighborhood square grounds and gives a steady center to ("stabilize") community gatherings. A ("restrain") captures the literal holding-back sense of a ship's anchor rather than the social sense in the passage.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000007$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$Before launching their acoustic survey of nocturnal frogs, researchers calibrated every microphone in a soundproof chamber. This precaution ensured that differences in recorded call volume reflected genuine changes in amphibian behavior rather than ____ flaws in the equipment.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "intentional", "B": "beneficial", "C": "inadvertent", "D": "transparent"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: calibration prevents unintended technical errors ("inadvertent" flaws) from distorting measurements. A ("intentional") makes no sense because equipment flaws in scientific testing are accidental, not planned.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000008$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$easy$seed$,
  $seed$In traditional Kyoto carpentry, master builders join cedar beams using interlocking mortise-and-tenon joints without a single iron nail. Because wood expands in humid summers and contracts in dry winters, rigid nails can loosen or split timber over decades. Interlocking joints, by contrast, flex slightly with seasonal shifts, allowing historic temples to endure centuries of weather and tremors.$seed$,
  $seed$Which choice best states the main purpose of the text?$seed$,
  $seed${"A": "To describe the training required to become a master carpenter in Kyoto", "B": "To argue that modern steel construction is inferior to ancient timber architecture", "C": "To trace how iron nails replaced wooden pegs in nineteenth-century Japan", "D": "To explain why nail-free wooden joinery helps traditional buildings remain durable"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the passage explains how interlocking wooden joints flex with humidity changes and outlast rigid iron nails. B goes too far by attacking all modern steel construction, which is never mentioned.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000009$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$easy$seed$,
  $seed$Astronomers once assumed that rogue planets—worlds drifting through space without orbiting a star—were rare accidents. Using sensitive infrared telescopes that detect faint internal heat, a 2023 survey spotted more than seventy free-floating gas giants inside a single nearby star-forming cloud. Scientists now suspect our galaxy may hold billions of these starless worlds.$seed$,
  $seed$Which choice best states the main purpose of the text?$seed$,
  $seed${"A": "To compare the orbits of gas giants in our solar system with those of comets", "B": "To prove that rogue planets can support liquid water on their surfaces", "C": "To explain how infrared telescopes are manufactured for space missions", "D": "To summarize new telescope observations that revised estimates of rogue planet abundance"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the text describes how a 2023 infrared survey overturned the old view that rogue planets were rare. B introduces liquid water, which is unsupported by the text.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000010$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$easy$seed$,
  $seed$When the museum opened its new textile gallery, curators noticed visitors walking past medieval tapestries in under ten seconds. To encourage closer inspection, the staff installed magnifying lenses on movable arms beside three woven panels and added audio clips detailing how natural dyes were brewed. Within a month, average viewing time per tapestry nearly tripled.$seed$,
  $seed$Which choice best states the main purpose of the text?$seed$,
  $seed${"A": "To critique visitors' lack of interest in medieval European history", "B": "To explain the chemical composition of medieval natural fabric dyes", "C": "To describe an exhibition adjustment that increased visitor engagement with tapestries", "D": "To compare attendance figures across different departments of the museum"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: the passage recounts a problem (quick walk-bys), the curators' intervention (magnifying lenses and audio), and the result (tripled viewing time). A imposes harsh criticism absent from the neutral passage.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000011$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$easy$seed$,
  $seed$At dawn, market botanist Tariq Mansour sorts bundles of wild thyme harvested from hillside terraces. Rather than bundling stems at random, he separates plants grown on sunlit limestone slopes from those gathered beside shaded irrigation ditches. Sun-baked thyme carries sharper essential oils favored by bakers, whereas ditch-grown sprigs remain tender enough for delicate salads.$seed$,
  $seed$Which choice best describes the function of the underlined detail about sunlit slopes and shaded ditches ("Rather than bundling... irrigation ditches")?$seed$,
  $seed${"A": "To introduce a historical legend about Kyoto and Mediterranean herb markets", "B": "To criticize farmers who neglect irrigation on hillside terraces", "C": "To argue that shaded thyme is commercially worthless", "D": "To illustrate how local growing conditions shape the culinary traits of the herb"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: separating sunlit and shaded plants sets up the explanation of how growing environment produces distinct flavors and textures. C contradicts the passage, which says ditch-grown thyme is suited for delicate salads.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000012$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Cross-Text Connections$seed$, $seed$easy$seed$,
  $seed$Text 1: Urban planner Nadia Okafor argues that protected bike lanes always reduce neighborhood traffic congestion because commuters quickly abandon private cars once safe cycling paths appear.
Text 2: In a five-year study of three mid-sized cities, transit researcher Daniel Choi found that protected bike lanes doubled bicycle trips only when paired with reliable bus connections; in car-dependent suburbs lacking transit links, road congestion remained unchanged.$seed$,
  $seed$Based on the texts, how would Daniel Choi (Text 2) most likely respond to Nadia Okafor's claim in Text 1?$seed$,
  $seed${"A": "By agreeing that bike lanes eliminate traffic congestion regardless of local transit", "B": "By arguing that cities should remove existing bike lanes in suburbs", "C": "By noting that bike lanes alone do not consistently reduce congestion without transit support", "D": "By suggesting that commuters prefer driving even when bus service is frequent"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: Choi's findings qualify Okafor's universal claim ("always reduce"), showing congestion only fell when reliable transit was also present. A ignores Choi's counterexample in car-dependent suburbs.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000013$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$Every spring, thousands of sandhill cranes pause along Nebraska's Platte River to replenish fat reserves before flying north to Arctic nesting grounds. Conservationists warn that even modest diversions of river water could ____ this vital stopover, forcing exhausted birds to continue migration without adequate fuel.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "authenticate", "B": "embellish", "C": "consolidate", "D": "jeopardize"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: "jeopardize" means put at risk, fitting the warning that water diversions threaten the cranes' stopover. C ("consolidate") implies strengthening, which contradicts the conservationists' concern.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000014$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$Though the novelist's debut detective story relied on brisk dialogue and familiar courtroom twists, her second book adopts a far more ____ pace, devoting entire chapters to quiet walks through foggy harbor streets before revealing a single clue.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "frantic", "B": "abrupt", "C": "deliberate", "D": "boisterous"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: "deliberate" means unhurried and measured, contrasting with the "brisk" pace of her debut. A ("frantic") reverses the contrast completely.$seed$,
  false, NULL
),

-- === CRAFT AND STRUCTURE: MEDIUM (0015 - 0027) ===
(
  $seed$00000000-0000-4000-b001-000000000015$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$Geologists analyzing core samples from an ancient lakebed discovered thin bands of volcanic ash interspersed with pollen grains. Because volcanoes erupt over days while forests shift over centuries, the ash layers act as ____ chronological markers that let scientists align climate records across distant continents to the exact same year.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "ambiguous", "B": "redundant", "C": "precise", "D": "transient"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: aligning records "to the exact same year" requires exact ("precise") chronological markers. D ("transient") is a tempting distractor because eruptions are brief, yet the ash layer itself persists as an exact marker.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000016$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$Public health campaigns often assume that distributing detailed pamphlets automatically changes daily habits. Yet behavioral economist Dr. Samira Haddad demonstrates that without removing practical barriers—such as long clinic wait times—informational brochures alone yield ____ improvements in vaccination uptake.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "unanimous", "B": "sweeping", "C": "irreversible", "D": "marginal"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: "marginal" means slight or minimal, fitting Haddad's finding that brochures alone have little impact unless practical barriers are removed. B ("sweeping") reverses the skeptical "Yet" contrast.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000017$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$When textile historian Mei-Ling Zhou examined fragments of Han-dynasty silk, she noted that the weave's golden sheen could not be explained by mineral dye alone. Microscopic imaging showed traces of microscopic mica flakes intentionally dusted onto the thread to ____ its natural luster under candlelight.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "diminish", "B": "conceal", "C": "augment", "D": "neutralize"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: "augment" means increase or enhance, explaining why reflective mica flakes were dusted onto silk to boost its golden sheen. A ("diminish") and B ("conceal") oppose the goal of creating luster.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000018$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$Critics initially praised the city council's transit proposal for its clear budget targets, yet closer reading revealed ____ language regarding who would maintain rural bus shelters. Because neither the county nor private contractors were explicitly assigned responsibility, repairs stalled for months.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "lucid", "B": "dogmatic", "C": "exhaustive", "D": "equivocal"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: "equivocal" means vague or open to multiple interpretations, explaining why responsibility remained unassigned. A ("lucid") means clear, matching the first clause rather than the "yet" contrast.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000019$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$In arid grasslands, burrowing prairie dogs clip tall weeds around their mounds even though they do not eat every species they cut. Ecologists found that keeping vegetation low gives the colonies an unobstructed view of approaching hawks, demonstrating that the seemingly wasteful clipping serves an ____ defensive purpose.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "incidental", "B": "ornamental", "C": "essential", "D": "unintended"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: clearing sightlines to spot predators shows the behavior is not wasteful but serves a vital ("essential") defensive function. D ("unintended") weakens the contrast with "seemingly wasteful."$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000020$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$medium$seed$,
  $seed$For decades, textbooks portrayed medieval European guilds as rigid monopolies that stifled every technical innovation. Recent archival inventories from Antwerp and Nuremberg complicate that view: guild workshops regularly tested new brass alloys and water-powered polishing wheels, though they restricted uncertified outsiders from undercutting wages. Rather than rejecting change outright, guilds selectively adopted tools that preserved product quality and artisan livelihoods.$seed$,
  $seed$Which choice best states the main purpose of the text?$seed$,
  $seed${"A": "To argue that medieval guilds were completely open to outside competition", "B": "To explain the metallurgy behind brass alloys used in Nuremberg workshops", "C": "To revise an oversimplified historical view of how medieval guilds approached innovation", "D": "To criticize modern historians for relying exclusively on Nuremberg archives"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: the text nuances the older textbook portrayal ("stifled every technical innovation") by showing selective adoption alongside wage rules. A overstates openness by ignoring restrictions on outsiders.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000021$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$medium$seed$,
  $seed$When acoustic engineer Dr. Paul Lindqvist designed concert halls in the 1970s, he relied on scaled-down plywood models filled with ultrasonic tones to predict echo patterns. Today's engineers run three-dimensional ray-tracing simulations on laptops in minutes. Nevertheless, Lindqvist's physical models revealed subtle diffraction effects around curved balconies that early computer algorithms completely missed.$seed$,
  $seed$Which choice best describes the function of the final sentence ("Nevertheless, Lindqvist's... missed")?$seed$,
  $seed${"A": "It highlights a distinct analytical advantage of Lindqvist's older method despite modern computing", "B": "It recommends abandoning digital acoustic software in modern architecture", "C": "It explains why ultrasonic tones damage plywood scale models over time", "D": "It claims that curved balconies always produce poor sound quality in concert halls"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: after noting the speed of modern laptop simulations, the last sentence credits Lindqvist's physical models with capturing diffraction nuances missed by early algorithms. B overreaches into a broad policy recommendation.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000022$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$medium$seed$,
  $seed$Biologist Dr. Hannah Osei observes that desert beetles harvest fog droplets on microscopic bumps along their wing covers, inspiring synthetic water-collecting meshes for dry coastal towns. Yet commercial trials revealed an unexpected hurdle: airborne salt dust rapidly clogs the nanoscale ridges on synthetic sheets, halving water output within weeks unless crews rinse the panels regularly.$seed$,
  $seed$Which choice best describes the overall structure of the text?$seed$,
  $seed${"A": "It introduces a biomimetic technology and then identifies a practical obstacle limiting its field performance", "B": "It compares desert beetle anatomy across three continents and proposes a new species classification", "C": "It rejects biological inspiration in engineering as consistently unreliable", "D": "It traces the cost reduction of coastal desalination plants over twenty years"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the passage first describes fog-harvesting meshes inspired by beetles, then ("Yet...") explains how salt-dust clogging reduces performance in trials. C overgeneralizes one engineering hurdle to all biomimicry.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000023$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Cross-Text Connections$seed$, $seed$medium$seed$,
  $seed$Text 1: Literary scholar Dr. Arjun Patel contends that nineteenth-century serialized novels owe their sprawling subplots purely to commercial pressure: magazine publishers paid authors by the installment, encouraging writers to stretch storylines artificially to retain subscribers.
Text 2: Analyzing correspondence from Victorian editors and novelists, Dr. Claire Beaumont notes that serialized publication also fostered rare creative dialogue between writers and readers, allowing authors to deepen minor characters who unexpectedly captivated the public.$seed$,
  $seed$Based on the texts, how would Dr. Claire Beaumont (Text 2) most likely view Dr. Arjun Patel's explanation in Text 1?$seed$,
  $seed${"A": "She would dismiss commercial incentives as wholly irrelevant to nineteenth-century publishing", "B": "She would insist that Victorian magazine editors forbade subplot expansion", "C": "She would claim serialized novels were shorter than single-volume novels", "D": "She would argue it overlooks how audience engagement constructively shaped character development"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: Beaumont adds ("also fostered") a constructive artistic dimension—reader feedback deepening characters—countering Patel's claim that subplots resulted "purely" from financial stretching. A overstates her position by calling commerce wholly irrelevant.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000024$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Cross-Text Connections$seed$, $seed$medium$seed$,
  $seed$Text 1: Agricultural economist Marco Silva advocates replacing diverse heirloom wheat varieties with a single high-yield hybrid across dryland farms, arguing that uniform planting simplifies harvesting machinery and maximizes short-term grain tonnage.
Text 2: Plant geneticist Dr. Leyla Karimova cautions that planting genetically uniform crops leaves entire regions vulnerable to sudden fungal outbreaks; mixed heirloom stands, while slightly lower in peak yield during ideal years, consistently buffer harvests when weather or pathogens strike.$seed$,
  $seed$Based on the texts, on which point would Marco Silva and Dr. Leyla Karimova most likely disagree?$seed$,
  $seed${"A": "Whether a high-yield hybrid can simplify mechanical harvesting", "B": "Whether mixed heirloom stands produce lower peak tonnage in ideal years", "C": "Whether fungal pathogens can affect wheat crops", "D": "Whether uniform monoculture offers the safest long-term strategy for dryland grain production"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: Silva favors a single uniform hybrid, whereas Karimova warns against genetic uniformity in favor of resilient heirloom diversity. Both would actually acknowledge B, making D a classic trap.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000025$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$For years, archaeologists puzzled over why an isolated bronze workshop in northern Anatolia produced finely cast ceremonial mirrors despite having no nearby tin mines. Recent trace-element analysis of tin ingots uncovered at the site revealed isotope signatures matching mines in Central Asia, indicating that local artisans relied on ____ supply chains spanning thousands of kilometers.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "far-flung", "B": "rudimentary", "C": "insular", "D": "parochial"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "far-flung" means spread over wide distances, matching "spanning thousands of kilometers." C ("insular") and D ("parochial") mean narrow or strictly local, which contradicts long-distance trade.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000026$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$The following lines are adapted from a 1908 botanical expedition diary: "Our guides warned that the canyon trails grow treacherous after dusk; yet once the moon cleared the ridge, its silver light painted every shale ledge in crisp relief, rendering the descent less daunting than we had feared." As used in the text, what does "relief" most nearly mean?$seed$,
  $seed$As used in the text, what does the word "relief" most nearly mean?$seed$,
  $seed${"A": "comfort", "B": "reduction", "C": "aid", "D": "contrast"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: "in crisp relief" describes sharp visual distinction/contrast between the illuminated ledges and shadows. A ("comfort") is a tempting everyday meaning of "relief" that misses the visual phrasing "painted... in crisp relief."$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000027$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$medium$seed$,
  $seed$Many smartphone weather apps forecast rain simply by extrapolating the movement of radar echoes recorded over the previous hour. While reliable for broad frontal storms, this technique struggles with summer afternoon thunderstorms that form rapidly overhead in warm, humid air. Because convection cells can sprout from clear skies within twenty minutes, radar extrapolation alone often alerts residents only after the downpour has begun.$seed$,
  $seed$Which choice best states the main idea of the text?$seed$,
  $seed${"A": "Short-term radar tracking works poorly for sudden summer storms that form locally", "B": "Weather apps are less accurate than radio broadcasts during winter storms", "C": "Frontal storms always produce heavier rainfall than summer thunderstorms", "D": "Residents ignore storm alerts unless warnings arrive at least one hour early"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the text contrasts the accuracy of radar extrapolation for broad fronts with its failure on fast-forming local convection storms. C makes an unsupported comparison of rainfall totals.$seed$,
  false, NULL
),

-- === CRAFT AND STRUCTURE: HARD (0028 - 0040) ===
(
  $seed$00000000-0000-4000-b001-000000000028$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$In her biography of pioneering meteorologist Joanne Simpson, science writer Dr. Tessa Albright avoids hagiography: rather than smoothing over fierce disputes between Simpson and senior military forecasters, Albright documents the stubborn methodological clashes in full, allowing readers to appreciate how hard-won and ____ Simpson's eventual consensus really was.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "uncontested", "B": "gratuitous", "C": "superficial", "D": "tenuous"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: "tenuous" (hard-won and fragile/slender) fits a consensus forged amid ongoing fierce methodological disputes. A ("uncontested") directly contradicts "fierce disputes" and "stubborn clashes."$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000029$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$Neuroscientist Dr. Gabriel Morales notes that early memory models treated recall like retrieving a photograph from an archive. Contemporary experiments, however, reveal that each act of remembering subtly alters neural traces according to present emotions—making human memory less a static vault than a ____ narrative revised at every telling.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "malleable", "B": "immutable", "C": "pedantic", "D": "canonical"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "malleable" means pliable or easily reshaped, matching "subtly alters" and "revised at every telling." B ("immutable") means unchangeable, echoing "static vault" rather than contrasting with it.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000030$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$Whereas older municipal codes allowed billboards to proliferate along every arterial highway, the 2021 signage ordinance strictly ____ commercial placards to designated retail corridors, preserving unobstructed mountain vistas along the outer ring road.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "amplified", "B": "extrapolated", "C": "disseminated", "D": "circumscribed"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: "circumscribed" means confined or restricted within limits, contrasting with "proliferate along every arterial highway." C ("disseminated") means spread widely and reverses the restriction.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000031$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$Art conservator Henrik Lindholm argues that aggressive solvent cleaning can strip away subtle translucent glazes applied by Renaissance painters, leaving figures looking flat and harsh. Instead, he champions a ____ intervention: removing only surface grime while leaving yellowed varnish intact wherever pigment stability is uncertain.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "measured", "B": "sweeping", "C": "precipitous", "D": "strident"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "measured" means restrained and careful, contrasting with "aggressive solvent cleaning." C ("precipitous") means hasty or reckless, which aligns with the aggressive method Lindholm opposes.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000032$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$In parliamentary debates of the 1840s, reformist pamphlets frequently framed factory legislation as a purely moral triumph. Yet economic historian Dr. Fiona Gallagher cautions against such ____ accounts, showing that rival textile mill owners quietly backed working-hour caps primarily to drive smaller, less mechanized competitors out of business.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "cynical", "B": "idealistic", "C": "scrupulous", "D": "dispassionate"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: "idealistic" refers to viewing events through pure moral ideals ("a purely moral triumph") while ignoring the commercial self-interest Gallagher uncovers. A ("cynical") describes the opposite stance of assuming selfish motives.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000033$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$hard$seed$,
  $seed$Traditional economic indicators such as Gross Domestic Product measure market transactions reliably, yet they count cleanups after oil spills as positive output while assigning zero value to unpaid eldercare or intact wetlands. Recognizing these omissions, several municipalities have piloted "genuine progress" dashboards alongside standard budgets. Still, critics note that pricing non-market benefits like scenic quietude remains subjective, preventing alternative indexes from displacing GDP in bond markets.$seed$,
  $seed$Which choice best states the function of the final sentence ("Still, critics... bond markets") in the text as a whole?$seed$,
  $seed${"A": "It explains a methodological limitation that keeps alternative indicators from replacing conventional measures", "B": "It demonstrates that municipal pilot dashboards have already proved useless for local planning", "C": "It proves that unpaid eldercare cannot be studied systematically by economists", "D": "It endorses GDP as an ecologically complete measure of national well-being"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: after introducing alternative dashboards designed to remedy GDP's blind spots, the last sentence identifies why subjective valuation prevents them from replacing GDP in bond markets. B overstates the criticism as proving total uselessness.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000034$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$hard$seed$,
  $seed$To test whether songbirds recognize syntax-like rules rather than merely memorizing sound sequences, ethologist Dr. Nina Novak exposed zebra finches to syllables arranged in novel patterns that preserved grammatical order while swapping individual notes. When the birds responded strongly only to rule-violating sequences—even composed of unfamiliar tones—Novak concluded that their vocal discrimination extended beyond simple rote association.$seed$,
  $seed$Which choice best states the main purpose of the text?$seed$,
  $seed${"A": "To argue that zebra finch songs are structurally identical to human speech", "B": "To describe an experiment demonstrating abstract pattern sensitivity in songbirds", "C": "To explain how young zebra finches imitate adult vocalizations in the wild", "D": "To challenge earlier studies claiming zebra finches can memorize individual syllables"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the text details Novak's experimental design (novel notes, preserved vs. violated order) and conclusion (abstract rule sensitivity beyond rote memorization). A overclaims full equivalence with human language.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000035$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$hard$seed$,
  $seed$In her 1912 essay on stagecraft, director Ellen Carter wrote: "Too many scenic artists treat painted backdrops as gallery canvases competing for the audience's applause; the finest stage design vanishes into the dramatic current until no spectator remembers where the actor ends and the architecture begins."$seed$,
  $seed$Which choice best states the main idea of Carter's remark?$seed$,
  $seed${"A": "Theatrical set design succeeds when it supports the drama unobtrusively rather than drawing attention to itself", "B": "Landscape painters should avoid designing scenery for live stage productions", "C": "Audiences rarely notice architectural details unless stage lighting is dim", "D": "Modern plays are more convincing when performed without any painted backdrops"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: Carter contrasts flashy backdrops ("competing for applause") with ideal stagecraft that "vanishes into the dramatic current." D overstates her critique by calling for eliminating backdrops altogether.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000036$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Cross-Text Connections$seed$, $seed$hard$seed$,
  $seed$Text 1: Paleobotanist Dr. Owen Mercer argues that ancient ferns survived the end-Cretaceous asteroid winter largely because their underground rhizomes stored starches capable of regrowing fronds once sunlight returned.
Text 2: Studying fossil spore beds across New Zealand, Dr. Priya Subramanian agrees that rhizomes aided mature plants, yet she emphasizes that billions of microscopic fern spores remained dormant in charred soil for years—a dispersal bank that allowed ferns to colonize scorched landscapes far beyond existing root networks.$seed$,
  $seed$Based on the texts, how does Dr. Priya Subramanian's view (Text 2) relate to Dr. Owen Mercer's argument (Text 1)?$seed$,
  $seed${"A": "She rejects the role of rhizomes entirely and credits only wind-blown seeds", "B": "She accepts Mercer's mechanism for local survival while highlighting spores as essential for widespread recolonization", "C": "She contends that New Zealand experienced no asteroid impact effects", "D": "She concludes that ferns went temporarily extinct before returning from aquatic habitats"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: Subramanian explicitly "agrees that rhizomes aided mature plants" (local survival) while adding that dormant spores explain colonization "far beyond existing root networks." A falsely states she rejects rhizomes.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000037$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Cross-Text Connections$seed$, $seed$hard$seed$,
  $seed$Text 1: Software architect Maya Lin claims that migrating legacy banking ledgers to distributed cloud databases inevitably increases maintenance overhead, because synchronizing replicas across multiple regions introduces complex failure modes absent from single-server systems.
Text 2: Surveying forty financial institutions after cloud migration, systems analyst Dr. Victor Reyes found that multi-region overhead rose sharply during the first six months, yet teams that adopted automated failover testing later experienced 35% fewer unplanned outages than they had on aging single servers.$seed$,
  $seed$Based on the texts, how would Dr. Victor Reyes (Text 2) most likely respond to Maya Lin's claim in Text 1?$seed$,
  $seed${"A": "By agreeing that multi-region databases introduce complexity initially, while noting automated testing can yield net reliability gains", "B": "By asserting that single-server systems are incapable of running modern banking software", "C": "By denying that multi-region replication ever causes synchronization failures", "D": "By arguing that banks should delay cloud migration for at least six months"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: Reyes confirms higher overhead in the first six months (aligning with Lin's concern) yet demonstrates lower outages once automated failover testing is adopted. C contradicts Reyes's own observation of early overhead.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000038$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Cross-Text Connections$seed$, $seed$hard$seed$,
  $seed$Text 1: Philosopher Dr. Clara Lind argues that digital recommendation feeds erode civic curiosity by isolating readers inside ideological echo chambers that never show opposing viewpoints.
Text 2: Tracking browser histories of 12,000 news readers, communication scientist Dr. Tomas Varga observed that algorithmic feeds actually exposed participants to more cross-partisan articles than self-selected homepage visits did—though readers rarely clicked beyond headlines that challenged their prior beliefs.$seed$,
  $seed$Which finding in Text 2 directly complicates Dr. Clara Lind's claim in Text 1?$seed$,
  $seed${"A": "Readers tend to avoid clicking articles that challenge their existing opinions", "B": "Algorithmic feeds presented more cross-partisan articles than readers sought out on their own", "C": "Most participants read fewer than twelve news articles per week", "D": "Browser tracking data cannot measure offline political conversations"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: Lind claims feeds "never show opposing viewpoints," which Varga's finding directly complicates by showing algorithms exposed users to more cross-partisan content than self-selected browsing. A aligns with echo-chamber behavior rather than complicating Lind's claim about feeds.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000039$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$Though the diplomat's memoir was marketed as a candid tell-all, seasoned historians noted its ____ tone: whenever sensitive negotiations threatened to cast former allies in an unflattering light, the author retreated into vague generalities that named neither policies nor participants.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "trenchant", "B": "guarded", "C": "candid", "D": "incendiary"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: "guarded" means cautious and unforthcoming, matching "retreated into vague generalities" and contrasting with "marketed as a candid tell-all." C ("candid") is stated in the setup clause, not the historians' critique.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000040$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$In designing tactile maps for visually impaired museum visitors, cartographer Dr. Sonia Alvarez avoided cluttering brass plaques with excessive topographic contours; instead, she sought a ____ representation that distilled coastline geometry down to the essential landmarks needed for spatial orientation.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "parsimonious", "B": "florid", "C": "convoluted", "D": "exhaustive"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "parsimonious" (sparing, economical) fits "avoided cluttering... distilled coastline geometry down to the essential landmarks." D ("exhaustive") means comprehensive in every detail, which would cause the clutter Alvarez avoided.$seed$,
  false, NULL
),

-- === INFORMATION AND IDEAS: PART 1 (0041 - 0050: 3E, 4M, 3H) ===
(
  $seed$00000000-0000-4000-b001-000000000041$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$easy$seed$,
  $seed$Unlike conventional lithium-ion batteries that rely on flammable liquid electrolytes, prototype solid-state cells use thin ceramic separators to shuttle ions between electrodes. In laboratory crash tests led by materials engineer Dr. Omar Farooq, solid-state packs withstood nail punctures at 80 degrees Celsius without catching fire, though manufacturing flawless ceramic layers at commercial scale remains costly.$seed$,
  $seed$According to the text, what is one current drawback of prototype solid-state battery cells?$seed$,
  $seed${"A": "They ignite more easily than liquid-electrolyte batteries during nail-puncture tests", "B": "Producing defect-free ceramic layers on a large scale is still expensive", "C": "They cannot operate at temperatures below 80 degrees Celsius", "D": "Ceramic separators prevent lithium ions from moving between electrodes"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the final clause explicitly notes that "manufacturing flawless ceramic layers at commercial scale remains costly." A directly contradicts the crash-test result.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000042$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$easy$seed$,
  $seed$Every autumn, black-capped chickadees hide thousands of spruce seeds beneath tree bark across northern forests. Behavioral neurobiologist Dr. Rachel Lim discovered that the hippocampus—the brain region governing spatial memory—actually expands in volume by up to 30 percent in chickadees during late summer, before shrinking back in spring once stored food is no longer critical.$seed$,
  $seed$Which choice best states the main idea of the text?$seed$,
  $seed${"A": "Spruce seeds provide more winter calories than insects for northern songbirds", "B": "A chickadee's spatial memory brain region grows seasonally when food caching peaks", "C": "Black-capped chickadees lose their ability to navigate during spring migration", "D": "Most forest birds hide food inside tree bark during summer months"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the passage highlights the seasonal expansion of the chickadee hippocampus during autumn seed caching and its spring shrinkage. A and C introduce unstated claims about calories and migration.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000043$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$easy$seed$,
  $seed$Agronomist Dr. Mateo Delgado hypothesizes that intercropping rows of marigold flowers beside tomato plants lowers whitefly damage by masking the tomato scent that attracts pests. To test this claim, he compared whitefly counts on tomato leaves across two irrigated greenhouse plots over eight weeks.$seed$,
  $seed$Which finding, if true, would most directly support Dr. Delgado's hypothesis?$seed$,
  $seed${"A": "Tomato plants bordered by marigolds had 60% fewer whiteflies than tomatoes grown in isolated rows", "B": "Marigold blossoms stayed open longer inside irrigated greenhouses than in outdoor fields", "C": "Whiteflies laid eggs primarily on warm afternoons regardless of greenhouse humidity", "D": "Gardeners preferred the appearance of marigold-tomato plots over plain tomato rows"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: comparing marigold-bordered tomatoes against isolated tomato rows shows the exact reduction in whitefly infestation predicted by the hypothesis. B and D do not measure whitefly damage at all.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000044$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$medium$seed$,
  $seed$A municipal transit agency tested four commuter incentives across four comparable bus corridors over 12 weeks:
- Corridor 1 (Off-peak 25% fare discount): +6% total ridership; +14% off-peak ridership
- Corridor 2 (Free Wi-Fi on buses): +2% total ridership; +2% off-peak ridership
- Corridor 3 (Dedicated bus lane): +19% total ridership; +18% off-peak ridership
- Corridor 4 (Real-time arrival signs): +8% total ridership; +7% off-peak ridership

A planner argues that lowering fares was the most effective strategy for boosting overall ridership.$seed$,
  $seed$Which data from the study best refutes the planner's claim?$seed$,
  $seed${"A": "Corridor 1 achieved a 14% rise in off-peak ridership with lower fares", "B": "Corridor 3's dedicated bus lane increased total ridership by 19%, more than triple Corridor 1's 6% total gain", "C": "Corridor 2 saw equal 2% increases in both total and off-peak ridership", "D": "Corridor 4 outperformed Corridor 2 in total ridership growth"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: to refute the claim that lowering fares (Corridor 1, +6% total) boosted *overall* ridership most, Corridor 3 (+19% total) directly proves another strategy was over three times more effective. A only cites off-peak growth in Corridor 1, supporting rather than refuting the planner.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000045$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$medium$seed$,
  $seed$Archaeologists excavating a submerged Neolithic village in Switzerland recovered wooden bowls, woven nets, and dozens of hazelnut shells preserved in oxygen-poor lake silt. Remarkably, tree-ring dating of the house pilings showed every dwelling in the settlement was felled within the same four-year window around 3120 BCE, and no repairs appear on any post. Researchers therefore infer that ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "the settlement was occupied continuously for several centuries", "B": "villagers built the entire settlement rapidly and abandoned it before timber repairs became necessary", "C": "lake silt gradually turned wooden bowls into stone tools over time", "D": "hazelnuts grew inside the village exclusively during winter months"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: all posts cut within four years plus the complete absence of structural repairs implies rapid construction followed by short-lived occupation. A directly contradicts the lack of repairs and tight four-year felling window.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000046$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$medium$seed$,
  $seed$In her novel *The Glass Foundry*, author Sofia Alvarez depicts an aging glassblower named Matteo who insists on annealing every vase inside a brick kiln rather than an electric furnace. Literary critic Dr. Ben Carter argues that Matteo's insistence symbolizes loyalty to bodily craft over automated speed.$seed$,
  $seed$Which quotation from *The Glass Foundry* best illustrates Carter's claim?$seed$,
  $seed${"A": "\"The brick kiln stood beside the loading dock where delivery wagons waited each Friday morning.\"", "B": "\"'A machine reads degrees on a dial,' Matteo murmured, resting his palm near the brickwork, 'but brick remembers the heat of my own breath and hands.'\"", "C": "\"Electric furnaces arrived in the district during the winter of 1954, lowering coal bills across three workshops.\"", "D": "\"Matteo swept broken shards from the flagstones before locking the street door at dusk.\""}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: Matteo directly contrasts impersonal dials ("automated speed") with brick connected to his "own breath and hands" ("bodily craft"). C mentions economic savings of electric furnaces without reflecting Matteo's symbolism.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000047$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$medium$seed$,
  $seed$Glaciologist Dr. Ingrid Solberg noticed that dark windblown dust settling on alpine snowfields accelerates summer melting by absorbing solar radiation instead of reflecting it. When she examined snow cores taken from peaks downwind of dried lakebeds, dust concentration was four times higher than on nearby peaks sheltered from prevailing winds, yet summer air temperatures at both sites were identical. Solberg predicts that ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "snowfields downwind of dried lakebeds will lose snowpack faster during summer than sheltered peaks despite equal air temperatures", "B": "sheltered peaks will experience colder winter storms than windward peaks", "C": "windblown dust reflects more sunlight than freshly fallen white snow", "D": "alpine air temperature is the sole factor determining snowmelt rates"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: since dust accelerates melt by absorbing sunlight and downwind peaks have 4× the dust at identical temperatures, they will melt faster. C reverses the physics stated in the first sentence.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000048$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$hard$seed$,
  $seed$Behavioral ecologist Dr. Samira Chen observed that urban crows drop walnuts onto crosswalks and wait for passing cars to crack the shells. Critics countered that crows might merely be dropping nuts randomly and retrieving whichever shells happen to break under traffic. To distinguish deliberate traffic-use from random dropping, Chen monitored eighty crows across quiet residential sidewalks and busy intersections.$seed$,
  $seed$Which finding, if true, would most directly weaken the critics' counterargument?$seed$,
  $seed${"A": "Crows dropped unbroken walnuts only when vehicles were approaching busy intersections, never onto empty asphalt or adjacent concrete sidewalks", "B": "Urban crows consumed more walnuts during autumn than during spring breeding season", "C": "Busy intersections had nearly twice as many walnut trees planted along curbs as residential sidewalks", "D": "Some crows retrieved broken kernels within ten seconds after traffic lights turned red"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: timing drops specifically when cars approach intersections—and avoiding empty pavement or sidewalks—rules out random dropping. D is consistent with both deliberate dropping and opportunistic scavenging after random drops.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000049$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$hard$seed$,
  $seed$Historians have long attributed the sudden decline of bronze coin minting in fourth-century coastal Levant ports to regional silver shortages. Yet metallurgical tests on surviving copper-alloy coins from those exact ports show steady levels of imported tin alongside an abrupt 70% drop in inscriptions naming municipal magistrates, whereas inland caravan cities continued issuing magistrate-stamped bronze coins without interruption. Together, these findings suggest that the minting decline in coastal ports resulted less from metal scarcity than from ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "the complete exhaustion of tin mines across inland trade routes", "B": "a localized disruption in coastal civic governance or municipal authority", "C": "coastal residents switching exclusively to gold bullion for daily market purchases", "D": "inland cities refusing to accept bronze currency from Mediterranean merchants"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: steady imported tin disproves simple metal scarcity, while the sharp drop in coastal magistrate inscriptions—absent inland—points to disrupted local municipal authority. A directly contradicts the steady tin levels observed.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b001-000000000050$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$hard$seed$,
  $seed$Biochemist Dr. Paul Okafor measured enzyme stability across three hot-spring microbes at 75 degrees Celsius:
- Strain X (native to 80 C vents): 92% activity retained after 4 hours; salt tolerance: low
- Strain Y (native to 65 C vents): 41% activity retained after 4 hours; salt tolerance: high
- Strain Z (native to 80 C vents): 89% activity retained after 4 hours; salt tolerance: high

A colleague proposes that high salt tolerance alone predicts whether a microbe's enzymes survive prolonged exposure to 75 C heat.$seed$,
  $seed$Which comparison from the data most directly undermines the colleague's proposal?$seed$,
  $seed${"A": "Strain Z has high salt tolerance and retained 89% enzyme activity at 75 C", "B": "Strain X has low salt tolerance yet retained 92% activity, whereas high-salt Strain Y retained only 41%", "C": "Strain X and Strain Z both originate from 80 C vents", "D": "Strain Y originated in a cooler 65 C environment than Strain X"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: comparing Strain X (low salt, 92% retained) against Strain Y (high salt, 41% retained) directly breaks the proposed link between salt tolerance and heat stability. A appears to support the colleague's hypothesis rather than undermine it.$seed$,
  false, NULL
)
ON CONFLICT (id) DO NOTHING;
