-- =============================================================================
-- Dovon Prep — 300-Question Bank: Batch 2 (50 Reading & Writing Questions)
-- Domains: Information and Ideas (30: 10E, 10M, 10H) + Standard English Conventions (20: 7E, 6M, 7H)
-- IDs: 00000000-0000-4000-b002-000000000001 .. 00000000-0000-4000-b002-000000000050
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
-- === INFORMATION AND IDEAS: EASY (0001 - 0010) ===
(
  $seed$00000000-0000-4000-b002-000000000001$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$easy$seed$,
  $seed$In 1962, marine archaeologist Dr. George Bass excavated a Bronze Age shipwreck off Turkey's coast using rigid scuba grids rather than heavy salvage claws. By sketching every copper ingot's position underwater before lifting it, his team mapped trade links stretching from Cyprus to Egypt without shattering fragile ceramic jars.$seed$,
  $seed$According to the text, why did Dr. George Bass's team map artifacts underwater before lifting them?$seed$,
  $seed${"A": "To document spatial trade clues while protecting fragile pottery from damage", "B": "To avoid renting expensive salvage barges from coastal ports", "C": "To sell the intact ceramic jars more quickly to regional collectors", "D": "To verify whether the shipwreck had occurred during the nineteenth century"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: sketching positions before lifting preserved archaeological context ("mapped trade links") and avoided breaking delicate jars. C invents a commercial motive absent from the passage.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000002$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$easy$seed$,
  $seed$Although wild olive trees in Spain tolerate months of summer drought, commercial orchards still lose buds during sudden April cold snaps. Horticulturist Dr. Carmen Vega tested misting tree rows lightly just before dawn freezes; as thin water droplets turned to ice, they released latent heat that kept delicate blossoms near zero degrees Celsius.$seed$,
  $seed$Which choice best states the main idea of the text?$seed$,
  $seed${"A": "Lightly freezing water sprays can protect olive blossoms during spring frosts", "B": "Commercial Spanish olives require heavy summer irrigation to set fruit", "C": "Wild olive trees survive winter better than irrigated orchard cultivars", "D": "April cold snaps destroy all fruit crops across Mediterranean valleys"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the passage explains how misting before dawn frosts releases latent heat upon freezing, shielding buds near zero degrees. D exaggerates with "all fruit crops."$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000003$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$easy$seed$,
  $seed$A neighborhood bookstore tested placing staff handwritten review cards beneath twenty newly released history titles while leaving another twenty history titles without cards on an identical shelf. Managers predicted that personal recommendations would increase reader interest.$seed$,
  $seed$Which finding, if true, would most directly support the managers' prediction?$seed$,
  $seed${"A": "Customers bought history titles faster on Saturday afternoons than on Tuesday mornings", "B": "History books with staff review cards sold nearly twice as many copies as unmarked titles on the same shelf", "C": "More customers picked up poetry collections near the checkout counter than before", "D": "Titles displayed above eye level cost slightly less than titles on bottom shelves"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: comparing sales of carded vs. unmarked history titles on the identical shelf directly tests whether staff notes boosted purchases. A tracks time of week rather than the review-card variable.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000004$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$easy$seed$,
  $seed$During winter dormancy, arctic ground squirrels lower their body temperature to nearly freezing and wake briefly every two weeks for twelve hours. Physiologists measuring liver proteins noticed that the squirrels synthesize protective cellular compounds only during those short warm-up intervals, never while deeply torpid. Researchers conclude that periodic awakenings are necessary because ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "essential cellular repairs cannot proceed at near-freezing dormancy temperatures", "B": "predators locate sleeping squirrels whenever body temperature rises", "C": "squirrels forage for buried berries outside their burrows every two weeks", "D": "arctic winters last twice as long as winters in temperate grasslands"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: since protective proteins are synthesized solely during the warm-up intervals and never during cold torpor, warming up enables vital cellular maintenance. C contradicts winter dormancy.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000005$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Quantitative Evidence$seed$, $seed$easy$seed$,
  $seed$A solar microgrid in a rural clinic logged battery charge levels across four seasons:
- Spring: 94% of days reached full charge
- Summer: 98% of days reached full charge
- Autumn: 86% of days reached full charge
- Winter: 61% of days reached full charge

An engineer notes that seasonal sunlight drops sharply during winter months.$seed$,
  $seed$Which observation from the log best aligns with the engineer's note?$seed$,
  $seed${"A": "Spring and autumn combined averaged above 95% full-charge days", "B": "Winter recorded the same full-charge frequency as autumn", "C": "Summer reached full charge on fewer days than spring", "D": "Only 61% of winter days reached full charge, substantially lower than the 86% to 98% rates in other seasons"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: 61% in winter stands far below the 86%–98% range of the other three seasons, matching the winter sunlight drop. C reverses the summer (98%) and spring (94%) figures.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000006$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$easy$seed$,
  $seed$Traditional origami paper weakens quickly along sharp creases, limiting its lifespan in deployable spacecraft antennas. Mechanical engineer Dr. Keiko Tanaka replaced wood-pulp sheets with thin polyimide polymer films etched with flexible hinge lines, enabling solar arrays to fold compactly inside rockets and unfold reliably in orbit after thousands of test cycles.$seed$,
  $seed$According to the text, why did Dr. Tanaka switch from paper to etched polymer films?$seed$,
  $seed${"A": "Paper tears and weakens after repeated folding, whereas etched polymer hinges endure thousands of cycles", "B": "Polyimide films generate electricity directly without needing solar cells", "C": "Paper cannot fit inside standard cargo ships on Earth", "D": "Spacecraft antennas must remain permanently folded after launch"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the text explains that paper weakens along sharp creases while etched polymer films withstand thousands of folding cycles. D contradicts the need to unfold in orbit.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000007$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$easy$seed$,
  $seed$Before installing LED streetlamps along a coastal boardwalk, town officials worried bright white bulbs might disorient newly hatched sea turtles heading toward the ocean. Switching to shielded amber fixtures significantly reduced glare visible from the sand while keeping walkways well lit for pedestrians. After the retrofit, biologist surveys recorded zero turtles crawling inland toward the road, suggesting that ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "shielded amber lighting preserved human visibility without misdirecting hatchlings away from the sea", "B": "pedestrians stopped walking along the coastal boardwalk at night", "C": "adult sea turtles prefer nesting beside concrete boardwalks", "D": "white LED bulbs consume more electricity than traditional gas lanterns"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: shielded amber lamps maintained walkway lighting while eliminating inland hatchling disorientation. B directly contradicts "keeping walkways well lit for pedestrians."$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000008$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$easy$seed$,
  $seed$In a short story, a retired clockmaker named Arthur insists his workshop remains as lively as ever, even though the narrator suspects Arthur is deeply lonely after his apprentices moved away.$seed$,
  $seed$Which quotation from the story best supports the narrator's suspicion?$seed$,
  $seed${"A": "\"Yet each noon Arthur still set three mugs on the workbench, only to pour two untouched cups down the sink at dusk.\"", "B": "\"'Customers still bring pocket watches every Tuesday morning,' Arthur boasted smoothly.\"", "C": "\"Twelve brass pendulums swung in steady unison along the oak wall.\"", "D": "\"Dust sparkled softly where afternoon sunlight crossed the oiled workbench.\""}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: setting three mugs out of habit and pouring two untouched cups away reveals Arthur's lingering loneliness despite his outward bravado. B echoes Arthur's claim rather than the narrator's suspicion.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000009$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Quantitative Evidence$seed$, $seed$easy$seed$,
  $seed$Researchers compared germination rates of wild prairie seeds stored under three conditions for two years:
- Room temperature (22 C, dry jar): 28% germinated
- Cold dry vault (-4 C, sealed foil): 84% germinated
- Cold humid chamber (-4 C, damp cloth): 19% germinated

Seed bank director Dr. Miriam Cole recommends sealing dry seeds at subzero temperatures.$seed$,
  $seed$Which figure from the table best justifies Dr. Cole's recommendation?$seed$,
  $seed${"A": "19% germination in the cold humid chamber", "B": "28% germination at room temperature", "C": "Two years of storage duration across all jars", "D": "84% germination in the cold dry vault, more than triple the other two conditions"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: 84% in the cold dry vault (sealed at -4 C) vastly outperforms 28% and 19%, proving both cold and dry sealing matter. A shows why moisture harms survival even when cold.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000010$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$easy$seed$,
  $seed$Unlike honeybees that communicate nectar directions through stylized waggle dances inside dark hives, stingless Melipona bees leave tiny droplets of scented nectar along leaves leading out from their nest. Field tests show recruits follow these chemical breadcrumbs directly to blossoms even when dense rainforest canopies block polarized sunlight.$seed$,
  $seed$Which choice best states the main topic of the text?$seed$,
  $seed${"A": "Why honeybees struggle to build hives in dense tropical rainforests", "B": "How Melipona bees use scent trails rather than solar cues to guide nestmates to food", "C": "The nutritional difference between rainforest nectar and orchard clover", "D": "How loggers protect stingless bee nests in tropical timber zones"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the text explains how Melipona bees deposit scented droplets so nestmates can navigate beneath dense canopies without polarized sunlight. A misreads the passage—it never says honeybees struggle there.$seed$,
  false, NULL
),

-- === INFORMATION AND IDEAS: MEDIUM (0011 - 0020) ===
(
  $seed$00000000-0000-4000-b002-000000000011$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$medium$seed$,
  $seed$Hydrologist Dr. Tariq Aziz theorizes that beaver ponds along headwater creeks cool downstream water during August heatwaves not simply through shade, but by forcing warm streamwater downward through cool gravel beds before it reemerges below each dam. Critics counter that still pond surfaces exposed to sun actually warm the stream overall.$seed$,
  $seed$Which finding, if true, would most directly support Dr. Aziz's theory over the critics' objection?$seed$,
  $seed${"A": "Water exiting beneath gravel beds below beaver dams measured 3 C cooler than water entering above the pond, despite warmer surface layers in the pond", "B": "Air temperatures beside headwater creeks vary by five degrees between dawn and noon", "C": "Beaver dams require several weeks of aspen branch repairs each autumn", "D": "Trout populations congregated near wooden footbridges downstream of several mountain meadows"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: showing that outflow reemerging through the gravel bed is 3 C cooler *even though* surface pond water is warmer confirms the subsurface cooling mechanism and answers the critics. B and D do not compare inflow vs. outflow temperatures.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000012$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$medium$seed$,
  $seed$In medieval Genoa, merchant partnerships frequently pooled silver from dozens of passive investors—including widows, bakers, and artisans—for single sea voyages. Historians once assumed these micro-investments reflected widespread personal trust among close neighbors. Yet ledgers from 1210 show investors routinely split small sums across five unrelated ships departing in the same week, indicating that Genoese citizens participated primarily to ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "spread maritime risk across multiple ventures rather than relying on one trusted captain", "B": "restrict overseas commerce exclusively to wealthy noble families", "C": "avoid paying harbor taxes charged on single-cargo vessels", "D": "fund naval warships defending coastal fortresses"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: dividing small sums across five unrelated ships in the same week is classic portfolio diversification to manage risk, countering the claim of blind personal trust in a single neighbor. B contradicts the involvement of bakers and artisans.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000013$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Quantitative Evidence$seed$, $seed$medium$seed$,
  $seed$A language-learning study tracked 180 adult beginners over 10 weeks using three flashcard schedules:
- Massed cramming (60 min once weekly): 38% word recall at Week 12
- Daily uniform review (10 min daily): 64% word recall at Week 12
- Adaptive spacing (10 min daily, prioritizing missed words): 79% word recall at Week 12

The researchers conclude that total study time matters less for long-term retention than how practice is distributed and targeted.$seed$,
  $seed$Which comparison from the data best supports the researchers' conclusion?$seed$,
  $seed${"A": "Daily uniform review and adaptive spacing both used 70 minutes weekly, yet adaptive spacing boosted recall to 79% compared with 64% for uniform review and 38% for massed cramming", "B": "All three groups studied vocabulary for 10 consecutive weeks", "C": "Massed cramming yielded 38% recall with 60 minutes per week", "D": "Adults completed the study faster when given printed vocabulary lists"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: comparing 64% vs. 38% shows distribution matters, and 79% vs. 64% at identical 70-minute weekly time proves targeting missed words improves retention. C cites only one group without comparing schedules.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000014$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$medium$seed$,
  $seed$Acoustic surveys inside tropical cave networks revealed that oilbirds navigate pitch-black chambers using audible clicks around two kilohertz—much lower than the ultrasonic frequencies bats emit. Because lower-frequency sound waves bounce cleanly off broad rock walls without scattering wildly off tiny suspended mist droplets, oilbird clicks remain intelligible inside damp caves where ultrasonic calls would quickly blur.$seed$,
  $seed$Which choice best states the main idea of the text?$seed$,
  $seed${"A": "Oilbirds' low-frequency echolocation clicks resist scattering by cave mist, helping them detect large rock surfaces", "B": "Oilbirds fly faster in open forests than inside underground limestone caverns", "C": "Bats avoid entering damp caves because ultrasonic frequencies damage their ears", "D": "Audible two-kilohertz sounds travel slower in humid air than dry air"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the text explains why oilbirds' 2 kHz audible clicks remain clear in misty caves—lower frequencies reflect off broad walls without blurring on tiny water droplets. C makes an unsupported claim about ear damage.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000015$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$medium$seed$,
  $seed$In reviewing poems by nineteenth-century writer Lydia Vance, critic Dr. Howard Brooks argues that Vance rarely portrays industrial factories as simple villains; instead, she treats weaving mills with uneasy fascination, pairing soot and fatigue with awe at synchronized mechanical energy.$seed$,
  $seed$Which lines from Vance's poem best support Brooks's interpretation?$seed$,
  $seed${"A": "\"Shut down the iron boilers! Banish the smoky stacks from every green pasture forevermore.\"", "B": "\"Coughing beneath the oily haze, the weavers still paused to marvel at a thousand shuttles flying like silver lightning in a single thunderous pulse.\"", "C": "\"Down the narrow cobblestone alley, merchants loaded bales of wool onto sturdy carts.\"", "D": "\"Three winters passed before the river thawed enough to turn the wooden millwheel.\""}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: "Coughing beneath the oily haze" captures fatigue/pollution while "marvel at a thousand shuttles flying like silver lightning" captures awe at mechanical energy—precisely matching Brooks's dual interpretation. A shows pure condemnation.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000016$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$medium$seed$,
  $seed$Astronomers studying a white dwarf star 120 light-years away detected spectral lines of iron, magnesium, and silicon inside its outer hydrogen atmosphere—elements that normally sink into a white dwarf's dense core within days. Because the star's spectrum showed steady iron levels over twelve years of observations rather than fading, astronomers infer that ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "the white dwarf originally formed out of pure iron instead of hydrogen", "B": "spectral telescopes routinely misread silicon lines as iron during winter", "C": "iron atoms weigh less than hydrogen atoms under intense stellar gravity", "D": "rocky planetary debris is continuously falling onto the star's surface, replenishing the heavy elements"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: heavy elements sink within days, so steady levels over 12 years require continuous replenishment from infalling rocky debris (containing iron, magnesium, silicon). C contradicts the premise that heavy elements sink rapidly.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000017$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$medium$seed$,
  $seed$Cognitive psychologist Dr. Mei Zhou hypothesizes that taking handwritten lecture notes improves conceptual synthesis compared with typing on laptops, because slower writing forces students to paraphrase ideas in their own words rather than transcribing lectures verbatim.$seed$,
  $seed$Which experimental finding would most directly support Dr. Zhou's hypothesis?$seed$,
  $seed${"A": "Students using laptops typed twice as many words per minute as students using notebooks", "B": "Notebook users wrote fewer total words with less verbatim copying and outscored laptop users on conceptual application questions, even when laptop users reviewed their notes beforehand", "C": "Classroom desks with power outlets attracted higher laptop attendance in morning seminars", "D": "Handwritten notes took longer to organize before final exams than digital documents"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: linking fewer verbatim words directly to higher conceptual application scores—even after review—supports the paraphrasing synthesis mechanism. A shows typing speed only, not conceptual understanding.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000018$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Quantitative Evidence$seed$, $seed$medium$seed$,
  $seed$Urban heat sensors recorded average July afternoon surface temperatures across four roof types in a sunlit neighborhood:
- Dark asphalt shingle roof: 61 C
- White reflective coating roof: 36 C
- Unirrigated sedum green roof: 43 C
- Irrigated native-plant green roof: 31 C

City planners want a roof option that stays cooler than standard white reflective roofs while adding plant habitat.$seed$,
  $seed$Based on the sensor data, which conclusion is best supported?$seed$,
  $seed${"A": "All green roofs stay cooler than white reflective roofs during July afternoons", "B": "Unirrigated sedum roofs are 25 C cooler than irrigated green roofs", "C": "Dark asphalt roofs stay roughly as cool as irrigated plant roofs once shaded", "D": "Only the irrigated native-plant green roof (31 C) stayed cooler than the white reflective roof (36 C), whereas the unirrigated green roof (43 C) ran hotter"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: irrigated green roof (31 C) beats white reflective (36 C), while unirrigated sedum (43 C) is actually warmer than white reflective. A fails because unirrigated green roofs did not beat white coatings.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000019$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$medium$seed$,
  $seed$Deep inside abandoned Cornish tin mines, researchers isolated bacteria thriving without sunlight on dissolved iron and sulfur compounds seeping through granite fractures. Rather than competing aggressively for scarce nutrients, multiple bacterial strains formed layered biofilms in which waste sulfur excreted by one species served directly as metabolic fuel for neighboring species below it.$seed$,
  $seed$Which choice best states the central idea of the text?$seed$,
  $seed${"A": "Granite mining destroys beneficial bacteria across coastal Cornwall", "B": "Dark-dwelling mine bacteria sustain themselves by recycling chemical byproducts across cooperative biofilm layers", "C": "Bacteria living inside iron mines grow faster than surface algae exposed to sunlight", "D": "Dissolved sulfur prevents biofilms from attaching to granite walls"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: the passage describes bacteria living without sunlight via layered biofilms where one strain's sulfur waste fuels another. C invents an unsupported growth-rate comparison with surface algae.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000020$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$medium$seed$,
  $seed$Museum conservators testing air quality inside oak display cases discovered elevated levels of acetic acid, a vapor slowly emitted by fresh hardwood that corrodes lead and silver coins. Surprisingly, even century-old oak cabinets refitted with tight modern rubber gaskets showed steep spikes in acidity compared with unsealed Victorian cabinets of the same age. Conservators therefore conclude that modern tight seals ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "turn silver coins into lead alloys through chemical substitution", "B": "trap lingering wood vapors inside the display case instead of letting them dissipate naturally", "C": "absorb acetic acid vapors faster than untreated oak planks", "D": "cause Victorian oak to produce more acid than freshly felled oak"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: identical century-old cabinets spiked only when fitted with tight modern gaskets, showing the seals trap residual vapors rather than letting them vent. D introduces an unsupported claim about acid generation rates.$seed$,
  false, NULL
),

-- === INFORMATION AND IDEAS: HARD (0021 - 0030) ===
(
  $seed$00000000-0000-4000-b002-000000000021$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$hard$seed$,
  $seed$Anthropologist Dr. Jonas Beck proposes that Polynesian navigators planned long eastward Pacific voyages specifically to coincide with temporary El Nino reversals of prevailing westward trade winds. Critics reply that westward swells are predictable year-round, making accidental eastward drift during rare storms a simpler explanation than deliberate El Nino timing.$seed$,
  $seed$Which finding, if true, would most strongly weaken the critics' accidental-drift explanation?$seed$,
  $seed${"A": "Modern replica canoes can tack slowly against gentle westward breezes", "B": "Excavated settlements across eastern islands show simultaneous arrival of breeding pairs of domesticated pigs, taro rootstocks, and families provisioned for months—an assemblage unlikely to survive unplanned storm shipwrecks", "C": "Eastward trade-wind reversals occur roughly once every four to seven years in the central Pacific", "D": "Oral navigation chants list star constellations visible exclusively near the equator"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: carrying breeding animals, live rootstocks, and multi-month family provisions points strongly to planned colonization voyages rather than accidental storm shipwrecks. C only states El Nino frequency without choosing between planned vs. accidental voyages.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000022$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$hard$seed$,
  $seed$Economist Dr. Priya Nair examined why rural weavers in two districts reacted differently to a micro-loan program offering low-interest capital for powered looms. In District A, where cooperative warehouses already bought finished cloth at guaranteed weekly prices, loan uptake reached 78% and household incomes doubled. In District B, despite identical loom prices and loan terms, uptake stayed below 12%; surveys showed weavers feared power outages and falling prices during glut months would leave them unable to meet rigid monthly repayments. These results suggest that affordable credit alone fails to spur equipment upgrades unless ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "weavers abandon handlooms before applying for regional bank accounts", "B": "interest rates on equipment loans are raised above commercial market levels", "C": "local market buyers guarantee lower retail prices for urban textile shops", "D": "complementary infrastructure or market stability cushions producers against income shocks"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: District A had guaranteed weekly buyers buffering price shocks while District B feared power cuts and price gluts with rigid repayments; credit only spurred upgrades when external risk was buffered. A introduces an unmentioned prerequisite.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000023$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Quantitative Evidence$seed$, $seed$hard$seed$,
  $seed$Marine ecologists measured kelp forest biomass (kg per sq m) inside and outside protected reserves across two ocean temperature regimes:
- Normal year (14 C): Reserve = 9.4 kg/m2; Fished reef = 6.1 kg/m2
- Marine heatwave year (18 C): Reserve = 7.8 kg/m2; Fished reef = 1.9 kg/m2
- Recovery year +1 (14 C): Reserve = 9.1 kg/m2; Fished reef = 2.4 kg/m2

Researchers argue that fishing bans on sea urchin predators give kelp ecosystems lasting resilience against warming shocks.$seed$,
  $seed$Which detail from the dataset most convincingly supports the researchers' resilience argument?$seed$,
  $seed${"A": "During the 14 C normal year, reserves held higher kelp biomass than fished reefs", "B": "During the 18 C heatwave, kelp biomass fell slightly inside reserves as well as outside", "C": "Both protected reserves and fished reefs experienced 14 C water during Recovery year +1", "D": "Protected reserves retained 7.8 kg/m2 through the heatwave and rebounded to 9.1 kg/m2 within one year, whereas fished reefs collapsed to 1.9 kg/m2 and barely recovered to 2.4 kg/m2"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: contrasting both survival during the warming shock (7.8 vs 1.9) and rebound afterward (9.1 vs 2.4) proves true heatwave resilience, whereas A only checks baseline pre-heatwave biomass.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000024$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$hard$seed$,
  $seed$Paleontologist Dr. Marcus Thorne notes that small theropod dinosaurs in northern Mongolia show dense growth lines in leg-bone cross sections indicating slow seasonal maturation, whereas closely related species in southern floodplains lack tight annual rings. Thorne proposes that harsh winters in northern latitudes forced juveniles to pause skeletal growth for months each year, rather than reflecting genetic differences between northern and southern populations.$seed$,
  $seed$Which finding, if true, would most directly support Thorne's environmental explanation over a genetic one?$seed$,
  $seed${"A": "Adult theropods from northern sites had slightly thicker skull crests than southern adults", "B": "Individuals of the exact same southern species that lived during an abrupt regional cold snap developed tight annual bone rings identical to northern populations", "C": "Fossilized eggshells from southern floodplains were more porous than northern eggshells", "D": "Northern fossil beds also contained conifer cones adapted to cool seasonal climates"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: showing that genetically identical *southern* individuals formed the exact same rings when exposed to cold weather directly isolates climate over genetics. D only confirms northern sites were cold, without ruling out genetic divergence.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000025$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$hard$seed$,
  $seed$When jazz critic Stanley Crouch reviewed saxophonist Ornette Coleman's 1959 quartet sessions, he expected listeners accustomed to strict chord progressions to reject music lacking a piano's harmonic anchor. Yet ticket stubs and mail-order receipts from Los Angeles clubs show working-class audiences—many unfamiliar with formal music theory—filled weeknight sets enthusiastically, while conservatory-trained critics penned the harshest early reviews. This contrast suggests that discomfort with Coleman's harmonic freedom stemmed primarily from ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "acoustic distortion caused by early Los Angeles club sound systems", "B": "entrenched theoretical expectations among formally trained listeners rather than an inherent barrier to general enjoyment", "C": "unfamiliarity with woodwind instruments outside symphony orchestras", "D": "higher ticket prices charged on weekends compared with weeknights"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: non-specialist audiences embraced the music while conservatory-trained critics resisted it, indicating resistance grew out of formal theoretical conditioning rather than listener inability to enjoy it. C contradicts jazz familiarity with saxophone.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000026$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Central Ideas and Details$seed$, $seed$hard$seed$,
  $seed$Although popular handbooks praise "zero-tillage" farming—planting directly into unplowed crop stubble—for trapping soil carbon near the surface, soil chemist Dr. David Novak cautions that shallow core samples exaggerate net carbon gains. When Novak sampled profiles down to sixty centimeters across twelve paired farms, plowed soils actually held similar deep carbon stores because inversion buried root residues below surface microbes, leaving total column carbon nearly indistinguishable between methods after fifteen years.$seed$,
  $seed$Which choice best states the central finding of Dr. Novak's study?$seed$,
  $seed${"A": "Zero-tillage farming reduces surface erosion more effectively than conventional plowing", "B": "Measuring only shallow soil layers overstates the total carbon advantage of zero-tillage compared with deeper soil profiles", "C": "Microbes below sixty centimeters convert crop stubble into nitrogen fertilizer", "D": "Conventional plowing eliminates all organic carbon from agricultural fields within fifteen years"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: sampling down to 60 cm showed total column carbon was nearly identical, revealing that shallow surface sampling overstates zero-tillage's net carbon gain. D directly contradicts Novak's findings.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000027$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$hard$seed$,
  $seed$Music psychologist Dr. Hana Kim argues that background lyrics interfere with reading comprehension not because words are loud, but because lyrical speech competes for the brain's phonological working memory. If volume alone were responsible, instrumental music played at the same decibel level would impair comprehension equally.$seed$,
  $seed$Which study result would most convincingly confirm Dr. Kim's hypothesis?$seed$,
  $seed${"A": "Students scored lower on reading quizzes when listening to quiet vocal songs in their native language than when listening to louder instrumental jazz at higher decibels", "B": "Students preferred studying in silent libraries over crowded coffee shops regardless of music genre", "C": "Vocal pop tracks contained more beats per minute than solo classical piano recordings", "D": "Participants remembered song melodies accurately even after reading difficult science passages"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: showing that *quieter* vocal music disrupts reading more than *louder* instrumental music isolates lyrical language processing from decibel volume. B compares libraries vs. coffee shops, introducing multiple confounders.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000028$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Quantitative Evidence$seed$, $seed$hard$seed$,
  $seed$A clinical trial compared three asthma inhaler training methods for 300 patients after 90 days:
- Printed leaflet only: 34% demonstrated error-free technique; average training time = 3 min
- 5-minute video demo: 52% demonstrated error-free technique; average training time = 5 min
- Pharmacist teach-back (patient demonstrates back): 81% demonstrated error-free technique; average training time = 7 min

A clinic administrator rejects teach-back as inefficient because it takes more than twice as long per patient as printed leaflets.$seed$,
  $seed$Which calculation from the trial best counters the administrator's claim that teach-back is inefficient?$seed$,
  $seed${"A": "The 5-minute video achieved higher accuracy than the 3-minute leaflet", "B": "Teach-back used 4 extra minutes per patient yet delivered a 47-percentage-point jump in correct technique (81% vs. 34%), yielding more error-free patients per clinic hour than leaflets", "C": "Pharmacist teach-back took 7 minutes per patient compared with 3 minutes for leaflets", "D": "Exactly 300 patients completed the 90-day clinical follow-up evaluation"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: 81% / 7 min (~11.6% accuracy per min, ~6.9 successful patients/hr) outperforms 34% / 3 min (~6.8 successful patients/hr) while preventing repeat inhaler errors—directly answering the efficiency objection. C merely repeats the administrator's complaint.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000029$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Inferences$seed$, $seed$hard$seed$,
  $seed$Astronomers studying globular star clusters noticed that clusters orbiting near the Milky Way's center contain far fewer low-mass red dwarf stars relative to massive stars than clusters orbiting far out in the galactic halo. Computer simulations confirm that massive stars sink toward a cluster's core through gravitational encounters, pushing lighter red dwarfs toward the cluster's outer fringe where the Milky Way's tidal gravity gradually strips them away. Astronomers therefore conclude that the central clusters originally formed with normal red-dwarf populations and only look depleted today because ____$seed$,
  $seed$Which choice most logically completes the text?$seed$,
  $seed${"A": "galactic halo stars burn their hydrogen fuel ten times faster than central stars", "B": "telescope cameras fail to detect dim stars near the outer edge of the Milky Way", "C": "massive stars convert lighter red dwarfs into white dwarfs through collisions", "D": "stronger tidal forces near the galactic center preferentially stripped away outer red dwarfs pushed outward by internal dynamics"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: combining internal mass segregation (light stars pushed outward) with stronger central galactic tidal stripping explains why inner clusters lost red dwarfs over time while outer halo clusters kept theirs. B contradicts the premise that outer clusters show *more* red dwarfs.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000030$seed$,
  $seed$reading_writing$seed$, $seed$Information and Ideas$seed$, $seed$Command of Evidence$seed$, $seed$hard$seed$,
  $seed$Sociologist Dr. Lena Lindberg claims that banning smartphones inside high school classrooms improves test scores primarily by reducing social comparison anxiety during breaks rather than solely by eliminating mid-lecture distraction.$seed$,
  $seed$Which comparative finding would best isolate and support Dr. Lindberg's social-anxiety mechanism?$seed$,
  $seed${"A": "Schools that collected phones strictly during instruction yet returned them for hallway breaks saw only tiny exam gains, whereas full-day bell-to-bell bans yielded large gains alongside sharp drops in reported peer anxiety", "B": "Students at schools without phone policies spent an average of forty minutes daily on messaging apps", "C": "Math teachers reported fewer classroom interruptions after installing wall-mounted phone pouches", "D": "Parents generally favored emergency phone access after after-school sports practices"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: comparing lecture-only bans (which still remove classroom distraction) against bell-to-bell bans (which also eliminate break-time social comparison) cleanly isolates Lindberg's break-time anxiety mechanism. C only supports the instructional distraction view.$seed$,
  false, NULL
),

-- === STANDARD ENGLISH CONVENTIONS: PART 1 (0031 - 0050: 7E, 6M, 7H) ===
(
  $seed$00000000-0000-4000-b002-000000000031$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$easy$seed$,
  $seed$Architect Balkrishna Doshi blended modernist concrete geometry with traditional Indian courtyards, creating housing complexes that stayed cool without mechanical air ____ his work earned the Pritzker Architecture Prize in 2018.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "conditioning,", "B": "conditioning;", "C": "conditioning", "D": "conditioning and"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: a semicolon properly joins two complete independent clauses ("Architect... air conditioning" and "his work... 2018"). A creates a comma splice; C creates a run-on; D lacks a comma before "and."$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000032$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$easy$seed$,
  $seed$Every autumn, the collection of antique brass astrolabes donated by retired navigators ____ carefully cleaned and cataloged by graduate fellows at the maritime museum.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "are", "B": "were", "C": "have been", "D": "is"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the singular subject is "collection" ("of antique brass astrolabes donated by retired navigators" is a prepositional/participial modifier), requiring the singular verb "is." A, B, and C are plural verbs.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000033$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$easy$seed$,
  $seed$When photographer Dorothea Lange traveled across rural California in the 1930s, she carried a sturdy Graflex camera and ____ portraits that transformed public understanding of the Great Depression.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "captures", "B": "will capture", "C": "captured", "D": "capturing"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: parallel past-tense verbs ("she carried... and captured") maintain tense consistency in the 1930s narrative. A shifts to present tense; D leaves an unparallel participle.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000034$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$easy$seed$,
  $seed$The observatory team installed three components to stabilize the new ____ a vibration-damped pier, a temperature-controlled mirror housing, and an automated dome shutter.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "telescope;", "B": "telescope", "C": "telescope:", "D": "telescope, and"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: a colon properly introduces the list defining "three components" after a complete independent clause. A semicolon (A) is incorrect before a noun-phrase list lacking a verb.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000035$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$easy$seed$,
  $seed$Because sea otters lack the thick blubber layer found in seals, they groom ____ dense fur traps insulating air bubbles against cold Pacific currents.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "their", "B": "its", "C": "there", "D": "they're"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: the plural pronoun "their" agrees with "sea otters" and "they" to modify "dense fur." B ("its") is singular; D ("they're") means "they are."$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000036$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$easy$seed$,
  $seed$Lake Baikal in Siberia holds roughly one-fifth of Earth's unfrozen fresh ____ it is also home to freshwater seals found nowhere else on the planet.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "water,", "B": "water", "C": "water; moreover,", "D": "water, moreover,"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: a semicolon before the conjunctive adverb "moreover," properly joins two independent clauses. A and D create comma splices.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000037$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$easy$seed$,
  $seed$Pushing smoothly through the dense kelp forest off Monterey Bay, ____ filmed dozens of curious harbor seals darting between sunlit fronds.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "underwater cameras", "B": "the sunlit water", "C": "ocean currents", "D": "the marine cinematographer"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the introductory participial phrase ("Pushing smoothly...") must logically modify the subject immediately following the comma—here, "the marine cinematographer" who filmed the seals. A, B, and C create dangling/illogical modifiers ("underwater cameras filmed...").$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000038$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$medium$seed$,
  $seed$Bioengineer Dr. Nadia Rahman—whose team developed biodegradable bandages spun from shrimp-shell ____ received the national materials innovation award last Thursday.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "chitin,", "B": "chitin", "C": "chitin—", "D": "chitin;"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: the nonessential relative clause opened with an em-dash ("—whose team...") must close with a matching em-dash ("chitin—"). Mixing a dash and comma (A) breaks punctuation symmetry.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000039$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$medium$seed$,
  $seed$Neither the museum's rotating exhibition calendar nor its weekend architectural tours ____ altered when the south wing closed for skylight repairs.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "was", "B": "has been", "C": "were", "D": "is"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: with "Neither X nor Y," the verb agrees with the closer noun ("tours," plural), and the past-time clause ("when the south wing closed") calls for past tense "were." A and B use singular verbs.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000040$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$medium$seed$,
  $seed$Although early brass compasses drifted erratically near iron hulls on nineteenth-century ____ marine inventor William Thomson added small compensating magnets inside the binnacle housing to keep needles aligned with true magnetic north.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "steamships;", "B": "steamships.", "C": "steamships", "D": "steamships,"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the introductory subordinate clause starting with "Although" must be followed by a comma before the main independent clause. A semicolon (A) or period (B) would isolate the "Although" fragment.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000041$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$medium$seed$,
  $seed$By the time automated weather buoys arrived along the Aleutian shelf in 1998, local fishing crews ____ barometric pressure drops for generations using hand-held aneroid dials.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "tracked", "B": "are tracking", "C": "had been tracking", "D": "track"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: "By the time [past event] in 1998" requires past perfect progressive ("had been tracking") for an action spanning generations before that past benchmark. A simple past fails to convey continuity up to 1998.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000042$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$medium$seed$,
  $seed$In 1928, Scottish bacteriologist Alexander Fleming noticed something unusual on an unwashed Petri ____ a speck of green mold had dissolved surrounding colonies of bacteria.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "dish,", "B": "dish", "C": "dish:", "D": "dish and"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: a colon connects an independent clause ("noticed something unusual...") to the explanatory clause specifying what that unusual thing was. A creates a comma splice.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000043$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$medium$seed$,
  $seed$Every member of the conservation council submitted ____ annual budget proposal two weeks before the regional watershed summit convened.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "their", "B": "there", "C": "they're", "D": "his or her"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: formal Standard English on the SAT treats "Every member" as strictly singular, matching the singular pronoun phrase "his or her" rather than plural "their" (A).$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000044$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  $seed$Astronomer Dr. Vera Rubin spent years measuring how fast stars orbit the outskirts of spiral galaxies, expecting outer stars to slow down like distant ____ instead, she discovered orbital speeds stayed surprisingly flat, providing decisive evidence for dark matter.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "planets,", "B": "planets", "C": "planets;", "D": "planets:"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: "instead, she discovered..." is a second independent clause; a semicolon cleanly separates the two independent clauses while A creates a comma splice.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000045$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$hard$seed$,
  $seed$Packed tightly inside volcanic basalt tubes for three millennia, ____ yielded intact barley seeds that botanists germinated inside climate-controlled chambers.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "researchers found ceramic amphorae that", "B": "archaeologists unsealed ceramic amphorae that", "C": "ancient farmers stored ceramic amphorae that", "D": "ceramic amphorae from the northern oasis"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: "Packed tightly inside volcanic basalt tubes..." modifies the containers ("ceramic amphorae from the northern oasis"), not the modern archaeologists/researchers (A, B).$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000046$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  $seed$Only after analyzing core samples from three neighboring estuaries ____ determine whether mangrove expansion resulted from warmer winters or reduced upstream damming.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "ecologists could", "B": "could ecologists,", "C": "could ecologists", "D": "ecologists, could"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: sentences beginning with restrictive negative/only phrases ("Only after analyzing...") require subject-auxiliary inversion ("could ecologists determine") without an intervening comma (B).$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000047$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$hard$seed$,
  $seed$The committee's three recommendations—expanding rural clinic hours, subsidizing generic insulin, and ____—won unanimous approval during Friday's final session.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "to train local paramedics", "B": "local paramedics should be trained", "C": "training local paramedics", "D": "trained local paramedics"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: parallel gerund phrases inside the em-dash list ("expanding..., subsidizing..., and training...") keep identical grammatical form. A switches to an infinitive; B shifts to a finite clause.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000048$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  $seed$Linguist Dr. Kenji Takahashi compiled a dictionary of endangered Ryukyuan island dialects over twelve ____ his fieldwork tapes preserve folk songs, proverbs, and boat-building terms once spoken only orally.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "years,", "B": "years", "C": "years—", "D": "years;"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: two full independent clauses require a semicolon (or period), whereas a comma (A) produces a comma splice and an em-dash (C) is nonstandard here compared with a clean semicolon separating parallel clauses.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000049$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$hard$seed$,
  $seed$Among the many acoustic instruments restored by luthier Clara Moreau in Lyon this spring ____ two eighteenth-century maple cellos bearing hand-carved scroll inlays.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "was", "B": "is", "C": "has been", "D": "were"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: in this inverted sentence, the true subject follows the verb and is plural ("two eighteenth-century maple cellos"), requiring the plural past verb "were." A, B, and C are singular verbs.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b002-000000000050$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  $seed$Biologist Dr. Samuel Osei documented twenty-four nocturnal beetle species across three rain-forest ____ most of them, he noted, pollinate canopy orchids that open solely after midnight.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "transects,", "B": "transects", "C": "transects;", "D": "transects, which"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: both halves ("Biologist... transects" and "most of them, he noted, pollinate...") are independent clauses, so a semicolon joins them cleanly. A creates a comma splice, and D ("which most of them...") is grammatically malformed.$seed$,
  false, NULL
)
ON CONFLICT (id) DO NOTHING;
