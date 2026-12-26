import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // =========================================================================
  // EASY (15 Questions: 1-15) — Form, Structure, and Sense
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "In 1912, physicist Victor Hess carried delicate electroscopes high into the atmosphere aboard a hydrogen balloon. As the balloon rose above five thousand meters, radiation levels unexpectedly surged, proving that energetic cosmic rays ______ Earth from outer space rather than from radioactive minerals in the ground.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "reach",
      B: "reaches",
      C: "is reaching",
      D: "has reached",
    },
    correct_option: "A",
    explanation:
      "The plural subject 'energetic cosmic rays' requires a plural verb. 'Reach' (Choice A) agrees with the plural noun in the present tense, expressing a general scientific fact. Choices B, C, and D are all singular verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Although the desert pupfish inhabits scorching thermal springs in Death Valley where temperatures exceed forty degrees Celsius, the tiny fish survives comfortably. Over thousands of years of isolation, ______ metabolism has adapted to handle extreme heat and salinity levels lethal to nearly all other freshwater vertebrates.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "it's",
      B: "their",
      C: "they're",
      D: "its",
    },
    correct_option: "D",
    explanation:
      "The singular noun 'the tiny fish' requires the singular possessive determiner 'its' (Choice D) before 'metabolism.' Choice A ('it's') is a contraction of 'it is,' Choice B ('their') is plural, and Choice C ('they're') means 'they are.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "During the 1890s, pioneering chemist Marie Curie spent years processing several tons of raw pitchblende ore by hand inside an unheated Paris shed. By systematically measuring faint electrical currents produced by purified uranium samples, she ______ two previously unknown radioactive elements, polonium and radium.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "discovers",
      B: "will discover",
      C: "discovered",
      D: "is discovering",
    },
    correct_option: "C",
    explanation:
      "The passage describes historical events completed during the 1890s ('spent,' 'produced'). Consistent past tense requires 'discovered' (Choice C), whereas Choices A, B, and D shift improperly into present or future tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Every spring, millions of horseshoe crabs crawl onto sandy beaches along Delaware Bay to lay clusters of pale green eggs beneath the wet sand. Because migrating shorebirds depend heavily on those lipid-rich eggs to fuel flights northward, local conservation agencies strictly ______ shoreline harvests during the peak spawning weeks.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "regulates",
      B: "is regulating",
      C: "was regulating",
      D: "regulate",
    },
    correct_option: "D",
    explanation:
      "The plural subject 'local conservation agencies' requires the plural verb 'regulate' (Choice D) in the present-tense context established by 'crawl' and 'depend.' Choices A, B, and C are singular verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Unlike deciduous oak trees that drop their broad leaves each autumn, northern coastal conifers retain slender, wax-coated needles throughout winter. That waterproof waxy outer layer prevents severe moisture loss during freezing winds, enabling pine and spruce trees ______ photosynthesis whenever sunny midwinter afternoons briefly warm the forest canopy.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "to resume",
      B: "resumed",
      C: "resumes",
      D: "are resuming",
    },
    correct_option: "A",
    explanation:
      "The verb 'enabling' takes an object followed by an infinitive ('enabling [noun] to [verb]'). Only 'to resume' (Choice A) fits this grammatical structure; Choices B, C, and D introduce finite verbs that cannot follow 'enabling pine and spruce trees.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "In 1936, jazz pianist and composer Mary Lou Williams arranged upbeat swing charts for Benny Goodman's orchestra while also composing experimental pieces for her own Kansas City ensemble. Decades later, music historians and contemporary soloists still praise ______ vibrant rhythmic drive and sophisticated harmonic voicings.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "their",
      B: "her",
      C: "its",
      D: "his",
    },
    correct_option: "B",
    explanation:
      "The possessive pronoun must agree in number and gender with the singular antecedent 'jazz pianist Mary Lou Williams.' 'Her' (Choice B) agrees correctly, while 'their' (Choice A) is plural, 'its' (Choice C) is inanimate, and 'his' (Choice D) mismatches gender.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Wild European starlings often gather in vast winter flocks called murmurations, wheeling together above reed beds at dusk. Watching high-speed video footage, physicists noticed that each bird ______ the flight speed and angle of its seven nearest neighbors, creating ripples that sweep smoothly across thousands of wings.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "match",
      B: "were matching",
      C: "matches",
      D: "have matched",
    },
    correct_option: "C",
    explanation:
      "The singular subject 'each bird' requires a singular verb. 'Matches' (Choice C) agrees with the singular subject to describe an ongoing natural behavior. Choices A, B, and D are plural verbs.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "When civil engineers inspected the Golden Gate Bridge's massive suspension cables after sixty years of coastal fog, they found remarkably little internal rust. Workers in the 1930s had wrapped the bundled steel wires tightly in galvanized covering and red-lead paste, a protective barrier that ______ salt spray out for decades.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "keeping",
      B: "to keep",
      C: "keeps",
      D: "kept",
    },
    correct_option: "D",
    explanation:
      "The relative clause 'that ______ salt spray out for decades' modifies 'a protective barrier' and requires a finite past-tense verb to align with the historical narrative ('inspected,' 'found,' 'had wrapped'). 'Kept' (Choice D) supplies the needed finite past-tense verb; Choices A and B create fragments, and Choice C shifts inconsistently to present tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Inside the leaves of carnivorous Venus flytraps, microscopic trigger hairs detect the footsteps of crawling insects. If an insect brushes a single hair once, the trap remains open; if it touches two hairs within twenty seconds, however, electrical signals race across the lobe and ______ the leafy jaws shut in a fraction of a second.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "snap",
      B: "snaps",
      C: "snapped",
      D: "snapping",
    },
    correct_option: "A",
    explanation:
      "The compound verb phrase linked by 'and' shares the plural subject 'electrical signals' ('electrical signals race across the lobe and snap...'). Therefore, the plural present-tense verb 'snap' (Choice A) is required to maintain agreement and parallelism with 'race.' Choice B is singular, Choice C shifts to past tense, and Choice D is a nonfinite participle.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Architectural historians admiring the Pantheon in Rome often focus on its soaring unreinforced concrete dome, which still spans more than forty-three meters without interior columns. Because the builders mixed lighter volcanic pumice into the upper concrete layers, the ceiling supports ______ enormous weight without collapsing outward.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "it's",
      B: "its",
      C: "their",
      D: "they're",
    },
    correct_option: "B",
    explanation:
      "The singular subject 'the ceiling' requires the singular possessive determiner 'its' (Choice B). Choice A ('it's') means 'it is,' Choice C ('their') is plural, and Choice D ('they're') means 'they are.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "During the 1970s, marine ecologist Sylvia Earle helped pioneer lightweight atmospheric diving suits that allowed scientists to walk along the ocean floor at crushing depths. Descending nearly four hundred meters off the coast of Oahu in 1979, ______ spent over two hours observing deepwater corals without experiencing decompression sickness.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "her diving suit protected Earle, who",
      B: "deepwater currents surrounded Earle as she",
      C: "Earle",
      D: "Earle's pressurized helmet enabled her to",
    },
    correct_option: "C",
    explanation:
      "The introductory participial phrase ('Descending nearly four hundred meters off the coast of Oahu in 1979') must immediately precede the person who descended. Only 'Earle' (Choice C) is the logical subject; Choices A, B, and D produce dangling modifiers.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Before printed sheet music became affordable in the nineteenth century, traveling folk musicians learned ballads primarily by listening to older performers. Subtle changes in melody and lyric naturally ______ as tunes passed from village to village, giving rise to dozens of regional variations of a single song.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "emerges",
      B: "is emerging",
      C: "will emerge",
      D: "emerged",
    },
    correct_option: "D",
    explanation:
      "The plural subject 'Subtle changes' and the past-tense narrative ('became,' 'learned,' 'passed') require the past-tense finite verb 'emerged' (Choice D). Choices A and B are singular present forms, and Choice C shifts to the future tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Farmers cultivating rice in flooded lowland paddies often introduce small floating aquatic ferns called Azolla to the water's surface. Because symbiotic cyanobacteria living securely inside each fern's tiny leaf cavities ______ atmospheric nitrogen into natural fertilizer, annual rice yields rise without heavy synthetic inputs.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "convert",
      B: "converts",
      C: "is converting",
      D: "was converting",
    },
    correct_option: "A",
    explanation:
      "The plural subject 'symbiotic cyanobacteria' (not the singular object 'each fern's' or 'the water's') requires the plural present-tense verb 'convert' (Choice A). Choices B, C, and D are all singular verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Observing Saturn through a small handmade refracting telescope in 1610, Italian astronomer Galileo Galilei noticed two mysterious bright bulges flanking the planet's golden disk. Unable to resolve the thin rings clearly with his low-powered glass lenses, he ______ that Saturn must be accompanied by two stationary companion moons.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "concluding",
      B: "concluded",
      C: "concludes",
      D: "to conclude",
    },
    correct_option: "B",
    explanation:
      "The subject 'he' needs a finite past-tense verb to match the 1610 historical setting ('noticed'). 'Concluded' (Choice B) completes the independent clause cleanly; Choices A and D create sentence fragments, and Choice C shifts improperly into present tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "easy",
    passage:
      "Beneath Antarctica's massive Ross Ice Shelf, remote-controlled underwater cameras lowered through deep boreholes revealed pale sea anemones hanging upside down from solid ice. How these delicate invertebrates survive freezing polar temperatures in pitch darkness ______ marine biologists who previously thought anchor ice was completely barren.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "puzzle",
      B: "have puzzled",
      C: "puzzles",
      D: "were puzzling",
    },
    correct_option: "C",
    explanation:
      "The subject of the main verb is the entire noun clause 'How these delicate invertebrates survive freezing temperatures in pitch darkness,' which always takes a singular verb. 'Puzzles' (Choice C) agrees with the singular clause subject; Choices A, B, and D are plural verbs.",
  },

  // =========================================================================
  // MEDIUM (20 Questions: 16-35) — Form, Structure, and Sense
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "To verify whether medieval scribes reused parchment sheets after scraping away older ink, conservation scientists illuminate manuscripts with multispectral ultraviolet lamps. Under specific wavelengths, faint iron-gall residues embedded deep in the animal skin ______ clearly, allowing scholars to read erased astronomical treatises hidden beneath later sermons.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "glows",
      B: "has glowed",
      C: "is glowing",
      D: "glow",
    },
    correct_option: "D",
    explanation:
      "The plural subject 'faint iron-gall residues' (separated from the verb by the participial modifier 'embedded deep in the animal skin') requires the plural present-tense verb 'glow' (Choice D). Choices A, B, and C are singular verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Wrapped in thick insulating layers of snow during subzero Arctic winter nights, ______ stay surprisingly close to freezing even when air temperatures outside drop below minus forty degrees Celsius. Inside these compact snow caves, the rodents conserve vital energy until spring thaws expose tundra sedges.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "lemmings inhabit burrows whose temperatures",
      B: "burrows inhabited by lemmings",
      C: "the Arctic tundra's lemmings dig burrows that",
      D: "scientists studying lemmings find burrows that",
    },
    correct_option: "B",
    explanation:
      "The introductory past-participial phrase ('Wrapped in insulating layers of snow during subzero Arctic nights') must modify the grammatical subject immediately following the comma, and that subject must also logically pair with the predicate 'stay surprisingly close to freezing.' Only 'burrows inhabited by lemmings' (Choice B) satisfies both conditions; Choices A, C, and D create dangling modifiers or subject-predicate mismatches.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Unlike many nineteenth-century landscape painters who finished large canvases inside urban studios from quick pencil sketches, impressionist Claude Monet frequently hauled easels outdoors in winter snow and coastal rain. Capturing fleeting shifts in sunlight across water ______ central to his series of paintings of Rouen Cathedral and the Thames.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "were",
      B: "are",
      C: "was",
      D: "have been",
    },
    correct_option: "C",
    explanation:
      "The subject is the singular gerund phrase 'Capturing fleeting shifts in sunlight across water,' not the plural noun 'shifts.' Because the context describes Monet's nineteenth-century practice, the singular past-tense verb 'was' (Choice C) is required. Choices A, B, and D are plural verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "In the Sonoran Desert, ironwood trees act as 'nurse plants' whose shaded canopies shield fragile cactus seedlings from blistering summer sun and winter frost. Because an ironwood tree's dense root system also stabilizes windblown sand, the survival rates of young saguaros beneath ______ branches far exceed those growing in open gravel.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "its",
      B: "it's",
      C: "their",
      D: "they're",
    },
    correct_option: "A",
    explanation:
      "The possessive determiner refers to the singular noun phrase 'an ironwood tree' (not 'young saguaros'). Therefore, the singular possessive 'its' (Choice A) is required. Choice B ('it's') is a contraction for 'it is,' Choice C ('their') is plural, and Choice D ('they're') means 'they are.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Between 1918 and 1922, archaeologists excavating a prehistoric mound near Harappa in modern-day Pakistan uncovered baked-brick granaries, standardized stone weights, and carved steatite seals. Until those discoveries came to light, most historians ______ that large-scale urban civilization in South Asia began more than a millennium later.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "assume",
      B: "had assumed",
      C: "will assume",
      D: "are assuming",
    },
    correct_option: "B",
    explanation:
      "The clause 'Until those discoveries came to light' describes an earlier state of belief that preceded the 1918–1922 excavations ('came to light'). The past perfect 'had assumed' (Choice B) accurately indicates an action occurring prior to another past event, whereas Choices A, C, and D incorrectly use present or future forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "High-altitude Andean flamingos filter microscopic diatoms from shallow salt lakes whose strongly alkaline waters burn the skin of most other animals. The birds' specialized keratin filtering beaks, along with their thick, scaly leg skin, ______ them to wade calmly through caustic brine for hours while feeding.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "allows",
      B: "has allowed",
      C: "allow",
      D: "is allowing",
    },
    correct_option: "C",
    explanation:
      "The grammatical subject is the plural noun phrase 'The birds' specialized keratin beaks' (note that parenthetical phrases beginning with 'along with' do not alter the number of the subject, though even here the subject is already plural). A plural verb is required, making 'allow' (Choice C) correct and Choices A, B, and D incorrect.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "In 1962, marine biologist Rachel Carson published Silent Spring, documenting how synthetic pesticides accumulated up food chains and thinned the eggshells of predatory birds. Although chemical manufacturers fiercely attacked the book's findings upon publication, independent federal investigations soon ______ nearly every ecological warning Carson had raised.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "validating",
      B: "to validate",
      C: "validates",
      D: "validated",
    },
    correct_option: "D",
    explanation:
      "The independent clause starting with 'independent federal investigations' requires a finite past-tense verb to match the 1960s historical narrative ('published,' 'attacked,' 'had raised'). Only 'validated' (Choice D) is a finite past-tense verb; Choices A and B create fragments, and Choice C is singular present tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "When weaving traditional Navajo blankets on upright wooden looms, master weavers plan intricate geometric motifs entirely in memory rather than consulting paper patterns. Because the horizontal weft threads cover the vertical warp completely, each textile's bold diamond design ______ seamlessly from both the front and the back.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "emerges",
      B: "emerge",
      C: "have emerged",
      D: "were emerging",
    },
    correct_option: "A",
    explanation:
      "The singular subject 'each textile's bold diamond design' requires the singular present-tense verb 'emerges' (Choice A) to match the present-tense verbs 'plan' and 'cover.' Choices B, C, and D are plural verbs.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Equipped with sensitive infrared spectrometers capable of peering directly through thick interstellar dust clouds, ______ has captured remarkably crisp images of infant stars forming inside the Carina Nebula. Previous optical space telescopes could observe only the outer edges of these dense stellar nurseries.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "astronomers now operate the James Webb Space Telescope, which",
      B: "the James Webb Space Telescope",
      C: "the Carina Nebula's glowing gas pillars are visible because the telescope",
      D: "distant galaxies appear alongside the James Webb Space Telescope, which",
    },
    correct_option: "B",
    explanation:
      "The opening participial phrase ('Equipped with infrared spectrometers capable of peering through thick interstellar dust clouds') describes a telescope, not astronomers, gas pillars, or galaxies. Placing 'the James Webb Space Telescope' (Choice B) immediately after the comma avoids a dangling modifier and agrees with the singular verb 'has captured.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Deep beneath coastal salt marshes, anaerobic sulfur bacteria break down dead cordgrass roots inside oxygen-free tidal mud. Because these microbes convert dissolved sulfates into iron sulfides rather than releasing large bursts of methane, healthy tidal marshes lock carbon underground far more efficiently than freshwater swamps ______.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "does",
      B: "has",
      C: "do",
      D: "is",
    },
    correct_option: "C",
    explanation:
      "The pro-verb at the end of the comparison stands in for 'lock carbon underground' and must agree with the plural noun 'freshwater swamps.' 'Do' (Choice C) agrees with the plural noun in the present tense; Choices A, B, and D are singular auxiliary forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "In eighteenth-century London, silversmith Hester Bateman transformed a modest family workshop into one of England's most admired metalworking firms. By adopting thin rolled silver sheets and delicate pierced borders, Bateman lowered production costs while giving ______ teapots and candlesticks an airy elegance favored by middle-class buyers.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "their",
      B: "our",
      C: "its",
      D: "her",
    },
    correct_option: "D",
    explanation:
      "The possessive pronoun refers to the singular human subject 'Bateman' (Hester Bateman). 'Her' (Choice D) agrees in number and gender, whereas 'their' (Choice A) is plural, 'our' (Choice B) is first-person plural, and 'its' (Choice C) is non-human.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Recent laboratory studies of common octopuses have revealed that the intelligent cephalopods edit their own RNA instructions at unusually high rates compared with mammals. Evolutionary scientists suspect that this widespread biochemical recoding ______ octopuses to adapt nerve-cell proteins rapidly when ocean temperatures shift sharply across seasons.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "enables",
      B: "enable",
      C: "are enabling",
      D: "were enabling",
    },
    correct_option: "A",
    explanation:
      "Within the 'that' clause, the singular noun phrase 'this widespread biochemical recoding' is the subject and requires the singular present-tense verb 'enables' (Choice A). Choices B, C, and D are plural verbs.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "While excavating a sunken Roman merchant vessel off the Greek island of Antikythera in 1901, sponge divers retrieved a corroded lump of bronze gears fused inside limestone encrustation. Modern X-ray tomography has since shown that the hand-cranked mechanism accurately ______ lunar phases, solar eclipses, and the four-year cycle of ancient athletic games.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "tracking",
      B: "tracked",
      C: "to track",
      D: "having tracked",
    },
    correct_option: "B",
    explanation:
      "The embedded clause 'that the hand-cranked mechanism accurately ______ lunar phases...' needs a finite verb after its subject 'the hand-cranked mechanism.' Because the ancient device functioned in antiquity, the finite past-tense verb 'tracked' (Choice B) completes the clause; Choices A, C, and D are nonfinite verbals that leave the clause without a main verb.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "When migratory salmon return from the Pacific Ocean to spawn in clear mountain tributaries, they carry marine nutrients hundreds of kilometers inland. Grizzly bears and eagles dragging salmon carcasses onto forest banks inadvertently fertilize spruce and cedar trees, whose annual growth rings ______ measurably wider along salmon-rich streams.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "grows",
      B: "is growing",
      C: "grow",
      D: "has grown",
    },
    correct_option: "C",
    explanation:
      "The plural subject 'whose annual growth rings' requires the plural present-tense verb 'grow' (Choice C) to maintain agreement and tense consistency with 'carry' and 'fertilize.' Choices A, B, and D are singular verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Before acoustic engineers invented electronic microphones in the early twentieth century, opera singers relied strictly on vocal resonance to project over a full orchestra. Training the pharynx to amplify high-frequency overtones around three thousand hertz allowed trained soloists ______ clearly even from the back row of cavernous stone theaters.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "heard",
      B: "hearing",
      C: "being heard",
      D: "to be heard",
    },
    correct_option: "D",
    explanation:
      "The verb 'allowed' takes an object followed by an infinitive ('allowed trained soloists to [verb]'), and because soloists are heard by the audience, the passive infinitive 'to be heard' (Choice D) is required. Choices A, B, and C do not supply the infinitive structure required after 'allowed [object].'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "In the dry Atacama Desert of northern Chile, coastal fogs known locally as camanchaca drift inland across barren mountain ridges without producing rain. By suspending fine polypropylene mesh nets perpendicular to prevailing winds, rural villages harvest clean drinking water from the mist and pipe ______ steady flow directly to hilltop cisterns.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "its",
      B: "it's",
      C: "their",
      D: "they're",
    },
    correct_option: "A",
    explanation:
      "The singular noun 'the mist' requires the singular possessive determiner 'its' (Choice A) to modify 'steady flow.' Choice B ('it's') is a contraction meaning 'it is,' Choice C ('their') is plural, and Choice D ('they're') means 'they are.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "By comparing the chemical ratios of oxygen isotopes preserved in Antarctic ice cores with microscopic air bubbles trapped in the same frozen layers, ______ can reconstruct ancient atmospheric temperatures alongside past carbon dioxide levels. These dual records span nearly eight hundred thousand years of Earth's climate history.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "ancient climate cycles reveal how paleoclimatologists",
      B: "paleoclimatologists",
      C: "ice-core laboratories house data that",
      D: "hundreds of frozen cylinders allow researchers who",
    },
    correct_option: "B",
    explanation:
      "The introductory prepositional phrase ('By comparing the chemical ratios...') contains the implied action 'comparing,' which must be performed by the subject immediately following the comma. Only 'paleoclimatologists' (Choice B) can compare chemical ratios; Choices A, C, and D create dangling modifiers.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Unlike modern brass trumpets fitted with three piston valves to alter tube length instantly, Baroque natural trumpets consisted of a single coiled brass tube without keys or slides. Musicians performing Johann Sebastian Bach's celebratory cantatas in the 1720s ______ exclusively on subtle adjustments of lip tension to hit high melodic notes.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "rely",
      B: "are relying",
      C: "relied",
      D: "will rely",
    },
    correct_option: "C",
    explanation:
      "The historical timeframe ('in the 1720s' and 'consisted') requires the simple past-tense verb 'relied' (Choice C) to complete the main clause for the plural subject 'Musicians.' Choices A, B, and D shift improperly into present or future tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "Among temperate forest trees, the quaking aspen reproduces primarily not by dispersing windblown seeds but by sending up genetically identical shoots from a single underground root network. Because every trunk in a massive Utah aspen grove shares one root system, the entire cluster of forty thousand trees ______ as a single colossal organism.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "function",
      B: "have functioned",
      C: "are functioning",
      D: "functions",
    },
    correct_option: "D",
    explanation:
      "The head noun of the subject is the singular collective noun 'cluster' (not 'forty thousand trees' inside the prepositional phrase 'of forty thousand trees'). Therefore, the singular present-tense verb 'functions' (Choice D) is required; Choices A, B, and C are plural verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "medium",
    passage:
      "In 1958, geochemist Charles David Keeling installed precision infrared gas analyzers near the summit of Mauna Loa in Hawaii, far from industrial smokestacks and urban traffic. Within just a few years of continuous monitoring, Keeling's measurements of seasonal carbon dioxide swings ______ clear empirical proof that human fossil-fuel combustion was steadily raising global concentrations.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "provided",
      B: "providing",
      C: "to provide",
      D: "provides",
    },
    correct_option: "A",
    explanation:
      "The plural subject 'Keeling's measurements' requires a finite past-tense verb to align with the 1958–1960s timeline ('installed,' 'was steadily raising'). 'Provided' (Choice A) fulfills this role; Choices B and C are nonfinite forms that produce a sentence fragment, and Choice D is singular present tense.",
  },

  // =========================================================================
  // HARD (15 Questions: 36-50) — Form, Structure, and Sense
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Although medieval European tapestries appear flat when viewed from across a museum hall, close inspection reveals intricate optical shading woven directly into the wool and silk threads. The deliberate pairing of dyed yarns alongside subtle variations in weft tension ______ master weavers to mimic velvet folds and metallic armor without using paint.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "allow",
      B: "allows",
      C: "have allowed",
      D: "are allowing",
    },
    correct_option: "B",
    explanation:
      "The grammatical head of the subject is the singular noun 'pairing,' while 'of dyed yarns' and 'alongside subtle variations in weft tension' are modifying prepositional phrases that do not make the subject plural. Thus, the singular verb 'allows' (Choice B) is required; Choices A, C, and D are plural verbs.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Carved directly into vertical red sandstone cliffs in northern Arizona during the eleventh century, ______ offered Ancestral Puebloan families cool shade during summer afternoons and passive solar warmth throughout winter. Tree-ring dating of ceiling beams shows that residents maintained the multistory alcoves for generations before migrating southward.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "Ancestral Puebloan builders designed cliff dwellings that",
      B: "vertical sandstone overhangs sheltered residents whose dwellings",
      C: "Canyon de Chelly's cliff dwellings",
      D: "archaeologists have mapped cliff dwellings that",
    },
    correct_option: "C",
    explanation:
      "The opening past-participial phrase ('Carved directly into vertical red sandstone cliffs...') must modify the noun placed immediately after the comma. Only 'Canyon de Chelly's cliff dwellings' (Choice C) were carved into the sandstone cliffs; Choices A, B, and D create dangling modifiers.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "When bioluminescent fireflies flash above summer meadows, each species broadcasts a precise sequence of pulses and dark intervals to attract compatible mates. Because female fireflies monitor both the duration of a male's glow and the temperature-adjusted rhythm of ______ pauses, neighboring species rarely confuse one another's signals.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "their",
      B: "it's",
      C: "its",
      D: "they're",
    },
    correct_option: "C",
    explanation:
      "The possessive determiner refers to the singular noun phrase 'a male's glow' (not 'fireflies'). Therefore, the singular possessive 'its' (Choice C) is required before 'pauses.' Choice A ('their') is plural, Choice B ('it's') means 'it is,' and Choice D ('they're') means 'they are.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "In the high-altitude cloud forests of Ecuador, orchid bees travel kilometers between scattered flowering vines carrying bright yellow pollen sacs attached to their hind legs. Entomologists tracking individual marked bees across fragmented pastures ______ that even narrow clear-cut corridors rarely deter these swift pollinators from crossing between forest patches.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "finding",
      B: "to find",
      C: "has found",
      D: "have found",
    },
    correct_option: "D",
    explanation:
      "The plural subject 'Entomologists' (modified by 'tracking individual marked bees across fragmented pastures') requires a finite plural verb. 'Have found' (Choice D) supplies the needed plural verb; Choices A and B are nonfinite forms that create a sentence fragment, and Choice C is singular.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Long before European settlers drained vast midwestern wetlands for row-crop agriculture, seasonal prairie potholes across Iowa and Minnesota absorbed spring snowmelt and slowed downstream flooding. Restoring even a modest fraction of those shallow glacial basins alongside vegetated buffer strips ______ agricultural runoff before excess nitrates enter major river systems.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "filters",
      B: "filter",
      C: "are filtering",
      D: "have filtered",
    },
    correct_option: "A",
    explanation:
      "The grammatical subject is the singular gerund phrase 'Restoring even a modest fraction of those shallow glacial basins alongside vegetated buffer strips,' whose head is 'Restoring.' Therefore, the singular verb 'filters' (Choice A) is required; Choices B, C, and D are plural verbs.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "In 1925, geologist Alfred Wegener faced widespread skepticism when he argued that South America and Africa had once formed a single landmass before drifting apart. Decades after Wegener's death, oceanographic sonar maps of mid-ocean ridges and symmetric magnetic stripes on the seafloor finally ______ the mechanism of plate tectonics that his critics had demanded.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "supplying",
      B: "supplied",
      C: "to supply",
      D: "supplies",
    },
    correct_option: "B",
    explanation:
      "The compound plural subject 'oceanographic sonar maps... and symmetric magnetic stripes...' requires a finite past-tense verb to align with the historical sequence ('faced,' 'had demanded'). 'Supplied' (Choice B) completes the main clause; Choices A and C leave the sentence as a fragment, and Choice D is singular present tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Hovering motionless beside narrow tubular wildflowers while beating its wings more than fifty times a second, ______ extracts sweet nectar without perching on fragile petals. High-speed videography reveals that the bird's figure-eight wing stroke generates aerodynamic lift on both the forward sweep and the backstroke.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "a hummingbird's elongated beak",
      B: "tubular flowers rely on a hummingbird that",
      C: "a hummingbird",
      D: "high-speed cameras record a hummingbird as it",
    },
    correct_option: "C",
    explanation:
      "The introductory participial phrase ('Hovering motionless beside tubular wildflowers while beating its wings...') must immediately precede the animal performing those actions. Only 'a hummingbird' (Choice C) hovers and beats its wings; Choices A, B, and D create dangling modifiers.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Across rural Japan, centuries-old Satoyama landscapes combine managed coppice woodlands, terraced rice paddies, and irrigation ponds into interconnected habitats. Because traditional firewood harvesting keeps woodland floors open to dappled sunlight, these working landscapes sustain more native wildflower and butterfly species than unmanaged, densely shaded forests ______.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "does",
      B: "is",
      C: "has",
      D: "do",
    },
    correct_option: "D",
    explanation:
      "The comparative verb at the end replaces 'sustain native wildflower and butterfly species' and must agree with the plural subject 'unmanaged, densely shaded forests.' 'Do' (Choice D) agrees with the plural noun; Choices A, B, and C are singular forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "When nineteenth-century physicians first introduced antiseptic carbolic acid sprays into surgical wards, many skeptical doctors resisted scrubbing instruments or washing coats between operations. Only after Joseph Lister published detailed hospital mortality tables showing steep drops in postoperative infection ______ widespread acceptance of sterile surgical practices.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "did medical schools adopt",
      B: "medical schools adopted",
      C: "had medical schools adopting",
      D: "were medical schools adopted",
    },
    correct_option: "A",
    explanation:
      "When a sentence opens with a negative or restrictive adverbial phrase such as 'Only after [clause],' Standard English requires subject-auxiliary inversion in the main clause ('did medical schools adopt,' Choice A). Choice B lacks the required inversion after 'Only after,' Choice C is an incomplete progressive construction, and Choice D illogically uses passive voice ('schools were adopted').",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Astronomers cataloging exoplanets with space-based transit photometers measure tiny, periodic dips in starlight when an orbiting planet crosses in front of its host star. Although a single transit reveals only the planet's size relative to the star, tracking multiple orbits alongside subtle gravitational wobbles in the star's spectrum ______ researchers to determine the distant world's density.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "allow",
      B: "allows",
      C: "have allowed",
      D: "are allowing",
    },
    correct_option: "B",
    explanation:
      "The subject of the main clause is the singular gerund phrase 'tracking multiple orbits alongside subtle gravitational wobbles in the star's spectrum,' headed by 'tracking.' Consequently, the singular verb 'allows' (Choice B) is required; Choices A, C, and D are plural verb forms.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "In the dense mangrove swamps of northern Australia, archerfish hunt terrestrial insects perched on overhanging branches up to two meters above the water. By pressing its tongue against a groove in the roof of its mouth to form a narrow nozzle, an archerfish compresses a jet of water that ______ a beetle off a twig with remarkable accuracy.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "knock",
      B: "were knocking",
      C: "knocks",
      D: "have knocked",
    },
    correct_option: "C",
    explanation:
      "Inside the relative clause 'that ______ a beetle off a twig,' the relative pronoun 'that' refers to the singular antecedent 'a jet' (not 'water' or 'branches'). Therefore, the singular present-tense verb 'knocks' (Choice C) is required; Choices A, B, and D are plural verbs.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "While cataloging thousands of clay tablets excavated from the ancient Assyrian library at Nineveh, nineteenth-century epigrapher George Smith noticed fragments describing a great flood remarkably similar to older Mesopotamian myths. Recognizing immediately that missing passages must still lie buried in the royal ruins, Smith ______ back to Iraq in 1873 and recovered the missing tablet lines within days.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "traveling",
      B: "to travel",
      C: "travels",
      D: "traveled",
    },
    correct_option: "D",
    explanation:
      "The subject 'Smith' requires a finite past-tense verb parallel to 'recovered' ('Smith traveled back to Iraq in 1873 and recovered...'). 'Traveled' (Choice D) supplies the finite past-tense verb; Choices A and B are nonfinite verbals that leave the first predicate incomplete, and Choice C shifts into present tense.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Deep within basalt fractures two kilometers beneath South Africa's Witwatersrand Basin, microbiologists discovered rod-shaped bacteria thriving entirely without sunlight or surface oxygen. Feeding on hydrogen gas split from groundwater by natural radioactive decay in surrounding rocks, ______ can survive isolated from the surface biosphere for millions of years.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "radioactive minerals sustain microbes that",
      B: "these subterranean microbes",
      C: "groundwater minerals nourish a bacterium that",
      D: "scientists found that these microbes",
    },
    correct_option: "B",
    explanation:
      "The opening participial phrase ('Feeding on hydrogen gas split from groundwater by natural radioactive decay in surrounding rocks') must immediately precede the organisms that feed on hydrogen. Only 'these subterranean microbes' (Choice B) performs that action; Choices A, C, and D create dangling modifiers.",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "Before digital audio synthesis allowed composers to generate electronic timbres on laptops, mid-century studio engineers spliced magnetic recording tape with razor blades to build rhythmic collages. In 1963, musician Delia Derbyshire recorded individual sine-wave tones onto separate reels at the BBC Radiophonic Workshop, and ______ precise tape loops produced an iconic television theme.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "her",
      B: "their",
      C: "its",
      D: "it's",
    },
    correct_option: "A",
    explanation:
      "The possessive determiner modifies 'precise tape loops' and refers to the singular human creator 'musician Delia Derbyshire.' 'Her' (Choice A) agrees in number and gender; Choice B ('their') is plural, Choice C ('its') is inanimate, and Choice D ('it's') is a contraction meaning 'it is.'",
  },
  {
    section: "reading_writing",
    domain: "Standard English Conventions",
    skill: "Form, Structure, and Sense",
    difficulty: "hard",
    passage:
      "During the 1880s, physicist Heinrich Hertz constructed spark-gap transmitters in his Karlsruhe laboratory to test James Clerk Maxwell's mathematical prediction of electromagnetic waves. Observing invisible sparks jump across a wire loop several meters away from the transmitter ______ Hertz to confirm that radio waves travel at the speed of light and reflect off metal mirrors.",
    question_text:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: {
      A: "enabling",
      B: "enabled",
      C: "to enable",
      D: "enables",
    },
    correct_option: "B",
    explanation:
      "The gerund phrase 'Observing invisible sparks jump across a wire loop several meters away from the transmitter' serves as the subject of the sentence and needs a finite past-tense verb to align with the 1880s timeline ('constructed'). 'Enabled' (Choice B) completes the sentence; Choices A and C leave the sentence as a fragment, and Choice D shifts improperly to present tense.",
  },
];
