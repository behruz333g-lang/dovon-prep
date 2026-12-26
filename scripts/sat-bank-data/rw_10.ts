import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // =========================================================================
  // EASY (15 Questions: 1-15) — Boundaries
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "During the early twentieth century, pioneering American architect Julia Morgan designed more than seven hundred buildings across California, ranging from hillside cottages to civic institutions. Although best known for her monumental work at Hearst ______ also created modest community centers, churches, and private residences that emphasized natural materials, seismic resilience, and local craftsmanship.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "Castle; she",
      B: "Castle she",
      C: "Castle. She",
      D: "Castle, she",
    },
    correct_option: "D",
    explanation:
      "The opening clause ('Although best known for her monumental work at Hearst Castle') is a dependent clause that must be joined to the following independent clause ('she also created...') with a comma (Choice D). Choices A and C leave the dependent clause as a fragment, and Choice B omits the required boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Bioluminescent dinoflagellates emit brief flashes of blue light when disturbed by waves or swimming predators. Marine biologists have long wondered why these single-celled organisms invest energy in ______ recent laboratory experiments suggest that the sudden glow startles small crustaceans before they can graze on the plankton.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "light,",
      B: "light;",
      C: "light",
      D: "light, while",
    },
    correct_option: "B",
    explanation:
      "Two independent clauses ('Marine biologists have long wondered...' and 'recent laboratory experiments suggest...') cannot be joined by a comma alone or with no punctuation. A semicolon correctly links two closely related independent clauses. Choice A creates a comma splice, Choice C creates a fused sentence, and Choice D introduces 'while' illogically and leaves the relationship contradictory.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "In 1968, electrical engineers unveiled the first portable electronic calculator small enough to fit comfortably inside a coat pocket. Early commercial models could perform only four basic arithmetic ______ addition, subtraction, multiplication, and division—yet they rapidly replaced bulky mechanical adding machines in accounting offices, engineering firms, and university laboratories.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "operations;",
      B: "operations,",
      C: "operations",
      D: "operations—",
    },
    correct_option: "D",
    explanation:
      "The interrupting list 'addition, subtraction, multiplication, and division' is closed by an em-dash before 'yet,' so it must also open with a matching em-dash after 'operations' (Choice D). Choices A, B, and C fail to pair with the closing em-dash.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Archaeologists excavating a Bronze Age settlement in southern Spain uncovered hundreds of perforated ceramic loom weights clustered beside stone foundations. Because spun textile fibers rarely survive for millennia in dry Mediterranean soils, such durable ______ offer researchers their clearest material evidence of how ancient households organized daily cloth production.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "artifacts",
      B: "artifacts,",
      C: "artifacts;",
      D: "artifacts:",
    },
    correct_option: "A",
    explanation:
      "No punctuation should separate a subject ('such durable artifacts') from its main verb ('offer'). Choices B, C, and D all improperly insert punctuation between the subject and predicate.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Unlike many migratory songbirds that navigate primarily by Earth's magnetic field, indigo buntings rely heavily on patterns in the night sky. Planetarium studies conducted in the 1960s demonstrated that young ______ learn to orient themselves around the stationary North Star before their first autumn flight.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "buntings,",
      B: "buntings;",
      C: "buntings:",
      D: "buntings",
    },
    correct_option: "D",
    explanation:
      "Within the noun clause 'that young buntings learn to orient themselves...', 'young buntings' is the subject and 'learn' is the verb. Inserting a comma, semicolon, or colon (Choices A, B, and C) improperly separates the subject from its verb.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "The Mojave desert tortoise spends nearly ninety-five percent of its life inside deep underground burrows to escape extreme summer surface temperatures. When rare winter rains finally soak the arid ______ emerges briefly to drink from shallow rock puddles and graze on newly sprouted annual wildflowers.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "soil, the tortoise",
      B: "soil; the tortoise",
      C: "soil the tortoise",
      D: "soil. The tortoise",
    },
    correct_option: "A",
    explanation:
      "The introductory clause 'When rare winter rains soak the arid soil' is a dependent clause requiring a comma before the main independent clause 'the tortoise emerges...'. Choices B and D leave the dependent clause as a sentence fragment, and Choice C omits the necessary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Urban planners in Curitiba, Brazil, transformed the rapidly growing city's public transit system during the 1970s without constructing expensive underground subways. Instead, municipal engineers established dedicated express bus ______ raised boarding platforms, and prepaid fare zones that dramatically shortened daily commute times across outlying neighborhoods.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "lanes;",
      B: "lanes,",
      C: "lanes:",
      D: "lanes",
    },
    correct_option: "B",
    explanation:
      "Commas are required to separate three or more items in a series ('dedicated express bus lanes, raised boarding platforms, and prepaid fare zones'). A semicolon (Choice A) is used only for complex series with internal commas, a colon (Choice C) cannot split a list, and Choice D omits the separating comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Japanese woodblock prints from the Edo period often depicted lively everyday scenes of theater districts, riverside teahouses, and scenic post-road highways. Although wealthy collectors initially dismissed these affordable, mass-produced ______ twentieth-century museum curators and modernist painters came to recognize them as masterworks of bold graphic composition.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "sheets;",
      B: "sheets.",
      C: "sheets,",
      D: "sheets",
    },
    correct_option: "C",
    explanation:
      "A comma is required after the introductory dependent clause ('Although wealthy collectors initially dismissed these colorful sheets') to separate it from the independent clause that follows. Choices A and B create sentence fragments, and Choice D creates a run-on boundary.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Astronomers studying Saturn's small moon Enceladus discovered towering geyser-like plumes of water vapor erupting from warm fractures near its south pole. Uncrewed space probes flying directly through the icy ______ detected complex organic molecules and dissolved mineral salts, suggesting that a liquid ocean lies beneath the moon's frozen crust.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "plumes,",
      B: "plumes;",
      C: "plumes:",
      D: "plumes",
    },
    correct_option: "D",
    explanation:
      "The participial phrase 'flying directly through the plumes' modifies the subject 'Space probes,' and no punctuation may separate the full subject noun phrase from its verb 'detected.' Choices A, B, and C all break the subject-verb boundary.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Agricultural scientist George Washington Carver encouraged Southern farmers to alternate exhaustive cotton plantings with nitrogen-fixing leguminous crops such as peanuts, cowpeas, and sweet potatoes. This systematic crop rotation strategy replenished depleted ______ it also gave rural farming families a wider variety of nutritious, marketable goods.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "soil;",
      B: "soil,",
      C: "soil",
      D: "soil, and also",
    },
    correct_option: "A",
    explanation:
      "The sentence contains two independent clauses ('This rotation strategy replenished depleted soil' and 'it also gave agricultural families...'). A semicolon (Choice A) properly joins them. Choice B creates a comma splice, Choice C creates a fused sentence, and Choice D is redundant ('and also' alongside 'also').",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "In traditional dry-stone walling across rural Britain, builders stack irregular fieldstones carefully by hand without using lime mortar or modern cement. The structural longevity of the boundary depends on a simple ______ heavier base stones anchor the foundation while smaller wedge stones lock the upper courses tightly into place.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "principle,",
      B: "principle:",
      C: "principle",
      D: "principle, that",
    },
    correct_option: "B",
    explanation:
      "A colon (Choice B) follows an independent clause ('The longevity of the structure depends on a simple principle') to introduce an explanation of that principle. Choice A creates a comma splice, Choice C creates a fused sentence, and Choice D misuses 'that' after a comma to introduce a full independent clause.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Deep beneath the Pacific ocean floor, volcanic hydrothermal vents continuously release superheated, mineral-laden water rich in dissolved sulfur and iron. Remarkably, entire food webs thrive around these dark ______ giant tube worms, blind shrimp, and specialized chemosynthetic bacteria convert toxic chemicals into cellular energy without any sunlight.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "chimneys,",
      B: "chimneys",
      C: "chimneys;",
      D: "chimneys, and where",
    },
    correct_option: "C",
    explanation:
      "Two independent clauses ('entire ecosystems thrive around these dark chimneys' and 'giant tube worms, blind shrimp, and specialized bacteria convert...') must be joined by a semicolon (Choice C) or a comma plus a coordinating conjunction. Choice A creates a comma splice, Choice B creates a fused sentence, and Choice D ('and where') creates an ungrammatical fragment without a parallel relative clause.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Before mechanical refrigeration became widespread in American cities in the late nineteenth century, New England merchants harvested massive blocks of clear lake ice each winter. Packed tightly in insulating pine sawdust inside wooden ______ those frozen blocks were shipped by sailing vessel as far south as the Caribbean and India.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "holds;",
      B: "holds.",
      C: "holds",
      D: "holds,",
    },
    correct_option: "D",
    explanation:
      "The introductory past-participial phrase ('Packed in insulating sawdust inside wooden holds') must be followed by a comma before the main clause ('those frozen blocks were shipped...'). Choices A and B turn the participial phrase into a fragment, and Choice C omits the needed comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Linguists studying whistled communication systems such as Silbo Gomero on the Canary Island of La Gomera have found that speakers can transmit complex messages across deep mountain ravines. Rather than inventing entirely new ______ fluent whistlers map the pitch contours of spoken Spanish onto clear, far-carrying tones.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "vocabularies,",
      B: "vocabularies;",
      C: "vocabularies",
      D: "vocabularies.",
    },
    correct_option: "A",
    explanation:
      "The introductory prepositional phrase ('Rather than inventing new vocabularies') requires a comma before the independent clause ('whistlers map...'). Choices B and D create fragments, and Choice C omits the boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "During her early career with the United States Forest Service, ecologist Nalini Nadkarni pioneered specialized rope-climbing techniques to study temperate and tropical rainforest canopies up close. Her fieldwork revealed that mossy mats growing high on tree branches store vital ______ they also shelter countless insects, spiders, and arboreal amphibians.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "nutrients,",
      B: "nutrients;",
      C: "nutrients",
      D: "nutrients, because",
    },
    correct_option: "B",
    explanation:
      "Two independent clauses ('mossy mats... store vital nutrients' and 'they also shelter...') cannot be joined with only a comma (Choice A) or no punctuation (Choice C). A semicolon (Choice B) correctly connects them, while Choice D illogically introduces a causal subordinator with 'also.'",
  },

  // =========================================================================
  // MEDIUM (20 Questions: 16-35) — Boundaries
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "In 1929, American astronomer Edwin Hubble demonstrated that distant galaxies are receding from Earth at speeds directly proportional to their distances. That landmark observation overturned the long-prevailing cosmological assumption of a static ______ instead, it provided compelling empirical evidence that the universe itself is steadily expanding.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "cosmos,",
      B: "cosmos",
      C: "cosmos;",
      D: "cosmos—",
    },
    correct_option: "C",
    explanation:
      "Because 'instead, it provided compelling evidence...' is an independent clause starting with a conjunctive adverb, it must be separated from the preceding independent clause with a semicolon or period. Choice A creates a comma splice, Choice B creates a fused sentence, and Choice D uses an unpaired em-dash.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Choreographer and anthropologist Katherine Dunham blended classical ballet technique with traditional folk dances she meticulously researched across Haiti, Jamaica, and Martinique. Her dance company's international tours introduced theater audiences to complex polyrhythmic ______ previously, mainstream American concert stages had largely ignored Afro-Caribbean movement traditions.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "styles,",
      B: "styles;",
      C: "styles",
      D: "styles, which",
    },
    correct_option: "B",
    explanation:
      "The word 'previously' begins a second independent clause ('previously, mainstream American concert stages had largely ignored...'). A semicolon (Choice B) is required to join the two independent clauses. Choice A creates a comma splice, Choice C creates a run-on, and Choice D leaves 'which' without an antecedent verb or logical link to 'previously.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Microscopic tardigrades can survive near-boiling temperatures, crushing deep-sea pressures, high doses of radiation, and decades of complete dehydration. When surrounding water disappears from their mossy habitat, the animals curl into a desiccated state called a ______ they replace cellular water with protective sugars that stabilize fragile membranes and proteins.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "tun,",
      B: "tun",
      C: "tun;",
      D: "tun, and while",
    },
    correct_option: "C",
    explanation:
      "Two complete independent clauses appear around the blank ('the animals curl into a desiccated state called a tun' and 'they replace cellular water...'). Only Choice C's semicolon properly joins them; Choice A creates a comma splice, Choice B creates a fused sentence, and Choice D ('and while') leaves the second clause dependent and uncoordinated.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Restoring historic cathedral stained-glass windows requires artistic patience as well as analytical chemical precision. Museum conservators often avoid harsh commercial solvents because those abrasive liquids can etch delicate lead ______ instead, trained specialists gently lift away centuries of grime and soot using distilled water and rolled cotton swabs.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "cames;",
      B: "cames,",
      C: "cames",
      D: "cames:",
    },
    correct_option: "A",
    explanation:
      "The conjunctive adverb 'instead' introduces a second independent clause ('instead, specialists gently lift away...'). A semicolon (Choice A) correctly separates the two independent clauses. Choice B produces a comma splice, Choice C produces a run-on, and Choice D misuses a colon where the second clause contrasts with rather than defines or explains the first.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "The dragline silk spun by the golden orb-weaver spider possesses an extraordinary combination of high tensile strength and elastic stretch, outperforming many synthetic polymers by weight. Materials scientists studying its molecular protein structure hope to synthesize lightweight ______ surgical sutures, impact-resistant vests, and biodegradable fishing lines.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "fibers for:",
      B: "fibers for",
      C: "fibers: for",
      D: "fibers; for",
    },
    correct_option: "B",
    explanation:
      "No punctuation should follow a preposition ('for') or precede a direct list of prepositional objects when the preceding text is not an independent clause ('hope to synthesize lightweight fibers for'). Choices A, C, and D all violate the rule that a colon or semicolon cannot interrupt a verb-preposition-object structure.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Although medieval European maps are often dismissed as purely symbolic, the portolan charts produced by Italian and Catalan navigators in the fourteenth century were remarkably accurate. Drawn on calfskin parchment with intersecting compass ______ these maritime guides traced Mediterranean coastlines with precision that still impresses cartographers.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "lines;",
      B: "lines.",
      C: "lines",
      D: "lines,",
    },
    correct_option: "D",
    explanation:
      "The opening phrase ('Drawn on calfskin parchment with intersecting compass lines') is a past-participial modifier describing 'these maritime guides' and must be set off with a comma (Choice D). Choices A and B create sentence fragments, and Choice C omits the required boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Geologists analyzing sediment cores from Lake Turkana in East Africa found abrupt shifts in fossilized pollen grains dating back five thousand years. These changes point to a rapid transition from lush wetlands to arid ______ a shift that likely reshaped how early pastoralists grazed their herds.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "grasslands;",
      B: "grasslands,",
      C: "grasslands.",
      D: "grasslands",
    },
    correct_option: "B",
    explanation:
      "The phrase 'a shift that likely reshaped how early pastoralists grazed their herds' is a nonessential noun phrase (appositive) summarizing the transition, not an independent clause. It must be attached to the main clause with a comma (Choice B). Choices A and C leave it as a fragment, and Choice D omits the necessary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "During the 1940s, experimental physicist Chien-Shiung Wu joined the Manhattan Project to develop and refine sensitive radiation detectors. Later at Columbia University, her intricate beta-decay experiments shattered a long-standing foundational rule of particle ______ parity conservation, the assumption that subatomic nature behaves identically in mirror-image configurations.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "physics.",
      B: "physics;",
      C: "physics:",
      D: "physics",
    },
    correct_option: "C",
    explanation:
      "A colon (Choice C) follows an independent clause ('her intricate beta-decay experiments shattered a long-standing rule of particle physics') to introduce a clarifying appositive phrase ('parity conservation, the assumption...'). Choices A and B turn that noun phrase into a sentence fragment, and Choice D omits the necessary introductory punctuation.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Wild sea otters lack the thick layer of insulating blubber that protects seals and whales from frigid Pacific waters. To stay warm, an otter relies on the densest fur of any mammal—up to one million hairs per square ______ and an unusually high metabolic rate.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "inch,",
      B: "inch;",
      C: "inch—",
      D: "inch",
    },
    correct_option: "C",
    explanation:
      "The parenthetical detail 'up to one million hairs per square inch' opens with an em-dash after 'mammal,' so it must close with a matching em-dash (Choice C). Mixing an opening em-dash with a comma (Choice A), a semicolon (Choice B), or no punctuation (Choice D) leaves the parenthetical element unclosed.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "While excavating a silted Roman-era shipyard in Pisa, maritime researchers recovered remarkably intact wooden merchant hulls buried deep in waterlogged clay. Because oxygen-poor mud prevented fungal decay, the ancient oak timbers preserved rare carpenter ______ chisel marks, iron nail holes, and painted waterline numerals.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "details:",
      B: "details;",
      C: "details",
      D: "details such as:",
    },
    correct_option: "A",
    explanation:
      "A colon (Choice A) correctly follows an independent clause ('the timbers preserved ancient carpenter details') to introduce a list of examples. Choice B misuses a semicolon before a noun-phrase list, Choice C lacks necessary punctuation before the appositive list, and Choice D improperly places a colon after 'such as.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "The greater honeyguide, a small sub-Saharan African bird related to woodpeckers, actively leads human honey hunters toward wild bees' nests through distinctive chattering calls. Once the hollow tree nest is opened with smoke and the honey is ______ the bird feasts on the leftover beeswax and larvae.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "collected;",
      B: "collected,",
      C: "collected",
      D: "collected.",
    },
    correct_option: "B",
    explanation:
      "The clause 'Once the nest is opened and the honey is collected' is an introductory dependent clause that must be separated from the main independent clause ('the bird feasts...') with a comma (Choice B). Choices A and D produce fragments, and Choice C omits the boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "In the high Peruvian Andes, Indigenous farmers have cultivated thousands of distinct potato varieties adapted to frost, drought, and thin mountain soils. Maintaining this agricultural genetic diversity requires careful seasonal ______ tubers from each harvest must be sorted by altitude tolerance and stored in cool, ventilated stone huts.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "planning,",
      B: "planning",
      C: "planning:",
      D: "planning, so that",
    },
    correct_option: "C",
    explanation:
      "A colon (Choice C) follows an independent clause ('Maintaining this genetic diversity requires careful seasonal planning') to introduce an explanation of what that planning entails. Choice A creates a comma splice, Choice B creates a fused sentence, and Choice D changes the meaning into an awkward purpose clause ('so that tubers... must be sorted').",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Composer Florence Price drew on spirituals, West African rhythms, and European Romantic orchestration to craft a distinctly American symphonic voice. When the Chicago Symphony Orchestra premiered her Symphony in E Minor in ______ became the first Black woman to have a symphony performed by a major American orchestra.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "1933, she",
      B: "1933; she",
      C: "1933 she",
      D: "1933. She",
    },
    correct_option: "A",
    explanation:
      "The introductory adverbial clause ('When the Chicago Symphony Orchestra premiered her Symphony in E Minor in 1933') is dependent and must be linked by a comma to the main clause ('she became...'). Choices B and D leave the dependent clause as a fragment, and Choice C omits the comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Unlike conventional Portland concrete, which cracks easily under tensile strain, ancient Roman maritime concrete actually grows stronger over centuries of constant seawater exposure. Reactive volcanic ash mixed into the ancient ______ reacts chemically with saltwater to form interlocking mineral crystals that seal microscopic fractures before water can corrode the harbor structure.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "mortar,",
      B: "mortar;",
      C: "mortar:",
      D: "mortar",
    },
    correct_option: "D",
    explanation:
      "The subject of the sentence is the noun phrase 'Volcanic ash mixed into the ancient mortar,' and its verb is 'reacts.' Punctuation must not separate a subject from its predicate, making Choice D correct and Choices A, B, and C incorrect.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Experimental solar sails propel lightweight interplanetary spacecraft without burning chemical fuel by reflecting steady streams of photons emitted from the Sun. Although individual light particles exert an almost imperceptible ______ continuous solar radiation pressure over months of deep-space travel accelerates ultra-thin probes to remarkable cruising speeds.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "push;",
      B: "push,",
      C: "push",
      D: "push:",
    },
    correct_option: "B",
    explanation:
      "The introductory clause starting with 'Although' is dependent and requires a comma (Choice B) before the main independent clause ('continuous pressure... accelerates...'). Choices A and D produce fragments, and Choice C omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "In nineteenth-century New England, busy coastal shipping towns relied on dedicated lighthouse keepers to trim lamp wicks, polish brass reflectors, and wind heavy clockwork weights every few hours. Many of those solitary ______ Ida Lewis of Rhode Island among them—saved dozens of stranded sailors from treacherous winter shipwrecks.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "keepers,",
      B: "keepers:",
      C: "keepers—",
      D: "keepers",
    },
    correct_option: "C",
    explanation:
      "The interrupting phrase 'Ida Lewis of Rhode Island among them' ends with an em-dash before 'saved,' so it must open with a matching em-dash after 'keepers' (Choice C). Choices A, B, and D fail to match the closing em-dash.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Before synthetic dyes arrived in the 1850s, textile workshops in Oaxaca produced brilliant scarlet hues using cochineal insects harvested from prickly pear cacti. Crushed and dried by the ______ the tiny insects yielded carminic acid, a pigment so prized that European merchants traded it alongside silver.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "thousand,",
      B: "thousand;",
      C: "thousand",
      D: "thousand.",
    },
    correct_option: "A",
    explanation:
      "'Crushed and dried by the thousand' is a participial phrase modifying 'the tiny insects' and must be separated from the main clause by a comma (Choice A). Choices B and D create fragments, and Choice C omits the necessary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Acoustic engineers designing symphonic concert halls must carefully balance reverberation time so orchestral notes blend warmly without muddying rapid musical passages. Adjustable wool fabric banners hidden behind wooden wall panels allow stage technicians to fine-tune that acoustic ______ lowering the fabric absorbs excess echoes during amplified lectures.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "balance,",
      B: "balance",
      C: "balance;",
      D: "balance, and which",
    },
    correct_option: "C",
    explanation:
      "Two independent clauses ('Adjustable fabric banners... allow stage technicians to fine-tune that balance' and 'lowering the fabric absorbs excess echoes...') can be joined with a semicolon (Choice C). Choice A creates a comma splice, Choice B creates a fused sentence, and Choice D is ungrammatical ('and which' without a parallel 'which' clause).",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Satellite tracking has shown that bar-tailed godwits fly nonstop from Alaska to New Zealand across the open Pacific Ocean, covering more than eleven thousand kilometers in nine days. During this marathon ______ the birds shrink their digestive organs to conserve weight and rely entirely on stored fat.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "journey;",
      B: "journey.",
      C: "journey",
      D: "journey,",
    },
    correct_option: "D",
    explanation:
      "An introductory prepositional phrase of four or more words ('During this marathon journey') is set off from the main clause by a comma (Choice D). Choices A and B turn the prepositional phrase into a fragment, and Choice C leaves out the boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Early photographers experimenting with daguerreotypes struggled to capture moving city crowds because exposure times lasted several minutes. Pedestrians strolling along busy boulevards vanished from the silvered copper ______ however, a man standing still to have his boots shined appeared clearly in Louis Daguerre's famous 1838 street scene.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "plates;",
      B: "plates,",
      C: "plates",
      D: "plates:",
    },
    correct_option: "A",
    explanation:
      "The conjunctive adverb 'however' introduces an independent clause ('a man standing still... appeared clearly...'). A semicolon (Choice A) is required before 'however' to join the two independent clauses. Choice B creates a comma splice, Choice C creates a run-on, and Choice D misuses a colon before a contrasting clause.",
  },

  // =========================================================================
  // HARD (15 Questions: 36-50) — Boundaries
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "In 1977, marine geologists aboard the submersible Alvin expected to find barren basalt along the Galápagos Rift. What they observed instead transformed oceanography: clusters of towering tube worms, pale crabs, and sulfur-oxidizing microbes flourishing around superheated mineral ______ organisms sustained entirely by chemosynthesis rather than solar energy.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "vents;",
      B: "vents,",
      C: "vents.",
      D: "vents",
    },
    correct_option: "B",
    explanation:
      "The concluding phrase 'organisms sustained entirely by chemosynthesis rather than solar energy' is a nonessential appositive summarizing 'clusters of towering tube worms, pale crabs, and sulfur-oxidizing microbes,' not an independent clause. It must be joined with a comma (Choice B). Choices A and C produce fragments, and Choice D omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "For decades, paleobotanists debated whether flowering plants first evolved in arid continental uplands or shaded tropical forest understories. Recent micro-CT analyses of Early Cretaceous fossilized seeds—including microscopic specimens preserved in Portuguese lignite ______ indicate that the earliest angiosperms were small, fast-growing herbs adapted to disturbed stream banks.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "beds,",
      B: "beds;",
      C: "beds",
      D: "beds—",
    },
    correct_option: "D",
    explanation:
      "The parenthetical phrase 'including microscopic specimens preserved in Portuguese lignite beds' begins with an em-dash after 'seeds' and interrupts the subject-verb sequence ('Recent analyses... indicate'). It must close with a matching em-dash (Choice D). Choices A, B, and C fail to close the em-dash pair properly.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Although glass sponges build intricate silica skeletons that resemble delicate lace, their rigid frameworks withstand crushing abyssal currents hundreds of meters below the sea surface. Engineering tests reveal that the diagonal lattice struts distribute mechanical stress evenly across the ______ consequently, the hollow cylinders resist buckling far better than solid rods of equal mass.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "skeleton,",
      B: "skeleton;",
      C: "skeleton",
      D: "skeleton—",
    },
    correct_option: "B",
    explanation:
      "Because 'consequently, the hollow cylinders resist buckling...' is an independent clause starting with a conjunctive adverb, it must be separated from the preceding independent clause ('Engineering tests reveal...') by a semicolon (Choice B). Choice A creates a comma splice, Choice C creates a run-on, and Choice D misuses an unpaired em-dash.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "When ceramicist Maria Martinez and her husband Julian revived black-on-black pottery in San Ildefonso Pueblo during the 1910s, they experimented carefully with firing temperatures and oxygen flow. Smothering the kiln fire with powdered ______ they discovered that trapped carbon turned burnished iron-oxide slip a lustrous metallic black.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "manure,",
      B: "manure;",
      C: "manure:",
      D: "manure",
    },
    correct_option: "A",
    explanation:
      "'Smothering the kiln fire with powdered manure' is an introductory present-participial phrase modifying 'they' and requires a comma (Choice A) before the independent clause 'they discovered...'. Choices B and C create fragments, and Choice D omits the mandatory comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Neuroscientists long assumed that adult mammalian brains could not generate new neurons after early development. In the 1990s, however, researcher Elizabeth Gould demonstrated that stress and enriched environments alter cell growth in the primate ______ a finding that forced textbooks to revise decades of neurological orthodoxy.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "hippocampus;",
      B: "hippocampus.",
      C: "hippocampus,",
      D: "hippocampus",
    },
    correct_option: "C",
    explanation:
      "The concluding noun phrase 'a finding that forced textbooks to revise decades of neurological orthodoxy' is a summative appositive modifying the preceding clause, not an independent clause. A comma (Choice C) is required. Choices A and B create fragments, and Choice D omits the separating comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "In the 1960s, computer pioneer Margaret Hamilton led the team developing onboard flight software for the Apollo lunar missions. Recognizing that astronauts might accidentally trigger prelaunch programs mid-flight, her engineers built strict priority-display ______ automated routines that could interrupt nonessential calculations to preserve landing guidance.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "overrides;",
      B: "overrides.",
      C: "overrides",
      D: "overrides,",
    },
    correct_option: "D",
    explanation:
      "The noun phrase 'automated routines that could interrupt nonessential calculations to preserve landing guidance' acts as a nonessential appositive defining 'priority-display overrides.' It must be attached to the independent clause with a comma (Choice D). Choices A and B create fragments, and Choice C omits the boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "The ancient Nabataean desert city of Petra thrived in Jordan's arid sandstone canyons not by fortunate chance but through sophisticated hydraulic engineering. Terraced stone dams, sealed ceramic pipelines, and rock-cut cisterns captured seasonal flash ______ channeling brief winter runoff into shaded reservoirs that supplied gardens and bathhouses through rainless summers.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "floods,",
      B: "floods;",
      C: "floods.",
      D: "floods",
    },
    correct_option: "A",
    explanation:
      "'channeling winter runoff into shaded reservoirs...' is a trailing participial phrase describing how the dams, pipelines, and cisterns functioned, so it must be separated from the independent clause with a comma (Choice A). Choices B and C create fragments, and Choice D omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "While studying tree rings in old-growth bristlecone pines across California's White Mountains, dendrochronologists noticed an unusual pattern in high-elevation samples. Trees rooted above three thousand meters had grown wider rings during the twentieth century than in any previous millennium on ______ warmer temperatures had lengthened their brief alpine growing season.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "record,",
      B: "record;",
      C: "record",
      D: "record, because of",
    },
    correct_option: "B",
    explanation:
      "Two independent clauses ('Trees rooted above three thousand meters had grown wider rings...' and 'warmer temperatures had lengthened their brief alpine growing season') must be joined by a semicolon (Choice B) or period. Choice A creates a comma splice, Choice C creates a fused sentence, and Choice D ('because of') must be followed by a noun phrase, not a full clause.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Eighteenth-century astronomer Caroline Herschel initially assisted her brother William by grinding telescope mirrors and copying star catalogs by hand. Soon, however, she began conducting independent night-sky sweeps with a custom reflector, discovering eight comets and earning a formal royal ______ the first woman in Britain to receive a salary for scientific work.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "stipend;",
      B: "stipend.",
      C: "stipend,",
      D: "stipend",
    },
    correct_option: "C",
    explanation:
      "The concluding phrase 'the first woman in Britain to receive a salary for scientific work' is a nonessential appositive referring back to the subject 'she,' so it must be separated from the main clause by a comma (Choice C). Choices A and B create fragments, and Choice D omits the comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Traditional Japanese temple joinery enables multi-tiered wooden pagodas to endure severe earthquakes without relying on rigid metal nails, screws, or steel bolts. Master carpenters carve interlocking mortise-and-tenon joints that flex slightly under sudden lateral ______ absorbing destructive seismic shockwaves that would snap conventional nailed timber frames.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "loads;",
      B: "loads.",
      C: "loads",
      D: "loads,",
    },
    correct_option: "D",
    explanation:
      "'absorbing seismic shockwaves that would snap rigid nailed frames' is a nonessential participial phrase describing the effect of the flexing joints; it must be preceded by a comma (Choice D). Choices A and B create fragments, and Choice C omits the comma needed to set off the trailing participial modifier.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "To map ancient trade networks across the Indian Ocean, archaeologists analyze trace chemical signatures in excavated glass beads. Cobalt and lead isotopes preserved inside tiny ornaments found in East African ports match workshops in southern ______ confirming that maritime merchants exchanged manufactured glass alongside spices and ivory.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "India,",
      B: "India;",
      C: "India.",
      D: "India",
    },
    correct_option: "A",
    explanation:
      "The trailing participial clause 'confirming that maritime merchants exchanged...' modifies the preceding independent clause and must be attached with a comma (Choice A). Choices B and C produce sentence fragments, and Choice D omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Although prairie dogs live in sprawling underground colonies that can span hundreds of acres, their alarm calls are far from generic warnings. Field recordings analyzed by behavioral ecologist Con Slobodchikoff show that distinct chirps encode specific predator traits—size, color, and speed of ______ enabling listeners to choose the safest escape response.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "approach,",
      B: "approach;",
      C: "approach—",
      D: "approach",
    },
    correct_option: "C",
    explanation:
      "The list 'size, color, and speed of approach' is introduced as an interrupting parenthetical by an em-dash after 'traits,' so it must be closed by a matching em-dash (Choice C) before the participial phrase 'enabling listeners...'. Choices A, B, and D fail to close the paired em-dash construction.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Early twentieth-century physicist Lise Meitner spent decades investigating radioactive decay alongside chemist Otto Hahn in Berlin. Even after political persecution forced her to flee to Sweden in 1938, she collaborated with Hahn by mail and correctly deduced the physics behind nuclear ______ when heavy uranium nuclei absorb neutrons, they split into lighter elements and release immense energy.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "fission,",
      B: "fission:",
      C: "fission",
      D: "fission, that",
    },
    correct_option: "B",
    explanation:
      "A colon (Choice B) is used after a complete independent clause ('she collaborated with Hahn by mail and correctly deduced the physics behind nuclear fission') to introduce a complete clause explaining what nuclear fission is. Choice A creates a comma splice, Choice C creates a run-on, and Choice D ('that') introduces an ungrammatical construction after the noun 'fission' followed by 'when...'.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Unlike modern violins, which use high-tension steel strings and lengthened necks to project across massive concert halls, Baroque violins were strung with sheep gut and played with lighter, curved bows. Those structural differences give period instruments a softer, more transparent ______ yet many contemporary soloists prefer that intimacy when performing seventeenth-century chamber music.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "tone,",
      B: "tone;",
      C: "tone",
      D: "tone—",
    },
    correct_option: "A",
    explanation:
      "Two independent clauses joined by the coordinating conjunction 'yet' require a comma before the conjunction (Choice A). Choice B misuses a semicolon before a coordinating conjunction joining two simple clauses, Choice C omits the mandatory comma before 'yet,' and Choice D uses an unpaired em-dash.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Architect Hassan Fathy championed earth-brick construction in mid-century Egypt as an affordable, climate-responsive alternative to imported reinforced concrete. Working alongside Nubian master masons in the village of New Gourna, he revived vaulted mud-brick domes that kept interior courtyards cool without mechanical ______ structures whose passive airflow principles still inspire sustainable housing designers today.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "cooling;",
      B: "cooling.",
      C: "cooling",
      D: "cooling,",
    },
    correct_option: "D",
    explanation:
      "The concluding noun phrase 'structures whose passive airflow principles still inspire sustainable housing designers today' is a nonessential appositive referring back to 'vaulted mud-brick domes' and must be preceded by a comma (Choice D). Choices A and B create fragments, and Choice C omits the comma.",
  },
];
