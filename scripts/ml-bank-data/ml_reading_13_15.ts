import type { MlReadingPart } from "./types.ts";

export const ML_READING_13_15: MlReadingPart[] = [
  // =========================================================================
  // PAPER 13
  // =========================================================================

  // 13.1 — Train Stations (Part 1: Gap Fill, 6 Qs, 180-240 words)
  {
    passage_group_id: "ml-r-13-p1",
    passage_title: "Grand Terminals of the Railway Age",
    part_number: 1,
    difficulty: "easy",
    passage_text: `When steam locomotives first connected industrial cities in the nineteenth century, railway companies needed buildings that could handle thousands of passengers every day. Early terminals were modest wooden sheds, yet architects soon began designing monumental stone structures that served as civic gateways. A typical grand station was divided into two distinct zones: an ornate front [1] housing ticket offices, waiting lounges, and restaurants, and a vast iron-and-glass train shed behind it.

Building the shed posed an unusual engineering [2] because locomotives released thick clouds of coal smoke. Designers solved this by raising curved roofs high above the [3] and installing vents along the ridge so fumes could escape naturally. Daylight poured through the glazed panels, reducing the need for gas lamps during the day.

As electric and diesel trains replaced steam engines, soot ceased to be a problem, but many historic terminals faced [4] during the mid-twentieth century as air travel grew more popular. Fortunately, preservationists campaigned to save these landmarks. Today, restored stations often combine high-speed rail [5] with public markets, galleries, and cafés. Rather than functioning merely as places of [6], modern terminals have once again become vibrant centres of urban social life.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Complete gap [1] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "building",
        explanation:
          "The sentence contrasts the 'ornate front [1]' containing ticket offices and waiting lounges with the train shed behind it; 'building' (or 'hall'/'facade', with 'building' fitting 'an ornate front building housing...') fits naturally and grammatically.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [2] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "challenge",
        explanation:
          "'An unusual engineering challenge' is a standard collocation describing a technical problem caused by coal smoke that designers had to solve.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [3] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "tracks",
        explanation:
          "Curved roofs were raised high above the 'tracks' (or platforms) inside the train shed to allow smoke to rise and escape.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [4] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "demolition",
        explanation:
          "Because air travel grew popular, historic terminals were threatened with destruction, and preservationists campaigned to save them; 'faced demolition' fits the context.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [5] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "services",
        explanation:
          "'High-speed rail services' is a natural collocation referring to train operations combined with commercial and cultural spaces.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [6] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "transit",
        explanation:
          "'Places of transit' contrasts with 'vibrant centres of urban social life', showing stations are no longer just for passing through.",
        difficulty: "easy",
      },
    ],
  },

  // 13.2 — Volunteer Projects (Part 2: Matching 8 people to 10 descriptions A-J)
  {
    passage_group_id: "ml-r-13-p2",
    passage_title: "Community Volunteer Projects",
    part_number: 2,
    difficulty: "medium",
    passage_text: `A. Riverbank Clean-Up Crew — Meets every Saturday morning from 8:00 to 11:30 along the Chirchik canal. Volunteers collect plastic waste and plant native willow saplings. Boots and gloves are provided, and participants must be comfortable working outdoors in muddy conditions. No prior experience is required.

B. Evening Literacy Tutors — Runs Tuesday and Thursday evenings (18:30–20:00) at the Central Public Library. Volunteers help adult learners improve their reading and writing skills in small groups. Minimum commitment of three months; fluent Russian or Uzbek required.

C. Heritage Archive Digitizers — Flexible weekday afternoon shifts (13:00–17:00) inside the City Museum's climate-controlled basement. Volunteers scan historical photographs and type short captions into a database. Ideal for detail-oriented individuals who prefer quiet indoor work.

D. Mobile Soup Kitchen — Operates on Sunday evenings from 17:00 to 21:00. Volunteers prepare warm meals in a central kitchen and drive vans to distribute food across three districts. A valid driver's licence is mandatory for all team members.

E. Youth Coding Mentors — Saturday afternoon workshops (14:00–16:30) at the Innovation Hub for teenagers aged 13–16. Mentors guide students through beginner Python exercises. Basic programming knowledge is essential, and a six-week commitment is requested.

F. Botanical Garden Guides — Weekend daytime shifts (10:00–15:00) leading walking tours for school groups and tourists. Volunteers receive two weeks of paid-free botanical training before starting. Strong public-speaking skills and enthusiasm for plant science are needed.

G. Hospital Companion Service — Weekday mornings (09:00–12:00) visiting elderly patients who have few family visitors. Volunteers read newspapers aloud, play board games, and offer friendly conversation. Empathy and a calm manner are essential; no medical training needed.

H. Animal Shelter Caretakers — Daily shifts available, including Sunday mornings (08:30–12:00). Tasks include cleaning kennels, feeding rescued dogs, and walking them in the nearby park. Volunteers must be physically active and comfortable around large animals.

I. Community Theatre Stagehands — Friday evenings (18:00–22:00) assisting with lighting, sound cables, and set changes during amateur performances. Heavy lifting is occasionally involved. Training on basic stage equipment is provided on the first night.

J. Bicycle Repair Co-op — Wednesday afternoons (15:00–18:00) at the University Courtyard. Volunteers teach students how to fix flat tyres, adjust brakes, and oil chains. Mechanical experience is helpful, though beginners can assist with tool organization.`,
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Aziz works full-time Monday to Friday and wants to volunteer outdoors on Saturday mornings. He does not own a car and has no specialized technical skills.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "A (Riverbank Clean-Up Crew) meets Saturday mornings, is outdoors, and requires no prior experience or driving licence. E is Saturday afternoons and requires Python; F is daytime tours needing public-speaking training.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "2. Madina is a university student with classes every morning. She enjoys quiet indoor tasks, is accurate at typing, and wants a flexible weekday afternoon role.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "C (Heritage Archive Digitizers) offers flexible weekday afternoon shifts indoors, involving scanning photos and typing captions for detail-oriented people.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "3. Timur is a software developer free on Saturday afternoons. He wants to teach teenagers practical digital skills and can commit for two months.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "E (Youth Coding Mentors) runs Saturday afternoons, teaches Python to teenagers 13–16, and asks for a six-week commitment (easily covered by two months).",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "4. Gulnora is retired and free on weekday mornings. She prefers calm indoor interaction with older people and has no medical background.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "G (Hospital Companion Service) takes place on weekday mornings, involves calm conversation with elderly patients indoors, and requires no medical training.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "5. Sardor has a driver's licence and wants to help people directly with food on Sunday evenings after his family dinner.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "D (Mobile Soup Kitchen) operates Sunday evenings, distributes warm meals, and requires a valid driver's licence.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "6. Nargiza speaks fluent Uzbek and Russian, works until 17:30 on weekdays, and wants to help adults improve their education twice a week.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "B (Evening Literacy Tutors) meets Tuesday and Thursday evenings (18:30–20:00), teaches adult learners, and requires fluent Russian or Uzbek.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "7. Jasur loves animals, is energetic, and is only free on Sunday mornings to do active outdoor work.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "H",
        explanation:
          "H (Animal Shelter Caretakers) offers Sunday morning shifts, involves walking dogs in the park, and suits physically active animal lovers.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "8. Kamila enjoys live arts, is free on Friday nights, and does not mind physical work behind the scenes even though she has never operated stage lights.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "I (Community Theatre Stagehands) runs Friday evenings, involves heavy lifting behind the scenes, and provides training on basic stage equipment.",
        difficulty: "medium",
      },
    ],
  },

  // 13.3 — Natural Dyes (Part 3: Matching Headings I-VI to A-H)
  {
    passage_group_id: "ml-r-13-p3",
    passage_title: "The Chemistry and Revival of Natural Dyes",
    part_number: 3,
    difficulty: "medium",
    passage_text: `List of Headings:
A. The environmental cost of synthetic alternatives
B. Why ancient colours faded so quickly
C. How chemical binders lock colour into fibre
D. A resurgence driven by sustainable fashion
E. Rare pigments reserved for the wealthy
F. Sources hidden in roots, insects, and bark
G. The nineteenth-century laboratory breakthrough
H. Technical hurdles in scaling up natural production

I. Long before industrial chemistry, textile makers extracted colour from an astonishing variety of living organisms. Deep reds came from the crushed bodies of cochineal insects native to Central America, while madder roots yielded warm terracotta tones across Eurasia. Weld and saffron produced luminous yellows, and fermented indigo leaves created the coveted blues worn by merchants and farmers alike.

II. Obtaining raw pigment was only half the battle; without proper preparation, most plant extracts washed out after a single rainstorm. Craftspeople solved this problem using mordants—metallic salts such as alum, iron, or tannin—that form a molecular bridge between the dye and the textile fibre. By varying the mordant, a dyer could even coax completely different shades from the exact same plant bath.

III. Because certain natural dyes required vast quantities of labour or rare species, colour quickly became a marker of social rank. Tyrian purple, harvested from thousands of Mediterranean sea snails, cost more per gram than gold and was restricted by law to imperial robes. Similarly, brilliant scarlet fabrics signalled aristocratic privilege in medieval Europe.

IV. Everything changed in 1856 when an eighteen-year-old British chemist named William Henry Perkin accidentally synthesized a vivid purple compound while attempting to create an antimalarial drug from coal tar. Known as mauveine, this discovery launched the synthetic dye industry. Artificial colours were cheaper, brighter, and far more consistent than botanical extracts, rapidly displacing traditional workshops.

V. Yet the triumph of petrochemical dyes carried hidden ecological consequences. Modern textile dyeing is one of the largest industrial consumers of fresh water worldwide, and untreated factory runoff frequently releases heavy metals and persistent toxins into rivers. In many manufacturing hubs, aquatic ecosystems have suffered severe degradation near garment districts.

VI. Today, a growing number of independent designers and textile researchers are revisiting botanical dyeing. While natural pigments still struggle to match the uniformity required by mass-market retail, small-batch studios prize their subtle variations and biodegradability. Experimental farms are now cultivating dye crops alongside food plants, offering a slower, less polluting model for future wardrobes.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation:
          "Paragraph I catalogues the biological origins of traditional dyes—insects, roots, saffron, and leaves—matching 'Sources hidden in roots, insects, and bark'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph II explains how mordants (metallic salts) act as a molecular bridge binding dye to fibre, matching 'How chemical binders lock colour into fibre'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph III describes expensive dyes like Tyrian purple and scarlet restricted to emperors and aristocrats, matching 'Rare pigments reserved for the wealthy'.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation:
          "Paragraph IV focuses on William Henry Perkin's 1856 synthesis of mauveine, matching 'The nineteenth-century laboratory breakthrough'.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph V details water consumption and river pollution from petrochemical dyes, matching 'The environmental cost of synthetic alternatives'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph VI discusses designers and researchers returning to botanical dyes for sustainability, matching 'A resurgence driven by sustainable fashion'.",
        difficulty: "medium",
      },
    ],
  },

  // 13.4 — Cognitive Load (Part 4: 4 MCQ + 5 TFNI, >= 500 words)
  {
    passage_group_id: "ml-r-13-p4",
    passage_title: "Cognitive Load and the Architecture of Learning",
    part_number: 4,
    difficulty: "hard",
    passage_text: `In the late 1980s, Australian educational psychologist John Sweller introduced Cognitive Load Theory to explain why some instructional materials help learners master complex skills while others leave them overwhelmed. At the heart of his framework lies a well-established distinction between two memory systems: working memory, which temporarily holds and manipulates a handful of new ideas, and long-term memory, which stores vast networks of organized knowledge called schemas.

Working memory is notoriously narrow. When confronted with unfamiliar information, most adults can actively process only three to five novel elements at a time before performance drops sharply. Long-term memory, by contrast, has no known practical limit. Once a learner consolidates a procedure—such as solving a quadratic equation or reading musical notation—into a schema, that entire cluster of rules can be retrieved as a single unit, freeing working memory for higher-level reasoning.

Sweller classified the demands placed on working memory into three distinct categories. Intrinsic load refers to the inherent difficulty of the material itself, determined by how many interacting elements a learner must consider simultaneously. Learning isolated vocabulary words carries low intrinsic load, whereas balancing a chemical equation with multiple reactants carries high intrinsic load. Extraneous load, on the other hand, stems from poor instructional design: cluttered slides, split-attention diagrams where labels sit far from the image they explain, or irrelevant background music that forces the brain to filter out noise. Finally, germane load represents the productive mental effort devoted to building and refining schemas.

A central implication of this model is that teaching strategies effective for novices often backfire when applied to experts—a phenomenon researchers call the expertise reversal effect. Detailed step-by-step worked examples dramatically reduce extraneous load for beginners because they prevent aimless trial-and-error searching. However, once a student has already formed strong schemas, forcing them to study redundant explanations slows down processing and can actually impair transfer to new problems. At that stage, unguided problem-solving becomes more beneficial.

Critics of Cognitive Load Theory argue that measuring the three types of load separately in real classrooms remains notoriously difficult. Self-report questionnaires, in which students rate how hard a task felt, cannot easily distinguish productive struggle from confusion caused by bad layout. Physiological indicators such as pupil dilation, skin conductance, or heart-rate variability capture total mental effort rather than its specific source. Moreover, individual motivation and prior anxiety can alter how intensely a student perceives difficulty even when the underlying material is unchanged. Despite these measurement challenges, controlled experiments across mathematics, physics, computer programming, and medical training have repeatedly confirmed that eliminating split attention and sequencing tasks from simple to complex reliably accelerates learning and improves long-term retention.

For modern digital platforms, the lesson is unmistakable. Interactive apps packed with decorative animations, pop-up badges, flashing timers, and simultaneous audio-text narration often congratulate themselves on maximizing engagement, yet they frequently overload working memory before genuine comprehension begins. Effective instruction does not try to entertain every sense at once; instead, it respects the tight bottleneck of human attention so that durable understanding can take root.`,
    questions: [
      {
        question_type: "mcq",
        question_text:
          "According to the passage, what is the main advantage of forming schemas in long-term memory?",
        options_json: [
          "A. It permanently increases the physical capacity of working memory.",
          "B. It allows complex groups of rules to be recalled as one unit.",
          "C. It eliminates the need to practice mathematical or musical skills.",
          "D. It prevents learners from noticing irrelevant background distractions.",
        ],
        correct_answer: "B. It allows complex groups of rules to be recalled as one unit.",
        explanation:
          "Paragraph 2 states that once a procedure is consolidated into a schema, 'that entire cluster of rules can be retrieved as a single unit, freeing working memory'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Which of the following is given as an example of extraneous load?",
        options_json: [
          "A. Memorizing a list of unrelated foreign words.",
          "B. Balancing a chemical equation with several reactants.",
          "C. Diagrams whose labels are placed far away from the image.",
          "D. Spending mental effort to refine a problem-solving strategy.",
        ],
        correct_answer: "C. Diagrams whose labels are placed far away from the image.",
        explanation:
          "Paragraph 3 explicitly lists 'split-attention diagrams where labels sit far from the image they explain' as an example of extraneous load.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "What does the 'expertise reversal effect' demonstrate?",
        options_json: [
          "A. Beginners learn faster when given unguided discovery tasks.",
          "B. Experts forget basic schemas if they stop practicing regularly.",
          "C. Worked examples that help novices can hinder advanced learners.",
          "D. Complex subjects should be taught without any visual aids.",
        ],
        correct_answer: "C. Worked examples that help novices can hinder advanced learners.",
        explanation:
          "Paragraph 4 explains that detailed worked examples help beginners, whereas for students with strong schemas, redundant explanations slow processing and impair transfer.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "What is the author's attitude toward heavily animated educational apps?",
        options_json: [
          "A. Cautiously optimistic about their motivational benefits.",
          "B. Critical of their tendency to overwhelm learners' attention.",
          "C. Convinced they are superior to traditional classroom slides.",
          "D. Indifferent because they have not yet been tested in schools.",
        ],
        correct_answer: "B. Critical of their tendency to overwhelm learners' attention.",
        explanation:
          "The final paragraph criticizes interactive apps packed with decorative animations and pop-ups for overloading working memory.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "John Sweller developed Cognitive Load Theory while working at a university in Sydney.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage identifies Sweller as an 'Australian educational psychologist', but never mentions Sydney or which specific university he worked at.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "Most adults can actively manipulate at least ten unfamiliar elements in working memory at once.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 2 states that most adults can actively process 'only three to five novel elements at a time'.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Physiological measurements such as pupil dilation can reliably separate germane load from extraneous load.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 5 states that pupil dilation and heart-rate variability 'capture total mental effort rather than its specific source'.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Controlled studies in medical training have supported the benefits of reducing split attention.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 5 confirms that controlled experiments across mathematics, physics, and medical training show eliminating split attention accelerates learning.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Educational software companies are legally required in Australia to follow Cognitive Load Theory guidelines.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "There is no mention of any legal requirement for software companies in Australia or elsewhere.",
        difficulty: "medium",
      },
    ],
  },

  // 13.5 — Permafrost Roads (Part 5: 4 verbatim gap_fill + 2 mcq, >= 450 words)
  {
    passage_group_id: "ml-r-13-p5",
    passage_title: "Engineering Highways Across Thawing Permafrost",
    part_number: 5,
    difficulty: "hard",
    passage_text: `Across the high-latitude regions of Siberia, Alaska, and northern Canada, thousands of kilometres of vital highways rest atop permafrost—ground that has remained continuously frozen for at least two consecutive years. When intact, ice-rich permafrost behaves almost like solid concrete, capable of supporting heavy freight trucks and bridges. Yet rising Arctic temperatures are destabilizing this frozen foundation, turning once-reliable transport corridors into undulating ribbons of cracked asphalt and sunken embankments.

The damage begins with a deceptively simple physical change. Dark road surfaces absorb far more solar radiation than surrounding snow or tundra vegetation, warming the soil directly beneath the pavement. As buried ice lenses melt, the resulting water drains away or pools into soft cavities, causing the roadbed to subside unevenly. Engineers refer to this irregular collapse as thermokarst settlement. In severe cases, deep longitudinal fissures split the carriageway, forcing authorities to impose strict weight limits or close entire stretches during summer months.

Traditional repair methods often worsen the problem. Simply pouring fresh layers of asphalt into sunken dips adds extra weight and traps even more heat, accelerating further thaw below. Consequently, geotechnical engineers have developed passive cooling techniques designed to keep the underlying permafrost frozen year-round without external electricity.

One widely adopted innovation is the thermosyphon—a sealed metal pipe partially filled with carbon dioxide or ammonia and buried vertically alongside the embankment. During winter, when air temperatures plunge far below the ground temperature, gas inside the pipe rises to the exposed upper radiator, condenses into liquid, and flows back down to absorb heat from the soil. In summer, the cycle stops automatically, acting as a one-way thermal valve that preserves winter cold deep underground.

Another promising strategy uses crushed-rock embankments. Rather than compacting fine gravel, builders lay coarse, angular stones with large air pockets between them. Cold winter air sinks into these voids and displaces warmer air upward, whereas in summer the stagnant air pockets act as an insulating blanket. Some experimental corridors even incorporate reflective white coatings, shade canopies, or lightweight foam boards beneath the pavement to deflect incoming sunlight and slow seasonal heat transfer into the subsoil.

Still, no single engineering fix can completely halt rapid regional warming. Climate models indicate that northern latitudes are heating at more than twice the global average rate, placing unprecedented financial and technical strain on Arctic highway and bridge budgets. Transportation planners increasingly combine thermosyphons and ventilated embankments with satellite radar monitoring that detects millimetre-scale ground movement long before potholes appear, allowing maintenance crews to intervene early. Where thaw becomes irreversible and soil bearing capacity collapses altogether, remote northern communities must sometimes abandon paved highways in favour of seasonal winter ice roads, gravel tracks, or elevated steel viaducts anchored deep into solid bedrock.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: Undisturbed permafrost containing ice is nearly as strong as solid _____.",
        options_json: null,
        correct_answer: "concrete",
        explanation:
          "Paragraph 1 states: 'When intact, ice-rich permafrost behaves almost like solid concrete'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: Dark pavement absorbs solar heat, melting underground ice lenses and creating soft _____ that cause uneven sinking.",
        options_json: null,
        correct_answer: "cavities",
        explanation:
          "Paragraph 2 explains: 'the resulting water drains away or pools into soft cavities, causing the roadbed to subside unevenly'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: A thermosyphon functions automatically like a one-way thermal _____ to keep winter cold in the ground.",
        options_json: null,
        correct_answer: "valve",
        explanation:
          "Paragraph 4 states: 'acting as a one-way thermal valve that preserves winter cold deep underground'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: In crushed-rock embankments, trapped air pockets serve as an insulating _____ during the summer.",
        options_json: null,
        correct_answer: "blanket",
        explanation:
          "Paragraph 5 states: 'whereas in summer the stagnant air pockets act as an insulating blanket'.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "Why does adding new layers of asphalt to sunken permafrost roads often fail?",
        options_json: [
          "A. Fresh asphalt cracks immediately in sub-zero winter temperatures.",
          "B. The extra mass and retained heat speed up underground melting.",
          "C. Asphalt reacts chemically with ammonia inside thermosyphons.",
          "D. Heavy trucks scrape off new pavement before it can harden.",
        ],
        correct_answer: "B. The extra mass and retained heat speed up underground melting.",
        explanation:
          "Paragraph 3 notes that pouring fresh asphalt 'adds extra weight and traps even more heat, accelerating further thaw below'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "How do planners use satellite radar on vulnerable northern highways?",
        options_json: [
          "A. To measure vehicle weights on summer roads.",
          "B. To spot tiny ground shifts before surface damage becomes visible.",
          "C. To locate underground deposits of crushed angular rock.",
          "D. To melt seasonal ice roads earlier in the spring.",
        ],
        correct_answer: "B. To spot tiny ground shifts before surface damage becomes visible.",
        explanation:
          "Paragraph 6 states that satellite radar monitoring 'detects millimetre-scale ground movement long before potholes appear'.",
        difficulty: "hard",
      },
    ],
  },

  // =========================================================================
  // PAPER 14
  // =========================================================================

  // 14.1 — Tea Culture (Part 1: Gap Fill, 6 Qs, 180-240 words)
  {
    passage_group_id: "ml-r-14-p1",
    passage_title: "The Journey of Tea Across Eurasia",
    part_number: 1,
    difficulty: "easy",
    passage_text: `For centuries, tea has been far more than a simple beverage; it has shaped trade routes, social rituals, and architectural spaces across Eurasia. Originating in southwestern China, Camellia sinensis was initially prized as a medicinal [1] before becoming a daily drink during the Tang Dynasty. Merchants pressed steamed leaves into dense [2] so they could be transported easily by packhorse along mountain trails.

As tea travelled westward along the Silk Road, each region adapted its preparation to local customs. In Central Asia, teahouses—known as choyxonas—became essential community [3] where neighbours gathered on raised wooden platforms to discuss news, negotiate business, and share hospitality. Green tea was favoured for its refreshing quality during hot summers, while black tea gained [4] during colder months.

Meanwhile, maritime trade carried tea to Europe in the seventeenth century, sparking a craze among aristocratic salons in Amsterdam, London, and Lisbon. At first, high import [5] made it a luxury reserved for wealthy households, who locked their precious leaves inside ornate silver caddies to prevent servants from sampling them. Over time, expanding plantations in India and Ceylon dramatically lowered prices, transforming tea into an everyday [6] across Britain, Russia, and beyond, celebrated in afternoon parlours and bustling workers' cafés alike.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Complete gap [1] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "herb",
        explanation:
          "Before becoming a daily drink, Camellia sinensis was used as a medicinal 'herb' (or 'plant'/'tonic').",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [2] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "bricks",
        explanation:
          "Historically, steamed tea leaves were compressed into solid 'bricks' (or 'cakes') for long-distance transport by packhorse.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [3] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "hubs",
        explanation:
          "Choyxonas served as essential community 'hubs' (or 'centres') where neighbours met.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [4] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "popularity",
        explanation:
          "'Gained popularity' is a natural collocation contrasting winter preference for black tea with summer preference for green tea.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [5] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "taxes",
        explanation:
          "High import 'taxes' (or 'duties'/'tariffs') kept early European tea expensive and exclusive.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [6] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "staple",
        explanation:
          "Contrasting with a 'luxury', lower prices turned tea into an everyday 'staple' (or 'habit'/'necessity').",
        difficulty: "easy",
      },
    ],
  },

  // 14.2 — Film Societies (Part 2: Matching 8 people to 10 descriptions A-J)
  {
    passage_group_id: "ml-r-14-p2",
    passage_title: "Local Film Societies & Cinema Clubs",
    part_number: 2,
    difficulty: "medium",
    passage_text: `A. Silent Era Appreciation Group — Meets the first Sunday afternoon of every month (15:00–17:30) in the Conservatory Hall. Screenings feature restored 1920s silent films accompanied by live piano improvisation. Tea and pastries are included in the modest entry fee.

B. Midnight Sci-Fi Vault — Friday nights at 23:00 in the Underground Studio. Shows cult science-fiction and fantasy films from the 1970s and 1980s. Audience members are encouraged to dress up, and lively commentary during the film is part of the fun. Strictly ages 18+.

C. World Documentary Forum — Tuesday evenings (19:00–21:30) at the Civic Auditorium. Screens recent non-fiction films about global ecology, human rights, and urban architecture. Each screening is followed by a 30-minute moderated discussion with local journalists.

D. Student Short-Film Collective — Thursday afternoons (16:00–18:00) in Room 204 of the Arts Faculty. Open to amateur filmmakers aged 16–24 who want constructive feedback on their own short projects before submitting to festivals. Bring your film on a USB drive.

E. Classic Uzbek Cinema Circle — Saturday mornings (10:30–13:00) at the Heritage Theatre. Celebrates twentieth-century regional directors with restored 35mm prints. All films are shown in their original language with English subtitles provided for international guests.

F. Family Matinee Club — Saturday afternoons (14:00–16:00) at the Community Centre. Screens animated features and gentle adventure stories suitable for children aged 5–12 and their parents. Pushchair access and quiet lighting are available throughout.

G. Directors' Craft Workshop — Wednesday evenings (18:30–21:00) at the Media Lab. Focuses on technical analysis—lighting, camera movement, and sound editing—using short clips from contemporary cinema. Ideal for aspiring cinematographers; no full-length films are shown.

H. French New Wave Society — Monday evenings (19:30–22:00) at Café Lumière. Screens French-language classics from the 1950s and 1960s with Russian subtitles. Seating is limited to 25 guests around café tables; coffee and light snacks are available to order.

I. Outdoor Summer Rooftop Cinema — Thursday nights at 21:00 (June–August only) on the Central Hotel Terrace. Shows popular recent comedies and romantic dramas under the stars. Headphones are provided so city noise never interrupts the dialogue.

J. Horror & Thriller Archive — Alternate Saturday nights (20:30–23:00) at the Old Warehouse. Explores classic psychological thrillers and gothic mysteries. Not recommended for nervous viewers; warm blankets are provided as the venue has no heating.`,
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Elena is visiting from London and only understands English. She is free on Saturday mornings and wants to see historic local cinema.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "E (Classic Uzbek Cinema Circle) meets Saturday mornings, shows 20th-century regional films, and provides English subtitles.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "2. Davron is 19, loves 1980s space-adventure movies, and wants an energetic late-night crowd on Fridays where talking isn't frowned upon.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "B (Midnight Sci-Fi Vault) is Friday nights at 23:00, screens 1970s–80s sci-fi, welcomes lively commentary, and is 18+.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "3. Malika wants to take her seven-year-old son to a relaxed Saturday afternoon screening where bright exit lights won't scare him.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "F (Family Matinee Club) is on Saturday afternoons, designed for children 5–12, and offers quiet lighting.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "4. Rustam is an undergraduate filming a five-minute drama. He is free Thursday afternoons and wants peer critique before entering competitions.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "D (Student Short-Film Collective) meets Thursday afternoons, targets amateur filmmakers 16–24, and offers constructive feedback before festival submissions.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "5. Nilufar is interested in environmental issues and enjoys debating real-world topics after a film on Tuesday nights.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "C (World Documentary Forum) meets Tuesday evenings, screens ecology documentaries, and holds a 30-minute moderated discussion.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "6. Bekzod wants to learn how professional camera angles and lighting work. He is free Wednesday evenings and doesn't mind skipping full movies.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "G (Directors' Craft Workshop) meets Wednesday evenings, analyzes lighting and camera movement using short clips, and shows no full-length films.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "7. Zarina loves classical piano music and wants a calm Sunday afternoon event with refreshments included.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "A (Silent Era Appreciation Group) meets Sunday afternoons, features live piano accompaniment, and includes tea and pastries.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "8. Sergey reads Russian subtitles comfortably, prefers intimate café seating, and is looking for 1960s European cinema on Monday nights.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "H",
        explanation:
          "H (French New Wave Society) meets Monday evenings at Café Lumière with 25 seats, showing 1950s–60s French classics with Russian subtitles.",
        difficulty: "medium",
      },
    ],
  },

  // 14.3 — Early Seismographs (Part 3: Matching Headings I-VI to A-H)
  {
    passage_group_id: "ml-r-14-p3",
    passage_title: "Listening to the Earth: Early Seismographs",
    part_number: 3,
    difficulty: "medium",
    passage_text: `List of Headings:
A. Overcoming scepticism through a distant tremor
B. Why modern sensors still rely on springs
C. An ingenious bronze vessel with eight dragons
D. The problem of recording motion without moving the pen
E. Turning ground vibrations into permanent lines
F. How earthquake prediction saved medieval cities
G. A global network born from scientific cooperation
H. Simple household objects used as makeshift alarms

I. Almost two thousand years before electronic sensors, the Chinese polymath Zhang Heng unveiled a remarkable earthquake detector in 132 CE. Shaped like a large bronze urn, the instrument featured eight sculpted dragons holding small bronze balls in their mouths, with eight open-mouthed toads seated below. When a tremor struck, an internal pendulum shifted, tripping a lever that caused the dragon facing the quake's direction to drop its ball into the toad beneath with a sharp clang.

II. For centuries, however, Zhang Heng's internal mechanism remained lost, and European observers relied on far cruder indicators. In the eighteenth century, scientists placed bowls filled to the brim with mercury or water on stone tables, noting which side spilled after a shock. Others suspended heavy lead weights from tall ceilings over trays of fine sand so that any sway would trace a brief groove.

III. A decisive conceptual leap arrived in the late nineteenth century when British engineers working in Japan realized that an instrument could only measure ground motion if part of it stayed still. Because everything attached to the earth shakes together during a quake, they mounted a heavy suspended mass—an inertial pendulum—so loosely that the frame vibrated around it while the mass remained momentarily stationary.

IV. Recording that relative motion cleanly required further ingenuity. Early mechanical seismographs attached a fine needle to the stationary mass, allowing it to scratch delicate white lines onto a rotating drum covered in soot-blackened paper. Later designs replaced soot with photographic film and a tiny beam of light, eliminating friction between the stylus and the moving page.

V. Even after reliable seismographs were built, many officials doubted whether tremors too faint to feel could carry useful information. In 1889, German physicist Ernst von Rebeur-Paschwitz noticed an unexpected series of waves on his sensitive astronomical pendulum in Potsdam. Weeks later, newspapers confirmed that a major earthquake had struck Tokyo at that exact moment—proving for the first time that seismic waves travel right through the planet.

VI. That discovery transformed seismology from a local curiosity into an international science. By the early twentieth century, standardized stations across continents were exchanging paper seismograms by mail, enabling researchers to triangulate epicentres and map the Earth's liquid outer core and solid inner core from afar.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph I describes Zhang Heng's 132 CE bronze urn decorated with eight dragons and toads, matching 'An ingenious bronze vessel with eight dragons'.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "H",
        explanation:
          "Paragraph II describes crude detectors using bowls of water/mercury and suspended weights over sand, matching 'Simple household objects used as makeshift alarms'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph III explains how an inertial pendulum stays still while the frame shakes, solving 'The problem of recording motion without moving the pen'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph IV details how needles on smoked paper and light beams on film created lasting traces, matching 'Turning ground vibrations into permanent lines'.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph V recounts how a Potsdam instrument recorded a Tokyo quake, silencing doubts and matching 'Overcoming scepticism through a distant tremor'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation:
          "Paragraph VI explains how standardized stations worldwide shared data to map Earth's interior, matching 'A global network born from scientific cooperation'.",
        difficulty: "easy",
      },
    ],
  },

  // 14.4 — Green Roofs (Part 4: 4 MCQ + 5 TFNI, >= 500 words)
  {
    passage_group_id: "ml-r-14-p4",
    passage_title: "Living Ceilings: Evaluating Urban Green Roofs",
    part_number: 4,
    difficulty: "hard",
    passage_text: `As cities expand and dark asphalt replaces meadows and wetlands, urban centres increasingly suffer from two linked environmental pressures: intense summer heat islands and sudden flash flooding during heavy storms. In response, municipal planners from Basel to Singapore have turned upward, encouraging building owners to convert barren flat roofs into living ecosystems known as green roofs.

A modern green roof is far more sophisticated than a layer of garden soil dumped onto concrete. Beneath the vegetation lies a carefully engineered sandwich: a waterproof membrane, a root barrier to stop aggressive plants from puncturing the building, a drainage layer that channels excess rainwater, a filter fabric, and finally a lightweight mineral substrate. Engineers distinguish between two main designs. Extensive green roofs carry shallow growing media—often just ten centimetres deep—planted with drought-tolerant mosses, grasses, and sedums that require minimal watering or structural reinforcement. Intensive green roofs, by contrast, resemble full rooftop parks with deep soil capable of supporting shrubs, vegetables, and even small trees, though they demand hefty steel beams and regular maintenance.

The hydrological benefits of these vegetated layers are well documented. During a sudden downpour, conventional tar roofs shed nearly all rainfall immediately into storm drains, overwhelming municipal pipes. By absorbing water in their substrate and releasing it slowly through evaporation, extensive green roofs can retain between fifty and seventy percent of annual precipitation in temperate climates, delaying peak runoff by several hours. Furthermore, shading and plant transpiration keep roof membranes dramatically cooler—often thirty degrees Celsius below adjacent black-tar surfaces on bright July afternoons—which lowers air-conditioning demand on top floors and shields waterproofing materials from ultraviolet cracking.

Beyond water and temperature, urban ecologists have investigated whether rooftops can act as stepping stones for biodiversity. Surveys in Zurich and London revealed dozens of wild bee, beetle, and spider species colonizing vegetated roofs several storeys above street level, particularly when planners varied substrate depth and included native wildflowers rather than uniform monocultures. Ground-nesting birds such as skylarks and lapwings have also been recorded breeding on undisturbed industrial roofs.

Nevertheless, green roofs are not a universal cure-all. Retrofitting older buildings with deep intensive gardens is often prohibitively expensive because existing columns cannot bear saturated soil loads. Even lightweight extensive roofs cost roughly twice as much upfront as standard gravel ballasting, deterring private developers whose financial horizon is limited to short-term resale. Critics also point out that in arid cities with prolonged summer droughts, maintaining lush rooftop lawns can consume scarce municipal water unless drought-adapted native succulents are chosen carefully.

To bridge this gap, several cities have paired financial incentives with mandatory regulations. Basel, for instance, requires all new flat-roofed developments to include native vegetation and offers partial subsidies funded by energy-saving levies. Similarly, Toronto and Copenhagen have passed bylaws mandating vegetated roofs on large commercial, residential, and institutional buildings, while offering expedited building permits to compliant architects. Furthermore, researchers are testing lightweight recycled substrates made from crushed brick and expanded clay to cut structural deadweight on older apartment blocks. When designed with local climate, biodiversity goals, and structural limits in mind, living roofs transform wasted urban space into resilient, multi-purpose infrastructure.`,
    questions: [
      {
        question_type: "mcq",
        question_text:
          "What is the primary purpose of the root barrier in a green roof?",
        options_json: [
          "A. To hold extra rainwater for dry summer weeks.",
          "B. To prevent plant roots from damaging the building below.",
          "C. To keep lightweight mineral soil from blowing away.",
          "D. To reflect ultraviolet sunlight back into the atmosphere.",
        ],
        correct_answer: "B. To prevent plant roots from damaging the building below.",
        explanation:
          "Paragraph 2 specifies 'a root barrier to stop aggressive plants from puncturing the building'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "How do extensive green roofs differ from intensive green roofs?",
        options_json: [
          "A. Extensive roofs use thinner soil and low-maintenance plants.",
          "B. Extensive roofs can support full-sized trees and public parks.",
          "C. Intensive roofs never require extra structural steel support.",
          "D. Intensive roofs retain less rainwater than bare tar roofs.",
        ],
        correct_answer: "A. Extensive roofs use thinner soil and low-maintenance plants.",
        explanation:
          "Paragraph 2 explains that extensive roofs have shallow growing media (~10 cm) with drought-tolerant plants requiring minimal watering or reinforcement.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "According to surveys in Zurich and London, what increases biodiversity on green roofs?",
        options_json: [
          "A. Planting a single uniform grass species across the whole roof.",
          "B. Installing bright artificial lighting to attract night insects.",
          "C. Using varied soil depths and native wildflowers.",
          "D. Applying chemical fertilizers every spring.",
        ],
        correct_answer: "C. Using varied soil depths and native wildflowers.",
        explanation:
          "Paragraph 4 notes higher colonization 'particularly when planners varied substrate depth and included native wildflowers rather than uniform monocultures'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Why are private developers often reluctant to install extensive green roofs?",
        options_json: [
          "A. They double the initial construction cost compared with gravel.",
          "B. Insurance companies refuse to cover buildings with plants on top.",
          "C. Roof membranes decay faster under vegetation than under bare sun.",
          "D. Tenants complain about insects entering upper-floor windows.",
        ],
        correct_answer: "A. They double the initial construction cost compared with gravel.",
        explanation:
          "Paragraph 5 states that extensive roofs 'cost roughly twice as much upfront as standard gravel ballasting, deterring private developers'.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Green roofs can help extend the lifespan of waterproofing membranes by protecting them from sunlight.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 3 states that cooler temperatures and shading shield 'waterproofing materials from ultraviolet cracking'.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Singapore currently has more square metres of green roofs than any other city in Asia.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "Singapore is mentioned in Paragraph 1 as one city encouraging green roofs, but no ranking or area comparison is given.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "In temperate climates, extensive green roofs can retain up to seventy percent of yearly rainfall.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 3 states they 'can retain between fifty and seventy percent of annual precipitation in temperate climates'.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Older buildings can easily be converted into intensive rooftop parks without reinforcing their columns.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 5 states that retrofitting older buildings with deep intensive gardens is often prohibitively expensive 'because existing columns cannot bear saturated soil loads'.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Basel's green-roof subsidies have reduced the city's total electricity consumption by fifteen percent.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "Paragraph 6 mentions Basel's subsidies funded by energy-saving levies, but gives no percentage reduction in citywide electricity use.",
        difficulty: "hard",
      },
    ],
  },

  // 14.5 — Linguistic Relativity (Part 5: 4 verbatim gap_fill + 2 mcq, >= 450 words)
  {
    passage_group_id: "ml-r-14-p5",
    passage_title: "Does Language Shape Thought? Revisiting Linguistic Relativity",
    part_number: 5,
    difficulty: "hard",
    passage_text: `Does the language we speak merely express our thoughts, or does it actively steer the way we perceive the world? This question—known as linguistic relativity, or the Sapir–Whorf hypothesis—has sparked fierce debate among linguists, anthropologists, and cognitive psychologists for nearly a century.

In its strongest form, sometimes called linguistic determinism, the theory claimed that language strictly imprisons thought, making concepts impossible to grasp if a speaker lacks words for them. By the 1960s, most scientists rejected this extreme view. Babies think and categorize objects long before speaking, and bilingual speakers effortlessly translate ideas between languages with very different grammars. Yet a subtler, weaker version of the hypothesis has enjoyed a remarkable scientific revival over the past two decades.

Rather than asking whether language makes certain thoughts impossible, modern researchers examine whether habitual grammar and vocabulary nudge attention toward specific features of experience. Consider spatial orientation. Speakers of English or Uzbek routinely describe locations relative to their own bodies—saying a cup sits to the "left" or "right" of a plate. By contrast, speakers of Guugu Yimithirr, an Indigenous language of northern Australia, rely almost exclusively on cardinal directions: north, south, east, and west. To speak their language grammatically, they must track compass orientation constantly, even indoors or in unfamiliar cities. Experiments show that they remember arrangements of objects in absolute geographic space rather than from their personal viewpoint.

Colour perception offers another striking test case. Russian, Greek, and Turkish distinguish obligatorily between light blue and dark blue using two unrelated basic words—in Russian, goluboy and siniy—whereas English treats both as shades of "blue." In laboratory timing tasks, Russian speakers proved measurably faster than English speakers at spotting subtle differences between two blue squares when one belonged to goluboy and the other to siniy. Crucially, however, when participants were asked to repeat random digits aloud while performing the colour task—a technique that occupies verbal working memory—the Russian advantage vanished. This demonstrates that language influences perception online during active thought rather than permanently rewiring the retina.

Grammatical gender and event descriptions also leave subtle footprints. When speakers witness an accidental spill, English speakers tend to say "John broke the vase," mentioning the agent even when it was unintentional, whereas Spanish or Japanese speakers more often use passive phrasing like "The vase broke." Follow-up memory tests reveal that English speakers recall who caused an accident more accurately, while Japanese speakers remember the event's outcome equally well without fixating on blame.

Together, these findings replace old caricatures with a nuanced conclusion: language does not build impenetrable walls around the human mind, nor does it prevent speakers from learning new concepts across cultures, but it does act as a spotlight, illuminating certain details of reality until noticing them becomes second nature.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: The extreme view that language completely restricts what people can think is known as linguistic _____.",
        options_json: null,
        correct_answer: "determinism",
        explanation:
          "Paragraph 2 states: 'In its strongest form, sometimes called linguistic determinism, the theory claimed that language strictly imprisons thought'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: Speakers of Guugu Yimithirr must constantly monitor their _____ orientation to speak grammatically.",
        options_json: null,
        correct_answer: "compass",
        explanation:
          "Paragraph 3 states: 'they must track compass orientation constantly, even indoors or in unfamiliar cities'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: When verbal memory was busy, the Russian advantage disappeared, proving language does not alter the _____ permanently.",
        options_json: null,
        correct_answer: "retina",
        explanation:
          "Paragraph 4 states: 'language influences perception online during active thought rather than permanently rewiring the retina'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: The author compares language to a _____ that draws attention to particular aspects of the world.",
        options_json: null,
        correct_answer: "spotlight",
        explanation:
          "The final paragraph states: 'it does act as a spotlight, illuminating certain details of reality'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Why did researchers ask participants to repeat random digits aloud during the Russian colour experiment?",
        options_json: [
          "A. To test whether bilinguals could count faster than monolinguals.",
          "B. To tie up verbal memory and see if the colour advantage depended on language.",
          "C. To measure how background noise affects eyesight in dark rooms.",
          "D. To prevent participants from memorizing the order of the squares.",
        ],
        correct_answer: "B. To tie up verbal memory and see if the colour advantage depended on language.",
        explanation:
          "Paragraph 4 explains that repeating digits 'occupies verbal working memory', causing the Russian advantage to vanish and proving it relies on active language processing.",
        difficulty: "hard",
      },
      {
        question_type: "mcq",
        question_text:
          "What did memory tests on accidental events reveal about English and Japanese speakers?",
        options_json: [
          "A. Japanese speakers forgot the outcome of accidents more frequently.",
          "B. English speakers were better at remembering who caused an accident.",
          "C. Neither group could remember accidental events after ten minutes.",
          "D. Spanish speakers blamed individuals more often than English speakers.",
        ],
        correct_answer: "B. English speakers were better at remembering who caused an accident.",
        explanation:
          "Paragraph 5 states that 'English speakers recall who caused an accident more accurately' due to agent-focused phrasing.",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // PAPER 15
  // =========================================================================

  // 15.1 — Mountain Trails (Part 1: Gap Fill, 6 Qs, 180-240 words)
  {
    passage_group_id: "ml-r-15-p1",
    passage_title: "Preserving High-Altitude Mountain Trails",
    part_number: 1,
    difficulty: "easy",
    passage_text: `Every summer, millions of hikers lace up their boots and head into alpine valleys seeking fresh air, quiet forests, and dramatic mountain views. While walking may seem like a harmless pastime, heavy foot traffic along fragile mountain [1] can cause severe soil erosion within just a few seasons. When hikers step off narrow paths to avoid mud or puddles, they trample delicate cushion plants and wildflower meadows that take decades to [2].

To protect these vulnerable landscapes, trail crews use traditional stonework techniques. On steep slopes, workers build sturdy stone [3] that channel rainwater off the path before it can wash away loose gravel and expose tree roots. Across boggy meadows, crews lay raised wooden boardwalks so boots never sink into wet [4] during spring snowmelt.

Visitors also play a vital [5] in conservation. Simple habits—such as carrying out all food wrappers, camping on durable rock surfaces rather than fragile grass, yielding to uphill hikers on narrow ledges, and staying strictly on marked routes—dramatically reduce human [6]. By respecting these guidelines, today's trekkers ensure that alpine ecosystems remain unspoiled, resilient, and vibrant for future generations of explorers.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Complete gap [1] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "trails",
        explanation:
          "Heavy foot traffic along mountain 'trails' (or 'paths'/'slopes') causes soil erosion.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [2] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "recover",
        explanation:
          "Fragile alpine cushion plants take decades to 'recover' (or 'regrow') once trampled.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [3] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "drains",
        explanation:
          "Stone 'drains' (or 'channels'/'steps') divert rainwater off steep paths to prevent gravel from washing away.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [4] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "soil",
        explanation:
          "Raised wooden boardwalks keep boots out of wet 'soil' (or 'ground'/'mud') in boggy meadows.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [5] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "role",
        explanation:
          "'Play a vital role' is a standard academic collocation.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [6] in the text. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "impact",
        explanation:
          "'Reduce human impact' is the standard environmental collocation fitting the context.",
        difficulty: "easy",
      },
    ],
  },

  // 15.2 — Science Fairs (Part 2: Matching 8 people to 10 descriptions A-J)
  {
    passage_group_id: "ml-r-15-p2",
    passage_title: "Regional Science & Innovation Fair Events",
    part_number: 2,
    difficulty: "medium",
    passage_text: `A. Young Inventors' Expo — Saturday 10:00–14:00 in Hall 1. Designed for primary-school pupils aged 7–11. Children present cardboard prototypes and simple battery circuits. Parents may stay beside the tables, and every participant receives a participation ribbon.

B. Solar Car Time Trials — Sunday 11:00–15:00 in the Outdoor Courtyard. Teams of high-school students race miniature vehicles powered exclusively by photovoltaic panels. Races are cancelled if heavy rain occurs; no chemical batteries are permitted.

C. Molecular Gastronomy Kitchen — Saturday 15:00–17:00 in the Science Café. A live culinary chemistry demonstration showing how fruit juices turn into edible spheres using seaweed extract. Open to ages 14+; free tastings included at the end.

D. Robotics Obstacle Challenge — Saturday 09:30–16:00 in the Main Arena. University and senior-high teams programme autonomous wheeled robots to navigate a maze without remote controls. Spectators watch from tiered seating; teams must bring their own laptops.

E. Astronomy Planetarium Dome — Daily sessions every hour (10:00–18:00) inside an inflatable dark dome. Visitors lie on floor cushions for a 40-minute guided tour of constellations and exoplanets. Suitable for all ages; quiet atmosphere required.

F. Clean Water Engineering Lab — Sunday 10:00–13:00 in Workshop Room B. Hands-on session where attendees build low-cost sand and charcoal water filters from recycled bottles. All materials are supplied free of charge; ideal for ecology enthusiasts.

G. Medical Biotech Symposium — Friday 14:00–17:30 in the Lecture Theatre. University researchers present recent breakthroughs in vaccine storage and genetic testing. Aimed at undergraduate science majors and teachers; includes a formal Q&A session.

H. Bridge-Building Stress Test — Saturday 13:00–16:30 in the Engineering Tent. Competitors construct model bridges using only wooden popsicle sticks and white glue, then hang weights until the structures snap. Open to individual entrants aged 12–18.

I. Drone Mapping Workshop — Sunday 14:00–17:00 on the Sports Field. Licensed instructors demonstrate how aerial cameras create 3D agricultural maps. Attendees must be 16 or older; safety goggles are provided on arrival.

J. Fossils & Minerals Identification Desk — Saturday and Sunday 10:00–16:00 in the Atrium. Visitors can bring interesting rocks or shells from home for university geologists to examine under microscopes. No registration needed.`,
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Farhod is 15, loves civil engineering, and wants to enter an individual competition on Saturday afternoon using basic craft materials.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "H",
        explanation:
          "H (Bridge-Building Stress Test) runs Saturday afternoon (13:00–16:30), is open to individuals aged 12–18, and uses wooden sticks and white glue.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "2. Laylo is a biology teacher free on Friday afternoon who wants to hear university experts discuss genetics and ask questions.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "G (Medical Biotech Symposium) is on Friday afternoon, targets teachers and science majors, covers genetic testing, and includes a Q&A.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "3. Alisher wants to bring his nine-year-old daughter on Saturday morning to display her simple battery-powered model alongside other young pupils.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "A (Young Inventors' Expo) is Saturday 10:00–14:00 for ages 7–11, featuring simple battery circuits with parents allowed beside tables.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "4. Dilbar is passionate about environmental sustainability, free on Sunday morning, and wants a practical workshop without buying supplies.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "F (Clean Water Engineering Lab) runs Sunday morning (10:00–13:00), involves building water filters from recycled bottles, and supplies all materials free.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "5. Otabek found an unusual stone during a mountain hike and wants a specialist to inspect it with scientific equipment without booking ahead.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "J (Fossils & Minerals Identification Desk) lets visitors bring rocks for geologists to examine under microscopes with no registration needed.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "6. Sevara is 17, interested in cooking and chemistry, and is free late Saturday afternoon to watch a demonstration with samples.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "C (Molecular Gastronomy Kitchen) runs Saturday 15:00–17:00 for ages 14+, combines culinary chemistry, and includes free tastings.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "7. Jamshid and his high-school teammates built a sunlight-powered model vehicle and want to race it outdoors on Sunday.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "B (Solar Car Time Trials) is Sunday in the Outdoor Courtyard for high-school teams racing vehicles powered solely by solar panels.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "8. Nodira is 18 and studying agriculture. She is free on Sunday afternoon and wants to see how flying cameras survey farmland.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "I (Drone Mapping Workshop) is Sunday 14:00–17:00 for ages 16+, demonstrating how aerial cameras create 3D agricultural maps.",
        difficulty: "medium",
      },
    ],
  },

  // 15.3 — Printing Presses (Part 3: Matching Headings I-VI to A-H)
  {
    passage_group_id: "ml-r-15-p3",
    passage_title: "Movable Type and the Spread of Print",
    part_number: 3,
    difficulty: "medium",
    passage_text: `List of Headings:
A. Early wooden and ceramic experiments in East Asia
B. Why handwritten books remained cheaper for centuries
C. A metal alloy engineered to survive heavy pressure
D. Rapid expansion across European trade routes
E. How censorship stopped printing in major ports
F. Standardization of spelling and scholarly debate
G. Adapting an agricultural machine for paper
H. The role of oil-based ink in crisp impressions

I. Long before Europe's printing revolution, East Asian artisans developed sophisticated methods for reproducing texts. In the eleventh century, Chinese inventor Bi Sheng carved individual characters from baked clay, arranging them inside an iron frame coated with resin. Two centuries later, Korean metalworkers cast durable bronze type to print official chronicles and Buddhist scriptures, though the vast number of characters in East Asian scripts made manual typesetting laborious.

II. In fifteenth-century Mainz, Johannes Gutenberg approached the challenge with a goldsmith's eye for precision metallurgy. Rather than carving wood or clay, he cast reusable letters from a specialized alloy of lead, tin, and antimony. This mixture melted at a relatively low temperature, cooled quickly without shrinking, and proved hard enough to withstand thousands of mechanical impressions without blunting.

III. Sharp metal letters alone were useless without the right liquid to coat them. Traditional water-based inks used by scribes beaded up unevenly on metal surfaces and smudged easily. Gutenberg formulated a thick, varnish-like ink from linseed oil and soot that clung cleanly to metal type and dried rapidly upon touching damp rag paper.

IV. To apply even force across an entire page, Gutenberg modified a familiar piece of Rhineland equipment: the wooden screw press used to squeeze juice from grapes and olives. By adding a sliding flat bed and a hinged frame to hold the paper, a two-person crew could produce hundreds of identical sheets in a single day—a pace unimaginable in a monastic scriptorium.

V. Once printing workshops demonstrated their profitability, trained apprentices carried the craft outward along rivers and merchant highways. Within fifty years of Gutenberg's workshop, presses were operating in more than two hundred European cities, from Venice and Paris to Krakow, turning out almanacs, legal codes, medical manuals, and translated classics.

VI. The flood of affordable books transformed intellectual life. Previously, scholars travelling between universities worked from differing handwritten copies riddled with scribal errors. Identical printed editions allowed astronomers, physicians, and linguists across borders to cite the exact same page numbers, compare diagrams, and gradually establish uniform national spellings.`,
    questions: [
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph I covers eleventh-century Chinese clay type and Korean bronze type, matching 'Early wooden and ceramic experiments in East Asia'.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph II focuses on Gutenberg's lead-tin-antimony alloy engineered for durability, matching 'A metal alloy engineered to survive heavy pressure'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "H",
        explanation:
          "Paragraph III explains why water-based ink failed on metal and how linseed-oil ink solved the problem, matching 'The role of oil-based ink in crisp impressions'.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation:
          "Paragraph IV describes modifying a grape/olive screw press for printing, matching 'Adapting an agricultural machine for paper'.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph V traces apprentices spreading printing to 200+ European cities via rivers and highways, matching 'Rapid expansion across European trade routes'.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the most suitable heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation:
          "Paragraph VI explains how identical editions enabled cross-border scholarly comparison and uniform spelling, matching 'Standardization of spelling and scholarly debate'.",
        difficulty: "medium",
      },
    ],
  },

  // 15.4 — Vertical Farming (Part 4: 4 MCQ + 5 TFNI, >= 500 words)
  {
    passage_group_id: "ml-r-15-p4",
    passage_title: "Skyscraper Harvests: The Promise and Limits of Vertical Farming",
    part_number: 4,
    difficulty: "hard",
    passage_text: `In an era of unpredictable droughts, shrinking topsoil, and rapid urbanization, the idea of growing fresh food inside climate-controlled city buildings has captured global imagination. Vertical farms stack trays of crops from floor to ceiling inside converted warehouses or purpose-built towers, replacing sunlight and soil with light-emitting diodes (LEDs) and mineral-rich water mists. Proponents envision urban towers feeding millions of residents while allowing exhausted farmland to return to native forest.

Inside a typical indoor farm, plants grow in hydroponic channels or aeroponic towers where roots hang in the air and receive fine nutrient sprays. Because the entire facility is sealed, water evaporates into the air-conditioning system, gets condensed, and is pumped straight back to the roots. As a result, vertical farms use up to ninety-five percent less water than open-field irrigation and require virtually zero chemical pesticides, since insects cannot easily breach filtered airlocks. Furthermore, by tuning LED spectra to emit mostly red and blue wavelengths—the colours chlorophyll absorbs most efficiently—operators can accelerate growth cycles and harvest leafy greens year-round regardless of snowstorms or heatwaves outside.

Yet the economics of indoor agriculture remain unforgiving. While sunlight is free in open fields, artificial lighting and climate control demand enormous quantities of electricity twenty-four hours a day. Even with modern high-efficiency LEDs, energy bills typically account for more than half of a vertical farm's operating expenses. Capital costs are equally daunting: automated seeding robots, sensors, and stainless-steel racking make indoor farms far more expensive per square metre than traditional glass greenhouses. Over the past few years, several high-profile vertical farming startups in North America and Europe have filed for bankruptcy or scaled back expansion after discovering that grocery shoppers were unwilling to pay premium prices for indoor lettuce.

Crop diversity poses another fundamental constraint. Fast-growing, compact plants with high retail value—such as basil, arugula, microgreens, and strawberries—thrive in stacked trays. By contrast, staple calorie crops that sustain human civilization, including wheat, rice, maize, and potatoes, require vast amounts of light energy per kilogram of edible grain. Economists calculate that growing enough wheat indoors to bake a single loaf of bread would cost several times its supermarket price in electricity alone, rendering indoor staple farming impractical with current technology.

Consequently, agricultural analysts increasingly view vertical farming not as a wholesale replacement for rural fields, but as a specialized complement to conventional farming. Where electricity is cheap, abundant, and renewable—such as near geothermal plants in Iceland, hydroelectric dams in Scandinavia, or utility-scale solar arrays in desert cities—indoor farms can reliably supply delicate herbs, leafy salads, and specialty berries to local supermarkets, cutting transport spoilage and refrigerated freight emissions. Meanwhile, hybrid glass greenhouses that capture natural sunlight while using automated hydroponics, precision shading, and waste heat from nearby industrial plants often achieve a more balanced compromise between water savings and energy cost. Rather than emptying the countryside, high-tech indoor agriculture is finding its sustainable niche at the high-value edge of modern urban food chains, supplying fresh produce within minutes of city kitchens and neighbourhood markets.`,
    questions: [
      {
        question_type: "mcq",
        question_text:
          "How do vertical farms achieve up to 95 percent water savings compared with open fields?",
        options_json: [
          "A. By genetically modifying crops to grow without moisture.",
          "B. By capturing evaporated water from air systems and reusing it.",
          "C. By collecting rainwater exclusively from warehouse roofs.",
          "D. By growing plants only during humid winter months.",
        ],
        correct_answer: "B. By capturing evaporated water from air systems and reusing it.",
        explanation:
          "Paragraph 2 explains that water evaporates into the air-conditioning system, condenses, and is pumped straight back to the roots.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Why do indoor farms rely heavily on red and blue LED lights?",
        options_json: [
          "A. They are the cheapest bulbs available in hardware stores.",
          "B. They repel insects that might enter through airlocks.",
          "C. Chlorophyll absorbs those wavelengths most effectively.",
          "D. They prevent water from evaporating off the leaves.",
        ],
        correct_answer: "C. Chlorophyll absorbs those wavelengths most effectively.",
        explanation:
          "Paragraph 2 states that red and blue are 'the colours chlorophyll absorbs most efficiently'.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "What caused several prominent vertical farming companies to fail recently?",
        options_json: [
          "A. Consumers refused to pay high prices to cover steep energy costs.",
          "B. City governments banned agricultural warehouses in urban zones.",
          "C. Automated seeding robots damaged delicate strawberry roots.",
          "D. Hydroponic lettuce tasted noticeably worse than field lettuce.",
        ],
        correct_answer: "A. Consumers refused to pay high prices to cover steep energy costs.",
        explanation:
          "Paragraph 3 explains that high electricity and capital costs met with shoppers 'unwilling to pay premium prices for indoor lettuce'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Where do agricultural analysts believe vertical farms are most viable?",
        options_json: [
          "A. In arid deserts powered by imported diesel generators.",
          "B. In regions with affordable renewable power, growing high-value greens.",
          "C. Inside residential apartments growing wheat and potatoes.",
          "D. In tropical countries replacing all outdoor rice paddies.",
        ],
        correct_answer: "B. In regions with affordable renewable power, growing high-value greens.",
        explanation:
          "Paragraph 5 highlights places with cheap renewable electricity (like Iceland or Scandinavia) supplying delicate herbs and salad greens.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Vertical farms require almost no chemical pesticides because sealed airlocks keep insects out.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 2 states they 'require virtually zero chemical pesticides, since insects cannot easily breach filtered airlocks'.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Electricity bills typically represent less than a quarter of a vertical farm's running costs.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 3 states that energy bills 'typically account for more than half of a vertical farm's operating expenses'.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Growing wheat indoors is currently too expensive to compete with field-grown grain.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 explains that growing wheat indoors for one loaf would cost several times its supermarket price in electricity alone.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Iceland currently exports hydroponic strawberries to supermarkets across mainland Europe.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "Paragraph 5 mentions Iceland's geothermal plants as a suitable setting for local supply, but says nothing about exporting strawberries.",
        difficulty: "hard",
      },
      {
        question_type: "tfni",
        question_text:
          "The world's tallest vertical farm is located in Singapore.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage never mentions Singapore or which vertical farm is the tallest.",
        difficulty: "medium",
      },
    ],
  },

  // 15.5 — Human Cooperation (Part 5: 4 verbatim gap_fill + 2 mcq, >= 450 words)
  {
    passage_group_id: "ml-r-15-p5",
    passage_title: "The Evolutionary Puzzle of Human Cooperation",
    part_number: 5,
    difficulty: "hard",
    passage_text: `In most animal species, large-scale cooperation is confined to close genetic relatives. Worker bees sacrifice their lives for a hive because they share three-quarters of their genes with their sisters, and vampire bats regurgitate blood primarily for nestmates likely to return the favour tomorrow. Humans, however, routinely collaborate with complete strangers on an unprecedented scale—building irrigation canals, donating blood to anonymous recipients, and following traffic laws in megacities of millions. Explaining how natural selection produced such wide-ranging altruism has long been one of evolutionary biology's central puzzles.

Early models relied on kin selection and direct reciprocity—the familiar principle of "you scratch my back, and I'll scratch yours." While direct reciprocity works well in small bands where everyone remembers past encounters, it breaks down rapidly in large groups where individuals may meet only once. To bridge this gap, researchers proposed indirect reciprocity, a mechanism powered by reputation. When people observe a stranger helping someone else, they become more willing to assist that helper later, even without personal gain. Gossip, far from being trivial chatter, serves as an informal information network that broadcasts who is trustworthy and who exploits others.

Yet reputation alone struggles to explain why people cooperate in anonymous one-shot experiments where nobody is watching. Behavioural economists frequently test this using the Public Goods Game: four players receive tokens and secretly decide how much to contribute to a shared pot that doubles and divides equally. If everyone contributes fully, all earn double; yet any single player profits most by keeping their own tokens while free-riding on others' generosity. Surprisingly, in laboratories worldwide, most participants initially contribute roughly half their endowment—though contributions plummet if free-riders go unpunished.

When researchers add an option allowing players to spend a small fee to penalize non-contributors, cooperation stabilizes at remarkably high levels across repeated rounds. Anthropologists call this altruistic punishment: individuals willingly pay a personal cost to enforce fairness, deterring selfishness across the group even when they will never meet those players again. Neuroimaging studies even show that punishing a cheat activates reward centres in the brain, suggesting that our sense of justice carries deep emotional reinforcement shaped over thousands of generations of group living.

Ultimately, human cooperation appears to be sustained not by a single instinct, but by a dynamic blend of biological predispositions and cultural institutions. Social norms, shared rituals, community education, oral storytelling, and formal legal codes amplify our sensitivity to fairness and reputation. In daily life, these shared expectations guide everything from charitable giving and civic volunteering to complex international climate agreements. Together, these overlapping mechanisms turn fragile goodwill among total strangers into the enduring bedrock of complex, interdependent societies capable of scientific discovery, global trade, and collective survival across generations.`,
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: Unlike most animals, humans regularly work together with total _____ in huge societies.",
        options_json: null,
        correct_answer: "strangers",
        explanation:
          "Paragraph 1 states: 'Humans, however, routinely collaborate with complete strangers on an unprecedented scale'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: Indirect reciprocity depends on _____, which spreads through social observation and gossip.",
        options_json: null,
        correct_answer: "reputation",
        explanation:
          "Paragraph 2 states: 'researchers proposed indirect reciprocity, a mechanism powered by reputation'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: In the Public Goods Game, generous contributions drop sharply when free-riders are left _____.",
        options_json: null,
        correct_answer: "unpunished",
        explanation:
          "Paragraph 3 states: 'though contributions plummet if free-riders go unpunished'.",
        difficulty: "hard",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the sentence using ONE WORD ONLY from the passage: Brain scans reveal that penalizing unfair players triggers _____ centres in the human brain.",
        options_json: null,
        correct_answer: "reward",
        explanation:
          "Paragraph 4 states: 'punishing a cheat activates reward centres in the brain'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Why does direct reciprocity fail to explain cooperation in very large populations?",
        options_json: [
          "A. People in cities are genetically unrelated to their neighbours.",
          "B. Individuals rarely interact repeatedly with the exact same person.",
          "C. Gossip spreads too slowly to influence public behaviour.",
          "D. Laboratory tokens do not reflect real-world financial incentives.",
        ],
        correct_answer: "B. Individuals rarely interact repeatedly with the exact same person.",
        explanation:
          "Paragraph 2 notes that direct reciprocity 'breaks down rapidly in large groups where individuals may meet only once'.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "What does the author conclude about the foundations of human cooperation?",
        options_json: [
          "A. It relies exclusively on strict legal penalties rather than biology.",
          "B. It is weaker today than it was in small hunter-gatherer bands.",
          "C. It arises from both evolved instincts and cultural systems.",
          "D. It disappears completely whenever participants remain anonymous.",
        ],
        correct_answer: "C. It arises from both evolved instincts and cultural systems.",
        explanation:
          "Paragraph 5 concludes that cooperation is sustained 'by a blend of biological predispositions and cultural institutions'.",
        difficulty: "medium",
      },
    ],
  },
];
