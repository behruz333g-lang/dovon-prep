import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // =========================================================================
  // EASY (15 Questions: 5 Main Purpose, 5 Overall Structure, 5 Underlined Sentence)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Many gardeners assume that all ladybugs feast exclusively on crop-damaging aphids, yet entomologist Nadine Kowalczyk points out that several native species actually survive on powdery mildew fungi. When farmers spray broad fungicides indiscriminately, they unintentionally starve these beneficial beetles while sparing pests that resist chemical treatment.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To warn that broad fungicide use can harm helpful beetles whose diet differs from common assumptions",
      B: "To compare the life cycle of powdery mildew fungi with that of agricultural aphids",
      C: "To argue that gardeners should replace chemical fungicides with predatory wasps",
      D: "To explain how native ladybugs migrated from forests into suburban vegetable gardens",
    },
    correct_option: "A",
    explanation:
      "The text corrects a common belief about ladybug diets and shows why broad fungicides harm beneficial species. Choice B misses the warning about fungicide spraying, and C invents predatory wasps not mentioned in the passage.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Historians once believed that the ancient city of Petra relied solely on sparse winter rains collected in stone cisterns. However, recent excavations led by archaeologist Tariq Al-Jundi uncovered an elaborate network of terracotta pipes and hidden dams that channeled spring water from distant hills, sustaining fountains and terraced gardens even during scorching summers.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It lists three rival theories about Petra's decline and selects the most plausible one.",
      B: "It presents a traditional assumption about Petra's water supply and introduces archaeological evidence that revises it.",
      C: "It traces the daily routine of an ancient farmer and contrasts it with modern desert agriculture.",
      D: "It explains how terracotta pipes were manufactured and then argues that stone cisterns were inferior.",
    },
    correct_option: "B",
    explanation:
      "The first sentence states what historians once believed, and the second introduces Al-Jundi's pipe-and-dam discoveries that overturn that view. Choice A shifts to Petra's decline, which is never discussed.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Marine biologist Clara Nystrom spent four winters tagging humpback whales along the Alaskan coast to learn how calves learn complex feeding calls. <u>Although calves initially produce ragged, inconsistent whistles, they gradually match the rhythmic patterns sung by older whales in their group.</u> By their second migration south, most young whales execute the local call cleanly enough to coordinate bubble-net herring hunts.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It challenges the claim that humpback whales travel south each winter.",
      B: "It explains why herring migrate away from Alaskan coastal waters.",
      C: "It traces the developmental shift from clumsy early sounds to learned group calls.",
      D: "It criticizes tagging methods for disturbing young whale calves.",
    },
    correct_option: "C",
    explanation:
      "The underlined sentence bridges the tagging goal and the later coordinated hunting by showing how calves progress from ragged whistles to group patterns. Choice D fabricates criticism of tagging.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "When architect Kenzo Tange designed the Hiroshima Peace Memorial Museum in the 1950s, he elevated the main exhibition hall high above the ground on massive concrete pillars. This open ground level allowed visitors walking through the park to pass beneath the building along a continuous sightline connecting the riverbanks, the cenotaph, and the ruined dome.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To compare concrete construction methods in Japan and postwar Europe",
      B: "To argue that modern museums should avoid displaying historical ruins",
      C: "To chronicle the political debates surrounding the funding of Hiroshima's park",
      D: "To explain the symbolic and spatial reason behind a museum's elevated design",
    },
    correct_option: "D",
    explanation:
      "The text describes how raising the museum on pillars preserves an uninterrupted pedestrian sightline across memorial landmarks. Choice A invents a cross-continental comparison absent from the passage.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "For decades, music teachers debated whether practicing a difficult piano passage mentally—without touching the keys—could genuinely improve finger accuracy. Pianist and neuroscientist Maya Kulkarni tested both methods by assigning students an unfamiliar etude for one week. Brain scans and performance tests showed that combining physical practice with quiet mental rehearsal produced steadier tempos than physical repetition alone.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It introduces an ongoing pedagogical question, describes an experimental test, and reports the finding.",
      B: "It outlines the biography of a famous composer and praises a specific piano etude.",
      C: "It dismisses brain scanning as unreliable and recommends traditional conservatory drills.",
      D: "It summarizes the history of piano manufacturing before comparing two concert halls.",
    },
    correct_option: "A",
    explanation:
      "The passage moves sequentially from a longstanding debate among music teachers to Kulkarni's weeklong study and its result favoring combined practice. Choice C reverses the study's validation of brain scans.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Geologist Samir Patel suspected that a remote desert basin in Oman had once held a deep freshwater lake during a wetter prehistoric era. <u>While hiking along the dry cliffs rimming the valley, his team uncovered fossilized snail shells embedded twenty meters above the salt flat.</u> Those ancient shells confirmed that shoreline waters had once lapped high up the canyon walls.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It explains why modern snails cannot survive in Oman's desert climate.",
      B: "It presents the field discovery that verified Patel's hypothesis about an ancient lake.",
      C: "It questions whether salt flats are older than surrounding canyon cliffs.",
      D: "It describes the hiking equipment Patel used during his expedition.",
    },
    correct_option: "B",
    explanation:
      "The underlined sentence reports the key physical evidence—elevated fossilized snail shells—that turned Patel's suspicion into a confirmed conclusion. Choice A shifts to modern ecology not discussed here.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "In his study of nineteenth-century lighthouse keepers along the Maine coast, historian Caleb Thornton discovered that many stations doubled as informal weather observatories. Keepers recorded barometric drops, fog thickness, and shifting wind gusts three times daily in leather logbooks, creating an unbroken coastal climate record decades before national meteorological bureaus established automated buoys.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To argue that automated ocean buoys are less accurate than nineteenth-century barometers",
      B: "To recount a dramatic shipwreck caused by dense coastal fog in Maine",
      C: "To highlight the overlooked scientific value of lighthouse keepers' daily logbooks",
      D: "To describe how lighthouse lenses were polished to resist salt spray",
    },
    correct_option: "C",
    explanation:
      "The passage emphasizes that keepers' routine logs now serve as a valuable early climate record predating automated buoys. Choice A makes an unsupported accuracy comparison against modern buoys.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Biochemists long wondered how Arctic wood frogs survive being frozen nearly solid through subzero winters without bursting their cells. Researcher Helena Lindgren monitored frog tissues as temperatures fell below freezing and observed a sudden surge of glucose flooding the bloodstream from the liver. This natural sugar acts like biological antifreeze, lowering the freezing point inside vital cells while ice forms harmlessly outside them.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It contrasts wood frogs with tropical amphibians and warns of habitat loss.",
      B: "It criticizes earlier laboratory studies for freezing frogs too rapidly.",
      C: "It lists three threats facing Arctic wildlife before proposing conservation rules.",
      D: "It poses a physiological puzzle, details an observation, and explains the protective mechanism.",
    },
    correct_option: "D",
    explanation:
      "The text opens with how frogs survive freezing, describes Lindgren's observation of a liver glucose surge, and explains how that sugar protects cells. Choice A introduces tropical amphibians and habitat loss, which never appear.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Although porcelain plates from Ming Dynasty China were prized across European courts for their translucent whiteness, potters in Delft lacked the local kaolin clay needed to imitate them directly. <u>Instead, Dutch artisans covered ordinary red earthenware in opaque white tin glaze before painting delicate cobalt-blue scenes on top.</u> The resulting Delftware looked remarkably like imported porcelain while relying entirely on regional materials.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It explains the creative technique Dutch potters used to overcome a raw-material shortage.",
      B: "It argues that Dutch earthenware was chemically stronger than Chinese porcelain.",
      C: "It describes how cobalt pigments were mined in northern Europe.",
      D: "It traces how European monarchs restricted imports of Asian ceramics.",
    },
    correct_option: "A",
    explanation:
      "The underlined sentence specifies the glazing and painting method that solved the lack of kaolin clay mentioned in the first sentence. Choice B invents a claim about chemical strength.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Public transit advocate Rosa Benitez analyzed ticket-vending logs across twelve suburban rail stations after the city replaced paper punch cards with tap-to-pay smart cards. She found that morning boarding times dropped by forty percent, reducing missed connections for commuters transferring between regional trains and crosstown buses.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To compare the manufacturing cost of paper tickets with plastic smart cards",
      B: "To present evidence that smart-card ticketing sped up station boarding and improved transfers",
      C: "To urge suburban commuters to abandon buses in favor of regional trains",
      D: "To explain how engineers repaired malfunctioning ticket kiosks during rush hour",
    },
    correct_option: "B",
    explanation:
      "The passage cites Benitez's ticket-log analysis showing faster boarding and fewer missed transfers after smart cards replaced paper cards. Choice A mentions manufacturing costs not discussed in the text.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Novelist Jun-Ho Park often begins drafting a chapter not with plot outlines, but with a detailed inventory of what sits on a character's kitchen table. A chipped porcelain teapot, an unopened utility bill, and a half-peeled tangerine tell him immediately how pressed for money or hurried the household feels. Once those physical details settle into focus, the dialogue between characters usually flows naturally.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It critiques a writer's overreliance on description and compares him to minimalist playwrights.",
      B: "It summarizes the plot of a recent novel and praises its realistic dialogue.",
      C: "It introduces an author's distinctive starting habit, illustrates it with concrete objects, and notes its creative payoff.",
      D: "It contrasts two ways of revising a manuscript before recommending outline software.",
    },
    correct_option: "C",
    explanation:
      "The passage states Park's habit of starting with kitchen objects, gives examples like a teapot and bill, and explains how those details unlock dialogue. Choice B invents a novel plot summary.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Botanist Lydia Okafor noticed that wild lupine plants along sunny roadside ditches bloomed almost twice as densely as lupines shaded under dense oak canopies. <u>To test whether light alone explained the difference, she transplanted seedlings from shaded woods into open sunlit plots with identical soil.</u> Within two summers, the relocated plants matched the roadside lupines in flower count, ruling out soil fertility as the primary cause.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It describes a side effect of highway construction on oak canopies.",
      B: "It contradicts the earlier observation that roadside lupines bloom densely.",
      C: "It explains why shaded soil contains fewer nutrients than open meadows.",
      D: "It details the controlled experiment Okafor used to isolate sunlight's effect on blooming.",
    },
    correct_option: "D",
    explanation:
      "The underlined sentence explains how Okafor held soil constant while changing light exposure to test her hypothesis. Choice C incorrectly claims shaded soil has fewer nutrients, which the experiment ruled out.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Although honeybees receive most public praise for pollinating fruit orchards, agricultural scientist Dennis Alverez notes that solitary mason bees are often far more efficient per visit. Because mason bees carry dry pollen loosely on their abdomens rather than packing it neatly into leg baskets, nearly every blossom they brush against receives a generous dusting of grains.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To explain why solitary mason bees outperform honeybees in pollen transfer per flower visit",
      B: "To warn orchard owners that honeybee populations are declining rapidly",
      C: "To compare the taste of honey produced by mason bees and honeybees",
      D: "To describe how fruit growers build wooden nesting boxes for winter shelter",
    },
    correct_option: "A",
    explanation:
      "The text highlights mason bees' superior per-visit pollination efficiency and explains the physical reason (loose abdominal pollen). Choice B introduces population decline, which is never mentioned.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Visitors entering the nineteenth-century reading room at the Boston Athenaeum often marvel at its hushed plaster vaults and tall arched windows. Yet architectural historian Fiona Callahan reminds tourists that this tranquil sanctuary was engineered with practical efficiency in mind. Broad north-facing glass maximized steady daylight for readers before electric lamps existed, while alcoves kept cold winter drafts away from crowded tables.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It compares two historic libraries in Boston and argues which is better preserved.",
      B: "It pairs an impression of a room's aesthetic beauty with an explanation of its functional design.",
      C: "It recounts how electric lighting damaged plaster vaults in historic buildings.",
      D: "It argues that modern libraries should copy nineteenth-century window proportions.",
    },
    correct_option: "B",
    explanation:
      "The passage moves from tourists' admiration of the room's tranquil beauty to Callahan's explanation of how its windows and alcoves solved practical lighting and heating needs. Choice C invents damage from electric lamps.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "When chef and food writer Sonal Verma compiled recipes from coastal fishing villages in Kerala, she discovered that nearly every household kept a slightly different blend of roasted spices for fish curry. <u>Rather than standardizing measurements into a single \"authentic\" formula, Verma printed three regional variations side by side with notes from the cooks who shared them.</u> Her cookbook thus preserved living local diversity instead of imposing uniformity.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It criticizes coastal cooks for refusing to measure spices accurately.",
      B: "It explains why roasted spices lose flavor faster in humid climates.",
      C: "It illustrates the editorial choice Verma made to respect regional recipe differences.",
      D: "It compares Indian curry traditions with those of neighboring Sri Lanka.",
    },
    correct_option: "C",
    explanation:
      "The underlined sentence shows how Verma handled the variation she found by printing multiple versions side by side, directly supporting the concluding point about preserving diversity. Choice A wrongly treats variation as error.",
  },

  // =========================================================================
  // MEDIUM (20 Questions: 7 Main Purpose, 6 Overall Structure, 7 Underlined Sentence)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "In studying sixteenth-century European maps of the Indian Ocean, cartography scholar Mateo Paredes noticed that blank stretches of water were frequently filled with spouting whales and winged sea serpents. While later commentators dismissed these illustrations as naive medieval superstition, Paredes argues that Renaissance mapmakers used decorative monsters partly to signal unverified trade routes where currents and reefs remained hazardous to navigators.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To prove that Renaissance sailors frequently encountered unknown marine species",
      B: "To criticize sixteenth-century cartographers for prioritizing ornament over accuracy",
      C: "To compare European maps of the Indian Ocean with contemporaneous Arabic charts",
      D: "To offer a practical reinterpretation of decorative sea creatures on early maps",
    },
    correct_option: "D",
    explanation:
      "Paredes reframes sea monsters not as naive superstition, but as practical markers warning sailors of uncharted hazards. Choice B repeats the exact dismissal that Paredes challenges.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Early twentieth-century psychologists frequently treated daydreaming as a sign of weak concentration or wasted mental effort. In the 2000s, however, cognitive neuroscientist Kalina Christoff demonstrated that wandering minds activate the brain's default mode network, linking distant memories in novel ways. Subsequent experiments confirmed that participants allowed a brief, undemanding walk solved insight puzzles more creatively than peers kept focused continuously.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It contrasts an older negative view of daydreaming with modern neurological and behavioral evidence of its creative value.",
      B: "It outlines competing theories of how memory works during deep sleep and rejects both.",
      C: "It describes an insight puzzle experiment first and then speculates about how ancient philosophers thought.",
      D: "It argues that physical exercise improves concentration more effectively than quiet reading.",
    },
    correct_option: "A",
    explanation:
      "The passage moves from early psychologists' dismissal of daydreaming to Christoff's neuroimaging work and behavioral tests showing creative benefits. Choice B shifts to sleep, which is not mentioned.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Economist Gabriel Osei examined why small dairy farms in Vermont struggled to adopt robotic milking systems despite promises of lower labor costs. <u>On paper, the automated stalls paid for themselves within six years by eliminating pre-dawn shifts.</u> Yet Osei found that rural banks demanded steep collateral upfront while local repair technicians lived hours away, leaving family farmers hesitant to risk a midwinter mechanical breakdown.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It proves that robotic milking systems failed to reduce labor hours on Vermont farms.",
      B: "It presents the theoretical financial appeal that contrasts with the practical obstacles farmers faced.",
      C: "It criticizes rural banks for charging excessive interest rates on agricultural equipment.",
      D: "It explains why consumers preferred milk from manually operated family dairies.",
    },
    correct_option: "B",
    explanation:
      "The underlined sentence establishes why automation looked attractive in theory, setting up the \"Yet\" contrast explaining financing and repair barriers. Choice A contradicts the sentence's own statement.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "When civil rights organizer Septima Clark established Citizenship Schools across South Carolina's Sea Islands in the 1950s, she rejected stiff schoolroom primers designed for young children. Instead, Clark built adult literacy lessons around voter registration forms, driver's manuals, and grocery receipts, ensuring that every reading exercise immediately strengthened students' legal and economic independence.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To compare public school funding in South Carolina with that in neighboring states",
      B: "To trace the biography of Septima Clark from childhood through retirement",
      C: "To show how Clark tailored adult literacy materials to serve practical civic empowerment",
      D: "To argue that traditional children's primers are ineffective for teaching phonics",
    },
    correct_option: "C",
    explanation:
      "The passage highlights Clark's deliberate choice of real-world documents—voter forms and receipts—to tie reading directly to civic and economic independence. Choice B overstates the biographical scope.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Astronomers tracking interstellar dust once assumed that tiny silicate grains formed almost exclusively inside the cool outer envelopes of dying red-giant stars. Yet observations of young galaxies from just a billion years after the Big Bang revealed abundant dust before most low-mass stars had time to age. Reviewing supernova shockwave models, astrophysicist Hélène Laurent showed that massive short-lived stars can forge vast quantities of dust during explosive deaths.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It summarizes how telescopes detect red-giant stars and then warns of observational limits.",
      B: "It ranks stellar explosions by brightness and explains why early galaxies appear faint.",
      C: "It defends an older astronomical theory against recent criticisms from supernova researchers.",
      D: "It notes a traditional explanation for cosmic dust, identifies an observation that challenged it, and presents an alternative source.",
    },
    correct_option: "D",
    explanation:
      "The text follows a clear puzzle-and-resolution arc: old red-giant model, contradictory dust in young galaxies, and Laurent's supernova alternative. Choice C reverses the outcome by claiming the older theory was defended.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "In his critique of minimalist museum galleries, art historian Desmond Vance notes that whitewashed walls and bright spotlights often isolate sculptures from the rituals that once gave them meaning. <u>Placed beneath sterile glass, a ceremonial West African mask loses the swirling raffia costume, drumbeat, and nighttime firelight of its original masquerade.</u> Vance therefore urges curators to pair static displays with archival film and community commentary.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It provides a vivid example illustrating how sterile museum presentation strips an artifact of its cultural context.",
      B: "It argues that West African masks should never be displayed outside their home communities.",
      C: "It explains the chemical damage that bright gallery spotlights cause to raffia fibers.",
      D: "It contrasts museum lighting techniques in Europe with those used in West Africa.",
    },
    correct_option: "A",
    explanation:
      "The underlined sentence concretely illustrates Vance's general claim from the first sentence by showing what a ceremonial mask loses under glass, motivating his curatorial recommendation. Choice B goes further than Vance, who advocates contextualized display rather than a ban.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Sociologist Nadia Al-Khateeb studied why neighborhood tool libraries—where residents borrow saws, ladders, and sewing machines for free—thrived in some mid-sized cities while folding within months in others. She found that successful branches rarely relied on high-tech reservation apps alone; instead, regular weekend repair clinics taught newcomers how to use tools safely, turning casual borrowers into steady volunteers.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To discourage nonprofits from investing in digital reservation software",
      B: "To identify the hands-on community factor that sustained successful tool libraries",
      C: "To compare the cost of maintaining sewing machines with that of power saws",
      D: "To argue that municipal governments should replace private hardware stores",
    },
    correct_option: "B",
    explanation:
      "The passage presents Al-Khateeb's finding that in-person repair clinics, rather than apps alone, turned borrowers into committed volunteers who kept tool libraries alive. Choice A overstates the critique of apps.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Many nineteenth-century naturalists assumed that leafcutter ants marched back to their nests carrying clipped greenery to eat the leaves directly. Examining underground chambers under a microscope, entomologist Elena Morales-Cruz demonstrated that the insects neither chew nor digest foliage themselves. Instead, workers mulch the leaves into spongy gardens that nourish a specialized fungus, which in turn provides the colony's primary food.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It compares leafcutter ants with honeybees to show how social insects divide labor.",
      B: "It traces the seasonal migration of tropical ants and warns of deforestation.",
      C: "It introduces a common misconception about ant diets and details the agricultural symbiosis that actually sustains the colony.",
      D: "It questions microscopic methods used by nineteenth-century entomologists.",
    },
    correct_option: "C",
    explanation:
      "The text opens with the mistaken belief that ants eat leaves, refutes it via Morales-Cruz's observation, and explains the fungus-farming system instead. Choice A brings in honeybees not present in the passage.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Literary scholar Alistair Finch observes that detective fiction from the 1920s often depended on rigid timetables and locked drawing rooms to reassure readers that every mystery obeyed tidy logic. <u>By contrast, contemporary crime novels frequently leave political corruption or systemic negligence unresolved even after the individual culprit is named.</u> This shift reflects broader skepticism toward institutions once portrayed as infallible guardians of order.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It criticizes modern crime writers for failing to construct believable plots.",
      B: "It argues that twentieth-century detectives were less intelligent than contemporary investigators.",
      C: "It summarizes a specific locked-room mystery published during the 1920s.",
      D: "It introduces the modern contrast in crime fiction whose cultural roots the final sentence explains.",
    },
    correct_option: "D",
    explanation:
      "The underlined sentence contrasts newer unresolved crime endings with tidy 1920s mysteries, setting up the final sentence's explanation about institutional skepticism. Choice A misreads structural change as authorial failure.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Before acoustic engineers installed perforated wooden baffles along the ceiling of the restored 1908 symphony hall, orchestra musicians complained that rapid string passages blurred into muddy echoes. Testing reverberation across empty and packed seats, consultant Victor Lindholm showed that angling the panels dispersed high-frequency notes evenly toward upper balconies without dulling the hall's warm bass resonance.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To describe how a targeted acoustic modification resolved sound blurring while preserving warmth",
      B: "To argue that modern concert halls should abandon nineteenth-century wood interiors",
      C: "To explain why empty seats absorb more bass sound than crowded balconies",
      D: "To chronicle the history of orchestral string construction since 1908",
    },
    correct_option: "A",
    explanation:
      "The text explains the echo problem musicians faced and how angled wooden baffles fixed clarity in the balconies without sacrificing bass warmth. Choice B contradicts the successful use of wooden baffles.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Public health researchers initially worried that adding clear calorie labels to café menu boards would prompt customers to skip nutritious items like nuts or olive-oil dressings. When nutritionist Hannah O'Sullivan tracked forty thousand lunch orders across two hospital cafeterias, however, total calories purchased barely budged. Instead, diners mainly swapped sugary bottled teas for unsweetened seltzer while keeping favorite entrees unchanged.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It argues that hospital cafeterias serve healthier meals than commercial cafés.",
      B: "It outlines an initial concern about menu labeling and presents empirical findings showing a subtler behavioral shift.",
      C: "It compares forty thousand diners' preferences for tea versus coffee across seasons.",
      D: "It explains why nutritionists recommend avoiding nuts and olive-oil dressings.",
    },
    correct_option: "B",
    explanation:
      "The text sets up researchers' initial worry about calorie labels, then presents O'Sullivan's data showing unchanged total calories alongside selective drink swaps. Choice D reverses the researchers' positive view of nuts and olive oil.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "When marine archaeologist Ingrid Solheim surveyed a sunken Bronze Age cargo off the Turkish coast, copper ingots were only part of the story. <u>Tucked inside sealed ceramic jars were traces of terebinth resin, coriander seeds, and delicate glass beads from Syrian workshops.</u> Together, those modest commodities revealed an intricate Mediterranean trade network linking palatial elites and ordinary port artisans alike.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It explains how ceramic jars preserved copper ingots from saltwater corrosion.",
      B: "It questions whether the shipwreck truly dated to the Bronze Age.",
      C: "It supplies specific cargo details that broaden the picture of Bronze Age commerce.",
      D: "It argues that Syrian glass beads were more valuable than copper ingots.",
    },
    correct_option: "C",
    explanation:
      "The underlined sentence lists diverse lesser-known cargo items inside the jars, supporting the conclusion that trade involved varied goods and artisans rather than copper alone. Choice D makes an unsupported value comparison.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "In his 2019 study of vernacular American barns, architectural historian Owen Whitfield observed that nineteenth-century builders rarely followed printed blueprint books to the letter. Farmers adjusted roof pitches, hayloft doors, and timber bracing on the spot to match prevailing snow loads and hillside slopes, producing regional variations that textbooks often misclassified as amateurish errors.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To prove that printed blueprint books were too expensive for nineteenth-century farmers",
      B: "To criticize modern architects for ignoring rural timber framing techniques",
      C: "To catalog every barn roof style found across North America",
      D: "To show that regional barn variations were purposeful adaptations rather than building mistakes",
    },
    correct_option: "D",
    explanation:
      "The text argues through Whitfield's research that deviations from blueprint books responded sensibly to local snow and terrain, countering the textbook label of \"amateurish errors.\" Choice A invents a cost claim.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Linguists once assumed that newly formed sign languages require many generations to develop consistent grammatical markers for who performs an action and who receives it. Studying Nicaraguan Sign Language from its emergence among schoolchildren in the 1970s, researcher Ann Senghas documented young signers systematically dividing space around their bodies within just two decades. Rapid peer interaction, she concluded, can crystallize grammar far faster than textbooks predicted.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It contrasts a longstanding linguistic assumption with observational evidence from a young sign language and states a revised conclusion.",
      B: "It compares the vocabulary size of spoken Spanish with that of Nicaraguan Sign Language.",
      C: "It describes how school administrators taught grammar rules to deaf students in the 1970s.",
      D: "It argues that spoken languages evolve more slowly than sign languages.",
    },
    correct_option: "A",
    explanation:
      "The text moves from the traditional multi-generation assumption to Senghas's rapid-change findings in Nicaragua and her conclusion about peer interaction. Choice C contradicts the organic emergence among schoolchildren.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "During the 1930s, photographer Dorothea Lange documented migrant families traveling across California during the Dust Bowl. <u>Rather than rushing through roadside camps for dramatic snapshots, Lange often sat beside families for hours, recording their exact words about lost farms and wage cuts in small field notebooks.</u> Those quoted testimonies paired with her portraits ensured viewers saw displaced workers as individuals with distinct histories rather than anonymous symbols of poverty.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It criticizes newspaper editors for omitting Lange's written notes from print.",
      B: "It details the patient reporting practice that gave Lange's portraits human specificity.",
      C: "It explains the technical camera settings Lange preferred for outdoor portraits.",
      D: "It contrasts California migrant camps with industrial factories in the Midwest.",
    },
    correct_option: "B",
    explanation:
      "The underlined sentence explains Lange's slow, attentive habit of interviewing subjects, directly enabling the concluding point about pairing portraits with personal testimonies. Choice C invents camera settings.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Soil microbiologist Priya Deshpande investigated why crop yields dropped steeply in fields sprayed with heavy synthetic nitrogen year after year despite abundant fertilizer. She discovered that excess nitrogen discouraged clover and bean roots from hosting nitrogen-fixing bacteria, slowly starving the soil of organic carbon and leaving crops ever more dependent on costly chemical applications.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To promote synthetic nitrogen as the fastest way to enrich depleted farmland",
      B: "To compare clover yields with bean yields under drought conditions",
      C: "To explain the biological feedback loop by which excessive fertilizer weakens soil health",
      D: "To argue that farmers should stop cultivating legumes in commercial fields",
    },
    correct_option: "C",
    explanation:
      "The passage traces how heavy synthetic nitrogen disrupts helpful root bacteria, depletes soil carbon, and creates chemical dependence. Choice A directly contradicts the negative mechanism described.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "When engineers first laid undersea telegraph cables across the Atlantic in 1858, celebratory crowds expected instant global news within minutes. Within three weeks, however, electrical insulation degraded and signals smeared into unreadable static. Only after physicist William Thomson redesigned signal amplifiers and strict voltage limits did the permanent 1866 cable achieve reliable transatlantic messages.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It compares telegraph speeds with modern fiber-optic cables.",
      B: "It describes early telegraph enthusiasm, recounts an engineering failure, and notes the technical fix that brought success.",
      C: "It blames newspaper publishers for overloading the 1858 telegraph line.",
      D: "It argues that undersea cables were less reliable than steamship mail until 1900.",
    },
    correct_option: "B",
    explanation:
      "The passage progresses chronologically from initial 1858 optimism to the cable's rapid failure and Thomson's redesign that made the 1866 cable succeed. Choice C invents blame on publishers.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Geophysicist Martin Alvarez studied satellite radar measurements showing that parts of Mexico City sink several centimeters every year as groundwater is pumped from ancient clay lake beds beneath downtown streets. <u>Once clay layers compress and collapse, even heavy monsoon rains cannot puff the shrunken pores back open.</u> Neighborhoods therefore face permanent elevation loss alongside ruptured water mains and tilted colonial facades.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It explains why pumping less water during monsoon season immediately raises street levels.",
      B: "It questions the accuracy of satellite radar measurements in dense cities.",
      C: "It argues that colonial buildings were constructed on unstable foundations intentionally.",
      D: "It identifies the irreversible physical mechanism that makes the ground subsidence permanent.",
    },
    correct_option: "D",
    explanation:
      "The underlined sentence explains why collapsing clay pores do not rebound when rain returns, directly supporting the final sentence's claim of permanent elevation loss. Choice A states the opposite of irreversible collapse.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Historian Beatrice Tanaka examined nineteenth-century cookbooks written by formerly enslaved chefs in the American South, such as Malinda Russell and Abby Fisher. While publishers marketed the books primarily as practical kitchen manuals for middle-class households, Tanaka shows that the authors subtly wove business histories and property claims into their prefaces, asserting professional authorship in an era that routinely denied them credit.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To reveal how early Black cookbook authors used culinary texts to claim professional recognition and personal history",
      B: "To evaluate which nineteenth-century Southern recipes remain popular in modern restaurants",
      C: "To criticize publishers for omitting illustrations from Victorian kitchen manuals",
      D: "To trace how European baking techniques influenced Russell and Fisher's pastry recipes",
    },
    correct_option: "A",
    explanation:
      "Tanaka shows that beneath their surface role as recipe manuals, these cookbooks asserted authorship and documented personal enterprise. Choice B shifts to modern restaurant popularity, which is not mentioned.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "When ecologist David Vance introduced artificial streetlamps beside a pristine meadow in Wales, nocturnal moth visits to wildflower blossoms fell by more than half. <u>Surprisingly, daytime pollination by bees and hoverflies failed to make up the shortfall, leaving meadow plants with significantly fewer seeds by autumn.</u> These findings suggest that nighttime light pollution quietly unravels plant reproduction even when daytime pollinators remain abundant.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It shows that artificial streetlamps attracted more bees and hoverflies to the meadow.",
      B: "It rules out daytime compensation, demonstrating that lost nocturnal visits harmed seed output.",
      C: "It criticizes Vance for conducting his experiment during an unusually rainy autumn.",
      D: "It explains why moths navigate by moonlight rather than streetlamps.",
    },
    correct_option: "B",
    explanation:
      "The underlined sentence eliminates the possibility that daytime insects offset lost moth visits, linking artificial light directly to reduced seed production. Choice A misreads \"failed to make up the shortfall.\"",
  },

  // =========================================================================
  // HARD (15 Questions: 5 Main Purpose, 5 Overall Structure, 5 Underlined Sentence)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Political scientist Amira Benkaddour notes that municipal participatory budgeting—where residents vote directly on how to spend a share of city funds—is often praised for boosting civic enthusiasm. Yet in comparing twelve cities, she found that when assemblies restrict votes to small decorative projects like park benches while shielding transit and housing budgets from public input, turnout plummets within three cycles. Citizens quickly disengage when participation feels cosmetic rather than consequential.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To argue that city councils should abolish participatory budgeting in favor of expert panels",
      B: "To compare the cost of park benches with major public transit investments",
      C: "To identify a design flaw that undermines long-term citizen engagement in participatory budgeting",
      D: "To explain why housing budgets are more controversial than environmental initiatives",
    },
    correct_option: "C",
    explanation:
      "The passage uses Benkaddour's twelve-city comparison to show that limiting public votes to trivial projects erodes turnout over time. Choice A goes too far by advocating abolition rather than diagnosing a specific flaw.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Biographers of eighteenth-century astronomer Caroline Herschel often portrayed her primarily as a devoted assistant who copied her brother William's telescope notes by candlelight. Reviewing original Royal Society correspondence, however, historian Claire Beaumont highlights Herschel's independent comet sweeps, her meticulous star-catalog corrections, and her pioneering pension as Britain's first salaried woman scientist. Still, Beaumont cautions against severing her achievements from the sibling partnership that gave her access to custom-ground mirrors.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It endorses traditional portrayals of Herschel as an assistant and questions her Royal Society pension.",
      B: "It summarizes William Herschel's discoveries before comparing them with nineteenth-century astronomy.",
      C: "It dismisses archival correspondence as biased and praises popular biographies instead.",
      D: "It challenges a reductive biographical portrayal with archival evidence while adding a nuanced caveat about collaboration.",
    },
    correct_option: "D",
    explanation:
      "The text moves from the limited \"devoted assistant\" stereotype to Beaumont's evidence of Herschel's independent work, then closes with a nuanced qualification acknowledging the collaborative partnership. Choice A ignores the reversal of the assistant view.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Literary critic Jonathan Mercer argues that translation theory too often obsesses over whether a version sounds smoothly idiomatic in the target language. <u>When a translator polishes away the jagged syntax of an avant-garde Portuguese novel until it reads like polite English prose, fluency itself becomes a form of erasure.</u> Mercer instead favors translations that preserve slight foreignness on the page, reminding readers they are encountering another linguistic world.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It illustrates why prioritizing smooth readability can inadvertently destroy an original work's distinctive style.",
      B: "It proves that Portuguese syntax cannot be understood by English readers without footnotes.",
      C: "It criticizes avant-garde novelists for writing deliberately obscure sentences.",
      D: "It compares nineteenth-century English prose with contemporary Portuguese journalism.",
    },
    correct_option: "A",
    explanation:
      "The underlined sentence gives a concrete scenario explaining Mercer's objection to obsessive fluency, justifying his preference for translations that retain foreign texture. Choice C blames the original novelists rather than overly smooth translators.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "For years, paleontologists debated why giant sauropod dinosaurs grew to tens of tons without overheating in warm Mesozoic climates. Early metabolic models assumed they generated internal body heat like modern mammals, which would have required implausible daily mountains of ferns. By analyzing oxygen isotopes in fossilized tooth enamel, geochemist Robert Eagle concluded that sauropods maintained moderate temperatures through sheer physical bulk—storing daytime warmth slowly—rather than burning calories furiously.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To compare the nutritional value of Mesozoic ferns with modern forest plants",
      B: "To explain how geochemical evidence helped resolve a long-standing puzzle about sauropod body temperature",
      C: "To argue that modern mammals evolved directly from large herbivorous dinosaurs",
      D: "To question the reliability of oxygen isotope testing on ancient tooth enamel",
    },
    correct_option: "B",
    explanation:
      "The passage presents the overheating/feeding paradox of giant sauropods and shows how Eagle's isotope findings resolved it through passive thermal bulk. Choice D contradicts the text, which accepts Eagle's isotope evidence.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Urban economists frequently forecast that expanding remote work will hollow out downtown business districts permanently by emptying office towers. Studying commercial leases in Toronto and Chicago, however, analyst Mei-Ling Zhou found that aging mid-tier towers are gradually converting into apartments, clinics, and craft workshops while flagship green buildings stay leased. Downtowns, she concludes, are not vanishing so much as shedding single-use zoning.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It cites a widespread gloomy forecast, counters it with adaptive-reuse data from two cities, and reframes the trend.",
      B: "It compares housing prices in Toronto with industrial wages in Chicago during the 1990s.",
      C: "It defends single-use office zoning as essential for maintaining municipal tax revenues.",
      D: "It warns that green office buildings use more electricity than converted apartments.",
    },
    correct_option: "A",
    explanation:
      "The passage opens with the standard prediction of downtown collapse, counters it with Zhou's findings on building conversions, and reframes the shift as diversification away from single-use zoning. Choice C states the opposite of Zhou's conclusion.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Philosopher of technology Carmen Delgado warns that predictive policing software is often marketed as an objective cure for human bias in patrol assignments. <u>Because algorithms train on historical arrest records generated by past neighborhood stops, they risk treating uneven enforcement patterns as proof of underlying crime rates.</u> Far from eliminating prejudice, automated heat maps can launder yesterday's policing habits into tomorrow's seemingly neutral forecasts.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It recommends collecting more frequent arrest records to improve software accuracy.",
      B: "It identifies the causal flaw explaining how historical bias enters supposedly neutral predictions.",
      C: "It contrasts neighborhood patrol strategies in rural towns with those in major cities.",
      D: "It praises police departments for reducing crime through automated heat maps.",
    },
    correct_option: "B",
    explanation:
      "The underlined sentence explains the exact mechanism—training on biased arrest records—that undermines the claim of objectivity in sentence one and produces the \"laundering\" effect in sentence three. Choice D contradicts Delgado's warning.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Although twentieth-century art critics often hailed abstract expressionist canvases as spontaneous outbursts untouched by commercial calculation, cultural historian Samira Farooq uncovers a far more coordinated ecosystem. Museum trustees, touring exhibitions, and magazine profiles actively promoted large-scale abstraction as an emblem of individual freedom during the Cold War, giving private studio experiments unexpected geopolitical reach.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To argue that abstract expressionist painters lacked genuine artistic originality",
      B: "To trace how museum trustees designed exhibition lighting for large canvases",
      C: "To complicate the myth of purely spontaneous abstract art by highlighting institutional promotion",
      D: "To compare Cold War cultural policies in Europe with nineteenth-century salon exhibitions",
    },
    correct_option: "C",
    explanation:
      "Farooq challenges the romantic view of abstract expressionism as purely spontaneous by showing how museums and media promoted it for Cold War resonance. Choice A wrongly claims the artists lacked originality.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Conservationists once sought to protect endangered sea turtles solely by guarding nesting beaches against egg poachers. Satellite tracking led by biologist Rafael Quintero later revealed that juvenile turtles spend a \"lost decade\" drifting across open-ocean currents far beyond coastal sanctuaries, where industrial longline hooks take a heavy toll. Conservation plans therefore expanded from isolated beach patrols to international fishing-gear mandates.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It contrasts sea turtle nesting habits with those of freshwater tortoises.",
      B: "It criticizes satellite tracking devices for slowing juvenile sea turtles in ocean currents.",
      C: "It argues that beach egg poaching is no longer a threat to marine wildlife.",
      D: "It traces how a single-focus conservation strategy broadened after tracking revealed an offshore threat.",
    },
    correct_option: "D",
    explanation:
      "The passage moves from early beach-only protection to Quintero's tracking discovery of open-ocean longline hazards, resulting in broader international gear policies. Choice C overstates the shift by claiming beach poaching disappeared.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "In analyzing medieval monastic chronicles, historian Julian Park notices that scribes rarely recorded ordinary harvests or local droughts unless a comet or eclipse appeared the same autumn. <u>A modern climatologist skimming those annals might mistakenly infer that extreme weather struck Europe only during dramatic celestial events.</u> Recognizing the monks' habit of linking earthly hardship to heavenly omens prevents researchers from misreading silence as climatic stability.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It warns of a specific analytical error that could arise if scribes' selective criteria are overlooked.",
      B: "It argues that medieval comets directly triggered European agricultural droughts.",
      C: "It praises modern climatologists for uncovering previously lost monastic annals.",
      D: "It demonstrates that medieval Europe experienced unusually stable harvests between eclipses.",
    },
    correct_option: "A",
    explanation:
      "The underlined sentence illustrates the false inference a modern researcher could draw from selective medieval records, setting up the final methodological warning. Choice D adopts the very mistake the passage warns against.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Behavioral economists often assume that giving consumers dozens of retirement-fund choices empowers smarter saving. Yet when researcher Priya Nair analyzed enrollment records across two hundred firms, she found that plans offering thirty or more funds saw noticeably lower participation than simpler menus of five balanced portfolios. Faced with overwhelming technical comparisons, many workers delayed enrolling altogether.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To prove that employees prefer saving cash outside employer retirement accounts",
      B: "To challenge the assumption that expanding investment options always increases retirement participation",
      C: "To compare management fees across two hundred corporate pension plans",
      D: "To explain how financial advisors select balanced stock and bond portfolios",
    },
    correct_option: "B",
    explanation:
      "The passage uses Nair's empirical data to counter the standard expectation that more choices help savers, showing that excessive complexity causes paralysis. Choice C introduces management fees not discussed in the text.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Musicologists long categorized nineteenth-century parlor sheet music as sentimental domestic entertainment separate from serious symphonic innovation. Examining annotated scores owned by amateur pianists in Ohio, scholar Evelyn Cho discovered simplified arrangements of complex Wagnerian operas tucked beside popular ballads. Parlor pianos, she argues, functioned as vital cultural bridges that familiarized small-town audiences with daring harmonic experiments years before touring orchestras arrived.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It critiques amateur pianists for simplifying complex orchestral scores.",
      B: "It traces the rise of touring symphony orchestras in nineteenth-century Ohio.",
      C: "It revises a dismissive scholarly division by citing archival sheet music that reveals an unexpected cultural link.",
      D: "It compares the harmonic complexity of Wagnerian operas with traditional folk ballads.",
    },
    correct_option: "C",
    explanation:
      "The text begins with the traditional split between parlor music and serious symphonies, introduces Cho's discovery of opera arrangements in Ohio homes, and redefines parlor pianos as cultural bridges. Choice A invents criticism absent from Cho's view.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Geologists studying ancient river terraces in Patagonia initially attributed sudden spikes in sediment runoff to rapid regional warming at the end of the Ice Age. <u>However, radiocarbon dating of charcoal trapped within those gravel layers revealed widespread forest fires coinciding precisely with each erosion pulse.</u> The deposits therefore reflect vegetation loss after ancient blazes rather than glacial meltwater alone.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It confirms that regional warming was the sole cause of gravel erosion in Patagonia.",
      B: "It criticizes radiocarbon dating as unreliable when applied to glacial gravel.",
      C: "It describes how prehistoric inhabitants used controlled fires to clear riverbanks.",
      D: "It introduces an unexpected chronological match that points to an alternative cause of runoff.",
    },
    correct_option: "D",
    explanation:
      "The underlined sentence presents the charcoal-dating evidence linking fires to each erosion spike, overturning the meltwater-only theory stated earlier. Choice A directly contradicts the \"However\" turn.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Critics reviewing nineteenth-century industrial exhibitions often celebrated gleaming steam locomotives as triumphs of solitary mechanical genius. Historian Henrik Lindholm counters that every working engine depended on a hidden network of iron puddlers, patternmakers, and boiler inspectors whose tacit craft knowledge rarely appeared in patent filings. Celebrating lone inventors, he contends, erases the collective workshop skill that made industrialization possible.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To argue that industrial breakthroughs relied on collective craft labor obscured by hero-focused accounts",
      B: "To explain the mechanical improvements that increased steam locomotive speeds",
      C: "To compare patent laws in nineteenth-century Britain with American workshop practices",
      D: "To document the working hours of iron puddlers during industrial exhibitions",
    },
    correct_option: "A",
    explanation:
      "The passage summarizes Lindholm's argument against the lone-inventor narrative, emphasizing the uncredited shop-floor artisans essential to steam technology. Choice B shifts to mechanical details never mentioned.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Early ecological models predicted that introducing a single fast-growing grass would stabilize eroding coastal dunes more reliably than planting diverse native shrubs. Monitoring barrier-island plots after three major hurricanes, researcher Kendra Holloway observed that monoculture grass mats peeled away in sheets once storm surge undercut their shallow roots. Mixed shrub communities, though slower to establish, trapped sand deeper and rebounded twice as quickly.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It warns that hurricanes are increasing in severity along barrier islands.",
      B: "It contrasts a theoretical ecological prediction with post-storm field outcomes favoring species diversity.",
      C: "It describes how coastal engineers harvest native shrub seeds for dune restoration.",
      D: "It argues that eroding dunes should be left unplanted to shift naturally.",
    },
    correct_option: "B",
    explanation:
      "The passage pairs an early prediction favoring single-species grass with Holloway's post-hurricane observations showing that diverse native shrubs held up far better. Choice D contradicts the restoration focus on mixed shrubs.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "In examining the letters of Victorian naturalist Mary Anning, historian Arthur Pendelton notes how fiercely she guarded credit for the Jurassic marine fossils she excavated along Lyme Regis cliffs. <u>Gentleman collectors from London frequently purchased her specimens and published anatomical descriptions under their own names without mentioning the quarrywoman who had chipped them from crumbling shale.</u> Anning's sharp protests thus reveal not personal vanity, but an acute awareness of scientific exclusion.",
    question_text:
      "Which choice best describes the function of the underlined sentence in the text as a whole?",
    options: {
      A: "It praises London collectors for preserving fossils discovered in crumbling coastal cliffs.",
      B: "It explains why Jurassic marine fossils are rarer in England than elsewhere in Europe.",
      C: "It documents the unjust practice that explains why Anning insisted so vigorously on recognition.",
      D: "It argues that Anning lacked the anatomical training needed to publish her own findings.",
    },
    correct_option: "C",
    explanation:
      "The underlined sentence supplies the concrete grievance—wealthy buyers taking sole publishing credit—that reframes Anning's protests in the final sentence as justified defense against exclusion rather than vanity. Choice D contradicts Anning's expertise.",
  },
];
