import type { IeltsReadingPassage } from "./types.ts";

export const READING_07_09: IeltsReadingPassage[] = [
  // =========================================================================
  // SET 7
  // =========================================================================
  {
    passage_group_id: "ielts-r-07-p1",
    passage_title: "The Architecture of Roman Aqueducts",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Long before modern pressurized water mains, Roman engineers mastered the art of transporting millions of litres of fresh spring water across rugged landscapes using nothing more than gravity. By the third century CE, the city of Rome alone was supplied by eleven major aqueducts—most famously the Aqua Appia, Aqua Marcia, and Aqua Claudia—which collectively delivered over one million cubic metres of water daily to public baths, fountains, latrines, and private residences.

Paragraph B
Contrary to the popular image of towering stone arches marching endlessly across open plains, the vast majority of any Roman aqueduct ran underground. Subterranean stone-lined trenches and rock-cut tunnels shielded the water from evaporation, accidental contamination, and intentional tampering during military sieges. Engineers reserved elevated arcades for crossing deep river valleys or low-lying marshes where maintaining a steady downward slope would otherwise have been impossible.

Paragraph C
Achieving that continuous slope demanded extraordinary surveying precision. Roman surveyors, known as libratores, relied on instruments such as the chorobates—a six-metre-long wooden beam fitted with a water trough and plumb bobs—to establish gradients as gentle as twenty centimetres per kilometre. If a channel sloped too steeply, rushing water would erode the mortar lining; if it sloped too shallowly, silt would settle and choke the conduit.

Paragraph D
When valleys were exceptionally deep, builders occasionally replaced stone arcades with inverted siphons. In this technique, water entered a sealed header tank and plunged down the hillside inside thick lead or terracotta pipes before rising up the opposite slope toward a receiving basin slightly lower than the starting point. Although technically demanding because of immense water pressure at the valley floor, siphons saved decades of quarrying and masonry labour.

Paragraph E
Equally vital to aqueduct longevity was the hydraulic mortar used to line the channels. Known as opus signinum, this waterproof mixture combined lime, sand, and crushed terracotta tiles, producing a smooth, pinkish coating that resisted cracking and prevented leakage. Maintenance crews regularly entered inspection shafts, called putei, to chip away mineral deposits known as sinter—calcium carbonate crusts that gradually narrowed the water channel over decades of continuous flow.

Paragraph F
Upon reaching the urban perimeter, water emptied into a distribution tank called a castellum divisorium. According to Frontinus, Rome's water commissioner in 97 CE, this reservoir divided the supply into three priority tiers: public fountains first, imperial baths second, and paying private households third. During droughts, sluice gates restricted domestic pipes so that ordinary citizens at street basins never went thirsty.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "By the third century CE, eleven major aqueducts supplied Rome with over one million cubic metres of water each day.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A explicitly states that eleven major aqueducts collectively delivered over one million cubic metres of water daily by the third century CE.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Most sections of Roman aqueducts were built on high stone arches above the ground.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B contradicts this, noting that the vast majority of any Roman aqueduct ran underground, with elevated arcades reserved for valleys and marshes.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Roman surveyors used the chorobates to measure both horizontal distance and water temperature.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph C mentions that the chorobates established gentle gradients using a water trough and plumb bobs, but makes no mention of measuring water temperature.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Inverted siphons required less quarrying and masonry work than tall stone arcades in very deep valleys.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph D states that although siphons were technically demanding, they saved decades of quarrying and masonry labour.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Roman aqueducts transported water across the landscape using only ______.",
        options_json: null,
        correct_answer: "gravity",
        explanation: "Paragraph A explains that Roman engineers transported fresh spring water across rugged landscapes using nothing more than gravity.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Underground channels protected the water supply from evaporation, contamination, and deliberate interference during ______.",
        options_json: null,
        correct_answer: "military sieges",
        explanation: "Paragraph B notes that subterranean trenches and tunnels shielded water from intentional tampering during military sieges.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "If an aqueduct channel was built with too shallow a gradient, ______ would accumulate and block the flow.",
        options_json: null,
        correct_answer: "silt",
        explanation: "Paragraph C states that if a channel sloped too shallowly, silt would settle and choke the conduit.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "The waterproof mortar called opus signinum included lime, sand, and crushed ______.",
        options_json: null,
        correct_answer: "terracotta tiles",
        explanation: "Paragraph E specifies that opus signinum combined lime, sand, and crushed terracotta tiles to form a waterproof lining.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Workers climbed down vertical shafts known as ______ to remove mineral crusts from the channels.",
        options_json: null,
        correct_answer: "putei",
        explanation: "Paragraph E states that maintenance crews entered inspection shafts called putei to chip away mineral deposits.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how water was allocated among different groups of urban users during shortages?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "F",
        explanation: "Paragraph F describes the castellum divisorium, the three priority tiers, and how sluice gates restricted domestic pipes during droughts.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the risks associated with incorrect channel slopes?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Paragraph C details how overly steep slopes eroded mortar while overly shallow slopes allowed silt to choke the conduit.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why were inverted siphons considered technically challenging to build?",
        options_json: [
          "They required rare wooden beams from distant forests.",
          "They had to withstand extreme water pressure at the bottom of valleys.",
          "They could only function when paired with electric pumps.",
          "They caused rapid mineral buildup inside stone arcades.",
        ],
        correct_answer: "They had to withstand extreme water pressure at the bottom of valleys.",
        explanation: "Paragraph D explains that siphons were technically demanding because of immense water pressure at the valley floor.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "According to Frontinus, which group received top priority in Rome's water distribution system?",
        options_json: [
          "Paying private households",
          "Imperial baths",
          "Public fountains",
          "Agricultural estates",
        ],
        correct_answer: "Public fountains",
        explanation: "Paragraph F cites Frontinus, noting that the castellum divisorium prioritized public fountains first, imperial baths second, and private households third.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-07-p2",
    passage_title: "Mycorrhizal Fungi and Forest Networks",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
Walk through an old-growth temperate woodland and the forest floor appears quiet and static. Beneath the leaf litter, however, lies a dense, living lattice of microscopic fungal threads called hyphae. Over ninety percent of terrestrial plant species form symbiotic partnerships with these fungi—associations known as mycorrhizae, derived from the Greek words for fungus and root. Far from being passive soil inhabitants, mycorrhizal fungi act as biological brokers that shape plant survival, nutrient cycling, and ecosystem resilience.

Paragraph B
The exchange at the heart of this symbiosis is remarkably balanced. Because fungi lack chlorophyll, they cannot manufacture their own sugars from sunlight. Instead, host trees allocate between ten and thirty percent of their photosynthetically fixed carbon to their fungal partners. In return, the gossamer-thin hyphae—far finer than any plant root hair—explore microscopic soil pores, extracting phosphorus, nitrogen, and trace minerals that the tree's thicker roots could never reach alone.

Paragraph C
Beyond mineral nutrition, hyphal networks physically link the root systems of neighbouring trees, sometimes even across different species. In the late 1990s, forest ecologist Suzanne Simard used radioactive carbon isotopes to demonstrate that shaded Douglas fir seedlings received carbon compounds from sunlit paper birch trees via shared mycorrhizal conduits. Such findings popularized the phrase 'Wood Wide Web', although researchers caution that the metaphor can oversimplify complex subterranean dynamics.

Paragraph D
Large, deeply rooted canopy trees—often termed 'mother trees' or hub trees—frequently host dozens of distinct fungal species and connect to hundreds of younger saplings. Isotope-tracing experiments suggest that when hub trees are stressed by drought or insect attack, they can release chemical warning signals or pulses of carbon through the fungal network. Neighbouring seedlings primed by these biochemical cues often upregulate their own defensive enzymes before pests arrive.

Paragraph E
Yet fungal networks are not purely altruistic communes. Recent ecological studies reveal that mycorrhizal fungi behave like self-interested market traders, hoarding phosphorus in regions of scarcity and demanding higher carbon payments from host plants before releasing it. Moreover, certain non-photosynthetic plants, such as the ghostly white Indian pipe (Monotropa uniflora), hijack the network altogether, siphoning sugars from nearby trees through fungal intermediaries while offering nothing in return.

Paragraph F
Commercial forestry practices have historically overlooked these underground alliances. Clear-cutting a stand of mature trees, followed by mechanical soil churning and herbicide application, severs hyphal webs and reduces fungal biodiversity for decades. When nursery-grown seedlings are planted into sterilized soil without compatible fungal spores, their mortality rates spike—even when chemical fertilizers are applied generously.

Paragraph G
Consequently, sustainable silviculture increasingly emphasizes retaining biological legacies. Leaving scattered 'retention trees' standing during harvests preserves living root systems that shelter diverse fungal inoculants for the next generation of saplings. As climate change intensifies droughts and heatwaves, protecting these subterranean partnerships may prove just as critical to forest adaptation as selecting drought-tolerant tree varieties.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "More than ninety percent of land-based plant species participate in mycorrhizal partnerships.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that over ninety percent of terrestrial plant species form symbiotic partnerships with mycorrhizal fungi.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Fungi produce a small fraction of their own sugars through photosynthesis in shallow soil.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explicitly states that fungi lack chlorophyll and cannot manufacture their own sugars from sunlight.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Suzanne Simard's 1990s experiments were conducted in tropical rainforests in South America.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph C mentions Simard's work with Douglas fir seedlings and paper birch trees, but does not state the geographic location of the experiments.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Monotropa uniflora contributes nitrogen to neighbouring trees in exchange for carbon.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph E states that Monotropa uniflora hijacks the network, siphoning sugars from nearby trees while offering nothing in return.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Trees supply their fungal partners with up to thirty percent of their fixed ______.",
        options_json: null,
        correct_answer: "carbon",
        explanation: "Paragraph B notes that host trees allocate between ten and thirty percent of their photosynthetically fixed carbon to their fungal partners.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Because hyphae are thinner than root hairs, they can penetrate tiny ______ to absorb phosphorus and nitrogen.",
        options_json: null,
        correct_answer: "soil pores",
        explanation: "Paragraph B explains that hyphae explore microscopic soil pores to extract phosphorus, nitrogen, and trace minerals.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "When hub trees experience drought or pest damage, they may transmit chemical ______ to warn nearby saplings.",
        options_json: null,
        correct_answer: "warning signals",
        explanation: "Paragraph D states that stressed hub trees can release chemical warning signals or pulses of carbon through the fungal network.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Modern forestry methods aim to leave ______ in place so that fungal inoculants survive after logging.",
        options_json: null,
        correct_answer: "retention trees",
        explanation: "Paragraph G explains that leaving scattered retention trees standing during harvests preserves living root systems and fungal inoculants.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph compares mycorrhizal fungi to self-interested traders rather than purely cooperative partners?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "E",
        explanation: "Paragraph E describes fungi behaving like self-interested market traders that hoard phosphorus and demand higher carbon payments.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why artificially fertilized seedlings often struggle when planted in disturbed ground?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "Paragraph F notes that clear-cutting severs hyphal webs and that seedlings planted in sterilized soil suffer high mortality despite chemical fertilizers.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph introduces the Greek origin of the term 'mycorrhizae'?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "A",
        explanation: "Paragraph A states that mycorrhizae is derived from the Greek words for fungus and root.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How did Suzanne Simard track the movement of carbon between paper birch and Douglas fir trees?",
        options_json: [
          "By measuring soil moisture levels around each trunk",
          "By using radioactive carbon isotopes",
          "By staining fungal hyphae with fluorescent dye",
          "By weighing annual ring growth in felled timber",
        ],
        correct_answer: "By using radioactive carbon isotopes",
        explanation: "Paragraph C states that Simard used radioactive carbon isotopes to demonstrate carbon transfer from birch trees to Douglas fir seedlings.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What effect do biochemical cues from stressed hub trees have on neighbouring seedlings?",
        options_json: [
          "They cause the seedlings to shed their leaves prematurely.",
          "They stimulate the seedlings to increase production of defensive enzymes.",
          "They prevent the seedlings from absorbing nitrogen.",
          "They sever the seedlings' connections to the fungal network.",
        ],
        correct_answer: "They stimulate the seedlings to increase production of defensive enzymes.",
        explanation: "Paragraph D notes that seedlings primed by biochemical cues often upregulate their own defensive enzymes before pests arrive.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-07-p3",
    passage_title: "Game Theory in Climate Negotiations",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
International climate summits often resemble high-stakes diplomatic theatre, yet beneath the speeches lies a stark mathematical dilemma. Because greenhouse gases mix uniformly in the global atmosphere, a tonne of carbon dioxide abated in Berlin or Jakarta benefits every nation equally, regardless of where the reduction occurs. Economists classify climate stability as a classic global public good: non-excludable and non-rivalrous. Precisely because no country can be barred from enjoying a cooler planet, individual states face a powerful temptation to 'free-ride' on the costly decarbonization efforts of others.

Paragraph B
In formal game theory, this impasse is frequently modelled as a multi-player Prisoner's Dilemma. Each nation faces a binary choice: cooperate by cutting emissions aggressively, or defect by continuing business-as-usual fossil-fuel growth. While collective cooperation yields the highest shared payoff—averting catastrophic warming—each individual government is tempted to defect, reaping the benefits of global restraint while avoiding domestic industrial disruption. When every actor follows this narrowly rational calculus, the equilibrium outcome is mutual defection and runaway climate risk.

Paragraph C
Yet framing climate diplomacy solely as a one-shot Prisoner's Dilemma overlooks crucial temporal and institutional realities. Negotiations are repeated interactions, not isolated encounters. In iterated games, strategies such as 'tit-for-tat' or conditional cooperation can sustain compliance, provided participants value future payoffs sufficiently—a parameter economists call the discount factor. Governments with short electoral horizons, however, often apply steep discount rates, prioritizing immediate GDP growth over damages that will materialize decades later.

Paragraph D
To escape the free-rider trap, game theorists such as William Nordhaus have proposed replacing voluntary pledges with 'climate clubs'. Unlike the 2015 Paris Agreement, which relies on non-binding Nationally Determined Contributions and reputational peer pressure, a climate club pairs ambitious emissions targets with a uniform border carbon tariff levied against non-members. By imposing tangible economic penalties on outsiders, the club alters the payoff matrix so that joining and complying becomes cheaper than remaining outside.

Paragraph E
Nevertheless, border tariffs introduce their own strategic hazards. Developing economies argue that uniform carbon duties function as disguised protectionism, penalizing nations that lack affordable clean-tech capital while ignoring the historical emissions accumulated by industrialized states. If targeted countries retaliate with counter-tariffs on agricultural or manufactured goods, the resulting trade war could fracture diplomatic trust and derail technology transfer altogether.

Paragraph F
A complementary strand of game-theoretic research highlights the power of 'issue linkage' and side payments. Rather than negotiating emissions in isolation, coalitions can bundle climate commitments with preferential access to green financing, patent pools, or debt-for-nature swaps. When wealthy nations subsidize grid modernization in emerging markets, they effectively shift the game from a Prisoner's Dilemma to a 'Stag Hunt'—a coordination game in which mutual cooperation becomes stable once participants trust that partners will follow through.

Paragraph G
Technological tipping points further reshape strategic incentives. As solar, wind, and battery manufacturing scale up, unit costs fall along steep learning curves, eroding the economic penalty of early adoption. Once clean technologies achieve cost parity with coal and gas, decarbonization ceases to be a sacrificial public good and transforms into a competitive race for industrial leadership. At that threshold, laggard nations risk stranded assets and lost export markets rather than gaining a free-rider advantage.

Paragraph H
Ultimately, game theory does not prescribe a single diplomatic blueprint; rather, it clarifies why goodwill alone rarely suffices. Durable climate governance requires institutional designs that reshape incentives, lengthen political time horizons, and lower the upfront cost of clean transitions. Only when domestic self-interest and planetary stewardship align in the payoff matrix can international treaties move beyond aspirational rhetoric toward enforceable action.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "A reduction in carbon dioxide emissions in one country provides climate benefits restricted mainly to that nation.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that because greenhouse gases mix uniformly, a tonne of CO2 abated in one place benefits every nation equally.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "In a one-shot Prisoner's Dilemma, mutual defection is the equilibrium outcome when all players pursue narrow self-interest.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B explains that when every actor follows the narrowly rational calculus to defect, the equilibrium outcome is mutual defection.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Governments with short electoral cycles tend to place greater weight on long-term climate damages than on immediate economic growth.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C states the opposite: governments with short electoral horizons apply steep discount rates, prioritizing immediate GDP growth over future damages.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "The 2015 Paris Agreement imposes mandatory financial fines on countries that miss their emissions targets.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph D notes that the 2015 Paris Agreement relies on non-binding Nationally Determined Contributions and reputational peer pressure, unlike a climate club with tariffs.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "William Nordhaus received the Nobel Prize specifically for designing the Paris Agreement's border tariff clause.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph D credits William Nordhaus with proposing climate clubs, but neither mentions a Nobel Prize nor attributes any Paris Agreement clause to him.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Economists describe climate stability as a global ______ because no nation can be excluded from benefiting from it.",
        options_json: null,
        correct_answer: "public good",
        explanation: "Paragraph A classifies climate stability as a classic global public good: non-excludable and non-rivalrous.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "In repeated games, the extent to which players value future outcomes is measured by the ______.",
        options_json: null,
        correct_answer: "discount factor",
        explanation: "Paragraph C states that whether participants value future payoffs sufficiently is a parameter economists call the discount factor.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "By linking climate pledges to green financing or patent access, nations can convert a Prisoner's Dilemma into a coordination game called a ______.",
        options_json: null,
        correct_answer: "Stag Hunt",
        explanation: "Paragraph F explains that subsidizing grid modernization shifts the game from a Prisoner's Dilemma to a Stag Hunt.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Countries that delay adopting clean energy after it reaches cost parity face the danger of ______.",
        options_json: null,
        correct_answer: "stranded assets",
        explanation: "Paragraph G notes that once clean technologies achieve cost parity, laggard nations risk stranded assets and lost export markets.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph outlines the objections raised by developing nations against carbon border tariffs?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation: "Paragraph E details how developing economies view uniform carbon duties as disguised protectionism that ignores historical emissions.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how falling renewable energy costs change climate action from a sacrifice into a competitive advantage?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation: "Paragraph G discusses technological tipping points and learning curves that turn decarbonization into a competitive race for industrial leadership.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How does a 'climate club' alter the strategic incentives of hesitant nations?",
        options_json: [
          "By offering unconditional cash grants to fossil-fuel exporters",
          "By charging uniform border carbon tariffs on non-members",
          "By eliminating all international trade in manufactured goods",
          "By allowing members to exceed emissions limits during recessions",
        ],
        correct_answer: "By charging uniform border carbon tariffs on non-members",
        explanation: "Paragraph D explains that a climate club pairs ambitious targets with a uniform border carbon tariff levied against non-members, making compliance cheaper than staying outside.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What is the primary purpose of 'issue linkage' in climate negotiations?",
        options_json: [
          "To separate environmental treaties from financial discussions",
          "To bundle emissions commitments with tangible economic or technological benefits",
          "To replace international summits with bilateral trade disputes",
          "To force developing countries to abandon grid modernization",
        ],
        correct_answer: "To bundle emissions commitments with tangible economic or technological benefits",
        explanation: "Paragraph F defines issue linkage as bundling climate commitments with preferential access to green financing, patent pools, or debt-for-nature swaps.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What overall conclusion does the author draw in Paragraph H?",
        options_json: [
          "Game theory proves that international climate treaties are destined to fail.",
          "Goodwill alone is sufficient to guarantee compliance with emissions targets.",
          "Effective climate governance must align national self-interest with planetary goals.",
          "Technological innovation has made international negotiations completely obsolete.",
        ],
        correct_answer: "Effective climate governance must align national self-interest with planetary goals.",
        explanation: "Paragraph H concludes that durable governance requires institutional designs that align domestic self-interest and planetary stewardship in the payoff matrix.",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 8
  // =========================================================================
  {
    passage_group_id: "ielts-r-08-p1",
    passage_title: "History of Natural Dyes and the Indigo Trade",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Long before synthetic aniline dyes transformed textile manufacturing in the mid-nineteenth century, colour was a luxury extracted painstakingly from roots, insects, molluscs, and leaves. Among all natural pigments, few commanded greater prestige or commercial rivalry than indigo. Derived primarily from the tropical shrub Indigofera tinctoria, this deep, lightfast blue resisted fading even after repeated washing and exposure to bright sunlight, making it indispensable for royal robes, naval uniforms, and everyday workwear alike.

Paragraph B
Extracting indigo pigment from green leaves required an intricate biochemical process rather than simple boiling. Harvested leaves were submerged in brick-lined steeping vats filled with water, where natural enzymes broke down a colourless precursor compound called indican into indoxyl. Workers then agitated the liquid vigorously with wooden paddles—a gruelling task often performed waist-deep in the fermenting brew—to introduce oxygen, which converted indoxyl into insoluble blue indigo particles that settled as sludge at the bottom.

Paragraph C
In antiquity, Indian artisans perfected this fermentation technique so thoroughly that Roman merchants referred to the imported pigment as indicum, meaning 'from India'. Because overland transport across Persia and the Levant was slow and heavily taxed, solid indigo cakes arrived in medieval Europe as an astronomical luxury. European dyers instead relied on a local temperate plant, woad (Isatis tinctoria), which yielded the same blue molecule but in far lower concentrations.

Paragraph D
When Portuguese navigators opened direct maritime routes around the Cape of Good Hope in 1498, inexpensive, high-purity Indian indigo flooded European ports. Alarmed woad growers in Germany, France, and England lobbied their rulers to outlaw the foreign pigment, denouncing it as 'the devil's dye' that allegedly corroded wool fibres and poisoned dyers. Despite harsh edicts—including a 1577 German imperial decree threatening violators with execution—tailors continued smuggling indigo because its brilliance outshone woad at a fraction of the cost.

Paragraph E
By the eighteenth century, European colonial powers shifted indigo cultivation to plantations in the Caribbean and the American South, notably South Carolina. There, enslaved labourers cleared swamps, tended delicate seedlings, and operated steaming extraction vats under brutal conditions. Meanwhile, in nineteenth-century Bengal, British planters coerced peasant farmers into dedicating fertile rice fields to indigo under exploitative debt contracts, sparking the 1859 Indigo Revolt—a watershed agrarian protest that eventually forced colonial authorities to abolish compulsory cultivation.

Paragraph F
The centuries-old natural indigo industry collapsed within two decades after German chemist Adolf von Baeyer synthesized the pigment in 1880 and industrial chemists scaled up coal-tar production by 1897. Today, virtually all blue jeans owe their colour to petroleum-derived synthetic indigo. Nevertheless, a quiet revival of botanical indigo is underway among artisan textile studios and sustainable fashion labels seeking non-toxic, biodegradable alternatives to petrochemical wastewater.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Natural indigo was valued partly because it kept its colour well in sunlight and after washing.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that indigo resisted fading even after repeated washing and exposure to bright sunlight.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Indigo pigment could be extracted simply by boiling the harvested leaves in fresh water.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explains that extracting indigo required an intricate biochemical process of steeping, enzymatic breakdown, and oxygenation rather than simple boiling.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Woad produced the exact same blue chemical molecule as Indigofera tinctoria, though in smaller amounts.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C notes that European woad yielded the same blue molecule as Indian indigo, but in far lower concentrations.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Adolf von Baeyer originally intended his 1880 chemical synthesis to produce medical antiseptics rather than dye.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph F mentions that Adolf von Baeyer synthesized indigo in 1880, but gives no information about whether he originally intended to make medical antiseptics.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "During steeping, natural enzymes converted a colourless substance called ______ into indoxyl.",
        options_json: null,
        correct_answer: "indican",
        explanation: "Paragraph B states that natural enzymes broke down a colourless precursor compound called indican into indoxyl.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "To turn indoxyl into solid blue particles, workers stirred the liquid with wooden paddles to introduce ______.",
        options_json: null,
        correct_answer: "oxygen",
        explanation: "Paragraph B explains that workers agitated the liquid to introduce oxygen, which converted indoxyl into insoluble blue indigo particles.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Roman traders named the imported blue pigment ______ after its country of origin.",
        options_json: null,
        correct_answer: "indicum",
        explanation: "Paragraph C notes that Roman merchants referred to the imported pigment as indicum, meaning 'from India'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "In South Carolina and the Caribbean, indigo plantations relied on the forced labour of ______.",
        options_json: null,
        correct_answer: "enslaved labourers",
        explanation: "Paragraph E states that in the Caribbean and American South, enslaved labourers cleared swamps, tended seedlings, and operated extraction vats.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Modern blue jeans are almost entirely coloured using ______ made from petroleum.",
        options_json: null,
        correct_answer: "synthetic indigo",
        explanation: "Paragraph F states that today, virtually all blue jeans owe their colour to petroleum-derived synthetic indigo.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes European attempts to ban imported indigo in order to protect local farmers?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "D",
        explanation: "Paragraph D recounts how woad growers lobbied rulers to outlaw foreign indigo, calling it 'the devil's dye', leading to bans such as the 1577 German decree.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph covers the 1859 uprising of peasant farmers in Bengal?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "E",
        explanation: "Paragraph E describes how exploitative debt contracts in Bengal sparked the 1859 Indigo Revolt.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why did medieval European tailors continue using indigo even after it was banned?",
        options_json: [
          "Woad plants had died out across northern Europe.",
          "Indigo produced brighter colour at a much lower cost than woad.",
          "The 1577 imperial decree applied only to silk weavers.",
          "Indigo was legally required for all military uniforms.",
        ],
        correct_answer: "Indigo produced brighter colour at a much lower cost than woad.",
        explanation: "Paragraph D explains that tailors continued smuggling indigo because its brilliance outshone woad at a fraction of the cost.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What is driving the contemporary revival of botanical indigo mentioned in Paragraph F?",
        options_json: [
          "A global shortage of petroleum for chemical factories",
          "Demand from sustainable fashion labels for biodegradable, non-toxic dyes",
          "New international laws banning synthetic blue jeans",
          "Higher lightfastness of plant dyes compared with coal-tar pigments",
        ],
        correct_answer: "Demand from sustainable fashion labels for biodegradable, non-toxic dyes",
        explanation: "Paragraph F notes that artisan textile studios and sustainable fashion labels are reviving botanical indigo as a non-toxic, biodegradable alternative.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-08-p2",
    passage_title: "Acoustic Ecology and Ocean Noise Pollution",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
Because sunlight penetrates barely two hundred metres into the open ocean, marine organisms inhabit a sensory world dominated not by sight, but by sound. Acoustic waves travel roughly four times faster in seawater than in air, allowing low-frequency whale calls to propagate across entire ocean basins. For millions of years, the underwater soundscape consisted solely of geophony—the crash of waves, shifting sea ice, and undersea earthquakes—and biophony, the rich chorus of snapping shrimp, croaking fish, and singing cetaceans.

Paragraph B
Over the past century, however, human industrialization has injected a relentless third layer—anthropophony—into the marine environment. Commercial container vessels, oil-and-gas seismic airgun surveys, naval sonar exercises, and offshore wind-turbine pile driving have raised ambient low-frequency ocean noise by roughly three decibels per decade along major shipping corridors. Because the decibel scale is logarithmic, an increase of ten decibels represents a tenfold surge in acoustic intensity, dramatically shrinking the acoustic horizon over which marine animals can communicate.

Paragraph C
This phenomenon, known to bioacousticians as acoustic masking, strikes hardest at baleen whales such as blue, fin, and North Atlantic right whales. Their low-frequency contact calls—typically between fifteen and one hundred hertz—overlap directly with the propeller cavitation rumble of cargo ships. Studies comparing contemporary whale vocalizations with recordings from the 1960s reveal that blue whales off California have lowered the pitch of their songs, while right whales in busy shipping lanes must call louder or abandon feeding grounds to find partners.

Paragraph D
Acute, high-intensity sound bursts pose even more immediate physiological hazards. Seismic airguns, towed behind exploration vessels to map subseafloor oil reserves, fire compressed air blasts exceeding 250 decibels every ten seconds for weeks on end. Such shockwaves can rupture the delicate sensory hair cells of fish, disorient squid, and cause temporary or permanent hearing threshold shifts in dolphins. In several documented mass strandings, naval mid-frequency sonar has triggered panic-driven rapid ascents in deep-diving beaked whales, resulting in fatal decompression-like gas bubbles in their tissues.

Paragraph E
Even sessile invertebrates and larval organisms are not immune. Reef-building coral larvae and juvenile fish rely on the crackling biophony of healthy reefs to navigate back from the open ocean and settle onto suitable habitats. When boat traffic drowns out those natural acoustic cues, larvae swim past viable reefs or settle in degraded areas, subtly undermining reef recovery long after bleaching events have subsided.

Paragraph F
Encouragingly, unlike persistent chemical pollutants such as polychlorinated biphenyls or microplastics, ocean noise vanishes the instant its source is quieted. Marine engineers have already demonstrated that redesigning ship propellers to minimize cavitation bubbles, isolating engine mounts, and reducing cruising speeds by just ten percent can cut underwater radiated noise by up to forty percent while simultaneously lowering fuel consumption and carbon emissions.

Paragraph G
Regulatory momentum is slowly catching up with these engineering solutions. The International Maritime Organization has issued voluntary quieting guidelines for commercial fleets, and several coastal ports—including Vancouver and Seattle—now offer reduced harbour fees to vessels certified as acoustically quiet. Protecting the ocean's acoustic ecology, researchers argue, requires treating sound not as an invisible byproduct, but as a manageable form of habitat pollution.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Sound waves move approximately four times more quickly through seawater than through air.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that acoustic waves travel roughly four times faster in seawater than in air.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "A ten-decibel rise in underwater noise corresponds to a doubling of acoustic intensity.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B explains that because the decibel scale is logarithmic, an increase of ten decibels represents a tenfold surge in acoustic intensity, not a doubling.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Baleen whale calls occur at frequencies that overlap with noise from cargo ship propellers.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C states that baleen whales' low-frequency contact calls overlap directly with the propeller cavitation rumble of cargo ships.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "The International Maritime Organization has already made underwater noise limits legally mandatory for all cargo ships.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph G specifies that the International Maritime Organization has issued voluntary quieting guidelines, not legally mandatory limits.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Vancouver and Seattle were the first cities in the world to ban seismic airgun surveys near their harbours.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph G notes that Vancouver and Seattle offer reduced harbour fees to acoustically quiet vessels, but says nothing about banning seismic airgun surveys.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Natural underwater sounds from waves, sea ice, and earthquakes are collectively termed ______.",
        options_json: null,
        correct_answer: "geophony",
        explanation: "Paragraph A defines geophony as the crash of waves, shifting sea ice, and undersea earthquakes.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "The drowning out of marine animal communication by shipping noise is referred to as ______.",
        options_json: null,
        correct_answer: "acoustic masking",
        explanation: "Paragraph C introduces the term acoustic masking for how shipping noise interferes with baleen whale communication.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Rapid ascents triggered by naval sonar have caused fatal ______ inside the tissues of deep-diving beaked whales.",
        options_json: null,
        correct_answer: "gas bubbles",
        explanation: "Paragraph D reports that panic-driven rapid ascents in beaked whales resulted in fatal decompression-like gas bubbles in their tissues.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Slowing commercial ships by ten percent can reduce radiated noise by up to forty percent while also cutting ______.",
        options_json: null,
        correct_answer: "fuel consumption",
        explanation: "Paragraph F states that reducing cruising speeds by ten percent cuts underwater noise by up to forty percent while simultaneously lowering fuel consumption and carbon emissions.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how noise pollution disrupts the settlement of young coral and reef fish?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "E",
        explanation: "Paragraph E details how boat traffic drowns out reef biophony, preventing coral larvae and juvenile fish from navigating back to healthy reefs.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph contrasts ocean noise with persistent chemical pollutants?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "Paragraph F contrasts ocean noise, which vanishes the instant its source is quieted, with persistent pollutants like polychlorinated biphenyls and microplastics.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How have blue whales off the coast of California responded to rising shipping noise since the 1960s?",
        options_json: [
          "They have stopped vocalizing altogether during daylight hours.",
          "They have lowered the pitch of their songs.",
          "They have migrated permanently to Arctic waters.",
          "They have switched to high-frequency echolocation clicks.",
        ],
        correct_answer: "They have lowered the pitch of their songs.",
        explanation: "Paragraph C states that studies comparing contemporary calls with 1960s recordings reveal blue whales off California have lowered the pitch of their songs.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What financial incentive do ports such as Vancouver and Seattle use to encourage quieter shipping?",
        options_json: [
          "Free fuel subsidies for electric container vessels",
          "Lower harbour fees for ships certified as acoustically quiet",
          "Cash fines levied on vessels exceeding 250 decibels",
          "Tax exemptions for companies that relocate away from shipping lanes",
        ],
        correct_answer: "Lower harbour fees for ships certified as acoustically quiet",
        explanation: "Paragraph G notes that Vancouver and Seattle offer reduced harbour fees to vessels certified as acoustically quiet.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-08-p3",
    passage_title: "Metacognition and the Illusion of Competence",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
Students preparing for high-stakes examinations frequently spend hours re-reading highlighted textbooks and reviewing neatly formatted lecture slides. When asked how well they have mastered the material, most express brisk confidence. Yet on examination day, that sense of readiness often evaporates. Cognitive psychologists refer to this disconnect between perceived mastery and actual recall as the 'illusion of competence'—a systematic failure of metacognition, or the brain's capacity to monitor and regulate its own learning processes.

Paragraph B
At the root of this miscalibration lies a cognitive shortcut known as processing fluency. As a learner reads a passage a second or third time, the brain processes the familiar words more rapidly and effortlessly than on the initial encounter. Crucially, the metacognitive monitor misinterprets this ease of recognition as evidence of durable memory storage. In reality, recognition—knowing that a concept looks familiar when it sits in front of you—relies on entirely different neural pathways from free recall, which requires reconstructing information without external cues.

Paragraph C
Empirical studies consistently expose how misleading fluency can be. In a landmark experiment by Jeffrey Karpicke and Henry Roediger, university students studied foreign-language vocabulary under four conditions: repeated studying, repeated testing, or hybrid schedules. Immediately after the study phase, participants who spent the entire session re-reading predicted they would remember far more words a week later than those who struggled through repeated recall tests. Yet one week later, the tested group outperformed the re-reading group by more than fifty percentage points.

Paragraph D
Psychologist Robert Bjork formalized this paradox under the concept of 'desirable difficulties'. Learning strategies that feel awkward, slow, and error-prone during practice—such as spaced repetition, interleaving distinct problem types, and self-testing—compel the brain to exert retrieval effort. That effort strengthens synaptic pathways and builds multiple retrieval routes. Conversely, massed practice ('cramming') and blocked repetition feel smooth and productive in the moment precisely because they keep information perched temporarily in working memory, yielding rapid forgetting once the session ends.

Paragraph E
The illusion of competence is not confined to classrooms; it also distorts professional expertise and everyday decision-making. In 1999, social psychologists David Dunning and Justin Kruger demonstrated that individuals scoring in the bottom quartile on tests of logic, grammar, and humour dramatically overestimated their percentile rank. Because the very skills required to produce a competent answer are often the same skills needed to evaluate one's own performance, novices suffer a 'double burden': they make mistakes and lack the metacognitive calibration to recognize them.

Paragraph F
Even seasoned professionals fall prey to fluency traps, particularly in the era of frictionless digital information. Searching a medical symptom or coding syntax online delivers instant, fluent explanations that users unconsciously conflate with internalized knowledge—a phenomenon researchers term 'the Google effect' or transactive memory overextension. When internet access is removed, participants who recently searched for trivia answers still rate their unaided general knowledge higher than control groups, mistaking the search engine's competence for their own.

Paragraph G
Correcting metacognitive blind spots requires replacing passive familiarity checks with objective diagnostic feedback. Educational interventions that train learners to make 'delayed judgements of learning'—waiting twenty-four hours after studying before estimating how well they know a topic—dramatically improve calibration accuracy. By forcing the learner to attempt retrieval after working memory has cleared, delayed self-testing strips away the artificial glow of recent exposure.

Paragraph H
Ultimately, cultivating accurate metacognition demands a shift in how learners interpret mental struggle. Rather than treating hesitation and retrieval failure during practice as signs of inadequacy, effective learners learn to view them as diagnostic signals pinpointing exactly where memory traces remain fragile. In an era saturated with effortless summaries and algorithmic answers, the willingness to test oneself—and confront what one does not yet know—remains the surest safeguard against the illusion of competence.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Metacognition refers to the brain's ability to oversee and adjust its own learning.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A defines metacognition as the brain's capacity to monitor and regulate its own learning processes.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Recognition and free recall depend on identical neural pathways in the human brain.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that recognition relies on entirely different neural pathways from free recall.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "In Karpicke and Roediger's study, students who spent all their time re-reading accurately predicted their superior long-term performance.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C shows that re-readers predicted they would remember more, yet one week later the tested group outperformed them by over fifty percentage points.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Robert Bjork originally developed his theory of desirable difficulties while coaching Olympic athletes.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph D credits Robert Bjork with formalizing the concept of desirable difficulties, but makes no mention of Olympic athletes.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "People who use search engines for trivia questions tend to rate their own unaided knowledge higher afterward, even without internet access.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph F states that when internet access is removed, participants who recently searched for trivia still rate their unaided general knowledge higher than control groups.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Re-reading familiar text creates a misleading sense of ease known as ______.",
        options_json: null,
        correct_answer: "processing fluency",
        explanation: "Paragraph B explains that at the root of this miscalibration lies a cognitive shortcut known as processing fluency.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "According to Robert Bjork, strategies like spaced repetition and self-testing are effective because they force the brain to exert ______.",
        options_json: null,
        correct_answer: "retrieval effort",
        explanation: "Paragraph D states that desirable difficulties compel the brain to exert retrieval effort, strengthening synaptic pathways.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Dunning and Kruger observed that low-performing individuals suffer a ______ because they lack the skills both to perform well and to spot their own errors.",
        options_json: null,
        correct_answer: "double burden",
        explanation: "Paragraph E explains that novices suffer a double burden: making mistakes and lacking the metacognitive calibration to recognize them.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Waiting a full day before assessing one's mastery is known as making ______.",
        options_json: null,
        correct_answer: "delayed judgements",
        explanation: "Paragraph G notes that training learners to make delayed judgements of learning—waiting twenty-four hours—dramatically improves calibration accuracy.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why cramming feels productive in the short term despite leading to rapid forgetting?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation: "Paragraph D contrasts desirable difficulties with massed practice ('cramming'), which keeps information temporarily in working memory.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph discusses how online search tools can blur the boundary between external information and personal knowledge?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation: "Paragraph F examines 'the Google effect' and how instant online explanations are conflated with internalized knowledge.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "Why do learners often mistake re-reading for genuine mastery?",
        options_json: [
          "Highlighting text physically alters long-term synaptic storage.",
          "The metacognitive monitor confuses smooth recognition with durable memory.",
          "Lecture slides contain fewer errors than printed textbooks.",
          "Free recall requires less mental energy than reading familiar words.",
        ],
        correct_answer: "The metacognitive monitor confuses smooth recognition with durable memory.",
        explanation: "Paragraph B explains that the metacognitive monitor misinterprets processing fluency (ease of recognition) as evidence of durable memory storage.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "How do delayed judgements of learning improve a student's self-assessment?",
        options_json: [
          "They allow students to memorize answers using digital flashcards.",
          "They ensure working memory has cleared so the student must rely on genuine retrieval.",
          "They encourage students to highlight only the most important sentences.",
          "They eliminate the need for any subsequent practice tests.",
        ],
        correct_answer: "They ensure working memory has cleared so the student must rely on genuine retrieval.",
        explanation: "Paragraph G states that delayed self-testing forces retrieval after working memory has cleared, stripping away the artificial glow of recent exposure.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "According to Paragraph H, how should effective learners interpret hesitation during practice?",
        options_json: [
          "As proof that they lack natural aptitude for the subject",
          "As a signal to switch immediately back to passive re-reading",
          "As diagnostic feedback showing which memory traces need strengthening",
          "As an unavoidable symptom of digital information overload",
        ],
        correct_answer: "As diagnostic feedback showing which memory traces need strengthening",
        explanation: "Paragraph H states that effective learners view hesitation and retrieval failure as diagnostic signals pinpointing where memory traces remain fragile.",
        difficulty: "hard",
      },
    ],
  },
  // =========================================================================
  // SET 9
  // =========================================================================
  {
    passage_group_id: "ielts-r-09-p1",
    passage_title: "The Development of Braille Literacy",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Paragraph A
Before the nineteenth century, blind scholars had virtually no independent access to written books. Occasional experiments with carved wooden letters or raised wax tablets proved far too bulky and fragile for everyday reading. In 1784, French philanthropist Valentin Haüy founded the Royal Institute for Blind Youth in Paris and pioneered books printed with enlarged, embossed Roman letters pressed into heavy dampened paper. Yet tracing curved, serifed shapes by fingertip was exhausting and agonizingly slow, and students still had no practical way to write.

Paragraph B
The breakthrough originated unexpectedly on the battlefield. In 1819, French artillery captain Charles Barbier invented 'night writing'—a tactile code of raised dots and dashes designed so soldiers could exchange silent orders in pitch-black trenches without lighting lanterns that would betray their position to enemy snipers. Barbier realized his system might serve blind students and presented it at the Paris institute in 1821. However, his twelve-dot cell represented phonetic sounds rather than standard spelling, lacked punctuation, and was too tall to fit comfortably beneath a single fingertip.

Paragraph C
Among the students testing Barbier's apparatus was twelve-year-old Louis Braille, who had lost his sight in an accident at his father's saddlery workshop at age three. Recognizing both the brilliance and the flaws of night writing, Braille spent the next three years refining the system into a compact six-dot matrix arranged in two vertical columns of three dots. This geometry matched the natural pad of a human index finger, allowing a reader to perceive an entire character in a single touch without sweeping the finger up and down.

Paragraph D
Published in 1829, Braille's system assigned sixty-three distinct dot combinations to the full alphabet, accented vowels, punctuation marks, and mathematical symbols. Crucially, he also adapted the same six-dot grid to represent musical notation, enabling blind musicians—Braille himself was an accomplished church organist—to read and compose complex scores independently. Using a simple metal slate and pointed stylus, learners could punch dots from right to left on the reverse side of thick paper, then flip the sheet to read left to right.

Paragraph E
Despite its elegance, Braille faced fierce institutional resistance. Sighted administrators at the Paris institute feared that an autonomous dot code would isolate blind students from the sighted world, and in 1840 a new director banned Braille books outright, burning existing volumes in the school courtyard. Undeterred, pupils secretly copied texts by night using knitting needles and slate boards. Only in 1854—two years after Louis Braille's death from tuberculosis—did France officially adopt his system.

Paragraph F
Today, Braille remains the cornerstone of tactile literacy worldwide, adapted into more than one hundred languages and integrated seamlessly with modern refreshable Braille displays that connect to smartphones and computers. Even as text-to-speech software has proliferated, literacy advocates emphasize that listening alone cannot replace active reading: Braille equips learners with direct mastery of spelling, punctuation, spatial layout, and independent thought.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Valentin Haüy's embossed Roman-letter books allowed blind students to both read and write effortlessly.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph A states that tracing Haüy's embossed Roman letters was exhausting and slow, and students still had no practical way to write.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Charles Barbier originally created his dot-and-dash code for military communication in the dark.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph B explains that Barbier invented night writing so soldiers could exchange silent orders in pitch-black trenches without lighting lanterns.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Louis Braille lost his eyesight during a childhood illness.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph C states that Louis Braille lost his sight in an accident at his father's saddlery workshop at age three.",
        difficulty: "easy",
      },
      {
        question_type: "tfng",
        question_text: "Louis Braille earned a higher salary as a church organist than as a teacher at the Paris institute.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph D mentions that Braille was an accomplished church organist, but provides no information about his salary.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Barbier's twelve-dot system encoded ______ rather than conventional spelling.",
        options_json: null,
        correct_answer: "phonetic sounds",
        explanation: "Paragraph B notes that Barbier's twelve-dot cell represented phonetic sounds rather than standard spelling.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Louis Braille reduced the character grid to a ______ arranged in two columns of three dots.",
        options_json: null,
        correct_answer: "six-dot matrix",
        explanation: "Paragraph C states that Braille refined the system into a compact six-dot matrix arranged in two vertical columns of three dots.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "In addition to text and mathematics, Braille adapted his dot system for ______.",
        options_json: null,
        correct_answer: "musical notation",
        explanation: "Paragraph D states that Braille adapted the same six-dot grid to represent musical notation.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "After Braille books were banned in 1840, students continued copying texts secretly using ______ and slate boards.",
        options_json: null,
        correct_answer: "knitting needles",
        explanation: "Paragraph E recounts that pupils secretly copied texts by night using knitting needles and slate boards.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Modern refreshable ______ allow users to read digital content from computers and smartphones.",
        options_json: null,
        correct_answer: "Braille displays",
        explanation: "Paragraph F notes that Braille is integrated seamlessly with modern refreshable Braille displays that connect to smartphones and computers.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains why Braille's six-dot layout suited the anatomy of the human fingertip?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "C",
        explanation: "Paragraph C explains that the six-dot geometry matched the natural pad of a human index finger, allowing a reader to perceive an entire character in one touch.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes the official suppression of Braille at the Paris institute?",
        options_json: ["A", "B", "C", "D", "E", "F"],
        correct_answer: "E",
        explanation: "Paragraph E details how a new director banned Braille books in 1840 and burned existing volumes in the courtyard.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What practical problem made Barbier's twelve-dot cell difficult for blind students to read?",
        options_json: [
          "The dots faded quickly on dampened paper.",
          "It was too tall to fit comfortably under a single fingertip.",
          "It required expensive electric embossing machines.",
          "It could only be written in English and Latin.",
        ],
        correct_answer: "It was too tall to fit comfortably under a single fingertip.",
        explanation: "Paragraph B states that Barbier's twelve-dot cell lacked punctuation and was too tall to fit comfortably beneath a single fingertip.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "Why do literacy advocates argue that audio software cannot fully replace Braille?",
        options_json: [
          "Text-to-speech software is incompatible with smartphones.",
          "Braille teaches direct mastery of spelling, punctuation, and spatial layout.",
          "Listening to audio recordings causes faster mental fatigue than tactile reading.",
          "Audio software cannot read mathematical symbols accurately.",
        ],
        correct_answer: "Braille teaches direct mastery of spelling, punctuation, and spatial layout.",
        explanation: "Paragraph F states that listening alone cannot replace active reading because Braille equips learners with direct mastery of spelling, punctuation, spatial layout, and independent thought.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-09-p2",
    passage_title: "Desalination Technologies and Brine Management",
    part_number: 2,
    difficulty: "medium",
    passage_text: `Paragraph A
Although oceans cover more than seventy percent of Earth's surface, over ninety-seven percent of planetary water is too saline for human consumption or agriculture. As population growth, urbanization, and erratic monsoons strain freshwater aquifers across arid regions—from the Arabian Peninsula to California and Australia—municipalities increasingly turn to seawater desalination. Today, more than twenty thousand desalination plants worldwide produce roughly ninety-five million cubic metres of potable water every day, turning coastal deserts into habitable cities.

Paragraph B
Two engineering paradigms dominate commercial desalination: thermal distillation and membrane separation. Multi-stage flash distillation, historically favoured in energy-rich Gulf states, heats seawater inside sequential low-pressure chambers so that a portion flashes into pure steam, leaving dissolved salts behind before condensing on cool coils. While thermally robust and tolerant of turbid coastal water, distillation consumes prodigious quantities of fossil fuel or waste heat from coastal power stations.

Paragraph C
Over the past two decades, reverse osmosis (RO) has overtaken thermal plants in new installations worldwide. In an RO facility, high-pressure pumps force pretreated seawater—typically at fifty-five to eighty bars—against semi-permeable polyamide membranes whose microscopic pores permit water molecules to pass while rejecting ninety-nine percent of dissolved sodium and chloride ions. Modern energy-recovery devices capture pressure from the outgoing reject stream, slashing electricity consumption by nearly half compared with 1980s membrane plants.

Paragraph D
Yet every litre of freshwater extracted leaves behind a concentrated, hypersaline byproduct. Global desalination plants discharge approximately 142 million cubic metres of brine daily—fifty percent more volume than the freshwater they generate. When dense, salt-laden brine—often laced with anti-scalants, copper corrosion products, and residual chlorine—is piped back into shallow coastal waters, it sinks to the seabed like an invisible heavy blanket, suffocating seagrass meadows and depleting dissolved oxygen for bottom-dwelling invertebrates.

Paragraph E
To mitigate marine damage, coastal engineers increasingly deploy submerged multi-port diffusers. Instead of releasing brine through a single sluggish outfall pipe, diffusers angle dozens of high-velocity jets upward into strong offshore currents, rapidly diluting salinity within a few metres of the discharge point. Still, in semi-enclosed basins such as the Persian Gulf or Red Sea, cumulative salt buildup remains a pressing long-term ecological concern.

Paragraph F
An ambitious alternative treats brine not as hazardous waste, but as a mineral ore body—a strategy called 'brine mining' or zero-liquid discharge. Seawater contains dissolved magnesium, lithium, bromine, and rubidium alongside ordinary table salt. Using electrodialysis, selective ion-exchange resins, and solar evaporation ponds, pilot facilities can harvest industrial magnesium hydroxide, battery-grade lithium, and caustic soda—the very chemical desalination plants normally purchase for pre-treatment.

Paragraph G
Ultimately, scaling sustainable desalination hinges on pairing clean electricity with circular brine valorization. Coupling reverse osmosis plants directly to offshore wind or desert solar arrays decouples freshwater security from carbon emissions, while mineral recovery offsets operating costs and protects coastal ecosystems. Without smarter brine management, quenching terrestrial thirst risks quietly salinizing the marine nurseries upon which coastal fisheries depend.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "Worldwide, desalination facilities currently generate approximately ninety-five million cubic metres of drinking water per day.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that more than twenty thousand desalination plants worldwide produce roughly ninety-five million cubic metres of potable water every day.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Reverse osmosis plants require more fossil fuel per litre of water than multi-stage flash distillation.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B and Paragraph C explain that thermal distillation consumes prodigious quantities of fossil fuel, whereas RO with energy-recovery devices has overtaken thermal plants and slashed electricity consumption.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Desalination plants globally produce a greater daily volume of brine than of freshwater.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph D states that global desalination plants discharge approximately 142 million cubic metres of brine daily—fifty percent more volume than the freshwater they generate.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Submerged multi-port diffusers have completely eliminated salinity buildup in the Persian Gulf.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph E notes that even with diffusers, in semi-enclosed basins such as the Persian Gulf or Red Sea, cumulative salt buildup remains a pressing long-term concern.",
        difficulty: "medium",
      },
      {
        question_type: "tfng",
        question_text: "Australia currently operates more zero-liquid-discharge brine-mining plants than any other country.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph A mentions Australia as a region using desalination and Paragraph F discusses brine-mining pilot facilities, but no country ranking is given.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "In reverse osmosis, high-pressure pumps push pretreated seawater through semi-permeable ______.",
        options_json: null,
        correct_answer: "polyamide membranes",
        explanation: "Paragraph C states that high-pressure pumps force pretreated seawater against semi-permeable polyamide membranes.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Dense brine discharged into shallow waters sinks to the seabed and reduces ______ for benthic invertebrates.",
        options_json: null,
        correct_answer: "dissolved oxygen",
        explanation: "Paragraph D explains that dense brine sinks to the seabed, suffocating seagrass meadows and depleting dissolved oxygen for bottom-dwelling invertebrates.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Engineers dilute brine rapidly offshore by releasing high-velocity jets through submerged ______.",
        options_json: null,
        correct_answer: "multi-port diffusers",
        explanation: "Paragraph E states that coastal engineers increasingly deploy submerged multi-port diffusers to angle high-velocity jets into offshore currents.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Extracting valuable elements such as lithium and magnesium from reject streams is known as ______.",
        options_json: null,
        correct_answer: "brine mining",
        explanation: "Paragraph F introduces the strategy of treating brine as a mineral ore body, called 'brine mining' or zero-liquid discharge.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph explains how modern reverse osmosis facilities have reduced their electricity demand?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "C",
        explanation: "Paragraph C notes that modern energy-recovery devices capture pressure from the outgoing reject stream, slashing electricity consumption by nearly half.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph lists specific industrial chemicals and metals that can be recovered from desalination waste?",
        options_json: ["A", "B", "C", "D", "E", "F", "G"],
        correct_answer: "F",
        explanation: "Paragraph F lists magnesium, lithium, bromine, rubidium, industrial magnesium hydroxide, battery-grade lithium, and caustic soda.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why was multi-stage flash distillation historically popular in Gulf states?",
        options_json: [
          "It requires no cooling coils or pressure chambers.",
          "It tolerates cloudy coastal water and pairs well with abundant energy or power-plant waste heat.",
          "It produces zero brine discharge.",
          "It operates without any chemical pre-treatment.",
        ],
        correct_answer: "It tolerates cloudy coastal water and pairs well with abundant energy or power-plant waste heat.",
        explanation: "Paragraph B states that multi-stage flash distillation was favoured in energy-rich Gulf states and is tolerant of turbid coastal water while using fossil fuel or waste heat.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What dual benefit does the author attribute to pairing renewable energy with brine valorization in Paragraph G?",
        options_json: [
          "It eliminates the need for coastal pipelines altogether.",
          "It cuts carbon emissions while offsetting plant operating costs and protecting marine habitats.",
          "It doubles the natural rainfall over coastal deserts.",
          "It allows thermal distillation plants to operate without steam.",
        ],
        correct_answer: "It cuts carbon emissions while offsetting plant operating costs and protecting marine habitats.",
        explanation: "Paragraph G explains that coupling RO to renewables decouples water security from carbon emissions, while mineral recovery offsets operating costs and protects coastal ecosystems.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ielts-r-09-p3",
    passage_title: "Evolutionary Origins of Human Cooperation",
    part_number: 3,
    difficulty: "hard",
    passage_text: `Paragraph A
At first glance, extreme human altruism poses an awkward puzzle for Darwinian natural selection. In most animal species, costly cooperation is tightly restricted to close genetic relatives or tiny, stable pairs. Humans, by contrast, routinely donate blood to anonymous strangers, obey traffic laws when no police are watching, and coordinate in societies numbering millions. How did an ape descended from competitive primates evolve psychological machinery geared toward large-scale, non-kin cooperation?

Paragraph B
The earliest formal answer emerged in 1964, when evolutionary biologist William Hamilton articulated kin selection theory. Hamilton demonstrated mathematically that an allele promoting self-sacrifice can spread if the genetic benefit to relatives, weighted by their degree of relatedness, exceeds the reproductive cost to the actor—a principle summarized as Hamilton's Rule. While kin selection neatly explains why worker bees defend their hive or why parents risk their lives for offspring, it cannot account for generous behaviour directed toward genetically unrelated strangers.

Paragraph C
To explain cooperation among non-relatives, Robert Trivers proposed reciprocal altruism in 1971. If two individuals interact repeatedly, helping a partner today can yield a return favour tomorrow, making mutual aid profitable over time. Yet direct reciprocity is fragile: as group size expands, tracking who helped whom becomes cognitively overwhelming, and opportunists can exploit a partner's initial generosity before vanishing into the crowd.

Paragraph D
Human societies circumvent this scaling barrier through indirect reciprocity—cooperation policed by reputation. When language enabled early humans to gossip, information about an individual's generosity or stinginess could circulate far beyond direct witnesses. Mathematical models developed by Martin Nowak and Karl Sigmund confirm that when people preferentially assist individuals with stellar reputations, maintaining a 'good standing' becomes an adaptive asset that attracts future allies and mates.

Paragraph E
A complementary mechanism, often termed 'altruistic punishment', stabilizes norms even when reputational incentives falter. In laboratory 'public goods games' conducted by Ernst Fehr and Simon Gächter, participants were given money to invest in a shared pot that multiplied contributions before dividing them equally. Initially, most players contributed generously, but contributions collapsed once free-riders realized they could pocket the shared returns without paying in. When researchers introduced an option for players to spend their own money to fine free-riders, cooperation rebounded immediately—even in anonymous, one-shot rounds where punishers could never recoup their personal cost.

Paragraph F
Anthropologists such as Joseph Henrich and Robert Boyd argue that biological evolution alone cannot explain the speed and diversity of human sociality; rather, gene-culture coevolution played a decisive role. Over the past hundred millennia, human groups developed culturally transmitted norms—rituals, food-sharing taboos, and egalitarian ethos—that suppressed individual dominance. Groups possessing cooperative norms outcompeted or absorbed less cohesive neighbours, a process known as cultural group selection, which in turn favoured genetic predispositions for docility, shame, and norm-internalization.

Paragraph G
Comparative studies with our closest living relatives, chimpanzees and bonobos, underscore how early this cooperative divergence begins. Developmental psychologist Michael Tomasello has shown that while human toddlers spontaneously point to inform adults of hidden objects and collaborate effortlessly on shared tasks, young chimpanzees rarely share spoils equally after joint efforts. Humans appear uniquely endowed with 'shared intentionality'—the capacity to form collective goals and commit to joint plans.

Paragraph H
None of this implies that human nature is uniformly benevolent. The very same evolutionary pressures that forged tight-knit, altruistic bands often sharpened hostility toward rival out-groups—a duality researchers call 'parochial altruism'. Understanding both the ancient roots of our cooperative instincts and their tribal boundaries remains essential as humanity confronts global challenges that demand solidarity across every cultural divide.`,
    questions: [
      {
        question_type: "tfng",
        question_text: "In most non-human animals, costly cooperative behaviour is largely confined to genetic kin or small, stable pairs.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph A states that in most animal species, costly cooperation is tightly restricted to close genetic relatives or tiny, stable pairs.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Hamilton's Rule successfully explains why humans frequently donate blood to anonymous strangers.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph B states that while kin selection explains behaviour toward relatives, it cannot account for generous behaviour directed toward genetically unrelated strangers.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Direct reciprocity becomes harder to maintain as social groups grow larger.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "TRUE",
        explanation: "Paragraph C explains that as group size expands, tracking who helped whom becomes cognitively overwhelming, making direct reciprocity fragile.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "In Fehr and Gächter's experiment, participants refused to pay to punish free-riders unless they expected a financial reward afterward.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "FALSE",
        explanation: "Paragraph E reports that players spent their own money to fine free-riders even in anonymous, one-shot rounds where punishers could never recoup their personal cost.",
        difficulty: "hard",
      },
      {
        question_type: "tfng",
        question_text: "Ernst Fehr and Simon Gächter conducted their public goods games across twelve different continents and island nations.",
        options_json: ["TRUE", "FALSE", "NOT GIVEN"],
        correct_answer: "NOT GIVEN",
        explanation: "Paragraph E describes Fehr and Gächter's laboratory public goods games, but does not mention the number of continents or nations involved.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Human groups overcome the limits of direct reciprocity through ______ driven by reputation.",
        options_json: null,
        correct_answer: "indirect reciprocity",
        explanation: "Paragraph D states that human societies circumvent the scaling barrier through indirect reciprocity—cooperation policed by reputation.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "The evolution of ______ allowed early humans to spread reputational information beyond immediate witnesses.",
        options_json: null,
        correct_answer: "language",
        explanation: "Paragraph D notes that when language enabled early humans to gossip, information about generosity or stinginess could circulate beyond direct witnesses.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Henrich and Boyd argue that human sociality was shaped by ______, in which social norms and genetic traits reinforced each other.",
        options_json: null,
        correct_answer: "gene-culture coevolution",
        explanation: "Paragraph F states that anthropologists Joseph Henrich and Robert Boyd argue that gene-culture coevolution played a decisive role.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text: "Michael Tomasello describes the uniquely human ability to form collective goals as ______.",
        options_json: null,
        correct_answer: "shared intentionality",
        explanation: "Paragraph G states that humans appear uniquely endowed with 'shared intentionality'—the capacity to form collective goals and commit to joint plans.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph describes a laboratory game showing how costly punishment restores group cooperation?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation: "Paragraph E details Fehr and Gächter's public goods games where introducing costly fining of free-riders caused cooperation to rebound.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Which paragraph compares the cooperative behaviour of human toddlers with that of young chimpanzees?",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation: "Paragraph G cites Michael Tomasello's comparative studies contrasting human toddlers with young chimpanzees.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "According to Nowak and Sigmund's models in Paragraph D, why does maintaining a good reputation pay off?",
        options_json: [
          "It guarantees immunity from all infectious diseases.",
          "It attracts future allies and mates who preferentially help reputable individuals.",
          "It eliminates the need for spoken language in large cities.",
          "It allows individuals to cheat in public goods games without detection.",
        ],
        correct_answer: "It attracts future allies and mates who preferentially help reputable individuals.",
        explanation: "Paragraph D states that when people preferentially assist individuals with stellar reputations, maintaining a good standing attracts future allies and mates.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What role did 'cultural group selection' play according to Paragraph F?",
        options_json: [
          "It ensured that the most aggressive, dominant individuals always ruled.",
          "It allowed groups with cooperative norms to outcompete less cohesive neighbours, favouring prosocial genetic traits.",
          "It prevented human populations from developing distinct rituals or taboos.",
          "It replaced biological evolution completely after the invention of agriculture.",
        ],
        correct_answer: "It allowed groups with cooperative norms to outcompete less cohesive neighbours, favouring prosocial genetic traits.",
        explanation: "Paragraph F explains that groups with cooperative norms outcompeted or absorbed less cohesive neighbours, favouring genetic predispositions for docility, shame, and norm-internalization.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What does the term 'parochial altruism' in Paragraph H refer to?",
        options_json: [
          "The tendency to cooperate equally with all living species",
          "The combination of strong in-group solidarity with hostility toward rival out-groups",
          "A religious practice restricted to medieval European villages",
          "The gradual disappearance of tribal boundaries in modern nations",
        ],
        correct_answer: "The combination of strong in-group solidarity with hostility toward rival out-groups",
        explanation: "Paragraph H defines parochial altruism as the duality in which pressures that forged tight-knit, altruistic bands also sharpened hostility toward rival out-groups.",
        difficulty: "hard",
      },
    ],
  },
];
