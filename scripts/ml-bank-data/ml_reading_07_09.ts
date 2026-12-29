import type { MlReadingPart } from "./types.ts";

export const ML_READING_07_09: MlReadingPart[] = [
  // =========================================================================
  // PAPER 7
  // =========================================================================
  {
    passage_group_id: "ml-r-07-p1",
    passage_title: "Reimagining Urban Public Transit",
    part_number: 1,
    difficulty: "easy",
    passage_text:
      "As metropolitan populations expand, city planners are rethinking how residents move between residential districts and commercial centers. Traditional bus networks often suffer from unpredictable delays because vehicles share lanes with private cars during peak [1]. To counter this problem, several municipalities have introduced dedicated bus rapid transit corridors, physically separated from general traffic by raised curbs. Early evaluations show that average journey times along these corridors have fallen by nearly thirty percent.\n\n" +
      "Alongside physical infrastructure, digital tools are transforming daily operations. Automated fare gates and contactless smartcards allow passengers to board through multiple doors simultaneously, reducing the time buses spend idling at each [2]. Real-time tracking beacons mounted on vehicles feed arrival estimates to smartphone applications and platform displays, giving riders greater [3] over their morning routines. Meanwhile, municipal depots are gradually retiring diesel fleets in favor of battery-powered [4] that produce zero tailpipe exhaust.\n\n" +
      "Financial sustainability remains a central challenge for transit authorities. Farebox revenue alone rarely covers the full [5] of maintenance, driver salaries, and fleet upgrades. Consequently, some cities pair transit investments with congestion pricing, channeling fees collected from downtown motorists directly into public [6] improvements that benefit the wider community.",
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Complete gap [1] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "hours",
        explanation:
          "The collocation 'peak hours' refers to the busiest commuting periods when road traffic is heaviest.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [2] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "stop",
        explanation:
          "Buses pause to pick up and drop off passengers at each 'stop', and multi-door boarding reduces idling time there.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [3] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "control",
        explanation:
          "'Giving riders greater control over their morning routines' is the natural idiom for predictability and planning.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [4] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "buses",
        explanation:
          "Diesel fleets are being replaced by battery-powered 'buses' that emit no tailpipe exhaust.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [5] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "cost",
        explanation:
          "'The full cost of maintenance, driver salaries, and fleet upgrades' refers to total operating and capital expenses.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [6] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "transit",
        explanation:
          "Fees from congestion pricing are reinvested into 'public transit improvements', matching the passage's topic.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-07-p2",
    passage_title: "Choosing a Coding Bootcamp",
    part_number: 2,
    difficulty: "medium",
    passage_text:
      "Read the descriptions of ten coding bootcamps (A–J) and match each prospective learner (1–8) to the most suitable program.\n\n" +
      "A — CodeForge Full-Stack\n" +
      "A 12-week, full-time in-person program in Tashkent focused on JavaScript, React, and Node.js. Requires passing a basic logic test before admission. Includes guaranteed mock interviews and portfolio reviews with local tech recruiters.\n\n" +
      "B — DataPulse Academy\n" +
      "A 16-week evening and weekend online bootcamp teaching Python, SQL, and machine learning fundamentals. Designed for working professionals; no prior coding experience is needed. Offers deferred tuition paid only after securing a data role.\n\n" +
      "C — CloudBridge Intensive\n" +
      "An 8-week part-time remote course specializing in AWS cloud architecture, Docker, and Kubernetes. Applicants must already have at least one year of software development experience. Tuition is paid upfront with a 10% early-bird discount.\n\n" +
      "D — PixelCraft Studio\n" +
      "A 14-week full-time online bootcamp dedicated to UI/UX design, Figma prototyping, and front-end CSS. Open to complete beginners. Graduates receive six months of one-on-one career coaching.\n\n" +
      "E — FinByte Labs\n" +
      "A 10-week weekend-only in-person workshop covering Java, Spring Boot, and payment-gateway security. Requires basic familiarity with object-oriented programming. Partner banks host a dedicated hiring fair at graduation.\n\n" +
      "F — MobileFirst Cohort\n" +
      "A 12-week full-time hybrid program (three days on campus, two days online) teaching Swift and Kotlin for iOS and Android apps. Beginners are welcome, and scholarships cover 50% of tuition for university students.\n\n" +
      "G — CyberShield Institute\n" +
      "A 14-week evening online program in ethical hacking, network defense, and incident response. Open to beginners with strong troubleshooting habits. Includes exam vouchers for an internationally recognized security certification.\n\n" +
      "H — PyStart Self-Paced\n" +
      "A flexible, self-paced online track in Python automation and web scraping that learners can finish in 4 to 20 weeks. No live classes or career placement services are included, keeping the fee under $300.\n\n" +
      "I — RustCore Fellowship\n" +
      "A 10-week full-time remote fellowship in systems programming with Rust and WebAssembly. Strictly for experienced C++ or Go engineers. Participants receive a monthly living stipend instead of paying tuition.\n\n" +
      "J — QA Launchpad\n" +
      "An 8-week part-time evening in-person course in manual and automated software testing using Selenium and Playwright. No coding background required; includes weekly CV clinics and employer introductions.",
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Dilnoza works full-time in finance and can only study online in the evenings or on weekends. She has never written code before and wants to pay tuition only after she lands a job in data analytics.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "DataPulse Academy (B) is online in the evenings/weekends, requires no prior coding experience, teaches Python/SQL/ML, and offers deferred tuition until after securing a data role.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "2. Timur is a university computer-science student who wants to build smartphone apps for both iOS and Android. He can study full-time in a hybrid format and is looking for a tuition scholarship.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "MobileFirst Cohort (F) is a full-time hybrid program teaching Swift (iOS) and Kotlin (Android) with 50% scholarships for university students.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "3. Kamola has three years of experience as a Go backend engineer and wants to transition into low-level systems programming. She needs a full-time remote program that provides financial support during study.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "RustCore Fellowship (I) is full-time remote, focuses on systems programming in Rust, requires C++ or Go experience, and pays a monthly stipend.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "4. Sardor wants to attend classes in person in Tashkent full-time to become a web developer using JavaScript. He does not mind taking an entrance logic test if the program arranges mock interviews with recruiters.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "CodeForge Full-Stack (A) is full-time in-person in Tashkent, teaches JavaScript/React/Node.js, requires a logic test, and provides mock interviews with local recruiters.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "5. Madina has no technical background and wants to enter the tech industry through software quality assurance rather than heavy coding. She prefers evening in-person classes and wants help preparing her CV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "QA Launchpad (J) is an evening in-person course in software testing, requires no coding background, and includes weekly CV clinics.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "6. Jasur already works as a software developer and wants a short, part-time remote course to master AWS and Kubernetes. He is willing to pay tuition upfront.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "CloudBridge Intensive (C) is an 8-week part-time remote course in AWS and Kubernetes for developers with 1+ year of experience, paid upfront.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "7. Nilufar is a complete beginner interested in visual interface design and front-end styling rather than backend databases. She can commit full-time online and wants extended post-graduation career coaching.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "PixelCraft Studio (D) is full-time online for complete beginners, focuses on UI/UX design and CSS, and offers six months of 1-on-1 career coaching.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "8. Bobur already understands object-oriented programming and wants to specialize in Java for banking systems. Because he works Monday to Friday, he can only attend in-person classes on weekends and hopes to meet bank employers.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "FinByte Labs (E) runs weekend-only in-person classes on Java and payment security, requires OOP familiarity, and concludes with a hiring fair hosted by partner banks.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-07-p3",
    passage_title: "The Global Journey of the Coffee Bean",
    part_number: 3,
    difficulty: "medium",
    passage_text:
      "List of Headings:\n" +
      "A. Environmental Threats to Future Harvests\n" +
      "B. How Coffee Houses Shaped Public Debate\n" +
      "C. From Ethiopian Forests to Arabian Ports\n" +
      "D. The Rise of Direct-Trade Cooperatives\n" +
      "E. Price Volatility on Commodity Exchanges\n" +
      "F. Colonial Plantations Across Tropical Continents\n" +
      "G. Artisanal Roasting and the Specialty Wave\n" +
      "H. Automated Harvesting in Flat Terrain\n\n" +
      "I.\n" +
      "Botanical evidence traces Coffea arabica to the cool highland forests of southwestern Ethiopia, where wild shrubs still grow beneath native canopy trees. By the fifteenth century, merchants had carried seeds across the Red Sea into Yemen, where Sufi communities brewed the roasted beans to stay alert during nocturnal prayers. From the port of Mocha, dried beans traveled along overland caravan routes to Cairo, Damascus, and Istanbul, establishing the world's first commercial coffee trade.\n\n" +
      "II.\n" +
      "European maritime powers soon recognized the lucrative potential of the beverage and sought to break Yemen's monopoly. Dutch traders smuggled viable seedlings to Java in the late seventeenth century, while French naval officers transported cuttings to Martinique in the Caribbean. Within a century, vast estates operated by colonial authorities stretched across Brazil, Colombia, and Central America, transforming coffee from an exotic luxury into an everyday staple for industrializing cities.\n\n" +
      "III.\n" +
      "Once coffee became a standardized global export, its valuation shifted from physical auctions to futures contracts traded in New York and London. Because speculative funds buy and sell contracts months before cherries are picked, sudden frosts in Brazil or currency swings in producing nations can trigger sharp price spikes and equally abrupt collapses. Smallholder farmers, who produce roughly seventy percent of the world's supply, often struggle to plan multi-year orchard investments amid such unpredictability.\n\n" +
      "IV.\n" +
      "Over the past three decades, a counter-movement known as specialty coffee has challenged the assumption that all beans are interchangeable. Micro-roasters now evaluate lots by altitude, soil mineral profile, and fermentation method, scoring batches on a 100-point scale. Consumers willingly pay premium prices for single-origin bags labeled with the exact farm, harvest month, and tasting notes ranging from bergamot to dark cacao.\n\n" +
      "V.\n" +
      "Yet this booming market faces mounting ecological pressure. Arabica plants thrive within a narrow temperature band and are highly sensitive to erratic rainfall. Rising temperatures in Mesoamerica and East Africa have already pushed optimal growing zones upslope, while warmer, damper conditions accelerate outbreaks of coffee leaf rust, a fungus capable of defoliating entire hillsides within a single season.\n\n" +
      "VI.\n" +
      "In response to both market instability and climate risk, many roasters now bypass traditional intermediaries and sign multi-year contracts directly with grower cooperatives. These partnerships guarantee prices well above commodity benchmarks and fund shared wet-milling stations, shade-tree planting, and agronomic training, ensuring that quality improvements translate into durable rural livelihoods.",
    questions: [
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph I traces coffee's origins in Ethiopia and its early commercial spread through Yemeni ports like Mocha.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation:
          "Paragraph II describes how European powers established colonial plantations in Java, the Caribbean, and South America.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph III explains futures trading in New York and London and how price swings affect smallholder farmers.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation:
          "Paragraph IV focuses on micro-roasters, 100-point quality scoring, and the specialty coffee movement.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph V details climate threats—rising temperatures, erratic rain, and coffee leaf rust.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph VI describes roasters bypassing middlemen to form direct, multi-year contracts with grower cooperatives.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-07-p4",
    passage_title: "Algorithmic Hiring and the Pursuit of Fair Recruitment",
    part_number: 4,
    difficulty: "hard",
    passage_text:
      "When large corporations advertise a single entry-level position today, their human-resources portals frequently receive several thousand applications within forty-eight hours. Faced with this volume, employers have increasingly turned to automated hiring software—ranging from keyword-parsing résumé filters to machine-learning models that score recorded video interviews. Proponents argue that these tools reduce administrative bottlenecks and evaluate every candidate against identical criteria, free from the fatigue or personal whims that affect human reviewers late on a Friday afternoon.\n\n" +
      "Early adopters soon discovered, however, that mathematical consistency does not automatically produce fairness. Because supervised machine-learning systems learn patterns from historical data, an algorithm trained on a company's past hiring records will faithfully reproduce whatever prejudices shaped those earlier decisions. In a widely cited internal audit at a major technology firm, an experimental screening tool began penalizing résumés that contained the word 'women's'—such as 'women's chess club captain'—simply because the firm's previous decade of engineering hires had been overwhelmingly male. Even when explicit demographic fields like gender or age are removed, models often infer them from proxy variables, including postal codes, graduation dates, or the names of university societies.\n\n" +
      "Automated video-analysis platforms have drawn even sharper scrutiny from labor researchers and disability advocates. Some commercial tools claim to measure 'enthusiasm' or 'cultural fit' by tracking facial micro-expressions, vocal pitch, and eye contact. Critics point out that peer-reviewed evidence linking fleeting facial movements to actual job performance is remarkably thin. Worse still, applicants with speech impediments, neurological differences, or facial paralysis may receive systematically lower scores through no fault related to their technical competence. In response to legal challenges, several leading vendors have quietly discontinued facial-expression scoring and now restrict their models to analyzing spoken transcripts.\n\n" +
      "Governments have begun establishing guardrails around these practices. Under New York City's Local Law 144, employers using automated employment decision tools must commission an independent bias audit each year and publish a summary of the results before deploying the software. Candidates must also be notified in advance and offered an alternative human-reviewed pathway upon request. Similar provisions appear in the European Union's Artificial Intelligence Act, which classifies recruitment algorithms as 'high-risk' systems subject to strict documentation, data-governance, and human-oversight mandates. Legal scholars note that these transparency rules compel vendors to test models across protected subgroups before commercial release, rather than waiting for discrimination complaints to surface in court.\n\n" +
      "Encouragingly, carefully audited algorithms can sometimes widen opportunity rather than narrow it. A field experiment conducted by economists at a national retail chain found that an algorithm designed specifically to value non-traditional work histories identified qualified applicants without four-year degrees who were routinely overlooked by human managers. Those algorithmically selected hires stayed in their roles longer than peers chosen through conventional résumé screening. Still, researchers emphasize that technical fixes alone cannot solve deeper organizational habits, such as poorly written job descriptions that discourage qualified outsiders from applying in the first place. The emerging consensus among organizational psychologists is neither blind enthusiasm nor outright rejection: software should surface promising candidates and flag potential blind spots, while accountable human decision-makers retain final authority over who receives an offer.",
    questions: [
      {
        question_type: "mcq",
        question_text: "Why do supporters of automated hiring software favor its use in large companies?",
        options_json: [
          "It eliminates the need for human-resources departments altogether.",
          "It processes huge numbers of applications consistently without human tiredness.",
          "It guarantees that every applicant receives personalized feedback.",
          "It lowers the salaries companies must offer to entry-level staff.",
        ],
        correct_answer: "It processes huge numbers of applications consistently without human tiredness.",
        explanation:
          "Paragraph 1 states that automated tools reduce bottlenecks from thousands of applications and evaluate candidates without the fatigue or whims of human reviewers.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What did the internal audit at a major technology firm reveal?",
        options_json: [
          "Removing gender labels from résumés completely prevented bias.",
          "The screening tool favored applicants who belonged to sports clubs.",
          "The model penalized female-associated terms due to past hiring patterns.",
          "Human recruiters were more biased than the software in every department.",
        ],
        correct_answer: "The model penalized female-associated terms due to past hiring patterns.",
        explanation:
          "Paragraph 2 explains that the experimental tool penalized phrases containing 'women's' because historical engineering hires were predominantly male.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why have several video-analysis vendors stopped scoring facial expressions?",
        options_json: [
          "Webcam resolution was too poor to capture micro-expressions.",
          "Candidates refused to record videos unless they were paid.",
          "The method lacked strong scientific backing and disadvantaged disabled applicants.",
          "Spoken transcripts were cheaper to store on cloud servers.",
        ],
        correct_answer: "The method lacked strong scientific backing and disadvantaged disabled applicants.",
        explanation:
          "Paragraph 3 notes thin peer-reviewed evidence linking facial movements to job performance and unfair penalties for applicants with speech or neurological differences, prompting vendors to drop facial scoring after legal challenges.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What did the retail-chain field experiment demonstrate?",
        options_json: [
          "Applicants without university degrees performed worse than degree holders.",
          "A purpose-built algorithm could spot overlooked talent with higher retention.",
          "Human managers always outperform algorithms when reviewing non-traditional résumés.",
          "Retail workers prefer being interviewed by chatbots rather than managers.",
        ],
        correct_answer: "A purpose-built algorithm could spot overlooked talent with higher retention.",
        explanation:
          "Paragraph 5 reports that an algorithm valuing non-traditional work histories found qualified non-degree candidates who stayed in their jobs longer.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Removing explicit fields such as gender and age prevents hiring algorithms from inferring demographic traits.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 2 explicitly states that models often infer demographic traits from proxy variables like postal codes, graduation dates, or society names.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "New York City's Local Law 144 requires annual independent bias audits for automated hiring tools.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 states that under Local Law 144, employers must commission an independent bias audit each year and publish a summary.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "The European Union's Artificial Intelligence Act imposes heavier fines than New York City's Local Law 144.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "Paragraph 4 mentions both laws and their requirements, but never compares the size of financial penalties between them.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Under New York City's rules, applicants can ask for a human review instead of an automated assessment.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 states that candidates must be offered an alternative human-reviewed pathway upon request.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Most organizational psychologists recommend banning all algorithmic tools from final hiring decisions.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 5 says the consensus is 'neither blind enthusiasm nor outright rejection', advocating that software assist while humans retain final authority.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-07-p5",
    passage_title: "Underground Alliances: Mycorrhizal Networks in Forests",
    part_number: 5,
    difficulty: "hard",
    passage_text:
      "Walk through an old-growth temperate woodland and the most striking architecture rises overhead in trunks and branches. Beneath the leaf litter, however, lies an equally intricate biological infrastructure: vast webs of microscopic fungal threads, known as hyphae, that wrap around or penetrate the roots of nearly ninety percent of land plants. This partnership, called a mycorrhizal network, represents one of evolution's oldest economic bargains. Because fungi lack chlorophyll and cannot manufacture their own sugars from sunlight, they rely on host trees to supply fixed carbon. In return, the fine fungal filaments explore soil pores far too narrow for plant roots to enter, extracting dissolved phosphorus, nitrogen, and water and delivering them back to the tree.\n\n" +
      "Radioisotope tracing experiments conducted over the past quarter-century have revealed that these fungal conduits can physically link neighboring trees—sometimes even across different species. When researchers injected a harmless carbon isotope into the canopy of a mature Douglas fir, detectable traces later appeared in shaded understory seedlings growing several meters away. The transfer occurred even when root systems did not touch directly, confirming that fungal threads served as the physical bridge. Similar laboratory studies demonstrated that plants attacked by aphids or leaf-chewing caterpillars can transmit chemical warning signals through shared fungal threads, prompting neighboring plants to ramp up defensive enzymes before insects arrive.\n\n" +
      "These discoveries popularized the evocative metaphor of the 'wood wide web,' accompanied by claims that large 'mother trees' deliberately nurture struggling offspring by pumping nutrients toward them. Recently, however, a group of forest ecologists has urged caution against overinterpreting the data. In a comprehensive review of field studies, critics noted that many isotope-transfer measurements took place in simplified greenhouse pots rather than complex, competitive forest soils. Moreover, the mere movement of carbon between two connected trees does not prove altruism; fungi themselves may hoard nutrients or direct them toward whichever host offers the highest sugar return, acting like self-interested brokers rather than charitable mediators.\n\n" +
      "Even with those caveats, the practical implications of mycorrhizal ecology for forestry are profound. Clear-cutting a hillside and scraping away topsoil destroys established fungal communities, forcing newly planted saplings to rebuild subterranean partnerships from scratch. In addition, heavy applications of synthetic nitrogen fertilizer in commercial tree plantations can suppress native mycorrhizal diversity, leaving roots less resilient when dry spells strike. In reforestation trials across degraded Mediterranean and boreal sites, inoculating nursery seedlings with native mycorrhizal spores significantly improved survival rates during summer droughts. Soil microbiologists also point out that leaving scattered 'legacy' trees standing after timber harvests helps preserve living fungal reservoirs that rapidly colonize regenerating seedlings. Understanding both the cooperation and the competition unfolding beneath the forest floor is thus essential for managing resilient woodlands in a warming climate.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Microscopic fungal threads called ______ connect with the roots of roughly ninety percent of land plants. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "hyphae",
        explanation:
          "Paragraph 1 defines the microscopic fungal threads as 'hyphae'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Because fungi do not possess ______, they depend on host trees to provide sugars. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "chlorophyll",
        explanation:
          "Paragraph 1 states that 'fungi lack chlorophyll and cannot manufacture their own sugars from sunlight'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Plants under insect attack can send ______ alerts through shared fungal networks to warn nearby plants. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "chemical",
        explanation:
          "Paragraph 2 states that attacked plants 'transmit chemical warning signals through shared fungal threads'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Adding native fungal ______ to young nursery trees boosted their survival during dry summers. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "spores",
        explanation:
          "Paragraph 4 explains that 'inoculating nursery seedlings with native mycorrhizal spores significantly improved survival rates during summer droughts'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why do some ecologists criticize the 'mother tree' narrative?",
        options_json: [
          "Fungi cannot survive in the soils of old-growth temperate forests.",
          "Carbon transfer may reflect fungal self-interest rather than tree altruism, and many tests used artificial pots.",
          "Radioisotope tracing has been shown to kill understory seedlings.",
          "Douglas firs are the only tree species capable of forming fungal links.",
        ],
        correct_answer:
          "Carbon transfer may reflect fungal self-interest rather than tree altruism, and many tests used artificial pots.",
        explanation:
          "Paragraph 3 highlights both the reliance on simplified greenhouse pots and the possibility that fungi act as self-interested brokers directing nutrients to high-sugar hosts.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text: "What is the main takeaway of the final paragraph regarding forest management?",
        options_json: [
          "Clear-cutting helps young saplings grow faster by removing competing fungi.",
          "Preserving or restoring native mycorrhizal fungi aids woodland recovery and drought resilience.",
          "Boreal forests no longer require fungal partnerships in a warming climate.",
          "Nursery seedlings should be grown in sterile soil without any microbes.",
        ],
        correct_answer:
          "Preserving or restoring native mycorrhizal fungi aids woodland recovery and drought resilience.",
        explanation:
          "Paragraph 4 warns against destroying topsoil fungal communities and shows that native spore inoculation improves sapling survival during droughts.",
        difficulty: "medium",
      },
    ],
  },
  // =========================================================================
  // PAPER 8
  // =========================================================================
  {
    passage_group_id: "ml-r-08-p1",
    passage_title: "The Enduring Craft of Hand Bookbinding",
    part_number: 1,
    difficulty: "easy",
    passage_text:
      "Long before industrial printing presses began producing thousands of glued paperbacks every hour, artisans assembled books entirely by hand. Traditional bookbinding begins with folding large printed sheets into small booklets called signatures, which are stacked in sequence and pressed overnight under heavy wooden [1] to expel trapped air. Next, the binder saws shallow grooves across the spine and sews each signature onto sturdy linen [2] using waxed thread.\n\n" +
      "Once the text block is securely stitched, a thin layer of reversible paste is brushed along the spine to hold the [3] in place while allowing the pages to open flat without cracking. The outer boards are then cut from dense millboard and wrapped in woven cloth, marbled paper, or supple goatskin [4]. For centuries, gold leaf was pressed into the cover using heated brass tools to display the [5] and author on the spine.\n\n" +
      "Although digital screens dominate modern reading, bespoke bookbinding has experienced a quiet revival. Collectors, libraries, and independent artists commission hand-bound editions for wedding albums, rare archives, and limited-run poetry volumes whose tactile [6] cannot be replicated by mass production.",
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Complete gap [1] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "boards",
        explanation:
          "Signatures are pressed under heavy wooden 'boards' (or weights) to flatten them and remove trapped air.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [2] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "tapes",
        explanation:
          "In traditional bookbinding, signatures are sewn onto sturdy linen 'tapes' (or cords) along the spine.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [3] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "stitches",
        explanation:
          "Reversible paste secures the 'stitches' (or threads) along the spine so the book remains flexible.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [4] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "leather",
        explanation:
          "'Supple goatskin leather' is a classic bookbinding material alongside woven cloth and marbled paper.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [5] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "title",
        explanation:
          "Heated brass tools press gold leaf onto the spine to display the 'title' and author of the book.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [6] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "quality",
        explanation:
          "Limited-run editions are prized for their tactile 'quality' (or craftsmanship) that mass production cannot match.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-08-p2",
    passage_title: "Selecting a Culinary Class",
    part_number: 2,
    difficulty: "medium",
    passage_text:
      "Read the descriptions of ten culinary workshops (A–J) and match each learner (1–8) to the best option.\n\n" +
      "A — Hearth & Crumb Bakery\n" +
      "A 4-week Saturday morning in-person course on sourdough fermentation and rustic country loaves. Suitable for beginners; all organic flours and proofing baskets are provided. No meat or dairy is used in the recipes.\n\n" +
      "B — Silk Road Spice Kitchen\n" +
      "A single 3-hour Friday evening in-person workshop exploring traditional Uzbek plov, hand-rolled manti, and spice blending. Designed for intermediate home cooks who already know basic knife skills. Includes a shared sit-down dinner.\n\n" +
      "C — PlantForward Intensive\n" +
      "A 6-week weekday evening online series teaching high-protein vegan meals, nut cheeses, and fermented sauces. Open to all levels. Live instructor feedback is given via webcam, and a digital recipe book is included.\n\n" +
      "D — KnifeWork Essentials\n" +
      "A 2-day weekend boot camp held in person for absolute beginners. Covers sharpening whetstones, vegetable dicing, stock making, and pan sauces. Aprons and chef knives are lent free of charge during class.\n\n" +
      "E — Patisserie Precision\n" +
      "An 8-week Tuesday and Thursday evening studio course focused on French macarons, laminated croissants, and tempered chocolate. Applicants must have prior baking experience. Graduates receive an industry-recognized pastry certificate.\n\n" +
      "F — QuickWeeknight Meals\n" +
      "A self-paced online video course featuring twenty 25-minute dinners using supermarket ingredients. Ideal for busy students on a tight budget; costs $35 with lifetime access and zero live sessions.\n\n" +
      "G — Coastal Seafood Grill\n" +
      "A Sunday afternoon outdoor class on filleting whole fish, shellfish safety, and wood-fire grilling. Held at a lakeside pavilion. Participants must bring their own filleting knife and cooler.\n\n" +
      "H — Espresso & Latte Lab\n" +
      "A 1-day Saturday workshop for aspiring café baristas covering bean extraction, milk texturing, and latte art. Held in a working roastery; includes practice on commercial dual-boiler machines.\n\n" +
      "I — Gluten-Free Comforts\n" +
      "A 3-week Wednesday evening in-person class dedicated to allergen-safe pasta, flatbreads, and cakes made from rice, buckwheat, and almond flours. Strictly nut-free options are not guaranteed, though all dishes are 100% wheat-free.\n\n" +
      "J — Ramen From Scratch\n" +
      "A 5-hour Sunday in-person masterclass on alkaline wheat noodles, 12-hour bone broth, and marinated eggs. Open to enthusiastic beginners; a printed broth-ratio chart is handed out to take home.",
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Aziza has never cooked seriously before and wants a short weekend in-person class to learn basic knife handling and sauce making without having to buy her own equipment first.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "KnifeWork Essentials (D) is a 2-day weekend in-person boot camp for absolute beginners covering knife skills and pan sauces, with knives and aprons lent free of charge.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "2. Rustam follows a strictly plant-based diet and wants to learn how to make vegan cheeses and sauces from home on weekday evenings, with live guidance from an instructor.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "PlantForward Intensive (C) is a weekday evening online course on vegan meals and nut cheeses with live webcam instructor feedback.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "3. Leyla has been baking cakes at home for years and now wants a formal evening studio course in French pastries and chocolate that awards a professional certificate.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "Patisserie Precision (E) is an evening studio course on French pastries and chocolate requiring prior baking experience and awarding a pastry certificate.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "4. Farrukh is a university student with little money and an unpredictable schedule. He wants an inexpensive, self-paced online course for fast everyday dinners.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "QuickWeeknight Meals (F) is a $35 self-paced online course teaching 25-minute supermarket dinners with no fixed schedule.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "5. Nodira is a confident home cook who wants a single Friday evening in-person session to refine her Central Asian dishes and enjoy a meal with other participants.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "Silk Road Spice Kitchen (B) is a single Friday evening in-person class for intermediate cooks covering plov and manti, ending with a shared dinner.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "6. Bekzod avoids all dairy and meat and wants to spend Saturday mornings learning how to bake naturally leavened bread in person without purchasing special tools.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "Hearth & Crumb Bakery (A) runs Saturday mornings in person, teaches sourdough bread, provides all flours and baskets, and uses no meat or dairy.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "7. Gulnora has celiac disease and must avoid wheat completely. She is free on Wednesday evenings and wants in-person instruction on making flatbreads and pasta with alternative grains.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "Gluten-Free Comforts (I) is a Wednesday evening in-person class using wheat-free alternative flours for pasta and flatbreads.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "8. Otabek wants to spend a Sunday learning how to make Japanese noodle soup from scratch, including rich meat broth, and wants printed reference notes to keep.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "Ramen From Scratch (J) is a Sunday in-person masterclass on noodles and 12-hour bone broth that provides a printed broth-ratio chart.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-08-p3",
    passage_title: "Engineering the Arteries of Rome: The Ancient Road Network",
    part_number: 3,
    difficulty: "medium",
    passage_text:
      "List of Headings:\n" +
      "A. Multi-Layered Construction for Durability\n" +
      "B. Sea Lanes Replacing Overland Travel\n" +
      "C. Military Origins of Imperial Highways\n" +
      "D. Roadside Services and Distance Markers\n" +
      "E. How Roads Unified Trade and Governance\n" +
      "F. Straight Routes Across Challenging Terrain\n" +
      "G. Decline and Medieval Reuse of Roman Paving\n" +
      "H. Toll Gates Funded by Local Merchants\n\n" +
      "I.\n" +
      "When the Roman Republic began expanding beyond central Italy in the fourth century BCE, generals quickly realized that conquests could not be held without reliable overland supply lines. Legions needed to march rapidly in all seasons, hauling heavy siege timber and grain wagons without sinking into autumn mud. Beginning with the Via Appia in 312 BCE, Roman engineers laid down paved military corridors radiating outward from the capital so reinforcements could reach troubled frontiers within days rather than weeks.\n\n" +
      "II.\n" +
      "Unlike earlier dirt tracks that wound around hills and marshes, Roman surveyors—known as agrimensores—used sighting instruments called groma to plot remarkably straight lines across the landscape. Where steep valleys or rivers blocked their path, builders erected stone viaducts, multi-arched bridges, and even rock-cut tunnels. Minimizing curves shortened marching distances and denied ambushers easy hiding places along forested bends.\n\n" +
      "III.\n" +
      "The longevity of these highways owed everything to their deep, stratified foundations. Workers first excavated a trench down to firm subsoil, then packed it with heavy stones for drainage. Above this base came layers of crushed gravel and lime mortar, topped by tightly fitted polygonal basalt slabs slightly crowned in the center so rainwater ran off into flanking ditches. Many stretches built two millennia ago still support pedestrian and light vehicle traffic today.\n\n" +
      "IV.\n" +
      "Traveling long distances along the network was made predictable by standardized roadside infrastructure. Cylindrical stone milestones—miliaria—stood every thousand double-paces, listing the distance to the nearest city and the emperor who financed repairs. At regular intervals of roughly twenty-five miles, state-maintained waystations called mansiones offered fresh horses, blacksmiths, and lodging for official couriers of the imperial postal relay.\n\n" +
      "V.\n" +
      "Although soldiers laid the stones, merchants and administrators soon became their heaviest users. Glassware from Syria, olive oil from Spain, and grain from North Africa moved smoothly between provincial markets, while governors dispatched tax assessments and legal decrees back to Rome. By compressing travel times across three continents, the road system forged an unprecedented degree of economic and cultural integration.\n\n" +
      "VI.\n" +
      "Following the fragmentation of the Western Empire in the fifth century CE, centralized maintenance budgets vanished. Tree roots pried apart neglected flagstones, and local villagers frequently quarried dressed paving blocks to construct churches or farm walls. Yet the underlying alignments rarely disappeared; countless modern European highways and railway corridors still trace the exact surveyor lines plotted by Roman legions.",
    questions: [
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph I explains how Roman roads began as military supply corridors for legions and reinforcements.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation:
          "Paragraph II describes Roman surveyors plotting straight lines and building bridges, viaducts, and tunnels across obstacles.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph III details the layered foundation—heavy stones, gravel, mortar, crowned basalt slabs, and drainage ditches.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph IV focuses on stone milestones and state-run mansiones providing horses, repairs, and lodging.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph V shows how roads facilitated provincial trade, tax collection, and cultural/economic integration.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation:
          "Paragraph VI covers post-imperial neglect, quarrying of paving stones, and the survival of Roman routes under modern roads.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-08-p4",
    passage_title: "Decision Fatigue: Why Too Many Choices Drain the Mind",
    part_number: 4,
    difficulty: "hard",
    passage_text:
      "Every waking hour, an adult makes dozens of seemingly trivial judgments: which email to answer first, what to eat for lunch, whether to reply to a message now or later, and which route to take home. Behavioral scientists refer to the cumulative mental weariness caused by making repeated choices as 'decision fatigue.' Unlike physical exhaustion, which announces itself through aching muscles, decision fatigue operates quietly, eroding judgment quality without the person realizing their standards have slipped.\n\n" +
      "A landmark 2011 study of judicial rulings brought the phenomenon into sharp public focus. Researchers analyzed over a thousand parole-board decisions made by experienced judges across ten months. Early in the morning, and again immediately after a scheduled food break, prisoners were granted parole roughly sixty-five percent of the time. As each session wore on without a pause, however, the approval rate plunged steadily—dropping close to zero just before lunch. Crucially, the cases were not ordered by severity. When mentally depleted, judges defaulted to the safest, least effortful option: denying release and preserving the status quo.\n\n" +
      "Subsequent laboratory experiments have explored the cognitive mechanics behind this pattern. Making a deliberate choice requires weighing trade-offs, suppressing impulses, and projecting future outcomes—operations that draw heavily on executive attention. In one controlled trial, participants asked to choose between dozens of consumer products performed worse on subsequent persistence puzzles and were more likely to accept default add-ons than peers who had simply rated the same items without choosing. Later re-analyses of the parole data suggested that scheduling quirks and case preparation time also played a role, reminding psychologists not to attribute every real-world dip solely to glucose depletion. Nevertheless, the core insight holds: prolonged cognitive exertion narrows our willingness to engage in complex deliberation.\n\n" +
      "Retailers and digital platforms have long understood how to exploit—or ease—this mental bottleneck. Supermarket checkout aisles are lined with low-cost snacks precisely because shoppers who have spent forty minutes comparing prices and nutrition labels have little willpower left to resist impulse purchases. Conversely, subscription meal kits and curated capsule wardrobes succeed by stripping away daily micro-decisions. When software designers limit an onboarding screen to three clear options instead of twenty, completion rates routinely climb, because newcomers feel confident rather than overwhelmed.\n\n" +
      "For individuals working in high-stakes fields such as medicine, aviation, or software engineering, managing decision load is a practical safety measure rather than a productivity fad. Hospitals that standardize routine prescription dosages and pre-pack surgical trays free clinicians' attention for rare diagnostic anomalies. Aviation checklists serve a parallel function, ensuring that pilots do not burn limited working memory on routine pre-flight switches before navigating crowded airspace or sudden weather shifts. At a personal level, researchers recommend tackling complex, irreversible decisions early in the day, automating recurring errands, and building brief restorative breaks into dense schedules. Even simple habits—such as preparing work attire the night before or batching routine email replies into two fixed windows—reduce unnecessary cognitive friction. By conserving mental energy for choices that genuinely matter, people can protect both their clarity and their well-being.",
    questions: [
      {
        question_type: "mcq",
        question_text: "According to Paragraph 1, how does decision fatigue differ from physical exhaustion?",
        options_json: [
          "It only affects people who work in manual-labor professions.",
          "It degrades judgment subtly without obvious physical warning signs.",
          "It disappears completely after drinking a cup of coffee.",
          "It prevents people from making any decisions at all.",
        ],
        correct_answer: "It degrades judgment subtly without obvious physical warning signs.",
        explanation:
          "Paragraph 1 contrasts physical exhaustion (aching muscles) with decision fatigue, which quietly erodes judgment quality without the person noticing.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "In the 2011 parole-board study, what happened as a session progressed without a break?",
        options_json: [
          "Judges spent longer interviewing each prisoner before lunch.",
          "More severe criminal cases were scheduled late in the afternoon.",
          "Parole approval rates fell sharply toward the default refusal option.",
          "Judges granted parole more often to finish their caseload quickly.",
        ],
        correct_answer: "Parole approval rates fell sharply toward the default refusal option.",
        explanation:
          "Paragraph 2 reports that approval rates dropped from ~65% to near zero before breaks as depleted judges defaulted to denying release.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What did later re-analyses of the parole data suggest?",
        options_json: [
          "The original researchers fabricated their statistics.",
          "Scheduling patterns and case preparation time also influenced the outcomes.",
          "Judges made fairer decisions late in the afternoon than in the morning.",
          "Drinking sugary beverages completely eliminated judicial bias.",
        ],
        correct_answer: "Scheduling patterns and case preparation time also influenced the outcomes.",
        explanation:
          "Paragraph 3 notes that later re-analyses found scheduling quirks and case preparation time also played a role alongside mental depletion.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Why do hospitals standardize routine prescription dosages and pre-pack surgical trays?",
        options_json: [
          "To reduce the cost of medical training for new nurses.",
          "To preserve clinicians' mental focus for unusual diagnostic cases.",
          "To eliminate the need for surgeons to review patient charts.",
          "To encourage patients to choose their own medications.",
        ],
        correct_answer: "To preserve clinicians' mental focus for unusual diagnostic cases.",
        explanation:
          "Paragraph 5 states that standardizing routine tasks frees clinicians' attention for rare diagnostic anomalies.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "In the 2011 study, the most serious criminal cases were deliberately scheduled right before lunch.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 2 explicitly states: 'Crucially, the cases were not ordered by severity.'",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Participants who merely rated products without choosing between them showed greater persistence on later puzzles.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 3 states that participants who chose between dozens of products performed worse on persistence puzzles than peers who simply rated them.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Supermarkets place inexpensive snacks near checkout counters because tired shoppers are more likely to buy on impulse.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 explains that after forty minutes of comparing prices and labels, shoppers have little willpower left to resist impulse items at checkout.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Subscription meal kits are more expensive per serving than buying groceries at a supermarket.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "Paragraph 4 mentions that subscription meal kits reduce daily micro-decisions, but says nothing about their per-serving price compared with supermarkets.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Researchers advise scheduling major, hard-to-reverse decisions at the end of the workday.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 5 recommends tackling complex, irreversible decisions early in the day, not at the end.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-08-p5",
    passage_title: "Turning Oceans into Drinking Water: The Promise and Limits of Desalination",
    part_number: 5,
    difficulty: "hard",
    passage_text:
      "Although oceans hold roughly ninety-seven percent of Earth's water, high salt concentrations make seawater unusable for drinking, irrigation, or most industrial boilers. As prolonged droughts and urban growth strain rivers and underground aquifers in arid regions, coastal nations have increasingly turned to desalination—the industrial removal of dissolved minerals from seawater. Today, more than twenty thousand desalination facilities operate worldwide, supplying fresh water to hundreds of millions of residents from the Persian Gulf to California and Singapore. In several desert states, desalinated seawater now accounts for over half of municipal tap water, insulating growing cities against multi-year rainfall deficits.\n\n" +
      "Modern plants rely primarily on a process called reverse osmosis. Rather than boiling seawater in energy-intensive stills, engineers pump pre-filtered ocean water at immense pressure against semi-permeable polymer membranes. Microscopic pores in each membrane allow pure water molecules to pass through while blocking larger salt ions, bacteria, and dissolved metals. Before reaching the membranes, raw seawater passes through sand beds and cartridge filters to remove algae and suspended silt that would otherwise foul the delicate polymer sheets. High-efficiency energy-recovery turbines capture pressure from the outgoing waste stream to pre-pressurize incoming seawater, cutting electricity consumption by nearly half compared with plants built in the 1980s.\n\n" +
      "Despite these engineering gains, desalination remains far costlier and more energy-hungry than treating freshwater from a river or reservoir. Pushing water through membranes at sixty atmospheres requires continuous, reliable electricity, which in many countries still comes from fossil-fuel power stations. Intake pipes can also draw in tiny fish larvae and plankton unless screened with low-velocity mesh barriers. Moreover, for every liter of potable water produced, a typical plant discharges roughly one and a half liters of concentrated brine back into the sea. If released through a single stationary pipe in shallow coastal waters, dense brine can sink to the seabed, suffocating benthic seagrass meadows and bottom-dwelling organisms by depleting dissolved oxygen.\n\n" +
      "Researchers are pursuing two complementary strategies to shrink both the energy footprint and the ecological toll. On the power side, pilot facilities in Chile, Morocco, and Australia pair reverse-osmosis units with solar photovoltaics and battery storage, though intermittent cloud cover still complicates round-the-clock operation. Engineers are also testing graphene-oxide membranes that allow water molecules to slip through at lower pressures, reducing pump demand. On the waste side, engineers increasingly install multi-port diffuser pipes that spray brine outward into swift offshore currents, diluting salinity within meters of the outlet. Even more ambitiously, 'brine mining' startups are testing practical new ways to extract valuable lithium, magnesium, and industrial-grade table salt from the leftover concentrate—transforming a costly environmental liability into a secondary revenue stream that could eventually offset plant operating expenses and support regional electric-vehicle battery manufacturing across arid coastal economies.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Modern desalination plants mainly use reverse ______ rather than boiling seawater. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "osmosis",
        explanation:
          "Paragraph 2 states: 'Modern plants rely primarily on a process called reverse osmosis.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Energy-recovery ______ reuse pressure from outgoing waste water to lower electricity use. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "turbines",
        explanation:
          "Paragraph 2 notes that 'energy-recovery turbines capture pressure from the outgoing waste stream'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Concentrated ______ discharged into shallow water can sink and reduce oxygen on the seabed. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "brine",
        explanation:
          "Paragraph 3 explains that discharging concentrated 'brine' in shallow waters can sink and deplete dissolved oxygen.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "New startups are exploring ways to recover minerals such as ______ and magnesium from leftover waste. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "lithium",
        explanation:
          "Paragraph 4 mentions 'brine mining' startups extracting 'valuable lithium, magnesium, and table salt'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How do multi-port diffuser pipes reduce environmental harm near desalination outlets?",
        options_json: [
          "They freeze the brine into solid blocks for landfill burial.",
          "They disperse brine into fast-moving offshore currents to dilute salt levels quickly.",
          "They pump leftover brine deep underground into dry aquifers.",
          "They neutralize salt ions using chemical additives before release.",
        ],
        correct_answer:
          "They disperse brine into fast-moving offshore currents to dilute salt levels quickly.",
        explanation:
          "Paragraph 4 states that multi-port diffuser pipes spray brine into swift offshore currents, diluting salinity within meters of the outlet.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What challenge still limits solar-powered desalination plants mentioned in the passage?",
        options_json: [
          "Solar panels corrode instantly when placed near seawater.",
          "Passing clouds interrupt continuous power needed for 24-hour operation.",
          "Polymer membranes cannot function with electricity from solar batteries.",
          "Australia and Chile lack sufficient sunlight for photovoltaic arrays.",
        ],
        correct_answer:
          "Passing clouds interrupt continuous power needed for 24-hour operation.",
        explanation:
          "Paragraph 4 notes that 'intermittent cloud cover still complicates round-the-clock operation' even with battery storage.",
        difficulty: "medium",
      },
    ],
  },
  // =========================================================================
  // PAPER 9
  // =========================================================================
  {
    passage_group_id: "ml-r-09-p1",
    passage_title: "The Evolution of Urban Street Lighting",
    part_number: 1,
    difficulty: "easy",
    passage_text:
      "For most of human history, city streets plunged into near-total darkness after sunset, forcing travelers to carry handheld lanterns or hire torchbearers. In the early nineteenth century, London and Paris pioneered municipal gaslight networks that piped coal gas through cast-iron mains to glass street [1]. Overnight, evening commerce flourished, theaters extended their schedules, and pedestrians felt noticeably safer walking main [2] after dusk.\n\n" +
      "Gas lamps, however, required crews of lamplighters to ignite and extinguish every fixture manually. By the 1880s, electric arc lamps and later incandescent bulbs replaced gas across major boulevards, powered by centralized generating stations. In the mid-twentieth century, high-pressure sodium lamps became the global [3] because their amber glow pierced fog efficiently and lasted far longer than standard filaments.\n\n" +
      "Today, municipalities are rapidly converting sodium fixtures to light-emitting diodes, or LEDs, which consume roughly half as much [4] while offering crisper color rendering. Modern smart poles even dim automatically during quiet late-night hours when motion [5] detect no passing cars or walkers. At the same time, astronomers warn that overly bright, blue-rich LEDs worsen skyglow, prompting many cities to install downward-shielded [6] that protect nocturnal wildlife and starry skies.",
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Complete gap [1] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "lamps",
        explanation:
          "Gaslight networks piped coal gas to glass street 'lamps' (matching 'Gas lamps' in the next paragraph).",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [2] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "roads",
        explanation:
          "Pedestrians felt safer walking main 'roads' (or streets/avenues) after dusk.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [3] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "standard",
        explanation:
          "High-pressure sodium lamps became the global 'standard' because of their efficiency and longevity.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [4] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "energy",
        explanation:
          "LEDs consume roughly half as much 'energy' (or electricity/power) compared with older sodium fixtures.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [5] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "sensors",
        explanation:
          "Smart poles dim automatically when motion 'sensors' detect no passing traffic or pedestrians.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [6] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "fixtures",
        explanation:
          "Cities install downward-shielded 'fixtures' (or shades/covers) to reduce skyglow and protect nocturnal wildlife.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-09-p2",
    passage_title: "Joining a Community Music Ensemble",
    part_number: 2,
    difficulty: "medium",
    passage_text:
      "Read the descriptions of ten music ensembles (A–J) and match each musician (1–8) to the most suitable group.\n\n" +
      "A — Metro Brass Collective\n" +
      "A 25-piece brass and percussion band rehearsing Tuesday evenings in central Tashkent. Welcomes trumpet, horn, trombone, and tuba players at intermediate level or above. Performs outdoor civic concerts in spring and autumn; sheet music is provided free.\n\n" +
      "B — Navoiy Chamber Strings\n" +
      "An unconducted string ensemble for advanced violin, viola, and cello players. Requires a brief live audition and strong sight-reading skills. Rehearses Sunday afternoons and performs classical repertoire at formal concert halls.\n\n" +
      "C — Harmonia A Cappella\n" +
      "A mixed-voice vocal group singing pop, jazz, and folk arrangements without instrumental accompaniment. Open to singers of all experience levels with no audition required. Meets Thursday evenings; monthly dues are $15.\n\n" +
      "D — Steppe Acoustic Jam\n" +
      "An informal Saturday morning meetup for acoustic guitar, mandolin, and dutar players. Beginners are warmly encouraged, and no sheet-reading ability is necessary—songs are taught by ear and chord charts.\n\n" +
      "E — Youth Symphony Prep\n" +
      "A Saturday afternoon training orchestra for school and university musicians aged 14 to 22. Covers orchestral woodwinds, brass, strings, and timpani. Includes free sectional coaching from conservatory mentors.\n\n" +
      "F — BlueNote Jazz Combo\n" +
      "A 7-piece jazz workshop for saxophone, piano, upright bass, and drum-kit players who already know basic chord progressions and want to practice improvisation. Rehearses Wednesday nights in a downtown studio.\n\n" +
      "G — Dawn Chorus Choir\n" +
      "A large 60-voice community choir specializing in film scores and symphonic choruses accompanied by piano. Rehearses Monday evenings. No audition is needed, though members must commit to attending at least 80% of rehearsals.\n\n" +
      "H — Baroque Consort\n" +
      "A specialized early-music group performing seventeenth- and eighteenth-century works on period instruments such as harpsichord, recorder, and baroque flute. Rehearses Friday evenings; instruments are not supplied.\n\n" +
      "I — RhythmPulse Percussion\n" +
      "A high-energy ensemble focused on West African djembe, Latin congas, and Central Asian doira rhythms. All drums are provided at the studio. Meets Sunday mornings; open to complete beginners with zero music theory background.\n\n" +
      "J — SilverStrings Guitar Circle\n" +
      "A weekday daytime ensemble (11:00 a.m. Tuesdays) tailored for retirees and shift workers playing classical nylon-string guitar. Requires ability to read standard musical notation.",
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Malika plays the cello at an advanced level and reads sheet music fluently. She wants to perform classical pieces in formal halls with a string group on Sunday afternoons.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "Navoiy Chamber Strings (B) is for advanced string players with strong sight-reading, rehearses Sunday afternoons, and performs classical works in concert halls.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "2. Davron bought an acoustic guitar three months ago and cannot read standard musical notation yet. He is free on Saturday mornings and wants a relaxed group that learns by ear.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "Steppe Acoustic Jam (D) meets Saturday mornings for acoustic guitarists, welcomes beginners, and teaches by ear and chord charts without sheet reading.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "3. Sevara loves singing but has never sung in a group before and does not want to audition. She prefers unaccompanied vocal harmonies and is free on Thursday evenings.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "Harmonia A Cappella (C) is an unaccompanied vocal group with no audition required that meets Thursday evenings.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "4. Jamshid is a 19-year-old university clarinetist who wants orchestral experience with woodwinds and strings on Saturday afternoons, ideally with guidance from conservatory teachers.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "Youth Symphony Prep (E) is for musicians aged 14–22, includes orchestral woodwinds, meets Saturday afternoons, and offers free conservatory mentor coaching.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "5. Timur plays tenor saxophone, already understands basic jazz harmony, and wants to develop his solo improvisation skills on Wednesday nights.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "BlueNote Jazz Combo (F) includes saxophone, requires basic chord-progression knowledge, focuses on improvisation, and rehearses Wednesday nights.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "6. Zamira has no musical background and does not own an instrument, but she wants to try group drumming on Sunday mornings.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "RhythmPulse Percussion (I) is open to complete beginners with zero music theory, provides all drums, and meets Sunday mornings.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "7. Akmal plays trombone at an intermediate level and wants to join a brass band on Tuesday evenings that performs outdoors without charging for sheet music.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "Metro Brass Collective (A) welcomes intermediate trombone players, rehearses Tuesday evenings, performs outdoor civic concerts, and provides free sheet music.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "8. Lola is a retired classical guitarist who can read standard notation and prefers rehearsing during weekday mornings.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "SilverStrings Guitar Circle (J) is tailored for retirees, meets Tuesday mornings at 11:00 a.m., and requires reading standard musical notation.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-09-p3",
    passage_title: "Measuring the Hours: A Brief History of Timekeeping",
    part_number: 3,
    difficulty: "medium",
    passage_text:
      "List of Headings:\n" +
      "A. Atomic Resonance and Nanosecond Precision\n" +
      "B. Railways and the Birth of Standard Time Zones\n" +
      "C. Pocket Watches Powered by Coiled Springs\n" +
      "D. Tracking Shadows and Flowing Water\n" +
      "E. Solving Longitude at Sea with Marine Chronometers\n" +
      "F. Mechanical Escapements in Medieval Bell Towers\n" +
      "G. Why Calendars Replaced Lunar Months\n" +
      "H. Quartz Crystals in Everyday Wristwatches\n\n" +
      "I.\n" +
      "Early agrarian societies divided daylight by observing the shifting shadow of an upright stick, or gnomon, planted in sunlit courtyards. Egyptian and Babylonian astronomers refined these sundials with calibrated hour lines, yet shadows vanished on overcast afternoons and after sunset. To measure intervals indoors or at night, artisans invented clepsydrae—stone or ceramic water clocks that marked elapsed time as water dripped steadily through a narrow orifice into a graduated basin.\n\n" +
      "II.\n" +
      "During the late thirteenth century, European monastery and town towers began installing weight-driven mechanical clocks. Their crucial innovation was the verge-and-foliot escapement, a toothed gear mechanism that released a falling weight in tiny, rhythmic ticks rather than letting it drop freely. Although early tower clocks drifted by fifteen minutes a day and lacked minute hands, their regular chimes synchronized market openings, guild shifts, and civic prayers.\n\n" +
      "III.\n" +
      "On land, a fifteen-minute error was merely an inconvenience; aboard an ocean-going ship out of sight of land, it could mean shipwreck. Knowing latitude from the height of the noon sun was straightforward, but determining east-west longitude required comparing local solar time against the exact time at a home port. In the 1760s, English clockmaker John Harrison solved the puzzle with his H4 marine chronometer, using temperature-compensated balances that resisted rolling waves and tropical humidity.\n\n" +
      "IV.\n" +
      "Until the nineteenth century, every town set its clocks to local solar noon, meaning Bristol ran ten minutes behind London. Once steam locomotives began linking cities within hours, conflicting local times caused chaotic scheduling and dangerous single-track collisions. British railway companies adopted standardized 'railway time' synced to Greenwich Mean Time in the 1840s, and an 1884 international conference in Washington later divided the globe into twenty-four hourly time zones.\n\n" +
      "V.\n" +
      "Timekeeping moved from gears to electronics in the late 1960s when watchmakers harnessed the piezoelectric property of quartz. When a tiny battery applies voltage to a tuning-fork-shaped quartz crystal, the crystal vibrates at exactly 32,768 times per second. A simple microchip counts those oscillations to advance the seconds hand, delivering accuracy within a few seconds per month at a fraction of the cost of a mechanical watch.\n\n" +
      "VI.\n" +
      "Modern science and global telecommunications demand far tighter synchronization than quartz can offer. Today, the International System of Units defines the second using cesium-133 atomic clocks, which measure the natural microwave frequency emitted when electrons jump between energy levels—roughly nine billion cycles per second. Losing less than one second over tens of millions of years, atomic clocks keep GPS satellites, financial networks, and power grids aligned to the billionth of a second.",
    questions: [
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph I describes ancient sundials (shadows) and water clocks (clepsydrae).",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation:
          "Paragraph II focuses on medieval tower clocks and the verge-and-foliot escapement.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph III explains how John Harrison's marine chronometer solved the problem of finding longitude at sea.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "B",
        explanation:
          "Paragraph IV shows how steam railways drove the adoption of standardized time zones.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "H",
        explanation:
          "Paragraph V explains how vibrating quartz crystals enabled inexpensive, accurate wristwatches.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph VI details cesium-133 atomic clocks and their nanosecond precision for GPS and telecommunications.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-09-p4",
    passage_title: "More Than Scenery: The Ecological and Social Value of Urban Parks",
    part_number: 4,
    difficulty: "hard",
    passage_text:
      "When nineteenth-century municipal reformers campaigned for large public parks in industrial cities, they often described them poetically as 'the lungs of the metropolis.' Today, urban ecologists and public-health researchers have quantified just how literally that metaphor applies. Dense networks of asphalt, concrete, and dark rooftops absorb solar radiation throughout the afternoon and release it slowly at night, creating the urban heat island effect that can leave downtown blocks four to seven degrees Celsius warmer than surrounding countryside. Parks interrupt this thermal trap: tree canopies cast direct shade over walkways, while leaves cool the surrounding air through evapotranspiration, releasing water vapor that absorbs ambient heat.\n\n" +
      "Beyond temperature regulation, vegetated open spaces act as vital sponges during intense rainstorms. In heavily paved neighborhoods, sudden downpours overwhelm storm drains within minutes, sending polluted runoff into nearby rivers. By contrast, park lawns, rain gardens, and bioswales—shallow, planted channels—slow down rainwater and allow it to percolate into underlying soil. Several coastal cities have gone a step further by designing 'sponge parks' along low-lying waterfronts that function as soccer fields and walking trails in dry weather, yet safely flood during seasonal typhoons or storm surges without damaging adjacent apartment blocks.\n\n" +
      "The psychological and social dividends of accessible greenery are equally well documented. Epidemiological studies across Europe and North America have found that residents living within a ten-minute walk of a well-maintained park report lower levels of chronic stress and higher rates of moderate physical activity, even after controlling for household income. Importantly, parks serve as rare 'third places'—neither home nor workplace—where retirees, teenagers, dog walkers, and recent immigrants share public space without having to purchase anything. Sociologists observe that casual, repeated encounters on park benches and community gardens foster neighborhood trust, a quality linked to faster mutual aid during emergencies such as heatwaves or power blackouts.\n\n" +
      "Yet urban greening carries an unintended risk that planners call 'ecological gentrification.' When a city transforms a neglected industrial rail corridor or polluted canal into a celebrated linear park, nearby property values and apartment rents frequently surge. Long-standing low-income tenants—often the very residents who previously lacked safe outdoor space—can find themselves priced out of the improved neighborhood. To prevent green amenities from displacing vulnerable communities, progressive municipalities now pair major park investments with inclusionary zoning, rent-stabilization measures, and community land trusts before construction even begins.\n\n" +
      "Not every neighborhood has room for a sprawling hundred-hectare botanical garden, prompting planners to innovate at smaller scales. Pocket parks tucked into vacant corner lots, shaded linear greenways beneath elevated transit tracks, and schoolyards opened to the public after hours can weave restorative nature into dense historic districts. Even narrow strips of native meadow planted along tram lines help cool asphalt corridors and support urban pollinators such as solitary bees and butterflies. Maintenance budgets also matter: drought-tolerant perennial grasses and native shrubs require far less irrigation and mowing than manicured ornamental lawns, freeing municipal crews to care for street trees. Treated as essential civic infrastructure rather than decorative afterthoughts, urban parks represent one of the most cost-effective tools cities possess to adapt to a hotter, wetter, and more crowded century.",
    questions: [
      {
        question_type: "mcq",
        question_text: "How do urban parks help counter the urban heat island effect?",
        options_json: [
          "By reflecting sunlight off dark asphalt surfaces into the upper atmosphere.",
          "Through tree-canopy shade and moisture released by leaves during evapotranspiration.",
          "By channeling cool river water beneath city apartment blocks.",
          "By replacing pedestrian walkways with underground tunnels.",
        ],
        correct_answer:
          "Through tree-canopy shade and moisture released by leaves during evapotranspiration.",
        explanation:
          "Paragraph 1 explains that tree canopies cast direct shade and leaves cool the air via evapotranspiration.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "What is the distinctive feature of 'sponge parks' described in Paragraph 2?",
        options_json: [
          "They are closed to the public throughout the summer months.",
          "They filter seawater into drinking water for coastal residents.",
          "They serve as recreational spaces in dry weather and absorb floodwater during storms.",
          "They use concrete walls to block all rainwater from entering the soil.",
        ],
        correct_answer:
          "They serve as recreational spaces in dry weather and absorb floodwater during storms.",
        explanation:
          "Paragraph 2 states that sponge parks function as soccer fields and trails in dry weather and safely flood during typhoons or storm surges.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "What does 'ecological gentrification' refer to in Paragraph 4?",
        options_json: [
          "The replacement of native wildflowers with exotic ornamental plants.",
          "Rising rents near new parks that push out long-term low-income residents.",
          "The refusal of real-estate developers to build apartments near parks.",
          "Increased air pollution caused by tourists visiting linear parks.",
        ],
        correct_answer:
          "Rising rents near new parks that push out long-term low-income residents.",
        explanation:
          "Paragraph 4 explains that celebrated park projects can drive up property values and rents, pricing out existing low-income tenants.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "How are dense neighborhoods without space for large parks adding greenery?",
        options_json: [
          "By demolishing historic schools to build hundred-hectare gardens.",
          "By creating pocket parks on vacant lots and opening schoolyards after hours.",
          "By banning private cars from all residential streets.",
          "By moving elevated transit tracks underground.",
        ],
        correct_answer:
          "By creating pocket parks on vacant lots and opening schoolyards after hours.",
        explanation:
          "Paragraph 5 mentions pocket parks on vacant corner lots, linear greenways under elevated tracks, and after-hours public schoolyards.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Downtown areas affected by the urban heat island effect can be up to seven degrees Celsius warmer than nearby rural areas.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 1 states that the urban heat island effect can leave downtown blocks 'four to seven degrees Celsius warmer than surrounding countryside.'",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "The health benefits of living near a park disappear once researchers account for household income.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 3 states that residents near parks report lower stress and higher physical activity 'even after controlling for household income.'",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Community gardens in Europe receive more municipal funding than sports facilities.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage mentions community gardens and soccer fields, but makes no comparison of municipal funding levels between them.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Some cities pair new park projects with rent-stabilization policies before construction starts to protect existing residents.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 states that progressive municipalities pair park investments with inclusionary zoning, rent-stabilization measures, and community land trusts before construction begins.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Pocket parks are more expensive to maintain per square meter than large botanical gardens.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "Paragraph 5 introduces pocket parks for dense districts, but does not compare their maintenance cost per square meter with botanical gardens.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-09-p5",
    passage_title: "Skyscrapers of Wood: The Rise of Mass Timber Architecture",
    part_number: 5,
    difficulty: "hard",
    passage_text:
      "For more than a century, the skyline of every modern metropolis has been defined by two materials: structural steel and reinforced concrete. Both offer extraordinary compressive and tensile strength, enabling engineers to raise towers hundreds of meters into the sky. Yet their environmental price tag is steep. Producing Portland cement alone accounts for roughly eight percent of global carbon-dioxide emissions, while smelting steel requires blast furnaces heated with fossil fuels. Searching for lower-carbon alternatives, architects and structural engineers are now reviving an ancient building material in a radically engineered form: mass timber.\n\n" +
      "Unlike conventional stick-frame lumber used in suburban houses, mass timber consists of thick structural panels and beams fabricated by bonding smaller boards together with high-strength adhesives under hydraulic pressure. The most versatile product, cross-laminated timber (CLT), alternates the grain direction of each stacked layer at ninety-degree angles, much like giant plywood. This cross-grain geometry gives CLT panels remarkable dimensional stability, preventing the warping and splitting that plague solid logs while allowing prefabricated wall and floor slabs to support heavy multi-story loads across both residential apartment blocks and commercial office towers.\n\n" +
      "Mass timber buildings offer compelling advantages on both climate ledgers and construction sites. Because growing trees absorb atmospheric carbon dioxide through photosynthesis, each cubic meter of timber locked inside a building frame stores roughly one metric ton of carbon for the structure's lifespan—provided the wood is harvested from sustainably managed forests. Furthermore, CLT panels arrive at urban job sites pre-cut by computer-guided saws with millimetric accuracy, complete with pre-drilled openings for plumbing and electrical conduits. Because timber weighs roughly one-fifth as much as reinforced concrete, builders can also pour shallower foundations on soft urban soils or add extra stories atop existing brick structures. Cranes can bolt a ten-story timber frame together in weeks rather than months, dramatically reducing neighborhood noise, dust, and truck deliveries.\n\n" +
      "When the idea of wooden high-rises first gained attention, fire-safety officials understandably raised alarms. Engineers addressed these concerns by demonstrating that thick mass timber behaves very differently from thin kindling. Exposed to intense flames, the outer surface of a heavy CLT beam chars slowly into a dense insulating layer of charcoal, protecting the load-bearing core inside for hours—a predictable rate that building codes now incorporate alongside automatic sprinkler systems. Acoustic engineers have also developed layered floor assemblies—combining timber slabs with mineral-wool insulation and thin concrete toppings—so footsteps and street traffic do not echo through wooden apartments. Even so, hurdles remain: timber's higher upfront material cost, susceptibility to moisture damage during rainy construction phases, and the need for strict certification to prevent illegal logging. Rather than replacing steel and concrete entirely, many architects envision hybrid towers that combine concrete cores for elevator shafts with lightweight timber floors above.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Making Portland ______ generates around eight percent of worldwide carbon-dioxide emissions. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "cement",
        explanation:
          "Paragraph 1 states: 'Producing Portland cement alone accounts for roughly eight percent of global carbon-dioxide emissions.'",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "In cross-laminated timber, each stacked layer is oriented at ninety-degree angles to alternate the ______ direction. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "grain",
        explanation:
          "Paragraph 2 explains that CLT 'alternates the grain direction of each stacked layer at ninety-degree angles'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Precisely pre-cut timber slabs speed up assembly on site and cut down on ______, dust, and truck traffic. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "noise",
        explanation:
          "Paragraph 3 states that rapid crane assembly dramatically reduces 'neighborhood noise, dust, and truck deliveries'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "During a fire, the outside of a thick timber beam forms a protective layer of ______ that shields the inner core. (ONE WORD ONLY from the passage)",
        options_json: null,
        correct_answer: "charcoal",
        explanation:
          "Paragraph 4 states that the outer surface 'chars slowly into a dense insulating layer of charcoal, protecting the load-bearing core inside'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text: "Under what condition does mass timber deliver net carbon-storage benefits?",
        options_json: [
          "Only when timber beams are coated in fire-resistant steel paint.",
          "When the wood is sourced from sustainably managed forests.",
          "When buildings are demolished and burned within twenty years.",
          "Only in dry climates where moisture cannot reach the panels.",
        ],
        correct_answer: "When the wood is sourced from sustainably managed forests.",
        explanation:
          "Paragraph 3 notes that timber stores carbon 'provided the wood is harvested from sustainably managed forests.'",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text: "How do many architects expect mass timber to be used in future tall buildings?",
        options_json: [
          "As a complete replacement for all concrete and steel worldwide.",
          "Mainly in hybrid designs that pair concrete cores with lighter timber floors.",
          "Strictly for single-story suburban houses rather than city towers.",
          "Without automatic sprinklers, since charcoal layers prevent all fires.",
        ],
        correct_answer:
          "Mainly in hybrid designs that pair concrete cores with lighter timber floors.",
        explanation:
          "Paragraph 4 concludes that rather than replacing steel and concrete entirely, architects envision hybrid towers with concrete cores and lightweight timber floors.",
        difficulty: "medium",
      },
    ],
  },
];
