import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // =========================================================================
  // BOUNDARIES — EASY (12 Questions: 1-12)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "During the 1920s, Harlem Renaissance painter Aaron Douglas developed a distinctive geometric, silhouette-based style inspired by West African sculpture and European modernist design. Although his celebrated murals adorned public libraries and university ______ also illustrated dozens of books, anthologies, and magazines for prominent Black writers.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "walls; he",
      B: "walls, he",
      C: "walls he",
      D: "walls. He",
    },
    correct_option: "B",
    explanation:
      "The introductory clause ('Although his murals adorned public libraries and university walls') is a dependent clause that must be separated from the following independent clause ('he also illustrated...') by a comma (Choice B). Choices A and D leave the dependent clause as a sentence fragment, and Choice C omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Sea grasses grow completely submerged in shallow coastal bays, anchoring themselves in sandy sediment with networks of horizontal stems. Unlike marine algae, which absorb nutrients directly through their blades, sea grasses possess true roots and produce tiny underwater ______ because insects cannot reach them, ocean currents carry their pollen from plant to plant.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "flowers,",
      B: "flowers",
      C: "flowers;",
      D: "flowers, while",
    },
    correct_option: "C",
    explanation:
      "Two complete independent clauses appear on either side of the blank ('sea grasses possess true roots and produce tiny underwater flowers' and 'because insects cannot reach them, ocean currents carry their pollen...'). A semicolon (Choice C) properly joins them. Choice A creates a comma splice, Choice B creates a fused sentence, and Choice D creates an ungrammatical double subordinator ('while because').",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "In medieval Islamic astronomy, brass astrolabes served as portable analog computers for measuring the altitude of stars above the horizon. By rotating a perforated star map called a rete over engraved latitude ______ scholars could determine the local time, predict sunrise, and orient themselves during desert travel.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "plates;",
      B: "plates",
      C: "plates.",
      D: "plates,",
    },
    correct_option: "D",
    explanation:
      "The introductory prepositional phrase ('By rotating a perforated star map called a rete over engraved latitude plates') must be followed by a comma (Choice D) before the main independent clause ('scholars could determine...'). Choices A and C create sentence fragments, and Choice B omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "The African baobab tree can live for more than two thousand years in savannas with prolonged dry seasons. Its massive, bottle-shaped trunk acts as a living reservoir during brief monsoon ______ fibrous wood inside the bark absorbs thousands of liters of water for slow use later.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "rains,",
      B: "rains",
      C: "rains, that",
      D: "rains:",
    },
    correct_option: "D",
    explanation:
      "A colon (Choice D) correctly follows an independent clause ('Its massive, bottle-shaped trunk acts as a living reservoir during brief monsoon rains') to introduce a specific explanation of how the trunk stores water. Choice A creates a comma splice, Choice B creates a fused sentence, and Choice C misuses 'that' after a comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Before synthetic rubber became widely available in the mid-twentieth century, manufacturers relied on sap harvested from wild tropical trees. Chemical engineers working in laboratories during World War II eventually created durable synthetic ______ allowing factories to produce tires, hoses, and electrical insulation without overseas latex shipments.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "elastomers;",
      B: "elastomers.",
      C: "elastomers",
      D: "elastomers,",
    },
    correct_option: "D",
    explanation:
      "The trailing participial phrase ('allowing factories to produce tires, hoses, and electrical insulation without overseas latex shipments') modifies the preceding independent clause and must be separated from it by a comma (Choice D). Choices A and B turn the participial phrase into a fragment, and Choice C omits the separating comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Marine acoustic researchers studying humpback whales in the North Pacific noticed that regional populations share elaborate songs that gradually evolve over several winters. When a few whales from western breeding grounds swim eastward into a neighboring ______ local males quickly learn and adopt the newcomers' melodic phrases.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "region;",
      B: "region.",
      C: "region",
      D: "region,",
    },
    correct_option: "D",
    explanation:
      "The opening clause ('When a few whales from western breeding grounds swim eastward into a neighboring region') is dependent and must be followed by a comma (Choice D) before the main independent clause ('local males quickly learn and adopt...'). Choices A and B create fragments, and Choice C omits the boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "To prevent severe soil erosion on steep Himalayan mountain slopes, rural farming communities have maintained stone-walled agricultural terraces for centuries. Each flat step slows rainwater runoff after heavy seasonal ______ this steady infiltration keeps hillside fields productive without washing fertile topsoil into valley rivers.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "storms,",
      B: "storms;",
      C: "storms",
      D: "storms, which",
    },
    correct_option: "B",
    explanation:
      "Two independent clauses ('Each flat step slows rainwater runoff after heavy storms' and 'this steady infiltration keeps hillside fields productive...') cannot be linked by a comma alone (Choice A) or no punctuation (Choice C). A semicolon (Choice B) properly joins them, while Choice D ('which') creates a double-subject error alongside 'this steady infiltration.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Unlike modern paper made primarily from wood pulp, medieval European parchment was prepared by soaking, scraping, and stretching animal hides under wooden frames. Because the resulting collagen sheets resisted tearing and ink ______ illuminated manuscripts copied a thousand years ago often remain supple and legible today.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "bleeding;",
      B: "bleeding.",
      C: "bleeding",
      D: "bleeding,",
    },
    correct_option: "D",
    explanation:
      "The introductory dependent clause ('Because the resulting collagen sheets resisted tearing and ink bleeding') requires a comma (Choice D) before the main clause ('illuminated manuscripts... remain supple and legible today'). Choices A and B produce sentence fragments, and Choice C omits the comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "In 1911, Norwegian explorer Roald Amundsen reached the geographic South Pole ahead of a rival British expedition. Rather than relying on heavy motorized sledges that failed in extreme cold, Amundsen's team traveled with Greenland sled ______ carefully paced daily distances, and cached supply depots along their route.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "dogs,",
      B: "dogs;",
      C: "dogs:",
      D: "dogs",
    },
    correct_option: "A",
    explanation:
      "Commas are needed to separate three items in a series ('Greenland sled dogs, carefully paced daily distances, and cached supply depots'). Choice B misuses a semicolon in a simple series without internal commas, Choice C improperly places a colon inside a prepositional list, and Choice D omits the separating comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "Meteorologists carefully distinguish between ordinary radiation valley fog and coastal advection fog, which forms when warm, humid air glides over a cold ocean current. Along California's northern coast, brisk summer sea breezes regularly carry dense advection ______ inland, blanketing coastal redwood groves in nourishing daily moisture.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "fog,",
      B: "fog;",
      C: "fog:",
      D: "fog",
    },
    correct_option: "D",
    explanation:
      "No punctuation should separate the direct object ('dense advection fog') from its directional adverb ('inland'). Choices A, B, and C all insert unnecessary punctuation into the middle of the clause.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "For nearly fifty years, Japanese American ceramicist Toshiko Takaezu blurred the traditional boundary between functional pottery and abstract sculpture. Her signature 'closed forms'—tall stoneware vessels sealed at the top except for a tiny pinhole opening—hide small clay ______ inside, turning each piece into a quiet rattle when lifted.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "beads,",
      B: "beads",
      C: "beads;",
      D: "beads:",
    },
    correct_option: "B",
    explanation:
      "The noun phrase 'small clay beads' is the direct object of 'hide' and is followed immediately by the spatial adverb 'inside.' No punctuation should interrupt the phrase 'small clay beads inside' (Choice B). Choices A, C, and D disrupt the clause.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "easy",
    passage:
      "In the Sonoran Desert, the saguaro cactus grows slowly during its first decade, often remaining only a few centimeters tall beneath the shade of desert shrubs. Once the young plant's roots reach deeper moisture and its woody ribs ______ it can tower more than twelve meters above the desert floor.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "strengthen;",
      B: "strengthen.",
      C: "strengthen,",
      D: "strengthen",
    },
    correct_option: "C",
    explanation:
      "The clause starting with 'Once' is an introductory dependent clause and requires a comma (Choice C) before the main independent clause ('it can tower...'). Choices A and B turn the dependent clause into a fragment, and Choice D omits the boundary comma.",
  },

  // =========================================================================
  // BOUNDARIES — MEDIUM (16 Questions: 13-28)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "In 1843, mathematician Ada Lovelace published extensive analytical notes on Charles Babbage's proposed Analytical Engine, an intricate mechanical general-purpose computer that was never actually built. Her commentary contained an explicit algorithm for calculating Bernoulli ______ consequently, computer historians widely credit Lovelace with writing the first computer program.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "numbers;",
      B: "numbers,",
      C: "numbers",
      D: "numbers:",
    },
    correct_option: "A",
    explanation:
      "The conjunctive adverb 'consequently' introduces a second independent clause ('historians widely credit Lovelace...'). A semicolon (Choice A) is required to join the two independent clauses. Choice B creates a comma splice, Choice C creates a fused sentence, and Choice D misuses a colon before a result clause introduced by a conjunctive adverb.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "To study how ancient glaciers carved Yosemite Valley, nineteenth-century naturalist John Muir traced polished granite striations high along canyon walls. Unlike prominent geologists of his era who claimed the valley formed through a sudden cataclysmic ______ argued that slow-moving ice had sculpted the cliffs over millennia.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "collapse, Muir",
      B: "collapse; Muir",
      C: "collapse Muir",
      D: "collapse. Muir",
    },
    correct_option: "A",
    explanation:
      "The long introductory phrase ('Unlike prominent geologists of his era who claimed the valley formed through a sudden cataclysmic collapse') is a prepositional modifier that must be separated from the main subject ('Muir') by a comma (Choice A). Choices B and D turn that phrase into a fragment, and Choice C omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Unlike honeybees, which live in perennial hives and produce abundant surplus honey, most native North American bees are solitary nesters. A female mason bee, for example, lays each egg inside a hollow reed packed with ______ before sealing the chamber with a neat plug of wet mud.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "pollen,",
      B: "pollen;",
      C: "pollen:",
      D: "pollen",
    },
    correct_option: "D",
    explanation:
      "The subordinate time clause 'before sealing the chamber with a neat plug of wet mud' directly follows the noun it modifies in the predicate ('packed with pollen') and is essential to the sequence; no comma, semicolon, or colon should precede it here (Choice D). Choices A, B, and C insert improper boundary punctuation.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "For centuries, European glassmakers guarded the secrets of Venetian cristallo—a remarkably clear soda-lime glass developed on the island of Murano—as closely as state military plans. Guild regulations even forbade master artisans from leaving the ______ those who defied the ban risked severe fines or imprisonment.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "republic,",
      B: "republic",
      C: "republic;",
      D: "republic, and while",
    },
    correct_option: "C",
    explanation:
      "Two independent clauses ('Guild regulations even forbade master artisans from leaving the republic' and 'those who defied the ban risked severe fines or imprisonment') are properly joined by a semicolon (Choice C). Choice A creates a comma splice, Choice B creates a fused sentence, and Choice D ('and while') leaves the second clause incomplete.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Astronomer Vera Rubin transformed modern cosmology by measuring how rapidly stars orbit the outer edges of spiral galaxies. According to standard gravitational theory, distant stars should travel much more slowly than those near a galaxy's bright ______ however, Rubin's spectrographic measurements revealed flat rotation curves that pointed toward unseen dark matter.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "core,",
      B: "core;",
      C: "core",
      D: "core:",
    },
    correct_option: "B",
    explanation:
      "Because 'however' introduces a contrasting independent clause ('Rubin's spectrographic measurements revealed...'), a semicolon (Choice B) must separate it from the first independent clause. Choice A creates a comma splice, Choice C creates a run-on sentence, and Choice D misuses a colon before a contrasting conjunctive adverb.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "While rehabilitating injured sea turtles at coastal marine rescue centers, veterinarians often encounter abnormally buoyant shells caused by trapped gas inside the body cavity. To help a recovering turtle dive naturally until its injured tissues ______ technicians attach carefully calibrated lead weights along the center of the carapace.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "heal;",
      B: "heal.",
      C: "heal",
      D: "heal,",
    },
    correct_option: "D",
    explanation:
      "The infinitive and adverbial clause ('To help a turtle dive naturally until its tissues heal') serves as an introductory modifier and must be separated from the main clause ('technicians attach...') with a comma (Choice D). Choices A and B create fragments, and Choice C omits the boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "When architect Maya Lin submitted her design for the Vietnam Veterans Memorial in 1981, she was an undergraduate student at Yale University. Her proposal called for two polished black granite walls—inscribed chronologically with more than fifty-eight thousand ______ that gradually sink into a quiet grassy slope.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "names—",
      B: "names,",
      C: "names;",
      D: "names",
    },
    correct_option: "A",
    explanation:
      "The interrupting participial phrase 'inscribed chronologically with more than fifty-eight thousand names' opens with an em-dash after 'walls' and must close with a matching em-dash (Choice A) before the relative clause 'that gradually sink...'. Choices B, C, and D fail to close the paired em-dash construction.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "During the 1930s, documentary photographer Dorothea Lange traveled extensively across rural California capturing stark images of migrant agricultural families displaced by the Dust Bowl. Her compassionate portraits—including the iconic photograph known as Migrant ______ helped persuade skeptical federal officials to expand emergency food and housing programs.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "Mother,",
      B: "Mother:",
      C: "Mother—",
      D: "Mother",
    },
    correct_option: "C",
    explanation:
      "The nonessential parenthetical phrase 'including the iconic image known as Migrant Mother' is set off by an opening em-dash after 'portraits' and therefore requires a closing em-dash (Choice C) before the verb 'helped.' Choices A, B, and D leave the em-dash unpaired.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Deep-sea anglerfish inhabit pitch-black ocean waters more than a thousand meters below the surface, where food is scarce. To attract prey in total darkness, female anglerfish dangle a fleshy filament tipped with glowing ______ a symbiotic partnership in which microbes receive nutrients while lighting the fish's lure.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "bacteria;",
      B: "bacteria,",
      C: "bacteria.",
      D: "bacteria",
    },
    correct_option: "B",
    explanation:
      "The concluding phrase 'a symbiotic partnership in which microbes receive nutrients while lighting the fish's lure' is a nonessential appositive summarizing the luminous arrangement, not a standalone sentence. It must be joined to the independent clause with a comma (Choice B). Choices A and C create fragments, and Choice D omits the separating comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "In traditional Japanese papermaking, artisans beat the inner bark of kozo mulberry branches into long, interlocking cellulose fibers. Unlike short-fibered wood-pulp sheets that yellow and crumble within decades, handmade washi resists tearing and retains its strength for ______ museum conservators frequently use thin strips of it to repair fragile historic documents.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "centuries;",
      B: "centuries,",
      C: "centuries",
      D: "centuries, so that",
    },
    correct_option: "A",
    explanation:
      "Two complete independent clauses ('handmade washi resists tearing and retains its strength for centuries' and 'museum conservators frequently use thin strips of it...') are properly joined by a semicolon (Choice A). Choice B produces a comma splice, Choice C produces a fused sentence, and Choice D ('so that') illogically expresses purpose rather than consequence.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Economists studying nineteenth-century telegraph networks noticed that commodity prices converged rapidly once coastal cities were linked by undersea cables. Before transatlantic lines opened in 1866, cotton merchants in Liverpool waited weeks for New York market ______ afterward, traders adjusted bids within hours of an afternoon price shift.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "reports,",
      B: "reports",
      C: "reports;",
      D: "reports:",
    },
    correct_option: "C",
    explanation:
      "The adverb 'afterward' begins a second independent clause ('traders adjusted bids within hours...'). A semicolon (Choice C) is required to separate the two independent clauses. Choice A creates a comma splice, Choice B creates a fused sentence, and Choice D misuses a colon between contrasting temporal clauses.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "When civil engineer Emily Warren Roebling took over day-to-day supervision of the Brooklyn Bridge construction in 1872, her husband Washington had been incapacitated by decompression sickness. Over the next eleven ______ mastered higher mathematics, stress calculations, and cable-spinning specifications to guide the monumental span to completion.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "years, she",
      B: "years; she",
      C: "years she",
      D: "years. She",
    },
    correct_option: "A",
    explanation:
      "The introductory prepositional phrase ('Over the next eleven years') must be followed by a comma (Choice A) before the independent clause ('she mastered...'). Choices B and D leave the prepositional phrase as a fragment, and Choice C omits the comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Physicist Richard Feynman once observed that the most remarkable feature of turbulent fluid flow is how little mathematicians understand its equations. Even with modern supercomputers, engineers modeling storm fronts or jet exhausts must rely on empirical ______ approximations tested in wind tunnels rather than exact analytical solutions.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "models;",
      B: "models.",
      C: "models:",
      D: "models",
    },
    correct_option: "C",
    explanation:
      "A colon (Choice C) follows an independent clause ('engineers modeling storm fronts or jet exhausts must rely on empirical models') to introduce a clarifying appositive noun phrase ('approximations tested in wind tunnels...'). Choices A and B turn that noun phrase into a fragment, and Choice D omits the necessary punctuation.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Arctic terns experience more daylight each year than any other known animal, migrating annually between summer breeding colonies near the North Pole and feeding grounds along Antarctic pack ice. Tracking miniature geolocators glued to the birds' ______ researchers calculated round-trip flights exceeding eighty thousand kilometers.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "legs;",
      B: "legs,",
      C: "legs",
      D: "legs.",
    },
    correct_option: "B",
    explanation:
      "The opening participial phrase ('Tracking miniature geolocators glued to the birds' legs') modifies 'researchers' and must be separated from the main independent clause by a comma (Choice B). Choices A and D create fragments, and Choice C omits the boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "In traditional Scottish dry-stone dyking, builders tilt the outer face stones slightly inward as the wall rises toward the top coping stones. That subtle batter locks gravity in the wall's ______ even if frost heaves the subsoil beneath a field boundary, the interlocked stones settle back together without toppling.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "favor;",
      B: "favor,",
      C: "favor",
      D: "favor, and even",
    },
    correct_option: "A",
    explanation:
      "Two complete independent clauses appear on either side of the blank ('That subtle batter locks gravity in the wall's favor' and 'even if frost heaves the subsoil beneath a field boundary, the interlocked stones settle back together without toppling'). A semicolon (Choice A) correctly separates them. Choice B creates a comma splice, Choice C creates a run-on, and Choice D ('and even' without 'if') leaves the conditional clause missing its subordinator.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "medium",
    passage:
      "Archaeobotanists analyzing microscopic starch grains trapped inside ancient stone grinding tools have steadily revised timelines of early Pacific navigation. Plant residues scraped from basalt mortars in Papua New Guinea reveal that island communities cultivated taro, yams, and ______ long before ceramic pottery appeared in the regional archaeological record.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "bananas,",
      B: "bananas;",
      C: "bananas:",
      D: "bananas",
    },
    correct_option: "D",
    explanation:
      "The direct object list ('taro, yams, and bananas') flows directly into the temporal adverbial clause ('long before pottery appeared...'). No comma, semicolon, or colon should separate the final item of the object series from the adverbial modifier here (Choice D). Choices A, B, and C insert improper boundary punctuation.",
  },

  // =========================================================================
  // BOUNDARIES — HARD (12 Questions: 29-40)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "For centuries, European scholars believed that the towering stone ruins of Great Zimbabwe could not have been built by local African kingdoms, attributing them instead to distant Mediterranean traders. Radiocarbon dating and ceramic typology conducted in the twentieth century decisively overturned that colonial ______ proving that medieval Shona masons erected the granite enclosures without mortar.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "myth,",
      B: "myth;",
      C: "myth.",
      D: "myth",
    },
    correct_option: "A",
    explanation:
      "The trailing participial clause ('proving that medieval Shona masons erected the granite enclosures without mortar') modifies the preceding independent clause and must be preceded by a comma (Choice A). Choices B and C turn the participial clause into a sentence fragment, and Choice D omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "While designing the Sydney Opera House in the late 1950s, Danish architect Jørn Utzon struggled to translate his sweeping sculptural sketches into buildable roof vaults. He eventually solved the structural puzzle through a single geometric ______ every precast concrete rib would be sliced from the surface of an identical imaginary sphere.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "insight,",
      B: "insight:",
      C: "insight",
      D: "insight, which",
    },
    correct_option: "B",
    explanation:
      "A colon (Choice B) follows a complete independent clause ('He eventually solved the structural puzzle through a single geometric insight') to introduce a complete clause specifying what that insight was. Choice A creates a comma splice, Choice C creates a run-on, and Choice D ('which') lacks a preposition or grammatical role in the following complete clause.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Biochemists investigating why subterranean naked mole-rats rarely develop malignant cancer discovered that their skin fibroblasts secrete unusually large, viscous molecules of hyaluronan. Forming a protective mesh between neighboring ______ this resilient sugar polymer physically prevents crowded tissues from dividing uncontrollably inside dark underground tunnels.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "cells;",
      B: "cells.",
      C: "cells,",
      D: "cells",
    },
    correct_option: "C",
    explanation:
      "The introductory participial phrase ('Forming a viscous mesh between neighboring cells') describes 'this sugar polymer' and must be separated from the independent clause by a comma (Choice C). Choices A and B create sentence fragments, and Choice D omits the boundary comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Although twentieth-century urban renewal projects often demolished older brick neighborhoods in favor of wide expressways, preservationist Jane Jacobs argued that dense, mixed-use streets foster both safety and economic vitality. In her 1961 book The Death and Life of Great American ______ demonstrated how short city blocks and active ground-floor shops encourage casual neighborhood vigilance.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "Cities; she",
      B: "Cities she",
      C: "Cities. She",
      D: "Cities, she",
    },
    correct_option: "D",
    explanation:
      "The introductory prepositional phrase ('In her 1961 book The Death and Life of Great American Cities') must be followed by a comma (Choice D) before the main subject and verb ('she demonstrated...'). Choices A and C leave the introductory phrase as a fragment, and Choice B omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "In the dense rainforests of Borneo, pitcher plants of the species Nepenthes hemsleyana attract tiny woolly bats not to digest them, as related species do with insects, but to shelter them inside curved leaves. The partnership benefits both ______ the bat gains a parasite-free roost above the humid forest floor, while the plant absorbs nitrogen from the bat's droppings.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "organisms:",
      B: "organisms,",
      C: "organisms",
      D: "organisms, in which",
    },
    correct_option: "A",
    explanation:
      "A colon (Choice A) correctly follows an independent clause ('The partnership benefits both organisms') to introduce an explanation showing how each organism benefits. Choice B creates a comma splice, Choice C creates a run-on, and Choice D ('in which') misuses a relative clause where a full explanation is needed without a clear antecedent noun for 'in which.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "When nineteenth-century geologist Mary Anning unearthed complete skeletons of ichthyosaurs and plesiosaurs along Dorset's crumbling cliffs, many naturalists initially doubted that entire species could vanish from Earth. Her fossil discoveries—carefully cleaned from stubborn blue lias ______ helped establish extinction as a central fact of evolutionary history.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "limestone,",
      B: "limestone;",
      C: "limestone—",
      D: "limestone",
    },
    correct_option: "C",
    explanation:
      "The nonessential participial phrase 'carefully cleaned from stubborn blue lias limestone' opens with an em-dash after 'discoveries' and must close with a matching em-dash (Choice C) before the main verb 'helped.' Choices A, B, and D leave the em-dash unpaired.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Unlike conventional optical telescopes, which collect visible wavelengths with curved glass mirrors, radio interferometers combine signals from widely separated dish antennas across continents. Synchronizing atomic clocks at every observatory allows astronomers to link those distant dishes into one virtual ______ achieving angular resolution sharp enough to image the shadow of a supermassive black hole.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "aperture,",
      B: "aperture;",
      C: "aperture.",
      D: "aperture",
    },
    correct_option: "A",
    explanation:
      "The trailing participial phrase ('achieving angular resolution sharp enough...') modifies the preceding clause and requires a comma (Choice A). Choices B and C turn the participial phrase into a fragment, and Choice D omits the separating comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "In 1953, crystallographer Rosalind Franklin captured X-ray diffraction Photo 51 while investigating hydrated strands of DNA at King's College London. The crisp X-shaped reflection pattern on the photographic film revealed the molecule's helical geometry and sugar-phosphate ______ moreover, precise intensity measurements allowed researchers to calculate the helix's exact diameter and turn spacing.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "backbone,",
      B: "backbone;",
      C: "backbone",
      D: "backbone:",
    },
    correct_option: "B",
    explanation:
      "The conjunctive adverb 'moreover' introduces a second independent clause ('precise intensity measurements allowed researchers...'). A semicolon (Choice B) is required to join the two independent clauses. Choice A creates a comma splice, Choice C creates a fused sentence, and Choice D misuses a colon before a conjunctive adverb.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Though best remembered for his luminous paintings of rural landscapes, seventeenth-century Dutch artist Jan van der Heyden also revolutionized municipal firefighting in Amsterdam. Recognizing that leather buckets failed to reach upper-story blazes, he invented flexible sewn canvas hoses coupled to portable hand ______ innovations that halved property losses across European cities within a generation.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "pumps;",
      B: "pumps.",
      C: "pumps,",
      D: "pumps",
    },
    correct_option: "C",
    explanation:
      "The concluding noun phrase 'innovations that halved property losses across European cities within a generation' is a nonessential appositive referring back to 'flexible sewn canvas hoses coupled to portable hand pumps.' It must be set off with a comma (Choice C). Choices A and B create fragments, and Choice D omits the comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "Classical Maya scribes recorded dynastic histories, ritual calendars, and astronomical tables on folded bark-paper books known as codices, coating the hammered fig-bark pages with thin white lime plaster. Because tropical humidity rapidly decomposes untreated organic ______ only four authentic Maya screenfold codices survived to the modern era.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "fibers;",
      B: "fibers.",
      C: "fibers",
      D: "fibers,",
    },
    correct_option: "D",
    explanation:
      "The introductory dependent clause ('Because tropical humidity rapidly decomposes organic fibers') requires a comma (Choice D) before the main independent clause ('only four Maya screenfold codices survived...'). Choices A and B create sentence fragments, and Choice C omits the mandatory comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "When marine biologist Sylvia Earle led the all-female Tektite II aquanaut mission in 1970, her team lived for two weeks inside an underwater habitat anchored fifty feet beneath the Caribbean Sea. Working directly from the pressurized ______ observed reef fish behavior around the clock without wasting hours ascending to the surface.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "chamber, the divers",
      B: "chamber; the divers",
      C: "chamber the divers",
      D: "chamber. The divers",
    },
    correct_option: "A",
    explanation:
      "The opening participial phrase ('Working directly from the pressurized chamber') modifies 'the divers' and must be separated from the main independent clause by a comma (Choice A). Choices B and D create sentence fragments out of the participial phrase, and Choice C omits the required comma.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Boundaries",
    difficulty: "hard",
    passage:
      "To reduce bird collisions with glassy skyscrapers, ornithologists and facade engineers have developed patterned ultraviolet coatings visible to avian eyes yet nearly invisible to human pedestrians. Preliminary monitoring at retrofitted office towers shows sharp declines in nocturnal ______ nevertheless, researchers caution that turning off interior decorative floodlights during spring and autumn migrations remains equally critical.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "strikes,",
      B: "strikes;",
      C: "strikes",
      D: "strikes—",
    },
    correct_option: "B",
    explanation:
      "The conjunctive adverb 'nevertheless' begins a second independent clause ('researchers caution that turning off... remains equally critical'). A semicolon (Choice B) is required to join the two independent clauses. Choice A creates a comma splice, Choice C creates a run-on, and Choice D uses an unpaired em-dash.",
  },

  // =========================================================================
  // FORM, STRUCTURE, AND SENSE — EASY (3 Questions: 41-43)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Every autumn, monarch butterflies east of the Rocky Mountains embark on a multigenerational migration to fir forests in central Mexico. Because each individual butterfly ______ only once along the southern journey, researchers still marvel at how young monarchs locate the exact mountain groves visited by their ancestors.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "travel",
      B: "travels",
      C: "were traveling",
      D: "have traveled",
    },
    correct_option: "B",
    explanation:
      "The singular subject 'each individual butterfly' requires the singular present-tense verb 'travels' (Choice B) to match the present-tense context of the passage ('embark,' 'marvel,' 'locate'). Choices A and D are plural verbs, and Choice C is plural past progressive.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "In 1960, British primatologist Jane Goodall began observing wild chimpanzees in Tanzania's remote Gombe Stream National Park. Within months, she documented chimpanzees deliberately stripping leaves from slender twigs to fish termites out of earthen mounds, demonstrating that skilled toolmaking ______ not exclusively a human behavioral trait.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "were",
      B: "are",
      C: "is",
      D: "have been",
    },
    correct_option: "C",
    explanation:
      "The singular gerund subject 'toolmaking' requires a singular verb, and 'is' (Choice C) agrees with the singular subject to state a general scientific truth. Choices A, B, and D are all plural verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "The Great Barrier Reef stretches more than two thousand kilometers along Australia's northeastern coast, forming the largest living structure on Earth. Built over millennia by billions of tiny coral polyps, the reef shelters thousands of marine species and protects coastal towns when ______ absorb the force of destructive storm waves.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "its outer ridges",
      B: "it's outer ridges",
      C: "their outer ridges",
      D: "they're outer ridges",
    },
    correct_option: "A",
    explanation:
      "The possessive determiner must refer to the singular antecedent 'the reef.' 'Its' (Choice A) correctly indicates singular possession. Choice B ('it's') means 'it is,' Choice C ('their') is plural, and Choice D ('they're') means 'they are.'",
  },

  // =========================================================================
  // FORM, STRUCTURE, AND SENSE — MEDIUM (4 Questions: 44-47)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Museum conservators preparing ancient bronze statues for exhibition must carefully control gallery humidity to prevent 'bronze disease,' a progressive chloride corrosion. While stabilizing a newly excavated Greek sculpture, the conservation team monitors ______ patina weekly with microscopic cameras to ensure no bright green powder reappears.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "it's",
      B: "their",
      C: "its",
      D: "they're",
    },
    correct_option: "C",
    explanation:
      "The possessive determiner must refer to the singular noun 'a newly excavated Greek sculpture.' 'Its' (Choice C) is the singular possessive pronoun. Choice A ('it's') is a contraction meaning 'it is,' Choice B ('their') is plural, and Choice D ('they're') means 'they are.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Located in southern Turkey, the Neolithic site of Göbekli Tepe features massive T-shaped limestone pillars carved more than eleven thousand years ago. Because the site's builders ______ metal chisels or domesticated draft animals, archaeologists believe hundreds of hunter-gatherers cooperated seasonally to quarry and raise the multi-ton stones.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "lack",
      B: "lacked",
      C: "will lack",
      D: "are lacking",
    },
    correct_option: "B",
    explanation:
      "The action of lacking metal chisels occurred over eleven thousand years ago, requiring the simple past-tense verb 'lacked' (Choice B) rather than present or future tenses (Choices A, C, and D).",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Carefully balancing a long fiberglass pole while stepping across a braided steel wire suspended high above the crowded circus floor, ______ draws gasps of amazement from the spectators below. Years of daily practice allow veteran performers to adjust their center of gravity instantaneously whenever subtle drafts sway the cable.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "the tightrope walker's steady stride",
      B: "the audience watches the tightrope walker who",
      C: "a tightrope walker",
      D: "the braided steel wire beneath the tightrope walker",
    },
    correct_option: "C",
    explanation:
      "The introductory participial phrase ('Carefully balancing a long pole while stepping across a braided steel wire...') must immediately precede the logical subject performing those actions. Only 'a tightrope walker' (Choice C) can balance a pole and step across a wire; Choices A, B, and D create dangling modifiers.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "During the 1920s, astrophysicist Cecilia Payne-Gaposchkin analyzed hundreds of stellar spectra at Harvard College Observatory to determine the chemical composition of stars. Although senior astronomers initially rejected her conclusion that hydrogen and helium dominate stellar atmospheres, subsequent spectroscopic measurements ______ her groundbreaking calculations within four years.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "confirming",
      B: "to confirm",
      C: "confirmed",
      D: "confirms",
    },
    correct_option: "C",
    explanation:
      "The main clause ('subsequent measurements ______ her groundbreaking calculations within four years') requires a finite past-tense plural verb to pair with the plural subject 'subsequent measurements.' 'Confirmed' (Choice C) supplies the finite verb; Choices A and B create sentence fragments, and Choice D is singular present tense.",
  },

  // =========================================================================
  // FORM, STRUCTURE, AND SENSE — HARD (3 Questions: 48-50)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "In many coastal estuaries, the rapid decline of native oyster reefs alongside rising water temperatures ______ water clarity, because filter-feeding oysters once removed vast quantities of suspended algae and sediment each day. Restoring shell habitats therefore helps marine biologists revive both shellfish populations and submerged seagrass meadows.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "have reduced",
      B: "reduce",
      C: "are reducing",
      D: "has reduced",
    },
    correct_option: "D",
    explanation:
      "The head noun of the subject is the singular 'decline' (not the plural nouns inside the prepositional phrases 'of native oyster reefs' and 'alongside rising water temperatures'). Therefore, the singular verb 'has reduced' (Choice D) is required; Choices A, B, and C are plural verbs.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Using high-resolution airborne laser scanning mounted on low-flying research aircraft, teams of archaeologists working over Guatemala's dense Petén rainforest ______ tens of thousands of buried ancient Maya house platforms, elevated causeways, and stone defensive walls previously hidden beneath an unbroken jungle canopy.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "uncovering",
      B: "have uncovered",
      C: "to uncover",
      D: "having uncovered",
    },
    correct_option: "B",
    explanation:
      "The subject 'archaeologists' (modified by 'working over Guatemala's dense Petén rainforest') needs a finite main verb to complete the sentence. Only 'have uncovered' (Choice B) is a finite verb; Choices A, C, and D are nonfinite verbals that leave the sentence as a fragment.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Built by Roman engineers in the first century CE to supply Nîmes with fresh spring water, ______ carries no water today yet remains one of the best-preserved monuments of antiquity. Its three tiers of limestone arches still span the Gardon River gorge with mortarless precision.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "Roman masons erected the Pont du Gard aqueduct, which",
      B: "the Pont du Gard aqueduct",
      C: "modern tourists admire the Pont du Gard aqueduct, which",
      D: "the Gardon River valley surrounds the Pont du Gard aqueduct, which",
    },
    correct_option: "B",
    explanation:
      "The introductory past-participial phrase ('Built by Roman engineers in the first century CE to supply Nîmes with fresh spring water') must modify the subject placed immediately after the comma. Only 'the Pont du Gard aqueduct' (Choice B) was built to supply Nîmes with water; Choices A, C, and D create dangling modifiers.",
  },
];
