import type { SatSeedQuestion } from "./types";

export const QUESTIONS: SatSeedQuestion[] = [
  // =========================================================================
  // Craft and Structure — Text Structure and Purpose (25 Qs: 8 easy, 9 medium, 8 hard)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "For centuries, European clockmakers relied on brass gears that expanded slightly in warm rooms and contracted in cold drafts, throwing timepieces off by several minutes a week. In 1726, English carpenter John Harrison solved this problem by alternating strips of brass and steel inside a pendulum rod. Because the two metals expand at different rates, their opposing shifts canceled each other out, allowing maritime and observatory clocks to keep steady time regardless of temperature.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To argue that carpenters were better trained than traditional European clockmakers",
      B: "To describe an engineering problem in early clocks and how John Harrison resolved it",
      C: "To compare the durability of brass and steel in eighteenth-century ship instruments",
      D: "To explain why temperature changes affected observatory clocks more than maritime clocks",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage introduces the thermal expansion issue in early brass gears and explains Harrison's bimetallic pendulum solution. Option A is the strongest distractor, as it exaggerates Harrison's background as a carpenter into an unsupported value judgment against traditional clockmakers.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Many desert lizards sprint across scorching sand by lifting two diagonally opposite feet off the ground at once, minimizing contact with the hot surface. Observing this gait in the Mojave fringe-toed lizard, roboticists at a biomechanics lab designed a six-legged rover whose carbon-fiber feet follow an alternating tripod pattern. Field trials showed that the robot sank far less in loose dunes than wheeled prototypes of the same weight.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It describes a biological behavior, then explains how engineers adapted that behavior into a robotic design.",
      B: "It compares two desert lizard species, then evaluates which species inspired a more reliable rover.",
      C: "It outlines a flaw in wheeled rovers, then argues that carbon fiber is superior to metal alloys.",
      D: "It questions earlier studies of lizard locomotion, then presents new laboratory measurements.",
    },
    correct_option: "A",
    explanation:
      "Option A accurately traces the progression from the lizard's desert gait to the roboticists' alternating-tripod rover and its field performance. Option C is the strongest distractor because it overstates the brief final comparison with wheeled prototypes and invents a claim about metal alloys.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "When marine biologist Sylvia Earle led an all-female team of aquanauts in the 1970 Tektite II habitat fifty feet below the Caribbean surface, skeptics doubted the crew could maintain complex life-support gear underwater for two weeks. Not only did the five researchers service every gauge and scrubber without incident, but they also cataloged over 150 species of reef fish and documented previously unrecorded nocturnal feeding behaviors.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To detail the mechanical design of the Tektite II life-support scrubbers",
      B: "To highlight how Earle's team disproved doubts through both technical competence and scientific discovery",
      C: "To explain why nocturnal reef fish avoid shallow Caribbean waters during the day",
      D: "To contrast the Tektite II expedition with earlier deep-sea dives led by male crews",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text pairs initial skepticism about the team's technical abilities with their dual success in maintaining the habitat and conducting marine research. Option D is the strongest distractor, as it introduces a comparison with earlier male crews that does not appear in the passage.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Visitors to Kyoto's historic wooden temples often assume the structures survive earthquakes solely because their joinery flexes under stress. While interlocking timber joints certainly absorb horizontal shaking, architectural historian Kenji Watanabe emphasizes a quieter safeguard: heavy ceramic roof tiles. Because the massive roofs rest loosely atop the pillars, they resist sudden lateral acceleration, acting like a stabilizing counterweight that keeps the lower frame grounded.",
    question_text: "Which choice best describes the function of the second sentence in the text?",
    options: {
      A: "It dismisses interlocking timber joinery as ineffective during severe earthquakes.",
      B: "It concedes a partial truth before introducing a less widely recognized structural factor.",
      C: "It provides statistical evidence showing that ceramic tiles outlast wooden pillars.",
      D: "It explains how Watanabe originally discovered the flexibility of Kyoto temple roofs.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the second sentence acknowledges that timber joints absorb shaking ('While interlocking timber joints certainly...') and then pivots to Watanabe's point about heavy ceramic roof tiles. Option A is the strongest distractor, reversing the sentence's concession into an outright dismissal.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "The following text is adapted from a 1912 short story about a rural violinist preparing for a harvest dance. On the porch, Clara tightened her horsehair bow until the cedar stick arched just enough to catch the rosin dust. Inside the barn, lanterns swayed from the rafters, and neighbors were already stamping mud from their boots along the threshing floor. She drew a slow breath, knowing that one clear opening note would quiet the chatter faster than any shouted announcement.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To portray a musician's quiet anticipation just before she begins playing for a lively crowd",
      B: "To criticize the neighbors for bringing mud onto the barn's threshing floor",
      C: "To provide technical instructions on how to apply rosin to a violin bow",
      D: "To reveal Clara's anxiety that her violin might break during the performance",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the passage builds atmosphere around Clara tuning her bow on the porch while neighbors gather inside, culminating in her calm confidence about starting the music. Option D is the strongest distractor because it misreads her quiet preparation and confidence as anxiety.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "In the late nineteenth century, paleontologists hunting fossils in Wyoming frequently discarded broken bone fragments that lacked intact teeth or skulls. Today, however, researchers treasure those very scraps in museum drawers. By slicing thin sections from weathered dinosaur limb fragments and examining microscopic growth rings under polarized light, modern scientists can determine an animal's age at death and seasonal growth speed.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It contrasts past paleontological practices with modern analytical techniques that extract value from previously neglected specimens.",
      B: "It explains why Wyoming's geology preserves teeth and skulls better than limb bones.",
      C: "It criticizes nineteenth-century museums for failing to label their fossil collections accurately.",
      D: "It traces how polarized light microscopes were originally invented for dinosaur research.",
    },
    correct_option: "A",
    explanation:
      "Option A accurately describes how the passage sets up an older practice (discarding bone fragments) and contrasts it with contemporary histological methods that reveal age and growth data from those scraps. Option C is the strongest distractor, introducing an unsupported criticism about museum labeling.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Urban planners once treated vacant corner lots in industrial neighborhoods as eyesores that depressed nearby property values until commercial developers could afford to build on them. Over the past decade, however, several Great Lakes cities have converted dozens of these parcels into sunken rain gardens lined with native sedges. During heavy summer downpours, the planted basins capture thousands of gallons of runoff before it can overwhelm aging municipal sewer lines.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To argue that commercial development harms stormwater infrastructure in Great Lakes cities",
      B: "To illustrate how previously undervalued urban lots have been repurposed to solve a drainage problem",
      C: "To list the specific species of native sedges best suited for industrial soil",
      D: "To show that property values always rise when cities replace buildings with gardens",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text contrasts the older view of vacant lots as eyesores with their current role as rain gardens that absorb storm runoff. Option D is the strongest distractor, making an absolute claim about property values that goes far beyond the text.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "easy",
    passage:
      "Unlike the trumpet or clarinet, whose pitches follow a fixed sequence of keys or valves, the concert harp requires players to alter string tension mid-performance using seven foot pedals. Each pedal controls one note name across all octaves, shifting it flat, natural, or sharp. Mastering the instrument therefore demands rapid, silent choreography below the soundboard even while the harpist's hands maintain delicate arpeggios above.",
    question_text: "Which choice best describes the function of the final sentence in the text?",
    options: {
      A: "It explains why composers rarely write fast passages for the concert harp.",
      B: "It highlights the physical coordination required of harpists as a result of the pedal system described earlier.",
      C: "It argues that foot pedals make the harp more expressive than brass instruments.",
      D: "It summarizes the mechanical differences between a harp soundboard and a clarinet reed.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the final sentence draws a direct conclusion ('therefore') about the dual hand-and-foot coordination demanded by the seven-pedal mechanism explained in the first two sentences. Option C is the strongest distractor, turning a neutral mechanical contrast into a value judgment about expressiveness.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Historians of the Silk Road long centered their maps on oasis cities like Samarkand and Dunhuang, treating the high Pamir mountains between them as barren obstacles travelers hurried across. Excavations at Tashbulak, a medieval settlement perched above 6,500 feet in Uzbekistan, complicate that picture. Slag heaps, imported glass beads, and terraced pastures reveal that highland herders ran thriving metallurgical workshops and supplied passing caravans with pack horses and iron tools.",
    question_text: "Which choice best describes the function of the second sentence in the overall structure of the text?",
    options: {
      A: "It introduces archaeological evidence from a specific site that challenges a conventional assumption.",
      B: "It proves that Samarkand and Dunhuang were less prosperous than medieval mountain villages.",
      C: "It explains the geological forces that made the Pamir mountains difficult for caravans to cross.",
      D: "It summarizes the trade routes that connected Uzbekistan to Mediterranean glassmakers.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the first sentence presents the traditional assumption about the Pamir mountains as mere barriers, and the second sentence introduces Tashbulak to challenge ('complicate') that view before the third sentence provides details. Option B is the strongest distractor, exaggerating the challenge into a claim that oasis cities were less prosperous.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "In a 2023 study of workplace communication, sociologist Dana Alverez analyzed thousands of internal messages at a mid-sized software firm. She noticed that teams using brief weekly check-ins resolved blocking bugs faster than teams holding daily status meetings, even though the daily-meeting teams logged more total discussion hours. Alverez suggests that frequent meetings fractured engineers' focus, forcing them to spend afternoon blocks reconstructing complex code logic rather than testing fixes.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To promote a specific software tool for tracking internal engineering messages",
      B: "To present an unexpected research finding about meeting frequency and offer an explanation for it",
      C: "To demonstrate that software engineers dislike communicating with managers during afternoons",
      D: "To compare the salaries and workloads of teams across different technology firms",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text reports Alverez's counterintuitive finding—fewer meetings led to faster bug resolution—and gives her proposed explanation regarding fragmented focus. Option C is the strongest distractor, shifting an observation about cognitive disruption into an unsupported claim about engineers' personal dislike of managers.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Sea otters are famous for wrapping themselves in kelp fronds while sleeping so ocean currents do not carry them away. Yet kelp forests benefit just as dramatically from the otters' waking hours. By preying heavily on purple sea urchins, otters prevent urchin populations from grazing kelp holdfasts down to bare rock. Where otters vanish from coastal coves, lush underwater canopies can collapse into barren urchin flats within a few seasons.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It notes a familiar way sea otters use kelp, then shifts to explain the reciprocal ecological role otters play in maintaining kelp forests.",
      B: "It outlines the life cycle of purple sea urchins, then evaluates methods for restoring barren coastal coves.",
      C: "It challenges the popular belief that sea otters sleep inside kelp fronds to stay anchored.",
      D: "It compares the nutritional value of kelp holdfasts to that of purple sea urchins.",
    },
    correct_option: "A",
    explanation:
      "Option A accurately captures the pivot at 'Yet kelp forests benefit just as dramatically,' moving from how kelp helps otters sleep to how otters protect kelp from urchins. Option C is the strongest distractor, falsely claiming the passage disputes the sleeping-in-kelp behavior.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "When novelist Zora Neale Hurston traveled through rural Florida in the 1930s recording folktales, some academic folklorists dismissed her transcripts as overly theatrical. They preferred dry, standardized summaries that stripped away dialect and audience banter. Hurston countered that a story's meaning lived precisely in its cadence, pauses, and call-and-response exchanges on a store porch—details that sterile academic prose erased.",
    question_text: "Which choice best describes the function of the third sentence in the text?",
    options: {
      A: "It concedes that Hurston's transcripts lacked the historical accuracy of academic summaries.",
      B: "It articulates Hurston's rationale for preserving performance elements that her critics wanted removed.",
      C: "It describes how rural Florida audiences reacted when Hurston read academic papers aloud.",
      D: "It explains why standardizing dialect became popular among folklorists after the 1930s.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the third sentence explains Hurston's defense of her method—that dialect, cadence, and banter carry essential meaning rather than being mere decoration. Option A is the strongest distractor, inventing a concession Hurston never makes.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "To measure how much carbon ancient forests absorbed, paleobotanists often count tiny breathing pores called stomata on fossilized leaves. Because plants grow fewer stomata when atmospheric carbon dioxide is plentiful, a lower pore density usually signals a warmer, carbon-rich era. Still, shade-grown leaves from the lower canopy naturally develop fewer stomata than sunlit leaves on the very same tree, meaning analysts must verify a leaf's canopy position before reconstructing prehistoric air.",
    question_text: "Which choice best describes the function of the final sentence in the text?",
    options: {
      A: "It identifies a complicating variable that limits how directly stomatal counts can be interpreted.",
      B: "It concludes that fossilized leaves from shaded canopies are too fragile to yield reliable data.",
      C: "It introduces a new technique for measuring atmospheric carbon dioxide without using plant fossils.",
      D: "It argues that sunlit leaves preserve more accurate records of temperature than of carbon levels.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because 'Still...' introduces a confounding factor—canopy shading also lowers stomatal density—that requires researchers to check leaf position before drawing atmospheric conclusions. Option B is the strongest distractor, claiming shade leaves are too fragile rather than explaining the interpretive ambiguity.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Classical music reviews of the 1950s routinely praised conductors who imposed a uniform tempo from the first measure to the last, equating strict steadiness with architectural discipline. Listening again to archival recordings of Bruno Walter, musicologist Clara Novak notices a starkly different aesthetic. Walter subtly accelerates into soaring string phrases and lingers over quiet woodwind cadences, treating tempo not as a rigid grid but as a breathing contour that clarifies emotional transitions.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To argue that modern recording technology distorts the tempo choices of 1950s orchestras",
      B: "To contrast a mid-century preference for metronomic steadiness with Bruno Walter's more flexible approach to tempo",
      C: "To demonstrate that woodwind players perform better under flexible conductors than string players do",
      D: "To trace how Clara Novak trained conductors to imitate archival recordings",
    },
    correct_option: "B",
    explanation:
      "Option B accurately states the text's purpose: contrasting the 1950s critical ideal of strict tempo with Walter's flexible phrasing as analyzed by Novak. Option C is the strongest distractor, taking concrete musical examples (string phrases, woodwind cadences) and turning them into an unsupported comparison of performer skill.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "The following text is adapted from a 1924 novel. Every evening at six, Arthur checked the brass barometer in the front hall, tapping its glass face with one knuckle as though the needle might answer him. He rarely altered his plans for rain or wind, and his umbrella remained tucked behind the umbrella stand's ceramic rim all summer. Yet the ritual anchored his evenings, marking the quiet boundary between office ledgers and dinner.",
    question_text: "Which choice best describes the function of the second sentence in the text?",
    options: {
      A: "It shows that Arthur's weather checking was not motivated by practical concern about the forecast.",
      B: "It reveals that Arthur's barometer had been broken for several summers.",
      C: "It suggests that Arthur disliked walking outdoors during rainy evenings.",
      D: "It explains why Arthur left his office ledgers in the front hall.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because noting that Arthur rarely changed his plans or took his umbrella proves the barometer ritual wasn't practical, setting up the final sentence's point that it served as an emotional transition. Option B is the strongest distractor, misinterpreting his tapping or unused umbrella as evidence of a broken instrument.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "Economists studying medieval European fairs often focus on silver coins minted by kings, yet surviving merchant account books tell a messier story. In thirteenth-century Champagne, textile dealers from Flanders and spice traders from Genoa settled towering balances without touching a single coin. Instead, they recorded reciprocal debts on notched wooden tallies and cleared the net differences through trusted moneychangers at the close of the market.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To explain why Genoese spice traders refused to accept Flemish silver currency",
      B: "To show that historical accounts emphasizing coinage overlook credit-based settlement practices at medieval fairs",
      C: "To trace how notched wooden tallies evolved into modern paper banknotes",
      D: "To argue that moneychangers charged excessive fees at thirteenth-century Champagne fairs",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text contrasts scholarly focus on silver coins with account-book evidence showing merchants settled large trades via credit tallies and clearing. Option C is the strongest distractor, introducing an evolutionary claim about modern banknotes not supported by the passage.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "medium",
    passage:
      "During orbital spacewalks, astronauts wear gloves pressurized like miniature balloons so their hands remain protected in a vacuum. Because that internal air pressure constantly pushes the fingers straight, simply gripping a wrench requires exhausting forearm effort. To reduce fatigue during long repairs, engineers added corrugated fabric joints along the knuckles, allowing the glove to bend naturally without forcing the wearer to fight rigid air resistance.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It explains the necessity of a design feature, identifies a physical drawback it creates, and describes an engineering modification that eases that drawback.",
      B: "It compares two competing glove materials, then recommends corrugated fabric for all spacecraft exteriors.",
      C: "It outlines the training astronauts undergo to strengthen their forearms before spacewalks.",
      D: "It argues that vacuum pressure poses less danger to astronauts' hands than tool fatigue does.",
    },
    correct_option: "A",
    explanation:
      "Option A cleanly maps the three-part structure: necessity (pressurized gloves for vacuum protection), drawback (fatigue from fighting finger-straightening pressure), and modification (corrugated knuckle joints). Option D is the strongest distractor, inventing a comparison between vacuum danger and tool fatigue.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "For decades, literary critics read Mary Shelley's 1826 novel The Last Man chiefly as a disguised memoir mourning her late husband, Percy Bysshe Shelley, and their circle of Romantic poets. While personal grief certainly shadows the book's early chapters, political theorist Marcus Reid points out that its central plague narrative systematically dismantles nineteenth-century European confidence in colonial expansion and uninterrupted civic progress—themes far broader than private elegy.",
    question_text: "Which choice best describes the function of the second sentence in the overall structure of the text?",
    options: {
      A: "It dismisses biographical readings of The Last Man as wholly unfounded.",
      B: "It acknowledges the merit of an established interpretation while redirecting attention to the novel's wider philosophical critique.",
      C: "It suggests that Percy Bysshe Shelley encouraged Mary Shelley to write about colonial expansion.",
      D: "It explains why nineteenth-century readers rejected The Last Man upon its initial publication.",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the second sentence grants that personal grief appears early in the novel ('While personal grief certainly shadows...') before pivoting to Reid's argument about its broader political critique. Option A is the strongest distractor, overstating the nuanced concession as a complete dismissal.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Standard acoustic models predict that sound travels faster through warmer seawater, yet oceanographers tracking low-frequency whale calls across the North Pacific observed signals arriving slightly slower than surface temperatures alone suggested. Careful depth profiling resolved the puzzle: the calls were traveling inside the deep sound channel, a cold layer roughly 3,000 feet down where intense water pressure traps acoustic waves and guides them thousands of miles with minimal energy loss.",
    question_text: "Which choice best describes the function of the first sentence in the text?",
    options: {
      A: "It presents an empirical discrepancy that motivates the oceanographic explanation in the following sentence.",
      B: "It demonstrates that standard acoustic models are unreliable for measuring surface ocean temperatures.",
      C: "It argues that North Pacific whales intentionally alter their call frequencies to travel farther.",
      D: "It summarizes the mathematical formula oceanographers use to calculate deep-sea water pressure.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the first sentence establishes a puzzling mismatch between model predictions based on surface temperature and observed whale-call speeds, which the second sentence then resolves via the deep sound channel. Option B is the strongest distractor, overgeneralizing a specific anomaly (wrong depth layer assumed) into a sweeping claim that acoustic models are unreliable.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Archaeologists once assumed that monumental stone circles on the Scottish island of Orkney were built solely by isolated local clans competing for regional prestige. Recent strontium-isotope testing on cattle teeth buried at the Ring of Brodgar has complicated that narrative. Chemical signatures in the enamel show that animals slaughtered for ceremonial feasts had been driven from pastures across mainland Britain, implying that seasonal gatherings drew distant communities into shared ritual networks.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To argue that Orkney farmers relied on mainland cattle herds for daily subsistence",
      B: "To show how chemical analysis of animal remains has revised scholars' understanding of the social reach of Orkney's stone circles",
      C: "To compare strontium-isotope testing with radiocarbon dating at the Ring of Brodgar",
      D: "To explain why prehistoric clans competed for prestige by building stone monuments",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the passage shows how isotope evidence from cattle teeth overturns the view that Orkney's monuments served only isolated local clans, pointing instead to distant ritual networks. Option A is the strongest distractor, distorting ceremonial feasting into daily subsistence.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "When training warehouse robots to pick fragile glassware, programmers initially gave the machines detailed 3D blueprints of every shelf and cup. Surprisingly, those rigid models failed whenever lighting shifted or a mug sat an inch out of place. Newer systems instead pair simple tactile sensors on the gripper with reinforcement learning, letting the robot adjust its grasp mid-motion from real-time fingertip pressure rather than relying on fragile geometric predictions.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It introduces an intuitive programming strategy, notes its unexpected fragility under minor variations, and describes a more adaptable alternative.",
      B: "It criticizes warehouse managers for failing to maintain consistent lighting near robotic stations.",
      C: "It contrasts the cost of 3D blueprints with the manufacturing expense of tactile gripper sensors.",
      D: "It argues that reinforcement learning eliminates the need for visual cameras in all industrial robotics.",
    },
    correct_option: "A",
    explanation:
      "Option A accurately outlines the text's arc: initial blueprint-based strategy, its surprising failure when small real-world variables change, and the shift to tactile feedback with reinforcement learning. Option D is the strongest distractor, making an extreme universal claim about cameras not present in the passage.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "In many tropical forests, fig trees produce fruit year-round rather than in a single synchronized season, a quirk that puzzled early botanists because unsynchronized flowering lowers the odds of cross-pollination. That apparent inefficiency turns out to sustain the trees' dedicated pollinators: tiny fig wasps that live only a few days as adults. If every fig tree fruited simultaneously and then went dormant, the wasps would perish during the gap, leaving the trees sterile.",
    question_text: "Which choice best describes the function of the final sentence in the text?",
    options: {
      A: "It illustrates the fatal ecological consequence that would follow if fig trees adopted the reproductive schedule discussed as puzzling in the first sentence.",
      B: "It explains why adult fig wasps survive longer in tropical forests than in temperate climates.",
      C: "It questions whether fig wasps are actually the primary pollinators of year-round fig trees.",
      D: "It recommends agricultural methods for synchronizing fig harvests on commercial orchards.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the final sentence uses a hypothetical ('If every fig tree fruited simultaneously...') to prove why the seemingly inefficient year-round fruiting noted in sentence 1 is vital for wasp survival and tree reproduction. Option C is the strongest distractor, contradicting the passage's premise that fig wasps are the trees' dedicated pollinators.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Sociologists examining community gardens in densely populated neighborhoods often measure success by pounds of vegetables harvested per square foot. While crop yields matter to household budgets, researcher Priya Nair argues that focusing strictly on produce misses the gardens' civic architecture. Her five-year ethnography found that shared tool sheds and bilingual bulletin boards catalyzed tenant associations and neighborhood watch groups, outcomes invisible on agricultural balance sheets.",
    question_text: "Which choice best states the main purpose of the text?",
    options: {
      A: "To argue that community gardens produce too few vegetables to help household budgets",
      B: "To highlight research suggesting that standard agricultural metrics overlook vital social benefits of community gardens",
      C: "To explain how tenant associations organize bilingual bulletin boards in dense neighborhoods",
      D: "To demonstrate that five-year ethnographies are more accurate than quantitative garden surveys",
    },
    correct_option: "B",
    explanation:
      "Option B is correct because the text contrasts narrow crop-yield metrics with Nair's findings on civic organizing sparked by shared garden spaces. Option A is the strongest distractor, reversing the text's explicit acknowledgment that 'crop yields matter to household budgets.'",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "Early twentieth-century jazz historians frequently portrayed New Orleans brass bands as informal street ensembles whose musicians learned solely by ear and improvised without written arrangements. Closer study of surviving union rosters and trunk scores by musicologist Thomas Brothers tells a richer story. Many celebrated early soloists were conservatory-trained sight-readers who seamlessly blended brisk ragtime sheet music with spontaneous blues phrasing depending on the venue.",
    question_text: "Which choice best describes the function of the second sentence in the text?",
    options: {
      A: "It introduces documentary sources that underpin a reassessment of early jazz musicians' training.",
      B: "It argues that union rosters are more reliable historical records than audio recordings.",
      C: "It explains why New Orleans conservatories stopped teaching ragtime sheet music.",
      D: "It concedes that surviving trunk scores show little evidence of spontaneous blues phrasing.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because the second sentence points to archival evidence (union rosters and trunk scores) examined by Brothers to support the nuanced portrait in the final sentence. Option B is the strongest distractor, fabricating a comparison with audio recordings.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Text Structure and Purpose",
    difficulty: "hard",
    passage:
      "When planetary scientists mapped Mars's ancient river deltas from orbit, they noticed that several channels ended abruptly in smooth craters without visible outlet valleys. At first, researchers attributed these closed basins to brief, catastrophic floods that evaporated before filling the craters completely. Yet mineral maps showing thick clay deposits along the inner rims suggest something slower: lakes that persisted for millennia, fed steadily by snowmelt under a thicker early atmosphere.",
    question_text: "Which choice best describes the overall structure of the text?",
    options: {
      A: "It describes an unusual Martian landform, presents an initial explanation for it, and introduces mineralogical evidence favoring a more gradual alternative.",
      B: "It compares orbital mapping techniques used on Mars with delta surveys conducted on Earth.",
      C: "It argues that Martian snowmelt was too weak to carve outlet valleys in smooth craters.",
      D: "It rejects the possibility that catastrophic floods ever occurred on early Mars.",
    },
    correct_option: "A",
    explanation:
      "Option A accurately describes the flow: observation (deltas ending in closed craters), initial hypothesis (brief catastrophic floods), and contrasting mineral evidence (thick clays indicating long-lived lakes). Option D is the strongest distractor, overstating a reinterpretation of these specific basins into a blanket rejection of all floods on early Mars.",
  },

  // =========================================================================
  // Craft and Structure — Cross-Text Connections (25 Qs: 7 easy, 11 medium, 7 hard)
  // =========================================================================
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "easy",
    passage:
      "Text 1\nAstronomer Elena Rostova contends that future lunar bases should be built inside natural lava tubes—cavernous underground tunnels formed by ancient volcanic flows. Because thick basalt ceilings block cosmic radiation and micrometeorites, she argues that subterranean habitats will require far less imported shielding than surface domes.\n\nText 2\nStructural engineer David Okafor acknowledges the radiation benefits of lunar lava tubes but warns that their jagged roofs pose severe hazards. Loose basalt boulders loosened by moonquakes could collapse without warning, meaning crews would spend months stabilizing cavern walls before setting up living quarters.",
    question_text:
      "Based on the texts, how would David Okafor (Text 2) most likely respond to Elena Rostova's proposal in Text 1?",
    options: {
      A: "By agreeing that lava tubes offer natural radiation protection while cautioning that unstable ceilings create major construction challenges",
      B: "By arguing that surface domes are completely immune to moonquakes and micrometeorites",
      C: "By denying that ancient volcanic flows ever created underground tunnels on the Moon",
      D: "By suggesting that imported shielding is cheaper to transport than mining equipment",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Okafor explicitly 'acknowledges the radiation benefits' while warning about moonquake-loosened boulders and the months of wall stabilization required. Option D is the strongest distractor, introducing a cost comparison between shielding and mining gear that neither text mentions.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "easy",
    passage:
      "Text 1\nHistorian Arthur Pendelton argues that the widespread adoption of bicycles in the 1890s transformed urban leisure chiefly by encouraging middle-class city dwellers to take weekend excursions into nearby countryside parks.\n\nText 2\nSocial historian Miriam Chen agrees that 1890s bicycles expanded personal mobility, yet she emphasizes their daily impact on working-class commuters. Affordable used safety bicycles let factory and shop employees live in cheaper outlying districts rather than crowded tenements beside their workplaces.",
    question_text: "Based on the texts, both authors would most likely agree that",
    options: {
      A: "bicycles in the 1890s significantly increased people's freedom to travel beyond their immediate neighborhoods.",
      B: "working-class commuters could not afford new safety bicycles during the 1890s.",
      C: "countryside parks became overcrowded as soon as bicycles gained popularity.",
      D: "the primary benefit of 1890s bicycles was recreational weekend travel rather than daily commuting.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Pendelton describes weekend trips to countryside parks and Chen explicitly agrees that bicycles 'expanded personal mobility' for outlying commuters. Option D is the strongest distractor, reflecting only Pendelton's focus while contradicting Chen's emphasis.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "easy",
    passage:
      "Text 1\nMarine ecologist Nora Lindqvist maintains that artificial reefs built from sunken steel shipwrecks successfully boost local fish diversity. Her surveys off Florida showed snapper and grouper colonizing new wreck sites within eighteen months.\n\nText 2\nBiologist Carlos Mendez notes that sunken vessels indeed attract adult snapper and grouper quickly, but he questions whether the structures truly increase overall fish populations. In many cases, he argues, artificial reefs merely draw existing fish away from nearby natural coral outcrops, concentrating them in spots easier for anglers to target.",
    question_text:
      "Based on the texts, how would Carlos Mendez (Text 2) most likely respond to Nora Lindqvist's claim in Text 1?",
    options: {
      A: "By confirming that shipwrecks attract fish quickly, while arguing that this clustering may reflect relocation rather than genuine population growth",
      B: "By asserting that steel shipwrecks corrode too rapidly in Florida waters to shelter adult grouper",
      C: "By claiming that natural coral outcrops harbor fewer fish species than artificial shipwrecks",
      D: "By recommending that Florida fisheries ban anglers from visiting natural coral outcrops",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Mendez grants that wrecks attract fish rapidly but contends they may simply pull existing fish from natural reefs rather than raising total numbers. Option B is the strongest distractor, inventing a claim about steel corrosion that appears in neither passage.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "easy",
    passage:
      "Text 1\nPediatrician Hannah Brooks advises parents to limit infants' exposure to background television, noting that even when babies do not watch the screen directly, constant dialogue and sound effects distract them from exploring toys and reduce parents' spoken interactions.\n\nText 2\nLinguist Samuel Park studied thirty households over six months and found that toddlers whose parents narrated daily routines during quiet mealtimes learned significantly more vocabulary than peers in homes with continuous background audio from radios or televisions.",
    question_text:
      "Based on the texts, how do Samuel Park's findings (Text 2) relate to Hannah Brooks's advice (Text 1)?",
    options: {
      A: "They reinforce Brooks's concern by showing stronger vocabulary gains in homes without continuous background audio.",
      B: "They contradict Brooks by demonstrating that radio dialogue helps toddlers learn new words faster than silence.",
      C: "They suggest that background television affects toy exploration only after children reach toddlerhood.",
      D: "They show that parents talk just as much during mealtimes whether or not a television is playing.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Park's finding—higher vocabulary in quiet, parent-narrated homes than in homes with continuous TV/radio noise—supports Brooks's warning about background television reducing parent-child verbal interaction. Option B is the strongest distractor, reversing Park's actual result.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "easy",
    passage:
      "Text 1\nBotanist Claire Dubois argues that urban street trees should be chosen primarily for drought tolerance, since hotter summers and compacted sidewalk soil kill moisture-hungry maples within a decade.\n\nText 2\nEntomologist Tariq Hassan agrees that city foresters must select hardy tree species that survive dry pavement conditions, but he urges planners to prioritize native oaks and elms over imported ornamentals. Native trees support dozens of caterpillar species that migratory songbirds depend on each spring.",
    question_text: "Based on the texts, both Claire Dubois and Tariq Hassan would most likely agree that",
    options: {
      A: "planners selecting urban street trees should account for the trees' ability to endure dry city conditions.",
      B: "moisture-hungry maples are essential for feeding migratory songbirds every spring.",
      C: "imported ornamental trees survive compacted sidewalk soil better than native oaks and elms.",
      D: "caterpillar populations pose a greater threat to urban trees than summer droughts do.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Dubois calls for drought-tolerant species and Hassan explicitly 'agrees that city foresters must select hardy tree species that survive dry pavement conditions.' Option C is the strongest distractor, making an unsupported comparison about survival rates between ornamentals and native oaks.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "easy",
    passage:
      "Text 1\nLiterary scholar Simone Laurent contends that nineteenth-century serialized novels suffered from bloated subplots because authors were paid by the installment and stretched minor episodes to meet monthly word quotas.\n\nText 2\nBook historian Martin Becker argues that monthly serialization actually sharpened narrative craft. Because writers saw reader reactions between chapters, they could test which characters resonated and tighten pacing to keep subscribers eager for the next issue.",
    question_text:
      "Based on the texts, how would Martin Becker (Text 2) most likely view Simone Laurent's claim in Text 1?",
    options: {
      A: "He would challenge it, arguing that installment publishing encouraged responsiveness and tighter pacing rather than mere padding.",
      B: "He would endorse it, noting that authors disliked receiving monthly feedback from subscribers.",
      C: "He would qualify it by asserting that only twentieth-century novelists were paid by the installment.",
      D: "He would dismiss it on the grounds that nineteenth-century magazines rarely printed fiction.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Laurent claims serialization caused bloated padding, whereas Becker argues the exact opposite—that it 'sharpened narrative craft' and helped writers 'tighten pacing.' Option B is the strongest distractor, misstating Becker's positive view of reader feedback.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "easy",
    passage:
      "Text 1\nPaleontologist Rachel Kim suggests that the massive bony frill of Triceratops functioned mainly as an anchor for powerful jaw muscles and a shield against predatory tyrannosaurs.\n\nText 2\nEvolutionary biologist Owen Grant observes that young Triceratops had small, thin frills that thickened and developed ornate horns only as the animals neared adulthood. Because juveniles needed protection from predators at least as much as adults did, Grant proposes the frill evolved primarily for visual display during mate selection and herd recognition.",
    question_text:
      "Based on the texts, how does Owen Grant (Text 2) challenge Rachel Kim's hypothesis (Text 1)?",
    options: {
      A: "He notes that frills matured too late in life to have served primarily as basic predator defense.",
      B: "He demonstrates that Triceratops jaws were too weak to bite tough prehistoric vegetation.",
      C: "He claims that tyrannosaurs rarely hunted adult or juvenile Triceratops.",
      D: "He argues that fossilized frills show no attachment scars for jaw muscles.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Grant points out that juveniles had thin frills despite facing high predation, using that developmental timing to argue for adult display rather than predator defense. Option D is the strongest distractor, inventing fossil evidence about muscle scars not mentioned in Text 2.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nMusicologist Nadia Belkacem observes that digital streaming playlists increasingly group songs by mood and tempo—such as 'deep focus' or 'late-night chill'—rather than by artist or album. She welcomes this shift, arguing that mood-based curation introduces listeners to independent musicians across genres they would never actively search for.\n\nText 2\nCultural critic Julian Vance acknowledges that mood playlists expose listeners to unfamiliar tracks, yet he worries the format pressures songwriters to smooth away jarring transitions and bold lyrical risks so their music blends seamlessly into passive background listening.",
    question_text: "Based on the texts, both authors would most likely agree that mood-based streaming playlists",
    options: {
      A: "help listeners encounter musicians they might not otherwise seek out.",
      B: "discourage independent songwriters from experimenting with unconventional structures.",
      C: "have completely replaced full-length albums among younger audiences.",
      D: "work best when grouped strictly by musical genre rather than tempo.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Belkacem says playlists introduce listeners to unfamiliar independent artists and Vance explicitly 'acknowledges that mood playlists expose listeners to unfamiliar tracks.' Option B is the strongest distractor, representing only Vance's concern rather than a shared agreement.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nEconomist Victor Lin contends that eliminating fares on municipal bus networks offers the fastest way to cut rush-hour car traffic, citing a pilot program in a small university town where free buses increased ridership by 35 percent within six months.\n\nText 2\nTransit planner Maya Patel examined data from three large European cities that abolished bus fares and found that while ridership rose sharply, most new passengers were former walkers and cyclists rather than drivers. Solo motorists switched to transit in significant numbers only when cities also added dedicated bus lanes that bypassed traffic jams.",
    question_text:
      "Based on the texts, how would Maya Patel (Text 2) most likely respond to Victor Lin's conclusion in Text 1?",
    options: {
      A: "She would argue that higher bus ridership alone does not prove free fares are pulling commuters out of private cars.",
      B: "She would claim that the university town's 35 percent ridership increase was statistically fabricated.",
      C: "She would contend that dedicated bus lanes are unnecessary in small university towns.",
      D: "She would suggest that free fares actually encourage more people to drive solo during rush hour.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Patel's evidence shows ridership jumps can come mostly from walkers and cyclists, meaning Lin's ridership statistic does not establish a drop in car traffic without faster service like dedicated bus lanes. Option C is the strongest distractor, speculating about university towns beyond what Patel states.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nArchaeologist Henrik Lind holds that ancient Phoenician navigators rarely sailed out of sight of land, hugging Mediterranean coastlines by day and beaching their cedar galleys each dusk to cook and sleep safely ashore.\n\nText 2\nUnderwater archaeologist Beatriz Sousa discovered two Phoenician cargo wrecks loaded with Spanish silver and wine amphoras resting in waters over 1,500 feet deep, nearly forty miles from the nearest island. Alongside stone anchors, her team recovered bronze sounding weights used to gauge seabed depth far out on open crossings.",
    question_text:
      "Based on the texts, how does Beatriz Sousa's discovery (Text 2) affect Henrik Lind's view (Text 1)?",
    options: {
      A: "It provides physical evidence that Phoenician ships undertook open-water voyages well beyond coastal sightlines.",
      B: "It proves that Phoenician sailors abandoned cedar galleys in favor of larger iron vessels.",
      C: "It confirms Lind's claim that Phoenician traders preferred to beach their ships every evening.",
      D: "It suggests that Spanish silver was traded exclusively between Mediterranean islands.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because deep-water wrecks forty miles from land carrying navigation sounding weights directly undercut Lind's claim that Phoenicians rarely sailed out of sight of shore. Option B is the strongest distractor, inventing iron vessels not found in either text.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nLinguist Arthur Greene argues that regional English dialects in North America are steadily eroding because national television and social media expose young speakers everywhere to the same standardized vocabulary and pronunciation.\n\nText 2\nSociolinguist Keiko Sato tracked speech recordings across five Great Lakes cities over thirty years and found that while certain rural idioms faded, urban vowels in places like Buffalo and Chicago actually diverged further from standard broadcast English, driven by speakers unconsciously signaling local identity.",
    question_text:
      "Based on the texts, what would Keiko Sato (Text 2) most likely say about Arthur Greene's argument (Text 1)?",
    options: {
      A: "It overlooks ways in which regional pronunciation can continue to diverge despite widespread national media.",
      B: "It underestimates how quickly rural idioms are disappearing from Great Lakes cities.",
      C: "It correctly predicts that broadcast English will eliminate urban vowel differences within thirty years.",
      D: "It exaggerates the popularity of social media among young speakers in Chicago and Buffalo.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Sato's long-term data show that despite media exposure, regional vowel shifts actually intensified rather than eroding uniformly. Option B is the strongest distractor, as Sato acknowledges rural idioms faded and does not claim Greene underestimated that pace.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nRoboticist Leo Sato believes autonomous delivery robots on city sidewalks should emit continuous, pleasant chimes so pedestrians always hear them approaching from behind and step aside smoothly.\n\nText 2\nDisability advocate Brenda Morales tested prototype sidewalk robots with blind and low-vision pedestrians along busy avenues. Participants reported that constant chimes blended confusingly with traffic signals and crosswalk beeps, making it harder to judge safe gaps when crossing streets. Morales recommends soft, directional cues triggered only within six feet of a pedestrian.",
    question_text:
      "Based on the texts, why would Brenda Morales (Text 2) object to Leo Sato's recommendation (Text 1)?",
    options: {
      A: "Continuous chimes can mask essential auditory cues used by pedestrians navigating street crossings.",
      B: "Pleasant chimes fail to alert sighted pedestrians who are wearing headphones.",
      C: "Directional audio cues cannot operate reliably within six feet of moving vehicles.",
      D: "Sidewalk robots move too slowly to pose any collision risk to pedestrians.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Morales's testing showed constant chimes interfered with traffic signals and crosswalk audio, obstructing safe street crossing for low-vision pedestrians. Option B is the strongest distractor, introducing headphones not discussed in either text.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nAgronomist Grace Osei argues that rotating corn with clover cover crops reduces farmers' need for synthetic nitrogen fertilizer, because clover roots host bacteria that naturally enrich soil with usable nitrogen.\n\nText 2\nSoil scientist Tomas Novak agrees that legume cover crops add nitrogen over multiple seasons, yet he notes that in cool northern springs, clover decomposes too slowly to release nutrients when young corn seedlings need their first growth spurt. Growers in cold regions may still need modest starter fertilizer alongside cover crops.",
    question_text:
      "Based on the texts, how would Tomas Novak (Text 2) most likely qualify Grace Osei's claim (Text 1)?",
    options: {
      A: "By noting that climate and nutrient-release timing can still require supplemental fertilizer early in the growing season",
      B: "By asserting that clover cover crops actually strip usable nitrogen from soil in northern regions",
      C: "By proving that synthetic nitrogen fertilizer works better without any crop rotation",
      D: "By arguing that young corn seedlings require no nitrogen during cool springs",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Novak agrees clover adds nitrogen over time but points out that slow spring decomposition in cold climates means young corn may still need starter fertilizer. Option B is the strongest distractor, contradicting Novak's explicit agreement that legumes add nitrogen.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nArt conservator Elena Morales favors digitally projecting restored colors onto faded medieval frescoes rather than retouching the original plaster with modern paint. Projections let visitors appreciate lost vibrancy while leaving fragile historic pigments untouched.\n\nText 2\nMuseum curator Paulina Lind agrees that modern paint should never overwrite original medieval brushwork, though she cautions that bright projection beams require darkened galleries. Dimming ambient light obscures surrounding architectural carvings and makes the painted wall feel disconnected from the chapel space around it.",
    question_text: "Based on the texts, both Elena Morales and Paulina Lind would most likely agree that",
    options: {
      A: "restorers should avoid applying modern paint directly over surviving medieval fresco pigments.",
      B: "bright digital projections enhance visitors' appreciation of surrounding chapel carvings.",
      C: "darkened galleries are preferable to daylight for inspecting historic plaster texture.",
      D: "visitors generally misunderstand faded medieval frescoes unless colors are projected onto them.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Morales prefers leaving historic pigments untouched and Lind explicitly 'agrees that modern paint should never overwrite original medieval brushwork.' Option B is the strongest distractor, stating the exact opposite of Lind's critique.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nNeuroscientist Daniel Cho claims that taking handwritten lecture notes improves students' exam performance more than typing on laptops, because slower handwriting forces students to summarize ideas in their own words rather than transcribing sentences verbatim.\n\nText 2\nEducational psychologist Rebecca Ruiz tested both note-taking methods while instructing half the laptop users to write concise paraphrases instead of full quotes. When laptop users paraphrased, their exam scores matched those of handwritten note-takers, suggesting cognitive processing rather than pen-and-paper mechanics drives the advantage.",
    question_text:
      "Based on the texts, how do Rebecca Ruiz's findings (Text 2) relate to Daniel Cho's claim (Text 1)?",
    options: {
      A: "They support Cho's underlying explanation about paraphrasing while showing that the benefit is not exclusive to handwriting.",
      B: "They refute Cho by showing that verbatim laptop transcription yields higher exam scores than summarizing.",
      C: "They demonstrate that students naturally paraphrase more effectively on laptops than on paper.",
      D: "They indicate that neither handwriting nor typing improves retention of lecture material.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Ruiz confirms Cho's mechanism (active paraphrasing aids learning) while proving laptop users get the same exam boost when prompted to paraphrase. Option B is the strongest distractor, reversing Ruiz's actual result.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nZoologist Mark Alvarez proposes that the striking black-and-white stripes of zebras evolved primarily to confuse biting tsetse flies, whose compound eyes struggle to land smoothly on high-contrast, moving patterns.\n\nText 2\nEcologist Laura Vance conducted field observations across East African savannas and noted that zebras living in regions with few biting flies still maintain bold striping, whereas herds in hotter lowlands exhibit denser stripe spacing. She suggests stripes may also generate tiny air eddies over dark and light hair patches that help cool the skin.",
    question_text:
      "Based on the texts, how would Laura Vance (Text 2) most likely respond to Mark Alvarez's proposal (Text 1)?",
    options: {
      A: "By suggesting that fly deterrence alone may not explain zebra stripe patterns across different habitats and climates",
      B: "By arguing that tsetse flies are actually attracted to high-contrast black-and-white patterns",
      C: "By asserting that zebras in cool highlands lack stripes altogether",
      D: "By concluding that cooling air eddies completely prevent biting flies from landing on zebras",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Vance points out bold stripes persist where biting flies are scarce and vary with heat, suggesting thermoregulation may also play a role alongside or beyond fly deterrence. Option B is the strongest distractor, inventing a fly attraction claim absent from Text 2.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nTheater director Owen Marsh argues that staging Shakespeare's plays in modern business attire helps contemporary audiences connect immediately with the political ambition and family rivalries at the heart of the dramas.\n\nText 2\nDramaturg Priya Deshmukh agrees that modern dress can underscore timeless power struggles, yet she observes that audiences sometimes lose track of social hierarchy when characters wear nearly identical suits. Period costumes, she notes, instantly signal rank, exile, or disguise through fabric and silhouette without a single added line of explanation.",
    question_text:
      "Based on the texts, what drawback of Owen Marsh's approach (Text 1) does Priya Deshmukh (Text 2) identify?",
    options: {
      A: "Contemporary clothing can obscure visual distinctions of social status that period attire conveys automatically.",
      B: "Modern suits distract audiences from listening closely to Shakespeare's political speeches.",
      C: "Period costumes are cheaper for repertory theaters to maintain than modern business attire.",
      D: "Contemporary audiences dislike seeing Shakespearean characters dressed like modern executives.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Deshmukh warns that nearly identical modern suits can blur social hierarchy, whereas period costumes clarify rank and status at a glance. Option B is the strongest distractor, claiming suits distract from dialogue rather than obscuring status cues.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "medium",
    passage:
      "Text 1\nGeologist Alan Wu attributes the sudden collapse of several Bronze Age cities in the eastern Mediterranean around 1200 BCE to a cluster of severe earthquakes that toppled palaces and severed aqueducts within a single generation.\n\nText 2\nPaleoclimatologist Sofia Rossi examined pollen cores from ancient lakebeds in Cyprus and Syria and discovered a sharp, century-long decline in moisture-loving olive and oak trees starting around 1200 BCE. She contends that prolonged drought triggered crop failures and famine, leaving cities too fragile to recover from shocks that healthier societies might have weathered.",
    question_text:
      "Based on the texts, how would Sofia Rossi (Text 2) most likely view Alan Wu's explanation (Text 1)?",
    options: {
      A: "She would suggest that earthquakes alone might not have caused total collapse without the underlying stress of long-term drought.",
      B: "She would argue that pollen cores prove no severe earthquakes struck Cyprus or Syria around 1200 BCE.",
      C: "She would claim that ancient aqueducts collapsed because residents cut down nearby oak forests.",
      D: "She would assert that olive crops actually thrived during the century following 1200 BCE.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Rossi argues prolonged drought weakened cities so they could not recover from shocks ('leaving cities too fragile to recover from shocks that healthier societies might have weathered'). Option B is the strongest distractor, wrongly claiming pollen cores disprove earthquakes.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "hard",
    passage:
      "Text 1\nMarine biologist Dr. Fiona Hale asserts that noise from commercial shipping lanes interferes dangerously with humpback whale breeding songs, forcing males to sing louder or abandon coastal mating grounds altogether.\n\nText 2\nBioacoustician Dr. Lucas Meyer monitored humpback whales off eastern Australia for four winters and noted that whales paused singing whenever container ships passed within two miles. Yet once ships cleared the horizon, the whales resumed complex phrases at normal volume rather than abandoning the bay. Meyer cautions that brief pauses still represent lost mating opportunity, even if whales do not permanently flee.",
    question_text:
      "Based on the texts, how does Lucas Meyer's study (Text 2) refine Fiona Hale's argument (Text 1)?",
    options: {
      A: "It indicates that shipping noise can disrupt whale communication through repeated temporary pauses rather than permanent desertion of habitats.",
      B: "It demonstrates that container ships move too quietly to affect humpback whales beyond two miles.",
      C: "It proves that humpback whales increase their song complexity in response to louder shipping traffic.",
      D: "It concludes that coastal mating grounds are unaffected by commercial shipping during winter months.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Meyer finds whales pause rather than sing louder or permanently flee, yet still suffer lost signaling time—refining Hale's claim about how shipping noise disrupts breeding songs. Option D is the strongest distractor, overlooking Meyer's explicit warning that pauses still represent lost mating opportunity.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "hard",
    passage:
      "Text 1\nUrban economist Peter Vance maintains that strict historic-preservation laws drive up housing costs by blocking developers from replacing low-rise brick rowhouses with taller apartment towers.\n\nText 2\nHousing researcher Nadia Solis compared rent trajectories across twelve North American cities and found that rents rose just as rapidly in unprotected neighborhoods with abundant vacant lots as in designated historic districts. She attributes price spikes primarily to restrictive single-family zoning across outer suburbs, which funnels virtually all regional demand onto a narrow band of central neighborhoods.",
    question_text:
      "Based on the texts, how would Nadia Solis (Text 2) most likely respond to Peter Vance's claim (Text 1)?",
    options: {
      A: "She would argue that historic-preservation rules play a smaller role in rising housing costs than broader suburban zoning restrictions do.",
      B: "She would contend that replacing brick rowhouses with apartment towers lowers rents in outer suburbs.",
      C: "She would agree that designated historic districts experience faster rent increases than unprotected neighborhoods.",
      D: "She would claim that vacant lots cannot legally be developed in North American cities.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Solis finds unprotected areas had matching rent spikes and identifies outer-suburb single-family zoning—not preservation laws—as the primary driver. Option C is the strongest distractor, directly contradicting Solis's empirical comparison.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "hard",
    passage:
      "Text 1\nAncient historian Paul Carter contends that Roman frontier forts along Hadrian's Wall functioned strictly as rigid military barriers designed to seal the empire off from northern tribes.\n\nText 2\nExcavations at Vindolanda just south of the wall by archaeologist Clare Bennett have uncovered thousands of wooden writing tablets, leather children's shoes, and imported Gaulish pottery. The letters show garrison commanders inviting local merchants inside the compound and trading grain for hides, painting the frontier as a regulated economic zone rather than an impermeable wall.",
    question_text:
      "Based on the texts, how does Clare Bennett's evidence (Text 2) complicate Paul Carter's characterization (Text 1)?",
    options: {
      A: "It shows that life around the frontier forts involved ongoing civilian commerce and family presence alongside defense.",
      B: "It proves that Roman garrison commanders disobeyed imperial orders by abandoning military patrols.",
      C: "It suggests that northern tribes built the wooden tablets and Gaulish pottery found at Vindolanda.",
      D: "It demonstrates that Hadrian's Wall was never completed by Roman engineers.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because children's shoes, imported pottery, and letters documenting local trade reveal active civilian life and commerce rather than a sealed military barrier. Option B is the strongest distractor, inventing unauthorized behavior by commanders.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "hard",
    passage:
      "Text 1\nCognitive scientist Samira Haddad argues that bilingual children develop stronger executive control—the mental skill of switching tasks and filtering distractions—because their brains constantly inhibit one language while speaking another.\n\nText 2\nPsychologist Kevin O'Connor reanalyzed 110 published studies on bilingualism and executive control using stricter statistical controls for sample size and publication bias. While a handful of small studies showed dramatic advantages, large-sample trials revealed virtually identical task-switching scores between bilingual and monolingual children, suggesting earlier enthusiasm stemmed partly from journals favoring positive findings.",
    question_text:
      "Based on the texts, how would Kevin O'Connor (Text 2) most likely evaluate Samira Haddad's argument (Text 1)?",
    options: {
      A: "He would contend that the empirical evidence for a bilingual executive-control advantage is far weaker once publication bias and study size are accounted for.",
      B: "He would agree with her conclusion while proposing a different neural mechanism involving speech inhibition.",
      C: "He would argue that monolingual children outperform bilingual children on every task-switching test.",
      D: "He would claim that bilingualism harms vocabulary development in large-sample trials.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because O'Connor's reanalysis found no meaningful difference in large trials and attributed earlier claims to small samples and publication bias. Option C is the strongest distractor, claiming monolinguals outperformed bilinguals rather than scoring 'virtually identical.'",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "hard",
    passage:
      "Text 1\nRobotics researcher Hiroshi Tanaka predicts that humanoid robots modeled closely after human anatomy will soon dominate home-care assistance, since kitchens, staircases, and doorknobs are already built for two-legged, two-armed bodies.\n\nText 2\nIndustrial designer Carla Nunez counters that mimicking human limbs adds fragile joints and costly balance algorithms without solving real household constraints. Specialized wheeled bots with telescoping arms navigate tight apartments more stably and can carry heavier laundry baskets safely up ramps, proving that matching the environment's geometry need not mean copying human biology.",
    question_text:
      "Based on the texts, which point of disagreement separates Hiroshi Tanaka (Text 1) and Carla Nunez (Text 2)?",
    options: {
      A: "Whether navigating human-built domestic spaces requires robots to replicate human physical form",
      B: "Whether home-care robots should be capable of lifting heavy household items like laundry baskets",
      C: "Whether kitchens and doorknobs should be redesigned to accommodate wheeled machines",
      D: "Whether balance algorithms are necessary for autonomous indoor navigation",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Tanaka argues home environments favor humanoid anatomy, whereas Nunez argues non-humanoid wheeled designs handle those spaces better without copying biology. Option C is the strongest distractor, inventing a claim that kitchens should be redesigned (Nunez suggests ramps, not redesigning kitchens and doorknobs).",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "hard",
    passage:
      "Text 1\nMusic theorist Andre Moreau contends that eighteenth-century European audiences attended opera primarily for vocal virtuosity, cheering high-wire solo arias while chatting through orchestral overtures and dramatic recitatives.\n\nText 2\nArchivist Elise Hoffman examined annotated libretti and ticket stubs left behind by patrons at Vienna's Burgtheater in the 1780s. Margin notes frequently praised subtle harmonic shifts in ensemble finales and criticized singers who broke character to bow mid-scene, indicating that at least a sizable segment of attendees closely followed unified dramatic storytelling.",
    question_text:
      "Based on the texts, how does Elise Hoffman's archival research (Text 2) challenge Andre Moreau's generalization (Text 1)?",
    options: {
      A: "It offers contemporary patron evidence that many listeners valued coherent drama and ensemble writing alongside—or even over—isolated vocal display.",
      B: "It proves that eighteenth-century audiences remained completely silent during orchestral overtures.",
      C: "It shows that Viennese opera houses prohibited solo arias during the 1780s.",
      D: "It demonstrates that ticket stubs were more reliable indicators of taste than printed music reviews.",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Hoffman's margin notes criticizing singers who broke character and praising ensemble harmony directly counter Moreau's claim that audiences cared almost exclusively for solo vocal fireworks. Option B is the strongest distractor, overstating Hoffman's evidence into a sweeping claim about silence during overtures.",
  },
  {
    section: "reading_writing",
    domain: "Craft and Structure",
    skill: "Cross-Text Connections",
    difficulty: "hard",
    passage:
      "Text 1\nAtmospheric chemist Dr. Priya Nair attributes the rapid cooling observed for two years after major tropical volcanic eruptions mainly to sulfur dioxide gas blasting into the stratosphere, where it forms sunlight-reflecting sulfate aerosols.\n\nText 2\nClimate modeler Dr. Jonas Lind agrees that stratospheric sulfate aerosols drive most post-eruption surface cooling, yet his simulations of the 2022 Hunga Tonga underwater eruption revealed an exception: because the blast vaporized vast amounts of seawater, injected stratospheric water vapor actually trapped outgoing heat, temporarily offsetting aerosol cooling.",
    question_text:
      "Based on the texts, how would Jonas Lind (Text 2) most likely characterize Priya Nair's explanation (Text 1)?",
    options: {
      A: "As generally accurate for typical eruptions, though incomplete when applied to submarine blasts that inject large volumes of water vapor",
      B: "As flawed because sulfate aerosols absorb incoming sunlight rather than reflecting it back into space",
      C: "As applicable only to eruptions occurring outside tropical latitudes",
      D: "As overstated because volcanic eruptions rarely alter global surface temperatures for more than a few weeks",
    },
    correct_option: "A",
    explanation:
      "Option A is correct because Lind explicitly agrees with Nair's general mechanism ('agrees that stratospheric sulfate aerosols drive most post-eruption surface cooling') while identifying submarine water-vapor injection as a notable exception. Option B is the strongest distractor, reversing the physical behavior of sulfate aerosols.",
  },
];
