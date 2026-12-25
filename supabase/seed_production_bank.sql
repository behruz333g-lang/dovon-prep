-- =============================================================================
-- Dovon Prep — Production Seed Bank (120 Questions, 2 Adaptive Mocks, 5 Articles, 4 Lessons)
-- Idempotent (ON CONFLICT DO UPDATE). Safe to re-run.
-- =============================================================================

BEGIN;

-- -----------------------------------------------------------------------------
-- PART 1: 60 READING & WRITING QUESTIONS
-- IDs 11000000-...-0001..0020 : Medium (M1 pools for Practice Test #1 & #2)
-- IDs 11000000-...-0021..0040 : Easy   (M2 Easy pools)
-- IDs 11000000-...-0041..0060 : Hard   (M2 Hard pools)
-- -----------------------------------------------------------------------------

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math
) VALUES
-- === MEDIUM R&W (0001 - 0020) ===
(
  $seed$11000000-0000-4000-8000-000000000001$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$Early reviewers praised the architect's civic library for its monumental atrium, yet patrons frequently noted that the echoing marble hall made quiet study difficult. In response, the city added acoustic timber baffles that ____ the reverberation without obscuring the soaring ceiling.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "amplified", "B": "mitigated", "C": "celebrated", "D": "disregarded"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: acoustic timber baffles were added to reduce ("mitigated") the excessive reverberation so patrons could study quietly. A reverses the goal; C and D do not describe a physical reduction of sound.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000002$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$medium$seed$,
  $seed$Before 1990, oceanographers mapped deep trenches mostly using sparse sonar pings from surface vessels, which blurred narrow ridges. Today, autonomous underwater vehicles glide meters above the seabed, capturing centimeter-scale topography. These high-resolution maps have revealed volcanic vents previously invisible to shipboard sensors.$seed$,
  $seed$Which choice best states the main purpose of the text?$seed$,
  $seed${"A": "To argue that surface vessels should no longer be used in ocean research", "B": "To explain how a newer mapping technology uncovered previously undetected seafloor features", "C": "To compare the costs of autonomous vehicles with those of shipboard sonar", "D": "To describe how volcanic vents form along deep ocean trenches"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the passage contrasts older shipboard sonar with autonomous vehicles and notes that the resulting maps revealed previously unseen volcanic vents. A overstates a rejection; C and D introduce cost and geological formation, which are not discussed.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000003$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$medium$seed$,
  $seed$When honeybees forage in windy orchards, they spend additional flight time stabilizing their wings, which increases metabolic energy demand. Entomologist Dr. Kenji Sato measured nectar intake per trip in calm and breezy conditions and found that bees compensated for wind-induced energy costs by visiting flowers with higher sugar concentrations rather than flying longer distances.$seed$,
  $seed$According to the text, how did honeybees offset the higher energy cost of foraging in breezy conditions?$seed$,
  $seed${"A": "By extending the duration of each foraging trip", "B": "By selecting nectar sources richer in sugar", "C": "By reducing the frequency of wingbeats in flight", "D": "By foraging exclusively during calm morning hours"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct because the text explicitly states bees compensated by "visiting flowers with higher sugar concentrations rather than flying longer distances." A contradicts the text; C and D are not mentioned.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000004$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$medium$seed$,
  $seed$Urban ecologist Priya Nair proposes that street trees planted in connected soil trenches grow faster than trees planted in isolated sidewalk pits because shared trenches retain moisture longer after rain. She plans to track trunk diameter growth over three years across forty newly planted maples split evenly between both configurations.$seed$,
  $seed$Which finding, if true, would most directly support Nair's hypothesis?$seed$,
  $seed${"A": "Maples in connected trenches maintained higher soil moisture and gained twice as much trunk diameter as those in isolated pits.", "B": "Residents on streets with connected trenches reported greater satisfaction with neighborhood shade.", "C": "Isolated sidewalk pits cost less to excavate than connected soil trenches.", "D": "Maples in both configurations showed identical trunk growth despite differences in soil moisture."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because it confirms both the proposed mechanism (higher retained moisture) and the predicted outcome (faster trunk growth). B and C address shade perception and cost; D contradicts the growth prediction.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000005$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$medium$seed$,
  NULL,
  $seed$Analyzing core samples drilled from Antarctic ice sheets ____ paleoclimatologists to reconstruct atmospheric carbon dioxide levels across hundreds of millennia. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "allow", "B": "are allowing", "C": "allows", "D": "have allowed"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct because the gerund phrase "Analyzing core samples..." serves as a singular subject and requires the singular verb "allows." A, B, and D are plural verbs mismatched to the singular subject.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000006$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$medium$seed$,
  NULL,
  $seed$In 1928, Scottish bacteriologist Alexander Fleming noticed a mold colony inhibiting bacteria on a neglected petri ____ that accidental observation eventually led to the mass production of penicillin. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "dish,", "B": "dish;", "C": "dish", "D": "dish, and which"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: two complete independent clauses are joined legally by a semicolon. A creates a comma splice, C creates a run-on sentence, and D introduces an ungrammatical "and which" fragment.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000007$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$medium$seed$,
  $seed$Solar panels generate peak electricity at midday, when sunlight is most intense. Residential power demand, ____ peaks in the early evening after workers return home, creating a mismatch that grid-scale batteries help bridge.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "consequently,", "B": "by contrast,", "C": "similarly,", "D": "for example,"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct because midday solar generation contrasts with evening residential demand ("creating a mismatch"). A implies cause, C implies similarity, and D implies an illustration.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000008$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$medium$seed$,
  $seed$While researching the Silk Road city of Samarkand, a student took these notes:
- Samarkand's Registan Square is framed by three monumental madrasahs.
- Ulugh Beg Madrasah was built between 1417 and 1420.
- Sher-Dor Madrasah and Tilya-Kori Madrasah were completed in the seventeenth century.
- Together, their glazed tilework showcases Timurid and later Shaybanid architectural styles.$seed$,
  $seed$The student wants to emphasize that Registan Square reflects architectural work from more than one historical period. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Samarkand's Registan Square is framed by three monumental madrasahs known for their glazed tilework.", "B": "Built between 1417 and 1420, the Ulugh Beg Madrasah stands on Registan Square in Samarkand.", "C": "Combining the fifteenth-century Ulugh Beg Madrasah with seventeenth-century additions, Registan Square spans both Timurid and later eras.", "D": "Sher-Dor Madrasah and Tilya-Kori Madrasah are two seventeenth-century buildings in Samarkand."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct because it explicitly highlights both the fifteenth-century Ulugh Beg Madrasah and the seventeenth-century madrasahs to emphasize multiple historical periods. A, B, and D mention only one period or omit the contrast.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000009$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$Because the rare desert lily blooms for fewer than forty-eight hours each decade, field botanists must treat every sighting as ____: missing a single dawn window can delay pollination data collection for years.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "ephemeral", "B": "perpetual", "C": "mundane", "D": "fabricated"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "ephemeral" means short-lived, matching a bloom lasting fewer than forty-eight hours per decade. B means permanent (opposite); C means ordinary; D means invented.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000010$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Cross-Text Connections$seed$, $seed$medium$seed$,
  $seed$Text 1: Historian Nadia Al-Mansoor argues that medieval guilds strictly limited membership mainly to preserve craft quality and protect consumers from faulty goods.
Text 2: Economic historian Tomas Lindqvist counters that guild apprenticeship fees and multi-year waiting periods served primarily to restrict competition and keep master artisans' wages artificially high.$seed$,
  $seed$Based on the texts, how would Lindqvist (Text 2) most likely respond to Al-Mansoor's claim (Text 1)?$seed$,
  $seed${"A": "By agreeing that consumer protection was the sole motivation behind guild rules", "B": "By contending that guild restrictions functioned mainly as economic barriers to competition", "C": "By arguing that medieval guilds failed to train apprentices in technical skills", "D": "By suggesting that guilds eliminated wage differences between masters and apprentices"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: Text 2 directly counters Text 1 by arguing that guild barriers served primarily to limit competition and maintain high wages. A contradicts Text 2; C and D distort Text 2.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000011$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$medium$seed$,
  $seed$In a laboratory study, seedlings grown under red-enriched LED light developed taller stems but thinner leaves than seedlings grown under balanced full-spectrum light. When transferred outdoors under natural wind, 70% of the red-light seedlings bent or snapped within a week, compared with 12% of the full-spectrum seedlings. The researchers concluded that ____.$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "full-spectrum lighting accelerates stem elongation faster than red-enriched light", "B": "structural leaf thickness contributes less to outdoor survival than stem height does", "C": "rapid stem growth under red-enriched light may come at the expense of mechanical resilience outdoors", "D": "outdoor wind completely prevents full-spectrum seedlings from surviving"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: red-enriched seedlings grew taller but snapped far more often outdoors (70% vs 12%), indicating a trade-off between rapid elongation and structural resilience. A reverses the stem height result; B and D contradict the data.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000012$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$medium$seed$,
  $seed$A literary critic asserts that Mary Shelley's novel Frankenstein portrays scientific ambition not as inherently evil, but as dangerous specifically when divorced from social responsibility and empathy for one's creation.$seed$,
  $seed$Which detail from the novel would most directly support the critic's assertion?$seed$,
  $seed${"A": "Victor Frankenstein learns chemistry by reading both ancient alchemists and modern professors.", "B": "After animating the creature, Victor flees in horror and abandons it without guidance or companionship.", "C": "The novel opens with Robert Walton's letters describing an Arctic expedition.", "D": "Victor builds his laboratory in a quiet room at the top of his boarding house."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct because Victor's abandonment of the creature shows the lack of responsibility and empathy that triggers the tragedy, directly supporting the critic's claim. A, C, and D describe setting or early studies.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000013$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$medium$seed$,
  NULL,
  $seed$After the restorers removed centuries of darkened varnish from the sixteenth-century portrait, they discovered that the artist ____ vibrant ultramarine pigment beneath the surface layers. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "had used", "B": "uses", "C": "will use", "D": "is using"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because the artist applied the pigment earlier than the past-tense discovery ("discovered"), requiring the past perfect "had used." B, C, and D use present or future tenses that conflict with the sixteenth-century action.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000014$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$medium$seed$,
  NULL,
  $seed$During the dry season, Sahelian acacia trees shed most of their ____ small leaflets reduce water loss through transpiration while still capturing filtered sunlight. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "foliage, their", "B": "foliage; their", "C": "foliage their", "D": "foliage: because their"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: both "During the dry season... foliage" and "their small leaflets reduce..." are independent clauses, so a semicolon joins them properly. A is a comma splice, C is a run-on, and D misuses a colon before a dependent clause.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000015$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$medium$seed$,
  $seed$Astronomers long assumed that giant gas planets could form only far from their host stars, where icy grains are plentiful. ____ the discovery of "hot Jupiters" orbiting closer than Mercury forced theorists to model how planets migrate inward after forming.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "In addition,", "B": "However,", "C": "For instance,", "D": "Likewise,"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct because discovering hot Jupiters close to their stars contradicted the earlier assumption, requiring a contrast transition ("However,"). A, C, and D signal addition, example, or similarity.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000016$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$medium$seed$,
  $seed$While preparing a presentation on tidal energy, a student gathered these notes:
- Underwater tidal turbines generate electricity from predictable ocean currents.
- Unlike wind and solar power, tidal cycles can be forecast years in advance.
- However, saltwater corrosion and high installation costs currently limit widespread adoption.$seed$,
  $seed$The student wants to highlight both a major advantage of tidal turbines over solar power and an obstacle to their wider use. Which choice best accomplishes this goal?$seed$,
  $seed${"A": "Tidal turbines use underwater ocean currents to produce electricity.", "B": "Unlike solar power, tidal cycles are predictable years ahead, though saltwater corrosion and steep installation costs still slow adoption.", "C": "Wind and solar power are less predictable than tidal cycles, which follow ocean currents.", "D": "High installation costs and saltwater corrosion have prevented tidal turbines from generating electricity."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct because it presents both the predictability advantage over solar power and the obstacles of corrosion and cost. A and C omit the obstacles; D falsely claims turbines cannot generate electricity.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000017$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$medium$seed$,
  $seed$Though the physicist's memoir devotes only a brief chapter to her childhood experiments with radio coils, those early failures clearly ____ her lifelong habit of verifying every theoretical equation on a workbench.$seed$,
  $seed$Which choice completes the text with the most logical and precise word or phrase?$seed$,
  $seed${"A": "fostered", "B": "obstructed", "C": "concealed", "D": "dismissed"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "fostered" means encouraged or developed, showing how early hands-on failures cultivated her experimental verification habit. B, C, and D contradict the causal link.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000018$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$medium$seed$,
  $seed$Archaeologists excavating a Bronze Age settlement in Central Asia recovered charred millet seeds alongside barley grains in the same storage pits. Because millet matures rapidly during hot summers whereas barley tolerates cool springs, cultivating both crops reduced the risk of total harvest failure if seasonal rainfall arrived late.$seed$,
  $seed$Which choice best states the main idea of the text?$seed$,
  $seed${"A": "Millet completely replaced barley as the main staple crop during the Bronze Age.", "B": "Growing crops with complementary climate tolerances helped ancient farmers buffer against unpredictable rainfall.", "C": "Charred seeds preserve better in storage pits than uncharred grains do.", "D": "Spring rainfall in Central Asia was consistently heavier than summer rainfall."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: cultivating both quick-maturing summer millet and cool-tolerant spring barley reduced harvest failure risk. A, C, and D are unsupported or contradicted.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000019$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$medium$seed$,
  NULL,
  $seed$Known for weaving geometric patterns inspired by river currents, master textile artist Gulnora Karimova recently exhibited twelve tapestries, each of ____ took nearly four months to complete on a wooden loom. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "them", "B": "which", "C": "those", "D": "it"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: "each of which" forms a nonrestrictive relative clause attached after the comma to "twelve tapestries." Using "them", "those", or "it" would create a comma splice between two independent clauses.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000020$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$medium$seed$,
  $seed$Many songbirds learn their local dialects by listening to adult tutors during a narrow sensitive period in early life. ____ white-crowned sparrows raised in acoustic isolation still produce simple innate calls, though these lack regional phrasing.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Nevertheless,", "B": "Therefore,", "C": "For example,", "D": "In addition,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: even without adult tutors ("raised in acoustic isolation"), sparrows still produce basic calls, contrasting with the opening emphasis on learned dialects. B, C, and D miss the concession/contrast.$seed$,
  false
),

-- === EASY R&W (0021 - 0040) ===
(
  $seed$11000000-0000-4000-8000-000000000021$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$Although the trail up the mountain ridge looked steep from the valley below, hikers found the path surprisingly ____: gentle switchbacks and clear stone steps made the climb comfortable even for beginners.$seed$,
  $seed$Which choice completes the text with the most logical and precise word?$seed$,
  $seed${"A": "hazardous", "B": "manageable", "C": "exhausting", "D": "invisible"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: "gentle switchbacks" and "comfortable even for beginners" show the climb was "manageable," contrasting with "looked steep." A, C, and D conflict with the description.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000022$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$easy$seed$,
  $seed$Paper receipts printed on thermal paper are coated with heat-sensitive chemicals that darken when heated by a printer head. Because those chemicals can contaminate recycled pulp, many municipalities ask residents to place thermal receipts in regular trash rather than paper recycling bins.$seed$,
  $seed$What is the main function of the first sentence?$seed$,
  $seed${"A": "To explain what thermal receipts are made with so the second sentence's recycling advice makes sense", "B": "To criticize stores for printing paper receipts", "C": "To describe how recycling factories melt plastic bottles", "D": "To argue that thermal printers are faster than ink printers"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the first sentence identifies the heat-sensitive chemical coating, explaining why the second sentence warns against recycling thermal receipts.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000023$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$easy$seed$,
  $seed$Bumblebees have relatively heavy bodies and small wings, which led early observers to wonder how they stayed airborne. High-speed cameras later revealed that bumblebees rotate their wings rapidly on each stroke, generating tiny whirlwinds of air above the wing edges that create extra lift.$seed$,
  $seed$According to the text, what helps bumblebees generate extra lift while flying?$seed$,
  $seed${"A": "Gliding motionless on warm wind currents", "B": "Rapidly rotating their wings to form small air whirlwinds", "C": "Shedding body weight before leaving the hive", "D": "Flying strictly close to the ground"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: high-speed cameras showed bumblebees "rotate their wings rapidly on each stroke, generating tiny whirlwinds of air... that create extra lift."$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000024$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$easy$seed$,
  $seed$A community garden coordinator claims that adding compost to raised vegetable beds doubled tomato yield per plant. During the summer harvest, five uncomposted control beds averaged 4 kilograms of tomatoes per plant, while five composted beds averaged 8 kilograms per plant.$seed$,
  $seed$Which statement best uses the harvest data to support the coordinator's claim?$seed$,
  $seed${"A": "Composted beds averaged 8 kilograms per plant, twice the 4 kilograms per plant averaged by uncomposted beds.", "B": "Both uncomposted and composted beds contained five raised wooden frames.", "C": "Tomatoes were harvested throughout the summer months.", "D": "Uncomposted beds produced 8 kilograms more per plant than composted beds."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because 8 kg is literally double 4 kg, directly proving the coordinator's claim.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000025$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$easy$seed$,
  NULL,
  $seed$Every morning before the bakery opens, the head pastry chef ____ fresh dough for sixty loaves of sourdough bread. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "knead", "B": "kneads", "C": "are kneading", "D": "were kneading"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct because the singular subject "chef" takes the singular present-tense verb "kneads" (matching "opens" and "Every morning").$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000026$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$easy$seed$,
  NULL,
  $seed$Before boarding the overnight train, travelers must pack three essential ____ a valid ticket, an identification card, and a bottle of drinking water. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "items:", "B": "items;", "C": "items,", "D": "items."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because a complete independent clause introduces a list of three items, requiring a colon ("items:"). A semicolon or period would leave the list as a fragment.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000027$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$Regularly watering houseplants keeps their soil moist. ____ overwatering can fill soil air pockets and suffocate plant roots.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "However,", "B": "For instance,", "C": "Similarly,", "D": "As a result,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the second sentence warns of a downside ("overwatering can... suffocate") in contrast to the benefit of regular watering.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000028$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$easy$seed$,
  $seed$A student has the following notes about Lake Baikal:
- Lake Baikal is located in southern Siberia.
- It reaches a maximum depth of 1,642 meters, making it the deepest freshwater lake on Earth.
- It holds roughly 20 percent of the world's unfrozen surface freshwater.$seed$,
  $seed$The student wants to introduce Lake Baikal by highlighting both its location and its depth. Which choice best accomplishes this?$seed$,
  $seed${"A": "Lake Baikal holds roughly 20 percent of the world's unfrozen surface freshwater.", "B": "Located in southern Siberia, Lake Baikal reaches 1,642 meters deep, making it Earth's deepest freshwater lake.", "C": "Earth's deepest freshwater lake holds about one-fifth of the planet's unfrozen surface freshwater.", "D": "Southern Siberia is home to several freshwater lakes, including Lake Baikal."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct because it explicitly includes both location ("southern Siberia") and depth ("1,642 meters deep").$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000029$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$Because the instructions were written in clear, everyday language with step-by-step diagrams, even first-time builders could ____ the wooden bookshelf in under an hour.$seed$,
  $seed$Which choice completes the text with the most logical and precise word?$seed$,
  $seed${"A": "assemble", "B": "dismantle", "C": "postpone", "D": "reject"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: clear instructions and diagrams help builders put together ("assemble") a bookshelf quickly.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000030$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$easy$seed$,
  $seed$Sea turtles use Earth's magnetic field like an invisible compass to navigate across thousands of miles of open ocean. After spending years feeding in distant waters, female turtles return to the very beaches where they hatched to lay their own eggs.$seed$,
  $seed$Which choice best states the main idea of the text?$seed$,
  $seed${"A": "Sea turtles feed exclusively near the beaches where they hatch.", "B": "Earth's magnetic field helps sea turtles travel vast distances and return to their nesting beaches.", "C": "Male sea turtles navigate faster than female sea turtles.", "D": "Ocean currents push sea turtles away from coastal beaches."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it accurately summarizes both sentences—magnetic navigation over long distances and returning to natal beaches.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000031$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$easy$seed$,
  $seed$In bright midday sun, the silver-colored hairs covering the leaves of desert sage reflect excess solar radiation, keeping leaf temperatures several degrees cooler than the surrounding air and preventing rapid moisture loss.$seed$,
  $seed$According to the text, what is the function of the silver hairs on desert sage leaves?$seed$,
  $seed${"A": "They attract nocturnal pollinating insects.", "B": "They reflect intense sunlight to cool the leaves and conserve water.", "C": "They absorb rainwater directly from desert storms.", "D": "They shade neighboring grasses from afternoon heat."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the text states the hairs "reflect excess solar radiation, keeping leaf temperatures several degrees cooler... and preventing rapid moisture loss."$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000032$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$easy$seed$,
  $seed$When a city library replaced its late-return fines with automated reminder texts, overdue book returns actually became faster: patrons who previously avoided returning late books out of embarrassment over fines began bringing them back promptly.$seed$,
  $seed$Based on the text, why did removing late fines speed up book returns?$seed$,
  $seed${"A": "Patrons received fewer reminder messages from the library.", "B": "Patrons felt less reluctant to return overdue books once financial penalties were removed.", "C": "The library shortened the standard borrowing period for all books.", "D": "Borrowers stopped checking out popular novels."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the text explains that patrons "previously avoided returning late books out of embarrassment over fines" and brought them back promptly after fines were removed.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000033$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$easy$seed$,
  NULL,
  $seed$Neither the museum curator nor the visiting photographers ____ certain which archive box contains the earliest glass negatives. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "was", "B": "is", "C": "were", "D": "has been"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: with "neither... nor," the verb agrees with the nearer subject ("visiting photographers"), which is plural, requiring "were."$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000034$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$easy$seed$,
  NULL,
  $seed$Trained as a classical violinist in Tashkent, ____ performed her first solo concerto with the national orchestra at age nineteen. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "Malika Tursunova", "B": "the concert hall", "C": "a standing ovation", "D": "her violin"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the opening participial modifier "Trained as a classical violinist in Tashkent" must immediately precede the person who was trained ("Malika Tursunova"). B, C, and D create dangling modifiers.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000035$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$Public transit buses carry dozens of commuters along a single route. ____ replacing thirty individual cars with one bus can noticeably ease rush-hour traffic congestion.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Therefore,", "B": "However,", "C": "Meanwhile,", "D": "Instead,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: easing traffic congestion is a logical result ("Therefore,") of carrying dozens of commuters in one vehicle instead of thirty separate cars.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000036$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$easy$seed$,
  $seed$A student took these notes on solar cookers:
- Solar box cookers concentrate sunlight using reflective panels.
- They cook food without burning firewood or fossil fuels.
- In sunny regions, they help households save fuel costs and reduce indoor smoke.$seed$,
  $seed$The student wants to emphasize the environmental and health benefits of solar box cookers. Which choice best accomplishes this?$seed$,
  $seed${"A": "Solar box cookers rely on reflective panels to concentrate sunlight.", "B": "Because they operate without burning firewood or fossil fuels, solar box cookers cut household fuel expenses and reduce indoor smoke.", "C": "Solar box cookers work best in sunny regions during midday hours.", "D": "Reflective panels are attached to the outside of a solar box cooker."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: avoiding firewood/fossil fuels and reducing indoor smoke directly highlight environmental and health benefits.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000037$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$easy$seed$,
  $seed$Because the historical diary was stored in a cool, dry cedar chest for nearly two centuries, its ink remained remarkably ____, allowing archivists to transcribe every page without magnification.$seed$,
  $seed$Which choice completes the text with the most logical and precise word?$seed$,
  $seed${"A": "legible", "B": "blurred", "C": "fragile", "D": "faded"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "legible" means clear enough to read, matching the ability to transcribe every page easily.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000038$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$easy$seed$,
  $seed$Unlike evergreen conifers, deciduous trees drop their leaves each autumn before winter freezes arrive. Before shedding a leaf, the tree draws valuable nutrients like nitrogen back into its woody branches and seals the stem base to protect against frost.$seed$,
  $seed$According to the text, what do deciduous trees do before dropping their leaves?$seed$,
  $seed${"A": "They absorb extra water into the dying leaves.", "B": "They pull useful nutrients back into their branches and seal the stem base.", "C": "They grow thicker pine needles to block snow.", "D": "They release nitrogen directly into the frozen air."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the second sentence explicitly states the tree "draws valuable nutrients like nitrogen back into its woody branches and seals the stem base."$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000039$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$easy$seed$,
  NULL,
  $seed$The robotics club tested its autonomous rover across gravel, sand, and wet ____ the vehicle maintained traction on every surface. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "clay, and", "B": "clay", "C": "clay,", "D": "clay and,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: a comma plus the coordinating conjunction "and" properly joins two independent clauses.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000040$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$Freshly roasted coffee beans release carbon dioxide gas for several days. ____ roasters package beans in bags fitted with one-way valves so gas can escape without letting oxygen inside.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Accordingly,", "B": "Nevertheless,", "C": "In contrast,", "D": "Previously,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: using one-way valves is a practical consequence ("Accordingly,") of carbon dioxide release.$seed$,
  false
),

-- === HARD R&W (0041 - 0060) ===
(
  $seed$11000000-0000-4000-8000-000000000041$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$While early commentators dismissed the satirist's essays as merely ____—aimed solely at provoking laughter over passing fashions—modern scholars point out that his sharpest jokes quietly dismantled the legal rhetoric used to justify land seizures.$seed$,
  $seed$Which choice completes the text with the most logical and precise word?$seed$,
  $seed${"A": "flippant", "B": "solemn", "C": "pedantic", "D": "inscrutable"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "flippant" means frivolously lighthearted or lacking serious intent, matching "merely... aimed solely at provoking laughter over passing fashions" and contrasting with his serious legal critique.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000042$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Cross-Text Connections$seed$, $seed$hard$seed$,
  $seed$Text 1: Paleontologist Dr. Elena Ruiz argues that feathered dinosaurs evolved plumage primarily for thermal insulation, with flight appearing much later as an incidental benefit.
Text 2: Biologist Dr. Marcus Cho observes that fossilized early feathers on small theropods appear disproportionately on forelimbs and tails—regions offering poor heat retention compared with the torso—suggesting early feathers functioned in visual display or aerodynamic balance before full flight.$seed$,
  $seed$Which choice best describes how Cho (Text 2) challenges Ruiz's hypothesis (Text 1)?$seed$,
  $seed${"A": "By showing that early feathers were absent from dinosaur fossils", "B": "By noting that early feathers were concentrated on appendages ill-suited for core body insulation", "C": "By arguing that small theropods could not regulate body temperature", "D": "By demonstrating that powered flight preceded the appearance of any feathers"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: Cho points out that early feathers grew mainly on forelimbs and tails ("offering poor heat retention compared with the torso"), undermining the primary-insulation hypothesis.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000043$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$hard$seed$,
  $seed$Economists studied two neighboring provinces that raised highway tolls simultaneously. Province A used toll revenue to expand commuter rail frequency; total daily traffic fell 14% and air particulates dropped 11%. Province B routed toll revenue into general road widening; daily traffic initially dipped 3% before rebounding 4% above baseline within eighteen months. Researchers argue that toll pricing lowers congestion sustainably only when paired with viable transit alternatives.$seed$,
  $seed$Which comparison from the study best supports the researchers' argument?$seed$,
  $seed${"A": "Province A saw a sustained 14% traffic drop alongside expanded commuter rail, whereas Province B's road-widening policy saw traffic rebound past its original level.", "B": "Province B raised highway tolls at the same time as Province A.", "C": "Air particulates in Province A fell by 11% during the study period.", "D": "Province B experienced an initial 3% dip in traffic right after tolls increased."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct because it contrasts the sustained decline paired with rail transit in Province A against the rebound without transit alternatives in Province B.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000044$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$hard$seed$,
  $seed$In 18th-century astronomical catalogs, observers sometimes recorded a faint star's position slightly differently when measuring it near dawn versus midnight. Because telescope brass tubes expanded minutely as morning air warmed, changing the focal length by fractions of a millimeter, the apparent shift reflected ____.$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "the star physically altering its orbit every morning", "B": "thermal deformation of the instrument rather than genuine stellar motion", "C": "deliberate falsification by astronomers competing for prizes", "D": "complete failure of brass telescopes to magnify stars at night"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the minute thermal expansion of the brass tube altered focal length, causing an instrumental measurement shift rather than actual motion of the star.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000045$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  NULL,
  $seed$The composer's late string quartets—initially dismissed by conservative Viennese critics as structurally ____ have since earned recognition as masterpieces of counterpoint. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "unruly—", "B": "unruly,", "C": "unruly;", "D": "unruly"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the parenthetical interruption begins with an em-dash ("quartets—initially...") and must close with a matching em-dash ("unruly—") before the main verb "have since earned."$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000046$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$hard$seed$,
  NULL,
  $seed$Among the manuscripts preserved in the monastery vault ____ a fourteenth-century astronomical treatise containing marginal annotations in three distinct languages. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "are", "B": "were", "C": "is", "D": "have been"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: in this inverted sentence ("Among the manuscripts... [verb] [subject]"), the true subject is singular ("a fourteenth-century astronomical treatise"), requiring the singular verb "is."$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000047$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$hard$seed$,
  $seed$High-altitude alpine plants face intense ultraviolet radiation that can damage cellular DNA. Many species synthesize dark anthocyanin pigments in their young leaves to absorb UV rays; ____ they concentrate waxy cuticles on leaf surfaces to reflect glare and retain moisture.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "moreover,", "B": "nevertheless,", "C": "conversely,", "D": "otherwise,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: producing waxy cuticles is an additional complementary adaptation alongside anthocyanin pigments ("moreover,"). B, C, and D signal contrast or alternative.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000048$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$hard$seed$,
  $seed$While researching urban heat islands, a student recorded these notes:
- Asphalt roofs absorb up to 90% of incoming solar energy, heating surrounding streets.
- White reflective "cool roofs" reflect roughly 80% of sunlight back into the atmosphere.
- Green vegetated roofs absorb solar energy for plant transpiration, cooling air while also capturing stormwater runoff.$seed$,
  $seed$The student wants to contrast how cool roofs and green roofs address heat differently, emphasizing a secondary benefit unique to green roofs. Which choice best accomplishes this?$seed$,
  $seed${"A": "Unlike dark asphalt roofs that absorb 90% of solar energy, white cool roofs reflect about 80% of sunlight.", "B": "Whereas white cool roofs bounce roughly 80% of sunlight back into the air, green roofs cool surroundings through plant transpiration while simultaneously capturing stormwater runoff.", "C": "Both cool roofs and green roofs reduce heat better than conventional asphalt roofs.", "D": "Green roofs use vegetation to capture stormwater runoff in dense cities."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it contrasts reflection (cool roofs) with transpiration (green roofs) and includes the secondary stormwater runoff benefit.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000049$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$Though the diplomat's public remarks appeared conciliatory, insiders noted that her insistence on unilateral verification clauses ____ any realistic prospect of an immediate treaty.$seed$,
  $seed$Which choice completes the text with the most logical and precise word?$seed$,
  $seed${"A": "precluded", "B": "bolstered", "C": "heralded", "D": "emulated"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "precluded" means prevented or made impossible, contrasting with her "conciliatory" tone. B and C mean strengthened or announced; D means imitated.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000050$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Text Structure and Purpose$seed$, $seed$hard$seed$,
  $seed$For decades, neuroscientists treated astrocytes—star-shaped brain cells far more numerous than neurons—as passive structural glue. Recent calcium-imaging studies, however, reveal that astrocytes exchange chemical signals across networks and modulate synaptic strength during memory consolidation. Consequently, textbook models of cognition are expanding beyond neuron-only circuits.$seed$,
  $seed$Which choice best describes the overall structure of the text?$seed$,
  $seed${"A": "It outlines a long-standing assumption about a cell type, presents new imaging evidence that overturns it, and notes the resulting shift in scientific models.", "B": "It compares two competing methods for imaging neurons and concludes that both are flawed.", "C": "It traces the biography of the researcher who discovered astrocytes.", "D": "It argues that astrocytes outnumber neurons only in diseased brains."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: sentence 1 gives the old assumption (passive glue), sentence 2 presents calcium-imaging evidence, and sentence 3 notes expanding textbook models.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000051$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$hard$seed$,
  $seed$Marine biologists hypothesized that parrotfish grazing prevents fleshy macroalgae from smothering coral reefs. To test this, they fenced selected reef patches with wide mesh that excluded large parrotfish while allowing small herbivorous invertebrates and full sunlight through. After six months, macroalgae covered 68% of fenced patches versus 9% of adjacent unfenced control patches.$seed$,
  $seed$Which aspect of the experimental design best strengthens the researchers' conclusion that parrotfish—rather than sunlight or small invertebrates—control macroalgae?$seed$,
  $seed${"A": "The experiment lasted for six consecutive months.", "B": "The wide mesh kept large parrotfish out while letting sunlight and small invertebrates pass freely into the fenced patches.", "C": "Macroalgae coverage reached 68% inside the fenced patches.", "D": "Control patches were located on the same reef."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: isolating parrotfish exclusion while holding sunlight and small invertebrates constant eliminates alternative confounding variables.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000052$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$hard$seed$,
  $seed$When linguists compared vocabulary lists from twelve isolated mountain villages, they noticed that words for local flora diverged rapidly within two centuries, whereas words for kinship roles and basic numerals remained nearly identical across all twelve villages. This divergence pattern suggests that ____.$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "basic numerals are harder to pronounce than plant names", "B": "core social and numerical terms resist linguistic change more strongly than ecological terms in these communities", "C": "the twelve villages shared no common ancestral language", "D": "kinship terms were borrowed from coastal traders within the last decade"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: identical kinship/numeral words versus rapidly diverging plant names directly implies differing rates of retention/resistance to change.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000053$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  NULL,
  $seed$Dr. Saida Mirzayeva's team calibrated three acoustic ____ each mounted inside a waterproof titanium housing to endure crushing ocean depths. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "sensors,", "B": "sensors;", "C": "sensors:", "D": "sensors"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "each mounted inside a waterproof titanium housing..." is an absolute phrase modifying "three acoustic sensors," not an independent clause, so a comma joins it cleanly (whereas a semicolon requires an independent clause after it).$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000054$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$hard$seed$,
  NULL,
  $seed$Having studied hundreds of fifteenth-century ceramic tiles, conservators concluded that cobalt pigments imported from Persia ____ the intense blue hue characteristic of Timurid domes. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "accounts for", "B": "accounted for", "C": "is accounting for", "D": "was accounting for"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the plural subject "cobalt pigments" requires a plural verb ("accounted for"), matching the historical past-tense context.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000055$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$hard$seed$,
  $seed$Conventional concrete cures through a chemical hydration reaction that emits substantial carbon dioxide during cement kilning. ____ newer magnesium-based cements absorb ambient carbon dioxide as they harden, turning structural slabs into modest carbon sinks.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "By contrast,", "B": "Consequently,", "C": "For example,", "D": "Furthermore,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: emitting CO2 during production directly contrasts with absorbing CO2 while hardening ("By contrast,").$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000056$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$hard$seed$,
  $seed$While researching medieval irrigation systems in Bukhara, a student recorded these notes:
- Underground channels called karez carry snowmelt from distant foothills to arid plains.
- Because karez channels run beneath the surface, they lose very little water to desert evaporation.
- Modern electric pumps extract groundwater faster, yet often deplete aquifers within decades.$seed$,
  $seed$The student wants to make a generalization comparing the sustainability of karez channels with modern electric pumps. Which choice best accomplishes this?$seed$,
  $seed${"A": "Karez channels carry snowmelt underground from foothills to plains in Bukhara.", "B": "Unlike modern electric pumps that frequently exhaust aquifers within decades, buried karez channels deliver snowmelt sustainably with minimal evaporation.", "C": "Desert evaporation reduces surface water supplies in arid plains.", "D": "Electric pumps extract groundwater much faster than traditional karez channels do."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it contrasts modern pump depletion with karez's low-evaporation sustainability.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000057$seed$,
  $seed$reading_writing$seed$, $seed$Craft and Structure$seed$, $seed$Words in Context$seed$, $seed$hard$seed$,
  $seed$Although the treaty's preamble promised sweeping tariff reductions, the annexed schedules were so ____ with obscure product exemptions that cross-border trade volume barely budged.$seed$,
  $seed$Which choice completes the text with the most logical and precise word?$seed$,
  $seed${"A": "riddled", "B": "unencumbered", "C": "devoid", "D": "harmonized"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "riddled with" means filled throughout with undesirable obstacles (exemptions), explaining why trade volume barely moved despite the preamble's promise.$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000058$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$hard$seed$,
  $seed$Early machine-translation systems relied on hand-coded grammar rules written by linguists, which struggled whenever idioms broke formal syntax. Modern neural models instead learn statistical patterns across billions of translated sentences, capturing colloquial phrasing accurately—though they occasionally hallucinate plausible-sounding details absent from the source text.$seed$,
  $seed$Which choice best summarizes the trade-off described in the text?$seed$,
  $seed${"A": "Neural models handle idiomatic phrasing far better than rule-based systems, yet introduce a risk of inventing ungrounded details.", "B": "Rule-based systems never struggled with idioms, whereas neural models ignore syntax completely.", "C": "Neural models require linguists to hand-code billions of grammar rules.", "D": "Both systems hallucinate details whenever sentences are translated accurately."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: it captures both the gain over rule-based systems (idiomatic fluency) and the drawback (occasional hallucination).$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000059$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  NULL,
  $seed$The botanist cataloged two mountain fern species; the first thrives only on shaded limestone ____ thrives on sun-baked granite ledges. Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "cliffs, the second", "B": "cliffs; the second", "C": "cliffs the second", "D": "cliffs, while the second,"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: "the first thrives..." and "the second thrives..." are two complete independent clauses, so a semicolon joins them cleanly (A is a comma splice, C is a run-on, D puts an invalid comma between subject "the second" and verb "thrives").$seed$,
  false
),
(
  $seed$11000000-0000-4000-8000-000000000060$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$hard$seed$,
  $seed$Geologists expected a massive volcanic eruption to leave a continuous layer of ash across the entire continent. ____ wind patterns shifted mid-eruption, funneling almost all tephra into a narrow northeastern corridor.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Instead,", "B": "Therefore,", "C": "Similarly,", "D": "In other words,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: instead of a continent-wide blanket of ash, wind funneled it into a narrow corridor ("Instead,").$seed$,
  false
)
ON CONFLICT (id) DO UPDATE SET
  section = EXCLUDED.section, domain = EXCLUDED.domain, skill = EXCLUDED.skill,
  difficulty = EXCLUDED.difficulty, passage = EXCLUDED.passage, question_text = EXCLUDED.question_text,
  options_json = EXCLUDED.options_json, correct_option = EXCLUDED.correct_option,
  explanation = EXCLUDED.explanation, is_math = EXCLUDED.is_math;

-- -----------------------------------------------------------------------------
-- PART 2: 60 MATH QUESTIONS & 2 COMPLETE ADAPTIVE MOCK EXAMS
-- IDs 21000000-...-0001..0020 : Medium (M1 pools)
-- IDs 21000000-...-0021..0040 : Easy   (M2 Easy pools)
-- IDs 21000000-...-0041..0060 : Hard   (M2 Hard pools)
-- -----------------------------------------------------------------------------

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math
) VALUES
-- === MEDIUM MATH (0001 - 0020) ===
(
  $seed$21000000-0000-4000-8000-000000000001$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$medium$seed$, NULL,
  $seed$A line in the $xy$-plane has slope $\frac{3}{4}$ and passes through the point $(8, 11)$. What is the $y$-intercept of the line?$seed$,
  $seed${"A": "$5$", "B": "$6$", "C": "$17$", "D": "$-5$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Using $y = mx + b$: $11 = \frac{3}{4}(8) + b = 6 + b$, so $b = 5$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000002$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of Equations$seed$, $seed$medium$seed$, NULL,
  $seed$In the system of equations $\begin{cases} 4x + 6y = 14 \\ kx + 9y = 25 \end{cases}$, $k$ is a constant. If the system has no solution, what is the value of $k$?$seed$,
  $seed${"A": "$6$", "B": "$-6$", "C": "$9$", "D": "$12$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$For no solution, $\frac{4}{k} = \frac{6}{9} = \frac{2}{3} \ne \frac{14}{25}$. Thus $2k = 12 \implies k = 6$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000003$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratics$seed$, $seed$medium$seed$, NULL,
  $seed$If $x^2 - 7x - 18 = 0$, what is the sum of the solutions to the equation?$seed$,
  $seed${"A": "$-7$", "B": "$7$", "C": "$-18$", "D": "$9$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Factoring gives $(x-9)(x+2)=0$, so the roots are $9$ and $-2$, whose sum is $9+(-2)=7$ (or directly $-b/a = 7$).$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000004$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponents and Radicals$seed$, $seed$medium$seed$, NULL,
  $seed$If $2^{x+3} = 32^{x-1}$, what is the value of $x$?$seed$,
  $seed${"A": "$1$", "B": "$2$", "C": "$3$", "D": "$4$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Rewrite $32 = 2^5$, so $2^{x+3} = 2^{5(x-1)} = 2^{5x-5}$. Setting exponents equal: $x+3 = 5x-5 \implies 8 = 4x \implies x = 2$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000005$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$medium$seed$, NULL,
  $seed$A jacket originally priced at $120$ dollars is discounted by $25\%$, and then an $8\%$ sales tax is added to the discounted price. What is the final price, in dollars?$seed$,
  $seed${"A": "$90.00$", "B": "$97.20$", "C": "$99.60$", "D": "$102.00$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$After a $25\%$ discount, the price is $120(0.75) = 90$ dollars. Adding $8\%$ tax gives $90(1.08) = 97.20$ dollars.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000006$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Statistics$seed$, $seed$medium$seed$, NULL,
  $seed$The mean of five numbers is $18$. When a sixth number is added, the mean of the six numbers becomes $20$. What is the sixth number?$seed$,
  $seed${"A": "$22$", "B": "$28$", "C": "$30$", "D": "$32$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$The sum of the first five numbers is $5(18) = 90$. The sum of all six is $6(20) = 120$. Thus the sixth number is $120 - 90 = 30$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000007$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$A circle in the $xy$-plane has equation $(x-3)^2 + (y+4)^2 = 49$. What is the circumference of the circle?$seed$,
  $seed${"A": "$7\\pi$", "B": "$14\\pi$", "C": "$49\\pi$", "D": "$98\\pi$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Here $r^2 = 49$, so $r = 7$. The circumference is $2\pi r = 2\pi(7) = 14\pi$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000008$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Trigonometry$seed$, $seed$medium$seed$, NULL,
  $seed$In right triangle $ABC$, $\angle C = 90^\circ$ and $\sin A = \frac{5}{13}$. What is the value of $\cos B$?$seed$,
  $seed${"A": "$\\frac{5}{13}$", "B": "$\\frac{12}{13}$", "C": "$\\frac{5}{12}$", "D": "$\\frac{13}{5}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$In a right triangle with $\angle C = 90^\circ$, angles $A$ and $B$ are complementary ($A+B=90^\circ$), so $\cos B = \sin A = \frac{5}{13}$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000009$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$If $5 - 3x > 23$, which inequality represents all possible values of $x$?$seed$,
  $seed${"A": "$x > -6$", "B": "$x < -6$", "C": "$x > 6$", "D": "$x < 6$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Subtracting $5$ gives $-3x > 18$. Dividing by $-3$ flips the inequality sign, giving $x < -6$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000010$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Polynomials$seed$, $seed$medium$seed$, NULL,
  $seed$Which expression is equivalent to $(3x^2 - 4x + 5) - (x^2 + 2x - 7)$?$seed$,
  $seed${"A": "$2x^2 - 6x + 12$", "B": "$2x^2 - 2x - 2$", "C": "$2x^2 - 6x - 2$", "D": "$4x^2 - 6x + 12$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Distribute the subtraction: $3x^2 - x^2 = 2x^2$, $-4x - 2x = -6x$, and $5 - (-7) = 12$, giving $2x^2 - 6x + 12$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000011$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Word Problems$seed$, $seed$medium$seed$, NULL,
  $seed$A bike rental shop charges a flat fee of $12$ dollars plus $4.50$ dollars per hour. If a customer pays a total of $39$ dollars, for how many hours did the customer rent the bike?$seed$,
  $seed${"A": "$4$", "B": "$5$", "C": "$6$", "D": "$8$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Set up $12 + 4.5h = 39$. Subtract $12$: $4.5h = 27 \implies h = \frac{27}{4.5} = 6$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000012$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Perpendicular Lines$seed$, $seed$medium$seed$, NULL,
  $seed$Line $\ell$ is defined by $2x + 5y = 10$. What is the slope of a line perpendicular to line $\ell$?$seed$,
  $seed${"A": "$-\\frac{2}{5}$", "B": "$\\frac{2}{5}$", "C": "$-\\frac{5}{2}$", "D": "$\\frac{5}{2}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Solve for $y$: $y = -\frac{2}{5}x + 2$, so line $\ell$ has slope $-\frac{2}{5}$. A perpendicular line has negative reciprocal slope $\frac{5}{2}$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000013$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Functions$seed$, $seed$medium$seed$, NULL,
  $seed$Let $g(x) = 2(x - 4)^2 + 3$. What are the coordinates of the vertex of the graph of $y = g(x)$?$seed$,
  $seed${"A": "$(-4, 3)$", "B": "$(4, 3)$", "C": "$(4, -3)$", "D": "$(2, 3)$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$In vertex form $a(x-h)^2 + k$, $h = 4$ and $k = 3$, so the vertex is $(4, 3)$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000014$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Factoring$seed$, $seed$medium$seed$, NULL,
  $seed$If $x > 0$ and $\frac{x^2 - 16}{x - 4} = 11$, what is the value of $x$?$seed$,
  $seed${"A": "$4$", "B": "$7$", "C": "$11$", "D": "$15$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Factor the numerator: $\frac{(x-4)(x+4)}{x-4} = x+4$ (for $x \ne 4$). Thus $x + 4 = 11 \implies x = 7$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000015$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Probability$seed$, $seed$medium$seed$, NULL,
  $seed$A bag contains $5$ red marbles, $7$ blue marbles, and $8$ green marbles. If one marble is chosen at random, what is the probability that it is NOT green?$seed$,
  $seed${"A": "$\\frac{2}{5}$", "B": "$\\frac{3}{5}$", "C": "$\\frac{7}{20}$", "D": "$\\frac{1}{4}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Total marbles $= 5 + 7 + 8 = 20$. Non-green marbles $= 5 + 7 = 12$. Probability $= \frac{12}{20} = \frac{3}{5}$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000016$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Rates and Units$seed$, $seed$medium$seed$, NULL,
  $seed$A train travels at a constant speed of $90$ kilometers per hour. How many meters does the train travel in $40$ seconds?$seed$,
  $seed${"A": "$1000$", "B": "$1500$", "C": "$2400$", "D": "$3600$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Convert $90\text{ km/h}$ to $\text{m/s}$: $\frac{90{,}000\text{ m}}{3600\text{ s}} = 25\text{ m/s}$. In $40$ seconds, distance $= 25 \times 40 = 1000\text{ m}$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000017$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Volume$seed$, $seed$medium$seed$, NULL,
  $seed$A right circular cylinder has radius $4$ inches and height $9$ inches. What is its volume, in cubic inches?$seed$,
  $seed${"A": "$36\\pi$", "B": "$72\\pi$", "C": "$144\\pi$", "D": "$324\\pi$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Volume $V = \pi r^2 h = \pi (4^2)(9) = 16 \times 9\pi = 144\pi$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000018$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Triangles$seed$, $seed$medium$seed$, NULL,
  $seed$In a $30^\circ\text{-}60^\circ\text{-}90^\circ$ right triangle, the hypotenuse has length $16$. What is the length of the side opposite the $60^\circ$ angle?$seed$,
  $seed${"A": "$8$", "B": "$8\\sqrt{2}$", "C": "$8\\sqrt{3}$", "D": "$16\\sqrt{3}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Side ratios are $1 : \sqrt{3} : 2$. With hypotenuse $2x = 16$, $x = 8$, so the side opposite $60^\circ$ is $x\sqrt{3} = 8\sqrt{3}$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000019$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Exponential Growth$seed$, $seed$medium$seed$, NULL,
  $seed$A bacteria culture doubles every $3$ hours. If there are initially $500$ bacteria, how many bacteria will there be after $12$ hours?$seed$,
  $seed${"A": "$2000$", "B": "$4000$", "C": "$8000$", "D": "$16000$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$In $12$ hours there are $\frac{12}{3} = 4$ doubling periods: $500 \times 2^4 = 500 \times 16 = 8000$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000020$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of Equations$seed$, $seed$medium$seed$, NULL,
  $seed$If $3x + 2y = 22$ and $x - y = 4$, what is the value of $x + y$?$seed$,
  $seed${"A": "$6$", "B": "$8$", "C": "$10$", "D": "$12$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$From $x = y + 4$, substitute into $3(y+4) + 2y = 22 \implies 5y + 12 = 22 \implies y = 2$, so $x = 6$. Thus $x + y = 8$.$seed$,
  true
),

-- === EASY MATH (0021 - 0040) ===
(
  $seed$21000000-0000-4000-8000-000000000021$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$easy$seed$, NULL,
  $seed$If $4x - 9 = 15$, what is the value of $2x$?$seed$,
  $seed${"A": "$6$", "B": "$12$", "C": "$24$", "D": "$3$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Adding $9$ gives $4x = 24$, so dividing by $2$ immediately gives $2x = 12$ (or $x = 6$, so $2x = 12$).$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000022$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Functions$seed$, $seed$easy$seed$, NULL,
  $seed$For the function $h(x) = 5x + 7$, what is the value of $h(3)$?$seed$,
  $seed${"A": "$15$", "B": "$22$", "C": "$35$", "D": "$10$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Substitute $x = 3$: $h(3) = 5(3) + 7 = 15 + 7 = 22$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000023$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponents$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $(3x^2)^3$?$seed$,
  $seed${"A": "$9x^5$", "B": "$9x^6$", "C": "$27x^5$", "D": "$27x^6$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$$(3x^2)^3 = 3^3 \cdot (x^2)^3 = 27x^6$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000024$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratics$seed$, $seed$easy$seed$, NULL,
  $seed$What are the solutions to $(x - 5)(x + 8) = 0$?$seed$,
  $seed${"A": "$5$ and $-8$", "B": "$-5$ and $8$", "C": "$5$ and $8$", "D": "$-5$ and $-8$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Setting each factor to zero gives $x - 5 = 0 \implies x = 5$ and $x + 8 = 0 \implies x = -8$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000025$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$What is $35\%$ of $200$?$seed$,
  $seed${"A": "$35$", "B": "$65$", "C": "$70$", "D": "$75$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$$0.35 \times 200 = 70$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000026$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios$seed$, $seed$easy$seed$, NULL,
  $seed$A printer prints $45$ pages in $3$ minutes. At this constant rate, how many pages will it print in $10$ minutes?$seed$,
  $seed${"A": "$135$", "B": "$150$", "C": "$180$", "D": "$450$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$The rate is $\frac{45}{3} = 15$ pages per minute. In $10$ minutes, it prints $15 \times 10 = 150$ pages.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000027$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Angles$seed$, $seed$easy$seed$, NULL,
  $seed$Two angles of a triangle measure $48^\circ$ and $67^\circ$. What is the measure of the third angle?$seed$,
  $seed${"A": "$55^\\circ$", "B": "$65^\\circ$", "C": "$75^\\circ$", "D": "$115^\\circ$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Triangle angles sum to $180^\circ$: $180 - (48 + 67) = 180 - 115 = 65^\circ$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000028$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and Perimeter$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangle has length $12$ meters and perimeter $38$ meters. What is the area of the rectangle, in square meters?$seed$,
  $seed${"A": "$76$", "B": "$84$", "C": "$156$", "D": "$312$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Perimeter $2(12 + w) = 38 \implies 12 + w = 19 \implies w = 7$. Area $= 12 \times 7 = 84$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000029$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Slope$seed$, $seed$easy$seed$, NULL,
  $seed$What is the slope of the line passing through $(2, 5)$ and $(6, 17)$?$seed$,
  $seed${"A": "$2$", "B": "$3$", "C": "$4$", "D": "$12$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Slope $m = \frac{17 - 5}{6 - 2} = \frac{12}{4} = 3$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000030$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Median$seed$, $seed$easy$seed$, NULL,
  $seed$What is the median of the data set $\{14, 6, 22, 9, 11, 18\}$?$seed$,
  $seed${"A": "$11$", "B": "$12.5$", "C": "$13.3$", "D": "$14$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Sort the values: $6, 9, 11, 14, 18, 22$. The median is the average of the two middle numbers: $\frac{11 + 14}{2} = 12.5$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000031$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$easy$seed$, NULL,
  $seed$If $\frac{x}{5} + 3 = 9$, what is the value of $x$?$seed$,
  $seed${"A": "$6$", "B": "$30$", "C": "$45$", "D": "$60$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Subtract $3$: $\frac{x}{5} = 6$, then multiply by $5$ to get $x = 30$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000032$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Square Roots$seed$, $seed$easy$seed$, NULL,
  $seed$If $\sqrt{x + 9} = 7$, what is the value of $x$?$seed$,
  $seed${"A": "$-2$", "B": "$16$", "C": "$40$", "D": "$58$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Squaring both sides gives $x + 9 = 49 \implies x = 40$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000033$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Polynomial Evaluation$seed$, $seed$easy$seed$, NULL,
  $seed$If $p(x) = x^2 - 3x + 4$, what is $p(-2)$?$seed$,
  $seed${"A": "$-6$", "B": "$2$", "C": "$10$", "D": "$14$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$$p(-2) = (-2)^2 - 3(-2) + 4 = 4 + 6 + 4 = 14$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000034$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Unit Conversion$seed$, $seed$easy$seed$, NULL,
  $seed$A ribbon is $3.5$ meters long. What is its length in centimeters? ($1\text{ meter} = 100\text{ centimeters}$)$seed$,
  $seed${"A": "$35$", "B": "$350$", "C": "$3500$", "D": "$0.035$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$$3.5 \times 100 = 350\text{ cm}$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000035$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Triangles$seed$, $seed$easy$seed$, NULL,
  $seed$A triangle has base $14$ units and height $9$ units. What is the area of the triangle, in square units?$seed$,
  $seed${"A": "$23$", "B": "$63$", "C": "$126$", "D": "$46$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Area $= \frac{1}{2}bh = \frac{1}{2}(14)(9) = 63$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000036$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Word Problems$seed$, $seed$easy$seed$, NULL,
  $seed$Nadia has $45$ dollars and saves $15$ dollars each week. Which expression gives her total savings, in dollars, after $w$ weeks?$seed$,
  $seed${"A": "$45w + 15$", "B": "$15w + 45$", "C": "$60w$", "D": "$45 - 15w$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$She starts with $45$ and adds $15$ per week, giving $15w + 45$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000037$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$Out of $40$ students in a club, $28$ attended Saturday's workshop. What percentage of the club attended?$seed$,
  $seed${"A": "$28\\%$", "B": "$56\\%$", "C": "$70\\%$", "D": "$75\\%$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$$\frac{28}{40} = \frac{7}{10} = 70\%$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000038$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Volume$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangular box has length $5$, width $4$, and height $6$. What is its volume?$seed$,
  $seed${"A": "$15$", "B": "$20$", "C": "$60$", "D": "$120$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Volume $= lwh = 5 \times 4 \times 6 = 120$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000039$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Distribution$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $4x(x - 3) + 2(x - 3)$?$seed$,
  $seed${"A": "$(4x + 2)(x - 3)$", "B": "$6x(x - 3)$", "C": "$4x^2 - 10x + 6$", "D": "$4x^2 - 14x - 6$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Factor out the common binomial $(x - 3)$: $(4x + 2)(x - 3)$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000040$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right Triangles$seed$, $seed$easy$seed$, NULL,
  $seed$A right triangle has hypotenuse $13$ and one leg of length $5$. What is the length of the other leg?$seed$,
  $seed${"A": "$8$", "B": "$10$", "C": "$12$", "D": "$18$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$By the Pythagorean theorem, $b = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12$.$seed$,
  true
),

-- === HARD MATH (0041 - 0060) ===
(
  $seed$21000000-0000-4000-8000-000000000041$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Absolute Value$seed$, $seed$hard$seed$, NULL,
  $seed$What is the sum of all solutions to $|2x - 7| = x + 5$?$seed$,
  $seed${"A": "$\\frac{2}{3}$", "B": "$12$", "C": "$\\frac{38}{3}$", "D": "$14$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Case 1: $2x - 7 = x + 5 \implies x = 12$ (check: $|17| = 17$, valid). Case 2: $2x - 7 = -(x + 5) \implies 3x = 2 \implies x = \frac{2}{3}$ (check: $|\frac{4}{3}-7| = \frac{17}{3} = \frac{2}{3}+5$, valid). Sum $= 12 + \frac{2}{3} = \frac{38}{3}$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000042$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Infinitely Many Solutions$seed$, $seed$hard$seed$, NULL,
  $seed$In the equation $a(3x - 2) + bx = 18x - 10$, $a$ and $b$ are constants. If the equation has infinitely many solutions for $x$, what is the value of $b$?$seed$,
  $seed${"A": "$3$", "B": "$5$", "C": "$6$", "D": "$15$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Expand the left side: $(3a + b)x - 2a = 18x - 10$. For infinitely many solutions, $-2a = -10 \implies a = 5$, and $3a + b = 18 \implies 15 + b = 18 \implies b = 3$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000043$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Discriminant$seed$, $seed$hard$seed$, NULL,
  $seed$The equation $3x^2 - kx + 12 = 0$ has no real solutions, where $k$ is a positive integer. What is the greatest possible value of $k$?$seed$,
  $seed${"A": "$11$", "B": "$12$", "C": "$13$", "D": "$143$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$No real solutions requires discriminant $(-k)^2 - 4(3)(12) < 0 \implies k^2 < 144 \implies -12 < k < 12$. The greatest integer is $k = 11$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000044$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponential Models$seed$, $seed$hard$seed$, NULL,
  $seed$An investment's value $V(t)$ in dollars after $t$ years is modeled by $V(t) = 1500(1.06)^{2t}$. What is the approximate annual percent increase in the investment's value?$seed$,
  $seed${"A": "$6.00\\%$", "B": "$12.00\\%$", "C": "$12.36\\%$", "D": "$15.00\\%$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Rewrite $(1.06)^{2t} = ((1.06)^2)^t = (1.1236)^t$. The annual growth factor is $1.1236$, which represents a $12.36\%$ annual increase.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000045$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Weighted Mean$seed$, $seed$hard$seed$, NULL,
  $seed$Class A has $18$ students with a mean test score of $82$. Class B has $12$ students. If the combined mean score of all $30$ students is $86$, what is the mean score of Class B?$seed$,
  $seed${"A": "$88$", "B": "$90$", "C": "$92$", "D": "$94$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Total points $= 30 \times 86 = 2580$. Class A points $= 18 \times 82 = 1476$. Class B points $= 2580 - 1476 = 1104$. Mean of Class B $= \frac{1104}{12} = 92$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000046$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Conditional Probability$seed$, $seed$hard$seed$, NULL,
  $seed$In a survey of $200$ adults, $120$ own a bicycle, $90$ own a scooter, and $40$ own both. If one adult who owns a bicycle is selected at random, what is the probability that this adult also owns a scooter?$seed$,
  $seed${"A": "$\\frac{1}{5}$", "B": "$\\frac{1}{3}$", "C": "$\\frac{4}{9}$", "D": "$\\frac{2}{3}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Given the adult owns a bicycle ($120$ adults), $40$ also own a scooter. Probability $= \frac{40}{120} = \frac{1}{3}$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000047$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circle Equations$seed$, $seed$hard$seed$, NULL,
  $seed$The equation $x^2 + y^2 - 8x + 12y + 16 = 0$ defines a circle in the $xy$-plane. What is the radius of the circle?$seed$,
  $seed${"A": "$4$", "B": "$6$", "C": "$16$", "D": "$36$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Complete the square: $(x^2 - 8x + 16) + (y^2 + 12y + 36) = -16 + 16 + 36 = 36$. Thus $r^2 = 36 \implies r = 6$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000048$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Arc Length and Radians$seed$, $seed$hard$seed$, NULL,
  $seed$In a circle with radius $15$, an arc has length $10\pi$. What is the measure of the central angle subtending this arc, in degrees?$seed$,
  $seed${"A": "$60^\\circ$", "B": "$90^\\circ$", "C": "$120^\\circ$", "D": "$150^\\circ$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Arc length $s = r\theta \implies 10\pi = 15\theta \implies \theta = \frac{2\pi}{3}$ radians. Converting to degrees: $\frac{2\pi}{3} \times \frac{180^\circ}{\pi} = 120^\circ$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000049$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$System of Inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$If $2x + 3y = 24$ and $x > 3$, what is the greatest possible integer value of $y$?$seed$,
  $seed${"A": "$5$", "B": "$6$", "C": "$7$", "D": "$8$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Since $x > 3$, $2x > 6$, so $3y = 24 - 2x < 18 \implies y < 6$. The greatest integer less than $6$ is $5$ (attained at $x = 4.5, y = 5$).$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000050$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Rational Expressions$seed$, $seed$hard$seed$, NULL,
  $seed$For $x \ne 2$, the expression $\frac{2x^2 - 5x + 1}{x - 2}$ can be written as $2x + a + \frac{b}{x - 2}$, where $a$ and $b$ are constants. What is the value of $a + b$?$seed$,
  $seed${"A": "$-2$", "B": "$-1$", "C": "$0$", "D": "$2$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$By polynomial division (or Remainder Theorem): $f(2) = 2(4) - 10 + 1 = -1$, so $b = -1$. Dividing $2x^2 - 5x + 1 = (x-2)(2x - 1) - 1$, so $a = -1$. Thus $a + b = -1 + (-1) = -2$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000051$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratics$seed$, $seed$hard$seed$, NULL,
  $seed$The parabola $y = a(x - 2)(x - 8)$ passes through $(5, -18)$. What is the $y$-intercept of the parabola?$seed$,
  $seed${"A": "$16$", "B": "$32$", "C": "$-32$", "D": "$2$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Plug in $(5, -18)$: $-18 = a(5-2)(5-8) = -9a \implies a = 2$. At $x = 0$, $y = 2(-2)(-8) = 32$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000052$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Function Composition$seed$, $seed$hard$seed$, NULL,
  $seed$Let $f(x) = 2x + 1$ and $g(x) = x^2 - 3$. For how many real values of $x$ does $f(g(x)) = 13$?$seed$,
  $seed${"A": "$0$", "B": "$1$", "C": "$2$", "D": "$3$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$$f(g(x)) = 2(x^2 - 3) + 1 = 2x^2 - 5 = 13 \implies 2x^2 = 18 \implies x^2 = 9 \implies x = \pm 3$, giving $2$ real solutions.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000053$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Standard Deviation$seed$, $seed$hard$seed$, NULL,
  $seed$Data set $S$ consists of $\{10, 12, 14, 16, 18\}$. If every value in $S$ is multiplied by $3$ and then increased by $5$ to form data set $T$, how does the standard deviation of $T$ compare to the standard deviation of $S$?$seed$,
  $seed${"A": "It is unchanged.", "B": "It is $3$ times as large.", "C": "It is $3$ times as large plus $5$.", "D": "It is $8$ times as large."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Adding a constant ($+5$) shifts every point equally and leaves spread unchanged; multiplying by $3$ scales standard deviation by $|3| = 3$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000054$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Mixture and Rates$seed$, $seed$hard$seed$, NULL,
  $seed$How many liters of a $40\%$ acid solution must be mixed with $12$ liters of a $15\%$ acid solution to obtain a $25\%$ acid solution?$seed$,
  $seed${"A": "$6$", "B": "$8$", "C": "$10$", "D": "$12$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Let $x$ be the liters of $40\%$ solution: $0.40x + 0.15(12) = 0.25(x + 12) \implies 0.40x + 1.8 = 0.25x + 3.0 \implies 0.15x = 1.2 \implies x = 8$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000055$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Similar Solids$seed$, $seed$hard$seed$, NULL,
  $seed$Sphere $A$ has surface area $36\pi$. Sphere $B$ has twice the radius of Sphere $A$. What is the volume of Sphere $B$?$seed$,
  $seed${"A": "$72\\pi$", "B": "$144\\pi$", "C": "$288\\pi$", "D": "$864\\pi$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Surface area $4\pi r_A^2 = 36\pi \implies r_A^2 = 9 \implies r_A = 3$. So $r_B = 6$, and $V_B = \frac{4}{3}\pi(6^3) = \frac{4}{3}\pi(216) = 288\pi$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000056$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Coordinate Geometry$seed$, $seed$hard$seed$, NULL,
  $seed$In the $xy$-plane, triangle $PQR$ has vertices $P(0,0)$, $Q(12,0)$, and $R(6, k)$ with $k > 0$. If the area of triangle $PQR$ is $48$, what is the perimeter of triangle $PQR$?$seed$,
  $seed${"A": "$24$", "B": "$28$", "C": "$32$", "D": "$36$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Base $PQ = 12$, so $\frac{1}{2}(12)k = 48 \implies k = 8$. By symmetry, $PR = QR = \sqrt{6^2 + 8^2} = \sqrt{100} = 10$. Thus the perimeter is $12 + 10 + 10 = 32$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000057$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Rational Equations$seed$, $seed$hard$seed$, NULL,
  $seed$If $\frac{1}{a} + \frac{1}{b} = \frac{5}{6}$ and $ab = 18$, what is the value of $a + b$?$seed$,
  $seed${"A": "$12$", "B": "$15$", "C": "$18$", "D": "$23$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Combine the fractions: $\frac{a+b}{ab} = \frac{5}{6}$. Substituting $ab = 18$ gives $\frac{a+b}{18} = \frac{5}{6} \implies a+b = 18 \cdot \frac{5}{6} = 15$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000058$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Inverse Functions$seed$, $seed$hard$seed$, NULL,
  $seed$For $x \ne -2$, the function $f$ is defined by $f(x) = \frac{3x - 5}{x + 2}$. If $f(c) = 2$, what is the value of $c$?$seed$,
  $seed${"A": "$1$", "B": "$5$", "C": "$9$", "D": "$11$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Set $\frac{3c - 5}{c + 2} = 2$. Multiply by $c + 2$: $3c - 5 = 2c + 4 \implies c = 9$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000059$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Trigonometric Ratios$seed$, $seed$hard$seed$, NULL,
  $seed$In a right triangle, $\theta$ is an acute angle and $\tan\theta = \frac{7}{24}$. What is the value of $\cos\theta$?$seed$,
  $seed${"A": "$\\frac{7}{25}$", "B": "$\\frac{24}{25}$", "C": "$\\frac{25}{24}$", "D": "$\\frac{7}{24}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$With opposite $= 7$ and adjacent $= 24$, hypotenuse $= \sqrt{7^2 + 24^2} = \sqrt{625} = 25$. Thus $\cos\theta = \frac{24}{25}$.$seed$,
  true
),
(
  $seed$21000000-0000-4000-8000-000000000060$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Average Speed$seed$, $seed$hard$seed$, NULL,
  $seed$A driver travels $120$ miles from City A to City B at an average speed of $40$ miles per hour and returns along the same route at $60$ miles per hour. What is the driver's average speed, in miles per hour, for the entire round trip?$seed$,
  $seed${"A": "$45$", "B": "$48$", "C": "$50$", "D": "$52$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Total distance $= 120 + 120 = 240$ miles. Outbound time $= \frac{120}{40} = 3$ hours; return time $= \frac{120}{60} = 2$ hours. Average speed $= \frac{240}{3 + 2} = 48\text{ mph}$.$seed$,
  true
)
ON CONFLICT (id) DO UPDATE SET
  section = EXCLUDED.section, domain = EXCLUDED.domain, skill = EXCLUDED.skill,
  difficulty = EXCLUDED.difficulty, passage = EXCLUDED.passage, question_text = EXCLUDED.question_text,
  options_json = EXCLUDED.options_json, correct_option = EXCLUDED.correct_option,
  explanation = EXCLUDED.explanation, is_math = EXCLUDED.is_math;

-- -----------------------------------------------------------------------------
-- 2 FULL ADAPTIVE MOCK EXAMS (60 disjoint questions each; 40 administered)
-- -----------------------------------------------------------------------------
INSERT INTO public.mock_exams (
  id, title, description,
  rw_m1_ids, rw_m2_easy_ids, rw_m2_hard_ids,
  math_m1_ids, math_m2_easy_ids, math_m2_hard_ids
) VALUES
(
  '30000000-0000-4000-8000-000000000002',
  $seed$Digital SAT Practice Test #1$seed$,
  $seed$Full two-stage adaptive practice exam (10 questions per module, 40 administered across Reading & Writing and Math). Scoring >= 65% on Module 1 routes you to the Hard Module 2; otherwise Easy Module 2.$seed$,
  ARRAY[
    '11000000-0000-4000-8000-000000000001','11000000-0000-4000-8000-000000000002',
    '11000000-0000-4000-8000-000000000003','11000000-0000-4000-8000-000000000004',
    '11000000-0000-4000-8000-000000000005','11000000-0000-4000-8000-000000000006',
    '11000000-0000-4000-8000-000000000007','11000000-0000-4000-8000-000000000008',
    '11000000-0000-4000-8000-000000000009','11000000-0000-4000-8000-000000000010'
  ]::uuid[],
  ARRAY[
    '11000000-0000-4000-8000-000000000021','11000000-0000-4000-8000-000000000022',
    '11000000-0000-4000-8000-000000000023','11000000-0000-4000-8000-000000000024',
    '11000000-0000-4000-8000-000000000025','11000000-0000-4000-8000-000000000026',
    '11000000-0000-4000-8000-000000000027','11000000-0000-4000-8000-000000000028',
    '11000000-0000-4000-8000-000000000029','11000000-0000-4000-8000-000000000030'
  ]::uuid[],
  ARRAY[
    '11000000-0000-4000-8000-000000000041','11000000-0000-4000-8000-000000000042',
    '11000000-0000-4000-8000-000000000043','11000000-0000-4000-8000-000000000044',
    '11000000-0000-4000-8000-000000000045','11000000-0000-4000-8000-000000000046',
    '11000000-0000-4000-8000-000000000047','11000000-0000-4000-8000-000000000048',
    '11000000-0000-4000-8000-000000000049','11000000-0000-4000-8000-000000000050'
  ]::uuid[],
  ARRAY[
    '21000000-0000-4000-8000-000000000001','21000000-0000-4000-8000-000000000002',
    '21000000-0000-4000-8000-000000000003','21000000-0000-4000-8000-000000000004',
    '21000000-0000-4000-8000-000000000005','21000000-0000-4000-8000-000000000006',
    '21000000-0000-4000-8000-000000000007','21000000-0000-4000-8000-000000000008',
    '21000000-0000-4000-8000-000000000009','21000000-0000-4000-8000-000000000010'
  ]::uuid[],
  ARRAY[
    '21000000-0000-4000-8000-000000000021','21000000-0000-4000-8000-000000000022',
    '21000000-0000-4000-8000-000000000023','21000000-0000-4000-8000-000000000024',
    '21000000-0000-4000-8000-000000000025','21000000-0000-4000-8000-000000000026',
    '21000000-0000-4000-8000-000000000027','21000000-0000-4000-8000-000000000028',
    '21000000-0000-4000-8000-000000000029','21000000-0000-4000-8000-000000000030'
  ]::uuid[],
  ARRAY[
    '21000000-0000-4000-8000-000000000041','21000000-0000-4000-8000-000000000042',
    '21000000-0000-4000-8000-000000000043','21000000-0000-4000-8000-000000000044',
    '21000000-0000-4000-8000-000000000045','21000000-0000-4000-8000-000000000046',
    '21000000-0000-4000-8000-000000000047','21000000-0000-4000-8000-000000000048',
    '21000000-0000-4000-8000-000000000049','21000000-0000-4000-8000-000000000050'
  ]::uuid[]
),
(
  '30000000-0000-4000-8000-000000000003',
  $seed$Digital SAT Practice Test #2$seed$,
  $seed$Second complete adaptive practice exam with fresh Reading & Writing passages and Math problem sets across all 8 domains (40 administered questions total).$seed$,
  ARRAY[
    '11000000-0000-4000-8000-000000000011','11000000-0000-4000-8000-000000000012',
    '11000000-0000-4000-8000-000000000013','11000000-0000-4000-8000-000000000014',
    '11000000-0000-4000-8000-000000000015','11000000-0000-4000-8000-000000000016',
    '11000000-0000-4000-8000-000000000017','11000000-0000-4000-8000-000000000018',
    '11000000-0000-4000-8000-000000000019','11000000-0000-4000-8000-000000000020'
  ]::uuid[],
  ARRAY[
    '11000000-0000-4000-8000-000000000031','11000000-0000-4000-8000-000000000032',
    '11000000-0000-4000-8000-000000000033','11000000-0000-4000-8000-000000000034',
    '11000000-0000-4000-8000-000000000035','11000000-0000-4000-8000-000000000036',
    '11000000-0000-4000-8000-000000000037','11000000-0000-4000-8000-000000000038',
    '11000000-0000-4000-8000-000000000039','11000000-0000-4000-8000-000000000040'
  ]::uuid[],
  ARRAY[
    '11000000-0000-4000-8000-000000000051','11000000-0000-4000-8000-000000000052',
    '11000000-0000-4000-8000-000000000053','11000000-0000-4000-8000-000000000054',
    '11000000-0000-4000-8000-000000000055','11000000-0000-4000-8000-000000000056',
    '11000000-0000-4000-8000-000000000057','11000000-0000-4000-8000-000000000058',
    '11000000-0000-4000-8000-000000000059','11000000-0000-4000-8000-000000000060'
  ]::uuid[],
  ARRAY[
    '21000000-0000-4000-8000-000000000011','21000000-0000-4000-8000-000000000012',
    '21000000-0000-4000-8000-000000000013','21000000-0000-4000-8000-000000000014',
    '21000000-0000-4000-8000-000000000015','21000000-0000-4000-8000-000000000016',
    '21000000-0000-4000-8000-000000000017','21000000-0000-4000-8000-000000000018',
    '21000000-0000-4000-8000-000000000019','21000000-0000-4000-8000-000000000020'
  ]::uuid[],
  ARRAY[
    '21000000-0000-4000-8000-000000000031','21000000-0000-4000-8000-000000000032',
    '21000000-0000-4000-8000-000000000033','21000000-0000-4000-8000-000000000034',
    '21000000-0000-4000-8000-000000000035','21000000-0000-4000-8000-000000000036',
    '21000000-0000-4000-8000-000000000037','21000000-0000-4000-8000-000000000038',
    '21000000-0000-4000-8000-000000000039','21000000-0000-4000-8000-000000000040'
  ]::uuid[],
  ARRAY[
    '21000000-0000-4000-8000-000000000051','21000000-0000-4000-8000-000000000052',
    '21000000-0000-4000-8000-000000000053','21000000-0000-4000-8000-000000000054',
    '21000000-0000-4000-8000-000000000055','21000000-0000-4000-8000-000000000056',
    '21000000-0000-4000-8000-000000000057','21000000-0000-4000-8000-000000000058',
    '21000000-0000-4000-8000-000000000059','21000000-0000-4000-8000-000000000060'
  ]::uuid[]
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  rw_m1_ids = EXCLUDED.rw_m1_ids,
  rw_m2_easy_ids = EXCLUDED.rw_m2_easy_ids,
  rw_m2_hard_ids = EXCLUDED.rw_m2_hard_ids,
  math_m1_ids = EXCLUDED.math_m1_ids,
  math_m2_easy_ids = EXCLUDED.math_m2_easy_ids,
  math_m2_hard_ids = EXCLUDED.math_m2_hard_ids;

-- -----------------------------------------------------------------------------
-- PART 3: 5 SAT ARTICLES & 4 STRATEGY LESSONS
-- -----------------------------------------------------------------------------
INSERT INTO public.articles (id, title, category, content_markdown, reading_time_min, difficulty)
VALUES
(
  '40000000-0000-4000-8000-000000000006',
  'Echoes of the Silk Road: Why Samarkand''s Observatories Changed Celestial Cartography',
  'History of Science',
  $md$### Echoes of the Silk Road: Why Samarkand's Observatories Changed Celestial Cartography

In the early fifteenth century, Samarkand stood at the crossroads of Eurasian scholarship, drawing astronomers, mathematicians, and instrument makers from Khorasan to the borders of Ming China. At the center of this intellectual flowering stood Ulugh Beg, grandson of Timur, who established not merely a grand madrasah on Registan Square but an observational complex whose precision remained unmatched for more than a century.

Completed around 1420 on a rocky hill outside the city, the Samarkand Observatory centered on a monumental marble sextant—known as the Fakhri sextant—carved forty meters into bedrock along the local meridian. Because earlier portable brass astrolabes suffered from flexing under their own weight and coarse graduation marks, astronomers struggled to separate genuine orbital irregularities from mechanical error. By anchoring the giant arc directly inside solid limestone and engraving minute subdivisions down to arcseconds, Ulugh Beg's team eliminated structural wobble and achieved unprecedented angular resolution.

Working collaboratively with scholars such as Ali Qushji and Jamshid al-Kashi, the observatory compiled the *Zij-i Sultani*, a star catalog published around 1437 that independently remeasured the positions of nearly a thousand stars rather than copying Ptolemaic tables uncritically. Their calculation of the length of the sidereal year differed from modern atomic measurements by roughly one minute—an extraordinary triumph of naked-eye instrumentation. Equally remarkable, the observatory's trigonometric tables refined sine values to sixteen decimal places, demonstrating how empirical observation and pure mathematics reinforced one another along the Silk Road.$md$,
  3,
  'medium'
),
(
  '40000000-0000-4000-8000-000000000007',
  'The Wood Wide Web Reconsidered: Cooperation and Competition Beneath Forest Soils',
  'Forest Ecology',
  $md$### The Wood Wide Web Reconsidered: Cooperation and Competition Beneath Forest Soils

Over the past three decades, popular science writing has enthusiastically embraced the metaphor of the "wood wide web," depicting temperate forests as harmonious cooperatives in which towering mother trees nourish shaded seedlings through underground fungal filaments. While mycorrhizal networks—symbiotic partnerships linking tree roots with threadlike fungal hyphae—undoubtedly shuttle carbon, nitrogen, and phosphorus between neighboring plants, recent meta-analyses caution that ecological reality is considerably more nuanced than romanticized altruism suggests.

Field experiments using stable carbon isotopes confirm that resources can indeed traverse fungal bridges connecting mature trees and saplings. Yet forest ecologists point out that tracing labeled carbon does not automatically prove deliberate parental care. Fungi are autonomous organisms with their own evolutionary incentives: they trade mineral nutrients extracted from soil for photosynthetic sugars, channeling supplies toward whichever host provides the richest carbon return. Consequently, vigorous canopy trees often receive greater fungal investment than struggling understory seedlings.

Moreover, controlled trenching trials—which sever fungal connections while leaving root access to soil water intact—yield sharply divergent outcomes depending on climate, soil fertility, and tree species. In nutrient-poor boreal forests, mycorrhizal networks frequently boost seedling survival; in denser temperate stands, however, fungal pathways can occasionally transmit growth-inhibiting allelopathic compounds or intensify competition for scarce water. Rather than overturning the importance of underground symbioses, contemporary research reframes the forest floor as a dynamic biological marketplace shaped simultaneously by mutualism, asymmetric trade, and selective competition.$md$,
  3,
  'hard'
),
(
  '40000000-0000-4000-8000-000000000008',
  'Designing for Earthquakes: How Base Isolation Protects Historic and Modern Skylines',
  'Structural Engineering',
  $md$### Designing for Earthquakes: How Base Isolation Protects Historic and Modern Skylines

For most of modern engineering history, seismic building codes focused primarily on stiffness and brute strength: reinforcing concrete columns with dense steel cages so structures would not collapse during violent ground shaking. Yet even when a rigidly anchored building remains standing after a major earthquake, intense floor accelerations can shatter glass facades, topple hospital equipment, and buckle interior partitions, rendering the structure unusable for months.

To address this vulnerability, structural engineers increasingly deploy **base isolation**, a design philosophy that decouples a superstructure from violent horizontal ground motion. Instead of bolting a building directly to bedrock, engineers rest the entire frame upon flexible bearings—typically laminated alternating layers of vulcanized rubber and thin steel plates surrounding a deformable lead core. During a tremor, the soil and foundation shift rapidly back and forth, while the elastomeric bearings deform laterally and absorb kinetic energy, allowing the upper floors to sway gently as a nearly rigid unit at a much lower frequency.

Because base isolation reduces peak lateral accelerations inside upper stories by up to seventy percent, it has proven particularly valuable for retrofitting irreplaceable historic monuments without disfiguring their masonry exteriors. Museums, city halls, and centuries-old brick landmarks from San Francisco to Tokyo have been jacked up temporarily onto steel transfer beams so seismic isolators could be slipped beneath their foundations. Although higher upfront excavation costs limit adoption in low-rise housing, base isolation demonstrates that enduring safety often comes not from resisting nature rigidly, but from yielding strategically.$md$,
  3,
  'medium'
),
(
  '40000000-0000-4000-8000-000000000009',
  'Listening to Glaciers: How Passive Acoustics Reveals Hidden Meltwater Rivers',
  'Earth Science',
  $md$### Listening to Glaciers: How Passive Acoustics Reveals Hidden Meltwater Rivers

Measuring how rapidly Greenland's and Antarctica's ice sheets shed meltwater into rising seas poses a stubborn observational challenge. Satellite radar captures surface elevation changes and seasonal melt ponds, yet the decisive action often happens out of sight—hundreds of meters beneath solid ice, where pressurized meltwater streams lubricate the bed and accelerate glacial sliding toward the ocean. Drilling boreholes down to the bedrock yields pinpoint readings, but maintaining instruments inside shifting ice across vast polar basins is prohibitively expensive.

To peer beneath the surface without drilling, glaciologists have borrowed tools from seismology and underwater acoustics: arrays of rugged geophones placed directly on glacial ice. As subglacial meltwater surges through jagged ice tunnels and tumbles over boulders, turbulent flow generates continuous high-frequency seismic tremors. By triangulating the arrival times and frequency spectra of these acoustic waves across multiple surface sensors, researchers can track when subglacial conduits swell during warm afternoons, how swiftly pressure builds after summer rainstorms, and when drainage channels collapse each autumn.

Early deployments in Alpine and Greenland glaciers revealed a surprising seasonal rhythm: identical volumes of surface meltwater drive much faster ice acceleration in early summer, before subglacial channels have widened enough to drain water efficiently, than in late August once spacious tunnels form. Passive acoustic monitoring thus converts the faint rumble of hidden rivers into real-time diagnostics of ice-sheet stability.$md$,
  3,
  'medium'
),
(
  '40000000-0000-4000-8000-000000000010',
  'Beyond the Metronome: Expressive Microtiming in Ensemble Jazz Performance',
  'Musicology',
  $md$### Beyond the Metronome: Expressive Microtiming in Ensemble Jazz Performance

If a digital drum machine plays a jazz swing pattern with mathematically exact subdivisions, trained listeners immediately hear the result as stiff and mechanical. Yet when musicologists measure live recordings by celebrated acoustic quartets using millisecond-accurate waveform software, they discover a paradox: the musicians are neither sloppy nor drifting randomly out of tempo. Instead, ensemble players systematically shift individual notes forward or backward by mere ten to twenty milliseconds relative to an imaginary metronomic grid—a subtle discipline researchers call **expressive microtiming**.

In a classic swing groove, for example, a bassist may place quarter notes slightly ahead of the center of the beat to generate forward momentum, while a soloist phrases melodically behind the beat to evoke relaxed tension. Crucially, these micro-offsets are coordinated rather than chaotic: when a drummer accelerates a cymbal ride subtly during a solo's climax, bandmates recalibrate within a single measure, preserving shared pulse while stretching expressive elasticity.

Laboratory listening trials confirm that listeners without formal musical training consistently rate recordings containing natural microtiming variations as more engaging and emotionally vivid than quantized versions stripped of micro-deviations. Far from representing imperfection, those tiny temporal negotiations reveal how human musicians transform rigid mathematical ratios into living conversation.$md$,
  3,
  'easy'
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  content_markdown = EXCLUDED.content_markdown,
  reading_time_min = EXCLUDED.reading_time_min,
  difficulty = EXCLUDED.difficulty;

INSERT INTO public.lessons (id, section, domain, title, content_markdown, order_index)
VALUES
(
  '50000000-0000-4000-8000-000000000005',
  'reading_writing',
  'Information and Ideas',
  'Command of Evidence: Isolating Variables and Rejecting Half-True Choices',
  $md$## Command of Evidence: Isolating Variables and Rejecting Half-True Choices

Command of Evidence questions ask you to identify which finding, quotation, or experimental detail directly supports—or weakens—a specific claim. Most students lose points here not because they misread the passage, but because they fall for **half-true distractors**.

---

### 1. The Claim-to-Evidence Bridge

1. **Summarize the exact hypothesis in 6–8 words.** Identify the *cause* and the *predicted effect*.
2. **Look for controlled comparison.** If a researcher claims Factor X causes Outcome Y, valid evidence must isolate Factor X while holding competing explanations constant.
3. **Eliminate three classic traps:**
   - **True statement, wrong variable:** Mentions an accurate fact from the passage that does not test the specific claim.
   - **Correlation without comparison:** Shows only one group (e.g., *"coated seeds reached 67%"*) without comparing it against the control group.
   - **Reversed direction:** Shows the opposite trend.

---

### 2. Quick Practice Checklist

- Always verify **both sides** of a comparison (*warm vs. cool*, *with trees vs. without trees*).
- In literary evidence questions, pick the detail that proves the critic's *exact interpretive adjective* (e.g., *ironic*, *alienated*, *pragmatic*), not merely a plot summary.$md$,
  5
),
(
  '50000000-0000-4000-8000-000000000006',
  'reading_writing',
  'Expression of Ideas',
  'Transitions & Rhetorical Synthesis: Matching Logic Without Reading Everything Twice',
  $md$## Transitions & Rhetorical Synthesis: Matching Logic Without Reading Everything Twice

Transitions and Rhetorical Synthesis questions sit near the end of every Reading & Writing module and reward disciplined structural reading.

---

### 1. Four Transition Families

- **Addition / Continuation:** *moreover, furthermore, in addition, similarly, likewise*
- **Contrast / Concession:** *however, nevertheless, by contrast, instead, conversely*
- **Cause / Consequence:** *therefore, consequently, accordingly, thus, as a result*
- **Example / Specification:** *for example, for instance, specifically*

**Pro Tip:** If two transition choices belong to the exact same family and register (for instance, *Furthermore,* and *Moreover,*), neither can be uniquely right—look to another family!

---

### 2. Rhetorical Synthesis Strategy

1. Read the **goal sentence first** (*"The student wants to emphasize..."*).
2. Underline the **2 concrete requirements** in the prompt (e.g., *contrast X with Y* AND *mention cost*).
3. Reject any choice that satisfies only one requirement, even if every fact in it is true.$md$,
  6
),
(
  '50000000-0000-4000-8000-000000000007',
  'math',
  'Problem-Solving and Data Analysis',
  'Percentages, Successive Changes, and Weighted Averages',
  $md$## Percentages, Successive Changes, and Weighted Averages

Percent and average problems appear across every Math module. Using **multiplier factors** prevents the #1 mistake on multi-step percent questions.

---

### 1. Multiplier Shortcuts

- An increase of $p\%$ multiplies by $(1 + \frac{p}{100})$.
- A decrease of $p\%$ multiplies by $(1 - \frac{p}{100})$.
- **Successive changes never simply add:** A $20\%$ increase followed by a $20\%$ decrease gives:
  $$1.20 \times 0.80 = 0.96 \implies 4\%\text{ net decrease}$$

---

### 2. Weighted Averages

When combining two groups of sizes $n_1$ and $n_2$ with means $\mu_1$ and $\mu_2$:
$$\mu_{\text{total}} = \frac{n_1 \mu_1 + n_2 \mu_2}{n_1 + n_2}$$

Never average $\mu_1$ and $\mu_2$ directly unless $n_1 = n_2$!$md$,
  7
),
(
  '50000000-0000-4000-8000-000000000008',
  'math',
  'Geometry and Trigonometry',
  'Circles, Arc Length, and Complementary Trig Identities',
  $md$## Circles, Arc Length, and Complementary Trig Identities

Geometry & Trigonometry accounts for roughly $15\%$ of SAT Math, and three high-yield formulas appear repeatedly.

---

### 1. Completing the Square for Circles

To convert $x^2 + y^2 + Dx + Ey + F = 0$ into $(x - h)^2 + (y - k)^2 = r^2$:
- Halve $D$ and $E$, square them, and add both squares to the right side!
- Example: $x^2 - 8x + y^2 + 12y = -16 \implies (x-4)^2 + (y+6)^2 = -16 + 16 + 36 = 36 \implies r = 6$.

---

### 2. Arc Length & Sector Area

- Degrees fraction: $\frac{\theta^\circ}{360^\circ} \times (2\pi r)$ for arc length; $\frac{\theta^\circ}{360^\circ} \times (\pi r^2)$ for sector area.
- Radians: $s = r\theta$, $A = \frac{1}{2}r^2\theta$.

---

### 3. Complementary Angles in Right Triangles

If $A + B = 90^\circ$, then always:
$$\sin A = \cos B \qquad \text{and} \qquad \cos A = \sin B$$$md$,
  8
)
ON CONFLICT (id) DO UPDATE SET
  section = EXCLUDED.section,
  domain = EXCLUDED.domain,
  title = EXCLUDED.title,
  content_markdown = EXCLUDED.content_markdown,
  order_index = EXCLUDED.order_index;

COMMIT;
