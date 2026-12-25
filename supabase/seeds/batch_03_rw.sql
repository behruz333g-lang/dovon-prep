-- =============================================================================
-- Dovon Prep — 300-Question Bank: Batch 3 (50 Reading & Writing Questions)
-- Domains: Standard English Conventions (15: 5E, 5M, 5H) + Expression of Ideas (35: 11E, 12M, 12H)
-- IDs: 00000000-0000-4000-b003-000000000001 .. 00000000-0000-4000-b003-000000000050
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
-- === STANDARD ENGLISH CONVENTIONS: PART 2 (0001 - 0015: 5E, 5M, 5H) ===
(
  $seed$00000000-0000-4000-b003-000000000001$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$easy$seed$,
  $seed$Botanist Dr. Leila Haddad spent six months cataloging desert wildflower blooms across southern ____ her pressed specimens now anchor the university herbarium.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "Jordan which", "B": "Jordan,", "C": "Jordan", "D": "Jordan;"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: a semicolon cleanly links two related independent clauses. B creates a comma splice; C creates a fused run-on sentence.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000002$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$easy$seed$,
  $seed$High-altitude lichens grow barely a millimeter per year, yet some circular colonies clinging to Arctic granite ____ survived for more than four millennia.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "was", "B": "has", "C": "is", "D": "have"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the plural subject "colonies" requires the plural auxiliary verb "have" to form "have survived." B, C, and A are singular.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000003$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$easy$seed$,
  $seed$Known for weaving crushed beetle wings into shimmering silk ____ nineteenth-century artisans in Gujarat produced ceremonial shawls exported across the Indian Ocean.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "brocades:", "B": "brocades;", "C": "brocades", "D": "brocades,"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: a comma separates the introductory participial phrase ("Known for weaving...") from the main clause subject ("nineteenth-century artisans"). B and A improperly place a semicolon or colon after a non-clause modifier.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000004$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$easy$seed$,
  $seed$Each of the glassmakers at the Venice studio ____ spent years mastering the delicate timing needed to pull molten canes without cracking.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "are", "B": "have", "C": "were", "D": "has"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the pronoun "Each" is always grammatically singular regardless of the plural object "glassmakers," requiring "has." B, C, and A are plural.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000005$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$easy$seed$,
  $seed$Before opening the renovated concert stage, acoustic engineers checked the ceiling panels, calibrated the balcony reflectors, and ____ the orchestra pit floor.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "will level", "B": "leveling", "C": "to level", "D": "leveled"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: past-tense verbs in series ("checked..., calibrated..., and leveled...") preserve parallelism. B and C break parallel past verb form.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000006$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$medium$seed$,
  $seed$Japanese woodblock artist Katsushika Hokusai created his celebrated series *Thirty-Six Views of Mount Fuji* in his ____ he later remarked that everything painted before age seventy had scarcely been worth noticing.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "seventies,", "B": "seventies", "C": "seventies;", "D": "seventies which"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: a semicolon connects two complete sentences ("Hokusai created..." and "he later remarked..."). A produces a comma splice; B creates a fused sentence.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000007$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$medium$seed$,
  $seed$Working steadily under floodlights during the low-tide window, ____ photographed more than eighty intertidal sea-star clusters before waves surged back over the rocks.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "saltwater spray", "B": "waterproof tripods", "C": "wet tide pools", "D": "the coastal biologists"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the participial modifier ("Working steadily...") must describe the people performing the work ("the coastal biologists"), not tripods or tide pools (B, C).$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000008$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$medium$seed$,
  $seed$Geographer Dr. Priya Menon identified one major flaw in early flood ____ they treated urban asphalt alleys as if rainwater drained through them as quickly as forest loam.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "models,", "B": "models", "C": "models:", "D": "models while"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: a colon properly introduces the explanation specifying what the "one major flaw" was. A creates a comma splice.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000009$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$medium$seed$,
  $seed$The preservation of stone inscriptions from ancient Nabataean desert cisterns ____ crucial for reconstructing caravan water-rights treaties along the Incense Route.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "were remaining", "B": "remain", "C": "have remained", "D": "remains"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the singular head noun "preservation" governs the verb ("remains"), despite the intervening plural nouns "inscriptions" and "cisterns." B and C agree mistakenly with plural prepositional objects.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000010$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$medium$seed$,
  $seed$In 1986, conservationist Wangari Maathai—whose Green Belt Movement mobilized rural women across Kenya to plant millions of ____ won widespread international acclaim for linking reforestation to civic empowerment.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "trees,", "B": "trees", "C": "trees—", "D": "trees;"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: a nonessential modifier opened with an em-dash ("Maathai—whose Green Belt...") must close with a matching em-dash ("trees—"). Mixing dash and comma (A) is ungrammatical.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000011$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  $seed$Biochemist Dr. Mei Lin designed a synthetic catalyst that operates cleanly at room ____ conventional platinum catalysts, by contrast, require furnace temperatures exceeding 400 degrees Celsius.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "temperature:", "B": "temperature,", "C": "temperature", "D": "temperature;"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: two contrasting independent clauses linked by the transitional phrase "by contrast" require a semicolon. B creates a comma splice; A is wrong because the second clause contrasts rather than explains.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000012$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$hard$seed$,
  $seed$Had the harbor authority dredged the eastern channel earlier in the spring, container barges carrying summer grain harvests ____ waited weeks outside the breakwater.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "have not", "B": "will not have", "C": "did not", "D": "would not have"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the inverted past counterfactual conditional ("Had the harbor authority dredged...") requires "would not have [waited]" in the result clause. B and D shift awkwardly into future/present tense.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000013$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  $seed$While reviewing nineteenth-century whaling logbooks archived in New ____ climate historian Dr. Grace Cho extracted wind-speed notes recorded daily by ship captains across the South Pacific.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "Bedford:", "B": "Bedford;", "C": "Bedford", "D": "Bedford,"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: a comma separates the introductory "While..." dependent clause from the main independent clause ("climate historian... extracted"). B and D break a subordinate clause cleanly off with terminal-level punctuation.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000014$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Form, Structure, and Sense$seed$, $seed$hard$seed$,
  $seed$A growing body of paleoclimate evidence from Andean glacier cores, coastal shell middens, and desert tree rings ____ that severe multi-year droughts recurred roughly every two centuries.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "indicate", "B": "have indicated", "C": "indicates", "D": "were indicating"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: the singular subject is "body" ("of paleoclimate evidence from... tree rings" is nested prepositional modification), so it requires the singular present verb "indicates." A and B are plural.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000015$seed$,
  $seed$reading_writing$seed$, $seed$Standard English Conventions$seed$, $seed$Boundaries$seed$, $seed$hard$seed$,
  $seed$Physicist Dr. Amir Mansour proposed an unorthodox explanation for the pulsar's sudden spin ____ rather than invoking starquakes inside the crust, he attributed the glitch to superfluid vortices slipping free from core protons.$seed$,
  $seed$Which choice completes the text so that it conforms to the conventions of Standard English?$seed$,
  $seed${"A": "upheaval which", "B": "upheaval,", "C": "upheaval", "D": "upheaval:"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: the second independent clause explains exactly what the "unorthodox explanation" was, so a colon is grammatical and idiomatic. B creates a comma splice.$seed$,
  false, NULL
),

-- === EXPRESSION OF IDEAS: EASY (0016 - 0026) ===
(
  $seed$00000000-0000-4000-b003-000000000016$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$Most temperate deciduous trees drop their leaves every autumn to conserve water during frozen winters. ____ evergreen conifers such as spruce and pine retain waxy, needle-shaped leaves year-round, allowing them to resume photosynthesis as soon as spring sun arrives.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Similarly,", "B": "Therefore,", "C": "For instance,", "D": "By contrast,"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: "By contrast," marks the difference between trees that shed leaves and evergreen conifers that keep needles year-round. A ("Similarly,") implies identical behavior, contradicting the contrast.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000017$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$During restoration of the historic library dome, painters discovered traces of moisture seeping through cracked roof tiles. ____ work crews repaired every broken terracotta shingle before applying fresh ceiling plaster.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "In addition,", "B": "However,", "C": "Consequently,", "D": "Nevertheless,"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: "Consequently," indicates cause and effect—repairing tiles was a direct result of finding moisture leaks. B and D wrongly signal contrast.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000018$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$Community gardens supply fresh vegetables to city neighborhoods lacking nearby supermarkets. ____ shared plots often host weekend composting workshops where residents learn how to enrich clay soil naturally.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Instead,", "B": "Conversely,", "C": "In addition,", "D": "Otherwise,"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: "In addition," smoothly adds a second community benefit (educational composting workshops) alongside fresh vegetables. B and C signal opposition.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000019$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$Astronomers long doubted that rocky asteroids could contain significant ice close to the Sun. ____ spacecraft orbiting the main asteroid belt detected bright water-ice frost exposed inside fresh impact craters on Ceres.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Likewise,", "B": "Thus,", "C": "However,", "D": "Meanwhile,"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: "However," introduces surprising evidence (water-ice frost on Ceres) that overturns astronomers' earlier skepticism. B ("Thus,") falsely treats the discovery as an expected consequence of their doubt.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000020$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$easy$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Lake Tanganyika in East Africa is the world's second-deepest freshwater lake.
- Its waters plunge to a maximum depth of 1,470 meters.
- Over 250 species of cichlid fish live in Lake Tanganyika.
- Nearly 98% of those cichlid species are found nowhere else on Earth.$seed$,
  $seed$The student wants to emphasize the uniqueness of Lake Tanganyika's cichlid fish population. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Lake Tanganyika in East Africa reaches a maximum depth of 1,470 meters, making it the world's second-deepest freshwater lake.", "B": "Situated in East Africa, Lake Tanganyika is deep enough to hold more than 250 fish species.", "C": "Home to over 250 cichlid fish species, Lake Tanganyika boasts remarkable biodiversity in which nearly 98% of those cichlids exist nowhere else on Earth.", "D": "Lake Tanganyika is an East African lake studied by researchers interested in freshwater ecosystems."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: citing both "over 250 cichlid fish species" and "nearly 98%... exist nowhere else on Earth" directly highlights uniqueness (endemism). A focuses solely on depth.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000021$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$easy$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- In 1953, chemist Rosalind Franklin captured Photo 51, an X-ray diffraction image of DNA.
- Photo 51 revealed the characteristic X-shaped cross pattern of a helical molecule.
- Franklin carefully measured water content to distinguish DNA's A-form and B-form shapes.
- Her precise X-ray measurements enabled James Watson and Francis Crick to verify the double-helix dimensions.$seed$,
  $seed$The student wants to explain how Rosalind Franklin's experimental work contributed to discovering DNA's structure. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "James Watson and Francis Crick proposed a double-helix structure for DNA in 1953.", "B": "Rosalind Franklin worked as an X-ray chemist conducting laboratory research in 1953.", "C": "DNA can take either an A-form or a B-form shape depending on how much water surrounds the sample.", "D": "By capturing the X-ray diffraction image Photo 51 and measuring DNA's hydration states, Rosalind Franklin supplied critical measurements that verified the double-helix dimensions."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$D is correct: it connects Franklin's specific methods (Photo 51 and hydration measurements) directly to verifying the double-helix structure. A leaves Franklin out completely.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000022$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$Many birds rely on visual landmarks such as rivers and coastlines when migrating during daylight hours. Nocturnal songbirds, ____ orient themselves after sunset using patterns of constellations and Earth's magnetic field.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "therefore,", "B": "by contrast,", "C": "for example,", "D": "similarly,"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: daytime birds using visual landmarks are contrasted with nocturnal songbirds using stars and Earth's magnetic field. D wrongly equates two different navigation cues.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000023$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$easy$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Geothermal heating systems circulate fluid through underground pipes where rock stays near 12 C year-round.
- In winter, the system draws warmth from the ground into buildings.
- In summer, the same pipes dump excess indoor heat back into the cool earth.
- Installing ground loops costs more upfront than gas furnaces, yet operating bills drop by up to 60%.$seed$,
  $seed$The student wants to compare the upfront cost and long-term operating expense of geothermal heating systems. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Geothermal loops circulate fluid underground where temperatures stay near 12 C in both summer and winter.", "B": "Because underground rock stays cool in summer, geothermal pipes absorb indoor heat effectively.", "C": "Although geothermal ground loops require higher upfront installation costs than gas furnaces, they can cut ongoing operating bills by up to 60%.", "D": "Many homeowners rely on gas furnaces rather than underground loop systems during cold winters."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: it satisfies both parts of the goal—comparing higher upfront cost with up to 60% lower operating bills. A and B omit cost altogether.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000024$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$When recording traditional folk melodies in rural villages, ethnomusicologists often capture subtle rhythmic nuances absent from printed sheet music. ____ archiving audio recordings preserves breathing pauses and vocal ornamentation that standard notation cannot represent.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Specifically,", "B": "Nevertheless,", "C": "On the other hand,", "D": "Meanwhile,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "Specifically," specifies exactly which rhythmic and vocal nuances audio archives capture beyond sheet music. B and C incorrectly signal opposition.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000025$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$easy$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- The Panama Canal uses freshwater locks to lift ships 26 meters above sea level.
- Gatun Lake supplies roughly 200 million liters of fresh water for each vessel transit.
- During severe 2023 droughts, Gatun Lake dropped to historic lows, forcing officials to limit daily ship crossings.$seed$,
  $seed$The student wants to explain why drought conditions forced authorities to reduce daily traffic through the Panama Canal. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Each ship passing through the Panama Canal is lifted 26 meters above sea level by freshwater locks.", "B": "Because each vessel crossing consumes roughly 200 million liters of fresh water from Gatun Lake, severe 2023 droughts depleted water supplies and forced officials to restrict daily transits.", "C": "In 2023, authorities monitored water levels inside Gatun Lake beside the Panama Canal.", "D": "The Panama Canal relies on freshwater locks rather than saltwater channels."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it connects the canal's 200-million-liter freshwater dependency directly to the 2023 drought and resulting transit caps. A mentions lock height without referencing drought.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000026$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$easy$seed$,
  $seed$Early porcelain makers in Jingdezhen fired kilns using pine wood, which burned cleanly and left few dark ash spots on white glazes. Over time, nearby pine forests became severely depleted. ____ potters gradually adapted kilns to burn abundant local coal without discoloring delicate bowls.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "As a result,", "B": "For instance,", "C": "In contrast,", "D": "Even so,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "As a result," shows that switching to coal-fired kilns happened because pine timber had been depleted. C wrongly implies contrast.$seed$,
  false, NULL
),

-- === EXPRESSION OF IDEAS: MEDIUM (0027 - 0038) ===
(
  $seed$00000000-0000-4000-b003-000000000027$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$medium$seed$,
  $seed$Solar panels generate peak electricity around midday, when residential cooling demand climbs steeply. ____ household electricity consumption often surges again after sunset, requiring utility batteries or hydropower plants to supply evening loads once sunlight fades.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "However,", "B": "Therefore,", "C": "Similarly,", "D": "Specifically,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "However," contrasts midday solar alignment with the evening demand surge occurring after solar output drops. B falsely implies evening surges are caused by midday generation.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000028$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$medium$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Biographer Ada Wu compares two nineteenth-century mountaineers: Annie Peck and Fanny Bullock Workman.
- Peck set an altitude record in 1908 on Peru's Mount Huascaran and campaigned for women's suffrage.
- Workman mapped Himalayan glaciers in the Karakoram Range and lectured before European geographical societies.
- Both women challenged Victorian norms that discouraged women from high-altitude exploration.$seed$,
  $seed$The student wants to emphasize a similarity alongside a distinct difference between Annie Peck and Fanny Bullock Workman. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Both Annie Peck and Fanny Bullock Workman defied Victorian expectations as pioneering mountaineers, though Peck focused on Andean peaks like Mount Huascaran while Workman mapped glaciers in the Karakoram Range.", "B": "Annie Peck climbed Mount Huascaran in 1908 while also advocating for women's suffrage.", "C": "Fanny Bullock Workman presented her glacier maps before European geographical societies.", "D": "Nineteenth-century Victorian society often discouraged women from attempting high-altitude mountain expeditions."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: it fulfills both goals—identifying their shared defiance of Victorian norms (similarity) and contrasting their regions/focus (Andes vs. Karakoram). B and C mention only one mountaineer each.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000029$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$medium$seed$,
  $seed$When planting coastal marsh grass to stabilize eroding shorelines, ecologists noticed that single sparse seedlings rarely survived strong winter waves. ____ clusters planted tightly together tangled their roots quickly, dissipating wave energy so young shoots held firm through storms.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "By contrast,", "B": "Accordingly,", "C": "Furthermore,", "D": "For example,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "By contrast," sets up the opposite outcome between sparse single seedlings (washed away) and dense clusters (survived storms). C ("Furthermore,") adds rather than contrasts.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000030$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$medium$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Medieval parchment was expensive because it required prepared calfskin or sheepskin.
- Scribes frequently scraped old religious text off parchment pages to write new treaties or mathematical works.
- A reused manuscript is called a palimpsest.
- Multispectral ultraviolet imaging lets modern scholars read the erased undertext without harming the top layer.$seed$,
  $seed$The student wants to explain how modern technology unlocks hidden writings inside palimpsests. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Medieval scribes reused expensive animal-skin parchment by scraping away older ink to copy new manuscripts.", "B": "Using multispectral ultraviolet imaging, modern scholars can recover erased earlier texts beneath upper layers of reused parchment palimpsests without damaging the pages.", "C": "Because parchment came from calfskin or sheepskin, it was far costlier than modern wood-pulp paper.", "D": "Some palimpsests preserve mathematical treatises written over erased religious commentaries."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it explains what a palimpsest is and directly answers *how* multispectral UV imaging reveals hidden erased text nondestructively. A omits modern technology completely.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000031$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$medium$seed$,
  $seed$Deep-sea anglerfish dwell kilometers beneath sunlit surface waters where prey encounters are extraordinarily rare. ____ females have evolved elastic stomachs and hinged jaws capable of swallowing fish larger than themselves whenever a meal happens to drift past.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Nevertheless,", "B": "Accordingly,", "C": "Conversely,", "D": "Instead,"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: "Accordingly," (therefore/consequently) connects extreme food scarcity to the evolutionary adaptation of oversized jaws and expandable stomachs. A ("Nevertheless,") falsely implies contrast.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000032$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$medium$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Vertical farms grow leafy greens indoors in stacked hydroponic trays under LED lights.
- Hydroponic circulation uses up to 95% less water than open-field lettuce farming.
- However, artificial lighting and climate control consume large amounts of electricity.
- Staple calorie crops like wheat and rice remain economically impractical inside vertical farms.$seed$,
  $seed$The student wants to present a balanced assessment mentioning both a strength and a limitation of vertical farming. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Vertical farms cultivate leafy greens indoors inside stacked trays illuminated by LED panels.", "B": "While indoor vertical farms cut water usage by up to 95% compared with open fields, heavy electricity demand for LED lighting makes energy-hungry staple grains like wheat impractical.", "C": "Open-field lettuce farms consume substantially more irrigation water than stacked indoor hydroponic facilities.", "D": "Electricity costs for indoor climate control prevent wheat farmers from abandoning rural fields."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it pairs the 95% water-saving strength directly with electricity demand and unsuitability for staple grains. A and C mention only positive or neutral facts.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000033$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$medium$seed$,
  $seed$Engineers initially coated bridge cables with lead-based paint to block coastal salt corrosion. Health regulations banned lead pigments in the 1970s because flaking paint contaminated harbor sediments. ____ highway departments switched to zinc-rich epoxy primers that protect steel without releasing toxic metals.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "In response,", "B": "Meanwhile,", "C": "For example,", "D": "Conversely,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "In response," shows that adopting zinc-rich epoxy primers was the direct reaction to the lead-paint ban. D ("Conversely,") implies an unexpected contrast.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000034$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$medium$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Sound designer Ben Burtt recorded real-world mechanical noises to craft science-fiction sound effects in 1977.
- He struck a long steel guy-wire holding up a radio tower with a wrench to produce the laser-blaster sound.
- He recorded an aging film projector motor idling to capture the hum of a glowing energy blade.
- Synthesizers existed in 1977, yet Burtt preferred acoustic textures for their organic grit.$seed$,
  $seed$The student wants to illustrate Ben Burtt's preference for acoustic recordings over pure synthesizers using specific examples. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Rather than relying solely on 1977 synthesizers, sound designer Ben Burtt captured gritty acoustic sounds—such as striking a radio-tower cable for laser blasts and recording an idling film projector motor.", "B": "Electronic synthesizers were already available to film sound designers working on science-fiction movies in 1977.", "C": "Ben Burtt was a pioneering sound designer who created iconic effects for science-fiction cinema.", "D": "Striking taut steel cables with metal tools produces distinctive twanging vibrations."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: it states Burtt's preference ("Rather than... synthesizers... acoustic sounds") AND gives both concrete examples from the notes. B and D omit Burtt's design philosophy.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000035$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$medium$seed$,
  $seed$Volcanic eruptions can inject millions of tons of sulfur droplets high into the stratosphere, reflecting sunlight back into space and cooling surface weather for a year or two. ____ large eruptions do not offset long-term greenhouse warming because stratospheric aerosols settle back to Earth within months while carbon dioxide persists for centuries.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Nevertheless,", "B": "Consequently,", "C": "In addition,", "D": "Specifically,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "Nevertheless," qualifies the short-term cooling effect by explaining why volcanoes do not reverse long-term greenhouse warming. B wrongly turns that limitation into a result.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000036$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$medium$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- The Voynich Manuscript is an illustrated fifteenth-century codex written in an undeciphered script.
- Radiocarbon dating of its parchment places its creation between 1404 and 1438.
- Statistical letter-frequency tests show the text follows natural word-length patterns rather than random gibberish.
- Despite centuries of study by cryptographers and linguists, no translation has won scholarly consensus.$seed$,
  $seed$The student wants to emphasize the enduring mystery of the Voynich Manuscript despite modern analytical tests. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Parchment from the Voynich Manuscript was radiocarbon-dated to between 1404 and 1438.", "B": "Linguists have studied fifteenth-century illustrated manuscripts using statistical letter-frequency analysis.", "C": "Although radiocarbon dating places the Voynich Manuscript in the early 1400s and statistical tests show structured language-like patterns, scholars still lack any consensus translation.", "D": "The Voynich Manuscript contains botanical illustrations drawn alongside an unfamiliar alphabet."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: it contrasts concrete modern findings (1404–1438 dating, language-like statistics) with the unresolved mystery (no consensus translation). A states only the date.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000037$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$medium$seed$,
  $seed$Early silent movie theaters hired live pianists and small pit orchestras not simply to cover noisy film projectors, ____ to cue audience emotions during suspenseful chases and tender farewells.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "but also", "B": "however", "C": "therefore", "D": "for example"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "not simply X, but also Y" is the required correlative structure linking two complementary purposes of theater musicians. B and C break the "not simply..." syntax.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000038$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$medium$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Sea urchins graze aggressively on kelp holdfasts along the California coast.
- Sea otters prey heavily on sea urchins, keeping urchin numbers in check.
- Where otter populations recovered during the 1980s, dense kelp forests regrew rapidly.
- Kelp forests shelter juvenile rockfish and absorb coastal storm waves.$seed$,
  $seed$The student wants to explain how sea otters indirectly benefit coastal fisheries and shorelines. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Sea urchins damage kelp forests by grazing on their holdfasts near the ocean floor.", "B": "By preying on kelp-grazing sea urchins, sea otters allow kelp forests to recover—creating habitats that shelter young rockfish and buffer shorelines against storm waves.", "C": "During the 1980s, California conservation programs monitored rising sea otter populations.", "D": "Kelp forests grow along rocky coastlines where cold ocean currents circulate."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it traces the full trophic cascade from otters eating urchins -> kelp recovery -> juvenile rockfish (fisheries) and storm wave buffering (shorelines). A stops at urchin grazing.$seed$,
  false, NULL
),

-- === EXPRESSION OF IDEAS: HARD (0039 - 0050) ===
(
  $seed$00000000-0000-4000-b003-000000000039$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$hard$seed$,
  $seed$Classical physicists assumed that heat always conducts smoothly across solids according to bulk material properties regardless of specimen size. At nanometer scales, ____ electrons and lattice vibrations scatter directly off boundary walls, sharply altering thermal conductivity inside ultrathin silicon films.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "likewise,", "B": "consequently,", "C": "however,", "D": "specifically,"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: "however," contrasts classical bulk expectations ("regardless of specimen size") with nanoscale boundary scattering that breaks bulk rules. A ("likewise,") implies nanoscale films behave identically.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000040$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$hard$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- In 1974, archaeologists in Xian unearthed the Terracotta Army guarding Emperor Qin Shi Huang's tomb.
- Originally, the clay soldiers were painted in vivid mineral pigments, including synthetic Han purple.
- When exposed to dry modern air upon excavation, the lacquer undercoat curled and flaked off within minutes.
- Conservators developed chemical polyethylene-glycol consolidants applied immediately underground to preserve intact pigments on newly uncovered figures.$seed$,
  $seed$The student wants to explain why modern conservators treat newly excavated terracotta figures underground before lifting them. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Archaeologists discovered thousands of clay warriors near Xian in 1974 wearing pigments such as Han purple.", "B": "Because dry air causes the figures' lacquer undercoat to curl and flake within minutes of exposure, conservators now stabilize pigments underground using chemical consolidants prior to removal.", "C": "Han purple is one of the earliest synthetic mineral pigments known to ancient Chinese artisans.", "D": "Emperor Qin Shi Huang's tomb complex contains life-sized terracotta soldiers sculpted over two millennia ago."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it explains the exact mechanism causing rapid paint loss (lacquer curling in dry air within minutes) and links it to immediate underground consolidant treatment. A omits the conservation problem entirely.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000041$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$hard$seed$,
  $seed$When translating oral epic poetry into English, some scholars choose strict rhyming meter to recreate the musical cadence of the original performance. ____ prioritizing rhyme often forces translators to distort literal metaphors or insert padding words absent from the poet's lines.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Granted,", "B": "Even so,", "C": "To that end,", "D": "Admittedly,"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: "Even so," introduces a trade-off/drawback to a seemingly attractive approach (strict rhyme preserves music, yet forces distortion). A and D ("Granted," / "Admittedly,") introduce concessions rather than a counter-argument against the previous sentence.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000042$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$hard$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Conventional desalination plants push seawater through high-pressure membranes, leaving behind dense salty brine.
- Pumping concentrated brine directly back onto shallow seabeds can suffocate bottom-dwelling seagrass meadows.
- Engineer Dr. Karim Al-Mansoor designed a solar-thermal crystallizer that separates brine into pure freshwater vapor and marketable solid sea salt and magnesium minerals.
- Revenue from recovered magnesium offsets roughly 30% of the plant's energy expenses.$seed$,
  $seed$The student wants to highlight both the environmental benefit and economic rationale of Dr. Al-Mansoor's brine crystallizer. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Conventional desalination pushes seawater through membranes and returns salty brine back into the ocean.", "B": "Instead of discharging harmful brine onto seagrass habitats, Dr. Al-Mansoor's solar crystallizer converts waste into fresh water and sellable magnesium minerals that offset 30% of energy costs.", "C": "Concentrated brine left over after desalination can damage coastal seagrass ecosystems when dumped in shallow water.", "D": "Dr. Al-Mansoor is an engineer studying solar-thermal evaporation techniques for coastal utilities."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it combines the ecological gain (eliminating seagrass-harming brine discharge) with the economic gain (30% energy cost offset from magnesium sales). C covers only the environmental problem.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000043$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$hard$seed$,
  $seed$Observational surveys show that residents who bicycle to work generally report lower blood pressure than car commuters. ____ researchers caution that healthier adults may choose to cycle in the first place, making randomized workplace incentives necessary to separate genuine exercise benefits from self-selection.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Therefore,", "B": "That said,", "C": "In fact,", "D": "Furthermore,"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: "That said," introduces a critical methodological caveat (reverse/self-selection bias) tempering the observational correlation. A ("Therefore,") treats randomized studies as a simple follow-on rather than a caution against overreading correlations.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000044$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$hard$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Most commercial paper recycling mills remove printer ink using chemical detergents and hot water.
- Chemical deinking weakens wood cellulose fibers, limiting paper to roughly five to seven recycling cycles.
- Cambridge engineers tested pulsed green laser beams that vaporize black toner ink off paper in microseconds without wetting the sheet.
- Laser-cleaned sheets retained nearly 100% of original fiber strength across tests.$seed$,
  $seed$The student wants to emphasize how Cambridge's laser method improves upon conventional chemical deinking. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Conventional recycling mills use hot water and detergents to lift ink from used office paper.", "B": "Unlike chemical washing—which weakens fibers and caps paper at five to seven cycles—pulsed green lasers vaporize toner dry in microseconds while preserving nearly 100% of fiber strength.", "C": "Wood cellulose fibers inside standard office paper gradually break down after repeated industrial processing.", "D": "Engineers at Cambridge built a pulsed green laser capable of removing black toner from paper sheets."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it explicitly contrasts conventional chemical weakening (5–7 cycles) with dry laser deinking's ~100% fiber retention. D ignores the comparison with conventional mills.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000045$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$hard$seed$,
  $seed$Early nineteenth-century astronomers relied on handwritten star tables printed in heavy folio volumes to navigate open oceans. ____ slight typographical slips introduced by tired typesetters occasionally shifted a star's listed coordinate by several arcminutes, inspiring Charles Babbage to conceive a mechanical Difference Engine.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Unfortunately,", "B": "Similarly,", "C": "Regardless,", "D": "Specifically,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "Unfortunately," signals an adverse flaw in handwritten/typeset tables (human errors shifting coordinates) that motivated Babbage's mechanical calculator. B ("Similarly,") makes no sense here.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000046$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$hard$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- During the 1920s, architect Margarete Schutte-Lihotzky designed the compact "Frankfurt Kitchen" for public housing apartments.
- Modeled after compact railway dining-car galleys, it arranged stove, sink, and labeled aluminum spice drawers within arm's reach.
- Critics later noted that separating the narrow kitchen behind a door isolated homemakers from family conversations in the living room.
- Over 10,000 Frankfurt public housing units installed her standardized layout.$seed$,
  $seed$The student wants to introduce the Frankfurt Kitchen to an audience unfamiliar with it, noting both its design inspiration and a subsequent critique. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Installed in over 10,000 apartments during the 1920s, Margarete Schutte-Lihotzky's Frankfurt Kitchen drew inspiration from efficient railway galleys, though critics later argued its enclosed layout isolated cooks from family life.", "B": "Margarete Schutte-Lihotzky placed labeled aluminum drawers next to stoves in 1920s Frankfurt apartments.", "C": "Railway dining-car galleys inspired several compact residential designs in early twentieth-century Europe.", "D": "More than 10,000 public housing apartments in Frankfurt featured standardized kitchen cabinetry in the 1920s."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: it introduces the kitchen clearly (1920s, architect, 10,000 units), states its inspiration (railway galleys), AND includes the later critique (social isolation). D leaves out both inspiration and critique.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000047$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$hard$seed$,
  $seed$On rocky Pacific headlands, red-legged kittiwakes lay eggs on narrow cliff ledges barely wide enough for a saucer. ____ unlike ground-nesting gulls whose chicks wander freely soon after hatching, kittiwake chicks remain motionless facing the rock wall until their flight feathers mature.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "Predictably,", "B": "Alternatively,", "C": "Instead,", "D": "For instance,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "Predictably," logically connects the perilous narrow-ledge habitat to the chicks' protective adaptation of staying motionless—unlike ground gulls. C ("Instead,") would wrongly contrast chicks staying still with nesting on tiny ledges.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000048$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$hard$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Most wind turbines spin around a horizontal axis atop tall towers and must face directly into oncoming wind.
- Vertical-axis Darrieus turbines accept wind from any direction without motorized yaw gears.
- Because vertical blades pass repeatedly through turbulent wakes of preceding blades, they suffer higher fatigue stress in gusty cities.
- Horizontal-axis turbines remain dominant at utility-scale offshore farms where steady ocean winds blow from predictable bearings.$seed$,
  $seed$The student wants to explain why horizontal-axis turbines dominate offshore wind farms despite vertical turbines needing no directional steering. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Vertical-axis Darrieus turbines capture gusts from any angle without relying on yaw-steering motors.", "B": "Although vertical-axis turbines accept wind from any direction without yaw motors, they endure heavy blade fatigue in turbulence, whereas horizontal-axis turbines excel in steady, predictable offshore winds.", "C": "Offshore wind farms install tall towers far from shorelines where ocean winds blow strongly.", "D": "Turbulent wakes behind spinning blades increase structural stress on city rooftop turbines."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$B is correct: it acknowledges vertical turbines' no-steering benefit ("Although...") and explains why offshore farms still prefer horizontal-axis models (lower wake-fatigue + steady directional ocean winds). A mentions only vertical turbines.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000049$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Transitions$seed$, $seed$hard$seed$,
  $seed$Critics expected streaming music platforms to erase regional linguistic diversity by flooding global playlists with English pop hits. ____ listener analytics from 2024 show independent Latin, Afrobeats, and Korean tracks capturing growing shares of international charts—evidence that digital distribution can amplify local scenes worldwide.$seed$,
  $seed$Which choice completes the text with the most logical transition?$seed$,
  $seed${"A": "To the contrary,", "B": "As a consequence,", "C": "In the same way,", "D": "In other words,"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$A is correct: "To the contrary," directly opposes the critics' prediction of homogenization with 2024 data showing global growth of regional genres. B falsely frames that diverse boom as a consequence of English pop dominance.$seed$,
  false, NULL
),
(
  $seed$00000000-0000-4000-b003-000000000050$seed$,
  $seed$reading_writing$seed$, $seed$Expression of Ideas$seed$, $seed$Rhetorical Synthesis$seed$, $seed$hard$seed$,
  $seed$While researching a topic, a student has taken the following notes:
- Biochemist Dr. Sarah Chen studies tardigrades, microscopic invertebrates famed for surviving extreme dehydration.
- When water evaporates, tardigrades curl into a dormant "tun" state and produce intrinsically disordered proteins (IDPs).
- Unlike rigid antifreeze molecules, IDPs solidify into a protective glass-like matrix around fragile cell membranes.
- Adding tardigrade IDP genes to human blood-clotting factors in lab vials allowed the medicine to be stored dry at room temperature for weeks without refrigeration.$seed$,
  $seed$The student wants to emphasize a practical medical application of Dr. Chen's tardigrade protein research. Which choice most effectively uses relevant information from the notes to accomplish this goal?$seed$,
  $seed${"A": "Tardigrades survive dehydration by curling into a dormant state and forming protective glassy proteins.", "B": "Unlike rigid antifreeze molecules, intrinsically disordered proteins shield fragile cell membranes during drying.", "C": "By borrowing tardigrade proteins that vitrify into a protective glass, researchers enabled human blood-clotting medicine to remain stable unrefrigerated at room temperature for weeks.", "D": "Dr. Sarah Chen investigates microscopic tardigrades to understand how their cells tolerate water loss."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$C is correct: it highlights the concrete medical application—preserving human blood-clotting factors unrefrigerated at room temperature using tardigrade glassy proteins. A describes tardigrade survival only.$seed$,
  false, NULL
)
ON CONFLICT (id) DO NOTHING;
