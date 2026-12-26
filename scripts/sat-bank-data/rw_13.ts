import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // =========================================================================
  // Standard English Conventions — Form, Structure, and Sense (40 Questions)
  // Easy: 12 (Q1-Q12) | Medium: 16 (Q13-Q28) | Hard: 12 (Q29-Q40)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "During the late nineteenth century, botanical illustrator Marianne North traveled across six continents to paint flora in their natural habitats. Unlike many of her contemporaries, who worked from pressed specimens in studios, North ______ oil paint directly onto paper while sitting outdoors, capturing vivid colors before blossoms could wilt.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "applied",
      B: "applying",
      C: "to apply",
      D: "having applied",
    },
    correct_option: "A",
    explanation:
      "The independent clause needs a finite past-tense verb to pair with the subject 'North' and match the past-tense context ('traveled,' 'worked'). 'Applied' supplies that finite verb, whereas 'applying,' 'to apply,' and 'having applied' are nonfinite verb forms that leave the main clause without a predicate verb.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "In alpine meadows, the blooming schedule of glacier lilies depends heavily on when winter snowpack melts. Because warmer spring temperatures have arrived earlier in recent decades, these yellow wildflowers now ______ weeks ahead of their historical averages, altering the timing of nectar availability for migrating hummingbirds.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "blooms",
      B: "bloom",
      C: "has bloomed",
      D: "was blooming",
    },
    correct_option: "B",
    explanation:
      "The plural subject 'these yellow wildflowers' and the present-time marker 'now' require the plural present-tense verb 'bloom.' Choices A, C, and D use singular verb forms ('blooms,' 'has bloomed,' 'was blooming') that disagree with the plural subject.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "When civil engineer Emily Warren Roebling assumed daily supervision of the Brooklyn Bridge project in 1872, she mastered advanced stress calculations, catenary curves, and cable-laying logistics. Without ______ steady leadership during her husband's prolonged illness, construction on the landmark East River suspension span might have stalled for years.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "she",
      B: "hers",
      C: "her",
      D: "herself",
    },
    correct_option: "C",
    explanation:
      "Before the noun phrase 'steady leadership,' a possessive determiner is required to modify 'leadership' and refer back to Emily Warren Roebling. 'Her' functions as the possessive determiner, whereas 'she' is a subject pronoun, 'hers' is an independent possessive pronoun, and 'herself' is reflexive.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Potters in the ancient Jomon culture of Japan pressed twisted plant-fiber cords into wet clay vessels before firing them in shallow open pits. Today, archaeologists examine ______ to trace how regional decorative styles, cooking practices, and kiln technologies spread along coastal trading routes thousands of years ago.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "that",
      B: "it",
      C: "one",
      D: "these artifacts",
    },
    correct_option: "D",
    explanation:
      "The previous sentence discusses plural 'wet clay vessels.' Singular pronouns 'that,' 'it,' and 'one' fail to agree in number with 'vessels' and create vague reference. 'These artifacts' clearly and accurately refers to the plural clay vessels.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Every autumn, monarch butterflies east of the Rocky Mountains embark on a journey spanning thousands of kilometers to central Mexico. Upon reaching the oyamel fir forests of Michoacán, the insects ______ in dense clusters on tree trunks to conserve warmth and energy throughout the winter.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "roosts",
      B: "roost",
      C: "is roosting",
      D: "has roosted",
    },
    correct_option: "B",
    explanation:
      "The subject of the main clause is the plural noun phrase 'the insects,' and the passage describes an ongoing seasonal habit in the simple present tense. The plural verb 'roost' agrees with 'insects,' whereas 'roosts,' 'is roosting,' and 'has roosted' are singular.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "To study how Pacific ocean currents carry floating plastic debris across vast gyres, oceanographers released hundreds of numbered biodegradable drift cards near the Oregon coast in 2019. Within six months, coastal volunteers walking along sandy beaches in Hawaii and Alaska ______ nearly a third of the tagged cards.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "had recovered",
      B: "recover",
      C: "will recover",
      D: "are recovering",
    },
    correct_option: "A",
    explanation:
      "The event took place in 2019 ('released ... in 2019. Within six months'), placing the action squarely in the past. Only 'had recovered' provides a past-time verb form compatible with the 2019 timeline, whereas 'recover,' 'will recover,' and 'are recovering' indicate present or future time.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Sound designers for animated films often rely on everyday objects to create convincing acoustic effects. For example, snapping stalks of crisp celery near a studio microphone can mimic the crunch of footsteps on frozen snow, while shaking thin sheets of galvanized metal ______ the rumble of distant thunder.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "produce",
      B: "produces",
      C: "have produced",
      D: "were producing",
    },
    correct_option: "B",
    explanation:
      "The subject of the clause after 'while' is the singular gerund phrase 'shaking thin sheets of galvanized metal.' A singular subject takes the singular present-tense verb 'produces,' matching the present-tense verb 'can mimic' in the parallel clause. 'Produce' and 'have produced' are plural, and 'were producing' is both plural and past tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Founded in 1925 as a neighborhood reading room in Harlem, the Schomburg Center for Research in Black Culture houses millions of historical manuscripts, photographs, audio recordings, and rare books. The ______ vast archive attracts historians, novelists, and documentary filmmakers from around the globe each year.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "centers",
      B: "centers'",
      C: "center's",
      D: "center",
    },
    correct_option: "C",
    explanation:
      "The archive belongs to a single institution ('the Schomburg Center'), so the singular possessive form 'center's' is required. 'Centers' is plural without possession, 'centers'' is plural possessive, and 'center' is uninflected.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Using rapid sonar pulses rather than vision, insectivorous bats navigate dense, cluttered forest canopies in near-total darkness. As a foraging bat closes in on a flying moth, it increases the rate of its ultrasonic calls so that the returning echoes ______ precise updates on the prey's shifting trajectory.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "provides",
      B: "is providing",
      C: "has provided",
      D: "provide",
    },
    correct_option: "D",
    explanation:
      "In the clause 'the returning echoes ______ precise updates,' the plural subject 'echoes' requires the plural present-tense verb 'provide.' Choices A, B, and C are singular verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Architect Diébédo Francis Kéré designed the primary school in Gando, Burkina Faso, with a raised corrugated-metal roof that overhangs thick compressed-clay walls. This ventilated double-layered structure shades the sunlit classrooms from intense afternoon heat and ______ natural breezes to circulate freely beneath the ceiling.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "allows",
      B: "allow",
      C: "allowing",
      D: "to allow",
    },
    correct_option: "A",
    explanation:
      "The singular subject 'This double-layered structure' performs two coordinated actions joined by 'and': 'shades' and 'allows.' Both verbs must be singular present-tense finite verbs. 'Allow' is plural, while 'allowing' and 'to allow' are nonfinite.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Before electronic calculators became affordable in the early 1970s, aerospace and civil engineers routinely carried slide rules in leather cases clipped to their belts. By aligning precision logarithmic scales etched onto sliding wooden or plastic strips, users could quickly multiply large numbers, compute square roots, and ______ trigonometric ratios.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "estimate",
      B: "estimated",
      C: "estimating",
      D: "to estimate",
    },
    correct_option: "A",
    explanation:
      "The sentence presents a parallel series of base-form verbs following the auxiliary 'could': 'multiply,' 'compute,' and 'estimate.' 'Estimated,' 'estimating,' and 'to estimate' break that parallel verb structure.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "In a 2022 laboratory study, marine biologists exposed juvenile clownfish to underwater audio recordings of healthy coral reefs and acoustically degraded reefs. When placed in a two-channel tank, the young fish consistently swam toward the lively crackling sounds of snapping shrimp and reef fish, ______ noisy construction vessels altogether.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "avoided",
      B: "avoiding",
      C: "to avoid",
      D: "avoid",
    },
    correct_option: "B",
    explanation:
      "After the comma at the end of the main clause ('the young fish consistently swam...'), a participial phrase is needed to describe an action occurring alongside 'swam.' The present participle 'avoiding' cleanly modifies 'the young fish,' whereas 'avoided' and 'avoid' would create a comma splice and 'to avoid' inaccurately expresses purpose.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "A comprehensive inventory of medieval illuminated manuscripts housed in remote European cathedral libraries ______ recently been digitized in high resolution by an international consortium of archivists. Scholars who once had to travel overseas to inspect fragile vellum pages can now zoom in on gold-leaf pigments from any computer.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "have",
      B: "were",
      C: "has",
      D: "are",
    },
    correct_option: "C",
    explanation:
      "The core subject of the sentence is the singular noun 'inventory,' not the plural nouns inside the intervening prepositional phrases ('manuscripts,' 'libraries'). Therefore, the singular auxiliary verb 'has' is required to form 'has recently been digitized.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Drawn from archival ship logs kept faithfully by nineteenth-century Arctic and Pacific whalers, daily measurements of surface wind speed, barometric pressure, and seasonal sea-ice extent ______ climate scientists reconstruct historical weather patterns across the North Atlantic prior to the invention of automated oceanic weather buoys.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "helps",
      B: "is helping",
      C: "has helped",
      D: "help",
    },
    correct_option: "D",
    explanation:
      "After the introductory participial modifier ('Drawn from archival ship logs...'), the main subject is the plural noun 'daily measurements.' Consequently, the plural present-tense verb 'help' is required; 'helps,' 'is helping,' and 'has helped' are singular.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Known for weaving geometric patterns inspired by traditional Navajoland basketry, textile artist Marilou Schultz incorporates complex microchip circuit diagrams into her hand-dyed wool tapestries. By juxtaposing ancient backstrap loom techniques with modern microelectronics, ______ invites viewers to recognize indigenous women's vital contributions to early semiconductor assembly.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "the tapestries",
      B: "Schultz",
      C: "those patterns",
      D: "her artwork",
    },
    correct_option: "B",
    explanation:
      "The introductory prepositional gerund phrase 'By juxtaposing ancient loom techniques with modern electronics' implies a human agent performing the action of juxtaposing. Placed immediately after the comma, 'Schultz' correctly serves as that subject, whereas 'the tapestries,' 'those patterns,' and 'her artwork' create a dangling modifier.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "In 1961, chemist Stephanie Kwolek began searching for a lightweight yet rigid polymer fiber capable of reinforcing automobile tires. Although her initial liquid crystalline solution looked cloudy and thin rather than syrupy, she persuaded a technician to spin ______ into the extraordinarily strong material later named Kevlar.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "them",
      B: "those",
      C: "it",
      D: "these",
    },
    correct_option: "C",
    explanation:
      "The pronoun refers back to the singular noun phrase 'her initial liquid crystalline solution.' Only the singular object pronoun 'it' agrees with 'solution'; 'them,' 'those,' and 'these' are plural.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Although astronomers once assumed that rogue planets drifted cold and barren through interstellar space, recent infrared observations suggest a more dynamic picture. Neither the absence of a parent star nor the frigid vacuum of deep space ______ thick hydrogen atmospheres from trapping geothermal heat inside massive wandering worlds.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "prevents",
      B: "prevent",
      C: "are preventing",
      D: "were preventing",
    },
    correct_option: "A",
    explanation:
      "When two singular subjects are joined by 'neither ... nor' ('the absence ... nor the frigid vacuum'), the verb agrees with the closer subject, which is the singular noun 'vacuum.' Thus, the singular verb 'prevents' is correct.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Restoring a seventeenth-century oil painting demands meticulous chemical analysis and ultraviolet imaging before a conservator ever touches a sable brush to aged canvas. Over decades, layers of oxidized tree-resin varnish and soot from coal-burning fireplaces ______ into microscopic craquelure cracks, obscuring the artist's original tonal contrasts.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "seeps",
      B: "seep",
      C: "has seeped",
      D: "was seeping",
    },
    correct_option: "B",
    explanation:
      "The subject of the sentence is the plural noun 'layers' (modified by 'of oxidized varnish and soot from coal-burning fireplaces'). Because 'layers' is plural and the passage states a general truth in the present tense, the plural verb 'seep' is required.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "When choreographer Katherine Dunham traveled to the Caribbean in the 1930s to study traditional dances, she documented movement vocabularies alongside community rituals. Her field notes, which later informed both Broadway productions and academic anthropology courses, ______ how dance functions as a living archive of cultural memory.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "demonstrates",
      B: "is demonstrating",
      C: "demonstrate",
      D: "has demonstrated",
    },
    correct_option: "C",
    explanation:
      "The subject of the main clause is the plural noun phrase 'Her field notes,' separated from its verb by a nonrestrictive 'which' clause. A plural subject takes the plural verb 'demonstrate,' whereas 'demonstrates,' 'is demonstrating,' and 'has demonstrated' are singular.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Unlike many urban parks that sweep away autumn foliage, several municipal gardens in Portland now leave fallen oak leaves undisturbed beneath native shrubs. As the leaves slowly decompose, they shelter overwintering moth pupae and return essential nitrogen to the soil, improving the ______ overall resilience during dry summers.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "shrubs'",
      B: "shrub's",
      C: "shrubs",
      D: "shrub",
    },
    correct_option: "A",
    explanation:
      "The context refers to 'native shrubs' (plural) introduced in the first sentence. To show that the overall resilience belongs to those plural shrubs, the plural possessive form 'shrubs'' is required. 'Shrub's' is singular possessive, while 'shrubs' and 'shrub' lack possession.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "In 1912, Austrian physicist Victor Hess ascended more than five kilometers above Bohemia in a hydrogen balloon carrying three sensitive electroscopes. By measuring ionizing radiation at freezing altitudes far above Earth's surface, ______ proved that energetic charged particles originate from outer space rather than from terrestrial rocks.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "the electroscopes",
      B: "cosmic rays",
      C: "the balloon",
      D: "Hess",
    },
    correct_option: "D",
    explanation:
      "The introductory modifier 'By measuring ionizing radiation at altitudes far above Earth's surface' requires the person who performed the measuring—'Hess'—to appear as the subject immediately after the comma. Putting 'the electroscopes,' 'cosmic rays,' or 'the balloon' there creates a dangling modifier.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Critics of early silent cinema often dismissed slapstick comedies as crude physical gags lacking narrative sophistication. However, film historian Walter Kerr argued that Buster Keaton's deadpan stillness amid collapsing buildings and runaway locomotives ______ a subtle visual poetry about human endurance in an industrialized age.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "convey",
      B: "conveyed",
      C: "have conveyed",
      D: "were conveying",
    },
    correct_option: "B",
    explanation:
      "Inside the 'that' clause, the subject is the singular noun phrase 'Buster Keaton's deadpan stillness.' Paired with the past-tense reporting verb 'argued,' the singular past-tense verb 'conveyed' is required. 'Convey,' 'have conveyed,' and 'were conveying' are plural.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "To prevent soil erosion on steep mountain slopes in the Andes, Inca agricultural engineers constructed stone-walled terraces filled with layers of gravel, sand, and rich topsoil. Today, researchers studying those centuries-old plots have found that the stone walls absorb daytime warmth and ______ frost damage to delicate potato shoots overnight.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "reduces",
      B: "reducing",
      C: "reduce",
      D: "reduced",
    },
    correct_option: "C",
    explanation:
      "The plural subject 'the stone walls' governs two coordinated present-tense verbs joined by 'and': 'absorb' and 'reduce.' 'Reduces' is singular, 'reducing' is a participle, and 'reduced' shifts awkwardly into the past tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "A matched pair of ancient ceramic amphorae excavated from a sunken merchant shipwreck off the rocky coast of Bodrum, Turkey, ______ currently undergoing gentle desalination treatment in a conservation lab. Once salt crystals embedded in the porous clay have been dissolved, specialists will reassemble the fractured rims.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "are",
      B: "were",
      C: "is",
      D: "have been",
    },
    correct_option: "C",
    explanation:
      "The head noun of the subject phrase 'A pair of ceramic vases...' is the singular noun 'pair,' not 'vases.' With the present-time adverb 'currently,' the singular present verb 'is' is required. 'Are,' 'were,' and 'have been' are plural.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Neuroscientists studying fluent bilingual speakers have observed through brain imaging that both languages remain active in the cortex even when a person is conversing in only one of them. Consequently, selecting the appropriate word requires constant mental control, a skill that ______ attention networks in the prefrontal cortex.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "strengthen",
      B: "strengthens",
      C: "are strengthening",
      D: "have strengthened",
    },
    correct_option: "B",
    explanation:
      "In the relative clause 'that ______ attention networks,' the relative pronoun 'that' refers to the singular antecedent 'a skill.' Therefore, the singular verb 'strengthens' is required. Choices A, C, and D are plural.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "During the 1930s, photographer Gordon Parks worked as a dining-car waiter on transcontinental trains before purchasing his first camera in Seattle. Drawn to portraits of ordinary citizens enduring economic hardship, ______ went on to capture iconic images of American life for the Farm Security Administration and Life magazine.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "his camera",
      B: "those portraits",
      C: "Seattle",
      D: "Parks",
    },
    correct_option: "D",
    explanation:
      "The introductory participial phrase 'Drawn to portraits of ordinary citizens enduring economic hardship' describes a person who was drawn to portraits. Placing 'Parks' immediately after the comma ensures the modifier attaches to the right subject.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Although black-tailed prairie dogs live in sprawling underground towns spanning hundreds of acres across North American grasslands, each family coterie defends a distinct territory. Whenever a coyote approaches the perimeter, sentries emit high-pitched barks whose acoustic frequency ______ whether the intruder is moving quickly or lingering near a burrow.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "indicates",
      B: "indicate",
      C: "were indicating",
      D: "have indicated",
    },
    correct_option: "A",
    explanation:
      "In the clause 'whose acoustic frequency ______ whether...,' the singular noun 'frequency' is the subject. It takes the singular present-tense verb 'indicates' to match 'emit' in the main clause. Choices B, C, and D are plural.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "In 2018, archaeologists mapping Guatemala's Petén rainforest with airborne lidar lasers detected more than sixty thousand previously hidden Maya structures beneath the dense tree canopy. Prior to this survey, researchers had underestimated the region's ancient population density, assuming that swampy lowlands ______ large-scale urban farming.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "cannot support",
      B: "could not support",
      C: "will not support",
      D: "are not supporting",
    },
    correct_option: "B",
    explanation:
      "The sentence describes what researchers 'had underestimated' and were 'assuming' in the past ('Prior to this survey'). Maintaining past-tense sequence requires 'could not support,' whereas 'cannot support,' 'will not support,' and 'are not supporting' shift inappropriately to present or future tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Among the superheated deep-sea hydrothermal vents discovered along the Pacific's Galápagos Rift in 1977 ______ giant red-plumed tube worms thriving without sunlight. Lacking mouths or digestive tracts, these invertebrates rely on symbiotic bacteria living inside specialized organs to convert hydrogen sulfide into usable chemical energy.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "was",
      B: "has been",
      C: "were",
      D: "is",
    },
    correct_option: "C",
    explanation:
      "This sentence uses inverted word order, placing the prepositional phrase ('Among the deep-sea hydrothermal vents discovered along the Galápagos Rift in 1977') before the verb and the true subject ('giant tube worms') after it. Because 'giant tube worms' is plural and the discovery took place in 1977, the plural past-tense verb 'were' is required.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Not until acoustic engineers began recording baleen whale vocalizations with autonomous sensors at depths exceeding five hundred meters ______ how far low-frequency fin whale songs can travel across ocean basins. Earlier hydrophone arrays placed near noisy shipping lanes had masked subtle echoes bouncing off underwater mountain ridges.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "researchers realized",
      B: "did researchers realize",
      C: "realizing researchers",
      D: "researchers did realize",
    },
    correct_option: "B",
    explanation:
      "When a sentence begins with a negative or restrictive adverbial phrase such as 'Not until...,' Standard English requires subject-auxiliary inversion in the main clause ('did researchers realize'). Choice A lacks inversion, choice C lacks a finite verb, and choice D places 'did' after the subject without inverting.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "In his 1927 essay on Virginia Woolf's novel To the Lighthouse, critic E. M. Forster observed how seamlessly the narrative shifts among characters' unspoken thoughts. Subsequent literary scholars have debated whether this fluid interior perspective weakens readers' attachment to individual figures or ______ empathy by exposing everyone's private uncertainties.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "deepening",
      B: "to deepen",
      C: "deepen",
      D: "deepens",
    },
    correct_option: "D",
    explanation:
      "Inside the 'whether' clause, the singular subject 'this fluid interior perspective' governs two verbs joined by 'or': 'weakens' and 'deepens.' Choices A and B are nonfinite verb forms, and choice C is plural.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Because municipal zoning boards in the 1950s frequently prioritized automobile throughput over pedestrian safety, city planners of that era widened arterial boulevards at the expense of shaded sidewalks. Today's urban renewal guidelines recommend that every repaved downtown corridor ______ protected bicycle lanes and curb extensions.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "incorporate",
      B: "incorporates",
      C: "incorporated",
      D: "incorporating",
    },
    correct_option: "A",
    explanation:
      "The mandative verb 'recommend' followed by a 'that' clause requires the subjunctive mood (the base form of the verb, 'incorporate') regardless of the singular subject 'every repaved downtown corridor.' 'Incorporates' is indicative, 'incorporated' is past tense, and 'incorporating' is a participle.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "During the archaeological excavation of a Roman bathhouse complex in Bath, England, epigraphers uncovered dozens of thin lead curse tablets etched in reversed cursive Latin script. Only by holding each inscribed metallic sheet before a mirror ______ able to decipher the petitioners' pleas without introducing transcription errors.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "translators was",
      B: "translators were",
      C: "was a translator",
      D: "were translators",
    },
    correct_option: "D",
    explanation:
      "Opening a sentence with the restrictive adverbial phrase 'Only by holding each inscribed sheet before a mirror' triggers subject-auxiliary inversion in the main clause ('were translators able'). Choice C uses a singular verb 'was' that mismatches the plural 'translators' or shifts number awkwardly, whereas choices A and B fail to invert.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Marine ecologists monitoring barrier islands along the Gulf Coast report that bright beachfront floodlights severely disorient newly hatched green and loggerhead sea turtles, drawing them inland toward coastal roadways. Protecting these endangered ______ nesting habitats requires replacing unshielded lamps with low-wavelength amber fixtures during summer months.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "reptile's",
      B: "reptiles",
      C: "reptiles'",
      D: "reptiles's",
    },
    correct_option: "C",
    explanation:
      "The text discusses two kinds of turtles ('green and loggerhead sea turtles'), so 'these endangered ______' refers to plural reptiles. Because the word modifies 'nesting habitats,' the plural possessive 'reptiles'' is required. 'Reptile's' is singular possessive, 'reptiles' is non-possessive, and 'reptiles's' is nonstandard.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "When meteorologists examined barometer readings preserved from the 1883 eruption of Krakatoa, they expected to find a single atmospheric shock wave radiating outward from Indonesia. Instead, archival charts revealed that pressure pulses ______ Earth more than three times within five days of the main explosion.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "had circled",
      B: "are circling",
      C: "circle",
      D: "would have circled",
    },
    correct_option: "A",
    explanation:
      "The archival charts revealed an event that occurred earlier in 1883 ('within five days of the main explosion'). The past perfect 'had circled' accurately situates those pulses in the historical past prior to the researchers' examination, whereas 'are circling,' 'circle,' and the counterfactual 'would have circled' do not fit the historical timeline.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "At the height of the Harlem Renaissance, novelist Zora Neale Hurston traveled through rural Florida collecting folktales, work songs, and vernacular proverbs. The storytellers ______ she interviewed often recited rhythmic tales on front porches after dusk, preserving oral traditions that rarely appeared in printed anthologies.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "who",
      B: "whose",
      C: "which",
      D: "whom",
    },
    correct_option: "D",
    explanation:
      "Inside the relative clause '______ she interviewed,' the pronoun functions as the direct object of the verb 'interviewed' ('she interviewed them'). Standard English requires the objective case pronoun 'whom' for human objects, whereas 'who' is subjective, 'whose' is possessive, and 'which' refers to things.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "What appears from a boat to be a single boulder-sized brain coral on a Caribbean reef actually ______ thousands of genetically identical polyps sharing a common calcium carbonate skeleton. Connected by a thin layer of living tissue, the colony coordinates mucus production to shed drifting sediment.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "comprise",
      B: "comprises",
      C: "are comprising",
      D: "have comprised",
    },
    correct_option: "B",
    explanation:
      "The entire noun clause 'What appears from a boat to be a single boulder-sized brain coral on a Caribbean reef' acts as a singular subject. Therefore, it requires the singular present-tense verb 'comprises.' Choices A, C, and D are plural.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Praised by twentieth-century jazz critics for seamlessly blending West African polymetric drumming with complex bebop harmonies, ______ composed the groundbreaking extended suite 'Black Saint and the Sinner Lady' in 1963. Rather than relying solely on written scores, he coached ensemble members through improvised variations during late-night studio rehearsals.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "bassist Charles Mingus",
      B: "Charles Mingus's music",
      C: "the 1963 suite",
      D: "Mingus's ensemble",
    },
    correct_option: "A",
    explanation:
      "The introductory participial phrase 'Praised by jazz critics for blending West African polymetric drumming with bebop harmonies' modifies the person who blended those styles and composed the suite ('he' in the next sentence). 'Bassist Charles Mingus' properly serves as that subject, whereas the other options create dangling modifiers.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Over the past decade, the number of community-owned solar microgrids installed across remote, roadless Himalayan villages ______ steadily grown as lithium-ion battery prices have fallen. Because these localized networks operate independently of national transmission lines, winter avalanches no longer leave entire valleys without electricity for weeks.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "are",
      B: "have",
      C: "has",
      D: "were",
    },
    correct_option: "C",
    explanation:
      "The phrase 'the number of [plural noun]' refers to a single numerical figure and therefore takes a singular verb (unlike 'a number of,' which means 'many' and takes a plural verb). Paired with the past participle 'grown,' the singular auxiliary 'has' is required.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "To monitor subtle structural vibrations along the Golden Gate Bridge during coastal gales, civil engineers bolted dozens of triaxial accelerometers beneath the roadway deck. Each of the wireless sensors recalibrates ______ internal clock via satellite every midnight so that engineers can synchronize stress measurements across the entire span.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "their",
      B: "our",
      C: "one's",
      D: "its",
    },
    correct_option: "D",
    explanation:
      "The antecedent of the possessive pronoun is the singular indefinite pronoun 'Each' (in 'Each of the wireless sensors'), not the plural noun 'sensors' inside the prepositional phrase. Consequently, the singular neuter possessive determiner 'its' is required.",
  },

  // =========================================================================
  // Expression of Ideas — Transitions (10 Questions)
  // Easy: 3 (Q41-Q43) | Medium: 4 (Q44-Q47) | Hard: 3 (Q48-Q50)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "easy",
    passage:
      "In the 1920s, many paleontologists believed that the earliest ancestors of modern birds evolved directly from tree-dwelling reptiles that glided between branches. ______ discoveries of feathered terrestrial dinosaurs such as Velociraptor and Sinosauropteryx demonstrated that feathers originally served for insulation and display long before powered flight emerged.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "However,",
      B: "Similarly,",
      C: "Therefore,",
      D: "For example,",
    },
    correct_option: "A",
    explanation:
      "The first sentence presents an older paleontological assumption (feathers/birds evolved from gliding tree reptiles), while the second sentence introduces fossil evidence that overturns that assumption (feathers arose on ground-dwelling dinosaurs for insulation and display). 'However,' signals this contrast. 'Similarly,' wrongly implies agreement, 'Therefore,' implies causation, and 'For example,' implies an illustration of the first claim.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "easy",
    passage:
      "North American beavers build sturdy timber-and-mud dams across narrow mountain streams, creating broad, deep ponds that dramatically slow rushing spring snowmelt before it reaches downstream valleys. ______ stored water seeps gradually into surrounding floodplains, keeping wetland vegetation green and fire-resistant even during severe late-summer droughts.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "By contrast,",
      B: "Meanwhile,",
      C: "Nevertheless,",
      D: "Consequently,",
    },
    correct_option: "D",
    explanation:
      "The first sentence describes a cause (beaver dams create ponds that slow rushing snowmelt), and the second sentence describes the resulting effect (water seeps gradually into floodplains, sustaining wetlands). 'Consequently,' signals this cause-and-effect relationship. 'By contrast,' and 'Nevertheless,' indicate opposition or concession, and 'Meanwhile,' merely indicates simultaneous timing.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "easy",
    passage:
      "Traditional Japanese wood joinery enables master temple carpenters to assemble towering multi-story pagodas and shrines without relying on iron nails or metal brackets. ______ the precisely carved mortise-and-tenon joints used in Kyoto's Kiyomizu-dera stage interlock so tightly that they flex slightly during earthquakes without snapping.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "Instead,",
      B: "Nonetheless,",
      C: "For instance,",
      D: "In conclusion,",
    },
    correct_option: "C",
    explanation:
      "The first sentence makes a general statement about traditional Japanese joinery, and the second sentence illustrates that technique with a specific real-world case (the joints at Kiyomizu-dera). 'For instance,' correctly introduces this example. 'Instead,' and 'Nonetheless,' indicate contrast, and 'In conclusion,' signals a final summary.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "medium",
    passage:
      "Growing fast-reproducing duckweed in municipal wastewater treatment lagoons offers towns an economical biological method for capturing excess phosphorus and nitrogen before effluent enters local rivers. ______ once harvested and dried, the protein-rich aquatic plants can be processed into sustainable feed pellets for poultry and aquaculture farms.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "Conversely,",
      B: "Moreover,",
      C: "Otherwise,",
      D: "Still,",
    },
    correct_option: "B",
    explanation:
      "The first sentence presents one practical benefit of growing duckweed in lagoons (capturing excess nutrients), and the second sentence adds a second, complementary benefit (turning harvested duckweed into animal feed). 'Moreover,' properly signals an additional supporting point. 'Conversely,' and 'Still,' signal contrast, while 'Otherwise,' introduces an alternative outcome if the first action did not occur.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "medium",
    passage:
      "Even after powerful telescopes revealed faint star clusters inside the Andromeda Nebula, early twentieth-century textbooks continued to depict it as a gas cloud orbiting inside the Milky Way. ______ Henrietta Swan Leavitt's measurements of Cepheid variable stars in 1912 provided the yardstick needed to prove that Andromeda lies millions of light-years beyond our galaxy.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "Accordingly,",
      B: "In addition,",
      C: "In other words,",
      D: "Nevertheless,",
    },
    correct_option: "D",
    explanation:
      "The first sentence notes that textbooks persisted in treating Andromeda as part of the Milky Way, whereas the second sentence presents Leavitt's 1912 findings that disproved that assumption despite prevailing consensus. 'Nevertheless,' signals this concessive contrast. 'Accordingly,' indicates a consequence, 'In addition,' adds a supporting point, and 'In other words,' introduces a restatement.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "medium",
    passage:
      "In 1979, audio engineers at Sony introduced the Walkman TPS-L2, a compact portable cassette player that eliminated bulky recording buttons and external speakers in favor of lightweight stereo headphone playback. ______ sales surged past expectations within months, transforming personal listening habits as commuters began carrying private soundtracks through crowded city streets.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "Subsequently,",
      B: "By contrast,",
      C: "Granted,",
      D: "For example,",
    },
    correct_option: "A",
    explanation:
      "The first sentence describes the 1979 product launch, and the second sentence recounts what happened in the months following that launch ('sales surged past expectations'). 'Subsequently,' marks this chronological sequence. 'By contrast,' and 'Granted,' introduce opposition or concession, and 'For example,' introduces a specific illustration rather than a later event.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "medium",
    passage:
      "Unlike conventional concrete, Roman marine concrete mixed with volcanic ash actually grows stronger after decades of exposure to seawater. ______ dissolved ocean salts react with minerals in the ash to crystallize new interlocking aluminum tobermorite fibers that seal microscopic fractures before waves can widen them.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "However,",
      B: "Regardless,",
      C: "Specifically,",
      D: "Meanwhile,",
    },
    correct_option: "C",
    explanation:
      "The first sentence states broadly that Roman marine concrete strengthens in seawater, and the second sentence explains the exact chemical mechanism behind that strengthening. 'Specifically,' introduces this detailed clarification. 'However,' and 'Regardless,' indicate contrast or dismissal of a prior point, and 'Meanwhile,' indicates concurrent action.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "hard",
    passage:
      "Replacing diesel delivery vans with electric cargo bicycles in dense historic districts can noticeably slow individual courier speeds on steep cobblestone hills. ______ urban logistics researchers have found that cargo bikes complete downtown routes faster overall because riders bypass gridlocked intersections and park directly beside storefronts.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "Therefore,",
      B: "In addition,",
      C: "Specifically,",
      D: "Still,",
    },
    correct_option: "D",
    explanation:
      "The first sentence concedes a drawback of cargo bicycles (slower speed on steep hills), whereas the second sentence counters that drawback with an opposing overall advantage (faster downtown route completion). 'Still,' signals this concessive contrast ('even so'). 'Therefore,' indicates a logical result, 'In addition,' signals continuation without contrast, and 'Specifically,' narrows a general claim.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "hard",
    passage:
      "When desert tortoises endure prolonged dry spells in the Mojave, they retreat into deep burrows and dramatically lower their metabolic rates to conserve internal water reserves. ______ during intense summer monsoons, the reptiles emerge promptly to drink from shallow rock depressions and replenish up to forty percent of their body weight.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "Conversely,",
      B: "Consequently,",
      C: "Moreover,",
      D: "Indeed,",
    },
    correct_option: "A",
    explanation:
      "The first sentence describes how desert tortoises behave in dry conditions (retreating underground and conserving water), while the second sentence describes the opposite behavior under wet monsoon conditions (emerging immediately to drink heavily). 'Conversely,' highlights this direct reversal. 'Consequently,' implies one behavior causes the other, 'Moreover,' adds a similar point, and 'Indeed,' reinforces the preceding claim.",
  },
  {
    section: "reading_writing",
    domain: "Expression of Ideas",
    skill: "Transitions",
    difficulty: "hard",
    passage:
      "High-altitude Andean condors possess wingspans exceeding three meters, yet their breast muscles are relatively modest compared with those of flapping birds like geese. ______ the scavengers rarely sustain powered wingbeats for long distances; instead, they ride rising mountain thermals for hours while expending minimal metabolic energy.",
    question_text:
      "Which choice completes the text with the most logical transition?",
    options: {
      A: "Granted,",
      B: "Thus,",
      C: "Nevertheless,",
      D: "By contrast,",
    },
    correct_option: "B",
    explanation:
      "The first sentence notes a physical constraint (Andean condors have modest breast muscles relative to their huge wingspan), and the second sentence draws the logical consequence of that constraint (they rarely sustain powered flapping and rely on thermals instead). 'Thus,' signals this cause-and-effect conclusion. 'Granted,' concedes a point, while 'Nevertheless,' and 'By contrast,' express contrast.",
  },
];
